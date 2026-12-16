import { client } from './cloud.js';
// The in-game phone: messages (NPCs + real players online), friends, uni portal, timetable,
// bank, jobs, map, Campusgram and settings. Opening it pauses the clock like any menu.
import { ACTIVITIES, CLUB_ENTRY, ASSIGNMENTS, BOOKS, DATES, EXAMS, HOUSING, LECTURES, PLACES, TOWN, classify } from './data.js';
import { THREADS, fmt } from './game.js';
import { FILTERS, STICKERS, Snaps, VoiceNotes, babble, canRecord, playUrl, startRecording, stopPlaying } from './media.js';
import { GENRES } from './music.js';
import { ACHIEVEMENTS, ARRIVAL, SHOWS, STORY, TAG_SPOTS } from './content.js';
import { Feeds } from './feeds.js';

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const APPS_ALL = [
  { id: 'messages', name: 'Messages', ic: '💬', bg: 'linear-gradient(135deg,#3a8bff,#2747ff)' },
  { id: 'calls', name: 'Calls', ic: '📞', bg: 'linear-gradient(135deg,#5ef08f,#16a34a)' },
  { id: 'friends', name: 'Friends', ic: '👥', bg: 'linear-gradient(135deg,#46e09a,#1f9d63)' },
  { id: 'uni', name: 'Uni', ic: '🎓', bg: 'linear-gradient(135deg,#a77bff,#6a3fd1)' },
  { id: 'timetable', name: 'Timetable', ic: '📅', bg: 'linear-gradient(135deg,#ffb36b,#ff7a2f)' },
  { id: 'camera', name: 'Snap', ic: '📷', bg: 'linear-gradient(135deg,#fffc00,#ffb800)' },
  { id: 'nightlife', name: 'Nightlife', ic: '🪩', bg: 'linear-gradient(135deg,#ff3df0,#4b1fff)' },
  { id: 'fooddash', name: 'FoodDash', ic: '🛵', bg: 'linear-gradient(135deg,#ff6a3d,#e0262f)' },
  { id: 'vote', name: 'SU Vote', ic: '🗳️', bg: 'linear-gradient(135deg,#6e4ba6,#2747ff)' },
  { id: 'adsmgr', name: 'Ads Manager', ic: '📢', bg: 'linear-gradient(135deg,#2747ff,#0b1a6b)' },
  { id: 'store', name: 'Store', ic: '🛍️', bg: 'linear-gradient(135deg,#ffcf3d,#d4a514)' },
  { id: 'goals', name: 'Goals', ic: '🏆', bg: 'linear-gradient(135deg,#ffe08a,#ff7a2f)' },
  { id: 'cab', name: 'Zoom Cabs', ic: '🚕', bg: 'linear-gradient(135deg,#ffcf3d,#121214)' },
  { id: 'live', name: 'Go Live', ic: '🔴', bg: 'linear-gradient(135deg,#25f4ee,#111 45%,#fe2c55)' },
  { id: 'wallet', name: 'Wallet', ic: '🎟️', bg: 'linear-gradient(135deg,#111,#3a3f4a)' },
  { id: 'story', name: 'Story', ic: '📖', bg: 'linear-gradient(135deg,#ffb36b,#c8102e)' },
  { id: 'degesh', name: 'DEGESH', ic: '🧢', bg: 'linear-gradient(135deg,#1a38d9,#0b0b10)' },
  { id: 'gram', name: 'Campusgram', ic: '📸', bg: 'linear-gradient(135deg,#ffcf3d,#ff4f7b 55%,#8a3dff)' },
  { id: 'bank', name: 'Bank', ic: '💷', bg: 'linear-gradient(135deg,#2fbf7f,#0f6b45)' },
  { id: 'jobs', name: 'Jobs', ic: '💼', bg: 'linear-gradient(135deg,#ffd76b,#d99a14)' },
  { id: 'map', name: 'Map', ic: '🗺️', bg: 'linear-gradient(135deg,#69c2ff,#2d7fd9)' },
  { id: 'ranks', name: 'Leaderboard', ic: '🏆', bg: 'linear-gradient(135deg,#ffe08a,#e0a400)' },
  { id: 'missions', name: 'Missions', ic: '🎯', bg: 'linear-gradient(135deg,#ff6b6b,#c8102e)' },
  { id: 'settings', name: 'Settings', ic: '⚙️', bg: 'linear-gradient(135deg,#8a93a6,#4a5266)' },
];
const APPS = import.meta.env.VITE_PORTAL ? APPS_ALL.filter(a => !['adsmgr', 'store'].includes(a.id)) : APPS_ALL;

export class Phone {
  constructor(game, ui, hooks) {
    this.game = game;
    this.ui = ui;
    this.hooks = hooks; // { goTo(place), net(), sendCampus(text), nearestPlaceId(), onPost(post) }
    this.view = null;   // { app, arg } while open
    this.live = new Map(); // 'p:<id>' -> { name, msgs, unread } (real players; not saved)

    game.on('msg', (thread, from) => {
      if (from === 'me') return this.badge();
      const showing = this.isOpen() && this.view.app === 'chat' && this.view.arg === thread;
      if (showing) { game.s.threads[thread].unread = 0; this.refresh(); }
      else {
        const th = game.s.threads[thread];
        const last = th?.msgs[th.msgs.length - 1];
        ui.toast(`📱 ${from}: ${last?.text || ''}`, 'msg');
        if (this.isOpen() && ['home', 'messages', 'friends'].includes(this.view.app)) this.refresh();
      }
      this.badge();
    });
    game.on('feed', () => { if (this.isOpen() && this.view.app === 'gram') this.refresh(); });
  }

  isOpen() { return !!document.querySelector('.sheet.phone') && !!this.view; }

  // ---------- real players ----------
  receiveDM(p, extra = null) {
    const key = 'p:' + p.id;
    const th = this.live.get(key) || { name: p.name, msgs: [], unread: 0 };
    th.name = p.name;
    th.msgs.push({ from: p.name, text: p.text, time: this.game.timeText, ...(extra || {}) });
    if (th.msgs.length > 80) th.msgs.shift();
    this.live.set(key, th);
    if (this.isOpen() && this.view.app === 'chat' && this.view.arg === key) this.refresh();
    else { th.unread++; this.ui.toast(`📱 ${p.name} (online): ${p.text}`, 'msg'); if (this.isOpen()) this.refresh(); }
    this.badge();
  }
  onCampus() { if (this.isOpen() && this.view.app === 'chat' && this.view.arg === 'campus') this.refresh(); }
  onPlayers() { if (this.isOpen() && ['messages', 'friends'].includes(this.view.app)) this.refresh(); }

  unreadCount() {
    let n = this.game.state ? this.game.unread : 0;
    for (const th of this.live.values()) n += th.unread;
    return n;
  }
  badge() {
    const b = document.getElementById('phoneBadge');
    if (!b) return;
    const n = this.unreadCount();
    b.textContent = n > 9 ? '9+' : n;
    b.classList.toggle('hidden', !n);
  }

  // ---------- navigation ----------
  open(app = 'home', arg = null) {
    if (app.startsWith('chat:')) { arg = app.slice(5); app = 'chat'; }
    if (app === 'partner') { if (this.game.s.partner) { app = 'chat'; arg = 'partner'; } else app = 'friends'; }
    if (app === 'missions') { this.view = null; return this.ui.showMissions(); }
    if (app === 'vote') { this.view = null; return this.ui.showElections(); }
    if (app === 'store') { this.view = null; return this.ui.showStore(); }
    if (app === 'adsmgr') this.loadAds();
    if (app === 'settings') { this.view = null; return this.ui.showMenu(); }
    if (app !== 'camera') this.stopCamera();
    if (this.rec && app !== 'chat') { this.rec.ctl?.cancel(); this.rec = null; }
    this.view = { app, arg };
    this.render();
    if (app === 'camera') this.startCamera();
  }
  refresh() { if (this.isOpen()) this.render(true); }

  /** Someone is ringing you: the phone pops up with Answer / Decline. */
  incoming(id) {
    if (this.game.s.gameOver) return;
    if (id === 'partner' && !this.game.s.partner) return;
    // Busy in a menu (or skipping time)? It becomes a missed call instead of covering the screen.
    if (this.ui.sheetOpen || this.game.paused || this.ui.pendingTerm || this.ui.pendingYear || this.ui.pendingGrad) {
      if (id === 'mum') this.game.message('mum', 'Mum', '📞 Missed call. Call me back when you can!');
      else this.game.message('partner', this.game.s.partner.name, '📞 Missed call. Call me later?');
      return;
    }
    this.view = { app: 'ringing', arg: id };
    this.render();
    this.hooks.ring?.();
  }
  close() { this.stopCamera(); this.rec?.ctl?.cancel(); this.rec = null; stopPlaying(); this.view = null; this.ui.close(); }

