// Courses: pick one when you start. Each course renames the five timetable modules, the
// coursework, the exams and the library books, and brings its own lecture slides.
import { ASSIGNMENTS, BOOKS, EXAMS, LECTURES, LECTURE_CONTENT } from './data.js';

const BASE = ['Intro to Uni Life', 'Academic Writing', 'Group Project Lab', 'Statistics', 'Seminar'];
const set = (slides, q, a) => [{ slides, q, a }];

export const COURSES = [
  { id: 'general', name: 'Undecided (general studies)', icon: '🎓', modules: BASE, assign: null, books: null, content: null },
  {
    id: 'cyber', name: 'Cybersecurity', icon: '🛡️',
    modules: ['Intro to Cybersecurity', 'Networks & Protocols', 'Ethical Hacking Lab', 'Cryptography', 'Security Seminar'],
    assign: { essay: 'Network design report', group: 'Pen-test team report', stats: 'Crypto problem sheet', log: 'Security incident log' },
    books: ['Hacking: The Basics', 'TCP/IP Illustrated (abridged)', 'Applied Cryptography for Students', 'Ciphers and Keys', 'Red Team, Blue Team', 'Your First SOC Shift'],
    content: {
      0: set(['The CIA triad: Confidentiality, Integrity, Availability', 'Threat + vulnerability = risk', 'Strong passwords and MFA stop most attacks'], 'What does the A in the CIA triad stand for?', ['Availability', 'Authentication', 'Antivirus']),
      1: set(['The OSI model has 7 layers', 'TCP is reliable, UDP is fast', 'HTTPS runs on port 443'], 'Which port does HTTPS use by default?', ['443', '80', '22']),
      2: set(['Always get written permission first', 'Recon, scanning, exploitation, reporting', 'Write up everything you find'], 'What do you need before testing someone\'s system?', ['Written permission', 'A black hoodie', 'A faster laptop']),
      3: set(['Symmetric: one shared key (AES)', 'Asymmetric: public + private keys (RSA)', 'Hashes are one-way (SHA-256)'], 'Which of these is a hashing algorithm?', ['SHA-256', 'AES', 'RSA']),
      4: set(['Phishing is still the No.1 way in', 'Check the sender, hover over links', 'Report it, don\'t click it'], 'Best response to a suspicious email?', ['Report it and don\'t click', 'Reply and ask if it\'s real', 'Forward it to your flat']),
    },
  },
  {
    id: 'business', name: 'Business & Management', icon: '💼',
    modules: ['Intro to Business', 'Marketing', 'Startup Lab', 'Accounting', 'Business Seminar'],
    assign: { essay: 'Marketing plan', group: 'Startup pitch deck', stats: 'Accounts worksheet', log: 'SWOT analysis' },
    books: ['Business Basics', 'Marketing in a Week', 'Brand It', 'Accounting Made Easy', 'Lean Startup Notes', 'Numbers for Founders'],
    content: {
      0: set(['SWOT: Strengths, Weaknesses, Opportunities, Threats', 'Know your customer', 'Cash is king'], 'What does the W in SWOT stand for?', ['Weaknesses', 'Wins', 'Wages']),
      1: set(['The 4 Ps: Product, Price, Place, Promotion', 'Know who you\'re selling to', 'A brand is a promise'], 'Which of these is one of the 4 Ps?', ['Price', 'Profit', 'People-watching']),
      2: set(['Start with an MVP: minimum viable product', 'Test it with real customers', 'Pivot or persevere'], 'What is an MVP?', ['A minimum viable product', 'Most valuable player', 'A marketing video plan']),
      3: set(['Profit = revenue minus costs', 'Cash flow is not the same as profit', 'Keep every receipt'], 'Revenue £500, costs £300. Profit?', ['£200', '£800', '£300']),
      4: set(['Most startups fail from running out of cash', 'Watch your burn rate', 'Get paid upfront where you can'], 'Why do most startups fail?', ['They run out of cash', 'Bad logos', 'Too many customers']),
    },
  },
  {
    id: 'law', name: 'Law (LLB)', icon: '⚖️',
    modules: ['Legal Foundations', 'Contract Law', 'Moot Court Lab', 'Criminal Law', 'Law Seminar'],
    assign: { essay: 'Contract problem question', group: 'Moot court skeleton argument', stats: 'Criminal law case notes', log: 'Legal research log' },
    books: ['Learning the Law', 'Contract Law Concentrate', 'Cases and Materials on Contract', 'Criminal Law Revision', 'How to Moot', 'The English Legal System'],
    content: {
      0: set(['Law comes from statute and case law', 'Precedent: courts follow higher courts', 'Parliament makes Acts'], 'Where does UK law mainly come from?', ['Statute and case law', 'Social media', 'Your landlord']),
      1: set(['A contract needs offer and acceptance', 'Plus consideration and intention', 'An advert is usually an invitation to treat'], 'A shop price tag is usually...', ['An invitation to treat', 'A binding offer', 'A gift']),
      2: set(['Structure: issue, rule, application, conclusion', 'Address the judge as "My Lord / My Lady"', 'Answer the question asked'], 'What does IRAC stand for?', ['Issue, Rule, Application, Conclusion', 'Ideas, Research, Argue, Close', 'It\'s Really Actually Complicated']),
      3: set(['A crime needs actus reus (the act)', 'and mens rea (the guilty mind)', 'Both must happen together'], 'What is mens rea?', ['The guilty mind', 'The guilty act', 'A Latin court']),
      4: set(['Courts are bound by precedent', 'The Supreme Court can depart from its own decisions', 'Distinguish the facts'], 'Which is the highest court in the UK?', ['The Supreme Court', 'The Crown Court', 'The SU Court']),
    },
  },
  {
    id: 'nursing', name: 'Nursing (Adult)', icon: '🩺',
    modules: ['Foundations of Nursing', 'Anatomy & Physiology', 'Clinical Skills Lab', 'Pharmacology', 'Nursing Seminar'],
    assign: { essay: 'Anatomy essay', group: 'Clinical skills group log', stats: 'Drug calculations sheet', log: 'Placement reflection' },
    books: ['Foundations of Nursing Practice', 'Anatomy Colouring Book', 'Ross and Wilson Notes', 'Drug Calculations for Nurses', 'Clinical Skills Pocket Guide', 'Reflective Practice'],
    content: {
      0: set(['The 6 Cs: care, compassion, competence', 'communication, courage, commitment', 'Patients come first'], 'Which is one of the 6 Cs of nursing?', ['Compassion', 'Coffee', 'Cleaning']),
      1: set(['The heart has four chambers', 'Two atria, two ventricles', 'The left ventricle pumps to the body'], 'How many chambers does the heart have?', ['Four', 'Two', 'Six']),
      2: set(['Hand hygiene: before and after every patient', 'Check the patient\'s ID band', 'Explain before you touch'], 'When should you clean your hands?', ['Before and after every patient', 'Once a shift', 'Only if they look dirty']),
      3: set(['The 5 rights of medicine:', 'patient, drug, dose, route, time', 'Always double-check calculations'], 'Which is one of the 5 rights?', ['The right dose', 'The right price', 'The right ward']),
      4: set(['NEWS2 scores warn you a patient is getting worse', 'Escalate early', 'Document everything'], 'A patient\'s NEWS2 score jumps. You...', ['Escalate it straight away', 'Wait and see', 'Go on break']),
    },
  },
  {
    id: 'computing', name: 'Computer Science', icon: '💻',
    modules: ['Intro to Programming', 'Web Development', 'Software Team Lab', 'Data Structures', 'Computing Seminar'],
    assign: { essay: 'Build a web page', group: 'Team software project', stats: 'Algorithms worksheet', log: 'Coding journal' },
    books: ['Learn to Code in a Weekend', 'HTML & CSS Simply', 'JavaScript for Humans', 'Algorithms Unlocked', 'Git in Practice', 'Clean Code Notes'],
    content: {
      0: set(['Variables store values', 'Loops repeat things', 'Functions stop you repeating yourself'], 'What does a loop do?', ['Repeats code', 'Deletes code', 'Saves your file']),
      1: set(['HTML is structure', 'CSS is style', 'JavaScript is behaviour'], 'Which language styles a web page?', ['CSS', 'HTML', 'SQL']),
      2: set(['Use Git for every project', 'Small commits, clear messages', 'Review each other\'s code'], 'What is Git for?', ['Version control', 'Video calls', 'Gaming']),
      3: set(['Arrays: fast to read by index', 'Linked lists: fast to insert', 'Big O tells you how it scales'], 'Which is fastest to read by index?', ['An array', 'A linked list', 'A queue at the canteen']),
      4: set(['AI is powerful, and can be biased', 'Check where the data came from', 'Humans stay accountable'], 'Who is responsible for an AI system\'s decisions?', ['The humans who build and use it', 'Nobody', 'The AI itself']),
    },
  },
];

