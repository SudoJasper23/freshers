// All game content in one place: places, activities, missions, outfits, businesses.
// Designers edit this file; systems read it. Money is always in pence.

export const VERSION = 'v4.3 web playtest';

// ---------- look ----------
export const SKIN_TONES = ['#4d3020', '#734a30', '#946645', '#b8855c', '#ddb08f', '#f2cdb0'];
export const HAIR_COLOURS = ['#141010', '#4d2e14', '#bf8c40', '#80191a', '#d9d9d9'];
export const HAIR_STYLES = ['Short', 'Afro', 'Long', 'Buzz', 'Braids', 'Bun'];

// Everything DEGESH sells. cat: track | hoodie | tee (your top), cap, shoes.
export const OUTFITS = [
  { id: 'royal', cat: 'track', name: 'DEGESH Royal Blue tracksuit', suit: '#1a38d9', piping: '#ffffff', price: 0, rep: 0 },
  { id: 'supporter', cat: 'track', name: 'DEGESH Gold Supporter tracksuit', suit: '#d4a514', piping: '#121214', price: 0, rep: 8, secret: true },
  { id: 'black', cat: 'track', name: 'DEGESH Jet Black tracksuit', suit: '#121214', piping: '#ffffff', price: 3500, rep: 3 },
  { id: 'cream', cat: 'track', name: 'DEGESH Cream tracksuit', suit: '#ede3cc', piping: '#262626', price: 4500, rep: 4 },
  { id: 'forest', cat: 'track', name: 'DEGESH Forest tracksuit', suit: '#215933', piping: '#f2d966', price: 5000, rep: 5 },
  { id: 'red', cat: 'track', name: 'DEGESH Red Drop (limited)', suit: '#b8141a', piping: '#ffffff', price: 8000, rep: 8 },
  { id: 'hd-black', cat: 'hoodie', name: 'DEGESH Hoodie, Black', suit: '#18181b', piping: '#ffcf3d', price: 2800, rep: 2 },
  { id: 'hd-grey', cat: 'hoodie', name: 'DEGESH Hoodie, Grey Marl', suit: '#8f949c', piping: '#1a38d9', price: 2800, rep: 2 },
  { id: 'hd-sand', cat: 'hoodie', name: 'DEGESH Hoodie, Sand', suit: '#c9b48f', piping: '#262626', price: 3000, rep: 3 },
  { id: 'hd-pink', cat: 'hoodie', name: 'DEGESH Hoodie, Bubblegum', suit: '#f2a1c0', piping: '#ffffff', price: 3200, rep: 3 },
  { id: 'tee-white', cat: 'tee', name: 'DEGESH Logo Tee, White', suit: '#f4f4f4', piping: '#1a38d9', price: 1500, rep: 1 },
  { id: 'tee-black', cat: 'tee', name: 'DEGESH Logo Tee, Black', suit: '#141414', piping: '#ffffff', price: 1500, rep: 1 },
  { id: 'tee-blue', cat: 'tee', name: 'DEGESH Royal Tee', suit: '#1a38d9', piping: '#ffffff', price: 1800, rep: 2 },
  { id: 'cap-black', cat: 'cap', name: 'DEGESH Cap, Black', suit: '#111111', price: 1200, rep: 1 },
  { id: 'cap-blue', cat: 'cap', name: 'DEGESH Cap, Royal', suit: '#1a38d9', price: 1200, rep: 1 },
  { id: 'cap-red', cat: 'cap', name: 'DEGESH Cap, Red', suit: '#b8141a', price: 1400, rep: 2 },
  { id: 'tr-white', cat: 'shoes', name: 'Court trainers, White', suit: '#fafafa', price: 4500, rep: 3 },
  { id: 'tr-black', cat: 'shoes', name: 'Triple Black runners', suit: '#151515', price: 5000, rep: 3 },
  { id: 'tr-red', cat: 'shoes', name: 'Runner Red', suit: '#c8102e', price: 5500, rep: 4 },
  { id: 'tr-gold', cat: 'shoes', name: 'DEGESH Gold trainers (limited)', suit: '#e0b030', price: 8500, rep: 6 },
  { id: 'hd-pumpkin', cat: 'hoodie', name: 'DEGESH Pumpkin Hoodie (Halloween drop)', suit: '#e8741c', piping: '#121214', price: 3500, rep: 6, event: 'halloween' },
  { id: 'track-ice', cat: 'track', name: 'DEGESH Ice tracksuit (Winter Ball drop)', suit: '#cfe3f2', piping: '#1a38d9', price: 7000, rep: 9, event: 'winterball' },
  { id: 'tee-summer', cat: 'tee', name: 'DEGESH Sunset Tee (Summer Ball drop)', suit: '#ff7a59', piping: '#ffffff', price: 2500, rep: 5, event: 'summerball' },
  { id: 'cap-fresh', cat: 'cap', name: 'DEGESH Freshers Cap (Freshers Fair drop)', suit: '#39d98a', price: 1000, rep: 3, event: 'freshersfair' },
];
export const SHOP_CATS = [
  { id: 'track', name: 'Tracksuits', icon: '🧥' },
  { id: 'hoodie', name: 'Hoodies', icon: '👕' },
  { id: 'tee', name: 'T-shirts', icon: '👚' },
  { id: 'cap', name: 'Caps', icon: '🧢' },
  { id: 'shoes', name: 'Trainers', icon: '👟' },
];
export const TOP_CATS = ['track', 'hoodie', 'tee'];

export const HOUSING = [
  { id: 'halls', name: 'Student house (shared, 5 rooms)', rent: 14000, sleepStress: -10 },
  { id: 'studio', name: 'Studio flat', rent: 19000, sleepStress: -22, deposit: 15000 },
  { id: 'house', name: 'Shared house with mates', rent: 12000, sleepStress: -16, deposit: 10000 },
];

// ---------- economy rules: every money change goes through these ----------
export const MONEY_RULES = {
  LoanDrop: { income: true, max: 300000, cap: 300000 },
  StorePurchase: { income: true, max: 500000, cap: 1000000 },
  JobWage: { income: true, max: 10000, cap: 20000 },
  HustleProfit: { income: true, max: 15000, cap: 30000 },
  Business: { income: true, max: 20000, cap: 40000 },
  MissionReward: { income: true, max: 20000, cap: 40000 },
  Food: { income: false, max: 2000 },
  Rent: { income: false, max: 100000 },
  Social: { income: false, max: 5000 },
  Fine: { income: false, max: 10000 },
  Shop: { income: false, max: 20000 },
  Grant: { income: true, max: 20000, cap: 20000 },
  Gift: { income: true, max: 5000, cap: 5000 },
  Invest: { income: false, max: 500000 },
  Delivery: { income: true, max: 3000, cap: 25000 },
  Stipend: { income: true, max: 10000, cap: 10000 },
  Advertising: { income: false, max: 30000 },
  Prize: { income: true, max: 5000, cap: 10000 },
  LiveGifts: { income: true, max: 5000, cap: 5000 },
  FamilySupport: { income: true, max: 300000, cap: 300000 },
  Transport: { income: false, max: 5000 },
  Savings: { income: false, max: 1000000 },
  SavingsOut: { income: true, max: 1000000, cap: 100000000 },
  Interest: { income: true, max: 20000, cap: 20000 },
};
export const START_BALANCE = 5000;   // £50 in the account
export const STUDENT_LOAN = 150000;  // £1500 lands on day 1
export const OVERDRAFT = 50000;      // £500 overdraft

// ---------- timetable ----------
// day: 1 = Monday ... 7 = Sunday
export const LECTURES = [
  { day: 1, start: 9, hours: 2, module: 'Intro to Uni Life' },
  { day: 2, start: 11, hours: 2, module: 'Academic Writing' },
  { day: 3, start: 10, hours: 2, module: 'Group Project Lab' },
  { day: 4, start: 14, hours: 2, module: 'Statistics' },
  { day: 5, start: 9, hours: 2, module: 'Seminar' },
];

