// Reasons to come back: a daily login streak, a different event every real-world week, and the Uni League.
export const WEEKLY = [
  { id: 'jobs', icon: '💼', name: 'Double Shift Week', blurb: 'Every shift pays a £10 bonus this week.' },
  { id: 'society', icon: '🤝', name: 'Society Week', blurb: '+2 Rep every time you hang out at the SU or join a society.' },
  { id: 'study', icon: '📚', name: 'Study Sprint', blurb: '+1 extra Grades for every library session, coursework and revision.' },
  { id: 'clubs', icon: '🪩', name: 'Club Week', blurb: '+2 Rep for every night out.' },
  { id: 'league', icon: '🏆', name: 'Uni League Week', blurb: 'Your Uni League points count double. Which London uni takes it?' },
];
const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export function isoWeek(d = new Date()) {
  const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const day = t.getUTCDay() || 7; t.setUTCDate(t.getUTCDate() + 4 - day);
  const y = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
  return { year: t.getUTCFullYear(), week: Math.ceil(((t - y) / 86400000 + 1) / 7) };
}
export function thisWeek() { const w = isoWeek(); return { ...WEEKLY[w.week % WEEKLY.length], key: `${w.year}-W${w.week}` }; }
/** £ reward (pence) for each day of a 7-day streak; day 7 also gives Rep. */
export const STREAK_PAY = [1000, 1500, 2000, 2500, 3000, 4000, 7500];

/** Call once a session. Returns null if already claimed today, else { streak, pay, rep }. Mutates s.flags.daily. */
export function checkDaily(s) {
  const today = dayKey(), y = new Date(); y.setDate(y.getDate() - 1);
  const d = (s.flags.daily ||= { last: null, streak: 0 });
  if (d.last === today) return null;
  d.streak = d.last === dayKey(y) ? (d.streak % 7) + 1 : 1;
  d.last = today;
  const pay = STREAK_PAY[d.streak - 1];
  return { streak: d.streak, pay, rep: d.streak === 7 ? 5 : 0 };
}
/** Uni League points for this save: Rep, Grades, missions and days survived. */
export function leagueScore(s, week) {
  const base = (s.stats.rep || 0) * 3 + (s.stats.grades || 0) + (s.mission?.i || 0) * 25 + (s.day || 0) * 2;
  return Math.round(base * (week?.id === 'league' ? 2 : 1));
}
