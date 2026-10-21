// Applying to uni, Freshers style: pick a London university and a course, get a decision,
// accept your offer, then do online enrolment and get your (in-game) student card.

// Real London universities you can pick in the game. Entry points are rough typical offers, for gameplay only.
// Freshers isn't affiliated with any of them: offer letters and ID cards in the game say so clearly.
export const UNIS = [
  { id: 'uwl', name: 'University of West London', short: 'UWL', area: 'Ealing, West London', colour: '#1f4fd1', colour2: '#0b1a6b', tariff: 104,
    vibe: 'Right on your doorstep in Ealing. Practical courses, strong on nursing, cyber and business.', courses: ['general', 'cyber', 'business', 'computing', 'nursing', 'law'], perk: 'Campus next to the Tube' },
  { id: 'brunel', name: 'Brunel University London', short: 'BUL', area: 'Uxbridge, West London', colour: '#2b2f6b', colour2: '#14173a', tariff: 120,
    vibe: 'A big leafy campus with everything on site. Known for placements and sport.', courses: ['computing', 'cyber', 'business', 'law', 'nursing'], perk: 'Placement year' },
  { id: 'westminster', name: 'University of Westminster', short: 'UoW', area: 'Regent Street, Central London', colour: '#3a3a8c', colour2: '#17173d', tariff: 112,
    vibe: 'Right in the West End. Media, law, computing and business with London on the doorstep.', courses: ['computing', 'cyber', 'business', 'law', 'general'], perk: 'Central London' },
  { id: 'qmul', name: 'Queen Mary University of London', short: 'QMUL', area: 'Mile End, East London', colour: '#0b5d8c', colour2: '#052c43', tariff: 136,
    vibe: 'A campus by the canal in the East End. Research-heavy, diverse and friendly.', courses: ['law', 'computing', 'business'], perk: 'Russell Group' },
  { id: 'kcl', name: "King's College London", short: 'KCL', area: 'Strand, by the Thames', colour: '#7a1f2b', colour2: '#3a0d14', tariff: 144,
    vibe: 'Historic campuses along the river. Top for law and nursing.', courses: ['law', 'nursing', 'business', 'computing'], perk: 'Russell Group' },
  { id: 'ucl', name: 'University College London', short: 'UCL', area: 'Bloomsbury, Central London', colour: '#4b2a6b', colour2: '#22122f', tariff: 152,
    vibe: 'One of the best in the world. Very competitive, very central.', courses: ['law', 'computing', 'business'], perk: 'World top 10' },
  { id: 'lse', name: 'London School of Economics', short: 'LSE', area: 'Holborn, Central London', colour: '#8c1f3a', colour2: '#3d0d19', tariff: 152,
    vibe: 'Economics, politics, law and business. Your coursemates will run the City one day.', courses: ['business', 'law'], perk: 'City careers' },
  { id: 'imperial', name: 'Imperial College London', short: 'ICL', area: 'South Kensington', colour: '#0f3d5c', colour2: '#06192a', tariff: 160,
    vibe: 'Science, engineering and computing at the very top level. Next to the museums.', courses: ['computing', 'cyber', 'business'], perk: 'Tech and science' },
  { id: 'greenwich', name: 'University of Greenwich', short: 'UoG', area: 'Greenwich, by the river', colour: '#3d2a6b', colour2: '#1a1030', tariff: 112,
    vibe: 'A stunning riverside campus in old naval buildings. Business, computing, nursing.', courses: ['business', 'computing', 'cyber', 'nursing', 'law', 'general'], perk: 'Riverside campus' },
  { id: 'kingston', name: 'Kingston University', short: 'KU', area: 'Kingston upon Thames', colour: '#1f1f2b', colour2: '#3a3a4d', tariff: 112,
    vibe: 'Creative, career-focused and very welcoming, by the river in south-west London.', courses: ['business', 'computing', 'cyber', 'nursing', 'law', 'general'], perk: 'Creative industries' },
  { id: 'middlesex', name: 'Middlesex University', short: 'MDX', area: 'Hendon, North London', colour: '#8c1f1f', colour2: '#3d0d0d', tariff: 104,
    vibe: 'A very international campus with practical, career-ready courses.', courses: ['business', 'computing', 'cyber', 'nursing', 'law', 'general'], perk: 'Very international' },
  { id: 'goldsmiths', name: 'Goldsmiths, University of London', short: 'GUL', area: 'New Cross, South London', colour: '#2b4a2b', colour2: '#132313', tariff: 120,
    vibe: 'Creative, arty and political, with a great music scene.', courses: ['computing', 'business', 'general'], perk: 'Arts and music' },
];