// ---------- activities ----------
// stats: grades, energy, rep, stress, heat. money: { type, amount } (amount always positive).
export const ACTIVITIES = {
  Lecture: {
    name: 'Attend your lecture', hours: 2, needsLecture: true,
    stats: { grades: 6, energy: -10, stress: 2 }, done: 'You made it to the lecture. Grades +6',
  },
  LibraryStudy: {
    name: 'Study in the library (2h)', hours: 2, open: [8, 23],
    stats: { grades: 3, energy: -10, stress: 4 }, done: 'Two hours of revision. Grades +3',
  },
  SUHangout: {
    name: 'Hang out at the SU bar', hours: 2, open: [12, 24],
    stats: { energy: -8, rep: 6, stress: -10 }, money: { type: 'Social', amount: 1200 },
    done: 'Good night with the flat. Rep +6, Stress -10',
  },
  JoinSociety: {
    name: 'Sign up to a society', hours: 1, open: [12, 20], perDay: 1,
    stats: { rep: 5, stress: -4 }, money: { type: 'Social', amount: 500 },
    done: 'Signed up to the Afrobeats Dance Society. Rep +5',
  },
  Gym: {
    name: 'Work out', hours: 1, open: [6, 22], perDay: 1,
    stats: { energy: -12, rep: 1, stress: -15, hygiene: -20 }, money: { type: 'Shop', amount: 300 },
    done: 'Good session. Stress -15',
  },
  BakeryShift: {
    name: 'Work a bakery shift (4h)', hours: 4, open: [6, 20], perDay: 1,
    stats: { energy: -20, stress: 5, hunger: -10 }, money: { type: 'JobWage', amount: 5000 }, done: 'Shift done. +£50',
  },
  MealDeal: {
    name: 'Grab a meal deal', hours: 0.25, open: [7, 23], perDay: 3,
    stats: { energy: 15, hunger: 35 }, money: { type: 'Food', amount: 400 }, done: 'Meal deal secured. Energy +15',
  },
  PartySupplies: {
    name: 'Buy party supplies', hours: 0.25, open: [8, 23], perDay: 1,
    money: { type: 'Shop', amount: 1500 }, done: 'Crisps, cups and a speaker. Sorted.',
  },
  DegeshShift: {
    name: 'Work a DEGESH pop-up shift (3h)', hours: 3, open: [10, 19], perDay: 1,
    stats: { energy: -15, rep: 4, stress: 3 }, money: { type: 'JobWage', amount: 4000 },
    done: 'Shift at the DEGESH pop-up done. +£40, Rep +4',
  },
  TrainerFlip: {
    name: 'Flip a pair of trainers', hours: 1, open: [10, 20], perDay: 1,
    stats: { rep: 2, stress: 6 }, money: { type: 'HustleProfit', amount: 3500 }, done: 'Sold them on. +£35 profit',
    fail: { chance: 0.25, money: { type: 'Shop', amount: 3000 }, stats: { rep: -4, stress: 10 }, text: 'They were fakes. -£30 and your Rep takes a hit.' },
  },
  HostParty: {
    name: 'Host a flat party', hours: 3, open: [20, 24], perDay: 1,
    stats: { energy: -20, rep: 15, stress: -15, heat: 20, hygiene: -15 }, done: 'The flat party went off. Rep +15, Heat +20',
    fail: { chance: 0.25, stats: { stress: 10, heat: 35 }, text: 'Noise complaint. Security shut it down. Heat +35' },
  },
  PrankRivals: {
    name: 'Prank the rival flat', hours: 0.5, open: [18, 24], perDay: 1,
    stats: { energy: -5, rep: 8, stress: -5, heat: 25 }, done: 'Clingfilmed their kitchen door. Rep +8, Heat +25',
    fail: { chance: 0.3, stats: { rep: -4, stress: 8, heat: 45 }, text: 'Caught in the act. Security have your name. Heat +45' },
  },

  // ---- library ----
  Coursework: {
    name: 'Work on your coursework (2h)', hours: 2, open: [8, 23], needsAssignment: true, tags: ['LibraryStudy'],
    stats: { energy: -10, stress: 5 }, done: 'Coursework session done.',
  },
  Revise: {
    name: 'Revise for exams (2h)', hours: 2, open: [8, 23], needsRevision: true, tags: ['LibraryStudy'],
    stats: { grades: 2, energy: -10, stress: 6 }, done: 'Revision session done. Grades +2',
  },
  LibraryJob: {
    name: 'Library assistant shift (2h)', hours: 2, open: [9, 21], perDay: 1,
    stats: { energy: -8, rep: 1 }, money: { type: 'JobWage', amount: 2800 }, done: 'Shelves stacked. +£28',
  },
  Vending: {
    name: 'Crisps and a fizzy drink', hours: 0.1, perDay: 3,
    stats: { energy: 8, hunger: 15 }, money: { type: 'Food', amount: 180 }, done: 'Clunk. Snack acquired. Energy +8',
  },
  Groceries: {
    name: 'Buy groceries (4 meals)', hours: 0.25, open: [7, 23], perDay: 2, groceries: 4,
    money: { type: 'Food', amount: 800 }, done: 'Pasta, rice, eggs, noodles. 4 meals sorted. Cook them in your flat kitchen.',
  },
  Cook: {
    name: 'Cook a meal in the flat kitchen', hours: 0.75, open: [6, 24], perDay: 3, needsGroceries: true,
    stats: { hunger: 50, energy: 8, stress: -4 }, done: 'Home-cooked pasta. Hunger sorted, and cheaper than the canteen.',
  },
  Shower: {
    name: 'Have a shower', hours: 0.25, perDay: 3,
    stats: { hygiene: 100, stress: -3 }, done: 'Fresh. Hygiene full.',
  },
  Laundry: {
    name: 'Do your laundry (1h)', hours: 1, open: [7, 23], perDay: 1,
    stats: { hygiene: 15, rep: 2 }, money: { type: 'Shop', amount: 300 }, done: 'Clean clothes for the week. Rep +2',
  },
  Tutor: {
    name: 'Meet your personal tutor', hours: 1, open: [13, 16], days: [2, 4], perWeek: 1,
    stats: { grades: 4, stress: -6 }, done: 'Your tutor went through your feedback. Grades +4',
  },
  // ---- by train ----
  TripLondon: {
    name: 'Day out in Central London (6h)', hours: 6, open: [7, 17], perDay: 1, tags: ['Train'],
    stats: { energy: -18, rep: 6, stress: -20, hunger: -15 }, money: { type: 'Social', amount: 1600 },
    done: 'Museums, Oxford Street and a bus selfie. Rep +6, Stress -20',
  },
  VisitHome: {
    name: 'Go home and see Mum (back tomorrow)', hours: 22, open: [8, 18], perWeek: 1, tags: ['Train'],
    stats: { energy: 40, stress: -40, hunger: 100, hygiene: 100 }, money: { type: 'Social', amount: 2500 },
    done: 'Home cooking, clean laundry, and Mum slipped you £40. Stress -40',
  },
  TripBrighton: {
    name: 'Brighton beach day (8h)', hours: 8, open: [7, 14], perDay: 1, tags: ['Train'],
    stats: { energy: -15, rep: 5, stress: -30, hygiene: -10, hunger: -10 }, money: { type: 'Social', amount: 2000 },
    done: 'Chips on the pier and a sunburn. Stress -30',
  },
  InternshipDay: {
    name: 'Internship day in the City (Fri, 7h)', hours: 7, open: [7, 11], days: [5], perWeek: 1, needsFlag: 'internship',
    stats: { energy: -20, rep: 5, stress: 6, grades: 2 }, money: { type: 'JobWage', amount: 9000 },
    done: 'A day in a real office. +£90, Rep +5, and it looks great on your CV.',
  },
  // ---- at home ----
  HomeStudy: {
    name: 'Study at your desk (2h)', hours: 2, perDay: 2, needsDecor: 'lamp',
    stats: { grades: 3, energy: -8, stress: 3 }, done: 'Quiet study under your new lamp. Grades +3',
  },
  PlayGames: {
    name: 'Play games on the console (1h)', hours: 1, perDay: 3, needsDecor: 'console',
    stats: { stress: -15, energy: -3 }, done: 'One more game... Stress -15',
  },
  CityMeal: {
    name: 'Eat in (45min)', hours: 0.75, open: [11, 24], perDay: 2, tags: ['CanteenMeal'],
    stats: { hunger: 60, energy: 10, stress: -4 }, money: { type: 'Food', amount: 900 }, done: 'Proper food. Hunger sorted.',
  },
  ClubDance: {
    name: 'Hit the dance floor (1.5h)', hours: 1.5, night: true, perDay: 2, tags: ['Club'],
    stats: { rep: 7, stress: -12, energy: -15, hygiene: -10 }, done: 'You were the main character on that dance floor. Rep +7',
  },
  ClubDrink: {
    name: 'Get a drink at the bar', hours: 0.25, night: true, perDay: 3,
    stats: { stress: -5, rep: 1, energy: 3 }, money: { type: 'Social', amount: 650 }, done: 'Cold drink, good vibes.',
  },
  RequestSong: {
    name: 'Request a song from the DJ', hours: 0.1, night: true, perDay: 1,
    stats: { rep: 3 }, done: 'The DJ played your tune and the whole club went off. Rep +3',
  },
  WatchTV: {
    name: 'Watch TV on the sofa (1h)', hours: 1, perDay: 3,
    stats: { stress: -10, energy: 2 }, done: 'One more episode... Stress -10',
  },
  BuySIM: {
    name: 'Get a UK SIM card', hours: 0.2, perDay: 1, open: [8, 22],
    stats: { stress: -3 }, money: { type: 'Shop', amount: 1000 }, done: 'New UK number. Calls home are cheaper now 📶',
  },
  OpenBank: {
    name: 'Open a UK bank account (45min)', hours: 0.75, open: [9, 17],
    stats: { stress: -4 }, done: 'Account open. Your debit card arrives in the post.',
  },
  RegisterGP: {
    name: 'Register with a GP (30min)', hours: 0.5, open: [9, 17], perDay: 1,
    stats: { stress: -3 }, done: "You're registered with the campus GP surgery.",
  },
  IntlOffice: {
    name: 'International Office check-in (30min)', hours: 0.5, open: [9, 17], perDay: 1,
    stats: { stress: -6 }, done: 'Visa checked, enrolment confirmed. The team gave you a welcome pack.',
  },
  JoinIntlSoc: {
    name: "Join the International Students' Society", hours: 0.5, perDay: 1,
    stats: { rep: 4, stress: -8 }, done: "You met people from 30 countries. Friday is food night. Rep +4",
  },
  HomeTaste: {
    name: 'Buy a taste of home (world foods aisle)', hours: 0.3, perDay: 1, open: [7, 23], groceries: 1,
    stats: { stress: -6, hunger: 10 }, money: { type: 'Food', amount: 800 }, done: 'Proper food from home. Feels like home already.',
  },
  BigShop: {
    name: 'Weekly big shop (cheaper groceries)', hours: 0.5, open: [7, 23], perDay: 1, groceries: 4,
    stats: { stress: -2 }, money: { type: 'Food', amount: 1800 }, done: 'Fridge full. 4 meals of groceries for £18.',
  },
  ShowMerch: {
    name: 'Buy an official tour tee', hours: 0.2, perDay: 1, open: [19, 24],
    stats: { rep: 3 }, money: { type: 'Shop', amount: 1800 }, done: 'Tour tee secured. Rep +3',
  },
  // ---- canteen ----
  CanteenBreakfast: {
    name: 'Full English breakfast', hours: 0.5, open: [7, 11], perDay: 1, tags: ['CanteenMeal'],
    stats: { energy: 25, stress: -2, hunger: 50 }, money: { type: 'Food', amount: 350 }, done: 'Proper breakfast. Energy +25',
  },
  CanteenLunch: {
    name: 'Hot lunch: fish and chips', hours: 0.5, open: [11, 15], perDay: 1, tags: ['CanteenMeal'],
    stats: { energy: 25, stress: -3, hunger: 55 }, money: { type: 'Food', amount: 450 }, done: 'Friday fish and chips came early. Energy +25',
  },
  CanteenDinner: {
    name: 'Dinner: pasta bake', hours: 0.5, open: [17, 21], perDay: 1, tags: ['CanteenMeal'],
    stats: { energy: 25, stress: -2, hunger: 55 }, money: { type: 'Food', amount: 400 }, done: 'Fed. Energy +25',
  },
  CanteenShift: {
    name: 'Canteen shift (3h)', hours: 3, open: [11, 20], perDay: 1,
    stats: { energy: -15, stress: 4, hunger: 15 }, money: { type: 'JobWage', amount: 4500 }, done: 'Served 200 portions of chips. +£45',
  },
  // ---- student services ----
  Wellbeing: {
    name: 'Talk to the wellbeing team', hours: 1, open: [9, 17], perDay: 1,
    stats: { stress: -25 }, done: 'That helped. Stress -25',
  },
  Careers: {
    name: 'CV workshop with careers', hours: 1, open: [10, 16], perDay: 1,
    stats: { rep: 3, grades: 1, energy: -4 }, done: 'Your CV looks sharp now. Rep +3',
  },
  // ---- sports hall ----
  Football: {
    name: 'Five-a-side football', hours: 1.5, open: [16, 22], perDay: 1,
    stats: { energy: -15, rep: 4, stress: -18, hygiene: -25 }, money: { type: 'Social', amount: 300 }, done: 'Bagged a hat-trick (allegedly). Rep +4, Stress -18',
  },
  TeamTraining: {
    name: 'Train with the uni team', hours: 1.5, open: [7, 10], perDay: 1,
    stats: { energy: -12, rep: 3, stress: -8, hygiene: -20 }, done: 'Early training done. Rep +3',
  },
  SitExam: {
    name: 'Sit your exam (2h)', hours: 2, needsExam: true,
    stats: { energy: -12, stress: 8 }, done: 'Exam done. Pens down.',
  },
  // ---- town (by bus) ----
  TownRestaurant: {
    name: 'Waiter shift at a restaurant (5h incl. bus)', hours: 5, open: [12, 19], perDay: 1, tags: ['Town'],
    stats: { energy: -25, stress: 6 }, money: { type: 'JobWage', amount: 7000 }, done: 'Good tips tonight. +£70',
  },
  Club: {
    name: 'Night out at a club (4h incl. bus)', hours: 4, open: [21, 24], perDay: 1, tags: ['Town'],
    stats: { energy: -25, rep: 12, stress: -15, heat: 5, hygiene: -20 }, money: { type: 'Social', amount: 2500 },
    done: 'What a night. Rep +12',
    fail: { chance: 0.15, money: { type: 'Social', amount: 2000 }, stats: { stress: 8 }, text: 'You lost your card in the club and paid for a taxi home. -£20' },
  },
  Cinema: {
    name: 'Cinema trip (3h incl. bus)', hours: 3, open: [12, 23], perDay: 1, tags: ['Town'],
    stats: { energy: -6, stress: -18, rep: 2 }, money: { type: 'Social', amount: 1100 }, done: 'Good film. Stress -18',
  },
  ChickenShop: {
    name: 'Late-night chicken and chips (1h incl. bus)', hours: 1, open: [18, 24], perDay: 2, tags: ['Town'],
    stats: { energy: 20, stress: -3, hunger: 45 }, money: { type: 'Food', amount: 550 }, done: 'Wings and chips. Energy +20',
  },
  Bowling: {
    name: 'Bowling with the flat (2.5h incl. bus)', hours: 2.5, open: [14, 24], perDay: 1, tags: ['Town'],
    stats: { energy: -8, rep: 4, stress: -12 }, money: { type: 'Social', amount: 1200 }, done: 'Strike! Rep +4, Stress -12',
  },
  Shawarma: {
    name: 'Shawarma and mint tea (45min)', hours: 0.75, open: [11, 24], perDay: 2,
    stats: { hunger: 55, energy: 12, stress: -4 }, money: { type: 'Food', amount: 850 }, done: 'Best shawarma in London. Hunger sorted.',
  },
  ArchCinema: {
    name: 'Watch a film (2.5h)', hours: 2.5, open: [12, 24], perDay: 1,
    stats: { energy: -5, stress: -18, rep: 2 }, money: { type: 'Social', amount: 1300 }, done: 'Proper cinema. Stress -18',
  },
  DeptStoreShop: {
    name: 'Shop on Oxford Street (1h)', hours: 1, open: [10, 21], perDay: 1,
    stats: { stress: -8, rep: 3 }, money: { type: 'Shop', amount: 3500 }, done: 'New bits from Oxford Street. Rep +3',
  },
  StoreShift: {
    name: 'Retail shift at the department store (5h)', hours: 5, open: [9, 17], perDay: 1,
    stats: { energy: -22, stress: 5, hunger: -12 }, money: { type: 'JobWage', amount: 6500 }, done: 'Shift done on the shop floor. +£65',
  },
  HotelShift: {
    name: 'Concierge shift at The Arch Hotel (6h)', hours: 6, open: [7, 16], perDay: 1,
    stats: { energy: -24, stress: 4, rep: 3, hunger: -14 }, money: { type: 'JobWage', amount: 9000 },
    done: 'Booked tables, called cabs, sorted a guest\'s lost luggage. +£90, Rep +3',
  },
  AfternoonTea: {
    name: 'Afternoon tea at The Arch Hotel (1.5h)', hours: 1.5, open: [12, 18], perDay: 1,
    stats: { hunger: 30, stress: -12, rep: 3 }, money: { type: 'Social', amount: 2500 }, done: 'Scones, sandwiches and a pot of tea. Very London. Rep +3',
  },
  SpeakersCorner: {
    name: "Give a speech at Speakers' Corner (30min)", hours: 0.5, open: [9, 20], perDay: 1,
    stats: { rep: 6, energy: -4, stress: -2 }, done: 'A crowd stopped to listen and clapped at the end. Rep +6',
    fail: { chance: 0.25, stats: { rep: -2, stress: 6 }, text: 'Someone heckled you off the box. Rep -2' },
  },
  ParkCafe: {
    name: 'Coffee at the park café', hours: 0.25, open: [8, 19], perDay: 2,
    stats: { energy: 10, hunger: 10 }, money: { type: 'Food', amount: 380 }, done: 'Flat white by the park. Energy +10',
  },
  ParkWalk: {
    name: 'Walk round Hyde Park (1h)', hours: 1, open: [6, 21], perDay: 2,
    stats: { stress: -10, energy: -3 }, done: 'Fresh air, squirrels and swans. Stress -10',
  },
  Pedalo: {
    name: 'Pedalo on the Serpentine (1h)', hours: 1, open: [10, 19], perDay: 1,
    stats: { stress: -14, rep: 2, energy: -5 }, money: { type: 'Social', amount: 1200 }, done: 'Pedalled round the lake. Stress -14',
  },
  Market: {
    name: 'Big food shop at the market (2h incl. bus)', hours: 2, open: [8, 19], perDay: 1, tags: ['Town'],
    stats: { energy: 5, stress: -4, hunger: 10 }, money: { type: 'Food', amount: 1800 }, groceries: 6, done: 'Fridge stocked: 6 meals of groceries. Cook them in your flat kitchen.',
  },
};