  render(keep = false) {
    const g = this.game, v = this.view;
    // Keep whatever the player was typing when a message arrives.
    const typed = keep ? document.querySelector('.phone .ph-input input')?.value : '';
    const focused = keep && document.activeElement?.closest?.('.ph-input');
    const scrollKeep = keep ? document.querySelector('.phone .ph-body')?.scrollTop : 0;

    const body = this[`app_${v.app}`]?.(v.arg) || { title: 'Phone', html: '' };
    const top = v.app === 'home' ? '' : `<div class="ph-top"><button class="ph-back" data-act="back">‹</button><b>${esc(body.title)}</b>${body.sub ? `<small>${esc(body.sub)}</small>` : ''}</div>`;
    const html = `
      <div class="ph-status"><span>${g.timeText}</span><span class="ph-notch"></span><span>Day ${g.s.day} · 📶 🔋<button class="ph-x" data-act="close" aria-label="Close phone">✕</button></span></div>
      ${top}
      <div class="ph-body ${v.app === 'home' ? 'home' : ''} ${v.app === 'chat' ? 'chatbody' : ''}">${body.html}</div>
      ${body.foot ? `<div class="ph-foot">${body.foot}</div>` : ''}
      <button class="ph-home" data-act="home" aria-label="Home"></button>`;
    const w = this.ui.open(html, { cls: 'phone' });
    w.classList.add('phone-wrap');
    w.querySelectorAll('[data-act]').forEach(el => el.addEventListener('click', e => { e.preventDefault(); this.act(el.dataset.act, el); }));
    const form = w.querySelector('.ph-input');
    if (form) {
      const input = form.querySelector('input');
      if (typed) input.value = typed;
      if (focused) input.focus();
      form.addEventListener('submit', e => { e.preventDefault(); const t = input.value.trim(); if (t) { input.value = ''; this.send(t); } });
    }
    w.querySelector('.cam-cap')?.addEventListener('input', e => { this.cam.caption = e.target.value; });
    if (this.rec) this.tickRec();
    const b = w.querySelector('.ph-body');
    if (v.app === 'chat') b.scrollTop = b.scrollHeight;
    else if (keep) b.scrollTop = scrollKeep;
    this.badge();
  }

  act(a, el) {
    const g = this.game;
    const [k, ...rest] = a.split(':');
    const arg = rest.join(':');
    if (k === 'close') return this.close();
    if (k === 'adsnew') { window.open('./ads.html', '_blank', 'noopener'); return; }
    if (k === 'adspay') { const a = this.ads?.mine.find(x => x.id === arg), p = this.ads?.pkgs.find(x => x.id === a?.package); const url = p && this.hooks.payUrl?.(p, a.id); if (url) window.open(url, '_blank', 'noopener'); else this.game.notify('Payments for ads are being set up.', 'bad'); return; }
    if (k === 'adsgame') { this.close(); return this.hooks.goTo(PLACES.find(p => p.id === 'adagency')); }
    if (k === 'adsrefresh') { this.ads = null; this.loadAds(); return this.render(); }
    if (k === 'vn') return this.startVN();
    if (k === 'vnstop') return this.rec?.ctl ? this.rec.ctl.stop() : this.finishVN(null);
    if (k === 'vncancel') { this.rec?.ctl?.cancel(); this.rec = null; return this.refresh(); }
    if (k === 'play') return this.playVN(arg, el);
    if (k === 'snapto') { this.cam.sendTo = this.view.arg; return this.open('camera'); }
    if (k === 'cam') return this.camAct(arg);
    if (k === 'shutter') return this.shutter();
    if (k === 'snap') return this.snapAct(arg);
    if (k === 'view') { this.viewing = arg; this.open('viewer'); return; }
    if (k === 'gallery') return this.open('gallery');
    if (k === 'dash') return this.dashAct(arg);
    if (k === 'golive') { this.close(); return this.hooks.goLive?.(); }
    if (k === 'bigmap') return this.hooks.openMap?.();
    if (k === 'ride') return this.hooks.cab?.(arg);
    if (k === 'savings') { this.view = null; return this.ui.showBank(() => this.open('bank')); }
    if (k === 'boxoffice') { this.view = null; return this.ui.showBoxOffice(() => this.open('wallet')); }
    if (k === 'drops') { this.view = null; return this.ui.showDrops(); }
    if (k === 'payfines') { if (g.s.fines && g.apply('Fine', g.s.fines, 'Outstanding fines')) { g.notify(`Paid ${fmt(g.s.fines)} of fines.`, 'good'); g.s.fines = 0; g.emit('changed'); } else g.notify("You can't afford to pay your fines yet.", 'bad'); return this.refresh(); }
    if (k === 'ticket') { this.ticketView = arg; return this.open('ticketqr'); }
    if (k === 'quick') return this.send(arg);
    if (k === 'gift') {
      const id = this.view.arg, net = this.hooks.net(), th = this.live.get(id);
      if (!net?.live) return this.ui.toast("You're offline.", 'bad');
      if (!g.apply('Social', 1000, `Gift to ${th?.name || 'a player'}`)) return this.ui.toast("You can't afford that.", 'bad');
      net.sendGift(id.slice(2), 1000);
      th?.msgs.push({ from: 'me', text: '🎁 Sent you £10', time: g.timeText });
      g.emit('changed');
      return this.refresh();
    }
    if (k === 'home') return this.view.app === 'home' ? this.close() : this.open('home');
    if (k === 'back') return this.open(this.view.app === 'chat' ? (this.view.from || 'messages') : 'home');
    if (k === 'app') return this.open(arg);
    if (k === 'chat') { const from = this.view.app; this.open('chat', arg); this.view.from = from; return; }
    if (k === 'reply') { g.reply(this.view.arg, arg); return this.refresh(); }
    if (k === 'go') { const p = arg === 'bus' || arg === 'town' ? PLACES.find(x => x.id === 'bus') : PLACES.find(x => x.id === arg); this.close(); this.hooks.goTo(p); return; }
    if (k === 'submit') { g.submit(arg); return this.refresh(); }
    if (k === 'post') {
      const post = g.postSelfie(this.hooks.nearestPlaceId());
      if (post) this.hooks.onPost?.(post);
      return this.refresh();
    }
    if (k === 'wear') { this.close(); return this.ui.showWardrobe(); }
    if (k === 'call') {
      const hello = g.startCall(arg);
      if (!hello) return this.refresh();
      this.call = { id: arg, lines: [{ from: 'them', text: hello }], said: new Set() };
      this.view = { app: 'call', arg };
      return this.render();
    }
    if (k === 'answer') {
      const id = this.view.arg;
      g.s.flags['call_' + id] = -1; // incoming calls never count against your own call
      const hello = g.startCall(id);
      this.call = { id, lines: [{ from: 'them', text: hello || 'Hello?' }], said: new Set() };
      if (id === 'mum') { g.change('stress', -6, true); g.emit('changed'); }
      this.view = { app: 'call', arg: id };
      return this.render();
    }
    if (k === 'decline') {
      const id = this.view.arg;
      if (id === 'mum') g.message('mum', 'Mum', 'You did not pick up. Ring me back!');
      else if (g.s.partner) g.message('partner', g.s.partner.name, 'Missed you. Call me later?');
      return this.close();
    }
    if (k === 'say') {
      const c = this.call;
      const topic = (g.callTopics(c.id).find(t => t.id === arg) || {}).text;
      c.said.add(arg);
      c.lines.push({ from: 'me', text: topic });
      c.lines.push({ from: 'them', text: g.callSay(c.id, arg) });
      if (arg === 'date') { this.call = null; return this.open('chat', 'partner'); }
      return this.render();
    }
    if (k === 'hangup') { this.call = null; return this.open('calls'); }
    if (k === 'askout') { g.askOut(arg); return this.refresh(); }
    if (k === 'date') { if (g.goOnDate(arg)) return this.close(); return this.refresh(); }
    if (k === 'breakup') { g.breakUp(); return this.open('friends'); }
    if (k === 'rank') { this.rankBy = arg; return this.refresh(); }
  }

  send(text) {
    const th = this.view.arg;
    if (th === 'campus') { this.hooks.sendCampus(text); return this.refresh(); }
    if (!th.startsWith('p:')) {
      if (this.game.chatText(th, text)) this.refresh();
      return;
    }
    if (th.startsWith('p:')) {
      const net = this.hooks.net();
      const live = this.live.get(th);
      if (!net?.sendDM(th.slice(2), text)) { this.ui.toast("You're offline. Messages to players need a connection.", 'bad'); return; }
      live.msgs.push({ from: 'me', text, time: this.game.timeText });
      this.refresh();
    }
  }