// Keep the original names so switching course (new game) always starts from the same base.
LECTURES.forEach(l => { l.base ??= l.module; });
ASSIGNMENTS.forEach(a => { a.baseModule ??= a.module; a.baseTitle ??= a.title; });
EXAMS.forEach(e => { e.base ??= e.module; });
BOOKS.forEach(b => { b.baseModule ??= b.module; b.baseTitle ??= b.title; });
const BASE_CONTENT = { ...LECTURE_CONTENT };

export function applyCourse(id) {
  const c = COURSES.find(x => x.id === id) || COURSES[0];
  const name = base => c.modules[BASE.indexOf(base)] || base;
  LECTURES.forEach(l => { l.module = name(l.base); });
  EXAMS.forEach(e => { e.module = name(e.base); });
  ASSIGNMENTS.forEach(a => { a.module = name(a.baseModule); a.title = c.assign?.[a.id] || a.baseTitle; });
  BOOKS.forEach((b, i) => { b.module = name(b.baseModule); b.title = c.books?.[i] || b.baseTitle; });
  for (const k of Object.keys(LECTURE_CONTENT)) delete LECTURE_CONTENT[k];
  BASE.forEach((base, i) => { LECTURE_CONTENT[name(base)] = c.content?.[i] || BASE_CONTENT[base]; });
  return c;
}
