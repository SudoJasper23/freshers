// Everything on top of the 3D view: launch screens, HUD, menus, toasts.
import { analyticsChoice, isMutedPlayer, mutePlayer, setAgeOk, setAnalytics } from './safety.js';
import {
  ACTIVITIES, BARBER_PRICE, BOOKS, VEHICLES, DECOR, DEGESH_URL, DRIVING, EVENTS, TRAIN, BUSINESSES, EXAMS, MAX_LOANS, SHOP_CATS, HAIR_COLOURS, HAIR_STYLES, HOUSING, LECTURES, MISSIONS, OUTFITS, PHONE_STEPS, PLACES, SKIN_TONES, TOWN, VERSION,
} from './data.js';
import { fmt } from './game.js';
import { COURSES } from './courses.js';
import { ELECTION, ROLES, TUBE_STOPS, ACC_SLOTS, ACCESSORIES, AD_COLOURS, AD_DAY, AD_TARGETS, COUNTRIES, DEGESH_SITE, SHOWS } from './content.js';
import { Feeds, dropOutfit } from './feeds.js';
import { productDataUrl } from './art.js';
import { ACTS, levelName, profileOf } from './social.js';

const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const NAMES = ['Tolu', 'Jordan', 'Femi', 'Aaliyah', 'Kai', 'Simi', 'Ola', 'Remi', 'Zara', 'Dami', 'Leah', 'Musa', 'Chidi', 'Ife', 'Theo', 'Nia', 'Bayo', 'Esme', 'Yusuf', 'Ada'];

export class UI {
  constructor(game, hooks) {
    this.game = game;
    this.hooks = hooks; // { previewLook, goTo, isMuted, toggleMute, onSheet }
    this.screens = $('screens');
    this.sheetOpen = false;
    this.campusLog = [];
    this.pendingTerm = null;
    this.pendingYear = null;
    this.pendingGrad = null;

    game.on('notify', (t, k) => this.toast(t, k));
    game.on('changed', () => this.updateHud());
    game.on('time', () => this.updateClock());
    game.on('mission', () => this.updateMission());
    game.on('dayreport', r => this.showDayReport(r));
    game.on('gameover', () => this.showGameOver());
    game.on('yearreport', r => { this.pendingYear = r; });
    game.on('graduation', r => { this.pendingGrad = r; });
    game.on('termreport', r => {
      this.pendingTerm = r;
      setTimeout(() => { if (this.pendingTerm && !this.sheetOpen) this.showTermReport(); }, 60);
    });

    $('bMissions').onclick = () => this.showMissions();
    $('bPhone').onclick = () => this.hooks.openPhone();
    $('bBag').onclick = () => this.showWardrobe();
    $('bBiz').onclick = () => this.showBusinesses();
    $('bMenu').onclick = () => this.showMenu();
    $('mGo').onclick = () => this.missionAction();
  }

  // ---------- generic sheet ----------
  open(html, { dismiss = true, cls = '' } = {}) {
    this.close();
    const wrap = document.createElement('div');
    wrap.className = 'screen';
    wrap.innerHTML = `<div class="sheet ${cls}">${html}</div>`;
    if (dismiss) wrap.addEventListener('pointerdown', e => { if (e.target === wrap) this.close(); });
    this.screens.appendChild(wrap);
    this.sheetOpen = true;
    this.hooks.onSheet?.(true);
    return wrap;
  }
  close() {
    this.stage?.stop(); this.stage = null;
    this.screens.innerHTML = '';
    this.attract = false; this.portrait = false;
    if (this.sheetOpen) { this.sheetOpen = false; this.hooks.onSheet?.(false); }
  }
  bind(root, sel, fn) { root.querySelectorAll(sel).forEach(el => el.addEventListener('click', () => fn(el.dataset.id, el))); }

  // ---------- 3D thumbnails ----------
  /** Spec for a 3D model of an outfit (on your character). */
  outfitSpec(id) {
    const o = OUTFITS.find(x => x.id === id); if (!o) return null;
    const cat = o.cat || 'track', st = cat === 'cap' ? { cap: id } : cat === 'shoes' ? { shoes: id } : { outfit: id };
    return { look: this.hooks.lookWith(st), frame: cat === 'cap' ? 'head' : cat === 'shoes' ? 'feet' : 'body' };
  }
  accSpec(id) {
    const a = ACCESSORIES.find(x => x.id === id); if (!a) return null;
    return { look: this.hooks.lookWith({ acc: { ...(this.game.s?.acc || {}), [a.slot]: id } }), frame: ['glasses', 'headphones'].includes(a.slot) ? 'head' : 'body' };
  }
  /** Put a 3D thumbnail in front of every .opt row (by data-id) in a sheet. */
  thumbRows(w, specOf) {
    const st = this.hooks.studio; if (!st) return;
    w.querySelectorAll('.opt[data-id]').forEach(o => { if (!specOf(o.dataset.id)) return; o.querySelector('.swatch')?.remove(); o.insertAdjacentHTML('afterbegin', `<span class="t3" data-thumb3d="${esc(o.dataset.id)}"></span>`); });
    st.fill(w, specOf);
  }
  /** A spinning 3D preview at the top of a sheet. */
  stageIn(w, spec) {
    const st = this.hooks.studio, host = w.querySelector('.stage3d');
    if (!st || !host || !spec) return null;
    this.stage?.stop();
    this.stage = st.stage(host, spec);
    return this.stage;
  }

  // ---------- launch ----------
  /** The front page: the game's pitch on the left, sign-in / continue on the right, the live city behind. */
  landing(w) {
    w.classList.add('landing');
    this.attract = true;
    const hero = document.createElement('div');
    hero.className = 'hero';
    hero.innerHTML = `
      <div class="logo">FRESHERS</div>
      <div class="tag">Uni life in London.<br/><em>Free in your browser.</em></div>
      <p class="pitch">Apply to uni, move into a student house, ride the 207, hit Peckham Social on a Friday, work shifts, pass your exams and build a business, with real students playing online.</p>
      <div class="feats"><span>🎓 Pick from 12 London unis</span><span>🚇 Tube, buses and black cabs</span><span>🪩 Clubs and nights out</span><span>💷 Rent, loans and part-time jobs</span><span>🗳️ Run for SU President</span><span>🧢 DEGESH fits</span></div>
      <div class="proof" id="lProof"><i class="dot"></i> Students are enrolling now</div>
      <div class="lfoot">A DEGESH game · <a href="${DEGESH_URL}" target="_blank" rel="noopener">degeshfashions.com</a> · <button id="lShare">📣 Share Freshers</button> · ${VERSION}</div>`;
    w.prepend(hero);
    hero.querySelector('#lShare').onclick = () => {
      const text = 'Freshers: uni life in London, free in your browser. Apply to uni, go out, work, pass your exams 🎓';
      if (navigator.share) navigator.share({ title: 'Freshers', text, url: location.origin + '/' }).catch(() => {});
      else { navigator.clipboard?.writeText(`${text} ${location.origin}/`); hero.querySelector('#lShare').textContent = 'Link copied ✓'; }
    };
    this.hooks.cloud?.playerCount?.().then(n => { const el = hero.querySelector('#lProof'); if (el && n > 0) el.innerHTML = `<i class="dot"></i> ${n.toLocaleString()} student${n === 1 ? '' : 's'} enrolled`; });
  }

  showTitle({ hasSave, profile, onNew, onContinue, onEdit }) {
    const w = this.open(`
      <div class="logo">FRESHERS</div>
      <div class="by">A DEGESH GAME &middot; ${VERSION}</div>
      <p>You've just started uni in London. Your student loan has landed, rent leaves every Monday, and the flat next door keeps nicking your milk.</p>
      <p><b>Tap anywhere to walk. Tap a building to go in.</b> Work, study, party, buy DEGESH fits and businesses, and meet other students online.</p>
      ${hasSave ? `<button class="primary" id="tContinue">Continue as ${esc(profile?.name || 'you')}</button><button class="ghost" id="tNew">New game</button>` : `<button class="primary" id="tNew">Start uni</button>`}
      ${hasSave ? '<button class="ghost" id="tEdit">Change look</button>' : ''}
      <div class="acct" id="tAcct">${this.accountLine()}</div>
    `, { dismiss: false });
    w.querySelector('#tAcct').onclick = () => this.showAccount(() => location.reload());
    w.id = 'title';
    this.landing(w);
    w.querySelector('.sheet').style.background = 'transparent';
    w.querySelector('.sheet').style.border = '0';
    w.querySelector('.sheet').style.boxShadow = 'none';
    const c = w.querySelector('#tContinue'); if (c) c.onclick = () => { this.close(); onContinue(); };
    w.querySelector('#tNew').onclick = () => {
      if (hasSave && !w.dataset.sure) { w.dataset.sure = 1; w.querySelector('#tNew').textContent = 'Sure? This wipes your save. Tap again'; return; }
      this.close(); onNew();
    };
    const e = w.querySelector('#tEdit'); if (e) e.onclick = () => { this.close(); onEdit(); };
  }

  showCreator(start, onDone, opts = {}) {
    const look = { ...start.look };
    let course = start.course || 'general';
    let country = start.country || 'uk';
    let name = start.name || NAMES[Math.floor(Math.random() * NAMES.length)];
    const render = () => {
      const w = this.open(`
        <h2>${esc(opts.title || 'Create your fresher')}</h2>
        <p class="sub">${opts.lookOnly ? 'This is what you look like in the game and on your student ID. You can change it later from the title screen.' : 'You start in a DEGESH Royal Blue tracksuit. More colourways at the DEGESH Pop-up.'}</p>
        ${opts.lookOnly ? '' : `<label class="k">Name</label>
        <div class="row"><input class="name" id="cName" maxlength="16" value="${esc(name)}" style="flex:1" /><button class="chip" id="cRand">Random</button></div>`}
        <label class="k">Skin tone</label>
        <div class="row">${SKIN_TONES.map((c, i) => `<button class="swatch ${look.skin === c ? 'on' : ''}" data-id="${i}" data-k="skin" style="background:${c}"></button>`).join('')}</div>
        <label class="k">Hair colour</label>
        <div class="row">${HAIR_COLOURS.map((c, i) => `<button class="swatch ${look.hair === c ? 'on' : ''}" data-id="${i}" data-k="hair" style="background:${c}"></button>`).join('')}</div>
        <label class="k">Hair style</label>
        <div class="row">${HAIR_STYLES.map((s, i) => `<button class="chip ${look.hairStyle === i ? 'on' : ''}" data-id="${i}" data-k="style">${s}</button>`).join('')}</div>
        ${opts.lookOnly ? '' : `<label class="k">Your course</label>
        <div class="row">${COURSES.map(c => `<button class="chip ${course === c.id ? 'on' : ''}" data-course="${c.id}">${c.icon} ${c.name}</button>`).join('')}</div>
        <label class="k">Where are you from?</label>
        <div class="row">${COUNTRIES.map(c => `<button class="chip ${country === c.id ? 'on' : ''}" data-country="${c.id}">${c.flag} ${c.id === 'uk' ? 'UK' : c.name}</button>`).join('')}</div>
        <p class="sub" style="margin:4px 0 0">${country === 'uk' ? 'Home student: student loan every term.' : `International student from ${esc(COUNTRIES.find(c => c.id === country).name)}: you fly in to Heathrow, money comes from home every term, and you can work up to 20 hours a week in term time.`}</p>`}
        <button class="primary" id="cGo">${esc(opts.button || 'Looks good')}</button>
      `, { dismiss: false });
      w.style.placeItems = 'center start';
      w.style.background = 'rgba(5,9,26,0.25)';
      this.portrait = true;
      const nameIn = w.querySelector('#cName');
      if (nameIn) nameIn.oninput = () => { name = nameIn.value; };
      const rnd = w.querySelector('#cRand'); if (rnd) rnd.onclick = () => { name = NAMES[Math.floor(Math.random() * NAMES.length)]; render(); };
      this.bind(w, '[data-k]', (id, el) => {
        const i = Number(id);
        if (el.dataset.k === 'skin') look.skin = SKIN_TONES[i];
        if (el.dataset.k === 'hair') look.hair = HAIR_COLOURS[i];
        if (el.dataset.k === 'style') look.hairStyle = i;
        this.hooks.previewLook(look);
        render();
      });
      w.querySelectorAll('[data-course]').forEach(b => b.onclick = () => { course = b.dataset.course; render(); });
      w.querySelectorAll('[data-country]').forEach(b => b.onclick = () => { country = b.dataset.country; render(); });
      w.querySelector('#cGo').onclick = () => {
        this.close();
        onDone({ ...start, name: (name || '').trim().slice(0, 16) || 'Fresher', look, course, country });
      };
    };
    this.hooks.previewLook(look);
    render();
  }

  // ---------- HUD ----------
  showHud() { $('hud').classList.remove('hidden'); this.updateHud(); this.updateMission(); }

  updateClock() {
    const g = this.game;
    if (!g.state) return;
    $('clock').textContent = `${g.weekday} ${g.timeText} · ${g.period}${g.raining ? ' 🌧' : ''}${g.fastForward ? '  ⏩' : ''}`;
    $('week').textContent = `Day ${g.s.day} · Week ${g.week}`;
  }

  updateHud() {
    const g = this.game;
    if (!g.state) return;
    const s = g.s;
    $('pname').textContent = s.name;
    $('money').textContent = fmt(s.money);
    $('money').classList.toggle('neg', s.money < 0);
    for (const [k, v] of [['Grades', s.stats.grades], ['Energy', s.stats.energy], ['Hunger', s.stats.hunger ?? 75], ['Hygiene', s.stats.hygiene ?? 85], ['Rep', s.stats.rep], ['Stress', s.stats.stress], ['Heat', s.heat]]) {
      $('b' + k).style.width = `${Math.max(0, Math.min(100, v))}%`;
      $('v' + k).textContent = Math.round(v);
    }
    $('heatNote').textContent = s.heat > 0 ? g.heatName : '';
    $('nextLecture').textContent = 'Next lecture: ' + g.nextLectureText();
    this.updateClock();
  }