  // ---------- apps ----------
  app_home() {
    const g = this.game;
    const uniAlerts = g.openAssignments().filter(a => g.assignState(a).work >= a.work || a.due - g.dayInTerm <= 2).length;
    const badges = { messages: this.unreadCount(), uni: uniAlerts };
    const exam = g.examWeek ? ' · EXAM WEEK' : '';
    return {
      title: 'Home',
      html: `<div class="ph-clock">${g.timeText}</div>
        <div class="ph-date">${g.weekday} · Year ${g.year}, term ${g.termOfYear}, week ${g.weekInTerm} of 4${exam}${g.raining ? ' · 🌧' : ''}</div>
        ${(() => { const n = g.nextEvent(); return n ? `<div class="ph-event">${n.e.icon} <b>${n.e.name}</b> ${n.inDays === 0 ? 'today' : n.inDays === 1 ? 'tomorrow' : `in ${n.inDays} days`} · ${n.e.open[0]}:00</div>` : ''; })()}
        <div class="ph-apps">${APPS.map(a => `<button class="ph-app" data-act="app:${a.id}"><span class="ic" style="background:${a.bg}">${a.ic}${badges[a.id] ? `<i class="badge">${badges[a.id]}</i>` : ''}</span>${a.name}</button>`).join('')}</div>`,
    };
  }

  app_messages() {
    const g = this.game, net = this.hooks.net();
    const threads = Object.entries(g.s.threads).map(([id, th]) => ({ id, th, last: th.msgs[th.msgs.length - 1] }))
      .sort((a, b) => (b.last ? b.last.day * 100 + parseFloat(b.last.time) : 0) - (a.last ? a.last.day * 100 + parseFloat(a.last.time) : 0));
    const row = (act, icon, name, preview, unread, extra = '') => `<button class="ph-row" data-act="${act}"><span class="av">${icon}</span><span class="tx"><b>${esc(name)}</b><small>${esc(preview || '')}</small></span>${unread ? `<i class="badge">${unread}</i>` : extra}</button>`;
    const live = net?.live;
    let html = row('chat:campus', '🌍', 'Campus chat', live ? `${net.players.size + 1} online now · everyone on campus` : 'Offline: online chat needs a connection', 0);
    for (const t of threads) {
      const meta = threadMeta(t.id, g);
      html += row('chat:' + t.id, meta.icon, meta.name, t.last ? (t.last.from === 'me' ? 'You: ' : '') + t.last.text : '', t.th.unread);
    }
    for (const [id, th] of this.live) html += row('chat:' + id, '🟢', th.name + ' (online)', th.msgs[th.msgs.length - 1]?.text, th.unread);
    if (live && net.players.size) {
      html += '<div class="ph-h">Online now</div>';
      for (const [id, name] of net.players) if (!this.live.has('p:' + id)) html += row('chat:p:' + id, '🟢', name, 'Real player · tap to message', 0, '<span class="ph-pill">Message</span>');
    }
    return { title: 'Messages', html };
  }

  app_chat(id) {
    const g = this.game;
    let name, msgs, foot = '', sub = '';
    if (id === 'campus') {
      name = 'Campus chat';
      const net = this.hooks.net();
      sub = net?.live ? `${net.players.size + 1} online` : 'Offline';
      msgs = this.ui.campusLog.map(m => ({ from: m.me ? 'me' : m.name, text: m.text }));
      foot = net?.live ? inputBox('Message everyone on campus') : '<p class="ph-note">Online chat needs a connection.</p>';
    } else if (id.startsWith('p:')) {
      const th = this.live.get(id) || { name: this.hooks.net()?.players.get(id.slice(2)) || 'Player', msgs: [], unread: 0 };
      this.live.set(id, th);
      th.unread = 0;
      name = th.name; sub = 'Real player · online'; msgs = th.msgs;
      foot = `<div class="ph-chips" style="margin-bottom:6px"><button class="ph-chip" data-act="quick:📚 Study together at the library?">📚 Study?</button><button class="ph-chip" data-act="quick:🪩 Club tonight? Peckham Social 🔥">🪩 Club?</button><button class="ph-chip" data-act="gift">🎁 Send £10</button></div>` + this.composer(`Message ${th.name}`);
    } else {
      const th = (g.s.threads[id] ||= { msgs: [], unread: 0 });
      th.unread = 0;
      const meta = threadMeta(id, g);
      name = meta.name; msgs = th.msgs;
      if (id.startsWith('f:')) sub = friendLevel(g.s.friends[id.slice(2)] || 0);
      const replies = g.replies(id);
      if (id === 'uni') foot = '<button class="ph-pill big" data-act="app:uni">Open the Uni app</button>';
      else if (id === 'partner' && g.s.partner) {
        sub = `Together · bond ${g.s.partner.bond}`;
        foot = `<div class="ph-h" style="margin-top:0">Plan a date</div><div class="ph-chips">${DATES.map(d => { const why = g.dateBlocked(d); return `<button class="ph-chip" data-act="date:${d.id}" ${why ? 'disabled' : ''} title="${esc(why || '')}">${esc(d.name)} · ${fmt(d.cost)}</button>`; }).join('')}</div>`;
      }
      else if (replies.length) foot = `<div class="ph-chips">${replies.map(r => `<button class="ph-chip" data-act="reply:${r.id}" ${r.used ? 'disabled' : ''}>${esc(r.text)}${r.used ? ' ✓' : ''}</button>`).join('')}</div>`;
      if (id === 'partner' && g.s.partner || id === 'mum' || id === 'flat' || id.startsWith('f:')) foot += this.composer(`Message ${meta.name.replace(/^❤️ /, '')}`);
    }
    const group = id === 'flat' || id === 'campus';
    const html = `<div class="msgs">${msgs.length ? msgs.map((m, i) => bubble(m, i, id, group)).join('') : '<p class="ph-note">No messages yet. Say hi!</p>'}</div>`;
    this.badge();
    return { title: name, sub, html, foot };
  }

  app_friends() {
    const g = this.game, net = this.hooks.net();
    const list = Object.entries(g.s.friends).sort((a, b) => b[1] - a[1]);
    let html = '';
    if (g.s.partner) {
      const p = g.s.partner;
      html += `<div class="ph-love"><span class="av">❤️</span><span class="tx"><b>${esc(p.name)}</b><small>Together since day ${p.since} · bond ${p.bond}/100. Keep in touch or it fades.</small><span class="lv"><i style="width:${p.bond}%;background:#ff4f7b"></i></span></span><button class="ph-pill" data-act="chat:partner">Text</button></div>
        <button class="ph-link" data-act="breakup">Break up</button>`;
    }
    html += list.length ? '' : '<p class="ph-note">Tap students walking around campus to chat. Everyone you meet shows up here, and you can text them.</p>';
    for (const [n, lv] of list) {
      if (n === g.s.partner?.name) continue;
      const canAsk = !g.s.partner && lv >= 60;
      html += `<div class="ph-row"><span class="av">${esc(n[0])}</span><button class="tx" data-act="chat:f:${esc(n)}" style="background:none;text-align:left"><b>${esc(n)}</b><small>${friendLevel(lv)}</small><span class="lv"><i style="width:${lv}%"></i></span></button>${canAsk ? `<button class="ph-pill pink" data-act="askout:${esc(n)}" ${g.askOutBlocked(n) ? 'disabled' : ''}>❤️ Ask out</button>` : ''}<button class="ph-pill" data-act="chat:f:${esc(n)}">Text</button></div>`;
    }
    if (net?.live && net.players.size) {
      html += '<div class="ph-h">Real players online</div>';
      for (const [id, name] of net.players) html += `<button class="ph-row" data-act="chat:p:${id}"><span class="av">🟢</span><span class="tx"><b>${esc(name)}</b><small>On campus right now</small></span><span class="ph-pill">Message</span></button>`;
    }
    html += '<p class="ph-note">Chat in person, text and call to get closer. Mates (30+) share notes, close friends (50+) lend money, and at 60+ you can ask them out.</p>';
    return { title: 'Friends', sub: `${list.length} friends`, html };
  }

