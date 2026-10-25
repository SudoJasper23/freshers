// v2.9 rules, added onto Game: show tickets, billboard ads, the story, DEGESH tags,
// street events, police (traffic Heat, fines) and going live.
import { OUTFITS, BUSINESSES } from './data.js';
import { ELECTION, MANIFESTOS, ROLES, ACCESSORIES, ACHIEVEMENTS, CHALLENGES, CHALLENGE_BONUS, CHALLENGE_REWARD, AD_DAY, AD_TARGETS, ARRIVAL, ARRIVAL_REWARD, CAB, COUNTRIES, INTL_WORK_HOURS, SHOWS, SHOW_HOURS, STORY, STREET_EVENTS, TAG_REWARD, TAG_SPOTS } from './content.js';
import { ACTIVITIES } from './data.js';
import { fmt } from './game.js';
import { PEOPLE_NAMES, Social } from './social.js';

const pick = a => a[Math.floor(Math.random() * a.length)];
const WD = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const Extras = {
  // ---------- Box Office ----------
  /** The next 7 days of shows: [{ show, day, inDays, label, owned }] */
  showsOnSale() {
    const s = this.s, out = [];
    for (let off = 0; off < 7; off++) {
      const day = s.day + off, wd = ((day - 1) % 7) + 1;
      const show = SHOWS.find(x => x.wd === wd);
      if (!show || (off === 0 && s.hour >= SHOW_HOURS[1] - 1)) continue;
      out.push({ show, day, inDays: off, label: off === 0 ? 'Tonight' : off === 1 ? 'Tomorrow' : `${WD[wd - 1]} (day ${day})`, owned: s.tickets.some(t => t.show === show.id && t.day === day) });
    }
    return out;
  },
  buyTicket(showId, day) {
    const show = SHOWS.find(x => x.id === showId);
    if (!show) return false;
    if (this.s.tickets.some(t => t.show === showId && t.day === day)) { this.notify('You already have that ticket.', 'bad'); return false; }
    if (!this.apply('Social', show.price, `Ticket: ${show.name}`)) { this.notify('Card declined.', 'bad'); return false; }
    const code = Math.random().toString(36).slice(2, 8).toUpperCase();
    this.s.tickets.push({ show: showId, day, code });
    this.notify(`🎟️ Ticket booked: ${show.name} (${show.act}). It's in your phone Wallet.`, 'good');
    this.completed('Ticket');
    this.emit('changed');
    return true;
  },
  /** A valid ticket for tonight's show at this venue, if the doors are open. */
  ticketTonight(venue) {
    const s = this.s, h = s.hour;
    const t = s.tickets.find(x => x.day === s.day && !x.used && SHOWS.find(y => y.id === x.show)?.venue === venue);
    return { ticket: t || null, open: h >= SHOW_HOURS[0] - 0.5 && h < SHOW_HOURS[1], show: SHOWS.find(x => x.wd === this.weekdayIndex && x.venue === venue) || null };
  },
  watchShow(venue) {
    const { ticket } = this.ticketTonight(venue);
    if (!ticket) { this.notify('You need a ticket for tonight. Box Office or your phone.', 'bad'); return null; }
    const show = SHOWS.find(x => x.id === ticket.show);
    ticket.used = true;
    this.advance(2.5);
    this.change('stress', -25, true); this.change('rep', 6, true); this.change('energy', -10, true); this.change('hunger', -8, true);
    this.addPost(this.s.name, `${show.icon} ${show.act} at ${venue === 'arena' ? 'Westway Arena' : 'the Laugh Factory'}. Unreal!`, 25 + Math.round(this.s.stats.rep * 1.2), true);
    this.notify(`${show.icon} ${show.act} was incredible. Stress -25, Rep +6`, 'good');
    this.completed('Show');
    this.checkLimits();
    this.emit('changed');
    return show;
  },

  // ---------- AdSpace Agency ----------
  get activeAds() { return this.s.ads.filter(a => a.until >= this.s.day); },
  buyAd({ target, text, colour, days }) {
    days = Math.max(1, Math.min(7, Number(days) || 1));
    text = String(text || '').trim().slice(0, 34);
    if (!text) { this.notify('Write your ad first.', 'bad'); return false; }
    if (target === 'biz' && !this.s.businesses.length) { this.notify("You don't own a business yet. Westmont Enterprise Hub first.", 'bad'); return false; }
    const cost = days * AD_DAY;
    if (!this.apply('Advertising', cost, `Billboard ad (${days} day${days > 1 ? 's' : ''})`)) { this.notify("Card declined. You can't afford that campaign.", 'bad'); return false; }
    this.s.ads.push({ target, text, colour, until: this.s.day + days - 1, from: this.s.day, by: this.s.name });
    this.notify(`📢 Your ad is up on billboards across the city for ${days} day${days > 1 ? 's' : ''}.`, 'good');
    this.completed('Ad');
    this.emit('ads');
    this.emit('changed');
    return true;
  },
  adsNewDay() {
    const s = this.s;
    for (const a of this.activeAds) {
      if (a.target === 'me') this.change('rep', 2, true);
      if (a.target === 'party') s.flags.adParty = s.day;
      if (a.target === 'biz') {
        const extra = Math.round(this.dailyIncome * 0.25);
        if (extra > 0 && this.apply('Business', extra, 'Billboard ad boost')) this.notify(`📢 Your billboard brought in an extra ${fmt(extra)}`, 'money');
      }
    }
    const ended = s.ads.filter(a => a.until === s.day - 1);
    if (ended.length) { this.notify('Your billboard campaign has ended. Book another at the AdSpace Agency.'); this.emit('ads'); }
    s.ads = s.ads.filter(a => a.until >= s.day - 7);
    s.tickets = s.tickets.filter(t => t.day >= s.day);
  },

  // ---------- story ----------
  get chapter() { return STORY[this.s.story.ch] || null; },
  get storyStep() { const c = this.chapter; return c && this.s.story.started ? c.steps[this.s.story.step] || null : null; },
  storyHour() {
    const st = this.s.story;
    if (!this.chapter || st.started) return this.storyAuto();
    if (st.nextAt && (this.s.day * 24 + this.s.hour) < st.nextAt) return;
    if (this.s.day === 1 && this.s.hour < 12) return;
    const c = this.chapter;
    st.started = true; st.step = 0; st.progress = 0;
    this.s.friends[c.who] = Math.max(this.s.friends[c.who] || 0, 35);
    this.message('f:' + c.who, c.who, c.open);
    this.notify(`📖 Story: ${c.title}. ${c.intro} Check the Story app.`, 'mission');
    this.emit('story');
  },
  storyAuto() {
    const step = this.storyStep;
    if (!step) return;
    if (step[1] === 'TagTotal10' && this.s.tags.length >= 10) this.storyDone('TagTotal10');
    if (step[1] === 'Clean' && this.s.heat <= 0) this.storyDone('Clean');
  },
  storyDone(id) {
    const step = this.storyStep;
    if (!step || step[1].toLowerCase() !== String(id).toLowerCase()) return;
    const st = this.s.story, c = this.chapter;
    st.progress++;
    if (st.progress < (step[2] || 1)) { this.notify(`📖 ${step[0]} (${st.progress}/${step[2]})`, 'mission'); this.emit('story'); return; }
    st.step++; st.progress = 0;
    if (st.step >= c.steps.length) {
      const r = c.reward;
      if (r.money) this.apply('MissionReward', r.money, 'Story: ' + c.title);
      if (r.rep) this.change('rep', r.rep, true);
      if (c.title === 'Street King') this.s.title = 'Street King';
      this.message('f:' + c.who, c.who, c.done.replace(/^[^:]+: /, ''));
      this.notify(`📖 Chapter complete: ${c.title}! +${fmt(r.money)} Rep +${r.rep}`, 'mission');
      st.ch++; st.started = false; st.step = 0; st.nextAt = this.s.day * 24 + this.s.hour + 2;
    } else {
      this.notify(`📖 Story: ${c.steps[st.step][0]}`, 'mission');
      this.storyAuto();
    }
    this.emit('story');
    this.emit('changed');
  },

  // ---------- DEGESH tags ----------
  collectTag(i) {
    const s = this.s;
    if (s.tags.includes(i) || i < 0 || i >= TAG_SPOTS.length) return false;
    s.tags.push(i);
    this.apply('Prize', TAG_REWARD, 'Found a DEGESH tag');
    this.change('rep', 2, true);
    const n = s.tags.length;
    this.notify(`🏷️ DEGESH tag found! ${n}/${TAG_SPOTS.length} · +${fmt(TAG_REWARD)} Rep +2`, 'good');
    this.completed('Tag');
    if (n >= 10) this.completed('TagTotal10');
    if (n === TAG_SPOTS.length && !s.owned.includes('gold')) {
      s.owned.push('gold');
      this.notify('🏆 All 20 DEGESH tags! The Gold Tag tracksuit is in your wardrobe.', 'mission');
      this.change('rep', 10, true);
    }
    this.emit('tags');
    this.emit('changed');
    return true;
  },

  // ---------- street events ----------
  /** The street event happening right now (each lasts two hours), or null. */
  streetEvent() {
    const s = this.s, h = Math.floor(s.hour), slot = Math.floor(h / 2);
    let n = (s.day * 13 + slot * 7) % STREET_EVENTS.length;
    for (let k = 0; k < STREET_EVENTS.length; k++) {
      const e = STREET_EVENTS[(n + k) % STREET_EVENTS.length];
      if (h >= e.open[0] && h < e.open[1]) return e;
    }
    return null;
  },
  streetBlocked(e, act) {
    if (this.s.flags[`se_${e.id}`] === this.s.day) return 'Done today';
    if (act.cost && !this.canAfford(act.cost)) return "Can't afford it";
    if ((act.battle || act.hours) && this.s.stats.energy < 15) return 'Too tired';
    return null;
  },
  doStreet(eid, aid) {
    const e = STREET_EVENTS.find(x => x.id === eid), act = e?.actions.find(a => a.id === aid);
    if (!act) return null;
    const why = this.streetBlocked(e, act);
    if (why) { this.notify(why, 'bad'); return null; }
    const s = this.s;
    s.flags[`se_${e.id}`] = s.day;
    let msg = '';
    if (act.cost) this.apply('Social', act.cost, e.name);
    if (act.battle) {
      const top = OUTFITS.find(o => o.id === s.outfit);
      const chance = Math.min(0.85, 0.3 + s.stats.rep / 220 + s.stats.energy / 500 + (top?.rep || 0) / 60);
      this.advance(1);
      this.change('energy', -12, true);
      if (Math.random() < chance) {
        this.apply('Prize', 2500, 'Won the dance battle');
        this.change('rep', 7, true);
        msg = '🕺 You WON the dance battle! +£25 Rep +7';
        this.completed('BattleWin');
      } else { this.change('rep', 2, true); msg = '🕺 So close! The crowd loved you though. Rep +2 (more Rep and a fresh fit help)'; }
    } else if (act.giveaway) {
      if (!s.owned.includes('cap-give')) { s.owned.push('cap-give'); msg = '🎁 You got a free DEGESH Giveaway Cap! It\'s in your wardrobe.'; }
      else { this.apply('Prize', 1000, 'DEGESH giveaway'); msg = '🎁 You already have the cap, so they gave you a £10 voucher.'; }
      this.change('rep', 2, true);
    } else {
      if (act.hours) this.advance(act.hours);
      msg = `${e.icon} ${act.label.replace(/ \(.*\)/, '')}: done.`;
    }
    for (const [k, v] of Object.entries(act.stats || {})) this.change(k, v, true);
    this.notify(msg, 'good');
    this.completed('StreetEvent');
    this.checkLimits();
    this.emit('changed');
    return msg;
  },

  // ---------- police ----------
  trafficOffence(kind) {
    const add = kind === 'red' ? 18 : 12;
    this.s.heat = Math.min(75, this.s.heat + add);
    this.notify(kind === 'red' ? '🚦 You ran a red light! Heat +18' : '📸 Speed camera flash! Heat +12', 'bad');
    this.emit('changed');
  },
  pulledOver() {
    const fine = 6000;
    if (this.apply('Fine', fine, 'Traffic fine')) this.notify(`👮🏾 Pulled over. £60 fine and a warning.`, 'bad');
    else { this.s.fines = (this.s.fines || 0) + fine; this.notify('👮🏾 Pulled over. £60 fine added to your record. Pay at the Police Station.', 'bad'); }
    this.s.heat = 10;
    this.change('stress', 8, true);
    this.completed('Chase');
    this.emit('changed');
  },
  escapedPolice() {
    this.s.heat = Math.max(0, this.s.heat - 25);
    this.change('rep', 3, true);
    this.notify('🚓 You lost them. Heat -25. Maybe slow down though...', 'good');
    this.completed('Chase');
    this.emit('changed');
  },
  policeVisit() {
    const s = this.s;
    let msg = 'Officer Davies: "Drive safe. We are watching."';
    if (s.fines > 0) {
      if (this.apply('Fine', s.fines, 'Outstanding fines')) { msg = `You paid ${fmt(s.fines)} of fines. Record clean.`; s.fines = 0; }
      else msg = `You owe ${fmt(s.fines)} in fines and can't pay yet.`;
    }
    s.heat = Math.max(0, s.heat - 10);
    this.notify('👮🏾 ' + msg, 'info');
    this.completed('PoliceVisit');
    this.emit('changed');
  },

  // ---------- where you're from ----------
  get country() { return COUNTRIES.find(c => c.id === (this.s?.country || 'uk')) || COUNTRIES[0]; },
  get intl() { return !!this.s && !!this.s.country && this.s.country !== 'uk'; },
  /** Paid work hours this week (international students: max 20 in term time). */
  get workHours() { return this.s.workHours?.[this.week] || 0; },
  addWork(hours) { (this.s.workHours ||= {})[this.week] = this.workHours + hours; for (const k of Object.keys(this.s.workHours)) if (+k < this.week - 1) delete this.s.workHours[k]; },
  arrivalDone(id) {
    const s = this.s;
    if (!this.intl || !ARRIVAL.some(a => a.id === id) || s.arrival[id]) return;
    s.arrival[id] = s.day;
    const n = ARRIVAL.filter(a => s.arrival[a.id]).length;
    if (n === ARRIVAL.length) {
      this.apply('MissionReward', ARRIVAL_REWARD.money, 'Settled in');
      this.change('rep', ARRIVAL_REWARD.rep, true); this.change('stress', -10, true);
      this.notify(`🛬 You're all settled in the UK! +${fmt(ARRIVAL_REWARD.money)} Rep +${ARRIVAL_REWARD.rep}`, 'mission');
      this.message('mum', 'Mum', 'I am so proud of you. You sorted everything by yourself ❤️');
    } else this.notify(`🛬 Settling in: ${n}/${ARRIVAL.length} done. Check the Story app.`, 'mission');
    this.emit('story');
  },

  // ---------- bank: savings with weekly interest ----------
  deposit(amount) {
    amount = Math.min(amount, Math.max(0, this.s.money));
    if (amount <= 0) { this.notify('Nothing to save.', 'bad'); return false; }
    if (!this.apply('Savings', amount, 'Moved to savings')) return false;
    this.s.savings = (this.s.savings || 0) + amount;
    this.notify(`🏦 Saved ${fmt(amount)}. Savings: ${fmt(this.s.savings)}`, 'good');
    this.emit('changed');
    return true;
  },
  withdraw(amount) {
    amount = Math.min(amount, this.s.savings || 0);
    if (amount <= 0) { this.notify('No savings to take out.', 'bad'); return false; }
    this.s.savings -= amount;
    this.apply('SavingsOut', amount, 'From savings');
    this.notify(`🏦 Took ${fmt(amount)} out of savings.`, 'good');
    this.emit('changed');
    return true;
  },
  interestNewDay() {
    if (this.weekdayIndex !== 1 || !(this.s.savings > 0)) return;
    const i = Math.min(20000, Math.round(this.s.savings * 0.02));
    if (i > 0) { this.s.savings += i; this.s.ledger.unshift({ day: this.s.day, time: this.timeText, type: 'Interest', amount: 0, note: `Savings interest +${fmt(i)} (kept in savings)` }); this.notify(`🏦 Your savings earned ${fmt(i)} interest this week.`, 'money'); }
  },

  // ---------- cabs ----------
  cabQuote(from, to) {
    const across = (from[1] > 80) !== (to[1] > 80); // Ealing <-> central London is a proper ride
    const d = Math.hypot(from[0] - to[0], from[1] - to[1]) * 1.3 + (across ? 9000 : 0);
    if (across) return { metres: Math.round(d), price: 3800, hours: 0.75 };
    return { metres: Math.round(d), price: Math.min(5000, Math.round((CAB.base + d * CAB.perMetre) / 10) * 10), hours: 0.15 + d / CAB.speed };
  },
  takeCab(q, name) {
    if (!this.apply('Transport', q.price, `Cab to ${name}`)) { this.notify("Card declined. You can't afford the cab.", 'bad'); return false; }
    this.advance(q.hours);
    this.notify(`🚕 Dropped at ${name}. ${fmt(q.price)}`, 'info');
    this.completed('Cab');
    this.emit('changed');
    return true;
  },

  // ---------- accessories ----------
  buyAcc(id) {
    const a = ACCESSORIES.find(x => x.id === id), s = this.s;
    if (!a || s.accOwned.includes(id)) return false;
    if (!this.apply('Shop', a.price, `Westway Jewellers: ${a.name}`)) { this.notify("Card declined. You can't afford that yet.", 'bad'); return false; }
    s.accOwned.push(id);
    s.acc[a.slot] = id;
    this.change('rep', a.rep, true);
    this.notify(`Bought: ${a.name}. Rep +${a.rep}`, 'good');
    this.completed('BuyAccessory');
    this.emit('look'); this.emit('changed');
    return true;
  },
  wearAcc(id) {
    const a = ACCESSORIES.find(x => x.id === id), s = this.s;
    if (!a || !s.accOwned.includes(id)) return;
    s.acc[a.slot] = s.acc[a.slot] === id ? null : id;
    this.emit('look'); this.emit('changed');
  },

  // ---------- daily challenges ----------
  get challenges() {
    const s = this.s;
    if (s.daily?.day !== s.day) {
      const pool = [...CHALLENGES], picked = [];
      let h = s.day * 2654435761 >>> 0;
      while (picked.length < 3 && pool.length) { h = (h * 1103515245 + 12345) >>> 0; picked.push(pool.splice(h % pool.length, 1)[0].id); }
      s.daily = { day: s.day, ids: picked, prog: {}, done: {}, bonus: false };
    }
    return s.daily.ids.map(id => { const c = CHALLENGES.find(x => x.id === id); return { ...c, prog: Math.min(c.count, s.daily.prog[id] || 0), done: !!s.daily.done[id] }; });
  },
  challengeHit(id) {
    if (!this.state || !CHALLENGES.some(c => c.id === id)) return;
    const list = this.challenges, c = list.find(x => x.id === id), d = this.s.daily;
    if (!c || c.done) return;
    d.prog[id] = (d.prog[id] || 0) + 1;
    if (d.prog[id] >= c.count) {
      d.done[id] = true;
      this.apply('MissionReward', CHALLENGE_REWARD.money, 'Daily challenge');
      this.change('rep', CHALLENGE_REWARD.rep, true);
      this.notify(`✅ Daily challenge done: ${c.text}. +${fmt(CHALLENGE_REWARD.money)}`, 'mission');
      if (d.ids.every(x => d.done[x]) && !d.bonus) { d.bonus = true; this.apply('MissionReward', CHALLENGE_BONUS, 'All daily challenges'); this.notify(`🔥 All 3 daily challenges! Bonus +${fmt(CHALLENGE_BONUS)}`, 'mission'); }
      this.emit('changed');
    }
  },

  // ---------- achievements ----------
  checkAchievements() {
    if (!this.state) return;
    const s = this.s;
    for (const a of ACHIEVEMENTS) {
      if (s.achieved[a.id]) continue;
      let ok = false;
      try { ok = a.test(this); } catch { ok = false; }
      if (ok) {
        s.achieved[a.id] = s.day;
        this.change('rep', 2, true);
        this.notify(`🏆 Achievement: ${a.name} (${a.text}). Rep +2`, 'mission');
        this.emit('achievement', a);
      }
    }
  },

  // ---------- SU elections and course reps ----------
  get election() {
    const s = this.s, d = this.dayInTerm, t = this.term;
    if (s.elect?.term !== t) {
      // two candidates per role this term (plus you, if you stand)
      let h = t * 7919;
      const rnd = () => { h = (h * 1103515245 + 12345) >>> 0; return h / 4294967296; };
      const cands = {};
      for (const r of ROLES) cands[r.id] = [0, 1].map(() => ({ name: (n => n === s.name ? 'Priya' : n)(PEOPLE_NAMES[Math.floor(rnd() * PEOPLE_NAMES.length)]), pitch: MANIFESTOS[Math.floor(rnd() * MANIFESTOS.length)], score: 35 + Math.round(rnd() * 40) }));
      s.elect = { term: t, cands, standing: null, pitch: '', posters: 0, speech: 0, pledges: {}, voted: {}, results: null };
    }
    const e = s.elect, h = s.hour;
    e.phase = d < ELECTION.nomOpen ? 'soon' : d <= ELECTION.nomClose ? 'nominations' : d < ELECTION.voteDay ? 'campaign'
      : d === ELECTION.voteDay && h < ELECTION.voteOpen[1] ? (h >= ELECTION.voteOpen[0] ? 'voting' : 'campaign') : 'results';
    return e;
  },
  myScore() {
    const e = this.election, s = this.s;
    return Math.round(18 + s.stats.rep * 0.45 + Object.values(s.friends).filter(v => v >= 30).length * 2.5 + Object.keys(e.pledges).length * 5 + e.posters * 3 + e.speech + (s.titles?.[e.standing] ? 6 : 0));
  },
  standFor(roleId, pitch) {
    const e = this.election, r = ROLES.find(x => x.id === roleId);
    if (e.phase !== 'nominations') return this.notify('Nominations are closed.', 'bad');
    if (e.standing) return this.notify(`You're already standing for ${ROLES.find(x => x.id === e.standing).name}.`, 'bad');
    if (this.s.stats.rep < r.needRep) return this.notify(`You need Rep ${r.needRep} to stand for ${r.name}.`, 'bad');
    e.standing = roleId; e.pitch = String(pitch || '').slice(0, 60) || MANIFESTOS[0];
    this.notify(`🗳️ You're standing for ${r.name}! Campaign: posters, a hustings speech, and ask people for their vote.`, 'mission');
    this.addPost(this.s.name, `Vote ${this.s.name} for ${r.name}! "${e.pitch}" 🗳️`, 20 + Math.round(this.s.stats.rep), true);
    this.completed('Stand');
    this.emit('changed');
  },
  putUpPosters() {
    const e = this.election;
    if (!e.standing || !['nominations', 'campaign'].includes(e.phase)) return this.notify('Posters go up during the campaign.', 'bad');
    if (this.s.flags.posters === this.s.day) return this.notify('You already put posters up today.', 'bad');
    if (!this.apply('Shop', 500, 'Campaign posters')) return this.notify("You can't afford posters.", 'bad');
    this.s.flags.posters = this.s.day; e.posters++;
    this.advance(0.5);
    this.notify('📄 Posters up around campus. Support +3', 'good');
    this.emit('changed');
  },
  hustings() {
    const e = this.election, d = this.dayInTerm, h = this.s.hour;
    if (!e.standing) return this.notify('Only candidates speak at hustings.', 'bad');
    if (d !== ELECTION.hustingsDay || h < ELECTION.hustings[0] || h >= ELECTION.hustings[1]) return this.notify(`Hustings are on day ${ELECTION.hustingsDay} of term, 18:00-21:00 at the SU.`, 'bad');
    if (e.speech) return this.notify('You already gave your speech.', 'bad');
    const good = Math.random() < 0.4 + this.s.stats.rep / 150 + (this.s.stats.stress < 40 ? 0.1 : -0.1);
    e.speech = good ? 12 : 4;
    this.advance(1);
    this.change('rep', good ? 4 : 1, true);
    this.notify(good ? '🎤 Your hustings speech got a standing ovation. Support +12' : '🎤 You stumbled a bit, but people clapped. Support +4', good ? 'good' : 'info');
    this.emit('changed');
  },
  pledge(name) {
    const e = this.election;
    if (!e.standing || !['nominations', 'campaign', 'voting'].includes(e.phase)) return { ok: false, text: 'No campaign running' };
    if (e.pledges[name]) return { ok: false, text: 'They already said yes' };
    const lv = this.s.friends[name] || 0;
    const yes = Math.random() < 0.35 + lv / 120 + this.s.stats.rep / 300;
    if (yes) e.pledges[name] = true;
    return { ok: yes, text: yes ? `${name} will vote for you. Support +5` : `${name} isn't sure yet.` };
  },
  vote(roleId, who) {
    const e = this.election;
    if (e.phase !== 'voting') return this.notify(`Voting is on day ${ELECTION.voteDay} of term, ${ELECTION.voteOpen[0]}:00-${ELECTION.voteOpen[1]}:00 (phone or the SU ballot box).`, 'bad');
    if (e.voted[roleId]) return this.notify('You already voted for that role.', 'bad');
    e.voted[roleId] = who;
    this.change('rep', 1, true);
    this.notify(`🗳️ Vote cast for ${ROLES.find(r => r.id === roleId).name}.`, 'good');
    this.completed('Vote');
    this.emit('changed');
  },
  electionHour() {
    const e = this.election;
    if (e.phase !== 'results' || e.results) return;
    const s = this.s;
    e.results = {};
    for (const r of ROLES) {
      const list = e.cands[r.id].map(c => ({ name: c.name, score: c.score + (e.voted[r.id] === c.name ? 1 : 0) }));
      if (e.standing === r.id) list.push({ name: s.name, me: true, score: this.myScore() + (e.voted[r.id] === 'me' ? 1 : 0) });
      list.sort((a, b) => b.score - a.score);
      e.results[r.id] = list;
      const win = list[0];
      if (s.titles) delete s.titles[r.id]; // every role is up for election each term
      if (win.me) {
        s.titles ||= {};
        s.titles[r.id] = this.term;
        const rep = { courserep: 8, ents: 12, president: 20 }[r.id];
        this.change('rep', rep, true);
        this.notify(`🎉 YOU WON! You're the new ${r.name}. ${r.perk}`, 'mission');
        this.message('su', "Students' Union 🎉", `Congratulations! You've been elected ${r.name} with ${win.score} votes.`);
        this.addPost("Students' Union", `Your new ${r.name}: ${s.name} 🎉`, 80 + Math.round(s.stats.rep));
        this.completed('Elected');
      } else {
        this.message('su', "Students' Union 🎉", `${r.name} result: ${win.name} won with ${win.score} votes.${e.standing === r.id ? ` You got ${list.find(x => x.me).score}. Try again next term!` : ''}`);
      }
    }
    this.emit('changed');
  },
  titlesNewDay() {
    const s = this.s, t = s.titles || {};
    if (this.weekdayIndex === 1) {
      if (t.courserep) { this.change('grades', 2, true); this.notify('🎓 Course Rep staff meeting: Grades +2', 'good'); }
      if (t.president) { this.apply('Stipend', 5000, 'SU President stipend'); this.notify('👑 SU President stipend: +£50', 'money'); }
    }
  },

  // ---------- going live ----------
  liveBlocked() {
    if (this.s.flags.live === this.s.day) return 'You already went live today';
    if (this.s.stats.energy < 10) return 'Too tired to go live';
    return null;
  },
  /** Starting numbers for a live stream from where you are. */
  liveSetup(placeId) {
    const s = this.s, top = OUTFITS.find(o => o.id === s.outfit);
    const bonus = { degesh: 1.6, arena: 2.2, comedy: 1.4 }[placeId] || (String(placeId).startsWith('club') ? 1.8 : 1);
    const peak = Math.round((25 + s.stats.rep * 4 + Object.keys(s.friends).length * 4 + (top?.rep || 0) * 12 + (s.lives || 0) * 6) * bonus * (0.8 + Math.random() * 0.5));
    return { peak, bonus, where: placeId };
  },
  endLive(peak, gifts) {
    const s = this.s;
    s.flags.live = s.day;
    s.lives = (s.lives || 0) + 1;
    if (gifts > 0) this.apply('LiveGifts', Math.min(5000, gifts), 'Live gifts');
    const rep = Math.min(10, 1 + Math.floor(peak / 60));
    this.change('rep', rep, true);
    this.change('energy', -6, true);
    this.addPost(s.name, `🔴 Went live with ${peak} viewers`, Math.round(peak / 3), true);
    this.notify(`🔴 Live ended: ${peak} viewers${gifts ? `, ${fmt(gifts)} in gifts` : ''}. Rep +${rep}`, 'good');
    this.completed('Live');
    if (peak >= 300) this.completed('BigLive');
    this.emit('changed');
  },
};