// ---------- places ----------
// x, z = centre; w, d = footprint; h = height. door = where you stand to use it.
export const PLACES = [
  { id: 'halls', terrace: true, name: 'Student House', x: -28, z: -24, w: 20, d: 12, h: 9, colour: '#a35a44', roof: '#5b3a33', door: [-28, -15], actions: ['Sleep', 'HostParty', 'Housing'], blurb: 'Home. Sleep, host parties, sort your accommodation.' },
  { id: 'lecture', inside: true, uwl: 'main', name: "St Mary's Road Building", x: 28, z: -24, w: 26, d: 14, h: 13, colour: '#b8bcc2', roof: '#6d737a', door: [28, -14.5], actions: ['Lecture'], blurb: 'The main UWL building: Heartspace atrium, Weston Hall lecture theatre and the teaching zones. Check your timetable on your phone.' },
  { id: 'su', uwl: 'su', name: "UWL Students' Union", x: -28, z: 24, w: 18, d: 14, h: 7, colour: '#6e4ba6', roof: '#3e2a63', door: [-28, 15.5], actions: ['Elections', 'SUHangout', 'JoinSociety', 'JoinIntlSoc'], blurb: "Freddie's, the SU bar, and the societies stall." },
  { id: 'gym', uwl: 'gym', name: 'UWL Gym', x: -8, z: 26, w: 10, d: 8, h: 6, colour: '#3f8a99', roof: '#25525c', door: [-8, 20.5], actions: ['Gym'], blurb: 'The cheapest way to de-stress.' },
  { id: 'bakery', name: 'Bakery', x: 13, z: 25, w: 8, d: 8, h: 5, colour: '#e0c08f', roof: '#9a5b34', door: [13, 19.5], actions: ['BakeryShift'], blurb: 'Hiring. £50 a shift.' },
  { id: 'shop', name: 'Corner Shop', x: 24, z: 25, w: 8, d: 8, h: 5, colour: '#d9d2bf', roof: '#2f6b46', door: [24, 19.5], actions: ['MealDeal', 'Groceries', 'PartySupplies', 'BuySIM'], blurb: 'Meal deals, groceries and party supplies.' },
  { id: 'degesh', name: 'DEGESH Pop-up', x: 35, z: 25, w: 9, d: 8, h: 5, colour: '#1a38d9', roof: '#0e1a66', door: [35, 19.5], actions: ['DegeshShop', 'DegeshShift', 'TrainerFlip'], blurb: 'Fresh fits, shifts and the resale table.' },
  { id: 'hub', uwl: 'hub', name: 'Westmont Enterprise Hub', x: 47, z: 25, w: 9, d: 8, h: 6, colour: '#f2b630', roof: '#7a5410', door: [47, 19.5], actions: ['Businesses'], blurb: 'Buy businesses and property that pay you every day.' },
  { id: 'library', uwl: 'library', name: 'Paul Hamlyn Library', x: -9.5, z: -26, w: 9, d: 8, h: 9, colour: '#8a5a3b', roof: '#4a2e1f', door: [-9.5, -21.5], actions: ['LibraryStudy', 'Coursework', 'Revise', 'LibraryJob'], blurb: 'Study, coursework, revision. Quiet please.' },
  { id: 'canteen', uwl: 'pillars', name: 'Pillars Restaurant', x: -28, z: -46, w: 16, d: 10, h: 6, colour: '#d07a3a', roof: '#7a3d17', door: [-28, -40.5], pathZ: -37, actions: ['CanteenBreakfast', 'CanteenLunch', 'CanteenDinner', 'CanteenShift'], blurb: 'The campus restaurant. Cheap hot food three times a day. Hiring too.' },
  { id: 'services', uwl: 'services', name: 'William Brake Student Services Centre', x: -6, z: -46, w: 12, d: 9, h: 8, colour: '#3d7bd9', roof: '#1f4380', door: [-6, -41], pathZ: -37, actions: ['Wellbeing', 'Careers', 'Hardship', 'NewCard', 'IntlOffice', 'RegisterGP'], blurb: 'Wellbeing, careers, and money help.' },
  { id: 'sports', uwl: 'sports', name: 'UWL Sports Centre', x: 26, z: -47, w: 22, d: 12, h: 9, colour: '#4f5a66', roof: '#2a3038', door: [26, -40.5], pathZ: -37, actions: ['Football', 'TeamTraining', 'SitExam'], blurb: 'Five-a-side, team training, and the exam hall in week 4.' },
  { id: 'bus', name: "St Mary's Road Bus Stop", x: 52, z: -7.5, w: 6, d: 2.4, h: 4.4, colour: '#2b2f36', roof: '#c8102e', door: [52, -4.6], actions: ['Town'], blurb: 'Buses into town: jobs, clubs, cinema and the market.' },
  { id: 'station', name: 'Ealing Broadway', x: -50, z: -7.5, w: 10, d: 2.6, h: 4.4, colour: '#4a4f5a', roof: '#c8102e', door: [-50, -4.6], actions: ['Tube', 'Train'], blurb: 'Tube (Central line) and trains: home, Brighton, the City.' },
  // ---- the city (east of campus) ----
  { id: 'club-afro', club: 'afro', noWalk: true, name: 'Peckham Social', x: 76, z: 11, w: 7, d: 7, h: 6, colour: '#1b7a3a', roof: '#ffcf3d', door: [76, 6.9], actions: [], blurb: 'Afrobeats and Amapiano all night. Opens 20:00.' },
  { id: 'club-grime', club: 'grime', noWalk: true, name: 'The Shed', x: 85, z: 11, w: 7, d: 7, h: 6, colour: '#2b2f36', roof: '#e5484d', door: [85, 6.9], actions: [], blurb: 'Grime, UK rap and drill. Opens 20:00.' },
  { id: 'club-dancehall', club: 'dancehall', noWalk: true, name: 'Notting Hill Yard', x: 102.5, z: 11, w: 7, d: 7, h: 6, colour: '#1f8a5b', roof: '#ffcf3d', door: [102.5, 6.9], actions: [], blurb: 'Dancehall and soca. Opens 20:00.' },
  { id: 'club-bhangra', club: 'bhangra', noWalk: true, name: 'Southall Palace', x: 111.5, z: 11, w: 7, d: 7, h: 6, colour: '#c8641e', roof: '#7a1f6b', door: [111.5, 6.9], actions: [], blurb: 'Bhangra and Desi bangers, Southall style. Opens 20:00.' },
  { id: 'club-house', club: 'house', noWalk: true, name: 'Warehouse 9', x: 102.5, z: -11, w: 7, d: 7, h: 7, colour: '#4a4f5a', roof: '#2747ff', door: [102.5, -6.9], actions: [], blurb: 'House and techno till late. Opens 20:00.' },
  { id: 'club-lofi', club: 'lofi', noWalk: true, name: 'Soho Jazz Cellar', x: 111.5, z: -11, w: 7, d: 7, h: 5, colour: '#5a3d27', roof: '#1f2a44', door: [111.5, -6.9], actions: [], blurb: 'Lo-fi, jazz and chill. Opens 20:00.' },
  { id: 'jollof', noWalk: true, name: 'Pie & Mash', x: 76, z: -11, w: 7, d: 7, h: 5, colour: '#2f6b46', roof: '#e8e4da', door: [76, -6.9], actions: ['CityMeal'], blurb: 'Proper London pie, mash and liquor. FoodDash pickups.' },
  { id: 'chicken', noWalk: true, name: 'Chicken Palace', x: 85, z: -11, w: 7, d: 7, h: 5, colour: '#e5484d', roof: '#ffcf3d', door: [85, -6.9], actions: ['CityMeal'], blurb: 'Two wings and chips, £3.99. FoodDash pickups.' },
  { id: 'wok', noWalk: true, name: 'Chinatown Wok', x: 80, z: -22, w: 7, d: 6, h: 5, colour: '#b8141a', roof: '#121214', door: [80, -25.8], actions: ['CityMeal'], blurb: 'Noodles and stir fry. FoodDash pickups.' },
  // ---- Eastside (past the clubs): shows, ads, police ----
  { id: 'boxoffice', noWalk: true, name: 'Box Office', x: 129, z: 10, w: 6, d: 5, h: 5, colour: '#c8102e', roof: '#ffcf3d', door: [129, 7.1], actions: ['BoxOffice'], blurb: 'Tickets for Westway Arena and the Laugh Factory.' },
  { id: 'comedy', venue: 'comedy', noWalk: true, name: 'Laugh Factory', x: 139, z: 11.5, w: 8, d: 7, h: 6, colour: '#6a3fd1', roof: '#ffcf3d', door: [139, 7.6], actions: [], blurb: 'Comedy, poetry and open mic, Mon-Wed 20:00. Ticket needed.' },
  { id: 'arena', venue: 'arena', noWalk: true, name: 'Westway Arena', x: 165, z: 18, w: 18, d: 16, h: 11, colour: '#2b2f36', roof: '#c8102e', door: [165, 9.6], actions: [], blurb: 'Concerts Thu-Sun at 20:00. Ticket needed: Box Office.' },
  { id: 'adagency', noWalk: true, name: 'AdSpace Agency', x: 129, z: -10, w: 6, d: 5, h: 6, colour: '#121214', roof: '#39d98a', door: [129, -7.1], actions: ['AdAgency'], blurb: 'Put your name on billboards all over the city.' },
  { id: 'police', noWalk: true, name: 'Police Station', x: 139, z: -13, w: 10, d: 9, h: 7, colour: '#1f2a44', roof: '#2747ff', door: [139, -8.1], actions: ['PoliceDesk'], blurb: 'Westway Police. Pay fines and keep your Heat down.' },
  // ---- homes and services ----
  { id: 'tower', flat: true, noWalk: true, home: 1, name: 'Thames Tower', x: 107, z: -22, w: 9, d: 9, h: 26, colour: '#8f949c', roof: '#5a6070', door: [107, -17.1], actions: [], blurb: 'Studio flats with a city view. Flat 14 can be yours.' },
  { id: 'vichouse', noWalk: true, home: 2, name: '26 Victoria St', x: 100, z: 48, w: 5.4, d: 6, h: 7, colour: '#9a6a52', roof: '#4a3a33', door: [100, 44.6], actions: [], blurb: 'A shared house with mates. Rooms to let.' },
  { id: 'bank', noWalk: true, name: 'Westway Bank', x: 174, z: -10, w: 6, d: 5, h: 7, colour: '#0f6b45', roof: '#2fbf7f', door: [174, -7.1], actions: ['OpenBank', 'BankAccount'], blurb: 'Open an account, save money, earn interest.' },
  { id: 'freshmart', noWalk: true, name: 'FreshMart', x: 129.5, z: 25, w: 9, d: 8, h: 6, colour: '#f2f2f2', roof: '#39d98a', door: [129.5, 29.4], actions: ['BigShop', 'HomeTaste', 'BuySIM'], blurb: 'Big supermarket. Cheaper groceries and a world foods aisle.' },
  { id: 'tube-sb', tube: true, noWalk: true, name: "Shepherd's Bush ⊖", x: 99, z: 5.9, w: 3.2, d: 2, h: 3.2, colour: '#e8e4da', roof: '#dc241f', door: [99, 4.5], actions: ['Tube'], blurb: 'Central line. Tap your Oyster.' },
  { id: 'tube-wc', tube: true, noWalk: true, name: 'White City ⊖', x: 160, z: 5.9, w: 3.2, d: 2, h: 3.2, colour: '#e8e4da', roof: '#dc241f', door: [160, 4.5], actions: ['Tube'], blurb: 'Central line. Tap your Oyster.' },
  // ---------- Marble Arch (central London, reached by Tube from any station) ----------
  { id: 'tube-ma', tube: true, noWalk: true, name: 'Marble Arch ⊖', x: 112, z: 111, w: 3.2, d: 2, h: 3.2, colour: '#e8e4da', roof: '#dc241f', door: [112, 109.6], actions: ['Tube'], blurb: 'Central line. Tap your Oyster to get back to Ealing or the city.' },
  { id: 'ma-grill', name: 'Edgware Road Grill', x: 134, z: 109, w: 18, d: 7, h: 9, colour: '#c9b48f', roof: '#3a3f4a', door: [134, 114.2], actions: ['Shawarma'], blurb: 'Shawarma, grilled halloumi and mint tea, open late.' },
  { id: 'ma-cinema', name: 'Arch Cinema', x: 166, z: 109, w: 22, d: 7, h: 11, colour: '#2b2f45', roof: '#161925', door: [166, 114.2], actions: ['ArchCinema'], blurb: 'The big screen on Oxford Street.' },
  { id: 'ma-store', name: 'Oxford St Department Store', x: 134, z: 140, w: 22, d: 26, h: 15, colour: '#c9b07a', roof: '#4a4f5a', door: [134, 126], actions: ['DeptStoreShop', 'StoreShift'], blurb: 'Six floors of fashion. Hiring for retail shifts.' },
  { id: 'ma-hotel', name: 'The Arch Hotel', x: 166, z: 138, w: 22, d: 20, h: 18, colour: '#e8e2d4', roof: '#5a5f68', door: [166, 126.2], actions: ['HotelShift', 'AfternoonTea'], blurb: 'Five-star hotel on Oxford Street. Concierge shifts pay well.' },
  { id: 'ma-speakers', noWalk: true, name: "Speakers' Corner", x: 104, z: 130.5, w: 3, d: 3, h: 1.2, colour: '#8f8a80', roof: '#6b665e', door: [104, 128.2], actions: ['SpeakersCorner'], blurb: 'Get on the box and say your piece. Anyone can speak here.' },
  { id: 'ma-cafe', name: 'Hyde Park Café', x: 84, z: 150, w: 8, d: 6, h: 4, colour: '#e3d5b8', roof: '#2f5d3a', door: [84, 146.6], actions: ['ParkCafe', 'ParkWalk'], blurb: 'Coffee and a walk round the park.' },
  { id: 'ma-boats', name: 'Serpentine Boathouse', x: 76, z: 167, w: 7, d: 4, h: 3.6, colour: '#7a5233', roof: '#3d2a1a', door: [76, 164.6], actions: ['Pedalo'], blurb: 'Pedalos on the lake.' },
  { id: 'jewellers', noWalk: true, name: 'Westway Jewellers', x: 140, z: 24, w: 6, d: 6, h: 6, colour: '#1c1c24', roof: '#e8b923', door: [140, 27.4], actions: ['Accessories'], blurb: 'Chains, watches, shades, bags and headphones.' },
  { id: 'flat4b', terrace: true, name: 'House 4B (rivals)', x: 8, z: -27, w: 8, d: 8, h: 7, colour: '#8d9a72', roof: '#4a523b', door: [8, -21.5], actions: ['PrankRivals'], blurb: 'They keep nicking your milk.' },
];

