// v2.9 content: shows and tickets, the story, DEGESH tags, street events, billboards,
// ad rates, and the default DEGESH drops (used when the live drop feed isn't set up).

// ---------- shows (Box Office) ----------
// wd: 1 = Monday ... 7 = Sunday. All shows 20:00-23:00. Tickets on sale up to 7 days ahead.
export const SHOWS = [
  { id: 'comedy-mon', wd: 1, venue: 'comedy', name: 'Comedy Night', act: 'Funmi Laughs', icon: '🎤', price: 1200, genre: 'lofi', blurb: 'Stand-up about Nigerian mums, uni and London rent.' },
  { id: 'poetry-tue', wd: 2, venue: 'comedy', name: 'Spoken Word & Poetry', act: 'The Muted Chaos Collective', icon: '📜', price: 800, genre: 'lofi', blurb: 'Bars, poems and stories. Silence is louder than rage.' },
  { id: 'openmic-wed', wd: 3, venue: 'comedy', name: 'Open Mic Night', act: 'Students on stage', icon: '🎙️', price: 500, genre: 'lofi', blurb: 'Anyone can perform. Cheapest night out in London.' },
  { id: 'grime-thu', wd: 4, venue: 'arena', name: 'Grime Night', act: 'Lil Peckham', icon: '🔥', price: 2500, genre: 'grime', blurb: 'Bars, mosh pits and a surprise guest.' },
  { id: 'afro-fri', wd: 5, venue: 'arena', name: 'Afrobeats Live', act: 'Kxng Dayo', icon: '🌍', price: 3500, genre: 'afro', blurb: 'The biggest Afrobeats show of the term.' },
  { id: 'piano-sat', wd: 6, venue: 'arena', name: 'Amapiano Festival', act: 'DJ Ama & friends', icon: '🎹', price: 3000, genre: 'afro', blurb: 'Log drums until the lights come on.' },
  { id: 'rnb-sun', wd: 7, venue: 'arena', name: 'R&B Sunday', act: 'Shanice Rae', icon: '🎶', price: 2800, genre: 'house', blurb: 'Slow jams, big voice, phone torches up.' },
];
export const SHOW_HOURS = [20, 23];

// ---------- billboards: where they stand ----------
// [x, z, rotationY, height, width, mountedOnAWall]
export const BILLBOARDS = [
  [60.5, 12, Math.PI, 5, 8],
  [99, -27, Math.PI, 5, 8],
  [114.5, 29, 0, 5, 8],
  [145, 14.5, Math.PI, 5, 8],
  [157.5, -8, 0, 5, 8],
  [48, -29, 0, 5, 7],
  [-48, 38, Math.PI, 5, 7],
  [107, -17.3, 0, 26.8, 8, true], // on top of Thames Tower
  [165, 9.75, Math.PI, 5.2, 11, true], // Westway Arena's big screen
];
export const AD_DAY = 4000;   // £40 per day
export const AD_TARGETS = [
  { id: 'me', name: 'Your personal brand', blurb: 'Rep +2 every day it runs' },
  { id: 'biz', name: 'Your businesses', blurb: 'Businesses earn 25% more while it runs' },
  { id: 'party', name: 'Your house party', blurb: 'Your next party is packed: double Rep' },
];
export const AD_COLOURS = ['#2747ff', '#e5484d', '#121214', '#39d98a', '#ffcf3d', '#8a3dff', '#ff7a2f'];

// ---------- DEGESH tags: 20 hidden around campus and the city ----------
export const TAG_SPOTS = [
  [-52, 10], [-40, -52], [-15, 9], [18, -13], [40, -33], [57, 15], [-20, 46], [10, 48], [45, 44], [-55, -30],
  [62, -29], [70.5, 29], [91.5, -17], [97.5, 29], [116, -28], [124.5, 16], [132, -28], [146.5, 26], [171, -27], [176.5, 29.5],
];
export const TAG_REWARD = 500;