  app_uni() {
    const g = this.game, s = g.s, d = g.dayInTerm;
    const avg = g.uniAverage;
    const attendance = s.uni.held ? Math.round((s.uni.attended / s.uni.held) * 100) : 100;
    let html = `<div class="ph-cards">
      <div class="ph-card"><small>Term ${g.term} · week ${g.weekInTerm}</small><b>${g.examWeek ? 'Exam week' : `Day ${d} of 28`}</b></div>
      <div class="ph-card"><small>Average</small><b>${avg === null ? '–' : `${avg}% · ${classify(avg)}`}</b></div>
      <div class="ph-card"><small>Attendance</small><b>${attendance}%</b></div></div>`;
    html += '<div class="ph-h">Coursework</div>';
    for (const a of ASSIGNMENTS) {
      const st = g.assignState(a);
      let status, btn = '';
      if (st.done) status = st.mark === 0 ? '<span class="neg">Missed · 0%</span>' : `<span class="pos">Submitted · ${st.mark}% (${classify(st.mark)})</span>`;
      else if (d < a.set) status = `Set on ${g.dayLabel(a.set)}`;
      else {
        const left = a.due - d;
        status = `Due ${g.dayLabel(a.due)} 23:59 · ${Math.min(st.work, a.work)}/${a.work} sessions${left <= 2 ? ` · <span class="neg">${left === 0 ? 'due today' : left + ' days left'}</span>` : ''}`;
        btn = st.work >= a.work ? `<button class="ph-pill gold" data-act="submit:${a.id}">Submit</button>` : '<button class="ph-pill" data-act="go:library">Library</button>';
      }
      html += `<div class="ph-row static"><span class="av">📝</span><span class="tx"><b>${esc(a.title)}</b><small>${esc(a.module)} · ${status}</small></span>${btn}</div>`;
    }
    html += '<div class="ph-h">Exams · week 4, Sports Centre</div>';
    for (const e of EXAMS) {
      const r = s.uni.assign[g.examKey(e)];
      const status = r ? (r.mark === 0 ? '<span class="neg">Missed · 0%</span>' : r.mark == null ? 'In progress' : `<span class="pos">${r.mark}% (${classify(r.mark)})</span>`) : `${DAYS[e.wd - 1]} ${e.start}:00 · revision so far: ${s.uni.revision}`;
      html += `<div class="ph-row static"><span class="av">🖊️</span><span class="tx"><b>${esc(e.module)}</b><small>${status}</small></span>${!r && g.examWeek ? '<button class="ph-pill" data-act="go:sports">Go</button>' : ''}</div>`;
    }
    html += '<div class="ph-h">Lecture register</div>';
    const regs = Object.values(s.uni.register || {}).slice(-6).reverse();
    html += regs.length ? regs.map(r => `<div class="ph-line"><span>Day ${r.day} · ${esc(r.module)}</span><b class="${r.late ? 'neg' : 'pos'}">${esc(r.time)}${r.late ? ' late' : ' ✓'}</b></div>`).join('') : '<p class="ph-note">Tap your card on the green reader in the lecture theatre to register.</p>';
    html += '<div class="ph-h">Card log (tap in / out)</div>';
    html += (s.uni.log || []).slice(0, 6).map(v => `<div class="ph-line"><span>Day ${v.day} · ${esc(v.where)}</span><b>${esc(v.in)} → ${esc(v.out || 'on site')}</b></div>`).join('') || '<p class="ph-note">No taps yet. Tap in at the Weston Hall or Library gates.</p>';
    if (s.loans?.length) {
      html += '<div class="ph-h">Library loans</div>';
      html += s.loans.map(l => { const b = BOOKS.find(x => x.id === l.id); const left = l.due - s.day; return `<div class="ph-line"><span>${esc(b?.title || l.id)}</span><b class="${left < 0 ? 'neg' : ''}">${left < 0 ? `${-left}d overdue` : `due day ${l.due}`}</b></div>`; }).join('');
    }
    if (s.uni.marks.length) {
      html += '<div class="ph-h">All marks</div>';
      html += s.uni.marks.slice(-10).reverse().map(m => `<div class="ph-line"><span>T${m.term} · ${esc(m.title)}</span><b>${m.mark}%</b></div>`).join('');
    }
    html += '<p class="ph-note">Do coursework sessions in the Library, then submit here before 23:59 on the deadline. Revision opens in week 3. Your term average decides your grade: 70+ First, 60+ 2:1, 50+ 2:2, 40+ Third.</p>';
    return { title: 'Uni Portal', sub: `Term ${g.term}`, html };
  }

  app_timetable() {
    const g = this.game;
    let html = '';
    for (let wd = 1; wd <= 7; wd++) {
      const today = wd === g.weekdayIndex;
      const items = g.examWeek
        ? EXAMS.filter(e => e.wd === wd).map(e => `<span class="slot exam">${e.start}:00 EXAM: ${esc(e.module)} · Sports Centre</span>`)
        : LECTURES.filter(l => l.day === wd).map(l => {
          const done = g.s.attended[`${g.s.day - g.weekdayIndex + wd}:${l.start}`];
          return `<span class="slot">${String(l.start).padStart(2, '0')}:00–${l.start + l.hours}:00 ${esc(l.module)} · Weston Hall${done ? ' ✓' : ''}</span>`;
        });
      html += `<div class="ph-day ${today ? 'today' : ''}"><b>${DAYS[wd - 1]}</b><div>${items.join('') || '<span class="slot free">Free</span>'}</div></div>`;
    }
    html += '<p class="ph-note">Miss a lecture and Grades drop. Week 4 of every term is exam week, with no lectures.</p>';
    return { title: 'Timetable', sub: `Week ${g.weekInTerm} of term ${g.term}`, html };
  }

  app_bank() {
    const g = this.game, s = g.s;
    const rows = s.ledger.slice(0, 30).map(l => `<div class="ph-line"><span>Day ${l.day} ${l.time} · ${esc(l.note)}</span><b class="${l.amount >= 0 ? 'pos' : 'neg'}">${l.amount >= 0 ? '+' : ''}${fmt(l.amount)}</b></div>`).join('');
    return {
      title: 'Bank',
      html: `<button class="ph-row" data-act="savings"><span class="av">🏦</span><span class="tx"><b>Savings ${fmt(s.savings || 0)}</b><small>2% interest every Monday · tap to save or withdraw</small></span><span class="ph-pill">Manage</span></button><div class="ph-balance"><small>Current account</small><b class="${s.money < 0 ? 'neg' : ''}">${fmt(s.money)}</b><small>Overdraft up to £500 · rent ${fmt(HOUSING[s.housing].rent)} every Monday · businesses +${fmt(g.dailyIncome)}/day</small></div>
        <div class="ph-h">Transactions</div>${rows || '<p class="ph-note">No transactions yet.</p>'}`,
    };
  }

  app_jobs() {
    const g = this.game;
    const jobs = Object.entries(ACTIVITIES).filter(([, a]) => a.money?.type === 'JobWage' || a.money?.type === 'HustleProfit');
    let html = '';
    for (const [id, a] of jobs) {
      const place = PLACES.find(p => p.actions.includes(id)) || (TOWN.actions.includes(id) ? { id: 'bus', name: 'Town (bus stop)' } : null);
      const why = g.blocked(id);
      const hours = a.open ? `${a.open[0]}:00–${a.open[1] === 24 ? '00' : a.open[1]}:00` : '';
      html += `<button class="ph-row" data-act="go:${place?.id}"><span class="av">💼</span><span class="tx"><b>${esc(a.name)}</b><small>${esc(place?.name || '')} · ${hours}${why ? ' · ' + esc(why) : ''}</small></span><span class="ph-pill gold">+${fmt(a.money.amount)}</span></button>`;
    }
    html += `<div class="ph-h">Passive income</div><button class="ph-row" data-act="go:hub"><span class="av">🏢</span><span class="tx"><b>Your businesses</b><small>${g.s.businesses.length} owned · buy more at the Westmont Enterprise Hub</small></span><span class="ph-pill gold">+${fmt(g.dailyIncome)}/day</span></button>`;
    return { title: 'Jobs', sub: 'Tap a job to walk there', html };
  }

  app_map() {
    const html = '<button class="ph-pill big gold" data-act="bigmap" style="margin-bottom:10px">🗺️ Open the full map</button>' + [...PLACES].sort((a, b) => a.name.localeCompare(b.name)).map(p => `<button class="ph-row" data-act="go:${p.id}"><span class="av" style="background:${p.colour}"></span><span class="tx"><b>${esc(p.name)}</b><small>${esc(p.blurb)}</small></span><span class="ph-pill">Go</span></button>`).join('');
    return { title: 'Map', sub: 'Tap to walk there', html };
  }

  app_calls() {
    const g = this.game;
    let html = '<div class="ph-h" style="margin-top:4px">Contacts</div>';
    for (const c of g.contacts()) {
      const why = g.callBlocked(c.id);
      const sub = c.kind === 'mum' ? 'Family' : c.kind === 'partner' ? `Partner · bond ${g.s.partner.bond}` : friendLevel(c.level);
      html += `<div class="ph-row"><span class="av">${c.kind === 'mum' ? '👩🏾' : c.kind === 'partner' ? '❤️' : esc(c.name[0])}</span><span class="tx"><b>${esc(c.name)}</b><small>${esc(why || sub)}</small></span><button class="ph-pill green" data-act="call:${esc(c.id)}" ${why ? 'disabled' : ''}>📞 Call</button></div>`;
    }
    if (g.contacts().length < 2) html += '<p class="ph-note">Chat to students on campus to add friends. You can call friends at 20+.</p>';
    if (g.s.calls.length) {
      html += '<div class="ph-h">Recent</div>';
      html += g.s.calls.slice(0, 8).map(c => `<div class="ph-line"><span>${esc(threadMeta(c.who, g).name)}</span><b>Day ${c.day} ${esc(c.time)}</b></div>`).join('');
    }
    return { title: 'Calls', sub: 'One call each a day', html };
  }

