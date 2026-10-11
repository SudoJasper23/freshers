// Talking to people: tap anyone (students on campus, people in the city, people in clubs and
// shops) and you get a menu of things to do with them. Everyone has a personality, a course,
// where they're from and a mood today, and remembers how well you get on.
import { COUNTRIES } from './content.js';
import { fmt } from './game.js';

export const PEOPLE_NAMES = ['Tolu', 'Jordan', 'Femi', 'Aaliyah', 'Kai', 'Simi', 'Remi', 'Zara', 'Dami', 'Leah', 'Musa', 'Chidi', 'Ife', 'Theo', 'Nia', 'Bayo', 'Esme', 'Yusuf', 'Ada', 'Ella', 'Marcus', 'Hana', 'Omar', 'Grace', 'Josh', 'Mei', 'Ravi', 'Lola', 'Ben', 'Fatima', 'Kwame', 'Sienna', 'Dev', 'Imani', 'Callum', 'Yara', 'Obi', 'Freya', 'Hamza', 'Tia'];

export const TRAITS = [
  { id: 'funny', name: 'Joker', icon: '😂', likes: 'joke', blurb: 'Lives for banter' },
  { id: 'shy', name: 'Shy', icon: '🙈', likes: 'compliment', blurb: 'Quiet until you get to know them' },
  { id: 'party', name: 'Party animal', icon: '🪩', likes: 'invite', blurb: 'Out every night' },
  { id: 'book', name: 'Bookworm', icon: '📚', likes: 'study', blurb: 'Always in the library' },
  { id: 'hustle', name: 'Hustler', icon: '💼', likes: 'gift', blurb: 'Three side hustles minimum' },
  { id: 'sporty', name: 'Sporty', icon: '⚽', likes: 'food', blurb: 'Gym at 6am, food at 7' },
  { id: 'drip', name: 'Fashion icon', icon: '👟', likes: 'compliment', blurb: 'Never repeats a fit' },
];
const COURSES = ['Cyber Security', 'Business', 'Law', 'Nursing', 'Computer Science', 'Music', 'Psychology', 'Marketing', 'Film', 'Accounting'];
const MOODS = [['😊', 'Happy'], ['😎', 'Chilled'], ['😩', 'Stressed'], ['🥱', 'Tired'], ['🤩', 'Hyped']];

const hash = s => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
const pick = a => a[Math.floor(Math.random() * a.length)];

/** Who someone is (the same every time you meet them). */
export function profileOf(name, day = 1) {
  const h = hash(name);
  const trait = TRAITS[h % TRAITS.length];
  const country = COUNTRIES[(h >>> 4) % COUNTRIES.length];
  const course = COURSES[(h >>> 9) % COURSES.length];
  const year = 1 + ((h >>> 13) % 3);
  const mood = MOODS[hash(name + day) % MOODS.length];
  return { name, trait, country, course, year, mood };
}

export function levelName(lv, partner = false) {
  if (partner) return '❤️ Partner';
  return lv >= 70 ? 'Best friend' : lv >= 50 ? 'Good friend' : lv >= 30 ? 'Mate' : lv > 0 ? 'Acquaintance' : 'Stranger';
}

// What you can do with someone. need = friendship needed; where = only in some places.
export const ACTS = [
  { id: 'chat', icon: '💬', label: 'Chat', need: 0 },
  { id: 'joke', icon: '😂', label: 'Tell a joke', need: 0 },
  { id: 'compliment', icon: '👏', label: 'Compliment their fit', need: 0 },
  { id: 'number', icon: '📱', label: 'Swap numbers', need: 10 },
  { id: 'selfie', icon: '🤳', label: 'Take a selfie together', need: 15 },
  { id: 'dance', icon: '💃', label: 'Dance together', need: 0, where: 'club' },
  { id: 'study', icon: '📚', label: 'Study together (1.5h)', need: 20 },
  { id: 'food', icon: '🍔', label: `Grab food together (${fmt(600)})`, need: 25 },
  { id: 'gift', icon: '🎁', label: `Buy them something (${fmt(500)})`, need: 15 },
  { id: 'hangout', icon: '🚶', label: 'Hang out (they come with you)', need: 30 },
  { id: 'invite', icon: '🎉', label: 'Invite them out tonight', need: 35 },
  { id: 'borrow', icon: '💸', label: 'Ask to borrow £20', need: 50 },
  { id: 'flirt', icon: '😏', label: 'Flirt', need: 40 },
  { id: 'askout', icon: '❤️', label: 'Ask them out', need: 60 },
  { id: 'vote', icon: '🗳️', label: 'Ask for their vote', need: 0 },
  { id: 'prank', icon: '😈', label: 'Prank them', need: 0 },
];