// ---------- street events (one at a time, somewhere in the city) ----------
export const STREET_EVENTS = [
  { id: 'busker', icon: '🎸', name: 'Busker at the Metro', at: [99, 9.5], open: [10, 22], blurb: 'A guitarist covering Afrobeats hits.', actions: [{ id: 'tip', label: 'Tip £2 and listen', cost: 200, stats: { stress: -8, rep: 1 } }] },
  { id: 'battle', icon: '🕺', name: 'Dance battle in the park', at: [107, 15.5], open: [14, 22], blurb: 'Crowd in a circle. Winner takes £25.', actions: [{ id: 'battle', label: 'Join the battle (1h)', battle: true }] },
  { id: 'market', icon: '🌮', name: 'Street food market', at: [136.5, 17], open: [11, 21], blurb: 'Jerk chicken, bao, churros and salt beef bagels.', actions: [{ id: 'eat', label: 'Grab street food', cost: 450, stats: { hunger: 40, stress: -4 } }] },
  { id: 'giveaway', icon: '🎁', name: 'DEGESH street giveaway', at: [157, 4.8], open: [12, 18], blurb: 'Free DEGESH merch for the first people there.', actions: [{ id: 'grab', label: 'Grab free merch', giveaway: true }] },
  { id: 'football', icon: '⚽', name: 'Cage football 3v3', at: [165, -10.5], open: [15, 21], blurb: 'Winners stay on.', actions: [{ id: 'play', label: 'Play (1h)', hours: 1, stats: { rep: 4, stress: -10, energy: -12 } }] },
  { id: 'carshow', icon: '🚗', name: 'Car meet on Arena Road', at: [180, 4.8], open: [18, 23], blurb: 'Modified cars and loud exhausts.', actions: [{ id: 'look', label: 'Check out the cars', stats: { rep: 2, stress: -5 } }] },
];

// ---------- the story: five chapters, each led by a character ----------
// Steps use the same ids as everything else (completed(id)).
export const STORY = [
  {
    title: 'The Come-Up', who: 'Tunde', role: 'Promoter', icon: '😎',
    intro: "Tunde runs the city's club nights. He needs someone hungry.",
    open: "Yo, I'm Tunde. I run the nights at Peckham Social. Heard you're new. Want to make some money?",
    steps: [['Text Tunde back', 'Text:Tunde'], ['Do 2 FoodDash deliveries', 'Delivery', 2], ['Go to any club', 'Club'], ['Post a snap from the night', 'Snap']],
    reward: { money: 6000, rep: 5 }, done: "Tunde: You're a natural. Stick with me.",
  },
  {
    title: 'Billboard Dreams', who: 'Kemi', role: 'DEGESH manager', icon: '🧢',
    intro: 'Kemi runs the DEGESH store. She wants the brand everywhere.',
    open: "Hi! Kemi from DEGESH. Tunde says you've got hustle. Help me get DEGESH seen all over the city?",
    steps: [['Text Kemi back', 'Text:Kemi'], ['Put an ad on a billboard (AdSpace Agency)', 'Ad'], ['Go live from the DEGESH store', 'Live'], ['Find 3 hidden DEGESH tags', 'Tag', 3]],
    reward: { money: 10000, rep: 8 }, done: 'Kemi: The whole city is talking about DEGESH. Thank you!',
  },
  {
    title: 'Showtime', who: 'Maya', role: 'DJ', icon: '🎧',
    intro: 'Maya is a DJ trying to get her first big set.',
    open: "Hey, it's Maya. I DJ at Warehouse 9. Come support at a show? I need the crowd loud.",
    steps: [['Buy a show ticket at the Box Office', 'Ticket'], ['Watch a show at the Arena or Laugh Factory', 'Show'], ['Request a song from a club DJ', 'RequestSong']],
    reward: { money: 8000, rep: 8 }, done: 'Maya: They booked me for the Amapiano Festival because of that crowd. Love you!',
  },
  {
    title: 'Wrong Side of the Law', who: 'Officer Davies', role: 'Police', icon: '👮🏾',
    intro: 'Officer Davies has had complaints about students driving like maniacs.',
    open: 'This is Officer Davies, Westway Police. Slow down out there. Pop into the station so we can have a word.',
    steps: [['Visit the Police Station', 'PoliceVisit'], ['Lose a police chase (or get pulled over)', 'Chase'], ['Get your Heat back to zero', 'Clean']],
    reward: { money: 5000, rep: 6 }, done: 'Officer Davies: Keep your nose clean and we will get along fine.',
  },
  {
    title: 'Street King', who: 'Tunde', role: 'Promoter', icon: '👑',
    intro: 'Tunde wants to make you the face of the city.',
    open: "Big things now. Win the dance battle, collect the tags, and go live with a big crowd. Let's make you famous.",
    steps: [['Win a dance battle in the park', 'BattleWin'], ['Find 10 DEGESH tags in total', 'TagTotal10'], ['Go live with 300+ viewers', 'BigLive']],
    reward: { money: 20000, rep: 15 }, done: "Tunde: STREET KING. Everyone knows your name now.", title: 'Street King',
  },
];