  app_ringing(id) {
    const name = id === 'mum' ? 'Mum ❤️' : this.game.s.partner?.name || 'Unknown';
    return {
      title: 'Incoming call',
      html: `<div class="ph-callscreen ringing"><div class="big-av">${id === 'mum' ? '👩🏾' : '❤️'}</div><b>${esc(name)}</b><small>is calling…</small></div>`,
      foot: '<div class="ph-callbtns"><button class="ph-round red" data-act="decline">✕<small>Decline</small></button><button class="ph-round green" data-act="answer">📞<small>Answer</small></button></div>',
    };
  }

  app_call(id) {
    const g = this.game, c = this.call;
    if (!c) return this.app_calls();
    const name = threadMeta(id, g).name;
    const topics = g.callTopics(id).filter(t => !c.said.has(t.id));
    return {
      title: name, sub: 'On a call',
      html: `<div class="ph-callscreen"><div class="big-av">${id === 'mum' ? '👩🏾' : id === 'partner' ? '❤️' : esc(name[0])}</div><b>${esc(name)}</b><small>${c.lines.length > 1 ? 'Connected' : 'Connected · say something'}</small></div>
        <div class="msgs">${c.lines.map(l => `<div class="bub ${l.from === 'me' ? 'me' : 'them'}">${esc(l.text)}</div>`).join('')}</div>`,
      foot: `<div class="ph-chips">${topics.map(t => `<button class="ph-chip" data-act="say:${t.id}">${esc(t.text)}</button>`).join('')}</div><button class="ph-pill big red" data-act="hangup" style="margin-top:8px">End call</button>`,
    };
  }

  app_ranks() {
    const g = this.game, net = this.hooks.net();
    const by = this.rankBy || 'worth';
    const rows = [{ name: g.s.name + ' (you)', me: true, ...g.myStats() }, ...g.rivals()];
    if (net?.live) for (const [id, st] of net.stats) if (st) rows.push({ name: (net.players.get(id) || 'Player') + ' 🟢', live: true, ...st });
    rows.sort((a, b) => (b[by] || 0) - (a[by] || 0));
    const val = r => by === 'worth' ? fmt(r.worth) : by === 'rep' ? `Rep ${r.rep}` : `${r.avg}%`;
    const tabs = [['worth', 'Net worth'], ['rep', 'Rep'], ['avg', 'Grades']].map(([k, l]) => `<button class="ph-chip ${by === k ? 'on' : ''}" data-act="rank:${k}">${l}</button>`).join('');
    const html = `<div class="ph-chips" style="margin-bottom:8px">${tabs}</div>` + rows.slice(0, 25).map((r, i) => `<div class="ph-rank ${r.me ? 'me' : ''}"><span class="pos">${i < 3 ? ['🥇', '🥈', '🥉'][i] : i + 1}</span><b>${esc(r.name)}</b><span class="val">${val(r)}</span></div>`).join('') +
      `<p class="ph-note">${net?.live ? 'Real players online show with 🟢. ' : ''}Net worth is your money plus what your businesses are worth.</p>`;
    return { title: 'Leaderboard', sub: net?.live ? `${net.players.size + 1} online` : 'Campus', html };
  }

  app_gram() {
    const g = this.game;
    const why = g.canPost();
    const here = this.hooks.nearestPlaceId();
    const where = PLACES.find(p => p.id === here)?.name || 'campus';
    let html = `<button class="ph-post" data-act="app:camera" ${why ? 'disabled' : ''}><span>📷</span><span><b>${why ? 'Posted today' : 'Take a snap and post it'}</b><small>${why ? 'Come back tomorrow' : `At ${esc(where)} · real photos get more likes`}</small></span></button>`;
    if (!why) html += '<button class="ph-link" data-act="post">Quick post (no photo)</button>';
    html += g.s.feed.map(p => { const img = p.img && Snaps.get(p.img); return `<div class="ph-feed ${p.mine ? 'mine' : ''}"><div class="who"><span class="av">${esc(p.who[0] || '?')}</span><b>${esc(p.who)}</b><small>Day ${p.day} ${esc(p.time || '')}</small></div>${img ? `<img class="pic photo" src="${img}" alt=""><div class="cap">${esc(p.text)}</div>` : `<div class="pic" style="background:${picColour(p.who + p.text)}">${esc(p.text)}</div>`}<div class="likes">❤️ ${p.likes}</div></div>`; }).join('') || '<p class="ph-note">Nothing yet. New posts appear every morning.</p>';
    return { title: 'Campusgram', html };
  }

  // ---------- composer, voice notes ----------
  composer(ph) {
    if (this.rec && this.rec.thread === this.view.arg) {
      return `<div class="ph-rec"><span class="dot"></span><b class="rt">0:00</b><span class="wave">${'<i></i>'.repeat(14)}</span><button class="ph-pill" data-act="vncancel">Cancel</button><button class="ph-pill gold" data-act="vnstop">Send ➤</button></div>`;
    }
    return `<form class="ph-input"><button type="button" class="ph-ic" data-act="snapto" aria-label="Send a snap">📷</button><input maxlength="200" placeholder="${esc(ph)}" autocomplete="off" /><button type="button" class="ph-ic" data-act="vn" aria-label="Voice note">🎤</button><button>Send</button></form>`;
  }

  async startVN() {
    const thread = this.view.arg;
    if (this.rec) return;
    if (thread.startsWith('p:') && !this.hooks.net()?.live) return this.ui.toast("You're offline.", 'bad');
    this.rec = { thread, t0: performance.now(), ctl: null };
    this.refresh();
    if (!canRecord()) return; // simulated note: Send just sends a short one
    try {
      const ctl = await startRecording(8);
      if (!this.rec || this.rec.thread !== thread) { ctl.cancel(); return; }
      this.rec.ctl = ctl; this.rec.t0 = ctl.t0;
      ctl.done.then(r => this.finishVN(r));
    } catch {
      if (thread.startsWith('p:')) { this.rec = null; this.ui.toast('Microphone blocked. Allow the mic to send voice notes to players.', 'bad'); return this.refresh(); }
      this.ui.toast('Microphone blocked, so a quick voice note was recorded instead.', 'msg');
    }
  }
  tickRec() {
    clearInterval(this.recTimer);
    this.recTimer = setInterval(() => {
      const el = document.querySelector('.phone .ph-rec .rt');
      if (!this.rec || !el) return clearInterval(this.recTimer);
      const sec = Math.min(8, Math.floor((performance.now() - this.rec.t0) / 1000));
      el.textContent = `0:0${sec}`;
      if (!this.rec.ctl && sec >= 8) this.finishVN(null);
    }, 200);
  }
  finishVN(r) {
    const rec = this.rec;
    this.rec = null;
    clearInterval(this.recTimer);
    if (!rec || rec.thread !== this.view?.arg && !r) { this.refresh(); return; }
    const dur = r?.dur || Math.max(1, Math.min(8, Math.round((performance.now() - rec.t0) / 1000)));
    const id = r ? VoiceNotes.add(r.url) : null;
    const vn = { dur, ...(id ? { id } : {}) };
    const th = rec.thread;
    if (th.startsWith('p:')) {
      const net = this.hooks.net();
      if (!r || !net?.sendVN(th.slice(2), r.b64, dur)) { this.ui.toast('That voice note was too long or you went offline.', 'bad'); return this.refresh(); }
      const live = this.live.get(th);
      live?.msgs.push({ from: 'me', text: '🎤 Voice note', vn, time: this.game.timeText });
    } else this.game.chatText(th, '🎤 Voice note', { vn }, 'vn');
    this.hooks.sfx?.('send');
    this.refresh();
  }
  playVN(arg, el) {
    const i = arg.lastIndexOf(':');
    const thread = arg.slice(0, i), idx = +arg.slice(i + 1);
    const msgs = thread.startsWith('p:') ? this.live.get(thread)?.msgs : this.game.s.threads[thread]?.msgs;
    const m = msgs?.[idx];
    if (!m?.vn) return;
    document.querySelectorAll('.phone .vn.playing').forEach(b => b.classList.remove('playing'));
    el.classList.add('playing');
    const url = m.vn.id && VoiceNotes.url(m.vn.id);
    const p = url ? playUrl(url) : babble(this.hooks.audioCtx?.(), m.from === 'me' ? this.game.s.name : m.from, m.vn.dur);
    p.then(() => el.classList.remove('playing'));
  }