/** Old in-game saves used made-up universities: map them onto real ones. */
const LEGACY = { ebu: 'uwl', royalhyde: 'lse', thameside: 'kcl', shoreditch: 'qmul', westway: 'westminster' };

export const GRADES = [
  { id: 'aaa', label: 'A-levels A*AA', points: 152 },
  { id: 'aab', label: 'A-levels AAB', points: 136 },
  { id: 'abb', label: 'A-levels ABB', points: 128 },
  { id: 'bbc', label: 'A-levels BBC', points: 112 },
  { id: 'ccc', label: 'A-levels CCC', points: 96 },
  { id: 'btec', label: 'BTEC DDM', points: 128 },
  { id: 'access', label: 'Access to HE (Distinction)', points: 120 },
  { id: 'intl', label: 'International qualifications', points: 120 },
];

export const STATEMENTS = [
  { id: 'passion', text: '"Ever since I was young, I have been fascinated by..."', note: 'Classic. Admissions tutors have read it 4,000 times.', bonus: { grades: 2 } },
  { id: 'hustle', text: '"I run a small business and I want to learn to grow it properly."', note: 'Shows drive. You start with a bit more Rep.', bonus: { rep: 4 } },
  { id: 'honest', text: '"I want a degree, a good job, and to enjoy London while I do it."', note: 'Refreshingly honest. You start less stressed.', bonus: { stress: -5 } },
];

export const STAGES = ['Applying to uni (Year 12/13 or college)', 'At uni now', 'Graduated', 'Just here for the game'];
/** Suggestions for "your real uni (optional)". Free text is fine too. */
export const REAL_UNI_HINTS = ['University of West London', 'Brunel University London', "King's College London", 'University College London', 'Imperial College London', 'Queen Mary University of London', 'University of Westminster', 'London Metropolitan University', 'University of East London', 'Middlesex University', 'University of Greenwich', 'Kingston University', 'London South Bank University', 'Goldsmiths, University of London', 'City St George\'s, University of London', 'Royal Holloway', 'University of the Arts London', 'SOAS University of London', 'LSE'];

export const uniById = id => UNIS.find(u => u.id === (LEGACY[id] || id)) || UNIS[0];

/** The admissions decision for an application. */
export function decide(uni, points) {
  if (points >= uni.tariff + 16) return { type: 'unconditional', title: 'Unconditional offer', line: 'Your grades are well above our entry requirements.' };
  if (points >= uni.tariff) return { type: 'met', title: 'Conditional offer: conditions met', line: `You met the entry requirement of ${uni.tariff} UCAS points.` };
  if (points >= uni.tariff - 24) return { type: 'clearing', title: 'Place confirmed through Clearing', line: `You were a little under ${uni.tariff} points, but we have places left and liked your personal statement.` };
  return { type: 'foundation', title: 'Offer: Foundation year + degree', line: `Our entry requirement is ${uni.tariff} points, so we're offering you a foundation year first. It's built into this game, so you start straight away.` };
}

export function studentNumber(name, uniId) {
  let h = 7;
  for (const c of (name || '') + uniId + Date.now()) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return `26${String(h % 1000000).padStart(6, '0')}`;
}
