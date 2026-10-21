// Applying to uni, Freshers style: pick a (fictional) London university and a course, get a
// decision, accept your offer, then do online enrolment and get your student ID card.
// The universities are made up so the game never looks like a real university's official app.

export const UNIS = [
  { id: 'ebu', name: 'Ealing Broadway University', short: 'EBU', area: 'Ealing, West London', colour: '#2747ff', colour2: '#0b1a6b', tariff: 104,
    vibe: 'Friendly, practical degrees, big on placements. Your campus is right by the Tube.', courses: ['general', 'cyber', 'business', 'computing', 'nursing', 'law'], perk: 'Placement year option' },
  { id: 'royalhyde', name: 'Royal Hyde University', short: 'RHU', area: 'Hyde Park, Central London', colour: '#6b1f3a', colour2: '#2a0b17', tariff: 144,
    vibe: 'Old, posh and very competitive. Gowns at dinner. Grads land the top jobs.', courses: ['law', 'business', 'computing'], perk: 'Top graduate jobs' },
  { id: 'thameside', name: 'Thameside University London', short: 'TUL', area: 'South Bank, by the river', colour: '#0f6e6a', colour2: '#06302e', tariff: 120,
    vibe: 'Business, law and health by the river. Strong links with London firms and hospitals.', courses: ['business', 'law', 'nursing', 'general'], perk: 'City internships' },
  { id: 'shoreditch', name: 'Shoreditch Institute of Technology', short: 'SIT', area: 'Shoreditch, East London', colour: '#121214', colour2: '#3a3a3a', tariff: 128,
    vibe: 'Startups, coding and hackathons. Half your lecturers run their own companies.', courses: ['computing', 'cyber', 'business'], perk: 'Startup incubator' },
  { id: 'westway', name: 'University of the Westway', short: 'UoW', area: 'White City, West London', colour: '#d0402a', colour2: '#5a160c', tariff: 96,
    vibe: 'Creative, diverse and fun. Brilliant SU, great nights out, lots of first-in-family students.', courses: ['general', 'business', 'computing', 'nursing'], perk: 'Best SU in London' },
];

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

export const uniById = id => UNIS.find(u => u.id === id) || UNIS[0];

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