  // ---------- Snap camera ----------
  get cam() { return (this._cam ||= { selfie: true, filter: 'none', sticker: '', caption: '', sendTo: null }); }
  startCamera() {
    this.stopCamera();
    const draw = () => {
      const c = document.querySelector('.phone canvas.vf');
      if (!c || this.view?.app !== 'camera') return;
      this.hooks.snap?.(c, { ...this.cam, place: this.placeName() });
    };
    draw();
    this.camTimer = setInterval(draw, 160);
  }
  stopCamera() { clearInterval(this.camTimer); this.camTimer = null; }
  placeName() { const id = this.hooks.nearestPlaceId(); return (PLACES.find(p => p.id === id) || this.hooks.placeHere?.())?.name || ''; }
  camAct(arg) {
    const [what, val] = arg.split('=');
    if (what === 'flip') this.cam.selfie = !this.cam.selfie;
    if (what === 'filter') this.cam.filter = val;
    if (what === 'sticker') this.cam.sticker = val;
    this.render(true);
    this.startCamera();
  }
  shutter() {
    const c = document.createElement('canvas');
    c.width = 360; c.height = 480;
    this.hooks.snap?.(c, { ...this.cam, place: this.placeName() });
    this.hooks.sfx?.('shutter');
    const img = c.toDataURL('image/jpeg', 0.72);
    const id = Snaps.add(img);
    this.shot = { id, caption: this.cam.caption.trim() };
    this.game.completed('Snap');
    this.open('snapreview');
  }
  async small(id) {
    const src = Snaps.get(id);
    if (!src) return null;
    const im = new Image();
    await new Promise(r => { im.onload = r; im.onerror = r; im.src = src; });
    const c = document.createElement('canvas'); c.width = 240; c.height = 320;
    c.getContext('2d').drawImage(im, 0, 0, 240, 320);
    return c.toDataURL('image/jpeg', 0.6);
  }
  async snapAct(arg) {
    const g = this.game, shot = this.shot;
    if (!shot) return;
    const [what, ...rest] = arg.split(':');
    const to = rest.join(':');
    if (what === 'retake') return this.open('camera');
    if (what === 'post') {
      const post = g.postSelfie(this.hooks.nearestPlaceId(), { img: shot.id, caption: shot.caption || null });
      if (post) { this.hooks.onPost?.({ ...post, img: await this.small(shot.id) }); this.ui.toast('Posted to Campusgram 📸', 'good'); return this.open('gram'); }
      return this.refresh();
    }
    if (what === 'send') {
      const caption = shot.caption || '📷 Snap';
      if (to.startsWith('p:')) {
        const img = await this.small(shot.id);
        if (!this.hooks.net()?.sendSnap(to.slice(2), img, shot.caption)) return this.ui.toast("You're offline.", 'bad');
        const th = this.live.get(to) || { name: this.hooks.net()?.players.get(to.slice(2)) || 'Player', msgs: [], unread: 0 };
        th.msgs.push({ from: 'me', text: caption, snap: shot.id, time: g.timeText });
        this.live.set(to, th);
      } else if (!g.chatText(to, caption, { snap: shot.id }, 'snap')) return this.ui.toast("Can't send that there.", 'bad');
      this.cam.sendTo = null;
      this.ui.toast('Snap sent ✓', 'good');
      this.open('chat', to); this.view.from = 'messages';
    }
  }

  app_camera() {
    const c = this.cam;
    return {
      title: 'Snap', sub: c.sendTo ? `Sending to ${this.targetName(c.sendTo)}` : (c.selfie ? 'Selfie camera' : 'Back camera'),
      html: `<div class="cam-wrap"><canvas class="vf" width="270" height="360"></canvas>
        <button class="cam-flip" data-act="cam:flip" aria-label="Flip camera">🔄</button>
        <button class="cam-gal" data-act="gallery" aria-label="Gallery">🖼️</button></div>
        <div class="ph-chips cam-row">${FILTERS.map(f => `<button class="ph-chip ${c.filter === f.id ? 'on' : ''}" data-act="cam:filter=${f.id}">${f.name}</button>`).join('')}</div>
        <div class="ph-chips cam-row">${STICKERS.map(s => `<button class="ph-chip ${c.sticker === s ? 'on' : ''}" data-act="cam:sticker=${s}">${s || 'No sticker'}</button>`).join('')}</div>`,
      foot: `<div class="cam-foot"><input class="cam-cap" maxlength="40" placeholder="Add a caption…" value="${esc(c.caption)}"><button class="cam-shutter" data-act="shutter" aria-label="Take photo"></button></div>`,
    };
  }

  sendTargets() {
    const g = this.game, out = [];
    if (this.cam.sendTo) out.push(this.cam.sendTo);
    if (g.s.partner) out.push('partner');
    out.push('mum', 'flat');
    Object.entries(g.s.friends).sort((a, b) => b[1] - a[1]).slice(0, 8).forEach(([n]) => n !== g.s.partner?.name && out.push('f:' + n));
    const net = this.hooks.net();
    if (net?.live) for (const [id] of net.players) out.push('p:' + id);
    return [...new Set(out)];
  }
  targetName(t) { if (t.startsWith('p:')) return (this.hooks.net()?.players.get(t.slice(2)) || this.live.get(t)?.name || 'Player') + ' 🟢'; return threadMeta(t, this.game).name; }

  app_snapreview() {
    const shot = this.shot, why = this.game.canPost();
    const img = shot && Snaps.get(shot.id);
    return {
      title: 'Your snap', sub: shot?.caption || 'Saved to your gallery',
      html: `${img ? `<img class="snap-full" src="${img}" alt="">` : '<p class="ph-note">Photo missing.</p>'}
        <button class="ph-pill big gold" data-act="snap:post" ${why ? 'disabled' : ''}>📸 ${why ? 'Already posted today' : 'Post to Campusgram'}</button>
        <div class="ph-h">Send to</div>
        <div class="ph-chips">${this.sendTargets().map(t => `<button class="ph-chip" data-act="snap:send:${esc(t)}">${esc(this.targetName(t))}</button>`).join('')}</div>`,
      foot: '<button class="ph-pill big" data-act="snap:retake">📷 Take another</button>',
    };
  }

  app_gallery() {
    const ids = Snaps.list();
    return {
      title: 'Gallery', sub: `${ids.length} snaps`,
      html: ids.length ? `<div class="ph-gallery">${ids.map(id => `<button data-act="view:${id}"><img src="${Snaps.get(id)}" alt=""></button>`).join('')}</div>` : '<p class="ph-note">No snaps yet. Open the Snap app and take one.</p>',
    };
  }
  app_viewer() {
    const id = this.viewing;
    this.shot = { id, caption: '' };
    return this.app_snapreview();
  }

  // ---------- Nightlife ----------
  app_nightlife() {
    const g = this.game, h = g.s.hour, open = h >= 20 || h < 4;
    const clubs = PLACES.filter(p => p.club);
    const mate = g.s.flags.clubMate === g.s.day ? g.s.flags.clubMateName : null;
    let html = `<div class="ph-cards"><div class="ph-card"><small>Clubs</small><b>${open ? '🟢 Open now' : '🔴 Closed · opens 20:00'}</b></div><div class="ph-card"><small>Entry</small><b>${fmt(CLUB_ENTRY)}</b></div></div>`;
    if (mate) html += `<p class="ph-note">🪩 ${esc(mate)} is coming out with you tonight. Bonus Rep in any club.</p>`;
    for (const c of clubs) {
      const gen = GENRES[c.club];
      html += `<button class="ph-row" data-act="go:${c.id}"><span class="av" style="background:${c.colour}">🎵</span><span class="tx"><b>${esc(c.name)}</b><small>${esc(gen.name)} · ${gen.bpm} bpm · ${esc(c.blurb)}</small></span><span class="ph-pill ${open ? 'gold' : ''}">Go</span></button>`;
    }
    html += '<p class="ph-note">Each club plays its own music. Request songs from the DJ, dance, and meet people. Text a mate "club tonight?" to bring them along.</p>';
    return { title: 'Nightlife', sub: 'City centre, east of campus', html };
  }

  // ---------- Goals: daily challenges and achievements ----------
  app_goals() {
    const g = this.game, ch = g.challenges, got = Object.keys(g.s.achieved || {}).length;
    let html = '<div class="ph-h" style="margin-top:4px">Today\'s challenges</div>';
    html += ch.map(c => `<div class="ph-row static"><span class="av">${c.done ? '✅' : '🎯'}</span><span class="tx"><b>${esc(c.text)}</b><small>${c.prog}/${c.count} · £15 and Rep +2</small><span class="lv"><i style="width:${c.prog / c.count * 100}%"></i></span></span></div>`).join('');
    html += '<p class="ph-note">Finish all three for a £20 bonus. New challenges every morning.</p>';
    html += `<div class="ph-h">Achievements · ${got}/${ACHIEVEMENTS.length}</div>`;
    html += ACHIEVEMENTS.map(a => { const d = g.s.achieved?.[a.id]; return `<div class="ph-line" style="${d ? '' : 'opacity:.5'}"><span>${d ? a.icon : '🔒'} <b>${esc(a.name)}</b> · ${esc(a.text)}</span><b>${d ? 'Day ' + d : ''}</b></div>`; }).join('');
    return { title: 'Goals', sub: `${ch.filter(c => c.done).length}/3 today`, html };
  }