// ---------- default DEGESH drops (the live feed replaces these) ----------
// cat: track | hoodie | tee | cap | shoes. Images come from the feed (never committed to the repo).
export const DEFAULT_DROPS = [
  { id: 'muted-chaos-royal', name: 'Muted Chaos Tracksuit', price: 6500, colour: '#1a38d9', piping: '#ffffff', cat: 'track', line: 'Muted Chaos', url: 'https://degeshfashions.com', tag: 'Silence is louder than rage' },
  { id: 'varsity-set', name: 'Varsity Set', price: 7000, colour: '#7a1f2b', piping: '#f2e6c9', cat: 'track', line: 'DEGESH', url: 'https://degeshfashions.com' },
  { id: 'blackout-set', name: 'Blackout Set', price: 6500, colour: '#0d0d10', piping: '#2b2b33', cat: 'track', line: 'DEGESH', url: 'https://degeshfashions.com' },
  { id: 'motion-set', name: 'Motion Set', price: 6000, colour: '#8a8f99', piping: '#1a38d9', cat: 'track', line: 'DEGESH', url: 'https://degeshfashions.com' },
  { id: 'denim-set', name: 'Denim Set', price: 7500, colour: '#3c5a86', piping: '#c9d6e8', cat: 'track', line: 'DEGESH', url: 'https://degeshfashions.com' },
  { id: 'degesh-sweatshirt', name: 'DEGESH Sweatshirt', price: 4000, colour: '#f2efe8', piping: '#1a38d9', cat: 'hoodie', line: 'DEGESH', url: 'https://degeshfashions.com' },
];
export const DEGESH_SITE = 'https://degeshfashions.com';

