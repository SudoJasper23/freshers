// Free-text chat with the people in your phone. Not an AI: it reads keywords in what you
// typed and answers in that person's voice (Mum, a flatmate, a friend or your partner).
const pick = a => a[Math.floor(Math.random() * a.length)];

const TOPICS = [
  ['club', /\b(club|clubbing|rave|party|out tonight|peckham social|the shed|notting hill|southall|bhangra|warehouse|jazz|dance|link up|linkup)\b/],
  ['uni', /\b(lecture|class|exam|essay|assignment|coursework|deadline|library|revis|study|seminar|module|grade)/],
  ['food', /\b(food|hungry|eat|pie|chips|chicken|wok|canteen|cook|dinner|lunch|breakfast|pizza)\b/],
  ['money', /\b(money|broke|skint|cash|£|pay|rent|loan|bank)\b/],
  ['love', /\b(love|miss|cute|babe|baby|darling|❤|😘|😍|date)\b/],
  ['sad', /\b(sad|tired|stressed|stress|bored|lonely|homesick|cry|fed up|exhausted)\b/],
  ['thanks', /\b(thanks|thank you|ty|cheers|appreciate)\b/],
  ['bye', /\b(bye|goodnight|good night|gn|later|ttyl|see you|cya)\b/],
  ['football', /\b(football|five-a-side|ball|match|arsenal|chelsea|united|city|liverpool)\b/],
  ['music', /\b(music|song|tune|afrobeats|amapiano|grime|drill|dancehall|playlist|burna|wizkid|davido|stormzy|dave)\b/],
  ['degesh', /\b(degesh|drip|fit|outfit|tracksuit|clothes|hoodie)\b/],
  ['how', /how (are|r) (you|u)|how you doing|you good|u good|how's it going|hows it going|wyd|what you doing/],
  ['lol', /(lol|lmao|haha|😂|🤣|💀)/],
  ['greet', /\b(hi|hello|hey|hiya|yo|wagwan|wag1|sup|morning|evening|oi)\b/],
  ['yes', /^(yes|yeah|ye|yh|ok|okay|sure|bet|say less|cool|alright)\b/],
  ['no', /^(no|nah|nope|never)\b/],
];

const LINES = {
  mum: {
    greet: ['Hello love. Have you eaten?', 'Hiya! How is uni?', 'Oh hello, you remembered your mum 😄'],
    how: ['I am fine, thank God. Your dad says hi.', 'We are all well. Focus on your books.', 'Fine. Just missing you at home.'],
    club: ['Club?? Is that what I am paying for?', 'Be home before 2am. And no strangers 👀', 'Hmm. Read your books first.'],
    uni: ['Good. Make sure you get a First.', 'Go to every lecture. Every single one.', 'Your cousin got a 2:1. You can do better 😉'],
    food: ['Cook proper food, not just noodles.', 'I will make your favourite when you come home.', 'Eat vegetables. I am serious.'],
    money: ['Budget, love. Budget.', 'Again? What happened to the loan?', 'Spend wisely. Money does not grow on trees.'],
    love: ['I love you too ❤️', 'Miss you more. Call me Sunday.', '❤️❤️❤️'],
    sad: ['Call me any time. You are not alone ❤️', 'Rest, eat, and pray. It will be fine.', 'Come home for the weekend if you need to.'],
    thanks: ['Anything for you.', "That's what mums are for ❤️"],
    bye: ['Goodnight. Lock your door.', 'Bye my dear. Sleep early!'],
    lol: ['😂 You and your jokes.', 'Hahaha. Silly child.'],
    football: ['Your dad was shouting at the TV again 😂'],
    music: ['Turn it down when you study!'],
    degesh: ['Your brand is looking good! Everyone at church asked about it 😄'],
    yes: ['Good.', 'Okay my dear.'],
    no: ['Hmm. Okay.', "Don't 'no' me 😂"],
    default: ['Okay. Focus on your studies.', 'I hear you. Eat well.', 'Hmm. Call me when you are free.', 'Love you lots.'],
  },
  flat: {
    greet: ['Yooo', 'Wagwan', 'Hey flatmate 👋'],
    how: ['Surviving. Kitchen is a crime scene tho', 'Chilling in my room', 'Dead tired. Lecture at 9 tomorrow 💀'],
    club: ['Say less. Peckham Social or The Shed?', "I'm down. Pre-drinks at ours first", 'Warehouse 9 is mad on Fridays'],
    uni: ["Don't remind me 😩", 'Library later? I need to grind', 'I have not started my essay 💀'],
    food: ['Someone cook pls 🙏', 'Pie & Mash in town is elite', "I'm making pasta, want some?"],
    money: ['Same. Loan day can\'t come soon enough', 'Broke gang 🤝', 'The SU bar is cheap tonight'],
    love: ['Ew 😂', 'Who is it?? Spill', 'Ayyy'],
    sad: ['Come chill in the kitchen, we\'ve got snacks', 'Big hug. Movie night later?', 'Uni is a lot. We got you'],
    thanks: ['Np', 'Anytime'],
    bye: ['Night', 'Laters'],
    lol: ['😂😂😂', 'LMAO', '💀💀'],
    football: ['Five-a-side Thursday?', 'FIFA tonight, loser washes up'],
    music: ['Send me the playlist', 'Turn it up!!', 'Amapiano all night 🔥'],
    degesh: ['That DEGESH drop is hard ngl', 'Lend me your tracksuit for tonight?'],
    yes: ['Bet', 'Say less', '👍'],
    no: ['Fair', 'Boring 😂'],
    default: ['Lol okay', 'Facts', 'Real', 'Hmm', 'Who left the bins out 👀'],
  },
  friend: {
    greet: ['Yo!', 'Heyyy', 'Wagwan 👋', 'Hiya!'],
    how: ['All good, you?', 'Tired but blessed', 'Just got out of a lecture'],
    club: ['Tonight? Peckham Social is where it\'s at 🔥', "I'm down. Notting Hill Yard, 11?", 'Only if you\'re buying the first round 😂', "Soho Jazz Cellar if you want chill vibes"],
    uni: ['I need the notes too 😭', 'Library at 2?', "That module is killing me", 'Deadline is Friday right??'],
    food: ['Canteen?', 'Chicken shop in town, let\'s go', 'Starving tbh'],
    money: ['I\'m skint too', 'Pick up shifts at the café', 'Do FoodDash deliveries, good money'],
    love: ['Ayy 😏', "Who you texting like that 👀", '❤️'],
    sad: ["You'll be fine, we're all in it together", 'Come out tonight, it\'ll help', "Want to grab food and talk?"],
    thanks: ['No worries', 'Anytime fam'],
    bye: ['Laters!', 'See you tomorrow', 'Night 🌙'],
    lol: ['😂😂', 'Stoppp 💀', 'LOL'],
    football: ['Five-a-side on the pitch later?', 'You watching the match?'],
    music: ['Send it!', 'That tune is hard 🔥', 'Have you heard the new Amapiano?'],
    degesh: ['Your DEGESH fit is clean', 'Where can I cop one?'],
    yes: ['Bet', 'Cool cool', 'Say less'],
    no: ['Ah okay', 'Fair enough'],
    default: ['Lol true', 'Haha', 'Facts', 'Wait what 😂', 'Fr', 'I hear you'],
  },
  partner: {
    greet: ['Hey you 😊', 'Hiii ❤️', 'There you are'],
    how: ['Better now you texted', 'Missing you', 'Good! Long day though'],
    club: ['Only if we dance together 💃', 'Peckham Social tonight? 😍', 'Jazz bar date? 🎷'],
    uni: ['You\'re so smart, you\'ll smash it', 'Study date at the library?', 'Don\'t stress, I believe in you'],
    food: ['Dinner date? 🍝', 'I\'ll cook for you', 'Wok This Way?'],
    money: ['Don\'t worry about it, I\'ll pay this time', 'Free date: park walk?'],
    love: ['Love you too ❤️', 'Miss you more 😘', '🥰🥰'],
    sad: ['Come here, big hug 🤗', 'I\'m always here for you', 'Want me to come over?'],
    thanks: ['Always ❤️'],
    bye: ['Night night 😘', 'Sweet dreams ❤️'],
    lol: ['You\'re so silly 😂', 'Hahaha'],
    football: ['Ugh football again 😂'],
    music: ['Send me a song that reminds you of me 🎶'],
    degesh: ['You look so good in that fit 😍'],
    yes: ['Yay 😊', 'Perfect'],
    no: ['Oh 🥺', 'Okay...'],
    default: ['😊', 'Aww', 'Tell me more', 'Haha okay', '❤️'],
  },
};

export const VN_REPLIES = {
  mum: ['I listened. Your voice sounds tired, sleep early!', 'Ah, it is good to hear your voice ❤️', 'Speak louder next time 😂'],
  flat: ['Bro why is it so loud 😂', "Can't hear you over the kitchen", 'LOL the background noise'],
  friend: ['Hahaha your voice notes are elite 😂', 'Say less, I\'m coming', 'Facts', 'Why you whispering 💀'],
  partner: ['I could listen to your voice all day 🥰', 'Aww ❤️', 'Send another one 😊'],
};

export const SNAP_REPLIES = {
  mum: ['You look thin. Are you eating?', 'Beautiful! Send more pictures ❤️', 'Where is this place?'],
  flat: ['😂😂 the angle', 'Clean pic', 'Is that the club?? Why wasn\'t I invited'],
  friend: ['🔥🔥', 'Hard', 'Post that on Campusgram fr', 'The fit 😮‍💨'],
  partner: ['You look amazing 😍', 'Save that one ❤️', 'Mine 🥰'],
};

/** The topic of what you typed, for effects (null if nothing matched). */
export function topicOf(text) {
  const t = String(text).toLowerCase();
  for (const [k, re] of TOPICS) if (re.test(t)) return k;
  return t.trim().endsWith('?') ? 'question' : null;
}

export function kindOf(thread) {
  if (thread === 'mum') return 'mum';
  if (thread === 'flat') return 'flat';
  if (thread === 'partner') return 'partner';
  return 'friend';
}

export function npcReply(thread, text) {
  const L = LINES[kindOf(thread)];
  const topic = topicOf(text);
  if (topic === 'question') return pick(['Good question 🤔', "Not sure tbh", 'Ask me later', 'Hmm maybe?']);
  return pick(L[topic] || L.default);
}
export const vnReply = thread => pick(VN_REPLIES[kindOf(thread)]);
export const snapReply = thread => pick(SNAP_REPLIES[kindOf(thread)]);