  // ---------- Ads Manager: real brands on every billboard ----------
  async loadAds() {
    const cloud = this.hooks.cloud?.();
    try {
      const c = await client();
      if (!c) return;
      const pk = await c.from('store_products').select('*').eq('kind', 'ad').eq('active', true).order('sort');
      const mine = cloud?.user ? await c.from('game_ads').select('*').eq('owner', cloud.user.id).order('created_at', { ascending: false }) : { data: [] };
      const live = await c.from('game_ads').select('id', { count: 'exact', head: true }).eq('active', true);
      this.ads = { pkgs: pk.data || [], mine: mine.data || [], live: live.count || 0 };
    } catch { this.ads = { pkgs: [], mine: [], live: 0 }; }
    if (this.view?.app === 'adsmgr') this.render(true);
  }
  app_adsmgr() {
    const A = this.ads, pence = p => `£${(p / 100).toFixed(2).replace(/\.00$/, '')}`;
    const ST = { awaiting_payment: ['Unpaid', 'red'], in_review: ['In review', 'gold'], live: ['Live', 'green'], rejected: ['Not approved', 'red'], ended: ['Ended', ''] };
    let html = `<div class="ph-card" style="background:linear-gradient(135deg,#2747ff,#0b1a6b)"><b style="font-size:17px">📢 Advertise on Freshers</b><small style="display:block;opacity:.9;margin-top:4px">Put your real brand on every billboard in the game. Students tap it to visit your site. Every ad is checked before it goes live.</small></div>`;
    if (!A) return { title: 'Ads Manager', html: html + '<p class="ph-note">Loading...</p>' };
    html += `<div class="ph-h">Your campaigns</div>`;
    html += A.mine.length ? A.mine.map(a => {
      const st = a.status === 'live' && a.ends_at && Date.parse(a.ends_at) < Date.now() ? 'ended' : a.status;
      const [label, col] = ST[st] || [st, ''];
      return `<div class="ph-row static"><span class="av" style="background:${esc(a.colour || '#121214')}">${a.image_url ? '🖼️' : '📢'}</span><span class="tx"><b>${esc(a.brand)}: ${esc(a.headline)}</b><small>${st === 'live' && a.ends_at ? `Running until ${new Date(a.ends_at).toLocaleDateString('en-GB')}` : esc(a.review_note || A.pkgs.find(p => p.id === a.package)?.name || '')}</small></span>${st === 'awaiting_payment' ? `<button class="ph-pill gold" data-act="adspay:${a.id}">Pay</button>` : `<span class="ph-pill ${col}">${label}</span>`}</div>`;
    }).join('') : '<p class="ph-note">No campaigns yet. Create one in a couple of minutes.</p>';
    html += `<button class="ph-pill big" data-act="adsnew" style="margin-top:8px">➕ New campaign</button>`;
    html += `<div class="ph-h">Prices</div>` + (A.pkgs.length ? A.pkgs.map(p => `<div class="ph-line"><span><b>${esc(p.name)}</b> · ${esc(p.blurb || '')}</span><b>${pence(p.price_pence)}</b></div>`).join('') : '<p class="ph-note">Ad packages are coming soon.</p>');
    html += `<div class="ph-h">Just for fun</div><button class="ph-row" data-act="adsgame"><span class="av">🎮</span><span class="tx"><b>In-game billboard</b><small>Put your character's name up with in-game money at the AdSpace Agency</small></span><span class="ph-pill">Go ›</span></button>`;
    html += `<button class="ph-pill" data-act="adsrefresh" style="margin-top:10px">↻ Refresh</button><p class="ph-note">${A.live} ad${A.live === 1 ? '' : 's'} running in the game right now.</p>`;
    return { title: 'Ads Manager', sub: 'Real brands, real billboards', html };
  }

  // ---------- Zoom Cabs ----------
  app_cab() {
    const home = this.hooks.homeId?.();
    const ids = [home, 'lecture', 'library', 'su', 'degesh', 'station', 'freshmart', 'bank', 'club-afro', 'arena', 'boxoffice', 'police'].filter((v, i, a) => v && a.indexOf(v) === i);
    const rows = ids.map(id => {
      const p = PLACES.find(x => x.id === id), q = this.hooks.cabQuote?.(id);
      if (!p || !q) return '';
      return `<button class="ph-row" data-act="ride:${id}" ${q.metres < 40 ? 'disabled' : ''}><span class="av" style="background:${p.colour}">${id === home ? '🏠' : '📍'}</span><span class="tx"><b>${esc(p.name)}</b><small>${q.metres} m · ${Math.round(q.hours * 60)} min ride${q.metres < 40 ? ' · you\'re right here' : ''}</small></span><span class="ph-pill gold">${fmt(q.price)}</span></button>`;
    }).join('');
    return { title: 'Zoom Cabs', sub: 'Tap to get a ride', html: rows + '<button class="ph-pill big" data-act="bigmap" style="margin-top:8px">🗺️ Pick anywhere on the map</button><p class="ph-note">£3 plus 6p a metre. Faster than walking, and you can ride with a full bag of shopping.</p>' };
  }

  // ---------- Go Live ----------
  app_live() {
    const g = this.game, why = g.liveBlocked();
    const here = this.hooks.liveSpot?.() || 'campus';
    return {
      title: 'Go Live', sub: 'Stream to everyone on campus',
      html: `<div class="ph-callscreen"><div class="big-av">🔴</div><b>${g.s.lives || 0} lives so far</b><small>Best spots: the DEGESH store ring light, a club, or the Arena on show night. Better fits and more Rep pull bigger crowds.</small></div>
        <p class="ph-note">You're at: <b>${esc(here)}</b>. Viewers send gifts (real game money) and every live gets you Rep. Once a day.</p>`,
      foot: `<button class="ph-pill big ${why ? '' : 'red'}" data-act="golive" ${why ? 'disabled' : ''}>${why ? esc(why) : '🔴 Go live now'}</button>`,
    };
  }

  // ---------- Wallet: tickets, fines, ad campaigns ----------
  app_wallet() {
    const g = this.game, s = g.s;
    let html = `<div class="ph-balance"><small>Contactless · ${esc(s.name)}</small><b class="${s.money < 0 ? 'neg' : ''}">${fmt(s.money)}</b><small>Tap your phone to pay anywhere in the game</small></div>`;
    html += '<div class="ph-h">Tickets</div>';
    const tix = s.tickets.filter(t => t.day >= s.day && !t.used);
    html += tix.length ? tix.map(t => { const sh = SHOWS.find(x => x.id === t.show); const when = t.day === s.day ? 'Tonight' : `Day ${t.day}`; return `<button class="ph-row" data-act="ticket:${t.code}"><span class="av">${sh.icon}</span><span class="tx"><b>${esc(sh.act)}</b><small>${esc(sh.name)} · ${when} 20:00 · ${sh.venue === 'arena' ? 'Westway Arena' : 'Laugh Factory'}</small></span><span class="ph-pill gold">Show</span></button>`; }).join('') : '<p class="ph-note">No tickets yet.</p>';
    html += '<button class="ph-pill big" data-act="boxoffice" style="margin-top:6px">🎟️ Buy tickets</button>';
    if (s.fines) html += `<div class="ph-h">Fines</div><div class="ph-row static"><span class="av">👮🏾</span><span class="tx"><b>${fmt(s.fines)} outstanding</b><small>Westway Police · traffic</small></span><button class="ph-pill red" data-act="payfines">Pay</button></div>`;
    const ads = g.activeAds;
    if (ads.length) html += '<div class="ph-h">Your billboard ads</div>' + ads.map(a => `<div class="ph-line"><span>📢 "${esc(a.text)}"</span><b>until day ${a.until}</b></div>`).join('');
    return { title: 'Wallet', html };
  }
  app_ticketqr() {
    const t = this.game.s.tickets.find(x => x.code === this.ticketView);
    if (!t) return this.app_wallet();
    const sh = SHOWS.find(x => x.id === t.show);
    let cells = '';
    let h = 0; for (const c of t.code) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    for (let i = 0; i < 121; i++) { h = (h * 1103515245 + 12345) >>> 0; const corner = (i % 11 < 3 && i < 33) || (i % 11 > 7 && i < 33) || (i % 11 < 3 && i > 87); cells += `<i class="${corner || (h >> 16) & 1 ? 'on' : ''}"></i>`; }
    return {
      title: 'Ticket', sub: sh.name,
      html: `<div class="tix"><small>${sh.venue === 'arena' ? 'WESTWAY ARENA' : 'LAUGH FACTORY'}</small><b>${esc(sh.act)}</b><span>${esc(sh.name)} · Day ${t.day} · Doors 20:00</span><div class="qr">${cells}</div><code>${t.code}</code><small>Show this at the door</small></div>`,
    };
  }