  missionPlace() {
    const st = this.game.missionStep;
    if (!st) return null;
    const id = st.id.startsWith('Lecture') ? 'Lecture' : st.id;
    if (id === 'Sleep') return PLACES.find(p => p.id === 'halls');
    if (id === 'BuyOutfit') return PLACES.find(p => p.id === 'degesh');
    if (id === 'BuyBusiness') return PLACES.find(p => p.id === 'hub');
    if (id === 'MoveHouse') return PLACES.find(p => p.id === 'halls');
    if (id === 'BuyVehicle') return PLACES.find(p => p.id === 'bus');
    if (['Cook', 'Shower', 'Laundry'].includes(id)) return PLACES.find(p => p.id === 'halls');
    if (id === 'Tutor') return PLACES.find(p => p.id === 'lecture');
    if (id === 'TapIn' || id === 'Borrow') return PLACES.find(p => p.id === 'library');
    if (id === 'Register') return PLACES.find(p => p.id === 'lecture');
    const has = acts => acts.some(a => a === id || ACTIVITIES[a]?.tags?.includes(id));
    return PLACES.find(p => has(p.actions)) || (has(TOWN.actions) ? PLACES.find(p => p.id === 'bus') : null);
  }

  updateMission() {
    const g = this.game;
    if (!g.state) return;
    const m = g.mission, st = g.missionStep;
    if (!m || !st) {
      $('mK').textContent = 'All missions complete';
      $('mT').textContent = 'Free play: grow your businesses, buy the student house, rule campus.';
      $('mGo').classList.add('hidden');
      return;
    }
    const prog = st.count > 1 ? ` (${g.s.mission.progress}/${st.count})` : '';
    $('mK').textContent = `Mission ${g.s.mission.i + 1}/${MISSIONS.length}: ${m.title} · step ${g.s.mission.step + 1}/${m.steps.length}`;
    $('mT').textContent = st.text + prog;
    const app = PHONE_STEPS[st.id];
    $('mGo').textContent = app ? '📱 Open phone' : 'Take me there';
    $('mGo').classList.toggle('hidden', !app && !this.missionPlace());
  }

  missionAction() {
    const st = this.game.missionStep;
    const app = st && PHONE_STEPS[st.id];
    if (app) return this.hooks.openPhone(app);
    this.hooks.goTo(this.missionPlace(), st?.id);
  }

  toast(text, kind = 'info') {
    const el = document.createElement('div');
    el.className = `toast card ${kind}`;
    el.textContent = text;
    const box = $('toasts');
    box.prepend(el);
    const max = innerWidth < 760 || innerHeight < 500 ? 3 : 4;
    while (box.children.length > max) box.lastChild.remove();
    setTimeout(() => el.remove(), 6000);
  }

  setPrompt(text) {
    const p = $('prompt');
    if (!text) { p.classList.add('hidden'); return; }
    p.textContent = text;
    p.classList.remove('hidden');
  }

  // ---------- places ----------
  openPlace(place) {
    const g = this.game;
    const rows = [];
    for (const e of g.eventsToday(place.id === 'train' || place.id === 'town' ? null : place.id)) {
      if (place.virtual) break;
      const why = g.eventBlocked(e);
      rows.push(opt(`${e.icon} TODAY: ${e.name}`, why || e.done.split('.')[0], e.cost ? fmt(e.cost) : 'Free', !!why, 'Event:' + e.id));
    }
    for (const id of place.actions) {
      if (id === 'Sleep') {
        const why = g.canSleep();
        rows.push(opt('Sleep', why || `Until 08:00 · ${HOUSING[g.s.housing].name}`, why ? '' : '🛌', !!why, 'Sleep'));
      } else if (id === 'Housing') {
        rows.push(opt('Accommodation office', `You live in: ${HOUSING[g.s.housing].name}`, '›', false, 'Housing'));
      } else if (id === 'DegeshShop') {
        rows.push(opt('Browse the DEGESH shop', 'New tracksuits, more Rep', '›', false, 'DegeshShop'));
      } else if (id === 'Businesses') {
        rows.push(opt('Buy a business', 'Earn money every morning', '›', false, 'Businesses'));
      } else if (id === 'Hardship') {
        const why = g.hardshipBlocked();
        rows.push(opt('Apply to the hardship fund', why || '£150 if you are under £50. Once a term', '+£150', !!why, 'Hardship'));
      } else if (id === 'Train') {
        rows.push(opt('Go to Platform 1', 'London, home, Brighton, internship interviews', '🚆 ›', false, 'Train'));
      } else if (id === 'Railcard') {
        rows.push(opt('Buy a 16-25 Railcard', g.s.flags.railcard ? 'You have one: a third off all fares' : 'A third off every train fare', g.s.flags.railcard ? '✓' : fmt(3000), !!g.s.flags.railcard, 'Railcard'));
      } else if (id === 'Internship') {
        const why = g.interviewBlocked();
        rows.push(opt('Internship interview in the City (4h)', why || 'Impress them and you get paid Fridays in the City', '🧑‍💼', !!why, 'Internship'));
      } else if (id === 'Homeware') {
        rows.push(opt('Homeware store', 'Furniture and bits for your room', '🛋️ ›', false, 'Homeware'));
      } else if (id === 'DrivingSchool') {
        rows.push(opt('Driving school', g.s.driving.licence ? 'You have your licence 🚗' : `Lessons, theory and practical test (${g.s.driving.lessons} lessons so far)`, '🚗 ›', false, 'DrivingSchool'));
      } else if (id === 'Vehicles') {
        rows.push(opt('Bike shop', 'Bikes and e-scooters to get round campus faster', '🚲 ›', false, 'Vehicles'));
      } else if (id === 'NewCard') {
        const lost = g.s.flags.lostCard;
        rows.push(opt('Replace your student card', lost ? 'Lost it? Get a new one printed. You need it for lectures, the library and exams' : 'Your card works fine', fmt(1000), !lost, 'NewCard'));
      } else if (id === 'Barber') {
        rows.push(opt('Barber: new hairstyle', 'Change your hair style and colour (1.5h incl. bus) · Rep +2', fmt(BARBER_PRICE), !g.canAfford(BARBER_PRICE), 'Barber'));
      } else if (id === 'BoxOffice') {
        rows.push(opt('Buy show tickets', 'Westway Arena concerts and the Laugh Factory', '🎟️ ›', false, 'BoxOffice'));
      } else if (id === 'AdAgency') {
        rows.push(opt('Book a billboard campaign', `Your ad on billboards across the city · ${fmt(AD_DAY)}/day`, '📢 ›', false, 'AdAgency'));
        const live = g.activeAds;
        if (live.length) rows.push(opt('Your running ads', live.map(a => `"${a.text}" until day ${a.until}`).join(' · '), '✓', true, 'none'));
      } else if (id === 'Elections') {
        const e = g.election;
        rows.push(opt('🗳️ SU & Course Rep elections', { soon: `Nominations open on day ${ELECTION.nomOpen} of term`, nominations: 'Nominations are open. Stand for a role!', campaign: `Campaigning. Voting on day ${ELECTION.voteDay}`, voting: 'Voting is open now!', results: 'Results are in' }[e.phase], '›', false, 'Elections'));
      } else if (id === 'Tube') {
        const fare = 280, first = !g.s.flags.oyster;
        if (place.id === 'station' && this.hooks.trainEta) {
          const t = this.hooks.trainEta();
          rows.push(`<div class="ebar">🚇 Next Central line train: <b>${t.phase === 'platform' ? 'in the platform now' : t.phase === 'arriving' ? 'pulling in' : `${Math.max(1, Math.ceil((t.eta + 9) / 20))} min`}</b></div>`);
        }
        for (const st of TUBE_STOPS.filter(x => x.id !== place.id)) rows.push(opt(`⊖ Central line to ${st.name}`, `${st.area} · ${first ? 'buy an Oyster card first (£5) · ' : ''}about 10 minutes`, fmt(fare + (first ? 500 : 0)), !g.canAfford(fare + (first ? 500 : 0)), 'Tube:' + st.id));
      } else if (id === 'Accessories') {
        rows.push(opt('Browse the jewellery and accessories', 'Shades, chains, watches, bags and headphones. You can see them on you', '💎 ›', false, 'Accessories'));
      } else if (id === 'BankAccount') {
        rows.push(opt('Savings account', `Savings ${fmt(g.s.savings || 0)} · 2% interest every Monday`, '🏦 ›', false, 'BankAccount'));
      } else if (id === 'PoliceDesk') {
        rows.push(opt('Speak to the front desk', g.s.fines ? `You owe ${fmt(g.s.fines)} in fines. Pay them here` : `Heat ${Math.round(g.s.heat)}. Say sorry and cool things down`, '👮🏾', false, 'PoliceDesk'));
      } else if (id === 'Town') {
        const eta = this.hooks.busEta?.() ?? 99;
        rows.push(opt("Ride the 207 bus (£1.75)", `To Shepherd's Bush and White City · ${eta === 0 ? 'boarding now' : eta <= 6 ? 'due now' : `next bus in ${Math.max(1, Math.ceil(eta / 20))} min`}`, '🚌', false, 'Ride207'));
        rows.push(opt('Catch the bus into town', 'Restaurant shifts, clubs, the cinema and the market', '🚌 ›', false, 'Town'));
      } else {
        const a = ACTIVITIES[id];
        const why = g.blocked(id);
        const cost = a.money ? (a.money.type === 'JobWage' || a.money.type === 'HustleProfit' ? `+${fmt(a.money.amount)}` : fmt(a.money.amount)) : '';
        const time = a.hours >= 1 ? `${a.hours}h` : `${Math.round(a.hours * 60)}min`;
        rows.push(opt(a.name, why || describe(a), [cost, time].filter(Boolean).join(' · '), !!why, id));
      }
    }
    // Arrived early? Offer to wait for the next thing that opens here today.
    const waitFor = this.nextOpening(place);
    if (waitFor) rows.push(opt(`Wait until ${String(waitFor).padStart(2, '0')}:00`, 'Skip ahead to when it starts', '\u23f3', false, 'Wait:' + waitFor));
    const w = this.open(`<h2>${esc(place.name)}</h2><p class="sub">${esc(place.blurb)}</p>${rows.join('')}<button class="ghost" id="xClose">${place.id === 'train' ? 'Leave the platform' : place.virtual ? 'Get the bus back' : 'Leave'}</button>`);
    w.querySelector('#xClose').onclick = () => this.close();
    this.bind(w, '.opt', id => {
      if (id === 'Sleep') { this.close(); g.sleep(); return; }
      if (id === 'Housing') return this.showHousing();
      if (id === 'DegeshShop') return this.showShop('track');
      if (id === 'Businesses') return this.showBusinesses(true);
      if (id === 'Hardship') { g.hardship(); return this.openPlace(place); }
      if (id === 'Town') return this.openPlace(TOWN);
      if (id === 'BoxOffice') return this.showBoxOffice();
      if (id === 'AdAgency') return this.showAdAgency();
      if (id === 'PoliceDesk') { g.policeVisit(); return this.openPlace(place); }
      if (id === 'BankAccount') return this.showBank(() => this.openPlace(place));
      if (id === 'Accessories') return this.showAccessories();
      if (id === 'Elections') return this.showElections();
      if (id === 'Ride207') return this.hooks.ride207?.();
      if (id.startsWith('Tube:')) { this.close(); return this.hooks.tube?.(id.slice(5)); }
      if (id === 'none') return;
      if (id === 'Barber') return this.showBarber();
      if (id === 'NewCard') { g.replaceCard(); return this.openPlace(place); }
      if (id === 'Vehicles') return this.showVehicles();
      if (id === 'Train') return this.openPlace(TRAIN);
      if (id === 'Railcard') { if (g.apply('Shop', 3000, '16-25 Railcard')) { g.s.flags.railcard = true; g.notify('Railcard bought: a third off all fares.', 'good'); } else g.notify('Card declined.', 'bad'); return this.openPlace(place); }
      if (id === 'Internship') { g.interview(); return this.openPlace(place); }
      if (id === 'Homeware') return this.showHomeware();
      if (id === 'DrivingSchool') return this.showDriving();
      if (id.startsWith('Event:')) { g.doEvent(id.slice(6)); return this.openPlace(place); }
      if (this.hooks.onActivity?.(id, place)) return;
      if (id.startsWith('Wait:')) { g.advance(Number(id.slice(5)) - g.s.hour + 0.01); this.openPlace(place); return; }
      g.doActivity(id);
      this.openPlace(place); // refresh (closing stays one tap away)
    });
  }

  /** Earliest hour later today when something here that's closed right now becomes possible. */
  nextOpening(place) {
    const g = this.game, h = g.s.hour;
    let best = null;
    for (const id of place.actions) {
      const a = ACTIVITIES[id];
      if (!a || !g.blocked(id)) continue;
      let start = null;
      if (a.needsLecture) {
        const l = g.examWeek ? null : LECTURES.find(x => x.day === g.weekdayIndex && x.start > h);
        if (l) start = l.start;
      } else if (a.needsExam) {
        const e = g.examWeek ? EXAMS.find(x => x.wd === g.weekdayIndex && x.start > h) : null;
        if (e) start = e.start;
      } else if (a.open && h < a.open[0]) start = a.open[0];
      if (start !== null && start - h <= 8 && (best === null || start < best)) best = start;
    }
    if (place.actions.includes('Sleep') && g.canSleep() && h < 20 && 20 - h <= 8) best = best === null ? 20 : Math.min(best, 20);
    return best;
  }

