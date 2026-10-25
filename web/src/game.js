// Game rules and state. No rendering here: the world and UI listen to events.
import { restoreOwned } from './feeds.js';
import { ACCESSORIES } from './content.js';
import { npcReply, snapReply, topicOf, vnReply } from './chatbrain.js';
import {
  ACTIVITIES, ASSIGNMENTS, BUSINESSES, EXAMS, FEED_LINES, FLAT_LINES, FLATMATES, FRIEND_REPLIES, HOUSING, LECTURES, MISSIONS,
  MONEY_RULES, MUM_LINES, OUTFITS, OVERDRAFT, SELFIE_CAPTIONS, START_BALANCE, STUDENT_LOAN, STUDENT_NAMES, TERM_DAYS, classify,
  BARBER_PRICE, CALL_LINES, DATES, MISSION_INSERTED_V3, PARTNER_TEXTS, TERMS_PER_YEAR,
  BOOKS, LATE_FEE, LOAN_DAYS, MAX_LOANS, MISSION_INSERTED_V4, MISSION_INSERTED_V5, TOP_CATS, VEHICLES, DECOR, DRIVING, EVENTS,
} from './data.js';

const SAVE_KEY = 'freshers_web_save_v1';
const REAL_SECONDS_PER_GAME_HOUR = 30;
const FAST_FORWARD = 12;
const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export const fmt = pence => (pence < 0 ? '-' : '') + '£' + (Math.abs(pence) / 100).toFixed(2);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const pick = a => a[Math.floor(Math.random() * a.length)];
import { uniById, STATEMENTS } from './admissions.js';
const SAVE_VERSION = 5;
export const THREADS = {
  mum: { name: 'Mum ❤️', icon: '👩🏾' },
  flat: { name: 'House group chat', icon: '🏠' },
  uni: { name: 'Uni Portal', icon: '🎓' },
  su: { name: "Students' Union 🎉", icon: '🎉' },
};

export class Game {
  constructor() {
    this.listeners = {};
    this.paused = true;
    this.fastForward = false;
    this.asleep = false;
    this.state = null;
  }

  // ---------- events ----------
  on(evt, fn) { (this.listeners[evt] ||= []).push(fn); }
  emit(evt, ...args) { (this.listeners[evt] || []).forEach(fn => fn(...args)); }
  notify(text, kind = 'info') { this.emit('notify', text, kind); }

  // ---------- new game / save ----------
  static hasSave() { try { return !!localStorage.getItem(SAVE_KEY); } catch { return false; } }

  newGame(profile) {
    this.state = {
      v: 1, name: profile.name, look: profile.look,
      outfit: 'royal', owned: ['royal'], course: profile.course || 'general', country: profile.country || 'uk',
      school: profile.uni || 'uwl', studentNo: profile.studentNo || null, degree: profile.degree || null,
      day: 1, hour: 8, money: START_BALANCE,
      stats: { grades: 55, energy: 90, rep: 10, stress: 15 }, heat: 0,
      housing: 0, businesses: [],
      mission: { i: 0, step: 0, progress: 0 },
      attended: {}, perDay: {}, incomeToday: {}, chatted: {},
      ledger: [], gameOver: false, pos: null,
    };
    this.migrate(this.state);
    this.state.v = SAVE_VERSION;
    this.apply(this.loanType, STUDENT_LOAN, `${this.loanName}, term 1`);
    this.notify(`${this.loanName} landed: +${fmt(STUDENT_LOAN)}`, 'money');
    this.quietMsgs = true; // first messages just show as a badge, no toast spam
    this.message('mum', 'Mum', this.country?.hello || 'Have you settled in? Text me back when you see this ❤️');
    this.message('flat', 'Priya', 'Welcome to the house! Kitchen rota is on the fridge 🙃');
    this.seedFeed();
    this.message('uni', 'Uni Portal', `Welcome to ${uniById(this.state.school).name}${this.state.degree ? `, ${this.state.degree}` : ''}. You're enrolled for term 1. Your timetable, coursework and exams are in the Uni app. Exams are in week 4.`);
    const ps = STATEMENTS.find(x => x.id === profile.ps);
    if (ps) for (const [k, v] of Object.entries(ps.bonus)) this.state.stats[k] = Math.max(0, Math.min(100, (this.state.stats[k] ?? 0) + v));
    this.quietMsgs = false;
    this.snapshotDay();
    this.save(true);
    this.emit('changed');
    this.emit('mission');
  }

  load() {
    try {
      const s = JSON.parse(localStorage.getItem(SAVE_KEY));
      if (!s || !(s.v >= 1)) return false;
      if (s.v === 1 && s.mission.i >= 1) s.mission.i += 1; // "Get Connected" was added as mission 2
      if (s.v < 3 && s.mission.i >= MISSION_INSERTED_V3) s.mission.i += 1; // "Ring Ring" added in v2.2
      if (s.v < 4 && s.mission.i >= MISSION_INSERTED_V4) s.mission.i += 1; // "Card Carrying Student" added in v2.4
      if (s.v < 5 && s.mission.i >= MISSION_INSERTED_V5) s.mission.i += 1; // "Adulting" added in v2.5
      this.migrate(s);
      s.v = SAVE_VERSION;
      this.state = s;
      if (!s.feed.length) this.seedFeed();
      this.snapshotDay();
      this.emit('changed');
      this.emit('mission');
      return true;
    } catch { return false; }
  }

  /** Fill in anything an older save is missing. */
  migrate(s) {
    s.friends ||= {};
    s.feed ||= [];
    s.threads ||= {};
    s.flags ||= {};
    s.uni ||= { assign: {}, marks: [], held: 0, attended: 0, revision: 0 };
    s.uni.assign ||= {}; s.uni.marks ||= [];
    if (s.partner === undefined) s.partner = null;
    s.calls ||= [];
    if (s.cap === undefined) s.cap = null;
    if (s.shoes === undefined) s.shoes = null;
    s.loans ||= [];
    s.uni.log ||= [];
    s.uni.register ||= {};
    if (s.stats.hunger === undefined) s.stats.hunger = 75;
    if (s.stats.hygiene === undefined) s.stats.hygiene = 85;
    s.groceries ||= 0;
    s.course ||= 'general';
    s.decor ||= [];
    s.driving ||= { lessons: 0, theory: false, licence: false };
    s.vehicles ||= [];
    s.perWeek ||= {};
    if (s.flags && s.flags.laundry === undefined) s.flags.laundry = s.day;
    s.tickets ||= []; s.ads ||= []; s.tags ||= []; s.dropDefs ||= [];
    s.story ||= { ch: 0, step: 0, progress: 0, started: false };
    if (s.fines === undefined) s.fines = 0;
    restoreOwned(s.dropDefs);
  }