  // ---------- Story ----------
  app_story() {
    const g = this.game, st = g.s.story;
    let html = '';
    if (g.intl) {
      const done = ARRIVAL.filter(a => g.s.arrival[a.id]).length;
      html += `<div class="ph-row static ${done < ARRIVAL.length ? 'cur' : ''}"><span class="av">${g.country.flag}</span><span class="tx"><b>Settling in the UK</b><small>${done}/${ARRIVAL.length} done${done === ARRIVAL.length ? ' · ✅' : ' · reward £50, Rep +5'}</small></span></div>`;
      if (done < ARRIVAL.length) html += `<div class="ph-steps">${ARRIVAL.map(a => `<div class="${g.s.arrival[a.id] ? 'done' : ''}">${g.s.arrival[a.id] ? '✅' : a.icon} ${esc(a.text)}</div>`).join('')}<small>Work limit: ${g.workHours}/20 hours this week</small></div>`;
    }
    STORY.forEach((c, i) => {
      const done = i < st.ch, cur = i === st.ch;
      html += `<div class="ph-row static ${cur ? 'cur' : ''}" style="${!done && !cur ? 'opacity:.45' : ''}"><span class="av">${c.icon}</span><span class="tx"><b>Chapter ${i + 1}: ${esc(c.title)}</b><small>${esc(c.who)} · ${esc(c.role)}${done ? ' · ✅ done' : cur && !st.started ? ' · starting soon' : ''}</small></span>${cur && st.started ? `<button class="ph-pill" data-act="chat:f:${esc(c.who)}">Text</button>` : ''}</div>`;
      if (cur && st.started) html += `<div class="ph-steps">${c.steps.map((s, k) => `<div class="${k < st.step ? 'done' : k === st.step ? 'now' : ''}">${k < st.step ? '✅' : k === st.step ? '👉' : '▫️'} ${esc(s[0])}${k === st.step && s[2] > 1 ? ` (${st.progress}/${s[2]})` : ''}</div>`).join('')}<small>Reward: ${fmt(c.reward.money)} · Rep +${c.reward.rep}</small></div>`;
    });
    if (st.ch >= STORY.length) html += `<p class="ph-note">👑 ${esc(g.s.title || 'Legend')}. You finished the story. More chapters soon.</p>`;
    html += `<div class="ph-h">DEGESH tags</div><div class="ph-cards"><div class="ph-card"><small>Found</small><b>${g.s.tags.length}/${TAG_SPOTS.length}</b></div><div class="ph-card"><small>Reward</small><b>Gold Tag tracksuit</b></div></div><p class="ph-note">Blue DGH tags are sprayed on electric boxes around campus and the city. Walk up to one to collect it.</p>`;
    return { title: 'Story', sub: STORY[st.ch] ? STORY[st.ch].title : 'Complete', html };
  }

  // ---------- DEGESH ----------
  app_degesh() {
    const up = Feeds.upcoming, rel = Feeds.released, L = Feeds.live;
    let html = '';
    if (L?.url) html += `<a class="livebar ${L.on ? 'on' : ''}" href="${esc(L.url)}" target="_blank" rel="noopener">${L.on ? '🔴 LIVE NOW · ' + esc(L.title) : '🎵 DEGESH on TikTok'} ↗</a>`;
    if (up) html += `<div class="ph-row static"><span class="av">⏳</span><span class="tx"><b>Next drop: ${esc(up.name)}</b><small>${new Date(up.releaseAt).toLocaleString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</small></span></div>`;
    html += '<div class="ph-h">Out now</div>' + rel.slice(0, 8).map(d => `<a class="ph-row" href="${esc(d.url)}" target="_blank" rel="noopener" style="text-decoration:none;color:inherit"><span class="av" style="background:${d.colour}"></span><span class="tx"><b>${esc(d.name)}</b><small>${esc(d.line)} · £${(d.price / 100).toFixed(0)}</small></span><span class="ph-pill">Shop ↗</span></a>`).join('');
    html += '<button class="ph-pill big gold" data-act="drops" style="margin-top:8px">Wear them in the game</button><p class="ph-note">New drops land here the moment they go live on degeshfashions.com.</p>';
    return { title: 'DEGESH', sub: Feeds.source === 'live' ? 'Live from degeshfashions.com' : 'Latest collection', html };
  }

  // ---------- FoodDash ----------
  dashAct(arg) {
    const [what, i] = arg.split(':');
    if (what === 'take') { const o = this.hooks.dashOrders()[+i]; if (o && this.hooks.startDelivery(o)) this.close(); else this.refresh(); }
    if (what === 'cancel') { this.hooks.cancelDelivery(); this.refresh(); }
  }
  app_fooddash() {
    const g = this.game, job = this.hooks.delivery(), h = g.s.hour;
    const open = h >= 10 && h < 23;
    let html = `<div class="ph-cards"><div class="ph-card"><small>Today</small><b>${fmt(g.s.incomeToday.Delivery || 0)}</b></div><div class="ph-card"><small>Deliveries</small><b>${g.s.flags.dashDone || 0}</b></div><div class="ph-card"><small>Hours</small><b>10:00–23:00</b></div></div>`;
    if (job) {
      html += `<div class="ph-h">Current order</div><div class="ph-row static"><span class="av">🛵</span><span class="tx"><b>${esc(job.food)}</b><small>${job.stage === 'pickup' ? `Pick up at ${esc(job.from.name)}` : `Deliver to ${esc(job.to.name)}`} · ${fmt(job.pay)}</small></span><button class="ph-pill red" data-act="dash:cancel">Cancel</button></div>`;
    } else if (!open) html += '<p class="ph-note">FoodDash is closed. Orders come in from 10:00 to 23:00.</p>';
    else {
      html += '<div class="ph-h">Orders near you</div>';
      html += this.hooks.dashOrders().map((o, i) => `<button class="ph-row" data-act="dash:take:${i}"><span class="av">${o.icon}</span><span class="tx"><b>${esc(o.food)}</b><small>${esc(o.from.name)} → ${esc(o.to.name)} · ${o.dist} m · ${Math.round(o.time)} s</small></span><span class="ph-pill gold">${fmt(o.pay)}</span></button>`).join('');
    }
    html += `<p class="ph-note">Grab the food, then drop it at the door before the timer runs out. Fast drops get a tip. Faster on a bike, scooter or car. Daily limit ${fmt(25000)}.</p>`;
    return { title: 'FoodDash', sub: 'Deliver food around the city', html };
  }
}

function threadMeta(id, g) {
  if (id === 'partner') return { name: g?.s.partner ? `❤️ ${g.s.partner.name}` : 'Ex', icon: '❤️' };
  if (THREADS[id]) return THREADS[id];
  if (id.startsWith('f:')) return { name: id.slice(2), icon: id[2] };
  return { name: id, icon: '💬' };
}
function friendLevel(lv) { return lv >= 60 ? `Close friend · ${lv}` : lv >= 30 ? `Mate · ${lv}` : `Acquaintance · ${lv}`; }
function bubble(m, i, thread, group) {
  const who = group && m.from !== 'me' ? `<b>${esc(m.from)}</b>` : '';
  const time = m.time ? `<small>${esc(m.time)}</small>` : '';
  let body = esc(m.text);
  if (m.vn) {
    const bars = Array.from({ length: 16 }, (_, k) => `<i style="height:${4 + ((k * 7 + i * 3) % 11) * 1.4}px"></i>`).join('');
    body = `<button class="vn" data-act="play:${esc(thread)}:${i}"><span class="pl">▶</span><span class="bars">${bars}</span><span class="d">0:0${Math.min(9, m.vn.dur)}</span></button>${m.vn.npc && m.text ? `<em class="tr">“${esc(m.text)}”</em>` : ''}`;
  } else if (m.snap) {
    const src = Snaps.get(m.snap);
    body = src ? `<button class="snapb" data-act="view:${esc(m.snap)}"><img src="${src}" alt=""></button>${m.text && m.text !== '📷 Snap' ? `<span>${esc(m.text)}</span>` : ''}` : '📷 Snap (expired)';
  }
  return `<div class="bub ${m.from === 'me' ? 'me' : 'them'}${m.vn ? ' vnb' : ''}${m.snap ? ' snapbub' : ''}">${who}${body}${time}</div>`;
}
function inputBox(ph) { return `<form class="ph-input"><input maxlength="200" placeholder="${esc(ph)}" autocomplete="off" /><button>Send</button></form>`; }
function picColour(seed) {
  let h = 0;
  for (const c of seed) h = (h * 31 + c.charCodeAt(0)) % 360;
  return `linear-gradient(135deg, hsl(${h} 70% 45%), hsl(${(h + 60) % 360} 70% 30%))`;
}