  // ---------- talking to someone ----------
  showPerson(person, where, last = null) {
    const g = this.game, name = person.name, pr = profileOf(name, g.s.day), lv = g.s.friends[name] || 0;
    const partner = g.s.partner?.name === name;
    const acts = ACTS.filter(a => !a.where || a.where === where).map(a => {
      const why = g.actBlocked(name, a, where);
      return `<button class="pact ${why ? 'off' : ''}" data-act="${a.id}" ${why ? 'disabled' : ''}><span>${a.icon}</span><b>${esc(a.label)}</b>${why ? `<small>${esc(why)}</small>` : ''}</button>`;
    }).join('');
    const w = this.open(`<div class="person">
        <div class="pav" style="background:${person.colour || '#2747ff'}">${esc(name[0])}</div>
        <div class="pinfo"><b>${esc(name)} ${pr.country.flag}</b><small>${esc(pr.course)}, year ${pr.year} · ${pr.mood[0]} ${pr.mood[1]} today</small>
          <span class="ptrait">${pr.trait.icon} ${pr.trait.name} · ${esc(pr.trait.blurb)}</span></div></div>
      <div class="prel"><span>${levelName(lv, partner)}</span><span class="lv"><i style="width:${lv}%"></i></span><b>${lv}</b></div>
      ${last ? `<div class="psay ${last.good ? '' : 'bad'}">${last.say ? `<b>${esc(name)}:</b> "${esc(last.say)}"` : ''}<small>${esc(last.text)}</small></div>` : `<div class="psay"><b>${esc(name)}:</b> "${esc(pr.mood[1] === 'Tired' ? 'Long day...' : pr.mood[1] === 'Stressed' ? 'Deadlines everywhere 😩' : 'Hey!')}"</div>`}
      <div class="pacts">${acts}</div>
      <button class="ghost" id="xClose">Say bye 👋</button>`, { cls: 'personsheet' });
    w.querySelector('#xClose').onclick = () => { this.close(); this.hooks.personBye?.(person); };
    w.querySelectorAll('[data-act]').forEach(b => b.onclick = () => {
      const r = g.socialize(name, b.dataset.act, where);
      if (r.say) this.hooks.personSay?.(person, r.say);
      this.hooks.beep?.(r.good);
      if (g.s.gameOver) return;
      this.showPerson(person, where, r);
    });
  }

  // ---------- elections ----------
  showElections() {
    const g = this.game, e = g.election, s = g.s;
    const phaseText = { soon: `Nominations open on day ${ELECTION.nomOpen} of term (it's day ${g.dayInTerm}).`, nominations: `Nominations are open until day ${ELECTION.nomClose}. Stand for a role!`, campaign: `Campaign time. Hustings on day ${ELECTION.hustingsDay} at 18:00 in the SU. Voting on day ${ELECTION.voteDay}.`, voting: `Voting is open until ${ELECTION.voteOpen[1]}:00. Vote here or at the SU ballot box.`, results: 'The results are in.' }[e.phase];
    let html = `<h2>🗳️ SU Elections</h2><p class="sub">${phaseText}</p>`;
    const titles = Object.keys(s.titles || {});
    if (titles.length) html += `<p class="sub">You are: <b>${titles.map(t => ROLES.find(r => r.id === t)?.name).join(', ')}</b></p>`;
    if (e.standing && e.phase !== 'results') {
      const r = ROLES.find(x => x.id === e.standing);
      html += `<div class="ecard"><b>Your campaign: ${r.icon} ${r.name}</b><small>"${esc(e.pitch)}"</small><div class="ebar"><span>Support</span><b>${g.myScore()}</b></div><small>Pledges ${Object.keys(e.pledges).length} · posters ${e.posters} · speech ${e.speech ? '✓' : '–'}. Tip: tap people and ask for their vote.</small>
        <div class="row"><button class="chip" data-x="posters">📄 Posters (£5)</button><button class="chip" data-x="hustings">🎤 Hustings speech</button></div></div>`;
    }
    if (e.phase === 'nominations' && !e.standing) html += `<label class="k">Your manifesto (one line)</label><input class="name" id="ePitch" maxlength="60" placeholder="e.g. Free printing for everyone" style="width:100%">`;
    for (const r of ROLES) {
      const cands = [...e.cands[r.id]];
      if (e.standing === r.id) cands.push({ name: s.name, pitch: e.pitch, me: true });
      html += `<label class="k">${r.icon} ${r.name} · ${esc(r.blurb)}</label>`;
      if (e.phase === 'results' && e.results) html += e.results[r.id].map((c, i) => `<div class="opt ${i ? '' : 'win'}"><div style="flex:1"><b>${i ? '' : '🏆 '}${esc(c.me ? c.name + ' (you)' : c.name)}</b><small style="display:block">${c.score} votes</small></div></div>`).join('');
      else html += cands.map(c => `<div class="opt"><div style="flex:1"><b>${esc(c.me ? c.name + ' (you)' : c.name)}</b><small style="display:block">"${esc(c.pitch)}"</small></div>${e.phase === 'voting' ? `<button class="chip ${e.voted[r.id] === (c.me ? 'me' : c.name) ? 'on' : ''}" data-vote="${r.id}|${c.me ? 'me' : esc(c.name)}" ${e.voted[r.id] ? 'disabled' : ''}>${e.voted[r.id] === (c.me ? 'me' : c.name) ? 'Voted ✓' : 'Vote'}</button>` : ''}</div>`).join('');
      if (e.phase === 'nominations' && !e.standing) html += `<button class="chip buy" data-stand="${r.id}" ${s.stats.rep < r.needRep ? 'disabled' : ''}>Stand for ${r.name}${s.stats.rep < r.needRep ? ` (needs Rep ${r.needRep})` : ''}</button><small class="perk">If you win: ${esc(r.perk)}</small>`;
    }
    html += '<button class="ghost" id="xClose">Close</button>';
    const w = this.open(html);
    w.querySelector('#xClose').onclick = () => this.close();
    w.querySelectorAll('[data-stand]').forEach(b => b.onclick = () => { g.standFor(b.dataset.stand, w.querySelector('#ePitch')?.value); this.showElections(); });
    w.querySelectorAll('[data-vote]').forEach(b => b.onclick = () => { const [r, who] = b.dataset.vote.split('|'); g.vote(r, who); this.showElections(); });
    w.querySelector('[data-x="posters"]')?.addEventListener('click', () => { g.putUpPosters(); this.showElections(); });
    w.querySelector('[data-x="hustings"]')?.addEventListener('click', () => { g.hustings(); this.showElections(); });
  }

  // ---------- Westway Jewellers ----------
  showAccessories(slot = 'glasses') {
    const g = this.game, s = g.s;
    const tabs = ACC_SLOTS.map(c => `<button class="chip ${c.id === slot ? 'on' : ''}" data-slot="${c.id}">${c.icon} ${c.name}</button>`).join('');
    const rows = ACCESSORIES.filter(a => a.slot === slot).map(a => {
      const own = s.accOwned.includes(a.id), on = s.acc[a.slot] === a.id;
      return `<div class="item"><div class="sw t3" data-thumb3d="${a.id}" style="background-color:${a.colour}"></div><div class="nm"><b>${esc(a.name)}</b><small>${fmt(a.price)} · Rep +${a.rep}</small></div>
        <div class="acts">${own ? `<button class="chip" data-wear="${a.id}">${on ? 'Take off' : 'Wear'}</button>` : `<button class="chip buy" data-buy="${a.id}" ${g.canAfford(a.price) ? '' : 'disabled'}>Buy ${fmt(a.price)}</button>`}</div></div>`;
    }).join('');
    const w = this.open(`<h2>💎 Westway Jewellers</h2><p class="sub">Balance ${fmt(s.money)}. Everything you wear shows on your character (and online players see it too).</p>
      <div class="stage3d"></div>
      <div class="row" style="margin-bottom:10px">${tabs}</div><div class="shop">${rows}</div><button class="ghost" id="xClose">Done</button>`, { cls: 'shopsheet' });
    w.style.placeItems = 'center start'; w.style.background = 'rgba(5,9,26,0.2)';
    w.querySelectorAll('[data-slot]').forEach(b => b.onclick = () => this.showAccessories(b.dataset.slot));
    w.querySelectorAll('[data-buy]').forEach(b => b.onclick = () => { g.buyAcc(b.dataset.buy); this.showAccessories(slot); });
    w.querySelectorAll('[data-wear]').forEach(b => b.onclick = () => { g.wearAcc(b.dataset.wear); this.showAccessories(slot); });
    w.querySelector('#xClose').onclick = () => this.close();
    this.hooks.studio?.fill(w, id => this.accSpec(id));
    const first = ACCESSORIES.find(a => a.slot === slot);
    this.stageIn(w, first ? this.accSpec(s.acc?.[slot] || first.id) : null);
    w.querySelectorAll('.item .sw').forEach(el => el.addEventListener('click', () => { const sp = this.accSpec(el.dataset.thumb3d); if (sp) this.stage?.set(sp); }));
  }

  // ---------- bank: savings ----------
  showBank(back = null) {
    const g = this.game, sv = g.s.savings || 0;
    const rows = [
      opt('Save £50', `Current account ${fmt(g.s.money)}`, '→ 🏦', g.s.money < 5000, 'd:5000'),
      opt('Save £200', 'Interest is paid on savings every Monday', '→ 🏦', g.s.money < 20000, 'd:20000'),
      opt('Take out £50', `Savings ${fmt(sv)}`, '🏦 →', sv < 5000, 'w:5000'),
      opt('Take out everything', `Savings ${fmt(sv)}`, '🏦 →', sv <= 0, 'w:' + sv),
    ].join('');
    const w = this.open(`<h2>🏦 Westway Bank</h2><p class="sub">Savings: <b>${fmt(sv)}</b>. Money in savings earns 2% every Monday and can't be spent by accident. Your current account is what you spend from.</p>${rows}<button class="ghost" id="xClose">${back ? 'Back' : 'Close'}</button>`);
    w.querySelector('#xClose').onclick = () => (back ? back() : this.close());
    this.bind(w, '.opt', id => { const [k, v] = id.split(':'); if (k === 'd') g.deposit(Number(v)); else g.withdraw(Number(v)); this.showBank(back); });
  }

  /** Your bed: sleep, nap, or just lie there. */
  showBed() {
    const g = this.game, why = g.canSleep();
    const w = this.open(`<h2>🛏️ In bed</h2><p class="sub">${g.timeText}. Energy ${Math.round(g.s.stats.energy)}.</p>
      ${opt('Sleep until morning', why || `Wake up at 08:00 · ${esc(HOUSING[g.s.housing].name)}`, '😴', !!why, 'sleep')}
      ${opt('Power nap (1h)', g.s.flags.nap === g.s.day ? 'Already napped today' : 'Energy +18, Stress -6', '💤', g.s.flags.nap === g.s.day, 'nap')}
      ${opt('Just lie here', 'Scroll your phone, rest a bit', '📱', false, 'lie')}`);
    this.bind(w, '.opt', id => this.hooks.sleepAction(id));
  }

  /** A home you don't live in yet. */
  showHomeOffer(place) {
    const g = this.game, h = HOUSING[place.home];
    const w = this.open(`<h2>${esc(place.name)}</h2><p class="sub">${esc(place.blurb)}</p>
      ${opt(`Live here: ${h.name}`, `Rent ${fmt(h.rent)}/week · deposit ${fmt(h.deposit || 0)} · sleep clears ${-h.sleepStress} Stress`, 'Move in ›', false, 'move')}
      <button class="ghost" id="xClose">Leave</button>`);
    w.querySelector('#xClose').onclick = () => this.close();
    this.bind(w, '.opt', () => this.showHousing());
  }

  // ---------- Box Office ----------
  showBoxOffice(back = null) {
    const g = this.game;
    const rows = g.showsOnSale().map(({ show, day, label, owned }) => {
      const venue = show.venue === 'arena' ? 'Westway Arena' : 'Laugh Factory';
      return opt(`${show.icon} ${show.act}: ${show.name}`, `${label} 20:00 · ${venue} · ${show.blurb}`, owned ? '🎟️ Booked' : fmt(show.price), owned || !g.canAfford(show.price), `${show.id}|${day}`);
    }).join('');
    const w = this.open(`<h2>🎟️ Box Office</h2><p class="sub">Shows every night at 20:00. Your tickets go in your phone Wallet. Turn up on the night and show it at the door.</p>${rows}<button class="ghost" id="xClose">${back ? 'Back' : 'Close'}</button>`);
    w.querySelector('#xClose').onclick = () => (back ? back() : this.close());
    this.bind(w, '.opt', id => { const [sid, day] = id.split('|'); g.buyTicket(sid, Number(day)); this.showBoxOffice(back); });
  }