const LINES = {
  hello: ['Hiya!', 'Yo, you good?', 'Oh hey!', 'Wagwan 👋', 'Hey you!'],
  jokeWin: ['😂😂 stop it', "I'm crying 💀", 'That was actually funny', 'HAHA okay you win'],
  jokeFail: ['...was that a joke?', '😐', 'Tough crowd, huh', 'I don\'t get it'],
  compliment: ['Aww thank you!', 'Stop, you\'re making me blush', 'Finally someone noticed 😌', 'DEGESH? Nice.'],
  number: ["Here's my number 📱", 'Text me!', 'Saved you as "uni mate" 😂'],
  selfie: ['Say cheese! 📸', 'Post that!', 'My angles are better 😂'],
  dance: ['Okay you can MOVE 🔥', 'This is my song!', 'Let\'s gooo 💃'],
  study: ['Pomodoro? 25 minutes then snacks', 'You explain, I write', 'Library is packed today'],
  food: ['Pie & Mash? Say less', 'Chicken shop it is', 'I\'m starving, let\'s go'],
  gift: ['For me?? 🥹', 'You didn\'t have to!', 'Okay you\'re my favourite now'],
  inviteYes: ['I\'m in! See you there 🔥', 'Say less', 'Text me when you\'re outside'],
  inviteNo: ['Can\'t tonight, deadline 😩', 'Next time, promise'],
  borrowYes: ['Here, pay me back when your loan lands', 'Only because it\'s you'],
  borrowNo: ['I\'m broke too 😭', 'Sorry, I literally have £3'],
  flirtWin: ['😳 smooth...', 'Oh? 👀', 'You\'re funny, you know that?'],
  flirtFail: ['Haha... anyway', 'Let\'s just be mates 😅', '...okay'],
  prankWin: ['YOU DID NOT 😂', 'Okay that was good, I\'ll get you back'],
  prankFail: ['Not funny.', 'Why would you do that??', '😠'],
  tired: ['I\'m tired, catch you later', 'Let\'s talk tomorrow yeah?'],
};