  save(silent = false) {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(this.state)); } catch { /* private mode */ }
    if (!silent) this.notify('Game saved');
    this.emit('saved');
  }

  wipe() { try { localStorage.removeItem(SAVE_KEY); } catch { /* ignore */ } }

  // ---------- time ----------
  get s() { return this.state; }
  get weekdayIndex() { return ((this.s.day - 1) % 7) + 1; } // 1 = Monday
  get weekday() { return WEEKDAYS[this.weekdayIndex - 1]; }
  get week() { return Math.floor((this.s.day - 1) / 7) + 1; }
  get timeText() {
    const h = Math.floor(this.s.hour), m = Math.floor((this.s.hour - h) * 60);
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
  }
  get term() { return Math.floor((this.s.day - 1) / TERM_DAYS) + 1; }
  get dayInTerm() { return ((this.s.day - 1) % TERM_DAYS) + 1; }
  get weekInTerm() { return Math.floor((this.dayInTerm - 1) / 7) + 1; }
  get examWeek() { return this.weekInTerm === 4; }
  dayLabel(dayInTerm) { const d = (this.term - 1) * TERM_DAYS + dayInTerm; return `${WEEKDAYS[(d - 1) % 7].slice(0, 3)} (day ${d})`; }
  get period() {
    const h = this.s.hour;
    return h < 12 ? 'Morning' : h < 17 ? 'Afternoon' : h < 21 ? 'Evening' : 'Night';
  }

  tick(dt) {
    if (!this.state || this.paused || this.s.gameOver) return;
    const speed = this.fastForward ? FAST_FORWARD : 1;
    this.advance(dt * speed / REAL_SECONDS_PER_GAME_HOUR);
  }

  /** Move the clock forward, firing every hour boundary on the way (drain, lectures, rent...). */
  advance(hours) {
    let left = hours;
    while (left > 1e-9 && !this.s.gameOver) {
      const next = Math.floor(this.s.hour + 1e-9) + 1;
      const toNext = next - this.s.hour;
      if (left >= toNext - 1e-9) {
        this.s.hour = next;
        left -= toNext;
        this.onHour();
      } else {
        this.s.hour += left;
        left = 0;
      }
    }
    this.emit('time');
  }

  onHour() {
    const s0 = () => this.s;
    if (this.s.hour >= 24) {
      this.s.hour -= 24;
      this.s.day += 1;
      this.onNewDay();
    }
    const h = this.s.hour;
    // Hunger and hygiene go down every hour (slower while you sleep).
    this.change('hunger', this.asleep ? -1.5 : -4, true);
    this.change('hygiene', this.asleep ? -0.8 : -2.2, true);
    if (s0().stats.hunger <= 0 && !this.asleep) { this.change('energy', -4, true); this.change('stress', 2, true); }
    if (!this.asleep) {
      this.change('energy', -2.5, true);
      this.change('stress', 0.6, true);
    }
    if (this.s.heat > 0) {
      const before = this.heatLevel;
      this.s.heat = Math.max(0, this.s.heat - (this.asleep ? 6 : 3));
      if (this.heatLevel < before) {
        if (this.heatLevel === 1) this.notify('Security have stopped watching you.');
        if (this.heatLevel === 0) this.notify('Things have cooled off.');
      }
    }
    // Missed lecture check when a lecture finishes.
    if (!this.examWeek) {
      for (const l of LECTURES) {
        if (l.day === this.weekdayIndex && h === l.start + l.hours) {
          this.s.uni.held++;
          if (this.s.attended[this.lectureKey(l)]) this.s.uni.attended++;
          else {
            this.change('grades', -4, true);
            this.notify(`You missed ${l.module}. Grades -4`, 'bad');
          }
        }
      }
    } else {
      for (const e of EXAMS) {
        const key = `${this.term}:exam:${e.module}`;
        if (e.wd === this.weekdayIndex && h === e.start + e.hours && !this.s.uni.assign[key]) {
          this.s.uni.assign[key] = { done: true, mark: 0 };
          this.s.uni.marks.push({ term: this.term, title: `${e.module} exam`, mark: 0 });
          this.change('grades', -6, true);
          this.notify(`You missed your ${e.module} exam. 0%. Grades -6`, 'bad');
          this.message('uni', 'Uni Portal', `You did not attend the ${e.module} exam. Mark recorded: 0%.`);
        }
      }
    }
    this.hourlyMessages(h);
    const st = this.s.stats, f = this.s.flags;
    if (st.hunger < 20 && f.hungryWarn !== this.s.day && !this.asleep) { f.hungryWarn = this.s.day; this.notify("You're starving. Eat something: canteen, meal deal, or cook in your flat.", 'bad'); }
    if (st.hygiene < 25 && f.smellWarn !== this.s.day && !this.asleep) { f.smellWarn = this.s.day; this.notify('People are keeping their distance... time for a shower 😬 (Rep gains halved)', 'bad'); }
    if (this.s.day - (f.laundry ?? this.s.day) >= 7 && f.laundryWarn !== this.s.day && h === 10) { f.laundryWarn = this.s.day; this.message('flat', 'Priya', 'Whose laundry basket is overflowing in the hall 👀 Do your washing please'); }
    this.checkLimits();
    this.emit('changed');
  }

  onNewDay() {
    this.s.perDay = {};
    this.s.incomeToday = {};
    if (this.weekdayIndex === 1) {
      const rent = HOUSING[this.s.housing].rent;
      if (this.apply('Rent', rent, 'Weekly rent')) this.notify(`Rent paid: -${fmt(rent)}`, 'money');
      else this.notify("You couldn't pay rent. The landlord is not happy.", 'bad');
    }
    let income = 0;
    for (const id of this.s.businesses) {
      const b = BUSINESSES.find(x => x.id === id);
      if (b && this.apply('Business', b.perDay, b.name)) income += b.perDay;
    }
    if (income > 0) this.notify(`Your businesses made ${fmt(income)} overnight`, 'money');
    const s = this.s;
    this.uniNewDay();
    this.loanNewDay();
    this.eventNewDay();
    if (this.hasDecor('poster')) this.change('rep', 1, true);
    if (this.hasDecor('plant')) this.change('stress', -3, true);
    if (s.partner) {
      const p = s.partner;
      if (p.lastSeen !== undefined && s.day - p.lastSeen > 2) p.bond = Math.max(0, p.bond - 4);
      if (p.bond <= 0) {
        this.message('partner', p.name, "I don't think this is working. We barely talk. Let's just be friends.");
        this.notify(`${p.name} broke up with you. Keep in touch next time.`, 'bad');
        s.friends[p.name] = 40;
        s.partner = null;
        this.change('stress', 15, true);
      }
    }
    // Two new posts on Campusgram every morning.
    for (let i = 0; i < 2; i++) this.addPost(pick(STUDENT_NAMES), pick(FEED_LINES), 5 + Math.floor(Math.random() * 60));
  }

  // ---------- uni: coursework, exams, terms ----------
  assignKey(a) { return `${this.term}:${a.id}`; }
  assignState(a) { return (this.s.uni.assign[this.assignKey(a)] ||= { work: 0, done: false, mark: null }); }
  /** Coursework that is set and not handed in yet, soonest deadline first. */
  openAssignments() {
    const d = this.dayInTerm;
    return ASSIGNMENTS.filter(a => a.set <= d && d <= a.due && !this.assignState(a).done).sort((a, b) => a.due - b.due);
  }
  currentExam() {
    if (!this.examWeek) return null;
    return EXAMS.find(e => e.wd === this.weekdayIndex && this.s.hour >= e.start && this.s.hour < e.start + e.hours) || null;
  }
  examKey(e) { return `${this.term}:exam:${e.module}`; }

  uniNewDay() {
    const d = this.dayInTerm, s = this.s;
    if (d === 1 && s.day > 1) this.endTerm();
    for (const a of ASSIGNMENTS) {
      const st = this.assignState(a);
      if (d === a.set) this.message('uni', 'Uni Portal', `New coursework: ${a.title} (${a.module}). Due ${this.dayLabel(a.due)} 23:59. Work on it in the Library, then submit in the Uni app.`);
      if (d === a.due - 2 && !st.done) this.message('uni', 'Uni Portal', `Reminder: ${a.title} is due in 2 days. Progress ${Math.min(st.work, a.work)}/${a.work}.`);
      if (d === a.due + 1 && !st.done) {
        st.done = true; st.mark = 0;
        s.uni.marks.push({ term: this.term, title: a.title, mark: 0 });
        this.change('grades', -5, true);
        this.notify(`You missed the deadline for ${a.title}. 0%. Grades -5`, 'bad');
        this.message('uni', 'Uni Portal', `${a.title} was not submitted. Mark recorded: 0%.`);
      }
    }
    if (d === 15) this.message('uni', 'Uni Portal', 'Exam timetable is out: Statistics Mon 10:00, Academic Writing Tue 10:00, Intro to Uni Life Wed 14:00, all in the Sports Centre in week 4. Revision is open in the Library.');
    if (d === 21) this.message('uni', 'Uni Portal', 'Exams start tomorrow. Good luck! Sports Centre, bring your student card.');
  }

  submit(id) {
    const a = ASSIGNMENTS.find(x => x.id === id);
    if (!a || !this.openAssignments().includes(a)) return false;
    const st = this.assignState(a);
    if (st.work < a.work) { this.notify(`Not finished: ${st.work}/${a.work} sessions done. Work on it in the Library.`, 'bad'); return false; }
    const mark = Math.round(clamp(36 + this.s.stats.grades * 0.32 + (st.work - a.work) * 4 + Math.random() * 12, 20, 95));
    st.done = true; st.mark = mark;
    this.s.uni.marks.push({ term: this.term, title: a.title, mark });
    this.change('grades', Math.round((mark - 50) / 6) + 3, true);
    this.notify(`Submitted ${a.title}. Mark: ${mark}% (${classify(mark)})`, 'good');
    this.message('uni', 'Uni Portal', `Your mark for ${a.title}: ${mark}% (${classify(mark)}).`);
    this.completed('Submit');
    this.emit('changed');
    return true;
  }

  endTerm() {
    const s = this.s, done = this.term - 1;
    const marks = s.uni.marks.filter(m => m.term === done);
    const avg = marks.length ? Math.round(marks.reduce((t, m) => t + m.mark, 0) / marks.length) : 0;
    const attendance = s.uni.held ? Math.round((s.uni.attended / s.uni.held) * 100) : 100;
    this.emit('termreport', { term: done, marks, avg, cls: classify(avg), attendance });
    this.message('uni', 'Uni Portal', `Term ${done} results: average ${avg}% (${classify(avg)}). Attendance ${attendance}%. Term ${this.term} starts today.`);
    if (done % TERMS_PER_YEAR === 0) {
      const year = done / TERMS_PER_YEAR;
      const all = s.uni.marks.filter(m => m.term > done - TERMS_PER_YEAR);
      const yAvg = all.length ? Math.round(all.reduce((t, m) => t + m.mark, 0) / all.length) : 0;
      this.emit('yearreport', {
        year, avg: yAvg, cls: classify(yAvg), money: s.money, worth: this.netWorth, rep: s.stats.rep,
        businesses: s.businesses.length, friends: Object.keys(s.friends).length, partner: s.partner?.name || null,
        missions: s.mission.i, outfits: s.owned.length,
      });
      this.completed('Year');
      if (year === 3) {
        const all = s.uni.marks;
        const avg = all.length ? Math.round(all.reduce((t, m) => t + m.mark, 0) / all.length) : 0;
        const score = avg + s.stats.rep / 4 + (s.flags.internship ? 12 : 0);
        const jobs = {
          cyber: ['Junior SOC Analyst', 'Graduate Security Consultant at a Big Four firm'], business: ['Sales Executive', 'Graduate Management Trainee at a FTSE 100 company'],
          law: ['Paralegal', 'Training Contract at a City law firm'], nursing: ['Band 5 Staff Nurse', 'Band 5 Nurse on an NHS graduate programme'],
          computing: ['Junior Developer', 'Graduate Software Engineer at a big tech company'], general: ['Graduate Assistant', 'Graduate Scheme at a big London company'],
        }[s.course] || ['Graduate Assistant', 'Graduate Scheme'];
        const offer = score >= 75 ? jobs[1] + ' (£34,000)' : score >= 50 ? jobs[0] + ' (£26,000)' : 'No offer yet: keep applying';
        this.emit('graduation', { avg, cls: classify(avg), offer, course: s.course });
        this.completed('Graduate');
      }
    }
    s.uni.held = 0; s.uni.attended = 0; s.uni.revision = 0;
    if (this.apply(this.loanType, STUDENT_LOAN, `${this.loanName}, term ${this.term}`)) this.notify(`Term ${this.term}: ${this.loanName.toLowerCase()} landed: +${fmt(STUDENT_LOAN)}`, 'money');
  }

  get loanType() { return this.s.country && this.s.country !== 'uk' ? 'FamilySupport' : 'LoanDrop'; }
  get loanName() { return this.s.country && this.s.country !== 'uk' ? 'Money from home' : 'Student loan'; }

  get uniAverage() {
    const m = this.s.uni.marks;
    return m.length ? Math.round(m.reduce((t, x) => t + x.mark, 0) / m.length) : null;
  }

  // ---------- phone: messages, friends, feed ----------
  message(thread, from, text, extra = null) {
    const th = (this.s.threads[thread] ||= { msgs: [], unread: 0 });
    th.msgs.push({ from, text, day: this.s.day, time: this.timeText, ...(extra || {}) });
    if (th.msgs.length > 60) th.msgs.shift();
    if (from !== 'me') th.unread++;
    if (!this.quietMsgs) this.emit('msg', thread, from, text);
  }
  get unread() { return Object.values(this.s.threads).reduce((t, th) => t + (th.unread || 0), 0); }

  hourlyMessages(h) {
    const s = this.s;
    if (h === 19 && Math.random() < 0.6) this.message('flat', pick(FLATMATES), pick(FLAT_LINES));
    if (h === 12 && Math.random() < 0.3) this.message('mum', 'Mum', pick(MUM_LINES));
    if (h === 18 && this.weekdayIndex === 7) {
      if (this.asleep) this.message('mum', 'Mum', 'Sunday call? Tell me how the week went.');
      else this.emit('incoming', 'mum');
    }
    if (s.partner) {
      if (h === 9 && Math.random() < 0.6) this.message('partner', s.partner.name, pick(PARTNER_TEXTS));
      if (h === 21 && !this.asleep && Math.random() < 0.2 && s.flags['call_partner'] !== s.day) this.emit('incoming', 'partner');
    }
    if (h === 17 && Math.random() < 0.35) {
      const mates = Object.entries(s.friends).filter(([, lv]) => lv >= 20);
      if (mates.length) {
        const [name] = pick(mates);
        this.message('f:' + name, name, pick(['SU tonight?', 'Canteen?', 'You going to the lecture tomorrow?', 'Five-a-side later? ⚽', 'Bored. Entertain me']));
      }
    }
  }

  /** Quick replies in a thread. Returns the replies on offer: [{id, text}]. */
  replies(thread) {
    const f = this.s.flags, wk = this.week;
    if (thread === 'mum') return [{ id: 'mumok', text: 'All good mum ❤️', used: f.mumok === this.s.day }, { id: 'mummoney', text: 'Can you send money? 🙏', used: f.mummoney === wk }];
    if (thread === 'flat') return [{ id: 'flatlol', text: '😂😂', used: f.flatlol === this.s.day }, { id: 'flatmilk', text: 'Who took my milk??', used: f.flatmilk === this.s.day }, { id: 'flatparty', text: 'Party at ours Friday?', used: f.flatparty === this.s.day }];
    if (thread === 'partner') return [];
    if (thread.startsWith('f:')) {
      const n = thread.slice(2);
      return [{ id: 'hi', text: 'You good?', used: f['hi' + n] === this.s.day }, { id: 'notes', text: 'Got the lecture notes?', used: f['notes' + n] === this.s.day }, { id: 'money', text: 'Lend me £10?', used: f['money' + n] === wk }];
    }
    return [];
  }

  /** Send a quick reply. The other side answers after a short pause (cb is called when they do). */
  reply(thread, id, cb) {
    const r = this.replies(thread).find(x => x.id === id);
    if (!r || r.used) return false;
    const f = this.s.flags, s = this.s;
    this.message(thread, 'me', r.text);
    let answer = null, from = null, effect = () => {};
    if (thread === 'mum') {
      from = 'Mum';
      if (id === 'mumok') { f.mumok = s.day; answer = pick(['Good. Eat well! ❤️', 'Thank God. Call me Sunday.', 'Proud of you, love.']); effect = () => { this.change('stress', -5, true); this.completed('TextMum'); }; }
      else {
        f.mummoney = this.week;
        if (Math.random() < 0.6) { answer = "I've sent £20. Don't waste it."; effect = () => { this.apply('Gift', 2000, 'Mum'); this.notify('Mum sent you £20', 'money'); this.completed('TextMum'); }; }
        else { answer = 'Budget, love. Budget.'; effect = () => this.completed('TextMum'); }
      }
    } else if (thread === 'flat') {
      f[id] = s.day; from = pick(FLATMATES);
      answer = id === 'flatparty' ? "Yesss. I'll bring speakers 🔊" : pick(['Nah that was 4B 100%', 'LOL', 'Not me 👀', 'Say less', 'Respect']);
      effect = () => { this.change('stress', -2, true); this.change('rep', 1, true); };
    } else if (thread.startsWith('f:')) {
      const n = thread.slice(2), lv = s.friends[n] || 0;
      from = n;
      if (id === 'hi') { f['hi' + n] = s.day; answer = pick(FRIEND_REPLIES.hi); effect = () => { s.friends[n] = Math.min(100, lv + 4); this.change('stress', -2, true); }; }
      if (id === 'notes') {
        f['notes' + n] = s.day;
        if (lv >= 30) { answer = pick(FRIEND_REPLIES.notes); effect = () => { this.change('grades', 2, true); this.notify(`${n} sent you their notes. Grades +2`, 'good'); }; }
        else answer = pick(FRIEND_REPLIES.notesNo);
      }
      if (id === 'money') {
        f['money' + n] = this.week;
        if (lv >= 50 && Math.random() < 0.7) { answer = pick(FRIEND_REPLIES.money); effect = () => { this.apply('Gift', 1000, `Borrowed from ${n}`); this.notify(`${n} lent you £10`, 'money'); }; }
        else { answer = pick(FRIEND_REPLIES.moneyNo); effect = () => { s.friends[n] = Math.max(0, lv - 3); }; }
      }
      const done = effect;
      effect = () => { done(); this.completed('FriendText'); this.completed('Text:' + n); };
    }
    setTimeout(() => {
      if (!this.state) return;
      this.message(thread, from, answer);
      effect();
      this.emit('changed');
      cb?.();
    }, 900 + Math.random() * 800);
    return true;
  }

  /** Typed message to an NPC thread: they answer in their own voice after a pause. */
  chatText(thread, text, extra = null, kind = 'text') {
    if (!['mum', 'flat', 'partner'].includes(thread) && !thread.startsWith('f:')) return false;
    if (thread === 'partner' && !this.s.partner) return false;
    const s = this.s, f = s.flags;
    this.message(thread, 'me', text, extra);
    const from = thread === 'mum' ? 'Mum' : thread === 'flat' ? pick(FLATMATES) : thread === 'partner' ? s.partner.name : thread.slice(2);
    const topic = kind === 'text' ? topicOf(text) : kind;
    let answer = kind === 'vn' ? vnReply(thread) : kind === 'snap' ? snapReply(thread) : npcReply(thread, text);
    // Friends you're close to say yes to a night out (bonus Rep at the club tonight).
    if (topic === 'club' && thread.startsWith('f:') && (s.friends[thread.slice(2)] || 0) >= 30 && f.clubMate !== s.day) {
      f.clubMate = s.day; f.clubMateName = thread.slice(2);
      answer = pick(["Say less. I'll meet you there tonight 🔥", "I'm in! See you in the club 💃", 'Bet. Clubs open at 8, let\'s go']);
    }
    const key = 'chat_' + thread;
    const bonus = f[key] !== s.day;
    f[key] = s.day;
    setTimeout(() => {
      if (!this.state) return;
      const voice = kind === 'vn' || Math.random() < 0.18;
      this.message(thread, from, answer, voice ? { vn: { dur: 2 + Math.floor(answer.length / 12), npc: true } } : null);
      if (thread.startsWith('f:')) this.completed('Text:' + thread.slice(2));
      if (bonus) {
        if (thread === 'mum') this.change('stress', -3, true);
        else if (thread === 'partner') s.partner.bond = Math.min(100, s.partner.bond + 3);
        else if (thread === 'flat') this.change('stress', -2, true);
        else { const n = thread.slice(2); s.friends[n] = Math.min(100, (s.friends[n] || 0) + 2); this.completed('FriendText'); }
        if (kind === 'snap') this.change('rep', 1, true);
      }
      this.emit('changed');
    }, 1100 + Math.random() * 1400);
    return true;
  }

  befriend(name) {
    const s = this.s, first = !(name in s.friends);
    s.friends[name] = Math.min(100, (s.friends[name] || 0) + 12);
    if (first) {
      this.notify(`${name} is now in your Friends. Text them from your phone.`, 'good');
      this.message('f:' + name, name, pick(['Nice meeting you! This is my number 📱', 'Yo, saved your number', 'Hey! Add me on Campusgram']));
    }
  }

  addPost(who, text, likes, mine = false, img = null) {
    this.s.feed.unshift({ who, text, likes, day: this.s.day, time: this.timeText, mine, ...(img ? { img } : {}) });
    if (this.s.feed.length > 40) this.s.feed.pop();
    this.emit('feed');
  }

  // ---------- calls ----------
  /** Who you can call: Mum, friends at 30+, and your partner. */
  contacts() {
    const s = this.s, list = [{ id: 'mum', name: 'Mum ❤️', kind: 'mum' }];
    if (s.partner) list.push({ id: 'partner', name: s.partner.name, kind: 'partner' });
    for (const [n, lv] of Object.entries(s.friends).sort((a, b) => b[1] - a[1])) {
      if (n !== s.partner?.name) list.push({ id: 'f:' + n, name: n, kind: 'friend', level: lv });
    }
    return list;
  }
  callBlocked(id) {
    if (this.s.flags['call_' + id] === this.s.day) return 'Already spoke today';
    if (id.startsWith('f:') && (this.s.friends[id.slice(2)] || 0) < 20) return 'Not close enough to call yet (20+)';
    return null;
  }
  /** Topics you can bring up on a call. */
  callTopics(id) {
    const s = this.s;
    if (id === 'mum') return [{ id: 'uni', text: 'Tell her about uni' }, { id: 'money', text: 'Ask for money' }, { id: 'love', text: 'Say you love her' }];
    if (id === 'partner') return [{ id: 'sweet', text: 'Sweet talk' }, { id: 'date', text: 'Plan a date' }];
    const n = id.slice(2), lv = s.friends[n] || 0;
    const t = [{ id: 'catch', text: 'Catch up' }, { id: 'invite', text: 'Come to the SU tonight?' }];
    if (!s.partner && lv >= 60) t.push({ id: 'askout', text: '❤️ Ask them out' });
    return t;
  }
  /** Start a call (uses up today's call with them). Returns the greeting. */
  startCall(id) {
    const why = this.callBlocked(id);
    if (why) { this.notify(why, 'bad'); return null; }
    this.s.flags['call_' + id] = this.s.day;
    const kind = id === 'mum' ? 'mum' : id === 'partner' ? 'partner' : 'friend';
    this.s.calls.unshift({ who: id, day: this.s.day, time: this.timeText });
    if (this.s.calls.length > 20) this.s.calls.pop();
    if (id === 'mum') this.completed('CallMum');
    if (kind === 'friend') this.completed('CallFriend');
    if (kind === 'partner') this.s.partner.lastSeen = this.s.day;
    return pick(CALL_LINES[kind].hello);
  }
  /** Say something on the call; returns their answer. */
  callSay(id, topic) {
    const s = this.s, L = CALL_LINES;
    this.advance(0.25);
    if (id === 'mum') {
      if (topic === 'uni') { this.change('stress', -8, true); this.emit('changed'); return pick(L.mum.uni); }
      if (topic === 'love') { this.change('stress', -4, true); this.emit('changed'); return pick(L.mum.love); }
      if (topic === 'money') {
        if (s.flags.mummoney === this.week || Math.random() < 0.4) { s.flags.mummoney = this.week; return pick(L.mum.moneyNo); }
        s.flags.mummoney = this.week;
        this.apply('Gift', 3000, 'Mum');
        this.notify('Mum sent you £30', 'money');
        this.emit('changed');
        return pick(L.mum.money);
      }
    }
    if (id === 'partner') {
      if (topic === 'sweet') { s.partner.bond = Math.min(100, s.partner.bond + 5); this.change('stress', -6, true); this.emit('changed'); return pick(L.partner.sweet); }
      if (topic === 'date') return 'Yes! Where are we going? (Pick a date in your chat with me)';
    }
    if (id.startsWith('f:')) {
      const n = id.slice(2), lv = s.friends[n] || 0;
      if (topic === 'catch') { s.friends[n] = Math.min(100, lv + 6); this.change('stress', -5, true); this.emit('changed'); return pick(L.friend.catch); }
      if (topic === 'invite') {
        if (lv >= 30 && Math.random() < 0.8) { s.friends[n] = Math.min(100, lv + 4); s.flags.suInvite = s.day; this.emit('changed'); return pick(L.friend.invite) + ' (Bonus Rep at the SU tonight)'; }
        return pick(L.friend.inviteNo);
      }
      if (topic === 'askout') return this.askOut(n).text;
    }
    return '...';
  }

  // ---------- relationships ----------
  askOutBlocked(name) {
    if (this.s.partner) return `You're with ${this.s.partner.name}`;
    if ((this.s.friends[name] || 0) < 60) return 'Get closer first (friendship 60+)';
    if (this.s.flags['askout' + name] === this.week) return 'You already asked this week';
    return null;
  }
  askOut(name) {
    const why = this.askOutBlocked(name);
    if (why) { this.notify(why, 'bad'); return { ok: false, text: why }; }
    const s = this.s, lv = s.friends[name];
    s.flags['askout' + name] = this.week;
    const chance = Math.min(0.92, 0.35 + s.stats.rep / 200 + (lv - 60) / 80);
    if (Math.random() < chance) {
      s.partner = { name, bond: 50, since: s.day, lastSeen: s.day };
      this.change('rep', 5, true);
      this.change('stress', -10, true);
      this.notify(`${name} said yes! You're going out now ❤️`, 'good');
      this.message('partner', name, 'So... this is happening 😊 Plan us a date?');
      this.addPost(name, `Off the market ❤️ (with ${s.name})`, 30 + Math.floor(Math.random() * 60));
      this.completed('AskOut');
      this.emit('changed');
      return { ok: true, text: "Honestly? I was hoping you'd ask. Yes! 😊" };
    }
    s.friends[name] = Math.max(0, lv - 8);
    this.change('stress', 8, true);
    this.notify(`${name} said they'd rather stay friends. Ouch.`, 'bad');
    this.emit('changed');
    return { ok: false, text: "Aw... I think we're better as friends. Sorry!" };
  }
  dateBlocked(d) {
    if (!this.s.partner) return 'You need a partner first';
    if (this.s.flags.date === this.s.day) return 'One date a day';
    const h = this.s.hour;
    if (d.open && !(h >= d.open[0] && h < d.open[1])) return `Only ${d.open[0]}:00-${d.open[1]}:00`;
    if (!this.canAfford(d.cost)) return "Can't afford it";
    return null;
  }
  goOnDate(id) {
    const d = DATES.find(x => x.id === id);
    const why = d ? this.dateBlocked(d) : 'No such date';
    if (why) { this.notify(why, 'bad'); return false; }
    const s = this.s, p = s.partner;
    if (!this.apply('Social', d.cost, `Date with ${p.name}`)) { this.notify('Card declined.', 'bad'); return false; }
    s.flags.date = s.day;
    this.advance(d.hours);
    p.bond = Math.min(100, p.bond + d.bond);
    p.lastSeen = s.day;
    this.change('stress', d.stress, true);
    this.change('rep', d.rep, true);
    this.change('energy', -5, true);
    this.notify(`Lovely date with ${p.name}. Stress ${d.stress}, bond +${d.bond}`, 'good');
    this.message('partner', p.name, pick(['That was so nice 🥰', 'Again soon?', 'Best day this week ❤️']));
    this.completed('Date');
    this.emit('changed');
    return true;
  }
  breakUp() {
    const s = this.s;
    if (!s.partner) return;
    const n = s.partner.name;
    this.message('partner', n, 'Oh. Okay. Take care of yourself.');
    s.friends[n] = 30;
    s.partner = null;
    this.change('stress', 10, true);
    this.notify(`You and ${n} broke up.`, 'bad');
    this.emit('changed');
  }

  // ---------- barber ----------
  barber(look) {
    if (!this.apply('Shop', BARBER_PRICE, 'Barber')) { this.notify("Card declined.", 'bad'); return false; }
    this.advance(1.5);
    this.s.look = look;
    this.change('rep', 2, true);
    this.notify('Fresh trim. Rep +2', 'good');
    this.emit('restyle', look);
    this.emit('changed');
    return true;
  }

  // ---------- leaderboard ----------
  get netWorth() {
    return this.s.money + this.s.businesses.reduce((t, id) => t + Math.round((BUSINESSES.find(b => b.id === id)?.price || 0) * 0.8), 0);
  }
  myStats() { return { worth: this.netWorth, rep: Math.round(this.s.stats.rep), avg: this.uniAverage ?? 0, day: this.s.day }; }
  /** Other students on campus, so the leaderboard is never empty. They grow as the days pass. */
  rivals() {
    const d = this.s.day;
    return STUDENT_NAMES.map((name, i) => {
      let h = 0;
      for (const c of name) h = (h * 33 + c.charCodeAt(0)) % 9973;
      const r = (k) => ((h * (k + 7)) % 1000) / 1000;
      return {
        name, npc: true,
        worth: Math.round(60000 + r(1) * 180000 + d * (800 + r(2) * 2600)),
        rep: Math.min(100, Math.round(8 + r(3) * 30 + d * (0.2 + r(4) * 0.9))),
        avg: Math.round(42 + r(5) * 30),
      };
    });
  }

  seedFeed() {
    this.addPost('Amara', 'Moving day done. House 12 represent 🏠', 34);
    this.addPost('Kofi', 'Who else is in Statistics on Thursday 👀', 12);
    this.addPost('DEGESH', 'Pop-up is open on campus. Royal Blue, Jet Black, Cream, Forest. Red Drop is limited 🔥', 120);
  }

  canPost() { return this.s.flags.posted === this.s.day ? 'You already posted today' : null; }
  postSelfie(placeId, snap = null) {
    if (this.canPost()) { this.notify(this.canPost(), 'bad'); return null; }
    const s = this.s;
    const outfit = OUTFITS.find(o => o.id === s.outfit);
    const caption = snap?.caption || (s.outfit !== 'royal' && placeId === 'degesh' ? SELFIE_CAPTIONS.degesh : (SELFIE_CAPTIONS[placeId] || SELFIE_CAPTIONS.default));
    const likes = Math.round(4 + s.stats.rep * 1.4 + (outfit?.rep || 0) * 3 + Object.keys(s.friends).length * 2 + Math.random() * 12 + (snap ? 8 : 0));
    s.flags.posted = s.day;
    this.addPost(s.name, caption, likes, true, snap?.img || null);
    const rep = Math.min(6, 1 + Math.floor(likes / 20));
    this.change('rep', rep, true);
    this.notify(`Your post got ${likes} likes. Rep +${rep}`, 'good');
    this.completed('Post');
    this.emit('changed');
    return { who: s.name, text: caption, likes, img: snap?.img || null };
  }

  // ---------- stats ----------
  get heatLevel() { const h = this.s.heat; return h >= 60 ? 3 : h >= 40 ? 2 : h >= 20 ? 1 : 0; }
  get heatName() { return ['Clean', 'People are talking', 'Security watching', 'Fined'][this.heatLevel]; }

  change(stat, delta, quiet = false) {
    if (stat === 'heat') return this.addHeat(delta);
    if (stat === 'rep' && delta > 0 && this.s.stats.hygiene !== undefined && this.s.stats.hygiene < 25) delta = Math.ceil(delta / 2);
    if (stat === 'hygiene' && delta > 0 && this.s.day - (this.s.flags?.laundry ?? this.s.day) >= 7) delta = Math.min(delta, 70 - this.s.stats.hygiene); // dirty clothes cap
    this.s.stats[stat] = clamp((this.s.stats[stat] ?? 50) + delta, 0, 100);
    if (!quiet) this.checkLimits();
  }

  addHeat(amount) {
    if (amount <= 0) return;
    const before = this.heatLevel;
    this.s.heat = clamp(this.s.heat + amount, 0, 100);
    const after = this.heatLevel;
    if (after > before) {
      if (after === 1) this.notify('Heat 1: people are talking about you. Maybe lie low.', 'bad');
      if (after === 2) this.notify('Heat 2: campus security are watching. No more mischief until things cool off.', 'bad');
      if (after === 3) {
        const paid = this.apply('Fine', 4000, 'Accommodation fine');
        this.notify(paid ? 'Heat 3: Accommodation fined you £40.00.' : "Heat 3: you couldn't pay the fine. It's going on your record.", 'bad');
        this.change('stress', 10, true);
        this.s.heat = 45;
      }
    }
  }

  checkLimits() {
    if (this.s.gameOver || this.resolving) return;
    this.resolving = true;
    try {
      const st = this.s.stats;
      if (st.energy <= 0) {
        this.notify('You passed out from exhaustion and lost the morning.', 'bad');
        this.sleepFor(10);
        st.energy = 35; st.stress = clamp(st.stress + 10, 0, 100);
      }
      if (st.stress >= 100) {
        this.notify('Burnout. You spend the day in bed recovering.', 'bad');
        this.sleepFor(12);
        st.stress = 60; st.energy = Math.max(st.energy, 50);
      }
      if (st.grades <= 15 && st.grades > 0 && this.s.flags.gradeWarn !== this.s.day) {
        this.s.flags.gradeWarn = this.s.day;
        this.notify('⚠️ Academic warning: your Grades are very low. Go to lectures, study in the Library, or see a tutor, or you will be kicked out.', 'bad');
        this.message('uni', 'Uni Portal', 'Academic warning: your engagement is very low. Please attend lectures and book a tutor session.');
      }
      if (st.grades <= 0) {
        this.s.gameOver = true;
        this.notify('Kicked out: your grades hit zero.', 'bad');
        this.emit('gameover');
      }
    } finally { this.resolving = false; }
  }

  /** Kicked out? Appeal and resit: back in with a warning. */
  secondChance() {
    const s = this.s;
    s.gameOver = false;
    s.stats.grades = 30; s.stats.stress = Math.min(s.stats.stress, 45); s.stats.energy = Math.max(s.stats.energy, 70);
    s.stats.hunger = Math.max(s.stats.hunger ?? 0, 60); s.stats.hygiene = Math.max(s.stats.hygiene ?? 0, 60);
    s.appeals = (s.appeals || 0) + 1;
    this.message('uni', 'Uni Portal', 'Your appeal was accepted. You can continue your studies on academic probation. Attend your lectures.');
    this.notify('Appeal accepted. You are back in, on probation. Grades 30.', 'mission');
    this.save(true);
    this.emit('changed');
  }

  sleepFor(hours) {
    this.asleep = true;
    this.advance(hours);
    this.asleep = false;
  }

  // ---------- money: the ONLY place the balance changes ----------
  apply(type, amount, note) {
    const rule = MONEY_RULES[type];
    if (!rule || amount <= 0 || amount > rule.max) return false;
    if (rule.income) {
      const soFar = this.s.incomeToday[type] || 0;
      if (rule.cap && soFar + amount > rule.cap) return false;
      this.s.incomeToday[type] = soFar + amount;
      this.s.money += amount;
    } else {
      if (this.s.money - amount < -OVERDRAFT) return false;
      this.s.money -= amount;
    }
    this.s.ledger.unshift({ day: this.s.day, time: this.timeText, type, amount: rule.income ? amount : -amount, note });
    if (this.s.ledger.length > 60) this.s.ledger.pop();
    this.emit('money', rule.income ? amount : -amount);
    return true;
  }
  canAfford(amount) { return this.s.money - amount >= -OVERDRAFT; }

  // ---------- timetable ----------
  lectureKey(l) { return `${this.s.day}:${l.start}`; }
  currentLecture() {
    if (this.examWeek) return null;
    return LECTURES.find(l => l.day === this.weekdayIndex && this.s.hour >= l.start && this.s.hour < l.start + l.hours) || null;
  }
  nextLectureText() {
    if (this.examWeek) {
      const left = EXAMS.filter(e => !this.s.uni.assign[this.examKey(e)] && (e.wd > this.weekdayIndex || (e.wd === this.weekdayIndex && this.s.hour < e.start + e.hours)));
      if (!left.length) return 'Exams done for this term';
      const e = left[0];
      return `EXAM ${WEEKDAYS[e.wd - 1].slice(0, 3)} ${e.start}:00 ${e.module} (Sports Centre)`;
    }
    for (let off = 0; off < 8; off++) {
      const wd = ((this.weekdayIndex - 1 + off) % 7) + 1;
      const todays = LECTURES.filter(l => l.day === wd && !(off === 0 && l.start + l.hours <= this.s.hour)).sort((a, b) => a.start - b.start);
      if (!todays.length) continue;
      const l = todays[0];
      if (off === 0 && this.s.hour >= l.start) return `NOW: ${l.module} (until ${l.start + l.hours}:00)`;
      const when = off === 0 ? 'Today' : off === 1 ? 'Tomorrow' : WEEKDAYS[wd - 1];
      return `${when} ${String(l.start).padStart(2, '0')}:00 - ${l.module}`;
    }
    return 'None this week';
  }

  // ---------- activities ----------
  /** Why you can't do this right now, or null if you can. */
  blocked(id) {
    const a = ACTIVITIES[id];
    if (!a) return null;
    if (this.s.gameOver) return 'You have been kicked out';
    const h = this.s.hour;
    if (a.night && !(h >= 20 || h < 4)) return 'Clubs are open 20:00-04:00';
    if (a.open && !(h >= a.open[0] && h < a.open[1])) return `Open ${a.open[0]}:00-${a.open[1] === 24 ? '00' : a.open[1]}:00`;
    if (a.perDay && (this.s.perDay[id] || 0) >= a.perDay) return a.perDay === 1 ? 'Done for today' : 'That is enough for today';
    if (a.needsLecture) {
      const l = this.currentLecture();
      if (!l) return `No lecture right now. ${this.nextLectureText()}`;
      if (this.s.attended[this.lectureKey(l)]) return 'Already attended';
    }
    if (a.needsDecor && !this.hasDecor(a.needsDecor)) return `You need a ${DECOR.find(d => d.id === a.needsDecor)?.name.toLowerCase()} (Homeware store, town)`;
    if (a.needsFlag && !this.s.flags[a.needsFlag]) return 'You need an internship first (Careers Fair, then interview at the station)';
    if (a.needsGroceries && !this.s.groceries) return 'No groceries. Buy some at the Corner Shop or the market';
    if (a.days && !a.days.includes(this.weekdayIndex)) return `Office hours: ${a.days.map(d => WEEKDAYS[d - 1].slice(0, 3)).join(' & ')} ${a.open[0]}:00-${a.open[1]}:00`;
    if (a.perWeek && this.s.perWeek[id] === this.week) return 'Already done this week';
    if (a.needsAssignment && !this.openAssignments().length) return 'No coursework set right now (check the Uni app)';
    if (a.needsAssignment) { const oa = this.openAssignments().find(x => this.assignState(x).work < x.work + 2); if (!oa) return 'Coursework is ready: submit it in the Uni app'; }
    if (a.needsRevision && this.dayInTerm < 15) return 'Revision opens in week 3';
    if (a.needsRevision && this.dayInTerm > 24) return 'Exams are over for this term';
    if (a.needsExam && this.s.flags.lostCard) return 'You need your student card for exams. Replace it at Student Services';
    if (a.needsExam) {
      const e = this.currentExam();
      if (!e) return this.examWeek ? 'No exam right now. Check the Uni app' : 'Exams are in week 4 of each term';
      if (this.s.uni.assign[this.examKey(e)]) return 'Already sat this one';
    }
    const risky = (a.stats && a.stats.heat > 0) || (a.fail && a.fail.stats && a.fail.stats.heat > 0);
    if (risky && this.heatLevel >= 2) return 'Security are watching you. Lie low first';
    if (a.money && !MONEY_RULES[a.money.type].income && !this.canAfford(a.money.amount)) return "Can't afford it";
    return null;
  }

  doActivity(id) {
    const why = this.blocked(id);
    if (why) { this.notify(why, 'bad'); return false; }
    const a = ACTIVITIES[id];
    const lecture = a.needsLecture ? this.currentLecture() : null;
    const examNow = a.needsExam ? this.currentExam() : null;
    const target = a.needsAssignment ? this.openAssignments().find(x => this.assignState(x).work < x.work + 2) : null;
    const targetState = target ? this.assignState(target) : null;
    const examKey = examNow ? this.examKey(examNow) : null;
    if (examKey) this.s.uni.assign[examKey] = { done: true, mark: null }; // before the clock passes the end

    if (a.money && !MONEY_RULES[a.money.type].income) {
      const amt = a.tags?.includes('Train') && this.s.flags.railcard ? Math.round(a.money.amount * 0.67) : a.money.amount;
      if (!this.apply(a.money.type, amt, a.name)) { this.notify("Card declined.", 'bad'); return false; }
    }
    this.s.perDay[id] = (this.s.perDay[id] || 0) + 1;
    if (lecture) this.s.attended[this.lectureKey(lecture)] = true; // before the clock moves past the end
    this.advance(a.hours);

    if (a.fail && Math.random() < a.fail.chance * (id === 'HostParty' && this.hasDecor('speaker') ? 0.5 : 1)) {
      const f = a.fail;
      if (f.money) this.apply(f.money.type, f.money.amount, a.name + ' (went wrong)');
      if (id === 'Club' && Math.random() < 0.5) { this.s.flags.lostCard = true; this.notify('Your student card was in that wallet. Get a new one at Student Services.', 'bad'); }
      for (const [k, v] of Object.entries(f.stats || {})) this.change(k, v, true);
      this.checkLimits();
      this.notify(f.text, 'bad');
      this.emit('changed');
      return true;
    }

    if (a.money && MONEY_RULES[a.money.type].income) this.apply(a.money.type, a.money.amount, a.name);
    for (const [k, v] of Object.entries(a.stats || {})) this.change(k, v, true);
    this.checkLimits();
    let done = a.done, done_book = '';
    if (target) {
      const oa = target, st = targetState;
      const book = this.s.loans.find(l => BOOKS.find(b => b.id === l.id)?.module === oa.module);
      st.work += book ? 2 : 1;
      if (book) done_book = ` Your library book helped: double progress.`;
      done = (st.work >= oa.work ? `${oa.title}: ready to submit (${Math.min(st.work, oa.work)}/${oa.work}). Submit it in the Uni app on your phone.` : `${oa.title}: ${st.work}/${oa.work} sessions done.`) + done_book;
    }
    if (a.groceries) this.s.groceries += a.groceries;
    if (id === 'VisitHome') { this.apply('Gift', 4000, 'Mum'); this.message('mum', 'Mum', 'It was so good to see you. Text me when you get back ❤️'); }
    if (id === 'HostParty' && this.hasDecor('lights')) { this.change('rep', 3, true); done += ' The fairy lights were a vibe: Rep +3'; }
    if (a.needsGroceries) this.s.groceries = Math.max(0, this.s.groceries - 1);
    if (id === 'Laundry') this.s.flags.laundry = this.s.day;
    if (a.perWeek) this.s.perWeek[id] = this.week;
    if (id === 'SUHangout' && this.weekdayIndex === 3 && this.s.hour >= 18) { this.change('rep', 4, true); done += ' Wednesday society night: Rep +4'; }
    if (a.needsRevision) { this.s.uni.revision += this.s.loans.length ? 2 : 1; if (this.s.loans.length) done += ' (Library books: double revision)'; }
    if (id === 'SUHangout' && this.s.flags.suInvite === this.s.day) { this.change('rep', 4, true); done += ' Your mate came too: Rep +4'; this.s.flags.suInvite = -1; }
    if (examNow) {
      const mark = Math.round(clamp(30 + this.s.stats.grades * 0.3 + Math.min(this.s.uni.revision, 6) * 4 + Math.random() * 10, 15, 95));
      this.s.uni.assign[examKey] = { done: true, mark };
      this.s.uni.marks.push({ term: this.term, title: `${examNow.module} exam`, mark });
      this.change('grades', Math.round((mark - 50) / 6) + 2, true);
      done = `${examNow.module} exam: ${mark}% (${classify(mark)})`;
      this.message('uni', 'Uni Portal', `Provisional result, ${examNow.module} exam: ${mark}%.`);
    }
    this.notify(done, 'good');
    this.completed(id);
    (a.tags || []).forEach(t => this.completed(t));
    if (lecture) this.completed('Lecture:' + lecture.module);
    this.emit('changed');
    return true;
  }

  canSleep() {
    const h = this.s.hour;
    if (h >= 20 || h < 5 || this.s.stats.energy < 30) return null;
    return 'Too early (after 20:00, or when exhausted)';
  }

  sleep() {
    const why = this.canSleep();
    if (why) { this.notify(why, 'bad'); return false; }
    const hours = ((8 - this.s.hour) + 24) % 24 || 24;
    this.sleepFor(hours);
    this.s.stats.energy = 100;
    this.change('stress', HOUSING[this.s.housing].sleepStress - (this.hasDecor('rug') ? 4 : 0) - (this.hasDecor('lights') ? 3 : 0), true);
    this.notify(`Morning. Day ${this.s.day}, ${this.weekday}.`);
    this.completed('Sleep');
    this.emit('dayreport', this.dayReport());
    this.snapshotDay();
    this.save(true);
    this.emit('changed');
    return true;
  }

  chatWith(student) {
    if (this.s.chatted[student] === this.s.day) { this.notify(`You've already caught up with ${student} today`); return false; }
    this.s.chatted[student] = this.s.day;
    this.befriend(student);
    this.change('rep', 1, true);
    this.change('stress', -3, true);
    this.advance(0.25);
    this.completed('Chat');
    this.emit('changed');
    return true;
  }

  replaceCard() {
    if (!this.s.flags.lostCard) return false;
    if (!this.apply('Shop', 1000, 'Replacement student card')) { this.notify("Card declined.", 'bad'); return false; }
    this.s.flags.lostCard = false;
    this.advance(0.25);
    this.notify('New student card printed. Try not to lose this one.', 'good');
    this.emit('changed');
    return true;
  }

  hardshipBlocked() {
    if (this.s.flags.hardship === this.term) return 'One application per term';
    if (this.s.money >= 5000) return 'Only if you have under £50';
    return null;
  }
  hardship() {
    const why = this.hardshipBlocked();
    if (why) { this.notify(why, 'bad'); return false; }
    this.s.flags.hardship = this.term;
    this.advance(1);
    this.apply('Grant', 15000, 'Hardship fund');
    this.notify('Hardship fund approved: +£150', 'money');
    this.emit('changed');
    return true;
  }

  // ---------- shop, housing, businesses ----------
  buyOutfit(id) {
    const o = OUTFITS.find(x => x.id === id);
    if (!o || this.s.owned.includes(id)) return false;
    if (!this.apply('Shop', o.price, 'DEGESH: ' + o.name)) { this.notify("Card declined. You can't afford that yet.", 'bad'); return false; }
    this.s.owned.push(id);
    if (o.drop) this.s.dropDefs.push(o);
    this.change('rep', o.rep, true);
    this.putOn(o);
    this.notify(`Bought the ${o.name}. Rep +${o.rep}`, 'good');
    this.completed('BuyOutfit');
    this.emit('look');
    this.emit('changed');
    return true;
  }
  putOn(o) {
    if (TOP_CATS.includes(o.cat || 'track')) this.s.outfit = o.id;
    else if (o.cat === 'cap') this.s.cap = o.id;
    else if (o.cat === 'shoes') this.s.shoes = o.id;
  }
  wear(id) {
    const o = OUTFITS.find(x => x.id === id);
    if (!o || !this.s.owned.includes(id)) return;
    // tapping a cap or trainers you're already wearing takes them off
    if (o.cat === 'cap' && this.s.cap === id) this.s.cap = null;
    else if (o.cat === 'shoes' && this.s.shoes === id) this.s.shoes = null;
    else this.putOn(o);
    this.emit('look'); this.emit('changed');
  }
  isWearing(id) { return this.s.outfit === id || this.s.cap === id || this.s.shoes === id; }
  /** The outfit pieces as colours for the 3D character. */
  outfitLook(state = this.s) {
    const top = OUTFITS.find(o => o.id === state?.outfit) || OUTFITS[0];
    const cap = OUTFITS.find(o => o.id === state?.cap);
    const shoes = OUTFITS.find(o => o.id === state?.shoes);
    const a = state?.acc || {}, col = id => ACCESSORIES.find(x => x.id === id)?.colour || null;
    return { suit: top.suit, piping: top.piping || '#ffffff', top: top.cat || 'track', cap: cap?.suit || null, shoes: shoes?.suit || null,
      glasses: col(a.glasses), glassesClear: a.glasses === 'specs', chain: col(a.chain), watch: col(a.watch), bag: col(a.bag), headphones: col(a.headphones) };
  }

  // ---------- campus events ----------
  get year() { return Math.floor((this.term - 1) / TERMS_PER_YEAR) + 1; }
  get termOfYear() { return ((this.term - 1) % TERMS_PER_YEAR) + 1; }
  eventKey(e) { return `ev_${e.id}_${this.year}`; }
  /** Events happening today (and right now, if now=true) at a place. */
  eventsToday(placeId = null) {
    return EVENTS.filter(e => e.term === this.termOfYear && e.days.includes(this.dayInTerm) && (!placeId || e.place === placeId));
  }
  eventBlocked(e) {
    if (this.s.flags[this.eventKey(e)]) return 'Been there, done that';
    const h = this.s.hour;
    if (h < e.open[0] || h >= e.open[1]) return `Starts ${e.open[0]}:00`;
    if (e.cost && !this.canAfford(e.cost)) return "Can't afford a ticket";
    return null;
  }
  doEvent(id) {
    const e = EVENTS.find(x => x.id === id);
    const why = e ? this.eventBlocked(e) : 'No event';
    if (why) { this.notify(why, 'bad'); return false; }
    if (e.cost && !this.apply('Social', e.cost, e.name + ' ticket')) { this.notify('Card declined.', 'bad'); return false; }
    this.s.flags[this.eventKey(e)] = true;
    if (e.flag) this.s.flags[e.flag] = true;
    this.advance(e.hours);
    for (const [k, v] of Object.entries(e.stats)) this.change(k, v, true);
    this.checkLimits();
    this.notify(`${e.icon} ${e.done}`, 'good');
    this.addPost(this.s.name, `${e.name} ${e.icon}`, 20 + Math.round(this.s.stats.rep));
    this.completed('Event');
    this.emit('changed');
    return true;
  }
  /** Limited DEGESH drops are only in the shop around their event. */
  dropAvailable(o) {
    if (o.secret) return false;
    if (o.drop?.releaseAt && o.drop.releaseAt > Date.now()) return false;
    if (!o.event) return true;
    const e = EVENTS.find(x => x.id === o.event);
    return !!e && e.term === this.termOfYear && Math.abs(this.dayInTerm - e.days[0]) <= 4;
  }
  nextEvent() {
    for (let off = 0; off < TERM_DAYS * TERMS_PER_YEAR; off++) {
      const day = this.s.day + off, term = Math.floor((day - 1) / TERM_DAYS) + 1, tOY = ((term - 1) % TERMS_PER_YEAR) + 1, dIT = ((day - 1) % TERM_DAYS) + 1;
      const e = EVENTS.find(x => x.term === tOY && x.days.includes(dIT));
      if (e) return { e, inDays: off, day };
    }
    return null;
  }
  eventNewDay() {
    for (const e of EVENTS) {
      if (e.term !== this.termOfYear) continue;
      if (e.days[0] === this.dayInTerm + 1) this.message('su', "Students' Union", `${e.icon} Tomorrow: ${e.name}, ${e.open[0]}:00 at the ${({ su: "Students' Union", sports: 'Sports Centre', services: 'Student Services' })[e.place]}.${e.cost ? ` Tickets ${fmt(e.cost)}.` : ' Free!'}`);
      if (e.days[0] === this.dayInTerm) this.message('su', "Students' Union", `${e.icon} ${e.name} is TODAY from ${e.open[0]}:00. ${OUTFITS.find(o => o.event === e.id) ? 'Limited DEGESH drop in store this week!' : ''}`);
    }
  }

  // ---------- your room ----------
  hasDecor(id) { return this.s.decor.includes(id); }
  buyDecor(id) {
    const d = DECOR.find(x => x.id === id);
    if (!d || this.hasDecor(id)) return false;
    if (!this.apply('Shop', d.price, 'Homeware: ' + d.name)) { this.notify("Card declined.", 'bad'); return false; }
    this.s.decor.push(id);
    this.notify(`${d.name} delivered to your room. ${d.blurb}`, 'good');
    this.completed('BuyDecor');
    this.emit('decor');
    this.emit('changed');
    return true;
  }

  // ---------- driving ----------
  drivingLesson() {
    if (!this.apply('Shop', DRIVING.lesson, 'Driving lesson')) { this.notify("Card declined.", 'bad'); return false; }
    this.advance(1.5);
    this.s.driving.lessons++;
    this.change('stress', 4, true);
    this.notify(`Driving lesson ${this.s.driving.lessons} done. ${this.s.driving.lessons >= DRIVING.needLessons ? 'Your instructor thinks you\'re ready for the test.' : ''}`, 'good');
    this.emit('changed');
    return true;
  }
  theoryTest() {
    const d = this.s.driving;
    if (d.theory) return false;
    if (!this.apply('Shop', DRIVING.theory, 'Theory test')) { this.notify("Card declined.", 'bad'); return false; }
    this.advance(1);
    if (Math.random() < 0.6 + this.s.stats.grades / 250) { d.theory = true; this.notify('Theory test: PASSED ✅', 'good'); this.completed('Theory'); }
    else { this.change('stress', 6, true); this.notify('Theory test: failed. Revise the Highway Code and try again.', 'bad'); }
    this.emit('changed');
    return true;
  }
  practicalTest() {
    const d = this.s.driving;
    if (d.licence || !d.theory) return false;
    if (d.lessons < DRIVING.needLessons) { this.notify(`Book at least ${DRIVING.needLessons} lessons first (${d.lessons} so far).`, 'bad'); return false; }
    if (!this.apply('Shop', DRIVING.practical, 'Practical driving test')) { this.notify("Card declined.", 'bad'); return false; }
    this.advance(1.5);
    const chance = Math.min(0.92, 0.2 + d.lessons * 0.08 + (this.s.stats.stress < 50 ? 0.1 : 0));
    if (Math.random() < chance) { d.licence = true; this.change('rep', 6, true); this.notify('Practical test: PASSED 🚗 You can buy a car now (Bike shop).', 'good'); this.completed('Licence'); }
    else { this.change('stress', 10, true); this.notify('Practical test: failed (you mounted the kerb). More lessons, then try again.', 'bad'); }
    this.emit('changed');
    return true;
  }

  // ---------- internship ----------
  interviewBlocked() {
    if (this.s.flags.internship) return 'You already have an internship (Fridays)';
    if (!this.s.flags.careers) return 'Go to the Careers Fair first (term 2)';
    if (this.s.stats.rep < 35 || this.s.stats.grades < 50) return 'Needs Rep 35 and Grades 50';
    if (this.s.flags.interview === this.week) return 'One interview a week';
    return null;
  }
  interview() {
    const why = this.interviewBlocked();
    if (why) { this.notify(why, 'bad'); return false; }
    this.s.flags.interview = this.week;
    this.advance(4);
    if (Math.random() < 0.55 + this.s.stats.rep / 300) { this.s.flags.internship = true; this.notify('They offered you a paid internship! Fridays in the City (Train Station).', 'good'); this.completed('Internship'); }
    else { this.change('stress', 8, true); this.notify("Interview didn't go your way. Try again next week.", 'bad'); }
    this.emit('changed');
    return true;
  }

  // ---------- weather ----------
  get raining() { const d = this.s.day; return ((d * 9301 + 49297) % 233280) / 233280 < 0.3 && this.s.hour > 6; }

  // ---------- vehicles ----------
  buyVehicle(id) {
    const v = VEHICLES.find(x => x.id === id);
    if (!v || this.s.vehicles.includes(id)) return false;
    if (v.needLicence && !this.s.driving.licence) { this.notify('You need a driving licence first (Driving school, town).', 'bad'); return false; }
    if (this.s.stats.rep < v.needRep) { this.notify(`You need Rep ${v.needRep} for that.`, 'bad'); return false; }
    if (!this.apply('Invest', v.price, 'Bought ' + v.name)) { this.notify("You can't afford that yet.", 'bad'); return false; }
    this.s.vehicles.push(id);
    this.s.riding = id;
    this.change('rep', 3, true);
    this.notify(`You bought a ${v.name}. Tap 🚲 Ride to hop on and off.`, 'good');
    this.completed('BuyVehicle');
    this.emit('ride');
    this.emit('changed');
    return true;
  }
  toggleRide() {
    if (!this.s.vehicles.length) return;
    const best = [...this.s.vehicles].sort((a, b) => VEHICLES.find(v => v.id === b).speed - VEHICLES.find(v => v.id === a).speed)[0];
    this.s.riding = this.s.riding ? null : best;
    this.emit('ride');
  }
  get rideSpeed() { return this.s.riding ? VEHICLES.find(v => v.id === this.s.riding)?.speed || 1 : 1; }

  // ---------- student card: tap in / out, lecture register ----------
  get openVisit() { return this.s.uni.log.find(v => !v.out) || null; }
  tapIn(where) {
    const s = this.s, first = !s.uni.log.some(v => v.day === s.day);
    if (this.openVisit) this.openVisit.out = '(no tap out)';
    s.uni.log.unshift({ day: s.day, where, in: this.timeText, out: null, at: s.day * 24 + s.hour });
    if (s.uni.log.length > 40) s.uni.log.pop();
    this.notify(first ? `Tapped in at the ${where}, ${this.timeText}. Your first tap of the day is logged.` : `Tapped in at the ${where}, ${this.timeText}`, 'good');
    this.completed('TapIn');
    this.emit('changed');
  }
  tapOut(where) {
    const v = this.openVisit;
    if (!v) return;
    v.out = this.timeText;
    const mins = Math.round((this.s.day * 24 + this.s.hour - v.at) * 60);
    this.notify(`Tapped out of the ${where}, ${this.timeText} · ${Math.floor(mins / 60)}h ${mins % 60}m on site`, 'good');
    this.emit('changed');
  }
  /** Leaving a building without tapping out still closes the visit. */
  forgotTapOut() { const v = this.openVisit; if (v) { v.out = '(no tap out)'; this.notify("You left without tapping out. It's logged.", 'bad'); } }
  registerKey() { const l = this.currentLecture(); return l ? `${this.s.day}:${l.start}` : null; }
  isRegistered() { const k = this.registerKey(); return !!(k && this.s.uni.register[k]); }
  registerAttendance() {
    const l = this.currentLecture();
    if (!l) return { ok: false, text: `No lecture to register for right now. ${this.nextLectureText()}` };
    const k = this.registerKey();
    if (this.s.uni.register[k]) return { ok: true, text: `Already registered for ${l.module}` };
    const late = this.s.hour > l.start + 0.25;
    this.s.uni.register[k] = { module: l.module, time: this.timeText, late, day: this.s.day };
    this.completed('Register');
    this.emit('changed');
    return { ok: true, late, text: `${l.module}: attendance recorded ${this.timeText}${late ? ' (late)' : ' ✓ on time'}` };
  }

  // ---------- library loans ----------
  borrowBook(id) {
    const s = this.s, b = BOOKS.find(x => x.id === id);
    if (!b || s.loans.some(l => l.id === id)) return false;
    if (s.loans.length >= MAX_LOANS) { this.notify(`You can only have ${MAX_LOANS} books out at once.`, 'bad'); return false; }
    s.loans.push({ id, due: s.day + LOAN_DAYS });
    this.notify(`Borrowed "${b.title}". Due back day ${s.day + LOAN_DAYS}.`, 'good');
    this.completed('Borrow');
    this.emit('changed');
    return true;
  }
  returnBook(id) {
    const s = this.s, l = s.loans.find(x => x.id === id);
    if (!l) return false;
    const late = Math.max(0, s.day - l.due);
    s.loans = s.loans.filter(x => x.id !== id);
    if (late) { this.apply('Fine', Math.min(late * LATE_FEE, 10000), 'Library late fee'); this.notify(`Returned ${late} day${late > 1 ? 's' : ''} late. Fine: ${fmt(late * LATE_FEE)}`, 'bad'); }
    else this.notify(`Returned "${BOOKS.find(b => b.id === id)?.title}". Thanks!`, 'good');
    this.emit('changed');
    return true;
  }
  loanNewDay() {
    for (const l of this.s.loans) {
      const b = BOOKS.find(x => x.id === l.id);
      if (l.due - this.s.day === 1) this.message('uni', 'Library', `Reminder: "${b.title}" is due back tomorrow.`);
      if (this.s.day - l.due === 1) this.message('uni', 'Library', `"${b.title}" is overdue. Late fees are £1 a day until you return it.`);
    }
  }

  moveHouse(level) {
    if (level === this.s.housing) return false;
    const H = HOUSING[level];
    if (H.deposit) {
      if (!this.apply('Rent', H.deposit, `${H.name} deposit`)) { this.notify("You can't cover the deposit yet.", 'bad'); return false; }
      this.change('rep', 5, true);
      this.notify(`You moved into: ${H.name}. Rent is now ${fmt(H.rent)} a week.`, 'good');
    } else {
      this.notify('You moved back into halls. Cheaper, louder.');
    }
    this.s.housing = level;
    this.completed('MoveHouse');
    this.emit('changed');
    return true;
  }

  buyBusiness(id) {
    const b = BUSINESSES.find(x => x.id === id);
    if (!b || this.s.businesses.includes(id)) return false;
    if (this.s.stats.rep < b.needRep) { this.notify(`You need Rep ${b.needRep} to get this deal.`, 'bad'); return false; }
    if (!this.apply('Invest', b.price, 'Bought ' + b.name)) { this.notify("You can't afford that yet.", 'bad'); return false; }
    this.s.businesses.push(id);
    this.change('rep', 5, true);
    this.notify(`You own ${b.name}. It pays ${fmt(b.perDay)} every morning.`, 'good');
    this.completed('BuyBusiness');
    this.emit('changed');
    return true;
  }
  get dailyIncome() { return this.s.businesses.reduce((t, id) => t + (BUSINESSES.find(b => b.id === id)?.perDay || 0), 0); }

  // ---------- missions ----------
  get mission() { return MISSIONS[this.s.mission.i] || null; }
  get missionStep() { const m = this.mission; return m ? m.steps[this.s.mission.step] || null : null; }

  completed(id) {
    this.emit('activity', id);
    const st = this.missionStep;
    if (!st || st.id.toLowerCase() !== id.toLowerCase()) return;
    const ms = this.s.mission;
    ms.progress++;
    if (ms.progress >= st.count) {
      ms.step++; ms.progress = 0;
      if (!this.missionStep) this.finishMission();
      else this.notify(`Mission updated: ${this.missionStep.text}`, 'mission');
    } else {
      this.notify(`${st.text} (${ms.progress}/${st.count})`, 'mission');
    }
    this.emit('mission');
  }

  finishMission() {
    const m = this.mission;
    const r = m.reward || {};
    let extra = '';
    if (r.money && this.apply('MissionReward', r.money, 'Mission: ' + m.title)) extra += ` +${fmt(r.money)}`;
    if (r.rep) { this.change('rep', r.rep, true); extra += ` Rep +${r.rep}`; }
    if (r.grades) this.change('grades', r.grades, true);
    this.notify(m.done + extra, 'mission');
    this.emit('missiondone', m);
    this.s.mission = { i: this.s.mission.i + 1, step: 0, progress: 0 };
    if (this.mission) this.notify(`New mission: ${this.mission.title}. ${this.mission.intro}`, 'mission');
  }

  // ---------- day wrap-up ----------
  snapshotDay() {
    const s = this.s;
    this.daySnap = { day: s.day, money: s.money, grades: s.stats.grades, rep: s.stats.rep, stress: s.stats.stress, heat: s.heat, mission: s.mission.i, did: [] };
    if (!this.dayHooked) {
      this.dayHooked = true;
      this.on('activity', id => {
        if (!this.daySnap || id === 'Sleep' || id.startsWith('Lecture:')) return;
        const name = ACTIVITIES[id]?.name.replace(/ \(.*\)$/, '') || { Chat: 'Chatted', BuyOutfit: 'New fit', BuyBusiness: 'Bought a business', MoveHouse: 'Moved house', Submit: 'Handed in coursework', Post: 'Posted on Campusgram', TextMum: 'Texted Mum', FriendText: 'Texted a friend' }[id];
        if (!name || ['CanteenMeal', 'Town'].includes(id)) return;
        this.daySnap.did.push(name);
      });
    }
  }

  dayReport() {
    const a = this.daySnap, s = this.s;
    const counts = {};
    a.did.forEach(d => { counts[d] = (counts[d] || 0) + 1; });
    return {
      day: a.day, weekday: WEEKDAYS[((a.day - 1) % 7)],
      money: s.money - a.money, grades: s.stats.grades - a.grades, rep: s.stats.rep - a.rep,
      stress: s.stats.stress - a.stress, heat: s.heat - a.heat,
      did: Object.entries(counts).map(([k, n]) => (n > 1 ? `${k} x${n}` : k)),
      missions: s.mission.i - a.mission,
    };
  }
}