// ---------- where you're from (international students) ----------
export const COUNTRIES = [
  { id: 'uk', name: 'UK (home student)', flag: '🇬🇧', hello: 'Have you settled in? Text me back when you see this ❤️' },
  { id: 'ng', name: 'Nigeria', flag: '🇳🇬', hello: 'Ẹ kú àbọ̀ to London! Did you land safe? Call me o ❤️', food: 'jollof, suya and pounded yam' },
  { id: 'gh', name: 'Ghana', flag: '🇬🇭', hello: 'Akwaaba to London my child! Did the flight go well? ❤️', food: 'waakye, kelewele and banku' },
  { id: 'in', name: 'India', flag: '🇮🇳', hello: 'Beta, you reached? Send a photo of your room. Eat properly ❤️', food: 'dal, biryani and parathas' },
  { id: 'pk', name: 'Pakistan', flag: '🇵🇰', hello: 'Beta, you reached safely? Call when you can. Eat well ❤️', food: 'nihari, biryani and kebabs' },
  { id: 'cn', name: 'China', flag: '🇨🇳', hello: '到了吗? (Did you arrive?) Wear a coat, London is cold ❤️', food: 'dumplings, hotpot and noodles' },
  { id: 'my', name: 'Malaysia', flag: '🇲🇾', hello: 'Sampai dah? (Arrived?) Don\'t forget to eat ❤️', food: 'nasi lemak, laksa and roti canai' },
  { id: 'bd', name: 'Bangladesh', flag: '🇧🇩', hello: 'Pouchecho? (Did you arrive?) Call your abba too ❤️', food: 'biryani, bhuna and fish curry' },
  { id: 'ke', name: 'Kenya', flag: '🇰🇪', hello: 'Karibu London! Umefika salama? (Arrived safe?) ❤️', food: 'ugali, nyama choma and chapati' },
  { id: 'sa', name: 'Saudi Arabia', flag: '🇸🇦', hello: 'Did you arrive safely, habibi? Call us after you rest ❤️', food: 'kabsa, mandi and dates' },
  { id: 'us', name: 'USA', flag: '🇺🇸', hello: 'Did you land OK? Is it raining yet? 😂 Call me ❤️', food: 'mac and cheese, BBQ and pancakes' },
  { id: 'br', name: 'Brazil', flag: '🇧🇷', hello: 'Chegou bem, meu amor? (Arrived OK?) Call me ❤️', food: 'feijoada, pão de queijo and brigadeiro' },
  { id: 'it', name: 'Italy', flag: '🇮🇹', hello: 'Sei arrivato? (Did you arrive?) The coffee there is terrible, I know 😂 ❤️', food: 'proper pasta, risotto and espresso' },
];
export const INTL_WORK_HOURS = 20; // student visa: up to 20 hours of paid work a week in term time
export const ARRIVAL = [
  { id: 'BuySIM', text: 'Get a UK SIM card (Corner Shop or FreshMart)', icon: '📶' },
  { id: 'IntlOffice', text: 'Check in at the International Office (Student Services)', icon: '🛂' },
  { id: 'OpenBank', text: 'Open a UK bank account (Westway Bank, Eastside)', icon: '🏦' },
  { id: 'RegisterGP', text: 'Register with a GP (Student Services)', icon: '🩺' },
  { id: 'JoinIntlSoc', text: "Join the International Students' Society (SU)", icon: '🌍' },
];
export const ARRIVAL_REWARD = { money: 5000, rep: 5 };
export const CAB = { base: 300, perMetre: 6, speed: 900 }; // £3 + 6p a metre; ~900 m a game hour

// ---------- the Tube (Central line): campus, the city and White City ----------
export const TUBE_STOPS = [
  { id: 'station', name: 'Ealing Broadway', area: 'Campus' },
  { id: 'tube-sb', name: "Shepherd's Bush", area: 'The city · clubs and food' },
  { id: 'tube-wc', name: 'White City', area: 'Eastside · Arena, shops, bank' },
  { id: 'tube-ma', name: 'Marble Arch', area: 'Central London · Oxford Street, Hyde Park' },
];

// ---------- accessories (Westway Jewellers): you can see them on your character ----------
export const ACC_SLOTS = [
  { id: 'glasses', name: 'Glasses', icon: '🕶️' }, { id: 'chain', name: 'Chains', icon: '📿' }, { id: 'watch', name: 'Watches', icon: '⌚' },
  { id: 'bag', name: 'Bags', icon: '🎒' }, { id: 'headphones', name: 'Headphones', icon: '🎧' },
];
export const ACCESSORIES = [
  { id: 'specs', slot: 'glasses', name: 'Clear specs', colour: '#c9c9c9', clear: true, price: 2000, rep: 1 },
  { id: 'shades', slot: 'glasses', name: 'Black shades', colour: '#111111', price: 2500, rep: 2 },
  { id: 'shades-gold', slot: 'glasses', name: 'Gold aviators', colour: '#d4a017', price: 6000, rep: 4 },
  { id: 'chain-silver', slot: 'chain', name: 'Silver chain', colour: '#d9dde3', price: 8000, rep: 4 },
  { id: 'chain-gold', slot: 'chain', name: 'Gold Cuban link', colour: '#e8b923', price: 15000, rep: 7 },
  { id: 'chain-iced', slot: 'chain', name: 'Iced-out DGH pendant', colour: '#e9f6ff', price: 20000, rep: 10 },
  { id: 'watch-black', slot: 'watch', name: 'Black digital watch', colour: '#222222', price: 3000, rep: 1 },
  { id: 'watch-gold', slot: 'watch', name: 'Gold watch', colour: '#e8b923', price: 18000, rep: 6 },
  { id: 'bag-black', slot: 'bag', name: 'Black backpack', colour: '#18181b', price: 3500, rep: 1 },
  { id: 'bag-degesh', slot: 'bag', name: 'DEGESH backpack (royal blue)', colour: '#1a38d9', price: 5500, rep: 3 },
  { id: 'hp-white', slot: 'headphones', name: 'White headphones', colour: '#f2f2f2', price: 7000, rep: 3 },
  { id: 'hp-black', slot: 'headphones', name: 'Black headphones', colour: '#111111', price: 7000, rep: 3 },
];