/** Social rules, added onto Game. */
export const Social = {
  personState(name) {
    const s = this.s;
    s.social ||= {};
    const p = (s.social[name] ||= { met: s.day, n: 0, day: 0, did: {} });
    if (p.day !== s.day) { p.day = s.day; p.n = 0; p.did = {}; }
    return p;
  },
  actBlocked(name, act, where) {
    const s = this.s, lv = s.friends[name] || 0, p = this.personState(name);
    if (act.where === 'club' && where !== 'club') return 'Only in a club';
    if (lv < act.need) return `Friendship ${act.need}+ needed`;
    if (p.did[act.id]) return 'Done today';
    if (p.n >= 4 && act.id !== 'chat') return `${name} has to go`;
    if (act.id === 'askout' && s.partner) return `You're with ${s.partner.name}`;
    if ((act.id === 'flirt' || act.id === 'askout') && s.partner?.name === name) return 'Already together';
    if (act.id === 'food' && !this.canAfford(600)) return "Can't afford it";
    if (act.id === 'gift' && !this.canAfford(500)) return "Can't afford it";
    if (act.id === 'prank' && this.heatLevel >= 2) return 'Security are watching';
    if (act.id === 'hangout' && where !== 'campus') return 'Only outside';
    if (act.id === 'vote' && !(this.election?.standing && ['nominations', 'campaign', 'voting'].includes(this.election.phase))) return 'Stand in the SU elections first';
    if (act.id === 'vote' && this.election?.pledges[name]) return 'Already voting for you';
    if ((act.id === 'study') && s.stats.energy < 12) return 'Too tired';
    return null;
  },
  /** Do something with someone. Returns { say, text, good }. */
  socialize(name, actId, where = 'campus') {
    const act = ACTS.find(a => a.id === actId);
    const why = this.actBlocked(name, act, where);
    if (why) return { say: null, text: why, good: false };
    const s = this.s, pr = profileOf(name, s.day), likes = pr.trait.likes === actId, p = this.personState(name);
    p.did[actId] = true; p.n++;
    const first = !(name in s.friends);
    const up = n => { s.friends[name] = Math.max(0, Math.min(100, (s.friends[name] || 0) + n)); };
    const rep = s.stats.rep;
    let say = '', text = '', good = true;
    switch (actId) {
      case 'chat':
        if (s.chatted[name] !== s.day) { s.chatted[name] = s.day; this.change('rep', 1, true); this.change('stress', -3, true); this.advance(0.2); this.completed('Chat'); }
        up(first ? 12 : 5);
        say = pick(LINES.hello) + ` I'm ${pr.course}, year ${pr.year}. ${pr.country.flag}`;
        text = first ? `You met ${name}. They're in your Friends now.` : `Nice catch-up. Friendship +5`;
        if (first) { this.notify(`${name} is now in your Friends.`, 'good'); }
        break;
      case 'joke': {
        const win = Math.random() < 0.45 + rep / 200 + (likes ? 0.3 : 0) + (pr.mood[1] === 'Stressed' ? -0.15 : 0);
        if (win) { up(likes ? 7 : 4); this.change('stress', -4, true); say = pick(LINES.jokeWin); text = `They loved it. Friendship +${likes ? 7 : 4}`; }
        else { up(-2); say = pick(LINES.jokeFail); text = 'Awkward... Friendship -2'; good = false; }
        break;
      }
      case 'compliment': up(likes ? 6 : 3); this.change('rep', 1, true); say = pick(LINES.compliment); text = `Friendship +${likes ? 6 : 3}, Rep +1`; break;
      case 'number': s.flags['num_' + name] = true; up(3); say = pick(LINES.number); text = 'Numbers swapped. Text them from your phone.'; this.message('f:' + name, name, pick(['Hey it\'s ' + name + ' 👋', 'Saved ✅', 'Yo it\'s me']), null); break;
      case 'selfie': up(2); this.change('rep', 2, true); this.addPost(s.name, `With ${name} ${pr.trait.icon}`, 15 + Math.round(rep), true); say = pick(LINES.selfie); text = 'Posted to Campusgram. Rep +2'; this.completed('Post'); break;
      case 'dance': up(likes ? 8 : 5); this.change('rep', 2, true); this.change('stress', -6, true); this.change('energy', -6, true); this.advance(0.5); say = pick(LINES.dance); text = `You danced together. Friendship +${likes ? 8 : 5}`; break;
      case 'study': up(likes ? 9 : 5); this.change('grades', 3, true); this.change('energy', -8, true); this.advance(1.5); say = pick(LINES.study); text = `Productive. Grades +3, Friendship +${likes ? 9 : 5}`; this.completed('LibraryStudy'); break;
      case 'food': this.apply('Food', 600, `Food with ${name}`); this.change('hunger', 35, true); this.change('stress', -5, true); up(likes ? 12 : 8); this.advance(1); say = pick(LINES.food); text = `Good food, good company. Friendship +${likes ? 12 : 8}`; break;
      case 'hangout': up(likes ? 6 : 4); say = pick(['Let\'s go! Where we heading?', 'Say less, I\'m with you', 'Yeah I\'m free, lead the way']); text = `${name} is hanging out with you for a few hours. Go places together for bonuses.`; this.emit('hangout', name); this.completed('Hangout'); break;
      case 'vote': { const r = this.pledge(name); say = r.ok ? pick(['You\'ve got my vote 🗳️', 'Yeah, I\'ll vote for you', 'Deal. Free printing better be real 😂']) : pick(['I\'ll think about it', 'Not sure yet...', 'Convince me']); text = r.text; good = r.ok; break; }
      case 'gift': this.apply('Social', 500, `Gift for ${name}`); up(likes ? 10 : 6); say = pick(LINES.gift); text = `They loved it. Friendship +${likes ? 10 : 6}`; break;
      case 'invite':
        if (Math.random() < (likes ? 0.95 : 0.7)) { s.flags.clubMate = s.day; s.flags.clubMateName = name; up(4); say = pick(LINES.inviteYes); text = `${name} will meet you at a club tonight (20:00+). Bonus Rep there.`; }
        else { say = pick(LINES.inviteNo); text = 'Not tonight.'; good = false; }
        break;
      case 'borrow':
        if (Math.random() < 0.6 && this.apply('Gift', 2000, `Borrowed from ${name}`)) { up(-2); say = pick(LINES.borrowYes); text = `${name} lent you £20.`; }
        else { up(-3); say = pick(LINES.borrowNo); text = 'No luck. Friendship -3'; good = false; }
        break;
      case 'flirt': {
        const win = Math.random() < 0.35 + rep / 250 + ((s.friends[name] || 0) - 40) / 100;
        if (win) { up(5); s.flags['crush_' + name] = (s.flags['crush_' + name] || 0) + 1; say = pick(LINES.flirtWin); text = `👀 There's something there. Friendship +5${(s.friends[name] || 0) >= 60 ? '. You could ask them out!' : ''}`; }
        else { up(-3); say = pick(LINES.flirtFail); text = 'Friend-zoned for today. Friendship -3'; good = false; }
        break;
      }
      case 'askout': { const r = this.askOut(name); say = r?.ok ? 'Yes!! ❤️' : 'I like you... just not like that 😅'; text = r?.ok ? `You're going out with ${name} now ❤️` : (r?.text || 'They said no.'); good = !!r?.ok; break; }
      case 'prank':
        if (Math.random() < 0.55 + (pr.trait.id === 'funny' ? 0.25 : 0)) { up(-1); this.change('rep', 3, true); say = pick(LINES.prankWin); text = 'Legendary prank. Rep +3'; }
        else { up(-8); this.addHeat(12); say = pick(LINES.prankFail); text = 'They did NOT find it funny. Friendship -8, Heat +12'; good = false; }
        this.completed('Prank');
        break;
    }
    this.checkLimits();
    this.emit('changed');
    return { say, text, good };
  },
};