export const SPAWN = [0, -8];

// Town is reached from the bus stop (no 3D town yet: it's a menu).
export const TRAIN = { id: 'train', name: 'Platform 1', blurb: 'Where to? Fares are cheaper with a Railcard.', actions: ['Railcard', 'TripLondon', 'VisitHome', 'TripBrighton', 'Internship'], door: [-50, -4.6], virtual: true };
export const TOWN = { id: 'town', name: "Shepherd's Bush High Street", blurb: 'You took the 207 bus to the high street and Westfield.', actions: ['TownRestaurant', 'Club', 'Cinema', 'Bowling', 'ChickenShop', 'Market', 'Barber', 'Vehicles', 'Homeware', 'DrivingSchool'], door: [52, -4.6], virtual: true };

// ---------- businesses: own stuff that earns while you live ----------
export const BUSINESSES = [
  { id: 'snack', name: 'Campus snack stall', price: 25000, perDay: 2000, needRep: 0, blurb: 'Crisps and energy drinks outside the library.' },
  { id: 'rack', name: 'DEGESH resale rack', price: 60000, perDay: 4500, needRep: 20, blurb: 'Your own rail at the pop-up.' },
  { id: 'repair', name: 'Phone repair stand', price: 90000, perDay: 6000, needRep: 30, blurb: 'Cracked screens are everywhere.' },
  { id: 'house', name: 'Student house (buy-to-let)', price: 400000, perDay: 7000, needRep: 50, blurb: 'The long game. Five rooms, always full.' },
  { id: 'truck', name: 'Street food truck', price: 120000, perDay: 5500, needRep: 25, blurb: 'Parked outside the Arena on show nights.' },
  { id: 'flat', name: 'Thames Tower flat (buy-to-let)', price: 250000, perDay: 6500, needRep: 40, blurb: 'A studio in the tower, rented to a nurse.' },
  { id: 'studio', name: 'Recording studio', price: 300000, perDay: 8500, needRep: 55, blurb: 'Rappers from all over London book sessions.' },
  { id: 'franchise', name: 'DEGESH store franchise', price: 500000, perDay: 12000, needRep: 70, blurb: 'Your own DEGESH store in Eastside.' },
];