// ---------- daily challenges: three a day ----------
export const CHALLENGES = [
  { id: 'Chat', text: 'Talk to 3 people', count: 3 }, { id: 'Delivery', text: 'Do 2 FoodDash deliveries', count: 2 },
  { id: 'Club', text: 'Go to a club', count: 1 }, { id: 'Snap', text: 'Take a snap', count: 1 },
  { id: 'Tag', text: 'Find a DEGESH tag', count: 1 }, { id: 'LibraryStudy', text: 'Study in the library', count: 1 },
  { id: 'Gym', text: 'Work out at the gym', count: 1 }, { id: 'CanteenMeal', text: 'Eat 2 proper meals', count: 2 },
  { id: 'StreetEvent', text: 'Join a street event', count: 1 }, { id: 'Post', text: 'Post on Campusgram', count: 1 },
  { id: 'FriendText', text: 'Text 2 friends', count: 2 }, { id: 'Cab', text: 'Take a cab somewhere', count: 1 },
  { id: 'Live', text: 'Go live', count: 1 }, { id: 'Hangout', text: 'Hang out with a mate', count: 1 },
];
export const CHALLENGE_REWARD = { money: 1500, rep: 2 };
export const CHALLENGE_BONUS = 2000;

// ---------- achievements ----------
export const ACHIEVEMENTS = [
  { id: 'friends5', icon: '👥', name: 'Social butterfly', text: 'Have 5 friends', test: g => Object.keys(g.s.friends).length >= 5 },
  { id: 'friends15', icon: '🦋', name: 'Everyone knows you', text: 'Have 15 friends', test: g => Object.keys(g.s.friends).length >= 15 },
  { id: 'bestie', icon: '🤝', name: 'Ride or die', text: 'Get a best friend (70+)', test: g => Object.values(g.s.friends).some(v => v >= 70) },
  { id: 'partner', icon: '❤️', name: 'Taken', text: 'Get a partner', test: g => !!g.s.partner },
  { id: 'rich1k', icon: '💷', name: 'Four figures', text: 'Have £1,000 in the bank', test: g => g.s.money >= 100000 },
  { id: 'saver', icon: '🏦', name: 'Saver', text: 'Have £500 in savings', test: g => (g.s.savings || 0) >= 50000 },
  { id: 'biz', icon: '🏢', name: 'Entrepreneur', text: 'Own a business', test: g => g.s.businesses.length >= 1 },
  { id: 'biz3', icon: '🏙️', name: 'Mogul', text: 'Own 3 businesses', test: g => g.s.businesses.length >= 3 },
  { id: 'car', icon: '🚗', name: 'Wheels', text: 'Own a car', test: g => g.s.vehicles.includes('car') },
  { id: 'home', icon: '🏠', name: 'Own front door', text: 'Get your own place', test: g => g.s.housing > 0 },
  { id: 'rep50', icon: '⭐', name: 'Known on campus', text: 'Reach 50 Rep', test: g => g.s.stats.rep >= 50 },
  { id: 'rep90', icon: '🌟', name: 'Campus legend', text: 'Reach 90 Rep', test: g => g.s.stats.rep >= 90 },
  { id: 'first', icon: '🥇', name: 'First-class', text: 'Get a mark of 70+', test: g => g.s.uni.marks.some(m => m.mark >= 70) },
  { id: 'tags10', icon: '🏷️', name: 'Tag hunter', text: 'Find 10 DEGESH tags', test: g => g.s.tags.length >= 10 },
  { id: 'tags20', icon: '🏆', name: 'Gold Tag', text: 'Find all 20 DEGESH tags', test: g => g.s.tags.length >= 20 },
  { id: 'drip', icon: '💎', name: 'Dripped out', text: 'Wear 3 accessories at once', test: g => Object.values(g.s.acc || {}).filter(Boolean).length >= 3 },
  { id: 'live300', icon: '🔴', name: 'Influencer', text: 'Have 5 lives', test: g => (g.s.lives || 0) >= 5 },
  { id: 'story', icon: '📖', name: 'Street King', text: 'Finish the story', test: g => g.s.story.ch >= 5 },
  { id: 'dash20', icon: '🛵', name: 'Road warrior', text: 'Do 20 FoodDash deliveries', test: g => (g.s.flags.dashDone || 0) >= 20 },
  { id: 'clean', icon: '😇', name: 'Model student', text: 'Reach week 4 with zero Heat', test: g => g.s.day >= 22 && g.s.heat === 0 },
];

