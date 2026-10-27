// Keeping chat friendly: a swear/slur filter, no links or phone numbers (to protect younger players),
// mute lists, the age check (13+) and the analytics choice. Everything stays on this device except reports.
// PREFIX words are caught at the start of any word ("fuckboy"); EXACT words only on their own,
// so "Pakistan", "Essex", "Dickens" and "Scunthorpe" stay untouched.
const PREFIX = ['fuck', 'fuk', 'fck', 'fack', 'fvck', 'phuck', 'fuq', 'motherfuck', 'shit', 'cunt', 'bitch', 'wank', 'twat', 'nigg', 'fagg', 'retard', 'slut', 'whore', 'bollock', 'arsehole', 'asshole', 'tranny', 'porn'];
const EXACT = ['dick', 'dicks', 'cock', 'cocks', 'pussy', 'fag', 'fags', 'paki', 'pakis', 'chink', 'chinks', 'kike', 'spastic', 'nonce', 'nude', 'nudes', 'sex', 'sexy', 'rape', 'raped', 'kys', 'prick', 'pricks', 'bastard', 'bastards', 'kill yourself'];
const BAD = [...PREFIX, ...EXACT];
const norm = s => String(s).toLowerCase().replace(/[@4]/g, 'a').replace(/[3]/g, 'e').replace(/[1!|]/g, 'i').replace(/[0]/g, 'o').replace(/[$5]/g, 's').replace(/[7]/g, 't');
const BAD_RE = new RegExp(`(^|[^a-z])((?:${PREFIX.join('|')})[a-z]*|(?:${EXACT.map(w => w.replace(/ /g, '\\s*')).join('|')})(?![a-z]))`, 'gi');
const LINK_RE = /\b(https?:\/\/|www\.)\S+|\b[\w-]+\.(com|co\.uk|net|org|io|gg|app|tv|me|xyz|ly)\b\S*/gi;
const PHONE_RE = /(\+?\d[\d\s-]{8,}\d)/g;
const HANDLE_RE = /(snap(chat)?|insta(gram)?|tiktok|discord|whats ?app|telegram)\s*[:@-]?\s*@?\w+/gi;

/** Clean a chat message: swears masked, links/phone numbers/social handles removed. */
export function cleanText(t) {
  let s = String(t || '').slice(0, 120);
  s = s.replace(LINK_RE, '[link removed]').replace(PHONE_RE, '[number removed]').replace(HANDLE_RE, '[removed]');
  // mask bad words, checking a leetspeak-normalised copy so "f4ck" etc. are caught
  const n = norm(s);
  let out = '', last = 0, m;
  BAD_RE.lastIndex = 0;
  while ((m = BAD_RE.exec(n))) {
    const start = m.index + m[1].length, end = m.index + m[0].length;
    out += s.slice(last, start) + s[start] + '*'.repeat(Math.max(1, end - start - 1));
    last = end;
  }
  return out + s.slice(last);
}
/** True if a username / character name isn't allowed. */
export function badName(name) {
  const n = norm(name);
  if (new RegExp(BAD_RE.source, 'i').test(n.replace(/[_\-.]/g, ' '))) return true;
  const squashed = n.replace(/[^a-z]/g, '');
  return PREFIX.some(w => squashed.startsWith(w) || squashed.endsWith(w));
}

// ---------- mute list (per device) ----------
const MKEY = 'freshers_muted_players';
const read = () => { try { return JSON.parse(localStorage.getItem(MKEY) || '[]'); } catch { return []; } };
export const isMutedPlayer = name => read().includes(String(name).toLowerCase());
export function mutePlayer(name, on = true) {
  const l = new Set(read()); const k = String(name).toLowerCase();
  if (on) l.add(k); else l.delete(k);
  try { localStorage.setItem(MKEY, JSON.stringify([...l])); } catch { /* ignore */ }
}

// ---------- age check + analytics choice ----------
export const ageOk = () => { try { return localStorage.getItem('freshers_age_ok') === '1'; } catch { return false; } };
export const setAgeOk = () => { try { localStorage.setItem('freshers_age_ok', '1'); } catch { /* ignore */ } };
export const analyticsChoice = () => { try { return localStorage.getItem('freshers_analytics'); } catch { return null; } }; // '1', '0' or null
export const setAnalytics = on => { try { localStorage.setItem('freshers_analytics', on ? '1' : '0'); } catch { /* ignore */ } };