OUTFITS.push(
  { id: 'gold', cat: 'track', name: 'DEGESH Gold Tag tracksuit (all 20 tags)', suit: '#c9a227', piping: '#121214', price: 0, rep: 10, secret: true },
  { id: 'cap-give', cat: 'cap', name: 'DEGESH Giveaway Cap', suit: '#ffcf3d', piping: '#1a38d9', price: 0, rep: 2, secret: true },
);

export function installExtras(Game) {
  Object.defineProperties(Game.prototype, Object.getOwnPropertyDescriptors(Extras));
  Object.defineProperties(Game.prototype, Object.getOwnPropertyDescriptors(Social));
  // hook the hourly/daily clock and the story into the existing rules
  const onHour = Game.prototype.onHour, onNewDay = Game.prototype.onNewDay, completed = Game.prototype.completed;
  Game.prototype.onHour = function () { onHour.call(this); if (this.state && !this.s.gameOver) this.storyHour(); };
  Game.prototype.onNewDay = function () { onNewDay.call(this); this.adsNewDay(); this.interestNewDay(); this.titlesNewDay(); };
  const moveHouse = Game.prototype.moveHouse;
  Game.prototype.moveHouse = function (i) {
    const before = this.s.housing, r = moveHouse.call(this, i);
    if (this.s.housing !== before) this.notify(`🏠 Your new home: ${['the Student House', 'Flat 14, Thames Tower (city)', '26 Victoria Street (city)'][this.s.housing]}. Tap 🏠 Home to go there.`, 'mission');
    return r;
  };
  const blocked = Game.prototype.blocked, doActivity = Game.prototype.doActivity, migrate = Game.prototype.migrate;
  Game.prototype.migrate = function (s) { migrate.call(this, s); s.arrival ||= {}; s.workHours ||= {}; if (s.savings === undefined) s.savings = 0; s.country ||= 'uk'; s.acc ||= {}; s.accOwned ||= []; s.achieved ||= {}; };
  Game.prototype.blocked = function (id) {
    const why = blocked.call(this, id);
    if (why) return why;
    const a = ACTIVITIES[id];
    if (!a || !this.state) return null;
    if (id === 'OpenBank' && (!this.intl || this.s.arrival.OpenBank)) return this.intl ? 'Account open ✓' : 'You already bank here';
    if (['IntlOffice', 'JoinIntlSoc'].includes(id) && !this.intl) return 'For international students';
    if (ARRIVAL.some(x => x.id === id) && this.intl && this.s.arrival[id] && id !== 'BuySIM') return 'Done ✓';
    if (id === 'BuySIM' && this.s.flags.sim) return 'You have a UK SIM ✓';
    const paid = a.money && (a.money.type === 'JobWage' || a.money.type === 'HustleProfit');
    if (paid && this.intl && !this.examWeek && this.workHours + (a.hours || 0) > INTL_WORK_HOURS) return `Visa rules: max ${INTL_WORK_HOURS}h paid work a week in term (${this.workHours}h done)`;
    return null;
  };
  Game.prototype.doActivity = function (id) {
    const ok = doActivity.call(this, id);
    if (!ok) return ok;
    const a = ACTIVITIES[id];
    if (a?.money && (a.money.type === 'JobWage' || a.money.type === 'HustleProfit')) this.addWork(a.hours || 0);
    if (id === 'BuySIM') this.s.flags.sim = true;
    if (id === 'HomeTaste' && this.intl) { this.change('stress', -6, true); this.emit('changed'); }
    this.arrivalDone(id);
    return ok;
  };
  Game.prototype.completed = function (id) { completed.call(this, id); if (this.state) { this.storyDone(id); this.challengeHit(id); } };
  Game.prototype.onHour = (f => function () { f.call(this); if (this.state) { this.checkAchievements(); this.electionHour(); } })(Game.prototype.onHour);
}

export { AD_TARGETS, BUSINESSES };