// ---------- SU elections and course reps (every term) ----------
// Days are days of the 28-day term.
export const ELECTION = { nomOpen: 3, nomClose: 9, campaignEnd: 13, voteDay: 13, voteOpen: [9, 21], hustingsDay: 12, hustings: [18, 21] };
export const ROLES = [
  { id: 'courserep', name: 'Course Rep', icon: '🎓', needRep: 15, blurb: 'Speak for your course at staff meetings.', perk: 'Grades +2 every Monday (staff meetings) and Rep +8' },
  { id: 'ents', name: 'SU Ents Officer', icon: '🎉', needRep: 30, blurb: 'Run the nights out and events.', perk: 'Free club entry and Rep +12' },
  { id: 'president', name: 'SU President', icon: '👑', needRep: 45, blurb: 'Lead the Students\' Union.', perk: '£50 a week stipend and Rep +20' },
];
export const MANIFESTOS = [
  'Cheaper meal deals in the SU shop', '24-hour library in exam season', 'Free printing for everyone', 'More society funding',
  'Better Wi-Fi in the house', 'Late-night bus back from the city', 'Mental health first aiders in every building', 'Bring back Wednesday sports socials',
  'Lecture recordings for every module', 'Cheaper gym membership', 'A DEGESH x SU merch drop', 'Free breakfast in exam week',
];