// ---------- missions ----------
const step = (text, id, count = 1) => ({ text, id, count });
export const MISSIONS = [
  {
    title: "Freshers' Week", intro: 'Survive day one: get to class, get fed, get paid, make friends.',
    reward: { money: 5000, rep: 10 }, done: "Freshers' Week survived. Welcome to uni.",
    steps: [
      step('Attend your first lecture (Weston Hall, Mon 09:00)', 'Lecture'),
      step('Grab a meal deal at the Corner Shop', 'MealDeal'),
      step('Work a shift at the Bakery', 'BakeryShift'),
      step('Meet people at the SU bar (after 12:00)', 'SUHangout'),
      step('Sleep at your house (after 20:00)', 'Sleep'),
    ],
  },
  {
    title: 'Get Connected', intro: 'Your phone is your lifeline at uni. Mum wants an update and you need some mates.',
    reward: { money: 2000, rep: 6 }, done: 'Connected. Your phone is buzzing now.',
    steps: [
      step('Open your phone and reply to Mum', 'TextMum'),
      step('Eat a proper meal at the Canteen (north side)', 'CanteenMeal'),
      step('Chat to a student, then text them from the Friends app', 'FriendText'),
      step('Post on Campusgram (phone)', 'Post'),
    ],
  },
  {
    title: 'Card Carrying Student', intro: 'Your student card opens everything: tap in, register at lectures, borrow books.',
    reward: { money: 1500, grades: 4 }, done: 'Properly registered. The uni knows you exist now.',
    steps: [
      step('Tap in at the Library gate', 'TapIn'),
      step('Borrow a book at the self-service kiosk', 'Borrow'),
      step('Register your attendance at a lecture (green reader)', 'Register'),
    ],
  },
  {
    title: 'Adulting', intro: 'Nobody does your washing here. Keep yourself fed and clean (watch Hunger and Hygiene).',
    reward: { money: 2000, rep: 5 }, done: 'Fed, clean and organised. Mum would be proud.',
    steps: [
      step('Buy groceries at the Corner Shop', 'Groceries'),
      step('Cook a meal in the house kitchen', 'Cook'),
      step('Have a shower (house bathroom)', 'Shower'),
      step('Do your laundry (washing machine at the house)', 'Laundry'),
    ],
  },
  {
    title: 'The Group Project', intro: "You've been put in a group of three. The other two have gone quiet. Carry it.",
    reward: { money: 2000, rep: 5, grades: 8 }, done: 'Group project submitted. You did all of it. Grades +8',
    steps: [
      step('Prep the project in the library', 'LibraryStudy', 2),
      step('Turn up to Group Project Lab (Wed 10:00)', 'Lecture:Group Project Lab'),
      step('Present it at the Seminar (Fri 09:00)', 'Lecture:Seminar'),
    ],
  },
  {
    title: 'Flat Wars', intro: 'The flat next door keeps nicking your milk. Time to respond.',
    reward: { rep: 15 }, done: 'Flat Wars won. Your flat is legendary.',
    steps: [
      step('Prank House 4B (after 18:00, one a night)', 'PrankRivals', 2),
      step('Celebrate at the SU bar', 'SUHangout'),
      step('Lie low and sleep it off', 'Sleep'),
    ],
  },
  {
    title: 'The Hustle', intro: 'Rent comes out every Monday. Get your money up.',
    reward: { money: 3000, rep: 5 }, done: 'Bills paid, bag secured.',
    steps: [
      step('Work bakery shifts', 'BakeryShift', 2),
      step('Flip trainers at the DEGESH Pop-up', 'TrainerFlip'),
      step('Buy your first business at the Westmont Enterprise Hub', 'BuyBusiness'),
    ],
  },
  {
    title: 'Society Fair', intro: 'Every society wants your £5. Pick one and actually turn up.',
    reward: { rep: 10 }, done: "You've got a society now. People know your name.",
    steps: [
      step("Sign up at the Students' Union (12:00-20:00)", 'JoinSociety'),
      step('Chat to students around campus (tap them)', 'Chat', 3),
      step('Go to the society social at the SU bar', 'SUHangout'),
    ],
  },
  {
    title: 'Deadline Week', intro: "Your first essay is due. You haven't started. Classic.",
    reward: { grades: 10 }, done: 'Essay submitted at 23:59. Grades +10',
    steps: [
      step('Write the essay in the library', 'LibraryStudy', 3),
      step('Get feedback at Academic Writing (Tue 11:00)', 'Lecture:Academic Writing'),
      step('Burn off the stress at the UWL Gym', 'Gym'),
    ],
  },
  {
    title: 'Flat Party', intro: "Your flat wants a party and somehow you're hosting. Don't let security shut it down.",
    reward: { rep: 20 }, done: 'Talk of the halls. Rep +20',
    steps: [
      step('Buy party supplies at the Corner Shop', 'PartySupplies'),
      step('Invite people: chat to students', 'Chat', 2),
      step('Host the party at your house (after 20:00)', 'HostParty'),
    ],
  },
  {
    title: 'Ring Ring', intro: 'Texting is fine, but some people want to hear your voice. Use the Calls app.',
    reward: { money: 2000, rep: 6 }, done: 'Good catch-ups all round.',
    steps: [
      step('Call Mum (phone, Calls app)', 'CallMum'),
      step('Call a friend (phone, Calls app)', 'CallFriend'),
      step('Meet up at the SU bar', 'SUHangout'),
    ],
  },
  {
    title: 'The DEGESH Drop', intro: 'DEGESH is dropping a new line on campus and they need hands on deck.',
    reward: { money: 6000, rep: 10 }, done: 'The drop sold out. DEGESH owes you one. +£60',
    steps: [
      step('Work shifts at the DEGESH Pop-up (10:00-19:00)', 'DegeshShift', 2),
      step('Buy a new DEGESH fit', 'BuyOutfit'),
      step('Get some sleep, you earned it', 'Sleep'),
    ],
  },
  {
    title: 'Team Player', intro: 'The uni five-a-side team is short of players, and careers keeps emailing you.',
    reward: { rep: 8 }, done: 'Team sheet and CV both sorted.',
    steps: [
      step('Play five-a-side at the Sports Centre (16:00-22:00)', 'Football'),
      step('Do the CV workshop at Student Services (10:00-16:00)', 'Careers'),
    ],
  },
  {
    title: 'Hand It In', intro: 'Coursework is on the Uni app. Do the work in the Library and submit before the deadline.',
    reward: { money: 2000, grades: 5 }, done: 'Submitted with minutes to spare.',
    steps: [
      step('Work on coursework in the Library', 'Coursework', 2),
      step('Submit it on your phone (Uni app)', 'Submit'),
    ],
  },
  {
    title: 'Big Night Out', intro: 'Everyone is going into town tonight. Bus stop is at the east end of the avenue.',
    reward: { rep: 10 }, done: 'Legendary night. Your feed is full of it.',
    steps: [
      step('Take the bus into town and hit the club (after 21:00)', 'Club'),
      step('Recover with a meal at the Canteen', 'CanteenMeal'),
    ],
  },
  {
    title: 'Exam Season', intro: 'Exams are in week 4 of every term, in the Sports Centre. Revise or regret it.',
    reward: { money: 5000, grades: 6 }, done: 'Exams done. Now you wait for results.',
    steps: [
      step('Revise in the Library (from week 3)', 'Revise', 2),
      step('Sit an exam at the Sports Centre (week 4)', 'SitExam'),
    ],
  },
  {
    title: 'Wheels', intro: 'Campus is big. Get a bike (or an e-scooter) from the bike shop in town.',
    reward: { rep: 6 }, done: 'Zooming between lectures now.',
    steps: [
      step('Buy a bike or scooter (bus to town, Bike shop)', 'BuyVehicle'),
      step('Go to the tutor office hours (Weston Hall, Tue/Thu 13-16)', 'Tutor'),
    ],
  },
  {
    title: 'Off the Rails', intro: 'The train station is at the west end of the main avenue. Get out of campus for a bit.',
    reward: { money: 3000, rep: 6 }, done: 'Well travelled. Mum says you look thinner.',
    steps: [
      step('Go home and see Mum (Train Station)', 'VisitHome'),
      step('Spend a day in Central London (Train Station)', 'TripLondon'),
    ],
  },
  {
    title: 'Home Sweet Home', intro: 'Your room is bare. The homeware store in town sells furniture that makes life better.',
    reward: { rep: 6 }, done: 'Your room actually looks like someone lives there.',
    steps: [
      step('Buy something for your room (Town, Homeware)', 'BuyDecor'),
      step('Pass your driving theory test (Town, Driving school)', 'Theory'),
    ],
  },
  {
    title: 'Love Life', intro: "There's someone you keep texting. Get close (friendship 60+), then ask them out.",
    reward: { rep: 10 }, done: "You're officially a couple. The group chat is going wild.",
    steps: [
      step('Ask a close friend out (Friends app or a call)', 'AskOut'),
      step('Go on a date (text your partner, then Plan a date)', 'Date'),
    ],
  },
];
export const MISSION_INSERTED_V3 = 8;
export const MISSION_INSERTED_V4 = 2;
export const MISSION_INSERTED_V5 = 3; // "Adulting" added in v2.5 // "Card Carrying Student" added in v2.4 // index where "Ring Ring" was added in v2.2 (old saves shift up)

