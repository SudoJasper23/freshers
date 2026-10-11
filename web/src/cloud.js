// Accounts and cloud saves (Supabase Auth + the `saves` table), plus light analytics (`events`).
// Everything here is optional: with no config or no connection the game just saves locally.
const SAVE_KEY = 'freshers_web_save_v1';
const PROFILE_KEY = 'freshers_web_profile_v1';
const SESSION = Math.random().toString(36).slice(2, 10);

let clientPromise = null;
export async function client() {
  if (!clientPromise) {
    clientPromise = (async () => {
      try {
        const r = await fetch('./config.json', { cache: 'no-store' });
        if (!r.ok) return null;
        const cfg = await r.json();
        if (!cfg.supabaseUrl || !cfg.supabaseAnonKey) return null;
        const { createClient } = await import('@supabase/supabase-js');
        return createClient(cfg.supabaseUrl, cfg.supabaseAnonKey, { auth: { persistSession: true, storageKey: 'freshers_auth' } });
      } catch { return null; }
    })();
  }
  return clientPromise;
}

export class Cloud {
  constructor() {
    this.user = null;
    this.listeners = [];
    this.pushTimer = null;
    this.ready = this.init();
  }
  onChange(fn) { this.listeners.push(fn); }
  emit() { this.listeners.forEach(fn => fn(this.user)); }

  async init() {
    const c = await client();
    this.available = !!c;
    if (!c) return;
    const { data } = await c.auth.getSession();
    this.user = data?.session?.user || null;
    if (this.user) await this.loadProfile();
    c.auth.onAuthStateChange((_e, session) => { this.user = session?.user || null; this.emit(); });
    this.emit();
  }

  // ---------- usernames: every player signs in with a unique username ----------
  static usernameEmail(u) { return `${u.toLowerCase()}@players.freshers.game`; }
  static validUsername(u) { return /^[a-z0-9_]{3,16}$/.test(u); }
  async loadProfile() {
    const c = await client();
    if (!c || !this.user) return null;
    const { data } = await c.from('profiles').select('username').eq('id', this.user.id).maybeSingle();
    this.username = data?.username || null;
    return this.username;
  }
  /** null if free, otherwise an error message (taken, or the server couldn't be reached). */
  async usernameCheck(u) {
    const c = await client();
    try {
      const { data, error } = await c.from('profiles').select('id').eq('username', u).maybeSingle();
      if (error) return /fetch|network/i.test(error.message) ? 'Network error: failed to fetch' : error.message;
      return data ? 'That username is taken. Try another.' : null;
    } catch (e) { return 'Network error: ' + (e?.message || 'failed to fetch'); }
  }
  async claimUsername(u) {
    const c = await client();
    u = String(u || '').toLowerCase().trim();
    if (!Cloud.validUsername(u)) return { error: 'Usernames are 3-16 letters, numbers or _' };
    const taken = await this.usernameCheck(u);
    if (taken) return { error: taken };
    const { error } = await c.from('profiles').insert({ id: this.user.id, username: u });
    if (error) return { error: /duplicate|unique/i.test(error.message) ? 'That username is taken. Try another.' : error.message };
    this.username = u; this.emit();
    return { ok: true };
  }
  async signUpUsername(u, password) {
    const c = await client();
    if (!c) return { error: 'Online features are not available right now.' };
    u = String(u || '').toLowerCase().trim();
    if (!Cloud.validUsername(u)) return { error: 'Usernames are 3-16 letters, numbers or _ (no spaces).' };
    if (String(password).length < 6) return { error: 'Password needs at least 6 characters.' };
    const taken = await this.usernameCheck(u);
    if (taken) return { error: taken };
    const { data, error } = await c.auth.signUp({ email: Cloud.usernameEmail(u), password });
    if (error) return { error: friendly(error.message) };
    if (!data.session) return { error: 'Sign-up needs email confirmation turned off in Supabase.' };
    this.user = data.user;
    const r = await this.claimUsername(u);
    if (r.error) return r;
    this.log('sign_up');
    return { ok: true };
  }
  async signInAny(id, password) {
    id = String(id || '').trim();
    const email = id.includes('@') ? id : Cloud.usernameEmail(id);
    const r = await this.signIn(email, password);
    if (r.error) return { error: /wrong email/i.test(r.error) ? 'Wrong username or password.' : r.error };
    await this.loadProfile();
    return { ok: true };
  }

  get email() { return this.user?.email || null; }

  async signUp(email, password) {
    const c = await client();
    if (!c) return { error: 'Online features are not available right now.' };
    const { data, error } = await c.auth.signUp({ email, password });
    if (error) return { error: friendly(error.message) };
    this.user = data.user; this.emit();
    this.log('sign_up');
    return { ok: true, needsConfirm: !data.session };
  }

  async signIn(email, password) {
    const c = await client();
    if (!c) return { error: 'Online features are not available right now.' };
    const { data, error } = await c.auth.signInWithPassword({ email, password });
    if (error) return { error: friendly(error.message) };
    this.user = data.user; this.emit();
    this.log('sign_in');
    return { ok: true };
  }

  async signOut() {
    const c = await client();
    await c?.auth.signOut();
    this.user = null; this.username = null; this.emit();
  }

  /** The cloud copy of your save, or null. */
  async pull() {
    const c = await client();
    if (!c || !this.user) return null;
    const { data, error } = await c.from('saves').select('data, updated_at').eq('user_id', this.user.id).maybeSingle();
    if (error || !data) return null;
    return { ...data.data, updatedAt: data.updated_at };
  }

  /** Upload this browser's save right now. */
  async push() {
    const c = await client();
    if (!c || !this.user) return false;
    let state = null, profile = null;
    try { state = JSON.parse(localStorage.getItem(SAVE_KEY)); profile = JSON.parse(localStorage.getItem(PROFILE_KEY)); } catch { /* ignore */ }
    if (!state) return false;
    const { error } = await c.from('saves').upsert({ user_id: this.user.id, name: profile?.name || state.name, data: { state, profile }, updated_at: new Date().toISOString() });
    this.lastPush = error ? null : Date.now();
    return !error;
  }

  /** Called whenever the game saves locally: uploads a few seconds later. */
  schedulePush() {
    if (!this.user) return;
    clearTimeout(this.pushTimer);
    this.pushTimer = setTimeout(() => this.push(), 4000);
  }

  /** Put a cloud save into this browser (the game reloads after). */
  static applyLocal(save) {
    try {
      if (save.state) localStorage.setItem(SAVE_KEY, JSON.stringify(save.state));
      if (save.profile) localStorage.setItem(PROFILE_KEY, JSON.stringify(save.profile));
      return true;
    } catch { return false; }
  }
  static localSummary() {
    try { const s = JSON.parse(localStorage.getItem(SAVE_KEY)); return s ? { day: s.day, name: s.name, money: s.money } : null; } catch { return null; }
  }

  /** Fire-and-forget analytics: what testers do and where they stop. */
  async log(name, props = {}) {
    try {
      const c = await client();
      if (!c) return;
      await c.from('events').insert({ session: SESSION, name: String(name).slice(0, 60), props });
    } catch { /* never break the game for analytics */ }
  }
}

function friendly(msg) {
  if (/invalid login/i.test(msg)) return 'Wrong email or password.';
  if (/already registered|already exists/i.test(msg)) return 'That email already has an account. Sign in instead.';
  if (/password/i.test(msg) && /6/.test(msg)) return 'Password needs at least 6 characters.';
  if (/rate limit/i.test(msg)) return 'Too many tries. Wait a minute and try again.';
  return msg;
}