  // ---------- AdSpace Agency ----------
  showAdAgency(draft = null) {
    const g = this.game;
    const d = draft || { target: 'me', text: `${g.s.name} runs this city`, colour: AD_COLOURS[0], days: 3 };
    const cost = d.days * AD_DAY;
    const w = this.open(`<h2>📢 AdSpace Agency</h2><p class="sub">Your ad goes up on every billboard in rotation, for everyone in the game to see (online players too).</p>
      <label class="k">What are you promoting?</label>
      <div class="row">${AD_TARGETS.map(t => `<button class="chip ${d.target === t.id ? 'on' : ''}" data-t="${t.id}">${t.name}</button>`).join('')}</div>
      <p class="sub" style="margin-top:4px">${esc(AD_TARGETS.find(t => t.id === d.target).blurb)}</p>
      <label class="k">Your ad (34 characters)</label>
      <input class="name" id="adText" maxlength="34" value="${esc(d.text)}" style="width:100%" />
      <label class="k">Colour</label>
      <div class="row">${AD_COLOURS.map(c => `<button class="swatch ${d.colour === c ? 'on' : ''}" data-c="${c}" style="background:${c}"></button>`).join('')}</div>
      <label class="k">How long?</label>
      <div class="row">${[1, 3, 7].map(n => `<button class="chip ${d.days === n ? 'on' : ''}" data-d="${n}">${n} day${n > 1 ? 's' : ''} · ${fmt(n * AD_DAY)}</button>`).join('')}</div>
      <div class="adprev" style="background:${d.colour}"><b>${esc(d.text || 'Your ad here')}</b><small>Ad by ${esc(g.s.name)}</small></div>
      <button class="primary" id="adBuy" ${g.canAfford(cost) ? '' : 'disabled'}>Book it · ${fmt(cost)}</button>
      <button class="ghost" id="xClose">Close</button>`);
    const input = w.querySelector('#adText');
    const keep = () => { d.text = input.value; };
    input.oninput = () => { keep(); w.querySelector('.adprev b').textContent = input.value || 'Your ad here'; };
    w.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { keep(); d.target = b.dataset.t; this.showAdAgency(d); });
    w.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { keep(); d.colour = b.dataset.c; this.showAdAgency(d); });
    w.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { keep(); d.days = Number(b.dataset.d); this.showAdAgency(d); });
    w.querySelector('#adBuy').onclick = () => { keep(); if (g.buyAd(d)) this.close(); };
    w.querySelector('#xClose').onclick = () => this.close();
  }

  // ---------- DEGESH drops ----------
  showDrops() {
    const g = this.game;
    const up = Feeds.upcoming, rel = Feeds.released;
    const card = (d, soon) => {
      const o = dropOutfit(d), own = g.s.owned.includes(o.id), on = g.isWearing(o.id);
      const img = d.image ? `<img src="${esc(d.image)}" alt="" onerror="this.src='${productDataUrl(d)}'">` : `<img src="${productDataUrl(d)}" alt="">`;
      const act = soon ? `<span class="tag">Drops ${esc(this.hooks.countdown?.(d.releaseAt) || 'soon')}</span>`
        : on ? '<span class="tag">Wearing</span>' : own ? `<button class="chip" data-wear="${o.id}">Wear</button>` : `<button class="chip buy" data-buy="${o.id}" ${g.canAfford(o.price) ? '' : 'disabled'}>Buy in game ${fmt(o.price)}</button>`;
      return `<div class="drop">${img}<div class="dn"><small>${esc(d.line)}${soon ? ' · COMING SOON' : ' · OUT NOW'}</small><b>${esc(d.name)}</b>${d.tag ? `<em>${esc(d.tag)}</em>` : ''}<div class="acts">${act}<a class="chip" href="${esc(d.url || DEGESH_SITE)}" target="_blank" rel="noopener">Buy the real one ↗</a></div></div></div>`;
    };
    const live = Feeds.live;
    const w = this.open(`<h2>🆕 DEGESH drops</h2><p class="sub">Every drop on degeshfashions.com lands here too. Wear it in the game, or tap through and buy the real one.</p>
      ${live?.url ? `<a class="livebar ${live.on ? 'on' : ''}" href="${esc(live.url)}" target="_blank" rel="noopener">${live.on ? '🔴 LIVE NOW · ' + esc(live.title) : '🎵 Follow DEGESH on TikTok'} ↗</a>` : ''}
      <div class="drops">${up ? card(up, true) : ''}${rel.map(d => card(d, false)).join('')}</div>
      <button class="ghost" id="xClose">Done</button>`, { cls: 'shopsheet' });
    w.querySelectorAll('[data-buy]').forEach(b => b.onclick = () => { g.buyOutfit(b.dataset.buy); this.showDrops(); });
    w.querySelectorAll('[data-wear]').forEach(b => b.onclick = () => { g.wear(b.dataset.wear); this.showDrops(); });
    w.querySelector('#xClose').onclick = () => this.close();
  }

  /** A street event you walked up to. */
  showStreetEvent(e) {
    const g = this.game;
    const rows = e.actions.map(a => { const why = g.streetBlocked(e, a); return opt(a.label, why || e.blurb, a.cost ? fmt(a.cost) : a.battle ? 'Win £25' : a.giveaway ? 'Free' : '', !!why, a.id); }).join('');
    const w = this.open(`<h2>${e.icon} ${esc(e.name)}</h2><p class="sub">${esc(e.blurb)}</p>${rows}<button class="ghost" id="xClose">Walk on</button>`);
    w.querySelector('#xClose').onclick = () => this.close();
    this.bind(w, '.opt', id => { g.doStreet(e.id, id); this.close(); });
  }

  showHousing() {
    const g = this.game;
    const cur = g.s.housing;
    const rows = HOUSING.map((h, i) => {
      if (i === cur) return opt(h.name, `Rent ${fmt(h.rent)}/week · where you live now`, 'Home', true, i);
      const cost = h.deposit ? `${fmt(h.deposit)} deposit` : 'Free to move';
      const blocked = h.deposit && !g.canAfford(h.deposit);
      return opt(`Move to: ${h.name}`, `Rent ${fmt(h.rent)}/week · sleep clears ${-h.sleepStress} Stress`, cost, blocked, i);
    });
    const w = this.open(`<h2>Accommodation office</h2><p class="sub">Rent leaves every Monday. Your own place means proper sleep.</p>${rows.join('')}<button class="ghost" id="xClose">Close</button>`);
    w.querySelector('#xClose').onclick = () => this.close();
    this.bind(w, '.opt', id => { g.moveHouse(Number(id)); this.showHousing(); });
  }

  showWardrobe() {
    const g = this.game;
    const owned = OUTFITS.filter(o => g.s.owned.includes(o.id));
    const rows = SHOP_CATS.map(c => {
      const items = owned.filter(o => (o.cat || 'track') === c.id);
      if (!items.length) return '';
      return `<label class="k">${c.icon} ${c.name}</label>` + items.map(o => {
        const on = g.isWearing(o.id);
        const canOff = on && (c.id === 'cap' || c.id === 'shoes');
        return opt(o.name, on ? 'Wearing' : 'In your wardrobe', canOff ? 'Take off' : on ? '✓' : 'Wear', on && !canOff, o.id, o.suit);
      }).join('');
    }).join('');
    const w = this.open(`<h2>Wardrobe</h2><p class="sub">Tap something to wear it. More at the DEGESH store (south side of campus).</p>${rows}<button class="ghost" id="xClose">Close</button>`);
    w.querySelector('#xClose').onclick = () => this.close();
    this.bind(w, '.opt', id => { g.wear(id); this.showWardrobe(); });
    this.thumbRows(w, id => this.outfitSpec(id));
  }

  showHomeware() {
    const g = this.game;
    const rows = DECOR.map(d => g.hasDecor(d.id) ? opt(d.name, `${d.blurb} · in your room`, '✓', true, d.id) : opt(d.name, d.blurb, fmt(d.price), !g.canAfford(d.price), d.id));
    const w = this.open(`<h2>Homeware</h2><p class="sub">Everything gets delivered to your room at home.</p>${rows.join('')}<button class="ghost" id="xClose">Back</button>`);
    w.querySelector('#xClose').onclick = () => this.openPlace(TOWN);
    this.bind(w, '.opt', id => { g.buyDecor(id); this.showHomeware(); });
  }

  showDriving() {
    const g = this.game, d = g.s.driving;
    const rows = [
      opt('Driving lesson (1.5h)', `${d.lessons} lessons so far. You need ${DRIVING.needLessons} for the practical test`, fmt(DRIVING.lesson), !g.canAfford(DRIVING.lesson) || d.licence, 'lesson'),
      opt('Theory test', d.theory ? 'Passed ✅' : 'Highway Code questions. Your Grades help', fmt(DRIVING.theory), d.theory || !g.canAfford(DRIVING.theory), 'theory'),
      opt('Practical test', d.licence ? 'Passed 🚗 Buy a car at the Bike shop' : !d.theory ? 'Pass the theory test first' : `More lessons = better chance (${d.lessons}/${DRIVING.needLessons})`, fmt(DRIVING.practical), d.licence || !d.theory || !g.canAfford(DRIVING.practical), 'practical'),
    ];
    const w = this.open(`<h2>Driving school</h2><p class="sub">Lessons, then theory, then the practical. Pass and you can buy a car.</p>${rows.join('')}<button class="ghost" id="xClose">Back</button>`);
    w.querySelector('#xClose').onclick = () => this.openPlace(TOWN);
    this.bind(w, '.opt', id => { if (id === 'lesson') g.drivingLesson(); if (id === 'theory') g.theoryTest(); if (id === 'practical') g.practicalTest(); this.showDriving(); });
  }

  showGraduation() {
    const r = this.pendingGrad;
    this.pendingGrad = null;
    if (!r) return;
    const c = COURSES.find(x => x.id === r.course) || COURSES[0];
    const w = this.open(`<div style="text-align:center;font-size:64px">🎓</div>
      <div class="logo" style="font-family:'Archivo Black';font-size:36px;text-align:center;line-height:1.05">GRADUATION DAY</div>
      <p class="sub" style="text-align:center;margin-top:10px">${esc(this.game.s.name)}, BSc (Hons) ${esc(c.id === 'general' ? 'General Studies' : c.name)}. Mum is in the front row crying.</p>
      <table class="ledger"><tr><td>Final average</td><td class="amt">${r.avg}%</td></tr><tr><td>Classification</td><td class="amt" style="color:var(--gold)">${esc(r.cls)}</td></tr><tr><td>Job offer</td><td class="amt">${esc(r.offer)}</td></tr></table>
      <p class="sub" style="margin-top:12px">You did it. Keep playing: grow your businesses, keep your Rep, live the London life.</p>
      <button class="primary" id="xClose">Throw the cap 🎓</button>`, { dismiss: false });
    w.querySelector('#xClose').onclick = () => this.close();
  }

  showVehicles() {
    const g = this.game;
    const rows = VEHICLES.map(v => {
      if (g.s.vehicles.includes(v.id)) return opt(v.name, `${v.blurb} · yours`, '✓', true, v.id);
      const lock = g.s.stats.rep < v.needRep ? `Needs Rep ${v.needRep}` : '';
      return opt(v.name, lock || v.blurb, fmt(v.price), !!lock || !g.canAfford(v.price), v.id);
    });
    const w = this.open(`<h2>Bike shop</h2><p class="sub">Get round campus faster. Use the 🚲 button to hop on and off.</p>${rows.join('')}<button class="ghost" id="xClose">Back</button>`);
    w.querySelector('#xClose').onclick = () => this.openPlace(TOWN);
    this.bind(w, '.opt', id => { g.buyVehicle(id); this.showVehicles(); });
    this.thumbRows(w, id => (VEHICLES.some(v => v.id === id) ? { vehicle: id } : null));
  }

  /** The DEGESH store: browse a rack, try things on, buy. */
  showShop(cat = 'track', trying = null) {
    const g = this.game;
    const tabs = SHOP_CATS.map(c => `<button class="chip ${c.id === cat ? 'on' : ''}" data-cat="${c.id}">${c.icon} ${c.name}</button>`).join('');
    const items = OUTFITS.filter(o => (o.cat || 'track') === cat && (g.dropAvailable(o) || g.s.owned.includes(o.id)));
    const cards = items.map(o => {
      const own = g.s.owned.includes(o.id), on = g.isWearing(o.id);
      const action = on ? '<span class="tag">Wearing</span>' : own ? `<button class="chip" data-wear="${o.id}">Wear</button>` : `<button class="chip buy" data-buy="${o.id}" ${g.canAfford(o.price) ? '' : 'disabled'}>Buy ${fmt(o.price)}</button>`;
      return `<div class="item ${trying === o.id ? 'trying' : ''}">
        <div class="sw t3" data-thumb3d="${o.id}" style="background-color:${o.suit}"></div>
        <div class="nm"><b>${esc(o.name)}</b><small>${o.event ? '🔥 Limited · ' : ''}${o.price ? `${fmt(o.price)} · ` : ''}Rep +${o.rep}</small></div>
        <div class="acts">${own ? '' : `<button class="chip" data-try="${o.id}">${trying === o.id ? 'Trying ✓' : 'Try on'}</button>`}${action}</div></div>`;
    }).join('');
    const w = this.open(`<h2>DEGESH</h2><p class="sub">Balance ${fmt(g.s.money)}. Try things on before you buy. Every new piece gets you Rep. Drag the model to spin it.</p>
      <div class="stage3d"></div>
      <div class="row" style="margin-bottom:10px">${tabs}</div><div class="shop">${cards}</div>
      <button class="reallink" id="xDrops" style="width:100%">🆕 New drops from degeshfashions.com</button>
      <a class="reallink" href="${DEGESH_URL}" target="_blank" rel="noopener">🛍️ Shop the real DEGESH collection ↗</a>
      <button class="ghost" id="xClose">Done</button>`, { cls: 'shopsheet' });
    w.style.placeItems = 'center start';
    w.style.background = 'rgba(5,9,26,0.2)';
    const done = () => { this.hooks.tryOn?.(null); };
    w.querySelectorAll('[data-cat]').forEach(b => b.onclick = () => { done(); this.showShop(b.dataset.cat); });
    w.querySelectorAll('[data-try]').forEach(b => b.onclick = () => { const o = OUTFITS.find(x => x.id === b.dataset.try); this.hooks.tryOn?.(o); this.showShop(cat, o.id); });
    w.querySelectorAll('[data-buy]').forEach(b => b.onclick = () => { done(); g.buyOutfit(b.dataset.buy); this.showShop(cat); });
    w.querySelectorAll('[data-wear]').forEach(b => b.onclick = () => { done(); g.wear(b.dataset.wear); this.showShop(cat); });
    w.querySelector('#xClose').onclick = () => { done(); this.close(); };
    w.addEventListener('pointerdown', e => { if (e.target === w) done(); });
    w.querySelector('#xDrops').onclick = () => { done(); this.showDrops(); };
    this.hooks.studio?.fill(w, id => this.outfitSpec(id));
    this.stageIn(w, trying ? this.outfitSpec(trying) : { look: this.hooks.lookWith({}), frame: 'body' });
    w.querySelectorAll('.item .sw').forEach(el => el.addEventListener('click', () => { const sp = this.outfitSpec(el.dataset.thumb3d); if (sp) this.stage?.set(sp); }));
  }

  /** Library self-service kiosk: borrow and return books. */
  showLibrary() {
    const g = this.game, s = g.s;
    const loans = s.loans.map(l => {
      const b = BOOKS.find(x => x.id === l.id);
      const left = l.due - s.day;
      return opt(`Return: ${b.title}`, `${b.module} · ${left < 0 ? `${-left} days overdue (£1/day)` : left === 0 ? 'due today' : `due in ${left} days (day ${l.due})`}`, '↩︎ Return', false, 'r:' + l.id);
    }).join('');
    const avail = BOOKS.filter(b => !s.loans.some(l => l.id === b.id)).map(b =>
      opt(`Borrow: ${b.title}`, `${b.module} · helps your coursework and revision`, '📖 Borrow', s.loans.length >= MAX_LOANS, 'b:' + b.id)).join('');
    const w = this.open(`<h2>Self-service</h2><p class="sub">Books on loan: ${s.loans.length}/${MAX_LOANS}. Loans last 7 days. A book for a module doubles your coursework progress on it, and any book doubles revision.</p>
      ${loans ? `<label class="k">Your loans</label>${loans}` : ''}<label class="k">On the shelves</label>${avail}<button class="ghost" id="xClose">Done</button>`);
    w.querySelector('#xClose').onclick = () => this.close();
    this.bind(w, '.opt', id => { if (id.startsWith('r:')) g.returnBook(id.slice(2)); else g.borrowBook(id.slice(2)); this.showLibrary(); });
  }

  showBusinesses(atHub = false) {
    const g = this.game;
    const rows = BUSINESSES.map(b => {
      if (g.s.businesses.includes(b.id)) return opt(b.name, `${b.blurb} · yours`, `+${fmt(b.perDay)}/day`, true, b.id);
      const lock = g.s.stats.rep < b.needRep ? `Needs Rep ${b.needRep}` : '';
      if (!atHub) return opt(b.name, lock || `${b.blurb} · buy it at the Westmont Enterprise Hub`, `${fmt(b.price)} · +${fmt(b.perDay)}/day`, true, b.id);
      return opt(b.name, lock || b.blurb, `${fmt(b.price)} · +${fmt(b.perDay)}/day`, !!lock || !g.canAfford(b.price), b.id);
    });
    const w = this.open(`<h2>${atHub ? 'Westmont Enterprise Hub' : 'Your businesses'}</h2><p class="sub">Businesses pay you every morning. You earn <b>${fmt(g.dailyIncome)}</b> a day right now.</p>${rows.join('')}<button class="ghost" id="xClose">Close</button>`);
    w.querySelector('#xClose').onclick = () => this.close();
    this.bind(w, '.opt', id => { g.buyBusiness(id); this.showBusinesses(atHub); });
  }

  showBank() {
    const g = this.game;
    const rows = g.s.ledger.slice(0, 25).map(l => `<tr><td>Day ${l.day} ${l.time}</td><td>${esc(l.note)}</td><td class="amt ${l.amount >= 0 ? 'pos' : 'negc'}">${l.amount >= 0 ? '+' : ''}${fmt(l.amount)}</td></tr>`).join('');
    const w = this.open(`<h2>Bank</h2><p class="sub">Balance <b>${fmt(g.s.money)}</b> · overdraft up to £500 · rent ${fmt(HOUSING[g.s.housing].rent)} every Monday · businesses +${fmt(g.dailyIncome)}/day</p><table class="ledger">${rows || '<tr><td>No transactions yet</td></tr>'}</table><button class="ghost" id="xClose">Close</button>`);
    w.querySelector('#xClose').onclick = () => this.close();
  }

  showMissions() {
    const g = this.game;
    const rows = MISSIONS.map((m, i) => {
      const state = i < g.s.mission.i ? '✓ Done' : i === g.s.mission.i ? 'Now' : 'Locked';
      return opt(m.title, i === g.s.mission.i && g.missionStep ? g.missionStep.text : m.intro, state, i !== g.s.mission.i, i);
    });
    const tt = LECTURES.map(l => `${['', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'][l.day]} ${l.start}:00 ${l.module}`).join(' · ');
    const w = this.open(`<h2>Missions</h2><p class="sub">Timetable (Weston Hall): ${tt}. Miss one and Grades drop.</p>${rows.join('')}<button class="ghost" id="xClose">Close</button>`);
    w.querySelector('#xClose').onclick = () => this.close();
    this.bind(w, '.opt', () => { this.close(); this.missionAction(); });
  }

  showMenu() {
    const muted = this.hooks.isMuted();
    const w = this.open(`
      <h2>Menu</h2><p class="sub">Freshers ${VERSION}. Your progress saves automatically in this browser.</p>
      ${opt('How to play', 'Tap the ground to walk, tap a building to go in. Drag to turn the camera, scroll or pinch to zoom. WASD works too.', '', true, 'help')}
      ${opt(muted ? 'Sound: off' : 'Sound: on', 'Tap to switch', muted ? '🔇' : '🔊', false, 'mute')}
      ${opt(this.hooks.musicOn() ? 'Music: on' : 'Music: off', 'Chill background music', this.hooks.musicOn() ? '🎵' : '🔕', false, 'music')}
      ${opt(`Graphics: ${this.hooks.gfx() === 'low' ? 'Performance' : 'Quality'}`, 'Performance mode runs smoother on phones (no shadows). Reloads the game', '⚙️', false, 'gfx')}
      ${opt('Replay the tutorial', 'Walk through the basics again', '🧭', false, 'tutorial')}
      ${opt(this.hooks.cloud?.email ? 'Account & cloud save' : 'Cloud save: sign in', this.hooks.cloud?.email ? `Signed in as ${this.hooks.cloud.email}` : 'Keep your progress on every device', '☁️', false, 'account')}
      ${import.meta.env.VITE_PORTAL ? '' : `${opt('Freshers Store', 'Supporter Pack, in-game cash and exclusive DEGESH fits', '🛍️', false, 'store')}
      ${opt('Uni League', 'Which London uni is winning? Your score counts for yours', '🏆', false, 'league')}
      ${opt('Share your student card', 'Post your card on TikTok, Instagram or LinkedIn', '🪪', false, 'sharecard')}
      ${opt('Advertise in Freshers', 'Put your brand on every billboard in the game', '📢', false, 'advertise')}`}
      ${opt('Safety & privacy', 'Chat rules, muting, reporting, your data', '🛡️', false, 'safety')}
      ${opt('Save now', 'Also saves every time you sleep', '', false, 'save')}
      ${opt('Main menu', 'New game, change look', '', false, 'title')}
      <button class="ghost" id="xClose">Back to uni</button>`);
    w.querySelector('#xClose').onclick = () => this.close();
    this.bind(w, '.opt', id => {
      if (id === 'mute') { this.hooks.toggleMute(); this.showMenu(); }
      if (id === 'music') { this.hooks.toggleMusic(); this.showMenu(); }
      if (id === 'gfx') { this.game.save(true); this.hooks.setGfx(this.hooks.gfx() === 'low' ? 'high' : 'low'); }
      if (id === 'tutorial') { this.close(); this.hooks.startTutorial(); }
      if (id === 'store') this.showStore();
      if (id === 'league') this.showLeague();
      if (id === 'sharecard') this.showShareCard();
      if (id === 'advertise') window.open('./ads.html', '_blank', 'noopener');
      if (id === 'safety') this.showSafety();
      if (id === 'account') this.showAccount(() => { if (this.game.state) this.game.save(true); location.reload(); });
      if (id === 'save') { this.game.save(); this.close(); }
      if (id === 'title') { this.game.save(true); location.reload(); }
    });
  }

  showDayReport(r) {
    const line = (k, v, upGood, money) => {
      const n = money ? r[v] : Math.round(r[v]);
      if (!n) return `<tr><td>${k}</td><td class="amt" style="color:var(--muted)">no change</td></tr>`;
      const good = (n > 0) === upGood;
      return `<tr><td>${k}</td><td class="amt ${good ? 'pos' : 'negc'}">${n > 0 ? '+' : ''}${money ? fmt(n) : n}</td></tr>`;
    };
    const w = this.open(`<h2>Day ${r.day} wrap-up</h2><p class="sub">${r.weekday}</p>
      <table class="ledger">${line('Money', 'money', true, true)}${line('Grades', 'grades', true)}${line('Rep', 'rep', true)}${line('Stress', 'stress', false)}${r.heat ? line('Heat', 'heat', false) : ''}</table>
      <p class="sub" style="margin-top:12px">${r.did.length ? 'You did: ' + esc(r.did.join(', ')) : "You did nothing much. Tomorrow's a new day."}</p>
      ${r.missions ? `<p style="color:var(--gold);font-weight:800">Missions completed: ${r.missions}</p>` : ''}
      <button class="primary" id="xClose">New day</button>`);
    w.querySelector('#xClose').onclick = () => { this.close(); if (this.pendingTerm) this.showTermReport(); };
  }

  showTermReport() {
    const r = this.pendingTerm;
    this.pendingTerm = null;
    if (!r) return;
    const rows = r.marks.map(m => `<tr><td>${esc(m.title)}</td><td class="amt ${m.mark >= 40 ? 'pos' : 'negc'}">${m.mark}%</td></tr>`).join('');
    const w = this.open(`<h2>Term ${r.term} results</h2><p class="sub">Average <b>${r.avg}%</b> · <b style="color:var(--gold)">${esc(r.cls)}</b> · attendance ${r.attendance}%</p>
      <table class="ledger">${rows || '<tr><td>No marks this term. Hand in your coursework!</td></tr>'}</table>
      <p class="sub" style="margin-top:12px">A new term starts today and your next student loan has landed.</p>
      <button class="primary" id="xClose">Start term ${r.term + 1}</button>`);
    w.querySelector('#xClose').onclick = () => { this.close(); if (this.pendingYear) this.showYearReport(); };
  }

  showYearReport() {
    const r = this.pendingYear;
    this.pendingYear = null;
    if (!r) return;
    const row = (k, v) => `<tr><td>${k}</td><td class="amt">${v}</td></tr>`;
    const w = this.open(`<div class="logo" style="font-family:'Archivo Black';font-size:44px;text-align:center;line-height:1">YEAR ${r.year}<br>COMPLETE</div>
      <p class="sub" style="text-align:center;margin-top:10px">You survived year ${r.year} of uni. Here's how it went.</p>
      <table class="ledger">
        ${row('Year average', `${r.avg}% · <span style="color:var(--gold)">${esc(r.cls)}</span>`)}
        ${row('Net worth', fmt(r.worth))}
        ${row('Rep', Math.round(r.rep))}
        ${row('Businesses owned', r.businesses)}
        ${row('Friends', r.friends)}
        ${row('Relationship', r.partner ? '❤️ ' + esc(r.partner) : 'Single')}
        ${row('DEGESH fits', r.outfits)}
        ${row('Missions done', r.missions)}
      </table>
      <p class="sub" style="margin-top:12px">Screenshot this and flex it. Year ${r.year + 1} starts now: same campus, bigger goals.</p>
      <button class="primary" id="xClose">${r.year === 3 ? 'Go to graduation' : `Start year ${r.year + 1}`}</button>`, { dismiss: false });
    w.querySelector('#xClose').onclick = () => { this.close(); if (this.pendingGrad) this.showGraduation(); };
  }

  accountLine() {
    const c = this.hooks.cloud;
    if (c?.username) return `☁️ Signed in as <b>@${esc(c.username)}</b> · <u>Account</u>`;
    if (c?.email) return `☁️ Cloud save on · ${esc(c.email)} <u>Account</u>`;
    return c?.available === false ? '📴 Offline mode · progress saves on this device' : '☁️ <u>Sign in or create an account</u>';
  }

  /** Sign in or create an account (required to play when online). */
  showAuthGate(onDone, mode = 'create') {
    const cloud = this.hooks.cloud;
    const needName = cloud.user && !cloud.username;
    const field = (label, id, type, ph, extra = '') => `<label class="k">${label}</label><input class="name" id="${id}" type="${type}" placeholder="${ph}" ${extra} />`;
    let body;
    if (needName) body = `<h2 style="margin-top:14px">Pick your username</h2><p class="sub">Signed in as ${esc(cloud.email || '')}. Your username is how other players see you, and you can sign in with it next time.</p>
        ${field('Username', 'gUser', 'text', 'e.g. ola_w5', 'maxlength="16" autocomplete="username"')}`;
    else if (mode === 'forgot') body = `<h2 style="margin-top:14px">Reset password</h2><p class="sub">Enter the email you signed up with and we'll send you a reset link.</p>
        ${field('Email', 'gEmail', 'email', 'you@email.com', 'autocomplete="email"')}`;
    else body = `<div class="row" style="margin:14px 0 6px"><button class="chip ${mode === 'create' ? 'on' : ''}" id="gModeC">Create account</button><button class="chip ${mode === 'signin' ? 'on' : ''}" id="gModeS">Sign in</button></div>
        <p class="sub">${mode === 'create' ? 'Sign up with your email, then pick a username. Next time you can sign in with your username or email.' : 'Welcome back. Sign in with your username or email.'}</p>
        ${mode === 'create'
          ? field('Email', 'gEmail', 'email', 'you@email.com', 'autocomplete="email"') + field('Username', 'gUser', 'text', 'e.g. ola_w5 (letters, numbers, _)', 'maxlength="16" autocomplete="username"')
          : field('Username or email', 'gUser', 'text', 'Your username or email', 'maxlength="80" autocomplete="username"')}
        ${field('Password', 'gPass', 'password', 'At least 6 characters', `autocomplete="${mode === 'create' ? 'new-password' : 'current-password'}"`)}`;
    const w = this.open(`<div class="logo">FRESHERS</div><div class="by">A DEGESH GAME · ${VERSION}</div>${body}
      <p class="sub" id="gMsg" style="margin-top:10px;min-height:18px"></p>
      <button class="primary" id="gGo">${needName ? 'Save username' : mode === 'forgot' ? 'Send reset link' : mode === 'create' ? 'Create account' : 'Sign in'}</button>
      ${!needName && mode === 'create' ? '<p class="sub small" style="margin-top:8px;text-align:center">Next: apply to uni and pick your course 🎓</p>' : ''}
      ${needName ? '<button class="ghost" id="gOut">Use a different account</button>' : mode === 'signin' ? '<button class="ghost" id="gForgot">Forgot password?</button>' : mode === 'forgot' ? '<button class="ghost" id="gBack">Back to sign in</button>' : ''}`, { dismiss: false, cls: 'authsheet' });
    w.id = 'title';
    this.landing(w);
    const msg = (t, bad) => { const m = w.querySelector('#gMsg'); m.textContent = t; m.style.color = bad ? '#ff6b81' : 'var(--muted)'; };
    const val = id => w.querySelector('#' + id)?.value.trim() || '';
    w.querySelector('#gModeC')?.addEventListener('click', () => this.showAuthGate(onDone, 'create'));
    w.querySelector('#gModeS')?.addEventListener('click', () => this.showAuthGate(onDone, 'signin'));
    w.querySelector('#gForgot')?.addEventListener('click', () => this.showAuthGate(onDone, 'forgot'));
    w.querySelector('#gBack')?.addEventListener('click', () => this.showAuthGate(onDone, 'signin'));
    w.querySelector('#gOut')?.addEventListener('click', async () => { await cloud.signOut(); this.showAuthGate(onDone, 'signin'); });
    const user = w.querySelector('#gUser');
    if (user && (mode === 'create' || needName)) user.addEventListener('input', () => { user.value = user.value.toLowerCase().replace(/[^a-z0-9_]/g, ''); });
    const after = async () => {
      if (!cloud.username) return this.showAuthGate(onDone);
      msg('Loading your save...');
      const sv = await cloud.pull();
      const local = this.hooks.localSummary();
      if (sv?.state && !(local && local.day > (sv.state.day || 0))) { await this.hooks.applyCloud(sv); }
      else if (local) await cloud.push();
      msg(`Welcome, @${cloud.username} ✓`);
      setTimeout(() => onDone?.(), 600);
    };
    const go = w.querySelector('#gGo');
    w.querySelectorAll('input').forEach(i => i.addEventListener('keydown', e => { if (e.key === 'Enter') go.click(); }));
    go.onclick = async () => {
      go.disabled = true;
      let r;
      if (needName) { msg('Saving...'); r = await cloud.claimUsername(val('gUser')); }
      else if (mode === 'forgot') { msg('Sending...'); r = await cloud.resetPassword(val('gEmail')); if (!r.error) { go.disabled = false; return msg('Check your inbox for the reset link ✓'); } }
      else if (mode === 'create') { msg('Creating your account...'); r = await cloud.signUpEmail(val('gEmail'), val('gUser'), w.querySelector('#gPass').value); }
      else { const p = w.querySelector('#gPass').value; if (!val('gUser') || !p) { go.disabled = false; return msg('Enter your username (or email) and password.', true); } msg('Signing in...'); r = await cloud.signInAny(val('gUser'), p); }
      go.disabled = false;
      if (r.error) {
        // Only when the online service can't be reached at all, let them carry on offline.
        if (/fetch|network|load failed|timed? ?out/i.test(r.error)) {
          msg("Can't reach the Freshers servers right now. Check your internet, or play offline for now.", true);
          if (!w.querySelector('#gOff')) { const b = document.createElement('button'); b.className = 'ghost'; b.id = 'gOff'; b.textContent = 'Play offline for now'; b.onclick = () => { this.close(); this.hooks.offline?.(); }; w.querySelector('.sheet').appendChild(b); }
          return;
        }
        return msg(r.error, true);
      }
      after();
    };
  }

  /** The Freshers Store: real-money extras, paid on Stripe. Items arrive in the game once Stripe confirms. */
  async showStore() {
    const cloud = this.hooks.cloud;
    const w = this.open(`<h2>🛍️ Freshers Store</h2><p class="sub">Loading...</p>`);
    const items = await cloud.storeProducts('item');
    if (!w.isConnected) return;
    const owned = this.game.s?.flags?.supporter;
    const pence = p => `£${(p / 100).toFixed(2)}`;
    w.querySelector('.sheet').innerHTML = `<h2>🛍️ Freshers Store</h2>
      <p class="sub">Support the game and get extras. You pay securely on Stripe; your items land in the game a few seconds after you pay.</p>
      ${items.length ? items.map(p => `<div class="opt" data-buy="${esc(p.id)}"><div><b>${esc(p.name)}${p.id === 'supporter' && owned ? ' ✓' : ''}</b><small>${esc(p.blurb || '')}</small></div><span class="price">${p.payment_link ? pence(p.price_pence) : 'Soon'}</span></div>`).join('')
        : '<p class="sub">The store is not open yet. Check back soon.</p>'}
      <p class="sub small" style="margin-top:10px">${cloud.user ? `Paying as @${esc(cloud.username || cloud.email || '')}. Items go to this account.` : 'Sign in first so your items reach your account.'} Payments are one-off, there are no subscriptions or random loot boxes.</p>
      <p class="sub" id="sMsg" style="min-height:18px"></p>
      <button class="ghost" id="sCheck">I've paid: check for my items</button>
      <button class="ghost" id="xClose">Close</button>`;
    w.querySelector('#xClose').onclick = () => this.close();
    w.querySelector('#sCheck').onclick = async () => { w.querySelector('#sMsg').textContent = 'Checking...'; const n = await this.hooks.claimStore(); w.querySelector('#sMsg').textContent = n ? `🎉 ${n} item${n > 1 ? 's' : ''} added to your game!` : 'Nothing new yet. It can take up to a minute after paying.'; };
    w.querySelectorAll('[data-buy]').forEach(o => { const p = items.find(x => x.id === o.dataset.buy); o.insertAdjacentHTML('afterbegin', `<span class="t3" data-thumb3d="${esc(p.id)}"></span>`); });
    this.hooks.studio?.fill(w, id => { const p = items.find(x => x.id === id), g = p?.grant_data || {}; if (!p) return null; return g.outfit ? { look: this.hooks.lookWith({ outfit: g.outfit }), frame: 'body' } : { cash: g.cash || 25000 }; });
    w.querySelectorAll('[data-buy]').forEach(b => b.onclick = () => {
      const p = items.find(x => x.id === b.dataset.buy);
      if (!cloud.user) return (w.querySelector('#sMsg').textContent = 'Sign in to buy (Menu > Account).');
      const url = cloud.constructor.payUrl(p, cloud.user.id, cloud.email);
      if (!url) return (w.querySelector('#sMsg').textContent = 'This one is coming soon.');
      this.game.save(true);
      this.hooks.storeOpened?.();
      window.open(url, '_blank', 'noopener');
      w.querySelector('#sMsg').textContent = 'Checkout opened in a new tab. Come back here when you have paid.';
    });
  }

  /** Came back from a password-reset email: choose a new password. */
  showNewPassword(onDone) {
    const cloud = this.hooks.cloud;
    const w = this.open(`<div class="logo">FRESHERS</div><h2 style="margin-top:14px">New password</h2><p class="sub">Choose a new password for ${esc(cloud.email || 'your account')}.</p>
      <label class="k">New password</label><input class="name" id="nPass" type="password" autocomplete="new-password" placeholder="At least 6 characters" />
      <p class="sub" id="nMsg" style="margin-top:10px;min-height:18px"></p><button class="primary" id="nGo">Save password</button>`, { dismiss: false, cls: 'authsheet' });
    w.id = 'title';
    w.querySelector('#nGo').onclick = async () => {
      const r = await cloud.setPassword(w.querySelector('#nPass').value);
      const m = w.querySelector('#nMsg');
      if (r.error) { m.textContent = r.error; m.style.color = '#ff6b81'; return; }
      m.textContent = 'Password saved ✓'; history.replaceState(null, '', location.pathname);
      setTimeout(() => onDone?.(), 700);
    };
  }

  showAccount(onDone) {
    const cloud = this.hooks.cloud;
    if (!cloud) return;
    if (cloud.email) {
      const w = this.open(`<h2>Your account</h2><p class="sub">Signed in as <b>${cloud.username ? '@' + esc(cloud.username) : esc(cloud.email)}</b>. Your save uploads automatically every time the game saves.</p>
        ${opt('Upload this device\'s save now', 'Overwrites the cloud copy', '⬆️', false, 'push')}
        ${opt('Load my cloud save here', 'Replaces the save on this device', '⬇️', false, 'pull')}
        ${opt('Sign out', 'Your save stays on this device too', '🚪', false, 'out')}
        <p class="sub" id="aMsg" style="margin-top:10px"></p><button class="ghost" id="xClose">Close</button>`);
      const msg = t => { w.querySelector('#aMsg').textContent = t; };
      w.querySelector('#xClose').onclick = () => this.close();
      this.bind(w, '.opt', async id => {
        if (id === 'push') { msg('Uploading...'); this.game.state && this.game.save(true); msg((await cloud.push()) ? 'Uploaded ✓' : 'Upload failed. Check your connection.'); }
        if (id === 'pull') { msg('Downloading...'); const sv = await cloud.pull(); if (!sv) return msg('No cloud save yet.'); if (await this.hooks.applyCloud(sv)) onDone?.(); }
        if (id === 'out') { await cloud.signOut(); this.close(); onDone?.(); }
      });
      return;
    }
    const w = this.open(`<h2>Cloud save</h2><p class="sub">Create a free account to keep your progress on any phone or laptop, and get on the real leaderboard.</p>
      <label class="k">Email</label><input class="name" id="aEmail" type="email" autocomplete="email" placeholder="you@email.com" />
      <label class="k">Password</label><input class="name" id="aPass" type="password" autocomplete="current-password" placeholder="At least 6 characters" />
      <p class="sub" id="aMsg" style="margin-top:10px;min-height:18px"></p>
      <button class="primary" id="aIn">Sign in</button>
      <button class="ghost" id="aUp">Create account</button>
      <button class="ghost" id="xClose">Not now</button>`, { dismiss: false });
    const msg = (t, bad) => { const m = w.querySelector('#aMsg'); m.textContent = t; m.style.color = bad ? 'var(--red)' : 'var(--muted)'; };
    const vals = () => [w.querySelector('#aEmail').value.trim(), w.querySelector('#aPass').value];
    const after = async () => {
      const sv = await cloud.pull();
      if (sv?.state) {
        const local = this.hooks.localSummary();
        if (local && local.day > (sv.state.day || 0)) {
          // This device is further ahead: keep it and upload.
          await cloud.push(); msg('Signed in. This device\'s save was further ahead, so it was uploaded ✓');
          return setTimeout(() => onDone?.(), 900);
        }
        if (await this.hooks.applyCloud(sv)) { msg(`Signed in. Loaded your cloud save (day ${sv.state.day}) ✓`); return setTimeout(() => onDone?.(), 900); }
      }
      await cloud.push();
      msg('Signed in ✓ Your save will follow you everywhere now.');
      setTimeout(() => onDone?.(), 900);
    };
    w.querySelector('#aIn').onclick = async () => { const [e, p] = vals(); if (!e || !p) return msg('Enter your email and password.', true); msg('Signing in...'); const r = await cloud.signIn(e, p); if (r.error) return msg(r.error, true); after(); };
    w.querySelector('#aUp').onclick = async () => { const [e, p] = vals(); if (!e || p.length < 6) return msg('Enter an email and a password of 6+ characters.', true); msg('Creating your account...'); const r = await cloud.signUp(e, p); if (r.error) return msg(r.error, true); if (r.needsConfirm) return msg('Check your email to confirm, then sign in.'); after(); };
    w.querySelector('#xClose').onclick = () => { this.close(); if (!this.game.state) onDone?.(); };
  }

  /** A restaurant menu: pick something to order. */
  showFoodMenu(m, onPick) {
    const g = this.game;
    const w = this.open(`<div class="menuhead" style="background:${m.wall || '#2b2f3a'}"><b>${esc(m.title)}</b><small>Order at the counter · we bring it to your table</small></div>
      <div class="foodlist">${m.items.map((it, i) => `<button class="opt food" data-i="${i}" ${g.canAfford(it.price) ? '' : 'disabled'}>
        <span class="ico">${it.icon}</span><span class="txt"><b>${esc(it.name)}</b><small>Food +${it.hunger} · Energy +${it.energy}${it.stress < 0 ? ` · Stress ${it.stress}` : ''}${it.rep ? ` · Rep +${it.rep}` : ''}</small></span><span class="price">${fmt(it.price)}</span></button>`).join('')}</div>
      <button class="ghost" id="xClose">Not now</button>`);
    w.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { this.close(); onPick(m.items[+b.dataset.i]); });
    w.querySelector('#xClose').onclick = () => this.close();
  }

  /** How do you want to get there? */
  showTravel(name, opts, onPick) {
    const w = this.open(`<div class="menuhead" style="background:#1f2a44"><b>🧭 Going to ${esc(name)}</b><small>How do you want to get there?</small></div>
      <div class="foodlist">${opts.map(o => `<button class="opt food" data-id="${esc(o.id)}" ${o.off ? 'disabled' : ''}>
        <span class="ico">${o.icon}</span><span class="txt"><b>${esc(o.name)}</b><small>${esc(o.sub)}</small></span><span class="price">${esc(o.price)}</span></button>`).join('')}</div>
      <button class="ghost" id="xClose">Not now</button>`);
    w.querySelectorAll('[data-id]').forEach(b => b.onclick = () => { this.close(); onPick(b.dataset.id); });
    w.querySelector('#xClose').onclick = () => this.close();
  }

  /** A shareable picture of your in-game student card (for TikTok, Instagram, LinkedIn). */
  async shareCardImage() {
    const info = this.hooks.cardInfo(), W = 1080, H = 1350;
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const g = c.getContext('2d');
    const bg = g.createLinearGradient(0, 0, W, H); bg.addColorStop(0, '#0d1024'); bg.addColorStop(1, '#231942');
    g.fillStyle = bg; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(255,255,255,${Math.random() * 0.06})`; g.fillRect(Math.random() * W, Math.random() * H * 0.5, 2 + Math.random() * 60, 2 + Math.random() * 60); }
    g.textAlign = 'center'; g.fillStyle = '#ffffff';
    g.font = '900 120px "Archivo Black", Arial Black, Arial, sans-serif'; g.fillText('FRESHERS', W / 2, 190);
    g.font = '700 44px Inter, Arial, sans-serif'; g.fillStyle = '#ffcf3d'; g.fillText(`I'm a fresher at ${info.uniName || 'uni'} 🎓`, W / 2, 270, W - 120);
    // the card
    const cx = 110, cy = 360, cw = W - 220, ch = 520, r = 36;
    g.save(); g.shadowColor = 'rgba(0,0,0,.55)'; g.shadowBlur = 60; g.shadowOffsetY = 24;
    const cg = g.createLinearGradient(cx, cy, cx + cw, cy + ch); cg.addColorStop(0, info.uniColour || '#1f4fd1'); cg.addColorStop(1, info.uniColour2 || '#0b1a6b');
    g.fillStyle = cg; g.beginPath(); g.roundRect(cx, cy, cw, ch, r); g.fill(); g.restore();
    g.textAlign = 'left'; g.fillStyle = '#fff'; g.font = '800 40px Inter, Arial, sans-serif'; g.fillText(`FRESHERS · ${info.uniShort || 'UNI'}`, cx + 50, cy + 80);
    g.fillStyle = '#ffcf3d'; g.beginPath(); g.roundRect(cx + cw - 300, cy + 40, 250, 56, 14); g.fill();
    g.fillStyle = '#1a1300'; g.font = '800 30px Inter, Arial, sans-serif'; g.textAlign = 'center'; g.fillText('GAME CARD', cx + cw - 175, cy + 79);
    // photo: a 3D render of your character
    const px = cx + 50, py = cy + 140, ps = 270;
    g.fillStyle = '#e9ecf5'; g.beginPath(); g.roundRect(px, py, ps * 0.85, ps, 22); g.fill();
    try {
      const url = this.hooks.studio?.thumb({ look: this.hooks.lookWith?.({}) || info.look, frame: 'head' }, 300, 350);
      if (url) { const im = new Image(); im.src = url; await im.decode(); g.save(); g.beginPath(); g.roundRect(px, py, ps * 0.85, ps, 22); g.clip(); g.drawImage(im, px, py, ps * 0.85, ps); g.restore(); }
    } catch { g.fillStyle = info.look?.skin || '#8d5a3b'; g.beginPath(); g.arc(px + ps * 0.42, py + ps * 0.5, 80, 0, 7); g.fill(); }
    g.textAlign = 'left'; g.fillStyle = '#fff';
    g.font = '800 64px Inter, Arial, sans-serif'; g.fillText(info.name || 'Student', px + ps * 0.85 + 40, py + 80, cw - ps - 120);
    g.font = '500 34px Inter, Arial, sans-serif'; g.globalAlpha = 0.9;
    [info.courseName, `Student no. ${info.studentNo || '26000000'}`, 'Valid until 07/2029'].forEach((t, i) => g.fillText(t || '', px + ps * 0.85 + 40, py + 150 + i * 52, cw - ps - 120));
    g.globalAlpha = 0.6; g.font = '700 40px Inter, Arial, sans-serif'; g.fillText('))))', cx + cw - 140, cy + ch - 50); g.globalAlpha = 1;
    // call to action
    g.textAlign = 'center'; g.fillStyle = '#ffffff'; g.font = '800 56px Inter, Arial, sans-serif'; g.fillText('Uni life in London.', W / 2, 1010);
    g.fillStyle = '#ffcf3d'; g.fillText('Free in your browser.', W / 2, 1080);
    g.fillStyle = '#ffffff'; g.font = '700 40px Inter, Arial, sans-serif'; g.fillText('▶ freshers-three.vercel.app', W / 2, 1170);
    g.globalAlpha = 0.55; g.font = '500 24px Inter, Arial, sans-serif';
    g.fillText('In-game card · not a real ID · Freshers is a game, not affiliated with any university', W / 2, 1290, W - 80); g.globalAlpha = 1;
    return new Promise(res => c.toBlob(b => res({ blob: b, url: c.toDataURL('image/png') }), 'image/png'));
  }
  async showShareCard() {
    const w = this.open(`<div class="menuhead" style="background:#231942"><b>🪪 Share your student card</b><small>Post it on TikTok, Instagram or LinkedIn and get your mates playing.</small></div><div id="scBox" style="text-align:center"><p class="sub">Making your card…</p></div>
      <button class="primary" id="scShare" disabled>📤 Share</button><button class="ghost" id="scSave" disabled>⬇️ Save picture</button><button class="ghost" id="xClose">Close</button>`);
    w.querySelector('#xClose').onclick = () => this.close();
    const img = await this.shareCardImage(); if (!w.isConnected) return;
    w.querySelector('#scBox').innerHTML = `<img src="${img.url}" alt="Your Freshers student card" style="width:min(100%,300px);border-radius:14px;box-shadow:0 10px 30px rgba(0,0,0,.4)">`;
    const file = new File([img.blob], 'freshers-student-card.png', { type: 'image/png' });
    const text = "I just started uni in Freshers, a free London uni-life game in your browser. Come play 👉 https://freshers-three.vercel.app";
    const share = w.querySelector('#scShare'), save = w.querySelector('#scSave');
    share.disabled = save.disabled = false;
    const download = () => { const a = document.createElement('a'); a.href = img.url; a.download = 'freshers-student-card.png'; document.body.appendChild(a); a.click(); a.remove(); };
    share.onclick = async () => {
      try {
        if (navigator.canShare?.({ files: [file] })) await navigator.share({ files: [file], text, title: 'Freshers' });
        else if (navigator.share) await navigator.share({ text, title: 'Freshers', url: 'https://freshers-three.vercel.app' });
        else { download(); await navigator.clipboard?.writeText(text); this.toast('Picture saved and caption copied. Paste it in your post!', 'good'); }
        this.hooks.onShare?.();
      } catch { /* cancelled */ }
    };
    save.onclick = () => { download(); this.hooks.onShare?.(); };
  }

  /** Daily login reward + this week's event. */
  showDaily(r, week, pay) {
    const boxes = pay.map((p, i) => `<div class="dbox ${i < r.streak ? 'on' : ''} ${i === r.streak - 1 ? 'now' : ''}"><small>Day ${i + 1}</small><b>${fmt(p)}</b>${i === 6 ? '<i>+5 Rep</i>' : ''}</div>`).join('');
    const w = this.open(`<div class="menuhead" style="background:linear-gradient(135deg,#ff8a00,#e5484d)"><b>🔥 ${r.streak}-day streak</b><small>Come back every day for a bigger reward. Miss a day and it resets.</small></div>
      <div class="dgrid">${boxes}</div>
      <div class="opt" style="margin-top:10px"><span style="font-size:26px">${week.icon}</span><div style="flex:1"><b>This week: ${esc(week.name)}</b><small style="display:block">${esc(week.blurb)}</small></div></div>
      <button class="primary" id="dClaim">Collect ${fmt(r.pay)}${r.rep ? ' + 5 Rep' : ''}</button>
      ${import.meta.env.VITE_PORTAL ? '' : '<button class="ghost" id="dLeague">🏆 Uni League</button>'}`, { dismiss: false });
    w.querySelector('#dClaim').onclick = () => { this.close(); this.hooks.claimDaily?.(r); };
    w.querySelector('#dLeague')?.addEventListener('click', () => { this.hooks.claimDaily?.(r); this.showLeague(); });
  }

  /** Uni League: which London uni's players are doing best. */
  async showLeague() {
    const w = this.open(`<div class="menuhead" style="background:#231942"><b>🏆 Uni League</b><small>Every player scores for the uni they picked. Rep, Grades, missions and days all count.</small></div><div id="lgBody" class="foodlist"><p class="sub">Loading the table…</p></div><button class="ghost" id="xClose">Close</button>`);
    w.querySelector('#xClose').onclick = () => this.close();
    const mine = this.hooks.myUni?.() || {}, data = await this.hooks.league?.();
    const body = w.querySelector('#lgBody'); if (!body) return;
    if (!data) { body.innerHTML = '<p class="sub">Sign in (online) to see the Uni League.</p>'; return; }
    const uniName = id => this.hooks.uniName?.(id) || id;
    const rows = data.table.length ? data.table.map((r, i) => `<div class="opt ${r.uni === mine.id ? 'win' : ''}"><b style="width:26px">${['🥇', '🥈', '🥉'][i] || i + 1}</b><div style="flex:1"><b>${esc(uniName(r.uni))}${r.uni === mine.id ? ' (you)' : ''}</b><small style="display:block">${r.players} player${r.players === 1 ? '' : 's'} · avg ${r.avg_points}</small></div><span class="price">${r.points}</span></div>`).join('') : '<p class="sub">No scores yet. You could be first.</p>';
    const top = data.top.map((p, i) => `<div class="ph-line"><span>${i + 1}. ${esc(p.username || 'player')} · ${esc(uniName(p.uni))}</span><b>${p.score}</b></div>`).join('');
    body.innerHTML = `${rows}${top ? `<div class="lec-k" style="margin:10px 0 4px">Top players</div>${top}` : ''}<p class="sub" style="margin-top:8px">You: ${mine.score ?? 0} points for ${esc(uniName(mine.id))}.</p>`;
  }

  /** Pick where to go on the Central line, before tapping in. */
  showTubeDest(stops, needOyster, onPick) {
    const g = this.game, fare = 280 + (needOyster ? 500 : 0);
    const w = this.open(`<div class="menuhead" style="background:#dc241f"><b>⊖ Central line</b><small>${needOyster ? 'First trip: an Oyster card is £5, then £2.80 a ride' : 'Pay as you go · £2.80 a ride'}</small></div>
      <div class="foodlist">${stops.map(st => `<button class="opt food" data-id="${st.id}" ${g.canAfford(fare) ? '' : 'disabled'}>
        <span class="ico">🚇</span><span class="txt"><b>${esc(st.name)}</b><small>${esc(st.area)}</small></span><span class="price">${fmt(fare)}</span></button>`).join('')}</div>
      <button class="ghost" id="xClose">Not now</button>`);
    w.querySelectorAll('[data-id]').forEach(b => b.onclick = () => { this.close(); onPick(b.dataset.id); });
    w.querySelector('#xClose').onclick = () => this.close();
  }

  /** Tap your student card on the reader. cb(true) when the gate opens. */
  showCard(opts, cb) {
    const info = this.hooks.cardInfo();
    let h = 0;
    for (const c of info.name) h = (h * 31 + c.charCodeAt(0)) % 100000;
    const num = `FU${String(26000000 + h * 7).slice(0, 8)}`;
    const card = opts.oyster
      ? `<div class="idcard oyster" id="idcard"><div class="top"><b>OYSTER</b><span>⊖</span></div><div class="mid"><div class="who"><b>Transport for London</b><small>Pay as you go</small></div></div><div class="nfc">))))</div></div>`
      : opts.contactless
      ? `<div class="idcard" id="idcard" style="background:linear-gradient(135deg,#1d1d1f,#3a3a46)"><div class="top"><b>DEBIT</b><span>CONTACTLESS</span></div><div class="mid"><div class="who"><b>${esc(info.name)}</b><small>•••• ${String(1000 + (info.name.length * 977) % 9000)}</small></div></div><div class="nfc">))))</div></div>`
      : null;
    const w = this.open(card ? `${card}
      <div class="lec-k" style="margin-bottom:8px">${esc(opts.title || 'Card reader')}</div>
      <div class="reader" id="reader"><span class="light"></span><span id="readerText">Touch in at the yellow reader</span></div>
      <button class="primary" id="tapCard">${opts.contactless ? '💳 Tap to pay' : '🟦 Touch in'}</button>
      <button class="ghost" id="xClose">Not now</button>` : `
      <div class="idcard" id="idcard" ${info.uniColour ? `style="background:linear-gradient(135deg, ${info.uniColour}, ${info.uniColour2})"` : ''}>
        <div class="top"><b>FRESHERS · ${esc(info.uniShort || 'UNI')}</b><span>GAME CARD</span></div>
        <div class="mid"><div class="photo" style="background:${info.look.skin}"><i style="background:${info.look.hair}"></i></div>
          <div class="who"><b>${esc(info.name)}</b>${info.courseName ? `<small>${esc(info.courseName)}</small>` : ''}<small>Student no. ${info.studentNo || num}</small><small>Valid until 07/2029</small></div></div>
        <div class="nfc">))))</div>
      </div>
      <div class="lec-k" style="margin-bottom:8px">${esc(opts.title || 'Card reader')}</div>
      <div class="reader" id="reader"><span class="light"></span><span id="readerText">Tap your card on the reader</span></div>
      <button class="primary" id="tapCard">💳 Tap card</button>
      <button class="ghost" id="xClose">Not now</button>`, { cls: 'cardsheet' });
    const finish = ok => { this.close(); cb(ok); };
    const tap = () => {
      w.querySelector('#tapCard').disabled = true;
      w.querySelector('#idcard').classList.add('tapping');
      setTimeout(() => {
        const r = w.querySelector('#reader');
        if (info.lost) {
          r.classList.add('bad');
          w.querySelector('#readerText').textContent = 'CARD BLOCKED: reported lost. Replace it at Student Services (£10).';
          this.hooks.beep?.(false);
          const b = w.querySelector('#tapCard'); b.disabled = false; b.textContent = 'OK'; b.onclick = () => finish(false);
          return;
        }
        const res = opts.onTap ? opts.onTap() : { ok: true, text: 'ACCESS GRANTED ✓' };
        r.classList.add(res.ok ? 'ok' : 'bad');
        w.querySelector('#readerText').textContent = res.text;
        this.hooks.beep?.(res.ok);
        if (res.ok) setTimeout(() => finish(true), 1100);
        else { const b = w.querySelector('#tapCard'); b.disabled = false; b.textContent = 'OK'; b.onclick = () => finish(false); }
      }, 550);
    };
    w.querySelector('#tapCard').onclick = tap;
    w.querySelector('#idcard').onclick = tap;
    w.querySelector('#xClose').onclick = () => finish(false);
  }

  /** Sit through a lecture: slides, then one question. cb(correct). */
  showLecture(o, cb) {
    let i = 0, timer = null;
    const answers = o.a.map((t, k) => ({ t, right: k === 0 })).sort(() => Math.random() - 0.5);
    const slide = () => {
      clearTimeout(timer);
      if (i >= o.slides.length) return question();
      o.onSlide(o.slides[i]);
      const w = this.open(`<div class="lec-k">${esc(o.module)} · slide ${i + 1}/${o.slides.length}</div>
        <div class="lec-t">${esc(o.slides[i])}</div>
        <div class="lec-dots">${o.slides.map((_, k) => `<i class="${k <= i ? 'on' : ''}"></i>`).join('')}</div>
        <button class="primary" id="lNext">${i < o.slides.length - 1 ? 'Next slide ›' : 'Question time ›'}</button>`, { dismiss: false, cls: 'lecsheet' });
      w.classList.add('lecwrap');
      w.querySelector('#lNext').onclick = () => { i++; slide(); };
      timer = setTimeout(() => { i++; slide(); }, 4500);
    };
    const question = () => {
      o.onSlide('Quick question!');
      const w = this.open(`<div class="lec-k">${esc(o.module)} · quick question</div>
        <div class="lec-t">${esc(o.q)}</div>
        ${answers.map((a, k) => `<button class="opt" data-id="${k}"><span style="flex:1"><div class="l">${esc(a.t)}</div></span></button>`).join('')}`, { dismiss: false, cls: 'lecsheet' });
      w.classList.add('lecwrap');
      this.bind(w, '.opt', id => {
        const right = answers[Number(id)].right;
        const w2 = this.open(`<div class="lec-k">${esc(o.module)}</div>
          <div class="lec-t">${right ? '✅ Correct!' : '❌ Not quite'}</div>
          <p class="sub" style="text-align:center">${right ? 'Bonus Grades +2.' : `The answer was: ${esc(o.a[0])}`} The lecture wraps up.</p>
          <button class="primary" id="lDone">Finish lecture (2h)</button>`, { dismiss: false, cls: 'lecsheet' });
        w2.classList.add('lecwrap');
        w2.querySelector('#lDone').onclick = () => { this.close(); cb(right); };
      });
    };
    slide();
  }

  showBarber() {
    const g = this.game;
    const look = { ...this.hooks.getLook() };
    const render = () => {
      const w = this.open(`<h2>Barber</h2><p class="sub">Fresh cut, ${fmt(BARBER_PRICE)}. Takes 1.5 hours with the bus.</p>
        <label class="k">Hair style</label>
        <div class="row">${HAIR_STYLES.map((s, i) => `<button class="chip ${look.hairStyle === i ? 'on' : ''}" data-id="${i}" data-k="style">${s}</button>`).join('')}</div>
        <label class="k">Hair colour</label>
        <div class="row">${HAIR_COLOURS.map((c, i) => `<button class="swatch ${look.hair === c ? 'on' : ''}" data-id="${i}" data-k="hair" style="background:${c}"></button>`).join('')}</div>
        <button class="primary" id="bGo" ${g.canAfford(BARBER_PRICE) ? '' : 'disabled'}>Get the cut · ${fmt(BARBER_PRICE)}</button>
        <button class="ghost" id="xClose">Not today</button>`);
      w.style.placeItems = 'center start';
      w.style.background = 'rgba(5,9,26,0.25)';
      this.bind(w, '[data-k]', (id, el) => {
        if (el.dataset.k === 'style') look.hairStyle = Number(id);
        if (el.dataset.k === 'hair') look.hair = HAIR_COLOURS[Number(id)];
        this.hooks.previewLook(look);
        render();
      });
      w.querySelector('#bGo').onclick = () => { if (g.barber(look)) this.close(); };
      w.querySelector('#xClose').onclick = () => { this.hooks.previewLook(this.hooks.getLook()); this.openPlace(TOWN); };
    };
    this.hooks.previewLook(look);
    render();
  }

  showGameOver() {
    const g = this.game, left = 3 - (g.s?.appeals || 0);
    const w = this.open(`<div style="text-align:center;font-size:56px">📉</div><h2>Kicked out</h2><p class="sub">Your Grades hit zero, so the uni has withdrawn you. You can appeal and come back on probation (Grades reset to 30, you keep your money, stuff and friends), or start a fresh life.</p>
      ${left > 0 ? `<button class="primary" id="xAppeal">Appeal and resit (${left} left)</button>` : ''}<button class="ghost" id="xNew">Start a new game</button>`, { dismiss: false });
    w.querySelector('#xAppeal')?.addEventListener('click', () => { g.secondChance(); this.close(); });
    w.querySelector('#xNew').onclick = () => { if (!w.dataset.sure) { w.dataset.sure = 1; w.querySelector('#xNew').textContent = 'Sure? This wipes your save. Tap again'; return; } g.wipe(); location.reload(); };
  }

  // ---------- online chat ----------
  showChat(onSend) {
    $('chat').classList.remove('hidden');
    $('chatForm').onsubmit = e => {
      e.preventDefault();
      const t = $('chatInput').value.trim();
      if (t) onSend(t);
      $('chatInput').value = '';
      $('chatInput').blur();
    };
  }
  addChat(name, text, me = false) {
    this.campusLog.push({ name, text, me });
    if (this.campusLog.length > 60) this.campusLog.shift();
    this.hooks.onCampus?.();
    const log = $('chatLog');
    const row = document.createElement('div');
    row.innerHTML = `<b>${esc(name)}:</b> ${esc(text)}`;
    if (!me) { row.className = 'chatrow'; row.title = 'Tap to mute or report'; row.onclick = () => this.showPlayerSafety(name, text); }
    log.appendChild(row);
    while (log.children.length > 40) log.firstChild.remove();
    log.scrollTop = log.scrollHeight;
  }
  showSafety() {
    const w = this.open(`<h2>🛡️ Safety & privacy</h2>
      <p class="sub"><b>Chat rules:</b> be kind, no bullying, hate, sexual messages or spam. Links, phone numbers and social handles are removed automatically, and swearing is hidden.</p>
      <p class="sub"><b>Stay safe:</b> never share your real address, school, phone number or socials. Tap any message in the chat to mute or report that player. If someone makes you uncomfortable, tell an adult you trust.</p>
      <p class="sub"><b>Your data:</b> your game saves on this device (and to your account if you sign in). Play stats are anonymous, and you can turn them off.</p>
      <button class="ghost" id="sStats">${analyticsChoice() === '0' ? '📊 Turn play stats on' : '📊 Turn play stats off'}</button>
      <a class="legal reallink" href="./privacy.html" target="_blank" rel="noopener">Privacy Policy</a> <a class="legal reallink" href="./terms.html" target="_blank" rel="noopener">Terms</a>
      <button class="ghost" id="xClose">Close</button>`);
    w.querySelector('#xClose').onclick = () => this.close();
    w.querySelector('#sStats').onclick = () => { setAnalytics(analyticsChoice() === '0'); this.showSafety(); };
  }

  /** Mute or report someone from the chat. */
  showPlayerSafety(name, text) {
    const muted = isMutedPlayer(name);
    const w = this.open(`<h2>${esc(name)}</h2><p class="sub">"${esc(text)}"</p>
      <button class="ghost" id="sMute">${muted ? '🔈 Unmute' : '🔇 Mute'} ${esc(name)}</button>
      <div class="lec-k" style="margin:10px 0 6px">Report this message</div>
      <div class="foodlist">${[['bullying', '😠 Bullying or harassment'], ['hate', '🚫 Hate or racism'], ['sexual', '🔞 Sexual or creepy'], ['personal_info', '📵 Asking for or sharing personal info'], ['spam', '📢 Spam'], ['other', '❓ Something else']].map(([id, t]) => `<button class="opt food" data-r="${id}"><span class="txt"><b>${t}</b></span></button>`).join('')}</div>
      <p class="sub" style="margin-top:8px">Reports go to the Freshers team. Never share your address, school, phone number or socials in chat. If someone makes you feel unsafe, tell an adult you trust.</p>
      <button class="ghost" id="xClose">Close</button>`);
    w.querySelector('#xClose').onclick = () => this.close();
    w.querySelector('#sMute').onclick = () => { mutePlayer(name, !muted); this.close(); this.toast(muted ? `${name} unmuted.` : `${name} is muted. You won't see their messages.`); };
    w.querySelectorAll('[data-r]').forEach(b => b.onclick = async () => {
      const ok = await this.hooks.report?.(name, text, b.dataset.r);
      mutePlayer(name, true);
      this.close();
      this.toast(ok ? `Thanks. We got your report and muted ${name}.` : `Muted ${name}. Sign in to send reports.`, 'good');
    });
  }

  /** First visit: confirm age (13+) and the terms. cb() once confirmed. */
  showAgeCheck(cb, { portal = false } = {}) {
    const w = this.open(`<div class="menuhead" style="background:#231942"><b>Welcome to Freshers 🎓</b><small>Uni life in London. Free in your browser.</small></div>
      <p class="sub">Freshers is for players aged <b>13 and over</b>. By playing you agree to our <a class="legal" href="./terms.html" target="_blank" rel="noopener">Terms</a> and <a class="legal" href="./privacy.html" target="_blank" rel="noopener">Privacy Policy</a>.</p>
      <button class="primary" id="ageYes">${portal ? "I'm 13 or older · Play" : "I'm 13 or older"}</button>
      <button class="ghost" id="ageNo">I'm under 13</button>`, { dismiss: false });
    w.querySelector('#ageYes').onclick = () => { setAgeOk(); this.close(); cb(); };
    w.querySelector('#ageNo').onclick = () => { w.querySelector('.sheet').innerHTML = '<h2>Sorry 😔</h2><p class="sub">Freshers is for players aged 13 and over. Come back when you\'re older!</p>'; };
  }

  /** A small, non-blocking notice about saving and play stats. */
  showCookieNotice() {
    if (analyticsChoice() !== null || $('cookieBar')) return;
    const bar = document.createElement('div'); bar.id = 'cookieBar'; bar.className = 'card';
    bar.innerHTML = `<span>🍪 We save your game on this device and collect anonymous play stats to make Freshers better. <a class="legal" href="./privacy.html" target="_blank" rel="noopener">Privacy</a></span><button id="ckOk">OK</button><button id="ckNo" class="ghost">No stats</button>`;
    document.body.appendChild(bar);
    bar.querySelector('#ckOk').onclick = () => { setAnalytics(true); bar.remove(); };
    bar.querySelector('#ckNo').onclick = () => { setAnalytics(false); bar.remove(); };
  }

  setOnline(live, count) {
    $('online').classList.toggle('live', live);
    $('onlineText').textContent = live ? `${count} online` : 'Offline (single-player)';
  }
}

function opt(label, detail, right, disabled, id, swatch) {
  const sw = swatch ? `<span class="swatch" style="background:${swatch};width:28px;height:28px;border-radius:8px;flex:none"></span>` : '';
  return `<button class="opt" data-id="${id}" ${disabled ? 'disabled' : ''}>${sw}<span style="flex:1"><div class="l">${esc(label)}</div><div class="d">${esc(detail || '')}</div></span><span class="r">${esc(right || '')}</span></button>`;
}

function describe(a) {
  const s = a.stats || {};
  const bits = [];
  if (s.grades) bits.push(`Grades ${s.grades > 0 ? '+' : ''}${s.grades}`);
  if (s.rep) bits.push(`Rep ${s.rep > 0 ? '+' : ''}${s.rep}`);
  if (s.energy) bits.push(`Energy ${s.energy > 0 ? '+' : ''}${s.energy}`);
  if (s.stress) bits.push(`Stress ${s.stress > 0 ? '+' : ''}${s.stress}`);
  if (s.heat) bits.push(`Heat +${s.heat}`);
  if (a.fail) bits.push(`${Math.round(a.fail.chance * 100)}% risk`);
  return bits.join(' · ');
}