// Mission steps you do on the phone, and which app opens.
export const PHONE_STEPS = { TextMum: 'chat:mum', FriendText: 'friends', Post: 'gram', Submit: 'uni', CallMum: 'calls', CallFriend: 'calls', AskOut: 'friends', Date: 'partner' };

// ---------- dates ----------
export const DATES = [
  { id: 'walk', name: 'Walk round campus and get a coffee', hours: 1, cost: 400, stress: -12, rep: 1, bond: 8 },
  { id: 'canteen', name: 'Dinner date at the canteen', hours: 1.5, cost: 900, stress: -16, rep: 2, bond: 10, open: [17, 21] },
  { id: 'cinema', name: 'Cinema in town', hours: 3, cost: 2200, stress: -22, rep: 4, bond: 14, open: [12, 23] },
];

// ---------- year end ----------
export const TERMS_PER_YEAR = 3;

// ---------- uni: terms, coursework, exams ----------
export const TERM_DAYS = 28; // 4 weeks; week 4 is exam week
export const ASSIGNMENTS = [
  { id: 'essay', module: 'Academic Writing', title: 'Essay: why uni?', set: 2, due: 10, work: 3 },
  { id: 'group', module: 'Group Project Lab', title: 'Group project report', set: 3, due: 17, work: 3 },
  { id: 'stats', module: 'Statistics', title: 'Stats worksheet', set: 4, due: 13, work: 2 },
  { id: 'log', module: 'Intro to Uni Life', title: 'Reflective log', set: 8, due: 19, work: 2 },
];
export const EXAMS = [
  { wd: 1, start: 10, hours: 2, module: 'Statistics' },
  { wd: 2, start: 10, hours: 2, module: 'Academic Writing' },
  { wd: 3, start: 14, hours: 2, module: 'Intro to Uni Life' },
];
export const classify = avg => (avg >= 70 ? 'First' : avg >= 60 ? '2:1' : avg >= 50 ? '2:2' : avg >= 40 ? 'Third' : 'Fail');