// ---------- restaurants you can walk into, sit down, order and eat ----------
// price in pence; hunger/energy/stress are what eating it does. col = colours of the food on the plate.
export const MENUS = {
  jollof: { title: 'Pie & Mash', staff: '#f4f4f4', floor: '#d9d2c2', wall: '#2f6b46', counter: '#e8e4da', items: [
    { id: 'pie', icon: '🥧', name: 'Pie, mash and liquor', price: 650, hunger: 55, energy: 12, stress: -4, col: ['#c9893b', '#f2ead2', '#7fae5a'] },
    { id: 'pie2', icon: '🥧', name: 'Double pie and mash', price: 890, hunger: 75, energy: 15, stress: -5, col: ['#c9893b', '#c9893b', '#f2ead2'] },
    { id: 'eels', icon: '🐟', name: 'Jellied eels', price: 500, hunger: 25, energy: 6, stress: -2, rep: 1, col: ['#b8c4a8', '#e0e6d6'] },
    { id: 'tea', icon: '☕', name: 'Mug of builder\'s tea', price: 150, hunger: 3, energy: 8, stress: -4, drink: true, col: ['#a0603a'] },
  ] },
  chicken: { title: 'Chicken Palace', staff: '#e5484d', floor: '#efe6d6', wall: '#e5484d', counter: '#ffcf3d', items: [
    { id: 'wings', icon: '🍗', name: '2 wings and chips', price: 399, hunger: 45, energy: 18, stress: -3, col: ['#c8702a', '#f2c94c'] },
    { id: 'burger', icon: '🍔', name: 'Fillet burger meal', price: 599, hunger: 60, energy: 18, stress: -3, col: ['#d9a35a', '#c8702a', '#f2c94c'] },
    { id: 'bucket', icon: '🪣', name: 'Bucket to share (6 pieces)', price: 1099, hunger: 80, energy: 22, stress: -6, rep: 2, col: ['#c8702a', '#c8702a', '#c8702a', '#f2c94c'] },
    { id: 'cola', icon: '🥤', name: 'Fizzy drink', price: 150, hunger: 2, energy: 10, stress: -1, drink: true, col: ['#3b1f12'] },
  ] },
  wok: { title: 'Chinatown Wok', staff: '#121214', floor: '#3a1414', wall: '#b8141a', counter: '#121214', items: [
    { id: 'chowmein', icon: '🍜', name: 'Chicken chow mein', price: 750, hunger: 55, energy: 14, stress: -4, col: ['#d9a35a', '#7fae5a', '#e8d29a'] },
    { id: 'saltpepper', icon: '🍟', name: 'Salt and pepper chips', price: 450, hunger: 35, energy: 10, stress: -2, col: ['#f2c94c', '#c8102e'] },
    { id: 'duck', icon: '🦆', name: 'Crispy duck and rice', price: 950, hunger: 65, energy: 16, stress: -5, col: ['#8a3f1f', '#f5f5f0'] },
    { id: 'boba', icon: '🧋', name: 'Bubble tea', price: 450, hunger: 5, energy: 10, stress: -4, drink: true, col: ['#c9a27a'] },
  ] },
  'ma-grill': { title: 'Edgware Road Grill', staff: '#f4f4f4', floor: '#e6dcc6', wall: '#8a5a2b', counter: '#c9b48f', items: [
    { id: 'shawarma', icon: '🌯', name: 'Chicken shawarma wrap', price: 700, hunger: 55, energy: 12, stress: -4, col: ['#e8d29a', '#c8702a', '#7fae5a'] },
    { id: 'mixedgrill', icon: '🍢', name: 'Mixed grill platter', price: 1300, hunger: 80, energy: 20, stress: -6, rep: 2, col: ['#8a3f1f', '#c8702a', '#f5f5f0', '#7fae5a'] },
    { id: 'falafel', icon: '🧆', name: 'Falafel and hummus', price: 600, hunger: 45, energy: 12, stress: -4, col: ['#8a5a2b', '#e8d8b0'] },
    { id: 'minttea', icon: '🍵', name: 'Fresh mint tea', price: 250, hunger: 2, energy: 6, stress: -6, drink: true, col: ['#7fae5a'] },
  ] },
  'ma-cafe': { title: 'Hyde Park Café', staff: '#2f5d3a', floor: '#e3d5b8', wall: '#2f5d3a', counter: '#e8e4da', items: [
    { id: 'flatwhite', icon: '☕', name: 'Flat white', price: 320, hunger: 4, energy: 12, stress: -3, drink: true, col: ['#c9a27a'] },
    { id: 'baconroll', icon: '🥓', name: 'Bacon roll', price: 450, hunger: 35, energy: 10, stress: -2, col: ['#d9a35a', '#c8102e'] },
    { id: 'croissant', icon: '🥐', name: 'Almond croissant', price: 280, hunger: 20, energy: 8, stress: -2, col: ['#d9a35a'] },
    { id: 'icecream', icon: '🍦', name: 'Ice cream', price: 300, hunger: 10, energy: 6, stress: -5, col: ['#f5e6c8', '#f2a1b8'] },
  ] },
};
