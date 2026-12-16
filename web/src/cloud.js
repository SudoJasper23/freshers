import { analyticsChoice, badName } from './safety.js';
// Accounts and cloud saves (Supabase Auth + the `saves` table), plus light analytics (`events`).
// Everything here is optional: with no config or no connection the game just saves locally.
const SAVE_KEY = 'freshers_web_save_v1';
const PROFILE_KEY = 'freshers_web_profile_v1';
const SESSION = Math.random().toString(36).slice(2, 10);

let clientPromise = null;
export async function client() {
  if (import.meta.env.VITE_PORTAL) return null; // game sites: single-player, no accounts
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
    c.auth.onAuthStateChange((e, session) => { this.user = session?.user || null; if (e === 'PASSWORD_RECOVERY') { this.recovery = true; this.onRecovery?.(); } this.emit(); });
    if (/type=recovery/.test(location.hash)) this.recovery = true;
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
    if (badName(u)) return 'Please pick a different username.';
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
  /** New account: real email + password, plus a unique username (used to sign in later). */
  async signUpEmail(email, u, password) {
    const c = await client();
    if (!c) return { error: 'Online features are not available right now.' };
    email = String(email || '').trim().toLowerCase();
    u = String(u || '').toLowerCase().trim();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return { error: 'Enter a valid email address.' };
    if (!Cloud.validUsername(u)) return { error: 'Usernames are 3-16 letters, numbers or _ (no spaces).' };
    if (String(password).length < 6) return { error: 'Password needs at least 6 characters.' };
    const taken = await this.usernameCheck(u);
    if (taken) return { error: taken };
    const { data, error } = await c.auth.signUp({ email, password });
    if (error) return { error: friendly(error.message) };
    if (!data.session) return { error: 'Check your email to confirm your account, then sign in.' };
    this.user = data.user;
    const r = await this.claimUsername(u);
    if (r.error) return r;
    this.log('sign_up');
    return { ok: true };
  }
  /** Sign in with a username or an email. */
  async signInAny(id, password) {
    const c = await client();
    if (!c) return { error: 'Online features are not available right now.' };
    id = String(id || '').trim();
    let email = id.includes('@') ? id : null;
    if (!email) {
      try {
        const { data, error } = await c.rpc('login_email', { uname: id.toLowerCase(), pw: password });
        if (error && /fetch|network/i.test(error.message)) return { error: 'Network error: failed to fetch' };
        if (error && /too_many_attempts/i.test(error.message)) return { error: 'Too many wrong passwords. Wait 15 minutes, or sign in with your email.' };
        email = data || Cloud.usernameEmail(id); // older username-only accounts
      } catch (e) { return { error: 'Network error: ' + (e?.message || 'failed to fetch') }; }
    }
    const r = await this.signIn(email, password);
    if (r.error) return { error: /wrong email/i.test(r.error) ? 'Wrong username/email or password.' : r.error };
    await this.loadProfile();
    return { ok: true };
  }
  async setPassword(pw) {
    const c = await client();
    if (String(pw).length < 6) return { error: 'Password needs at least 6 characters.' };
    const { error } = await c.auth.updateUser({ password: pw });
    if (!error) this.recovery = false;
    return error ? { error: friendly(error.message) } : { ok: true };
  }
  async resetPassword(email) {
    const c = await client();
    if (!c) return { error: 'Online features are not available right now.' };
    const { error } = await c.auth.resetPasswordForEmail(String(email).trim(), { redirectTo: location.origin });
    return error ? { error: friendly(error.message) } : { ok: true };
  }

  /** How many players have an account (shown on the front page). */
  async playerCount() {
    try {
      const c = await client();
      if (!c) return 0;
      const { count, error } = await c.from('profiles').select('id', { count: 'exact', head: true });
      return error ? 0 : count || 0;
    } catch { return 0; }
  }
  /** Report a player from the chat (only the admin can read reports). */
  async report(name, message, reason) {
    try {
      const c = await client();
      if (!c || !this.user) return false;
      const { error } = await c.from('reports').insert({ reporter: this.user.id, reported_name: String(name).slice(0, 40), message: String(message || '').slice(0, 200), reason });
      return !error;
    } catch { return false; }
  }
  /** Uni League: post your score for your in-game uni (signed-in players only). */
  async postLeague(uni, score, week) {
    try {
      const c = await client();
      if (!c || !this.user || !uni) return false;
      const { error } = await c.from('uni_league').upsert({ user_id: this.user.id, username: this.username, uni, score: Math.max(0, Math.min(100000, Math.round(score))), week, updated_at: new Date().toISOString() });
      return !error;
    } catch { return false; }
  }
  /** The league table (per uni) and the top 10 players. */
  async league() {
    try {
      const c = await client();
      if (!c) return null;
      const [t, top] = await Promise.all([
        c.from('uni_league_table').select('*'),
        c.from('uni_league').select('username, uni, score').order('score', { ascending: false }).limit(10),
      ]);
      if (t.error) return null;
      return { table: t.data || [], top: top.data || [] };
    } catch { return null; }
  }
  /** Your application answers (uni, course, optional real-life info). Only the admin can read these. */
  async saveInfo(info) {
    try {
      const c = await client();
      if (!c || !this.user) return false;
      const { error } = await c.from('player_info').upsert({ id: this.user.id, username: this.username, ...info, updated_at: new Date().toISOString() });
      return !error;
    } catch { return false; }
  }

  // ---------- real payments (Stripe Payment Links; confirmed by the stripe-webhook function) ----------
  async storeProducts(kind) {
    try {
      const c = await client();
      if (!c) return [];
      const { data, error } = await c.from('store_products').select('*').eq('kind', kind).eq('active', true).order('sort');
      return error ? [] : data || [];
    } catch { return []; }
  }
  /** The Stripe checkout URL for a product, tagged so the webhook knows who/what it's for. */
  static payUrl(product, target, email) {
    if (!product?.payment_link || !/^https:\/\/(buy|checkout)\.stripe\.com\//.test(product.payment_link)) return null;
    const u = new URL(product.payment_link);
    u.searchParams.set('client_reference_id', `${product.kind}__${product.id}__${target}`);
    if (email && !/@players\.freshers\.game$/.test(email)) u.searchParams.set('prefilled_email', email);
    return u.toString();
  }
  /** Paid Store items the game hasn't handed out yet (each comes back once). */
  async claimPurchases() {
    try {
      const c = await client();
      if (!c || !this.user) return [];
      const { data, error } = await c.rpc('claim_purchases');
      if (error || !data?.length) return [];
      const ids = [...new Set(data.map(r => r.product_id))];
      const { data: prods } = await c.from('store_products').select('*').in('id', ids);
      return data.map(r => ({ ...r, product: (prods || []).find(p => p.id === r.product_id) }));
    } catch { return []; }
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
    if (analyticsChoice() === '0') return; // the player said no to play stats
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