// ---------- phone content ----------
export const CALL_LINES = {
  mum: {
    hello: ['Hello love! How is uni?', 'Oh, finally you ring your mum!', 'Hello? Is this my famous student?'],
    uni: ['Are you eating? Are you going to class? Good.', 'Study hard, but rest too. Promise me.', 'Your cousin says hi. They want to visit.'],
    money: ["Okay, I'll send £30. Spend it on FOOD.", 'Again? Budget, love. Okay, just this once. £30.'],
    moneyNo: ['I sent you money last week!', 'We are not a bank. Budget.'],
    love: ['I love you too. Call me Sunday!', 'Awww. Okay go and study now ❤️'],
  },
  friend: {
    hello: ['Yooo what is good', 'Hello? Oh it is you! Wagwan', 'Heyyy, you alright?'],
    catch: ['Mad week honestly. Library has become my house.', 'House 4B had a fire alarm at 3am again 😭', 'I think I failed that stats worksheet lol'],
    invite: ['SU? Say less. See you there.', "I'm in. Bring your ID."],
    inviteNo: ["Can't tonight, deadline 😩", 'Next time I promise'],
  },
  partner: {
    hello: ['Hey you 😊', 'I was literally about to call you', 'Hiii'],
    sweet: ['Stop it 🙈', 'You are so cheesy. I love it.', 'Okay you have made my day'],
  },
};
export const PARTNER_TEXTS = ['Good morning 😊', 'Miss you', 'Canteen later?', 'You free tonight?', 'Thinking about you ❤️', 'Did you eat?'];
export const BARBER_PRICE = 1200;
export const FLATMATES = ['Jake', 'Priya', 'Kofi'];
export const FLAT_LINES = [
  'Who took my oat milk. I am not joking.', 'Bins go out tonight. Not me doing it again', 'SU tonight? 👀',
  'Fire alarm test at 9 apparently 😭', 'Someone left pasta in the sink for 3 days', 'House 4B are so loud rn',
  'Pres at ours Friday?', 'Anyone got a charger', 'The washing machine ate my sock', 'Who is cooking tonight, I will pay in vibes',
];
export const FLAT_REPLIES = ['Nah that was 4B 100%', 'LOL', 'I am in', 'Not me 👀', 'Respect', 'Say less'];
export const MUM_LINES = [
  'Have you eaten today? Not just meal deals.', 'Call me when you are free. Your dad says hi.',
  'Make sure you go to your lectures!', "Don't spend all the loan on trainers.", 'Proud of you. Study hard. ❤️',
];
export const FRIEND_REPLIES = {
  hi: ['All good! You?', 'Tired lol. Library later?', 'Living the dream 😅', 'Just woke up 💀', 'Good! SU later?'],
  notes: ['Sending them now 📎', 'Got you, check your email', 'Here you go, owe me a meal deal'],
  notesNo: ['Haha I barely went myself', "Ask me when we're closer 😂"],
  money: ['Sent 👍 pay me back yeah', 'Go on then. £10 sent.'],
  moneyNo: ['Bro I am broke too 😭', 'Not this week sorry'],
};
export const FEED_LINES = [
  'Library at 2am hits different 📚', 'SU was mad last night 🔥', 'First seminar survived ✅', 'Meal deal ranking thread 👇',
  'Who is selling DEGESH Red Drop?? need it', 'Rent day. Pray for me 🙏', 'Gym arc starts today 💪',
  'House 4B getting pranked again lol', 'Lost my student card again', 'Bus into town was packed 😭', 'Canteen fish and chips is actually good??',
  'Five-a-side tonight, who is in', 'Deadline at 23:59 and I am on the intro 💀',
];
export const SELFIE_CAPTIONS = {
  lecture: 'Lecture grind 📚', library: 'Library era 🤓', su: 'SU nights 🍻', gym: 'Gym arc 💪', degesh: 'Fresh DEGESH fit 🔥',
  canteen: 'Canteen chips review: 10/10', sports: 'Matchday ⚽', halls: 'Home sweet house 🏠', default: 'Campus vibes ☀️',
};

