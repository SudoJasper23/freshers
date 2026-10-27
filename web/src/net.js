// Online players: see other freshers walking around campus and chat with them.
// Uses Supabase Realtime (free tier is plenty for a playtest). Put the project's URL and
// anon key in /config.json: { "supabaseUrl": "...", "supabaseAnonKey": "..." }.
// Without a config the game runs single-player and says "Offline".
import { cleanText, isMutedPlayer } from './safety.js';
import * as THREE from 'three';
import { makeCharacter, makeLabel } from './character.js';
import { lerpAngle } from './npc.js';

const SEND_EVERY = 0.2; // seconds

export class Net {
  constructor(scene, ui) {
    this.scene = scene;
    this.ui = ui;
    this.others = new Map(); // id -> { char, label, target, name, look }
    this.players = new Map(); // id -> name (everyone online, from presence)
    this.stats = new Map();   // id -> { worth, rep, avg } for the leaderboard
    this.ads = new Map();     // id -> { text, colour, by } billboard ads other players bought
    this.myAd = null;
    this.handlers = {};       // onDM(payload), onPost(payload), onPlayers()
    this.live = false;
    this.id = Math.random().toString(36).slice(2, 10);
    this.sendTimer = 0;
    this.last = null;
  }

  async connect(profile) {
    this.profile = profile;
    let cfg = null;
    try {
      const r = await fetch('./config.json', { cache: 'no-store' });
      if (r.ok) cfg = await r.json();
    } catch { /* no config: offline */ }
    if (!cfg || !cfg.supabaseUrl || !cfg.supabaseAnonKey) { this.ui.setOnline(false); return; }

    try {
      const { createClient } = await import('@supabase/supabase-js');
      const client = createClient(cfg.supabaseUrl, cfg.supabaseAnonKey, { realtime: { params: { eventsPerSecond: 20 } } });
      this.channel = client.channel(cfg.room || 'freshers-campus', { config: { presence: { key: this.id }, broadcast: { self: false } } });

      this.channel.on('presence', { event: 'sync' }, () => this.syncPresence());
      this.channel.on('broadcast', { event: 'pos' }, ({ payload }) => this.onPos(payload));
      this.channel.on('broadcast', { event: 'chat' }, ({ payload }) => this.onChat(payload));
      this.channel.on('broadcast', { event: 'look' }, ({ payload }) => this.onLook(payload));
      this.channel.on('broadcast', { event: 'dm' }, ({ payload }) => { if (payload.to === this.id) this.handlers.onDM?.(payload); });
      this.channel.on('broadcast', { event: 'post' }, ({ payload }) => this.handlers.onPost?.(payload));
      this.channel.on('broadcast', { event: 'vn' }, ({ payload }) => { if (payload.to === this.id) this.handlers.onVN?.(payload); });
      this.channel.on('broadcast', { event: 'snap' }, ({ payload }) => { if (payload.to === this.id) this.handlers.onSnap?.(payload); });
      this.channel.on('broadcast', { event: 'gift' }, ({ payload }) => { if (payload.to === this.id) this.handlers.onGift?.(payload); });

      this.channel.subscribe(async status => {
        if (status === 'SUBSCRIBED') {
          await this.channel.track(this.meta());
          this.live = true;
          this.ui.showChat(text => this.sendChat(text));
          this.syncPresence();
        } else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT' || status === 'CLOSED') {
          this.live = false;
          this.ui.setOnline(false);
        }
      });
    } catch (e) {
      console.warn('[Freshers] online mode unavailable', e);
      this.ui.setOnline(false);
    }
  }

  syncPresence() {
    const state = this.channel.presenceState();
    const ids = new Set(Object.keys(state).filter(k => k !== this.id));
    this.players.clear();
    this.stats.clear();
    this.ads.clear();
    for (const id of ids) {
      const meta = state[id][state[id].length - 1];
      this.players.set(id, meta.name);
      this.stats.set(id, meta.stats || null);
      if (meta.ad && typeof meta.ad.text === 'string') this.ads.set(id, { text: meta.ad.text.slice(0, 34), colour: /^#[0-9a-f]{6}$/i.test(meta.ad.colour) ? meta.ad.colour : '#121214', by: String(meta.name || 'Player').slice(0, 16) });
      if (!this.others.has(id)) this.spawn(id, meta.name, meta.look);
    }
    this.handlers.onPlayers?.();
    for (const id of [...this.others.keys()]) if (!ids.has(id)) this.despawn(id);
    this.ui.setOnline(true, ids.size + 1);
  }

  spawn(id, name, look) {
    const char = makeCharacter(look);
    char.visible = false; // until the first position arrives
    const label = makeLabel(name, { size: 28 });
    label.position.y = 2.4;
    char.add(label);
    this.scene.add(char);
    this.others.set(id, { char, label, name, look, target: null, speed: 0 });
  }

  despawn(id) {
    const o = this.others.get(id);
    if (o) { this.scene.remove(o.char); this.others.delete(id); }
  }

  onPos(p) {
    if (!this.others.has(p.id)) this.spawn(p.id, p.name || 'Fresher', p.look || {});
    const o = this.others.get(p.id);
    if (!o.char.visible) { o.char.position.set(p.x, 0, p.z); o.char.visible = true; }
    o.target = new THREE.Vector3(p.x, 0, p.z);
    o.yaw = p.r;
  }

  onLook(p) {
    const o = this.others.get(p.id);
    if (o) { o.look = p.look; o.char.setLook(p.look); }
  }

  onChat(p) {
    if (isMutedPlayer(p.name)) return;
    p.text = cleanText(p.text);
    this.ui.addChat(p.name, p.text);
    const o = this.others.get(p.id);
    if (o) this.bubble(o.char, `${p.name}: ${p.text}`);
  }

  bubble(char, text) {
    if (char.userData.bubble) char.remove(char.userData.bubble);
    const b = makeLabel(text, { bg: 'rgba(255,255,255,0.92)', fg: '#111', size: 30, maxWidth: 420 });
    b.position.y = 3.0;
    char.add(b);
    char.userData.bubble = b;
    clearTimeout(char.userData.bubbleTimer);
    char.userData.bubbleTimer = setTimeout(() => { char.remove(b); if (char.userData.bubble === b) char.userData.bubble = null; }, 6000);
  }

  sendChat(text) {
    if (!this.live) return;
    const payload = { id: this.id, name: this.profile.name, text: cleanText(text) };
    this.channel.send({ type: 'broadcast', event: 'chat', payload });
    this.ui.addChat(this.profile.name, payload.text, true);
    if (this.playerChar) this.bubble(this.playerChar, `${this.profile.name}: ${payload.text}`);
  }

  /** Share your leaderboard numbers with everyone online (cheap: only when they change). */
  updateStats(st) {
    const key = JSON.stringify(st);
    if (key === this.lastStats) return;
    this.lastStats = key;
    this.myStats = st;
    if (this.live) this.channel.track(this.meta());
  }

  meta() { return { name: this.profile.name, look: this.profile.look, stats: this.myStats || null, ad: this.myAd }; }
  /** Your billboard ad, shown on everyone else's billboards while you're online. */
  updateAd(ad) {
    const key = JSON.stringify(ad);
    if (key === this.lastAd) return;
    this.lastAd = key; this.myAd = ad;
    if (this.live) this.channel.track(this.meta());
  }

  sendDM(to, text) {
    if (!this.live) return false;
    this.channel.send({ type: 'broadcast', event: 'dm', payload: { id: this.id, to, name: this.profile.name, text: text.slice(0, 200) } });
    return true;
  }

  /** Voice note (base64 audio, up to ~8 s) to one player. */
  sendVN(to, b64, dur) {
    if (!this.live || !b64 || b64.length > 120000) return false;
    this.channel.send({ type: 'broadcast', event: 'vn', payload: { id: this.id, to, name: this.profile.name, b64, dur } });
    return true;
  }

  /** A snap (small JPEG data URL) to one player. */
  sendSnap(to, img, caption = '') {
    if (!this.live || !img || img.length > 120000) return false;
    this.channel.send({ type: 'broadcast', event: 'snap', payload: { id: this.id, to, name: this.profile.name, img, caption: caption.slice(0, 60) } });
    return true;
  }

  sendGift(to, amount) {
    if (!this.live) return false;
    this.channel.send({ type: 'broadcast', event: 'gift', payload: { id: this.id, to, name: this.profile.name, amount } });
    return true;
  }

  sendPost(post) {
    if (this.live) this.channel.send({ type: 'broadcast', event: 'post', payload: { id: this.id, ...post } });
  }

  sendLook(look) {
    this.profile.look = look;
    if (this.live) this.channel.send({ type: 'broadcast', event: 'look', payload: { id: this.id, look } });
  }

  update(dt, player) {
    this.playerChar = player;
    for (const o of this.others.values()) {
      if (!o.target) continue;
      const p = o.char.position;
      const d = p.distanceTo(o.target);
      const step = Math.min(d, Math.max(4, d * 4) * dt);
      if (d > 15) p.copy(o.target); else if (d > 0.01) p.add(o.target.clone().sub(p).setLength(step));
      if (o.yaw !== undefined) o.char.rotation.y = lerpAngle(o.char.rotation.y, o.yaw, Math.min(1, dt * 10));
      o.char.animate(dt, d > 0.05 ? Math.min(8, d / Math.max(dt, 0.016)) : 0);
    }
    if (!this.live) return;
    this.sendTimer -= dt;
    const pos = player.position;
    const moved = !this.last || Math.abs(this.last.x - pos.x) > 0.05 || Math.abs(this.last.z - pos.z) > 0.05;
    if (this.sendTimer <= 0 && (moved || this.sendTimer < -3)) {
      this.sendTimer = SEND_EVERY;
      this.last = { x: pos.x, z: pos.z };
      this.channel.send({
        type: 'broadcast', event: 'pos',
        payload: { id: this.id, name: this.profile.name, look: this.profile.look, x: +pos.x.toFixed(2), z: +pos.z.toFixed(2), r: +player.rotation.y.toFixed(2) },
      });
    }
  }
}