// ---------- students ----------
export const STUDENT_NAMES = ['Tunde', 'Priya', 'Jake', 'Amara', 'Liam', 'Zainab', 'Chloe', 'Kofi', 'Sofia', 'Ryan', 'Aisha', 'Tom'];
export const AMBIENT_LINES = [
  'Anyone got the notes from Monday?', 'SU tonight?', 'Meal deal is elite. No debate.', "My loan's gone already...",
  'Who clingfilmed House 4B? Legend.', 'Gym, then library. Maybe.', 'Why is the seminar at 9am. Why.', 'Rent day hurts.',
  'Is that DEGESH? Hard.', 'Group chat is dead again.', "Bakery's hiring, apparently.", "I've not slept since Freshers'.",
];
export const TIPS = [
  'The bakery pays £50 a shift. Bit tiring though.', 'Miss a lecture and your Grades drop. Check the timetable.',
  'Rent leaves every Monday. Keep some money back.', 'Security watching you? Lie low or sleep it off.',
  "The gym's the cheapest way to de-stress.", 'Trainer flips pay well... unless they are fakes.',
  'Running on empty? A meal deal sorts your Energy.', 'Businesses at the Westmont Enterprise Hub pay you every morning.',
  'The SU costs a bit, but that is where you build Rep.', 'Your own studio flat means proper sleep.',
];


// ---------- inside the buildings ----------
// Which buildings you can walk into (the rest open a menu at the door).
export const WALK_IN = ['jollof', 'chicken', 'wok', 'ma-grill', 'ma-cafe', 'station', 'tube-sb', 'tube-wc', 'tube-ma', 'lecture', 'library', 'canteen', 'halls', 'su', 'degesh', 'club-afro', 'club-grime', 'club-dancehall', 'club-bhangra', 'club-house', 'club-lofi', 'arena', 'comedy', 'tower', 'vichouse'];
export const CLUB_ENTRY = 800;

// Library books: borrow at the self-service kiosk (tap your card), 7 days, 3 at a time.
export const BOOKS = [
  { id: 'b-write', title: 'Writing Essays That Get Firsts', module: 'Academic Writing' },
  { id: 'b-harvard', title: 'Referencing Made Simple', module: 'Academic Writing' },
  { id: 'b-stats', title: 'Statistics Without Tears', module: 'Statistics' },
  { id: 'b-data', title: 'Numbers for Normal People', module: 'Statistics' },
  { id: 'b-team', title: 'Surviving Group Projects', module: 'Group Project Lab' },
  { id: 'b-uni', title: 'The Student Survival Guide', module: 'Intro to Uni Life' },
];
export const LOAN_DAYS = 7;
export const MAX_LOANS = 3;
export const LATE_FEE = 100; // per day
export const CARD_PRICE = 1000;

// What the lecturer covers, and a quick question at the end (right answer first; shuffled on screen).
export const LECTURE_CONTENT = {
  'Intro to Uni Life': [
    { slides: ['Welcome to university! 🎓', 'Your timetable, coursework and exams live in the Uni app', 'Deadlines are 23:59. Not 00:01.'], q: 'When is coursework due?', a: ['23:59 on the deadline day', 'Whenever you finish', 'After the exams'] },
    { slides: ['Looking after yourself', 'Student Services help with stress, careers and money', 'Sleep is a study tool. Use it.'], q: 'Where do you go for money help?', a: ['Student Services', 'The SU bar', 'House 4B'] },
  ],
  'Academic Writing': [
    { slides: ['Essay structure: intro, body, conclusion', 'Reference every source (Harvard style)', 'Plagiarism = 0%. Just don\'t.'], q: 'What happens if you plagiarise?', a: ['You get 0%', 'Extra marks for research', 'Nothing'] },
    { slides: ['Your thesis says what you are arguing', 'Each paragraph: point, evidence, explanation', 'Proofread it out loud'], q: 'Each paragraph should have...', a: ['A point, evidence and explanation', 'Three emojis', 'Only quotes'] },
  ],
  'Group Project Lab': [
    { slides: ['Split the work on day one', 'Agree deadlines in the group chat', 'Write down who does what'], q: 'How do you stop one person doing everything?', a: ['Split tasks and agree deadlines', 'Ghost the group chat', 'Do it all the night before'] },
  ],
  'Statistics': [
    { slides: ['Mean: add them up, divide by how many', 'Median: the middle value', 'Mode: the most common value'], q: 'What is the mean of 2, 4 and 6?', a: ['4', '6', '12'] },
    { slides: ['Correlation is not causation', 'Ice cream sales and sunburn both go up in summer', 'The sun causes both'], q: 'Does ice cream cause sunburn?', a: ['No, summer causes both', 'Yes, obviously', 'Only on Fridays'] },
  ],
  'Seminar': [
    { slides: ['Seminars are discussions, not lectures', 'Do the reading first', 'Say one thing. It counts.'], q: 'How do you do well in a seminar?', a: ['Do the reading and speak up', 'Stay silent', 'Leave early'] },
  ],
};

// ---------- getting around ----------
export const VEHICLES = [
  { id: 'bike', name: 'Second-hand bike', price: 12000, speed: 1.6, needRep: 0, blurb: '60% faster round campus.' },
  { id: 'scooter', name: 'E-scooter', price: 35000, speed: 2.1, needRep: 15, blurb: 'Twice as fast. Very main character.' },
  { id: 'car', name: 'First car (old hatchback)', price: 220000, speed: 3.0, needRep: 25, needLicence: true, blurb: 'Three times as fast. You need a driving licence.' },
];

export const DEGESH_URL = 'https://degeshfashions.com';

// ---------- campus events (by term of the year and day of term) ----------
export const EVENTS = [
  { id: 'freshersfair', name: 'Freshers Fair', icon: '🎪', term: 1, days: [1, 2, 3], open: [11, 17], place: 'su', cost: 0, hours: 2, stats: { hunger: 40, rep: 6, stress: -6 }, done: 'Free pizza, a tote bag and 14 society sign-ups. Rep +6' },
  { id: 'halloween', name: 'Halloween Party', icon: '🎃', term: 1, days: [19], open: [20, 24], place: 'su', cost: 600, hours: 3, stats: { rep: 12, stress: -15, energy: -15 }, done: 'Best costume runner-up. Rep +12' },
  { id: 'bonfire', name: 'Bonfire Night', icon: '🎆', term: 2, days: [5], open: [18, 23], place: 'sports', cost: 0, hours: 2, stats: { rep: 5, stress: -15 }, done: 'Fireworks over the pitch. Stress -15' },
  { id: 'careersfair', name: 'Careers Fair', icon: '🧑‍💼', term: 2, days: [9], open: [11, 16], place: 'services', cost: 0, hours: 2, stats: { rep: 3, grades: 1 }, flag: 'careers', done: 'You handed out your CV. Internship interviews are now possible (Train Station).' },
  { id: 'winterball', name: 'Winter Ball', icon: '❄️', term: 2, days: [26], open: [20, 24], place: 'su', cost: 2000, hours: 4, stats: { rep: 15, stress: -15, energy: -20 }, done: 'Black tie, fake snow, great night. Rep +15' },
  { id: 'summerball', name: 'Summer Ball', icon: '☀️', term: 3, days: [26], open: [19, 24], place: 'su', cost: 2500, hours: 4, stats: { rep: 18, stress: -20, energy: -20 }, done: 'Silent disco until 4am. Rep +18' },
];

// ---------- your room ----------
export const DECOR = [
  { id: 'poster', name: 'Framed posters', price: 1200, blurb: '+1 Rep every morning' },
  { id: 'plant', name: 'Big house plant', price: 1500, blurb: '-3 Stress every morning' },
  { id: 'rug', name: 'Fluffy rug', price: 2000, blurb: 'Better sleep (-4 Stress)' },
  { id: 'lights', name: 'Fairy lights', price: 1000, blurb: 'Better sleep (-3 Stress), parties +3 Rep' },
  { id: 'lamp', name: 'Desk lamp', price: 1800, blurb: 'Study at your own desk (Grades +3)' },
  { id: 'speaker', name: 'Bluetooth speaker', price: 3500, blurb: 'Parties are less likely to get shut down' },
  { id: 'console', name: 'Games console', price: 18000, blurb: 'Play games to de-stress' },
];

// ---------- driving ----------
export const DRIVING = { lesson: 3000, theory: 2300, practical: 6200, needLessons: 5 };
