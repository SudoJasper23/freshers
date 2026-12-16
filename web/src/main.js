// Freshers (web): boots the 3D world, the player, input, camera and the game loop.
import { PORTAL, portalInit, portalLoading, portalGameplay } from './portal.js';
import { ageOk } from './safety.js';
import * as THREE from 'three';
import { ACTIVITIES, HAIR_COLOURS, LECTURE_CONTENT, OUTFITS, PLACES, SKIN_TONES, SPAWN, WALK_IN } from './data.js';
import { Interior } from './interiors.js';
import { Game } from './game.js';
import { World } from './world.js';
import { makeCharacter, makeLabel, makeVehicle } from './character.js';
import { findPath } from './path.js';
import { Students, lerpAngle } from './npc.js';
import { UI } from './ui.js';
import { Net } from './net.js';
import { Phone } from './phone.js';
import { announce, getCtx, isMuted, isMusicOn, loop, loopTone, setScene, sfx, startMusic, toggleMusic, toggleMute, unlockAudio } from './audio.js';
import { ADDRESSES } from './city.js';
import { applyFilter, decorate, Snaps, VoiceNotes } from './media.js';
const VoiceNotesAdd = b64 => VoiceNotes.add(b64);
import { GENRES } from './music.js';
import { CLUB_ENTRY } from './data.js';
import { applyCourse, COURSES } from './courses.js';
import { startApplication } from './apply.js';
import { uniById } from './admissions.js';
import { Cloud } from './cloud.js';
import { VERSION } from './data.js';
import { installExtras } from './extras.js';
import { Feeds } from './feeds.js';
import { Billboards } from './billboards.js';
import { setupStreets } from './streets.js';
import { startLive } from './live.js';
import { SHOWS, DEGESH_SITE } from './content.js';
import { countdown } from './interiors.js';
import { ROADS, regionOf } from './city.js';
import { buildTransit, BUS_STOPS } from './transit.js';
import { MENUS, TUBE_STOPS } from './content.js';
import { BigMap } from './bigmap.js';
import { Map3D } from './map3d.js';
import { applyLook } from './look.js';
import { Studio } from './studio.js';
import { COUNTRIES } from './content.js';
import { checkDaily, leagueScore, STREAK_PAY, thisWeek } from './daily.js';
installExtras(Game);
Feeds.start();

const cloud = new Cloud();
// errors are logged (a few per session) so problems on players' phones can be fixed
let errSent = 0;
window.__reportErr = e => { if (errSent++ < 5) cloud.log('error', { ...e, v: VERSION }); };
(window.__errs || []).forEach(e => window.__reportErr(e));
cloud.log('boot', { v: VERSION, ua: navigator.userAgent.slice(0, 160), w: innerWidth, h: innerHeight });

const PROFILE_KEY = 'freshers_web_profile_v1';
const WALK = 5.2, RUN = 8.5;

// ---------- renderer / scene ----------
const canvas = document.getElementById('scene');
const mobile = matchMedia('(pointer: coarse)').matches;
const renderer = new THREE.WebGLRenderer({ canvas, antialias: !mobile, powerPreference: 'high-performance' });
// Graphics: "low" (Performance) turns off shadows and renders at 1x, much smoother on phones.
let gfx = 'high';
try { gfx = localStorage.getItem('freshers_gfx') || (mobile ? 'low' : 'high'); } catch { /* ignore */ }
renderer.setPixelRatio(gfx === 'low' ? 1 : Math.min(devicePixelRatio, mobile ? 1.5 : 2));
renderer.shadowMap.enabled = gfx !== 'low';
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(45, 1, 0.5, 600);
const world = new World(scene);
const transit = buildTransit(scene, world);
const look = applyLook(scene, world, { quality: typeof gfx === 'string' ? gfx : 'high' });
if (gfx === 'low') { camera.far = 260; camera.updateProjectionMatrix(); scene.fog.near = 70; scene.fog.far = 200; world.sun.shadow.mapSize.set(512, 512); }
const game = new Game();

// ---------- player ----------
function loadProfile() { try { return JSON.parse(localStorage.getItem(PROFILE_KEY)); } catch { return null; } }
function saveProfile(p) { try { localStorage.setItem(PROFILE_KEY, JSON.stringify(p)); } catch { /* ignore */ } }
let profile = loadProfile();
const defaultLook = { skin: SKIN_TONES[1], hair: HAIR_COLOURS[0], hairStyle: 0 };

/** Your face/hair plus whatever you're wearing (or trying on: pass a state-like override). */
function fullLook(look, state = null) {
  return { ...look, ...game.outfitLook(state || game.state || { outfit: 'royal' }) };
}

const player = makeCharacter(fullLook(profile?.look || defaultLook, { outfit: 'royal' }));
player.position.set(SPAWN[0], 0, SPAWN[1]);
player.rotation.y = Math.PI;
scene.add(player);

const students = new Students(scene, world);
const car = { v: 0, heading: 0 }; // your car's speed and direction while driving

// ---------- music: club > car radio > background ----------
const RADIO = [null, 'afro', 'grime', 'dancehall', 'bhangra', 'house', 'lofi'];
let radioI = 1;
const radioBtn = document.getElementById('radio');
function updateMusic() {
  const club = inside?.place?.club;
  const inCar = !inside && game.state && game.s.riding === 'car';
  radioBtn.classList.toggle('hidden', !inCar);
  if (inCar) radioBtn.innerHTML = `📻<small>${RADIO[radioI] ? GENRES[RADIO[radioI]].name.split(' ')[0] + ' FM' : 'Radio off'}</small>`;
  const venue = inside?.place?.venue;
  const show = venue && game.state ? game.ticketTonight(venue) : null;
  if (club) setScene(club, 0.75);
  else if (show?.show && show.open) setScene(show.show.genre, 0.7);
  else if (inCar) setScene(RADIO[radioI], 0.5);
  else if (inside && MENUS[inside.id]) setScene('lofi', 0.22);
  else setScene(inside ? null : 'lofi', 0.32);
}
radioBtn.addEventListener('click', () => { radioI = (radioI + 1) % RADIO.length; unlockAudio(); updateMusic(); if (RADIO[radioI]) game.notify(`📻 ${GENRES[RADIO[radioI]].name} FM`); });

// ---------- bikes & scooters ----------
let rideMesh = null;
const rideBtn = document.getElementById('ride');
function updateRide() {
  const r = game.state && !inside ? game.s.riding : null;
  if (rideMesh) { player.remove(rideMesh); rideMesh = null; }
  if (r) { rideMesh = makeVehicle(r); player.add(rideMesh); }
  player.riding = r;
  rideBtn.classList.toggle('hidden', !(game.state && game.s.vehicles?.length));
  rideBtn.classList.toggle('on', !!r);
  rideBtn.innerHTML = `${r === 'car' ? '🚗' : r === 'scooter' ? '🛴' : '🚲'}<small>${r ? (r === 'car' ? 'Park' : 'Get off') : 'Ride'}</small>`;
}
rideBtn.addEventListener('click', () => { if (inside) return; game.toggleRide(); });
game.on('ride', () => { updateRide(); updateMusic(); });
// Cloud save + analytics
game.on('saved', () => cloud.schedulePush());
game.on('missiondone', m => cloud.log('mission_done', { title: m.title, day: game.s.day }));
game.on('termreport', r => cloud.log('term_report', { term: r.term, avg: r.avg }));
game.on('graduation', r => cloud.log('graduated', { avg: r.avg, course: r.course }));
game.on('gameover', () => cloud.log('game_over', { day: game.s.day }));
cloud.log('session_start', { version: VERSION, mobile, gfx });
cloud.onChange(() => { const el = document.getElementById('tAcct'); if (el) el.innerHTML = ui.accountLine(); });
game.on('decor', () => { if (inside?.setDecor) inside.setDecor(game.s.decor); });
// Study with a real player in the library = bonus grades.
game.on('activity', id => {
  if (!['LibraryStudy', 'Coursework', 'Revise'].includes(id) || inside?.id !== 'library' || !net) return;
  const mates = [...net.others.values()].filter(o => o.char.visible && Math.abs(o.char.position.x - inside.ox) < 14);
  if (mates.length) { game.change('grades', 2, true); game.notify(`📚 Studied with ${mates.map(m => m.name).join(', ')}: bonus Grades +2`, 'good'); game.emit('changed'); }
});
let nameTag = null;
function setNameTag(name) {
  if (nameTag) player.remove(nameTag);
  nameTag = makeLabel(name, { size: 28, bg: 'rgba(255,207,61,0.9)', fg: '#1a1300' });
  nameTag.position.y = 2.45;
  player.add(nameTag);
}

// Tap ring + mission marker
const ring = new THREE.Mesh(new THREE.RingGeometry(0.35, 0.55, 24), new THREE.MeshBasicMaterial({ color: '#ffcf3d', transparent: true, opacity: 0, depthWrite: false }));
ring.rotation.x = -Math.PI / 2; ring.position.y = 0.1; scene.add(ring);
const marker = new THREE.Mesh(new THREE.OctahedronGeometry(0.55), new THREE.MeshLambertMaterial({ color: '#ffcf3d', emissive: '#ffb000', emissiveIntensity: 0.6 }));
marker.visible = false; scene.add(marker);

// ---------- UI ----------
let net = null;
const ui = new UI(game, {
  previewLook: look => player.setLook(fullLook(look)),
  goTo: (place, action) => { if (place) walkToPlace(place, action); },
  claimDaily: r => { if (r.claimed) return; r.claimed = true; game.apply('MissionReward', r.pay, `Daily streak day ${r.streak}`); if (r.rep) game.change('rep', r.rep, true); game.save(true); game.emit('changed'); sfx.moneyIn(); },
  league: () => cloud.league(),
  myUni: () => ({ id: game.s?.school, score: game.state ? leagueScore(game.s, thisWeek()) : 0 }),
  uniName: id => uniById(id).name,
  report: (name, text, reason) => cloud.report(name, text, reason),
  onShare: () => { cloud.log('share_card', { uni: game.s?.school }); if (!game.s.flags.sharedCard) { game.s.flags.sharedCard = true; game.change('rep', 3, true); game.notify('🪪 Thanks for sharing! +3 Rep', 'good'); game.emit('changed'); } },
  onActivity: (id) => (id === 'Lecture' && inside?.id === 'lecture' ? startLecture() : false),
  cardInfo: () => {
    const u = uniById(game.s?.school || profile?.uni), c = COURSES.find(x => x.id === (game.s?.course || profile?.course));
    return { name: profile.name, look: profile.look, lost: !!game.s.flags.lostCard, uniName: u.name, uniShort: u.short, uniColour: u.colour, uniColour2: u.colour2, studentNo: game.s?.studentNo || profile?.studentNo, courseName: c && c.id !== 'general' ? c.name : 'Foundation Year' };
  },
  sfx: name => (sfx[name] || sfx.tap)(),
  studio: new Studio(),
  lookWith: st => fullLook(profile?.look || defaultLook, { ...(game.state || { outfit: 'royal' }), ...st }),
  claimStore: () => claimStore(),
  storeOpened: () => { storeWatchUntil = Date.now() + 10 * 60 * 1000; },
  beep: ok => (ok ? sfx.moneyIn() : sfx.bad()),
  tryOn: item => {
    if (!item) return player.setLook(fullLook(profile.look));
    const st = { ...game.s };
    if (['track', 'hoodie', 'tee'].includes(item.cat || 'track')) st.outfit = item.id; else if (item.cat === 'cap') st.cap = item.id; else st.shoes = item.id;
    player.setLook(fullLook(profile.look, st));
  },
  isMuted, toggleMute,
  musicOn: () => isMusicOn(), toggleMusic: () => { unlockAudio(); toggleMusic(); },
  gfx: () => gfx, setGfx: v => { try { localStorage.setItem('freshers_gfx', v); } catch { /* ignore */ } location.reload(); },
  startTutorial: () => startTutorial(),
  cloud,
  localSummary: () => Cloud.localSummary(),
  applyCloud: async sv => { const ok = Cloud.applyLocal(sv); if (ok) game.state = null; return ok; },
  onSheet: open => { sheetOpen = open; if (open) { path = []; pendingPlace = null; pendingStudent = null; } },
  openPhone: app => phone.open(app || 'home'),
  getLook: () => profile.look,
  onCampus: () => phone?.onCampus(),
  countdown: ms => countdown(ms),
  personSay: (person, text) => bubble(person.char || person.c, `${person.name}: ${text}`),
  personBye: person => { person.talkUntil = 0; },
  goHomePlace: () => homePlace(),
  tube: id => tubeTo(id),
  ride207: () => ride207(),
  busEta: () => transit.busEta('campus'),
  trainEta: () => transit.trainState(),
  sleepAction: kind => bedAction(kind),
});
const phone = new Phone(game, ui, {
  cloud: () => cloud,
  payUrl: (p, target) => Cloud.payUrl(p, target, cloud.email),
  goTo: place => { if (place) walkToPlace(place); },
  net: () => net,
  sendCampus: text => net?.sendChat(text),
  nearestPlaceId: () => {
    let best = null, bd = 12;
    for (const p of PLACES) { const d = Math.hypot(player.position.x - p.door[0], player.position.z - p.door[1]); if (d < bd) { bd = d; best = p.id; } }
    return best || 'default';
  },
  onPost: post => net?.sendPost({ name: post.who, text: post.text, likes: post.likes, ...(post.img && post.img.length < 90000 ? { img: post.img } : {}) }),
  ring: () => { sfx.notify(); setTimeout(() => sfx.notify(), 350); setTimeout(() => sfx.notify(), 700); },
  snap: (c, o) => takeSnap(c, o),
  audioCtx: () => { if (isMuted()) return null; unlockAudio(); return getCtx(); },
  sfx: name => (sfx[name] || sfx.tap)(),
  placeHere: () => inside?.place || null,
  dashOrders: () => dashOrders(),
  startDelivery: o => startDelivery(o),
  cancelDelivery: () => endDelivery(false, 'Order cancelled.'),
  delivery: () => job,
  goLive: () => goLive(),
  openMap: focus => { phone.close(); map3d.open(focus); },
  cab: id => { phone.close(); const p = PLACES.find(x => x.id === id); if (p) takeCab(p); },
  cabQuote: id => { const p = PLACES.find(x => x.id === id); return p ? game.cabQuote(herePos(), p.door) : null; },
  homeId: () => homePlace().id,
  liveSpot: () => inside?.place?.name || (nearPlace()?.name) || 'out and about',
});
game.on('incoming', id => setTimeout(() => phone.incoming(id), 80));
game.on('restyle', look => {
  profile.look = { ...profile.look, hair: look.hair, hairStyle: look.hairStyle };
  saveProfile(profile);
  player.setLook(fullLook(profile.look));
  net?.sendLook(fullLook(profile.look));
});
let sheetOpen = false;

game.on('notify', (t, kind) => { if (kind === 'bad') sfx.bad(); else if (kind === 'mission') sfx.mission(); else sfx.notify(); });
game.on('money', d => (d > 0 ? sfx.moneyIn() : sfx.moneyOut()));
game.on('activity', () => sfx.action());
game.on('look', () => { player.setLook(fullLook(profile.look)); net?.sendLook(fullLook(profile.look)); });
game.on('mission', () => updateMarker());

// ---------- launch flow ----------
function startPlaying(fresh) {
  if (fresh) {
    game.wipe();
    applyCourse(profile.course);
    game.newGame(profile);
  } else if (!game.load()) {
    game.newGame(profile);
  }
  applyCourse(game.s.course);
  cloud.log(fresh ? 'new_game' : 'continue', { course: game.s.course, day: game.s.day });
  player.setLook(fullLook(profile.look));
  setNameTag(nameTagText());
  setTimeout(() => claimStore(), 4000);
  if (fresh) setTimeout(() => startTutorial(), 1500);
  // Daily streak (a fresh game counts as day 1 without the pop-up; it's paid with the first-day bonus).
  const daily = checkDaily(game.s);
  if (daily && fresh) { game.apply('MissionReward', daily.pay, 'Daily streak day 1'); game.save(true); }
  else if (daily) setTimeout(() => ui.showDaily(daily, thisWeek(), STREAK_PAY), 2500);
  setTimeout(postLeague, 8000);
  if (fresh && game.intl) {
    game.s.pos = [-50, -3.4];
    game.notify(`${game.country.flag} Welcome to the UK! You landed at Heathrow and got the train to campus. Drop your suitcase at your Student House, then check the Story app to get settled.`, 'mission');
  }
  if (game.s.pos) player.position.set(game.s.pos[0], 0, game.s.pos[1]);
  ui.showHud();
  updateRide();
  updateMarker();
  game.paused = false;
  game.notify(`Welcome to ${uniById(game.s.school || profile?.uni).name}, ${profile.name}. Tap the gold button to see where to go.`, 'mission');
  net = new Net(scene, ui);
  net.handlers = {
    onDM: p => phone.receiveDM(p),
    onPost: p => game.addPost(p.name || 'Fresher', String(p.text || '').slice(0, 80), Number(p.likes) || 0, false, typeof p.img === 'string' && p.img.startsWith('data:image/') ? Snaps.add(p.img, false) : null),
    onVN: p => { if (typeof p.b64 === 'string' && p.b64.startsWith('data:audio')) phone.receiveDM({ id: p.id, name: p.name, text: '🎤 Voice note' }, { vn: { dur: Math.min(9, Number(p.dur) || 3), id: VoiceNotesAdd(p.b64) } }); },
    onSnap: p => { if (typeof p.img === 'string' && p.img.startsWith('data:image/')) phone.receiveDM({ id: p.id, name: p.name, text: p.caption ? String(p.caption).slice(0, 60) : '📷 Snap' }, { snap: Snaps.add(p.img, false) }); },
    onPlayers: () => phone.onPlayers(),
    onGift: p => {
      if (game.apply('Gift', Math.min(1000, Number(p.amount) || 0), `Gift from ${p.name}`)) {
        game.notify(`🎁 ${p.name} sent you £10!`, 'money');
        phone.receiveDM({ id: p.id, name: p.name, text: '🎁 Sent you £10' });
      }
    },
  };
  net.connect({ name: profile.name, look: fullLook(profile.look) });
  streets.sync(); syncAd(); billboards.refresh(); syncSuitcase();
  phone.badge();
  if (game.s.gameOver) setTimeout(() => ui.showGameOver(), 400);
}

function showTitle() {
  const hasSave = Game.hasSave() && !!profile;
  ui.showTitle({
    hasSave, profile,
    onContinue: () => startPlaying(false),
    onNew: () => applyThen(() => startPlaying(true)),
    onEdit: () => createThen(() => showTitle()),
  });
}

// ---------- Freshers Store: hand out paid items once Stripe has confirmed them ----------
let storeWatchUntil = 0, claiming = false;
async function claimStore() {
  if (!game.state || claiming || !cloud.user) return 0;
  claiming = true;
  let n = 0;
  try {
    for (const r of await cloud.claimPurchases()) {
      const g = r.product?.grant_data || {};
      if (g.cash) game.apply('StorePurchase', g.cash, r.product?.name || 'Store purchase');
      if (g.outfit && !game.s.owned.includes(g.outfit)) game.s.owned.push(g.outfit);
      if (g.flag) game.s.flags[g.flag] = true;
      game.notify(`🛍️ Thanks for your purchase! ${r.product?.name || 'Your item'} is in your game.`, 'money');
      n++;
    }
    if (n) { if (game.s.flags.supporter) setNameTag(nameTagText()); game.save(true); game.emit('changed'); sfx.mission(); }
  } finally { claiming = false; }
  return n;
}
function nameTagText() { return `${game.s.flags?.supporter ? '⭐ ' : ''}${game.intl ? `${game.country.flag} ` : ''}${profile.name}`; }
setInterval(() => { if (Date.now() < storeWatchUntil) claimStore(); }, 15000);
document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() < storeWatchUntil) claimStore(); });

/** New game: apply to uni, get an offer, enrol, get your student ID. */
function applyThen(next) {
  startApplication(ui, profile || { name: '', look: defaultLook }, p => {
    profile = p;
    saveProfile(p);
    player.setLook(fullLook(p.look));
    const info = { uni: p.uni, course: p.course, country: p.country, grades: p.grades, decision: p.decision, stage: p.about?.stage || null, real_uni: p.about?.realUni || null, updates_ok: !!p.about?.updates };
    cloud.log('enrolled', info);
    cloud.saveInfo?.(info);
    next();
  });
}
function createThen(next) {
  ui.showCreator(profile || { name: '', look: defaultLook }, p => {
    profile = p;
    saveProfile(p);
    if (game.state) { game.s.name = p.name; game.s.look = p.look; }
    player.setLook(fullLook(p.look));
    next();
  });
}

// ---------- inside buildings ----------
let inside = null;            // the Interior you're in, or null on campus
const interiors = {};
let pendingHotspot = null, afterCard = null, seated = false;
const W = () => inside || world;

function enterInterior(place, action) {
  if (trip?.mode === 'tube' && place.id === trip.from.id && !trip.tapped) setTimeout(tubeTripInside, 500);
  if (place.club) {
    const h = game.s.hour;
    if (!(h >= 20 || h < 4)) { game.notify(`${place.name} is closed. Doors open at 20:00.`, 'bad'); return; }
    const night = h < 6 ? game.s.day - 1 : game.s.day;
    if (game.s.titles?.ents && game.s.flags['club_' + place.id] !== night) { game.s.flags['club_' + place.id] = night; game.notify(`🎉 Ents Officer: free entry to ${place.name}.`, 'good'); }
    if (game.s.flags['club_' + place.id] !== night) {
      if (!game.apply('Social', CLUB_ENTRY, `${place.name} entry`)) { game.notify("The bouncer says you can't afford the £8 entry.", 'bad'); return; }
      game.s.flags['club_' + place.id] = night;
      game.notify(`Paid £8 entry. Welcome to ${place.name}! (${GENRES[place.club].name})`, 'money');
      if (game.s.flags.clubMate === night && !game.s.flags.clubMateDone) {
        game.s.flags.clubMateDone = night;
        game.change('rep', 3, true); game.change('stress', -6, true);
        game.notify(`${game.s.flags.clubMateName} met you at ${place.name} 🪩 Rep +3`, 'good');
        game.emit('changed');
      }
    }
  }
  if (place.home && game.s.housing !== place.home) { ui.showHomeOffer(place); return; }
  standUp(true);
  if ((place.id === 'halls' || place.home) && game.intl && !game.s.flags.unpacked) {
    game.s.flags.unpacked = game.s.day;
    game.notify('🧳 Suitcase unpacked. This is home now. Text Mum to say you arrived.', 'good');
    syncSuitcase();
  }
  companionVisit(place);
  if (place.club) game.completed('Club');
  if (place.venue) {
    const t = game.ticketTonight(place.venue);
    if (!t.show) { game.notify(`${place.name} is dark tonight. Check the Box Office for show nights.`, 'bad'); return; }
    if (!t.open) { game.notify(`Doors open at 19:30 for ${t.show.act}. Get a ticket at the Box Office.`, 'bad'); return; }
    if (!t.ticket) { game.notify(`🎟️ No ticket for ${t.show.act} tonight. Buy one at the Box Office (next door) or in your phone Wallet.`, 'bad'); return; }
    game.notify(`🎟️ Ticket scanned. Welcome to ${t.show.name}: ${t.show.act}!`, 'good');
  }
  const it = (interiors[place.id] ||= new Interior(scene, place.id, place));
  if (it.stage) { const t = game.ticketTonight(place.venue); it.stage.draw(t.show ? t.show.act.toUpperCase() : place.name, t.show ? [t.show.name, t.show.blurb] : [], '#05060a', '#ffcf3d'); }
  if (inside && inside !== it) inside.show(false);
  inside = it;
  it.show(true);
  if (it.setDecor) it.setDecor(game.s.decor);
  path = []; pendingPlace = null; pendingStudent = null; pendingHotspot = null; afterCard = null;
  player.position.set(it.entrance[0], 0, it.entrance[1]);
  player.rotation.y = Math.PI;
  cam.target.copy(player.position);
  document.body.classList.add('indoors');
  updateRide();
  updateMusic();
  sfx.action();
  game.notify(`You walked into the ${place.name}.`);
  updateMarker();
  if (action) walkToAction(action);
}

function exitInterior() {
  if (!inside) return;
  const p = inside.place;
  if (inside.gate && inside.sideOf(player.position.z) === 'in' && !hotspotOfKind('tubein')) game.forgotTapOut();
  if (meal && meal.at === inside.id) { if (meal.plate) inside.group.remove(meal.plate); game.notify('You left your food behind.', 'bad'); meal = null; player.eating = false; }
  standUp(true);
  inside.show(false);
  inside = null;
  seated = false; player.sitting = false;
  path = []; pendingHotspot = null; afterCard = null;
  player.position.set(p.door[0], 0, p.door[1] + (p.door[1] > p.z ? 1.4 : -1.4));
  player.rotation.y = p.door[1] > p.z ? 0 : Math.PI;
  cam.target.copy(player.position);
  document.body.classList.remove('indoors');
  updateRide();
  updateMusic();
  updateMarker();
  if (trip?.exiting && trip.to.id === p.id) { const t = trip.target; trip = null; if (Array.isArray(t) || t.id !== p.id) setTimeout(() => finishTrip(t), 300); }
}

const KIND_FOR = { TapIn: 'card', Register: 'register', Borrow: 'kiosk', BuyOutfit: 'shop' };
function hotspotOfKind(kind) { return inside?.hotspots.find(h => h.kind === kind) || null; }
function hotspotFor(action) {
  if (!inside || !action) return null;
  if (KIND_FOR[action]) return hotspotOfKind(KIND_FOR[action]);
  const a = action.startsWith('Lecture') ? 'Lecture' : action;
  return inside.hotspots.find(h => (h.actions || []).some(x => x === a || ACTIVITIES[x]?.tags?.includes(a))) || null;
}
function walkToAction(action) { const h = hotspotFor(action); if (h) walkToHotspot(h); }

let autoLecture = false;
function walkToHotspot(h) {
  // On the other side of the card gates? Tap in (or out) at the reader on your side first.
  const g = inside.gate;
  if (g && !g.open && h.kind !== 'card' && h.kind !== 'cardout' && h.kind !== 'tubein') {
    const mine = inside.sideOf(player.position.z), theirs = inside.sideOf(h.z);
    if (mine !== theirs) {
      if (hotspotOfKind('tubein')) {
        // Tube: leaving the platform is free (barriers open as you walk up); going in means tapping in
        if (mine === 'in') inside.openGates(true, player.position.z);
        else { game.notify('Tap in with your Oyster at the barriers first.'); h = hotspotOfKind('tubein'); }
      } else { afterCard = h; h = hotspotOfKind(mine === 'out' ? 'card' : 'cardout'); }
    }
  }
  pendingHotspot = h; pendingPlace = null; pendingStudent = null;
  const [x, z] = inside.toWorld(h);
  walkTo(x, z);
}

function useHotspot(h) {
  const place = inside.place;
  if (h.kind === 'exit') return exitInterior();
  if (h.kind === 'order') return showFoodMenu();
  if (h.kind === 'tubein') return tubeTapIn();
  if (h.kind === 'board') return boardTrain();
  if (h.kind === 'machine') return game.notify(`🎫 Oyster: ${game.s.flags.oyster ? 'you have one.' : '£5 for the card (first trip).'} Every Central line trip is £2.80, taken from your bank when you tap in.`, 'info');
  const carryOn = () => { if (afterCard) { const n = afterCard; afterCard = null; setTimeout(() => walkToHotspot(n), 150); } };
  if (h.kind === 'card' || h.kind === 'cardout') {
    const out = h.kind === 'cardout';
    if (inside.gate.open) return carryOn();
    return ui.showCard({ title: `${place.name}: tap ${out ? 'out' : 'in'}`, onTap: () => ({ ok: true, text: out ? 'TAPPED OUT ✓ See you soon' : 'ACCESS GRANTED ✓ Tapped in' }) }, ok => {
      if (!ok) { afterCard = null; return; }
      if (out) game.tapOut(place.name); else game.tapIn(place.name);
      inside.openGates(true, player.position.z);
      carryOn();
    });
  }
  if (h.kind === 'register') {
    return ui.showCard({ title: 'Lecture attendance register', onTap: () => game.registerAttendance() }, ok => {
      if (ok && autoLecture && game.currentLecture()) setTimeout(() => walkToHotspot(hotspotOfKind('seat')), 150);
      else autoLecture = false;
    });
  }
  if (h.kind === 'kiosk') return ui.showCard({ title: 'Library self-service', onTap: () => ({ ok: true, text: 'CARD READ ✓' }) }, ok => { if (ok) setTimeout(() => ui.showLibrary(), 150); });
  if (h.kind === 'shop') return ui.showShop(h.cat);
  if (h.kind === 'drops') return ui.showDrops();
  if (h.kind === 'live') return goLive();
  if (h.kind === 'tiktok') return openLink(Feeds.live?.url, Feeds.live?.on ? Feeds.live.title : 'DEGESH on TikTok', Feeds.live?.url ? 'Follow DEGESH for drops and lives.' : "DEGESH's TikTok link isn't set yet (it's added from the admin page).");
  if (h.kind === 'show') {
    const show = game.watchShow(place.venue);
    if (show) { seated = false; updateMusic(); }
    return;
  }
  if (h.id === 'bed' && bedSeat()) { const b = bedSeat(); if (lounging !== b) { standUp(true); return goSit(b); } return ui.showBed(); }
  if (h.kind === 'board') return phone.open('timetable');
  if (h.kind === 'wardrobe') return ui.showWardrobe();
  if (h.kind === 'seat') {
    if (game.currentLecture() && !game.isRegistered() && !game.blocked('Lecture')) {
      autoLecture = true;
      game.notify('Register your attendance first: tap your card on the green reader.');
      return walkToHotspot(hotspotOfKind('register'));
    }
    if (autoLecture && game.currentLecture()) { autoLecture = false; if (startLecture()) return; }
  }
  if (h.kind === 'seat') return ui.openPlace({ ...place, name: 'Weston Hall', blurb: `Your lectures. ${game.nextLectureText()}`, actions: ['Lecture'] });
  ui.openPlace({ ...place, name: `${place.name}: ${h.label}`, blurb: h.blurb || place.blurb, actions: h.actions });
}

function nearHotspot() {
  if (!inside) return null;
  for (const h of inside.hotspots) { const [x, z] = inside.toWorld(h); if (Math.hypot(player.position.x - x, player.position.z - z) < 1.5) return h; }
  return null;
}

// A real lecture: you sit down, the slides play on the projector, then a quick question.
function startLecture(seatAt = null) {
  if (game.blocked('Lecture')) return false; // the menu shows why
  if (!game.isRegistered()) {
    ui.close();
    autoLecture = true;
    game.notify('Register your attendance first: tap your card on the green reader.');
    walkToHotspot(hotspotOfKind('register'));
    return true;
  }
  const lec = game.currentLecture();
  const sets = LECTURE_CONTENT[lec.module] || LECTURE_CONTENT['Intro to Uni Life'];
  const content = sets[Math.floor(Math.random() * sets.length)];
  const late = game.s.hour > lec.start + 0.25;
  ui.close();
  const [sx, sz] = seatAt ? [seatAt.x, seatAt.z] : inside.seats[0];
  path = [];
  player.position.set(inside.ox + sx, 0, sz);
  player.rotation.y = Math.PI;
  player.sitting = true; seated = true;
  inside.slides.draw(lec.module, [content.slides[0]]);
  if (late) game.notify('You walked in late. The lecturer gives you a look.', 'bad');
  ui.showLecture({ module: lec.module, slides: content.slides, q: content.q, a: content.a, late, onSlide: t => inside.slides.draw(lec.module, [t]) }, correct => {
    game.doActivity('Lecture');
    if (correct) { game.change('grades', 2, true); game.notify('You got the question right. Bonus Grades +2', 'good'); game.emit('changed'); }
    inside.slides.draw('Weston Hall', ["That's all for today", 'Remember your coursework deadlines']);
    player.sitting = false; seated = false;
    player.position.set(inside.ox, 0, -0.2);
  });
  return true;
}


// ---------- Snap camera: renders the scene from a phone camera into a small canvas ----------
const snapCam = new THREE.PerspectiveCamera(62, 0.75, 0.1, 400);
function takeSnap(target, o) {
  const w = target.width, h = target.height, dom = renderer.domElement, pr = renderer.getPixelRatio();
  const p = player.position, yaw = player.rotation.y;
  const fx = Math.sin(yaw), fz = Math.cos(yaw), rx = Math.cos(yaw), rz = -Math.sin(yaw);
  const head = player.sitting ? 1.15 : (game.s?.riding ? 1.75 : 1.6);
  if (o.selfie) {
    snapCam.fov = 62;
    snapCam.position.set(p.x + fx * 1.75 + rx * 0.35, head + 0.25, p.z + fz * 1.75 + rz * 0.35);
    snapCam.lookAt(p.x + rx * 0.05, head - 0.15, p.z + rz * 0.05);
  } else {
    snapCam.fov = 58;
    snapCam.position.set(p.x + fx * 0.45, head, p.z + fz * 0.45);
    snapCam.lookAt(p.x + fx * 10, head - 0.8, p.z + fz * 10);
  }
  // fit the render into the corner of the canvas, small and cheap
  const k = Math.min(1, (dom.width - 2) / w, (dom.height - 2) / h);
  const rw = Math.floor(w * k), rh = Math.floor(h * k);
  snapCam.aspect = rw / rh; snapCam.updateProjectionMatrix();
  const hide = [marker, ring, gpsLine, dashLine, nameTag].filter(Boolean);
  const was = hide.map(m => m.visible);
  hide.forEach(m => { m.visible = false; });
  const playerWas = player.visible;
  if (!o.selfie) player.visible = false;
  renderer.setViewport(0, 0, rw / pr, rh / pr);
  renderer.render(scene, snapCam);
  const ctx = target.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(dom, 0, dom.height - rh, rw, rh, 0, 0, w, h);
  renderer.setViewport(0, 0, dom.width / pr, dom.height / pr);
  hide.forEach((m, i) => { m.visible = was[i]; });
  player.visible = playerWas;
  renderer.render(scene, camera);
  applyFilter(ctx, w, h, o.filter);
  decorate(ctx, w, h, { sticker: o.sticker, caption: o.caption, place: o.place });
}

// ---------- FoodDash deliveries ----------
const FOODS = [
  { from: 'jollof', icon: '🥧', food: ['Pie, mash & liquor', 'Steak & ale pie', 'Pie & chips', 'Sausage roll x3'] },
  { from: 'chicken', icon: '🍗', food: ['6 wings & chips', 'Chicken burger meal', 'Family bucket', 'Peri-peri wrap'] },
  { from: 'wok', icon: '🍜', food: ['Chow mein', 'Sweet & sour chicken', 'Egg fried rice x2', 'Katsu curry'] },
];
let job = null, orders = [], ordersHour = -1;
const jobEl = document.getElementById('job');
const dashMarker = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.1, 4), new THREE.MeshLambertMaterial({ color: '#39d98a', emissive: '#1b8a52', emissiveIntensity: 0.7 }));
dashMarker.rotation.x = Math.PI; dashMarker.visible = false;
scene.add(dashMarker);
const dashMat = new THREE.LineDashedMaterial({ color: '#39d98a', dashSize: 0.9, gapSize: 0.5, transparent: true, opacity: 0.9 });
let dashLine = null, dashRouteT = 0;
function dashOrders() {
  const key = game.s.day * 100 + Math.floor(game.s.hour);
  if (key !== ordersHour) {
    ordersHour = key;
    orders = [0, 1, 2].map(() => {
      const r = FOODS[Math.floor(Math.random() * FOODS.length)];
      const from = PLACES.find(p => p.id === r.from);
      const to = ADDRESSES[Math.floor(Math.random() * ADDRESSES.length)];
      const dist = Math.round(Math.hypot(from.door[0] - to.x, from.door[1] - to.z) * 1.3 + Math.hypot(player.position.x - from.door[0], player.position.z - from.door[1]) * 0.3);
      const pay = Math.min(3000, 350 + Math.round(dist * 6 / 10) * 10);
      return { icon: r.icon, food: r.food[Math.floor(Math.random() * r.food.length)], from, to, dist, pay, time: 25 + dist / 2.2 };
    });
  }
  return orders;
}
function startDelivery(o) {
  if (job) { game.notify('Finish your current order first.', 'bad'); return false; }
  if (game.s.stats.energy < 8) { game.notify('Too tired to deliver. Rest first.', 'bad'); return false; }
  const left = 25000 - (game.s.incomeToday.Delivery || 0);
  if (left < o.pay) { game.notify("You've hit today's FoodDash limit. Come back tomorrow.", 'bad'); return false; }
  orders = orders.filter(x => x !== o);
  // bike/scooter/car make it easier; on foot you get a bit more time
  const t = o.time * (game.s.riding ? 1 : 1.6);
  job = { ...o, stage: 'pickup', left: t + Math.hypot(player.position.x - o.from.door[0], player.position.z - o.from.door[1]) / (game.s.riding ? 6 : 3), total: t };
  if (inside) exitInterior();
  sfx.action();
  game.notify(`🛵 New FoodDash order: pick up ${o.food} at ${o.from.name}.`, 'mission');
  cloud.log('dash_start', { pay: o.pay });
  return true;
}
function endDelivery(ok, msg) {
  if (!job) return;
  if (ok) {
    const tip = job.left > job.total * 0.45 ? Math.min(400, Math.round(job.pay * 0.3 / 10) * 10) : 0;
    game.apply('Delivery', job.pay + tip, `FoodDash: ${job.food}`);
    game.s.flags.dashDone = (game.s.flags.dashDone || 0) + 1;
    game.change('energy', -5, true); game.change('rep', 1, true);
    game.notify(`Delivered to ${job.to.name}! +${fmtMoney(job.pay)}${tip ? ` and a ${fmtMoney(tip)} tip 🙌` : ''}`, 'money');
    game.completed('Delivery');
    cloud.log('dash_done', { pay: job.pay, tip });
  } else game.notify(msg, 'bad');
  job = null;
  jobEl.classList.add('hidden');
  dashMarker.visible = false;
  if (dashLine) { scene.remove(dashLine); dashLine.geometry.dispose(); dashLine = null; }
  game.emit('changed');
}
const fmtMoney = p => '£' + (p / 100).toFixed(2);
function jobTarget() { return job.stage === 'pickup' ? [job.from.door[0], job.from.door[1]] : [job.to.x, job.to.z]; }
function updateDelivery(dt, now) {
  if (!job) return;
  if (!sheetOpen) job.left -= dt;
  const [tx, tz] = jobTarget();
  dashMarker.visible = !inside;
  dashMarker.position.set(tx, 3.8 + Math.sin(now / 250) * 0.25, tz);
  dashMarker.rotation.y += dt * 3;
  const d = Math.hypot(player.position.x - tx, player.position.z - tz);
  if (!inside && d < (game.s.riding === 'car' ? 4 : 2.8)) {
    if (job.stage === 'pickup') {
      job.stage = 'drop';
      job.left += 4;
      sfx.moneyIn();
      game.notify(`Picked up ${job.food}. Now deliver to ${job.to.name}.`, 'mission');
      dashRouteT = 0;
    } else return endDelivery(true);
  }
  if (job.left <= 0) return endDelivery(false, `Too late! The customer at ${job.to.name} cancelled.`);
  // route line, recomputed every second
  dashRouteT -= dt;
  if (dashRouteT <= 0 && !inside) {
    dashRouteT = 1;
    const route = findPath(world, [player.position.x, player.position.z], [tx, tz]);
    if (dashLine) { scene.remove(dashLine); dashLine.geometry.dispose(); dashLine = null; }
    if (route && route.length) {
      const pts = [new THREE.Vector3(player.position.x, 0.18, player.position.z), ...route.map(([x, z]) => new THREE.Vector3(x, 0.18, z))];
      dashLine = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), dashMat);
      dashLine.computeLineDistances();
      scene.add(dashLine);
    }
  }
  const secs = Math.max(0, Math.ceil(job.left));
  jobEl.classList.remove('hidden');
  jobEl.classList.toggle('late', secs < 15);
  jobEl.innerHTML = `🛵 ${job.stage === 'pickup' ? `Pick up at <b>${job.from.name}</b>` : `Deliver to <b>${job.to.name}</b>`} · ${Math.round(d)} m<br><span class="t">${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}</span> · ${fmtMoney(job.pay)}`;
}
jobEl.addEventListener('click', () => { if (job && !game.s.riding) { const [x, z] = jobTarget(); if (inside) exitInterior(); walkTo(x, z); } });

// ---------- billboards, street life, going live ----------
const billboards = new Billboards(scene, () => billboardSlides());
Feeds.on(() => { billboards.refresh(); phone.refresh(); });
game.on('ads', () => { billboards.refresh(); syncAd(); });
function syncAd() { const a = game.state ? game.activeAds[game.activeAds.length - 1] : null; net?.updateAd(a ? { text: a.text, colour: a.colour } : null); }
function billboardSlides() {
  const out = [];
  const up = Feeds.upcoming;
  if (up) out.push({ kind: 'drop', drop: up, upcoming: true, countdown: 'DROPS ' + countdown(up.releaseAt).toUpperCase(), link: up.url });
  for (const d of Feeds.released.slice(0, 3)) out.push({ kind: 'drop', drop: d, link: d.url });
  if (Feeds.live?.on && Feeds.live.url) out.push({ kind: 'live', title: Feeds.live.title, link: Feeds.live.url }, { kind: 'live', title: Feeds.live.title, link: Feeds.live.url });
  if (game.state) {
    const next = game.showsOnSale()[0];
    if (next) out.push({ kind: 'show', show: next.show, when: next.label + ' 20:00', venue: next.show.venue === 'arena' ? 'Westway Arena' : 'Laugh Factory' });
    for (const a of game.activeAds) out.push({ kind: 'player', headline: a.text, colour: a.colour, by: a.by });
  }
  for (const a of Feeds.ads) out.push({ ...a, kind: 'sponsor' });
  if (net) for (const a of net.ads.values()) out.push({ kind: 'player', headline: a.text, colour: a.colour, by: a.by, online: true });
  out.push(
    { kind: 'house', icon: '🛵', title: 'FoodDash', sub: 'Deliver food around the city. Fast drops get tips.', foot: 'Open the FoodDash app', colour: '#e0262f' },
    { kind: 'house', icon: '📢', title: 'Your ad here', sub: 'Put your name on every billboard in the city.', foot: 'AdSpace Agency · Eastside', colour: '#121214' },
    { kind: 'house', icon: '🏷️', title: 'Advertise your brand', sub: 'Real brands on every billboard, from £15 a week.', foot: 'Tap · Freshers Ads Manager', colour: '#2747ff' },
    { kind: 'house', icon: '🪩', title: 'Six clubs. Six sounds.', sub: 'Afrobeats, Grime, Dancehall, Bhangra, House, Jazz.', foot: 'Open 20:00 to 04:00', colour: '#4b1fff' },
    { kind: 'house', icon: '🏷️', title: 'Find the DGH tags', sub: '20 DEGESH tags are hidden around the map.', foot: 'Find all 20 for the Gold Tag tracksuit', colour: '#1a38d9' },
  );
  return out;
}
const escHtml = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function openLink(url, title, blurb) {
  const w = ui.open(`<h2>${escHtml(title || 'Open link')}</h2><p class="sub">${escHtml(blurb || '')}</p>${url ? `<a class="reallink" href="${escHtml(url)}" target="_blank" rel="noopener" id="lnk">Open ${new URL(url).hostname.replace('www.', '')} ↗</a>` : ''}<button class="ghost" id="xClose">Close</button>`);
  w.querySelector('#xClose').onclick = () => ui.close();
  w.querySelector('#lnk')?.addEventListener('click', () => setTimeout(() => ui.close(), 300));
}
function tapBillboard(b) {
  const s = b.slide;
  if (!s) return;
  if (s.kind === 'drop') return ui.showDrops();
  if (s.kind === 'live') return openLink(s.link, '🔴 ' + (s.title || 'DEGESH is live'), 'Watch the DEGESH live on TikTok.');
  if (s.kind === 'sponsor') return openLink(s.link, s.brand || 'Sponsor', s.headline);
  if (s.kind === 'show') return ui.showBoxOffice();
  if (s.kind === 'player') return game.notify(`📢 Ad by ${s.by}. Book your own at the AdSpace Agency in Eastside.`);
  if (s.title === 'FoodDash') return phone.open('fooddash');
  if (s.title === 'Your ad here') return walkToPlace(PLACES.find(p => p.id === 'adagency'));
  if (s.title === 'Advertise your brand') return PORTAL ? phone.open('story') : window.open('./ads.html', '_blank', 'noopener');
  if (s.title?.startsWith('Six clubs')) return phone.open('nightlife');
  return phone.open('story');
}
const nearbyEl = document.getElementById('nearby');
let nearbyEvent = null;
nearbyEl.addEventListener('click', () => { if (nearbyEvent) ui.showStreetEvent(nearbyEvent); });
const streets = setupStreets({
  scene, world, game, player, sfx, car, makeVehicle, makeLabel, makeCharacter, ui,
  onNearby: e => {
    if (e?.id !== nearbyEvent?.id || !!e !== !nearbyEl.classList.contains('hidden')) {
      nearbyEvent = e;
      nearbyEl.classList.toggle('hidden', !e || sheetOpen);
      if (e) nearbyEl.textContent = `${e.icon} ${e.name} · tap to join`;
    }
  },
});
game.on('tags', () => streets.sync());
let liveNow = null;
function goLive() {
  const why = game.liveBlocked();
  if (why) return game.notify(why, 'bad');
  if (liveNow) return;
  const spot = inside?.id || nearPlace()?.id || 'campus';
  const setup = game.liveSetup(spot);
  ui.close();
  game.notify('🔴 You are live! Shout out viewers and show your fit.', 'good');
  liveNow = startLive({ game, sfx, setup, friends: Object.keys(game.s.friends), onEnd: (peak, gifts) => { liveNow = null; game.endLive(peak, gifts); } });
}

// ---------- sit, lie down and rest: benches, sofas, chairs, beds ----------
let lounging = null, pendingSeat = null, restT = 0;
const standBtn = document.getElementById('standBtn');
standBtn.addEventListener('click', e => {
  const a = e.target.closest('[data-l]')?.dataset.l;
  if (a === 'up') standUp();
  if (a === 'phone') phone.open('home');
  if (a === 'doze') {
    if (game.s.flags.doze === game.s.day) return game.notify('You already dozed off once today.', 'bad');
    game.s.flags.doze = game.s.day;
    game.advance(1); game.change('energy', 10, true); game.change('stress', -4, true); game.emit('changed');
    game.notify('😴 You dozed off for an hour. Energy +10', 'good');
  }
  if (a === 'bed') ui.showBed();
  if (a === 'sleep' || a === 'nap') bedAction(a);
  if (a === 'order') showFoodMenu();
  if (a === 'eat') eatMeal();
  if (a === 'bell' && busRide) { busRide.bell = true; busBarKey = ''; sfx.busBell(); game.notify(`🔔 Ding! The bus will stop at ${BUS_STOPS[transit.nextStop()].name}.`); }
  if (a === 'off') getOffBus();
  if (a === 'board') boardBus();
  if (a === 'nowait') { busWait = null; standBtn.classList.add('hidden'); game.notify('You stopped waiting for the bus.'); }
  if ((a === 'seat' || a === 'deck') && busRide) {
    const S = transit.SLOTS, deck = S[busRide.slot].deck, want = a === 'seat' ? deck : deck === 'top' ? 'lower' : 'top';
    const opts = S.map((s, i) => i).filter(i => S[i].deck === want && i !== busRide.slot);
    busRide.slot = opts[Math.floor(Math.random() * opts.length)];
    busBarKey = ''; sfx.action();
    game.notify(a === 'deck' ? (want === 'top' ? '⬆️ You went upstairs. Best view in London.' : '⬇️ You moved downstairs, near the doors.') : '🔄 You moved to another seat.');
  }
});
function goSit(st) {
  pendingSeat = st; pendingPlace = null; pendingStudent = null; pendingHotspot = null;
  const fx = st.from[0] + st.ox, fz = st.from[1];
  const d = Math.hypot(player.position.x - fx, player.position.z - fz);
  if (d < 1.2) return arrive();
  walkTo(fx, fz);
  // No clear path (furniture in the way)? Try walking up to the seat itself, and if that fails too, just sit.
  if (!path.length) walkTo(st.x + st.ox, st.z);
  if (!path.length) { pendingSeat = null; fadeTo(() => sitOn(st)); }
  seatT = performance.now();
}
let seatT = 0;
/** Quick dip to black and back (for sitting down where you can't walk, falling asleep, waking up). */
function fadeTo(mid, hold = 250) {
  const f = document.getElementById('dip');
  if (!f) { mid(); return; }
  f.classList.add('on');
  setTimeout(() => { mid(); setTimeout(() => f.classList.remove('on'), hold); }, 280);
}
function sitOn(st) {
  path = [];
  if (st.lecture && inside?.id === 'lecture' && game.currentLecture() && !game.blocked('Lecture')) {
    if (!game.isRegistered()) { autoLecture = true; game.notify('Register your attendance first: tap your card on the green reader.'); return walkToHotspot(hotspotOfKind('register')); }
    if (startLecture(st)) return;
  }
  player.position.set(st.x + st.ox, 0, st.z);
  player.rotation.y = st.face;
  player.sitting = false; player.lying = false;
  if (st.kind === 'bed') { player.lying = true; player.lieY = st.lieY || 0.85; } else { player.sitting = true; player.seatY = st.seatY ?? (st.kind === 'bench' ? 0.02 : 0); }
  lounging = st; restT = 0;
  document.body.classList.add('lounging'); if (nameTag) nameTag.visible = false;
  standBtn.classList.remove('hidden');
  renderLoungeBar();
  sfx.tap();
  if (st.kind === 'bed') game.notify(game.canSleep() ? 'You got into bed. Tap 😴 Sleep to sleep until morning.' : 'You lay down on your bed. Resting brings your Energy back.');
  else if (st.diner) {
    if (meal && !meal.plate && meal.at === inside?.id) { game.notify('Your order is on its way to your table.'); setTimeout(serveMeal, 2200); }
    else if (!meal) game.notify('Take a look at the menu: tap 📋 Order.');
  } else game.notify(`You sat down on ${st.label}. Resting slowly brings your Energy back.`);
}
function renderLoungeBar() {
  const st = lounging; if (!st) return;
  if (st.kind === 'bed') {
    const why = game.canSleep();
    standBtn.innerHTML = `<button data-l="sleep" class="${why ? 'dim' : 'gold'}">😴 Sleep</button><button data-l="nap">💤 Nap 1h</button><button data-l="phone">📱</button><button data-l="up" class="up">🛏️ Get up</button>`;
  } else if (st.diner) {
    const b = !meal ? '<button data-l="order" class="gold">📋 Order</button>' : !meal.plate ? '<button class="dim">⏳ Food on its way</button>' : meal.eating ? '<button class="dim">😋 Eating…</button>' : '<button data-l="eat" class="gold">🍴 Eat</button>';
    standBtn.innerHTML = `${b}<button data-l="phone">📱</button><button data-l="up" class="up">🧍 Stand up</button>`;
  } else standBtn.innerHTML = '<button data-l="doze">😴 Doze</button><button data-l="phone">📱 Phone</button><button data-l="up" class="up">🧍 Stand up</button>';
}
function standUp(silent = false) {
  if (!lounging) return;
  if (meal?.eating) { meal.eating = false; player.eating = false; }
  const st = lounging;
  lounging = null;
  player.sitting = false; player.lying = false; player.seatY = 0;
  document.body.classList.remove('lounging'); if (nameTag) nameTag.visible = true;
  if (!silent || inside) player.position.set(st.from[0] + st.ox, 0, st.from[1]);
  standBtn.classList.add('hidden');
}
function updateRest(dt) {
  if (!lounging || !game.state || sheetOpen || game.paused) return;
  restT += dt;
  if (restT > 6) { restT = 0; game.change('energy', lounging.kind === 'bed' ? 2 : 1, true); game.change('stress', -1, true); game.emit('changed'); }
}
const tmpV = new THREE.Vector3();
function bubble(char, text) {
  if (!char) return;
  if (char.userData.bubble) char.remove(char.userData.bubble);
  const b = makeLabel(text, { bg: 'rgba(255,255,255,0.94)', fg: '#111', size: 30, maxWidth: 440 });
  b.position.y = 2.8; char.add(b); char.userData.bubble = b;
  clearTimeout(char.userData.bubbleT);
  char.userData.bubbleT = setTimeout(() => { char.remove(b); if (char.userData.bubble === b) char.userData.bubble = null; }, 5000);
}
/** You walked up to someone: they stop, face you, and you get the talk menu. */
// ---------- hanging out: a friend walks around with you for a few hours ----------
let lastPerson = null, companion = null;
game.on('hangout', name => {
  if (!lastPerson || lastPerson.name !== name) return;
  endHangout(true);
  const c = lastPerson.char || lastPerson.c;
  companion = { p: lastPerson, c, name, until: game.s.day * 24 + game.s.hour + 3, visited: new Set() };
  companion.p.talkUntil = Infinity; companion.p.following = true;
  companion.tag = makeLabel(`👥 ${name}`, { size: 24, bg: 'rgba(57,217,138,0.92)', fg: '#06210f' });
  companion.tag.position.y = 2.45; c.add(companion.tag);
  ui.close();
});
function endHangout(silent = false) {
  if (!companion) return;
  const k = companion;
  companion = null;
  k.c.remove(k.tag);
  k.p.talkUntil = 0; k.p.following = false;
  if ('path' in k.p) k.p.path = [];
  if (!silent) { game.s.friends[k.name] = Math.min(100, (game.s.friends[k.name] || 0) + 5); game.notify(`👋 ${k.name} heads off. Great day out. Friendship +5`, 'good'); game.emit('changed'); }
}
function updateCompanion(dt) {
  if (!companion || !game.state) return;
  if (game.s.day * 24 + game.s.hour > companion.until) return endHangout();
  if (inside) return; // they wait outside
  const c = companion.c, p = player.position;
  const back = new THREE.Vector3(-Math.sin(player.rotation.y), 0, -Math.cos(player.rotation.y)).multiplyScalar(1.6);
  const tx = p.x + back.x + Math.cos(player.rotation.y) * 0.9, tz = p.z + back.z - Math.sin(player.rotation.y) * 0.9;
  const dx = tx - c.position.x, dz = tz - c.position.z, d = Math.hypot(dx, dz);
  let sp = 0;
  if (d > 25) { c.position.set(tx, 0, tz); }
  else if (d > 0.3) {
    sp = Math.min(game.s.riding ? 14 : 9, Math.max(2, d * 2.2));
    const st = Math.min(d, sp * dt);
    c.position.x += dx / d * st; c.position.z += dz / d * st;
    c.rotation.y = lerpAngle(c.rotation.y, Math.atan2(dx, dz), Math.min(1, dt * 10));
  } else c.rotation.y = lerpAngle(c.rotation.y, player.rotation.y, Math.min(1, dt * 4));
  c.visible = true;
  c.animate(dt, d > 0.3 ? sp : 0);
}
function companionVisit(place) {
  if (!companion || companion.visited.has(place.id)) return;
  companion.visited.add(place.id);
  game.s.friends[companion.name] = Math.min(100, (game.s.friends[companion.name] || 0) + 3);
  if (place.club || place.venue) game.change('rep', 2, true);
  game.notify(`👥 ${companion.name} came to ${place.name} with you. Friendship +3`, 'good');
  game.emit('changed');
}
function meetPerson(p) {
  lastPerson = p;
  p.talkUntil = performance.now() + 120000;
  const c = p.char || p.c;
  const wp = c.getWorldPosition(tmpV);
  player.rotation.y = Math.atan2(wp.x - player.position.x, wp.z - player.position.z);
  if (!inside) c.lookAt(player.position.x, 0, player.position.z);
  const where = inside?.place?.club ? 'club' : inside ? 'inside' : 'campus';
  p.colour = p.char ? '#2747ff' : '#8a3dff';
  ui.showPerson(p, where);
}
/** Your bed in this room, if there is one. */
function bedSeat() { return inside?.seatMeshes.map(m => m.userData.seat).find(s => s.kind === 'bed') || null; }
function bedAction(kind) {
  if (kind === 'sleep') {
    const why = game.canSleep();
    if (why) { ui.close(); return game.notify(why, 'bad'); }
    ui.close();
    const bed = !lounging || lounging.kind !== 'bed' ? bedSeat() : null;
    document.body.classList.add('asleep');
    fadeTo(() => { if (bed) { standUp(true); sitOn(bed); } game.sleep(); renderLoungeBar(); }, 1400);
    setTimeout(() => document.body.classList.remove('asleep'), 2200);
    return;
  }
  if (kind === 'nap') {
    if (game.s.flags.nap === game.s.day) return game.notify('You already napped today.', 'bad');
    game.s.flags.nap = game.s.day;
    game.advance(1); game.change('energy', 18, true); game.change('stress', -6, true); game.emit('changed');
    ui.close();
    return fadeTo(() => game.notify('😴 Power nap. Energy +18', 'good'), 700);
  }
  ui.close();
}

// ---------- your home, the big map, GPS waypoints and cabs ----------
/** Where you are on the map (the building's door while you're inside one). */
function herePos() { return inside ? [inside.place.door[0], inside.place.door[1]] : [player.position.x, player.position.z]; }
function homePlace() { return PLACES.find(p => p.id === (['halls', 'tower', 'vichouse'][game.s?.housing || 0])) || PLACES[0]; }
document.getElementById('bHome').addEventListener('click', () => { if (!game.state || sheetOpen) return; goHome(); });
function goHome() {
  const h = homePlace();
  if (inside?.id === h.id) return game.notify("You're home.");
  const [hx, hz] = herePos(), d = Math.hypot(hx - h.door[0], hz - h.door[1]);
  if (d > 70) { map3d.open(h.door); return map3d.pick(h); }
  walkToPlace(h);
}
let waypoint = null, wpLine = null, wpT = 0;
const wpMat = new THREE.LineDashedMaterial({ color: '#b07cff', dashSize: 0.9, gapSize: 0.5, transparent: true, opacity: 0.95 });
function setWaypoint(t) {
  waypoint = Array.isArray(t) ? [t[0], t[1]] : [t.door[0], t.door[1]];
  waypoint.name = Array.isArray(t) ? 'your pin' : t.name;
  wpT = 0;
  game.notify(`📍 GPS set to ${waypoint.name}. Follow the purple line.`);
}
function updateWaypoint(dt) {
  if (!waypoint) return;
  const d = Math.hypot(player.position.x - waypoint[0], player.position.z - waypoint[1]);
  if (d < 5) { game.notify(`📍 You've arrived at ${waypoint.name}.`); waypoint = null; }
  wpT -= dt;
  if (wpT > 0 && waypoint) return;
  wpT = 1;
  if (wpLine) { scene.remove(wpLine); wpLine.geometry.dispose(); wpLine = null; }
  if (!waypoint || inside) return;
  const route = findPath(world, [player.position.x, player.position.z], waypoint);
  if (!route?.length) return;
  const pts = [new THREE.Vector3(player.position.x, 0.2, player.position.z), ...route.map(([x, z]) => new THREE.Vector3(x, 0.2, z))];
  wpLine = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), wpMat);
  wpLine.computeLineDistances();
  scene.add(wpLine);
}
const fadeEl = document.getElementById('fade');
function takeCab(t) {
  const at = Array.isArray(t) ? t : t.door, name = Array.isArray(t) ? 'your pin' : t.name;
  if (game.s.riding === 'car') return game.notify("You're driving. Set the GPS and drive there yourself.", 'bad');
  const q = game.cabQuote(herePos(), at);
  if (!game.canAfford(q.price)) return game.notify(`The cab is ${fmtMoney(q.price)}. You can't afford it.`, 'bad');
  if (game.s.riding) game.toggleRide();
  fadeEl.innerHTML = `<div>🚕<b>Riding to ${name}</b><small>${q.metres} m · ${fmtMoney(q.price)}</small></div>`;
  fadeEl.classList.remove('hidden');
  sfx.action();
  setTimeout(() => {
    if (inside) exitInterior();
    if (!game.takeCab(q, name)) { fadeEl.classList.add('hidden'); return; }
    const out = Array.isArray(t) ? 0 : (t.door[1] > t.z ? 1.2 : -1.2);
    player.position.set(at[0], 0, at[1] + out);
    path = []; pendingPlace = null; waypoint = null;
    cam.target.copy(player.position);
    setTimeout(() => fadeEl.classList.add('hidden'), 500);
  }, 1300);
}
/** Ride the Tube: tap your Oyster at the barrier, then you come out at the other station. */
function etaText(sec) { return sec <= 6 ? 'due now' : `in ${Math.max(1, Math.ceil(sec / 20))} min`; }
const TRAIN_IN = 9;
let tubeWait = null;
function tubeTo(id) {
  const to = PLACES.find(p => p.id === id);
  if (!to) return;
  const from = nearestTube();
  const first = !game.s.flags.oyster, fare = 280;
  if (first) { if (!game.apply('Transport', 500, 'Oyster card')) return game.notify("You can't afford an Oyster card.", 'bad'); game.s.flags.oyster = true; game.notify('🟦 You got an Oyster card. Tap in and out at the barriers.', 'good'); }
  ui.showCard({ title: `Tap your Oyster: Central line to ${to.name}`, oyster: true, onTap: () => {
    if (!game.apply('Transport', fare, `Tube to ${to.name}`)) return { ok: false, text: 'SEEK ASSISTANCE · not enough credit' };
    return { ok: true, text: `GO ✓ £2.80 · ${to.name}` };
  } }, ok => {
    if (!ok) return;
    if (game.s.riding) game.toggleRide();
    if (from?.id === 'station') {
      // Ealing Broadway: you can see the train. Board if it's in, otherwise wait on the platform.
      const t = transit.trainState();
      if (t.phase === 'platform' && t.left > 3) return rideTube(to, t.left < 8 ? 'Doors closing! You jumped on.' : 'You found a seat.');
      tubeWait = to;
      player.position.set(-50, 0, -4.6); path = [];
      const eta = t.phase === 'platform' ? t.left + 44 : t.phase === 'arriving' ? t.eta : t.eta + TRAIN_IN;
      return game.notify(`🚇 Next train to ${to.name} ${etaText(eta)}. Wait here; it pulls in on Platform 1.`, 'info');
    }
    const wait = transit.tubeEta(from?.name.replace(' ⊖', '') || '', 'E');
    rideTube(to, `Train ${etaText(wait)}… on board.`, wait);
  });
}
function updateTubeWait() {
  if (!tubeWait || sheetOpen) return;
  const t = transit.trainState();
  if (t.phase === 'platform' && t.left > 2) { const to = tubeWait; tubeWait = null; sfx.notify(); rideTube(to, 'The train pulled in. You found a seat.'); }
}
function rideTube(to, line = 'Mind the gap', waitSec = 0) {
  fadeEl.innerHTML = `<div>🚇<b>Central line to ${to.name}</b><small>${line}</small></div>`;
  fadeEl.classList.remove('hidden');
  sfx.action();
  setTimeout(() => {
    if (inside) exitInterior();
    game.advance(0.2 + waitSec / 1800 + (regionOf(to.door[0], to.door[1]) === 'ma' ? 0.25 : 0));
    player.position.set(to.door[0], 0, to.door[1] - 1.4);
    path = []; pendingPlace = null; cam.target.copy(player.position);
    game.completed('Tube'); game.emit('changed');
    setTimeout(() => fadeEl.classList.add('hidden'), 500);
  }, 1600);
}

// ---------- restaurants: order at the counter (or from your table), it's brought over, you eat ----------
let meal = null; // { item, at, plate, eating }
function showFoodMenu() {
  const m = MENUS[inside?.id];
  if (!m) return;
  ui.showFoodMenu(m, item => orderFood(item));
}
function orderFood(item) {
  const m = MENUS[inside?.id];
  if (meal) return game.notify(meal.plate ? 'Finish what you have first.' : 'Your order is already on its way.', 'bad');
  if (!game.apply('Food', item.price, `${item.name}, ${m.title}`)) return game.notify("Card declined. You can't afford that.", 'bad');
  meal = { item, at: inside.id, n: 20 + Math.floor(Math.random() * 79) };
  sfx.action();
  if (lounging?.diner) { game.notify(`🧾 Order #${meal.n}: ${item.name}. It'll be right over.`); setTimeout(serveMeal, 2500); }
  else game.notify(`🧾 Order #${meal.n}: ${item.name}. Grab a seat at a table and we'll bring it over.`);
  renderLoungeBar();
}
function serveMeal() {
  if (!meal || meal.plate || !lounging?.diner || inside?.id !== meal.at) return;
  const [tx, tz] = lounging.table;
  meal.plate = inside.plate(tx, tz, meal.item.col, 0.79, meal.item.drink);
  sfx.notify();
  game.notify(`🍽️ Here's your ${meal.item.name}. Enjoy! Tap 🍴 Eat.`, 'good');
  renderLoungeBar();
}
function eatMeal() {
  if (!meal?.plate || meal.eating) return;
  meal.eating = true; player.eating = true; renderLoungeBar();
  const dur = meal.item.drink ? 3500 : 5500, t0 = performance.now(), m = meal;
  const tick = () => {
    if (meal !== m || !m.eating) return;
    const k = Math.min(1, (performance.now() - t0) / dur);
    m.plate.bites.forEach((b, i) => { const v = Math.max(0.001, 1 - k * 1.1 + i * 0.04); b.scale.set(v, (m.item.drink ? 1 : 0.65) * v, v); });
    if (Math.random() < 0.02) sfx.cutlery();
    if (k < 1) requestAnimationFrame(tick); else finishMeal();
  };
  requestAnimationFrame(tick);
}
function finishMeal() {
  const it = meal.item, plate = meal.plate, at = inside;
  player.eating = false;
  game.change('hunger', it.hunger, true); game.change('energy', it.energy, true); game.change('stress', it.stress, true);
  if (it.rep) game.change('rep', it.rep, true);
  game.advance(it.drink ? 0.25 : 0.5);
  game.completed?.('Eat');
  game.emit('changed');
  game.notify(`😋 That hit the spot. Food +${it.hunger}, Energy +${it.energy}${it.rep ? `, Rep +${it.rep}` : ''}`, 'good');
  setTimeout(() => at?.group.remove(plate), 5000);
  meal = null;
  renderLoungeBar();
}

// ---------- soundscape: bus engine, Tube rumble and announcements, street noise ----------
let lastTrainPhase = null, soundT = 0;
function updateSoundscape() {
  if (!game.state || !getCtx()) return;
  const now = performance.now();
  if (now - soundT < 250) return; soundT = now;
  const B = transit.bus, bp = transit.busMesh.position;
  const dBus = Math.hypot(player.position.x - bp.x, player.position.z - bp.z);
  if (busRide) { loop('bus', true, 0.13); loopTone('bus', B.wait > 0 ? 0 : 1); }
  else if (!inside && dBus < 26) { loop('bus', true, 0.09 * (1 - dBus / 26)); loopTone('bus', B.wait > 0 ? 0 : 1); }
  else loop('bus', false);
  const tubeRoom = inside && hotspotOfKind('tubein');
  loop('crowd', !!tubeRoom || !!(inside && MENUS[inside.id]), tubeRoom ? 0.035 : 0.025);
  loop('tube', !!trainRide && !trainRide.arrived, 0.14);
  if (trainRide) loopTone('tube', trainRide.it.trainState.phase === 'departing' ? 1 : trainRide.it.trainState.phase === 'arriving' ? 0.6 : 0.1);
  const ph = tubeRoom ? inside.trainState?.phase : null;
  if (tubeRoom && ph !== lastTrainPhase) {
    if (ph === 'arriving' && !trainRide) announce(`The next train is approaching${inside.trainState.dest ? ', to ' + inside.trainState.dest : ''}.`);
    if (ph === 'stopped') { sfx.doors(); if (!trainRide) setTimeout(() => announce('Mind the gap.', { chime: false }), 900); }
    if (ph === 'departing') sfx.doorBeeps();
  }
  lastTrainPhase = ph;
  loop('street', !inside && !busRide, player.position.x > 60 ? 0.035 : 0.018);
}

// ---------- the Tube, inside the stations: tap in, wait on the platform, board, ride, get off ----------
let tubeTrip = null, trainRide = null;
function tubeTapIn() {
  const here = inside.place;
  const preset = trip?.mode === 'tube' && trip.from.id === here.id && !trip.tapped ? trip.to.id : null;
  const pick = preset ? (fn => fn(preset)) : (fn => ui.showTubeDest(TUBE_STOPS.filter(st => st.id !== here.id), !game.s.flags.oyster, fn));
  pick(id => {
    const to = PLACES.find(p => p.id === id);
    if (!game.s.flags.oyster) { if (!game.apply('Transport', 500, 'Oyster card')) return game.notify("You can't afford an Oyster card.", 'bad'); game.s.flags.oyster = true; game.notify('🟦 You got an Oyster card.', 'good'); }
    ui.showCard({ title: `Touch in: Central line to ${to.name.replace(' ⊖', '')}`, oyster: true, onTap: () => {
      if (!game.apply('Transport', 280, `Tube to ${to.name}`)) return { ok: false, text: 'SEEK ASSISTANCE · not enough credit' };
      return { ok: true, text: `GO ✓ £2.80` };
    } }, ok => {
      if (!ok) return;
      inside.openGates(true, player.position.z);
      tubeTrip = { to };
      const wait = Math.max(5, Math.min(14, transit.tubeEta(here.name.replace(' ⊖', ''), 'E') / 3));
      inside.callTrain(wait, `${to.name.replace(' ⊖', '')}`);
      game.notify(`🚇 Central line to ${to.name.replace(' ⊖', '')}: the next train is ${Math.ceil(wait)}s away. Head down to the platform.`, 'info');
      if (trip?.mode === 'tube' && trip.from.id === here.id) { trip.tapped = true; const bh = hotspotOfKind('board'); if (bh) setTimeout(() => walkToHotspot(bh), 300); }
    });
  });
}
function boardTrain() {
  if (!tubeTrip) return game.notify('Tap in with your Oyster at the barriers first.', 'bad');
  if (!inside?.trainStopped) {
    const ph = inside?.trainState?.phase;
    return game.notify(ph === 'due' ? `The train is ${Math.max(1, Math.ceil(inside.trainState.wait - inside.trainState.t))}s away.` : ph === 'arriving' ? 'Wait for it to stop and the doors to open.' : 'No train at the moment.', 'info');
  }
  const tr = inside.train, spot = tr.seatSpots[Math.floor(Math.random() * tr.seatSpots.length)];
  standUp(true); path = [];
  trainRide = { it: inside, spot, to: tubeTrip.to, switched: false, arrived: false };
  tr.roofs.forEach(r => { r.visible = false; });
  player.sitting = true;
  if (nameTag) nameTag.visible = false;
  sfx.action();
  game.notify('🚇 You found a seat. Doors closing…');
  setTimeout(() => trainRide?.it.departTrain(), 1500);
}
function updateTrainRide() {
  if (!trainRide) return;
  const { it, spot } = trainRide, tr = it.train;
  player.position.set(it.ox + tr.position.x + spot[0], 0.58, tr.position.z + spot[2]);
  player.rotation.y = spot[3];
  if (!trainRide.switched && it.trainState.phase === 'departing' && tr.position.x > 16) {
    trainRide.switched = true;
    fadeTo(() => {
      const to = trainRide.to;
      enterInterior(to);
      const dest = inside;
      dest.train.roofs.forEach(r => { r.visible = false; });
      dest.trainIn();
      trainRide.it = dest;
      game.advance(0.2 + (regionOf(to.door[0], to.door[1]) !== regionOf(it.place.door[0], it.place.door[1]) ? 0.25 : 0));
      game.notify(`🚇 The next station is ${to.name.replace(' ⊖', '')}.`);
      announce(`The next station is ${to.name.replace(' ⊖', '')}.`);
    }, 600);
  }
  if (trainRide.switched && !trainRide.arrived && trainRide.it.trainStopped) {
    const dest = trainRide.it, x = trainRide.spot[0];
    trainRide.arrived = true;
    trainRide = null; tubeTrip = null;
    player.sitting = false; player.position.set(dest.ox + x, 0, -8.2); player.rotation.y = 0;
    if (nameTag) nameTag.visible = true;
    dest.train.roofs.forEach(r => { r.visible = true; });
    dest.openGates(true, player.position.z);
    game.completed('Tube'); game.emit('changed');
    sfx.notify();
    game.notify(`This is ${dest.place.name.replace(' ⊖', '')}. Mind the gap! Walk out through the barriers to the street.`, 'good');
    announce(`This is ${dest.place.name.replace(' ⊖', '')}. Please mind the gap between the train and the platform.`, { chime: false });
    if (trip?.mode === 'tube' && trip.to.id === dest.id) { trip.exiting = true; setTimeout(() => { const ex = hotspotOfKind('exit'); if (ex && inside === dest) walkToHotspot(ex); }, 1600); }
    setTimeout(() => dest.departTrain(), 3500);
  }
}

// ---------- getting somewhere: walk, your bike/scooter/car, the 207, the Tube, or a cab ----------
let trip = null;    // a Tube journey: { mode: 'tube', target, from, to, tapped, exiting }
let busWait = null; // waiting at a stop: { stop, dest, target, asked }
const tName = t => (Array.isArray(t) ? 'your pin' : t.name.replace(' ⊖', ''));
const tAt = t => (Array.isArray(t) ? t : t.door);
function nearestStop(x, z) {
  return Object.entries(BUS_STOPS).map(([id, s]) => ({ id, s, d: Math.hypot(x - s.out[0], z - s.out[1]) })).sort((a, b) => a.d - b.d)[0];
}
function stationNear(x, z) {
  const r = regionOf(x, z);
  let best = null, bd = 1e9;
  for (const p of PLACES) if ((p.tube || p.id === 'station') && regionOf(p.door[0], p.door[1]) === r) { const d = Math.hypot(x - p.door[0], z - p.door[1]); if (d < bd) { bd = d; best = p; } }
  return best ? { p: best, d: bd } : null;
}
function finishTrip(t) {
  if (Array.isArray(t)) { if (inside) exitInterior(); walkTo(t[0], t[1]); return; }
  if (inside?.id === t.id) return;
  walkToPlace(t);
}
/** Tap Go on the map (or a mission across London): choose how to get there. */
function travelTo(t) {
  const at = tAt(t), [hx, hz] = herePos(), d = Math.round(Math.hypot(hx - at[0], hz - at[1]));
  const across = regionOf(hx, hz) !== regionOf(at[0], at[1]);
  if (!across && d < 18) return finishTrip(t);
  const veh = game.s.vehicles || [], opts = [];
  const mins = (m, speed) => `about ${Math.max(1, Math.round(m / (5.2 * speed) / 60 * 2))} min`;
  if (!across) opts.push({ id: 'walk', icon: '🚶', name: 'Walk', sub: `${d} m · ${mins(d, 1)}`, price: 'Free' });
  if (!across) for (const v of ['scooter', 'bike']) if (veh.includes(v)) opts.push({ id: 'ride:' + v, icon: v === 'bike' ? '🚲' : '🛴', name: v === 'bike' ? 'Ride your bike' : 'Ride your e-scooter', sub: mins(d, v === 'bike' ? 1.6 : 2.1), price: 'Free' });
  if (veh.includes('car')) opts.push({ id: 'drive', icon: '🚗', name: 'Drive your car', sub: across ? 'Across London · about 25 min · parking £4' : mins(d, 3), price: across ? fmtMoney(400) : 'Free', cost: across ? 400 : 0 });
  const s1 = nearestStop(hx, hz), s2 = nearestStop(at[0], at[1]);
  if (!across && !inside?.place?.tube && s1.id !== s2.id && s1.d < 70 && s2.d < 70) opts.push({ id: 'bus', icon: '🚌', name: `207 bus to ${s2.s.name}`, sub: `From ${s1.s.name} · next bus ${etaText(transit.busEta(s1.id))}`, price: fmtMoney(175), cost: 175, from: s1.id, to: s2.id });
  const a1 = stationNear(hx, hz), a2 = stationNear(at[0], at[1]);
  if (a1 && a2 && a1.p.id !== a2.p.id && (across || d > 90)) opts.push({ id: 'tube', icon: '🚇', name: `Tube to ${a2.p.name.replace(' ⊖', '')}`, sub: `Central line from ${a1.p.name.replace(' ⊖', '')}${game.s.flags.oyster ? '' : ' · Oyster card £5 first'}`, price: fmtMoney(280 + (game.s.flags.oyster ? 0 : 500)), cost: 280, from: a1.p, to: a2.p });
  const q = game.cabQuote([hx, hz], at);
  opts.push({ id: 'cab', icon: '🚕', name: 'Book a cab', sub: `Picks you up now · ${q.metres} m`, price: fmtMoney(q.price), cost: q.price });
  ui.showTravel(tName(t), opts.map(o => ({ ...o, off: o.cost ? !game.canAfford(o.cost) : false })), id => {
    const o = opts.find(x => x.id === id);
    if (id === 'walk') { if (game.s.riding) game.toggleRide(); return finishTrip(t); }
    if (id.startsWith('ride:')) { game.s.riding = id.slice(5); game.emit('ride'); updateRide(); return finishTrip(t); }
    if (id === 'drive') {
      game.s.riding = 'car'; game.emit('ride'); updateRide();
      if (!across) return finishTrip(t);
      if (!game.apply('Transport', 400, 'Parking')) return game.notify("You can't afford parking.", 'bad');
      fadeEl.innerHTML = `<div>🚗<b>Driving to ${tName(t)}</b><small>Across London · parking £4</small></div>`;
      fadeEl.classList.remove('hidden'); sfx.action();
      return setTimeout(() => {
        if (inside) exitInterior();
        game.advance(0.4);
        const out = Array.isArray(t) ? 0 : (t.door[1] > t.z ? 1.4 : -1.4);
        player.position.set(at[0], 0, at[1] + out); path = []; pendingPlace = null; cam.target.copy(player.position);
        game.emit('changed');
        setTimeout(() => fadeEl.classList.add('hidden'), 500);
      }, 1400);
    }
    if (id === 'cab') return takeCab(t);
    if (id === 'bus') return startBusTrip(t, o.from, o.to);
    if (id === 'tube') return startTubeTrip(t, o.from, o.to);
  });
}
function startTubeTrip(t, from, to) {
  if (game.s.riding) game.toggleRide();
  trip = { mode: 'tube', target: t, from, to, tapped: false, exiting: false };
  game.notify(`🚇 Head to ${from.name.replace(' ⊖', '')} station and tap in for ${to.name.replace(' ⊖', '')}.`, 'info');
  if (inside?.id === from.id) return tubeTripInside();
  walkToPlace(from);
}
function tubeTripInside() {
  if (!trip || trip.tapped || inside?.id !== trip.from.id) return;
  const h = hotspotOfKind('tubein');
  if (h) walkToHotspot(h);
}
function startBusTrip(t, from, to) {
  if (inside) exitInterior();
  if (game.s.riding) game.toggleRide();
  busWait = { stop: from, dest: to, target: t, asked: '', key: '' };
  const st = BUS_STOPS[from].out;
  walkTo(st[0], st[1]);
  game.notify(`🚌 Walk to the ${BUS_STOPS[from].name} stop and wait. Next 207 ${etaText(transit.busEta(from))}.`, 'info');
}
/** Standing at the bus stop: a countdown, and you get on when it pulls in. */
function updateBusWait() {
  if (!busWait || busRide) return;
  const st = BUS_STOPS[busWait.stop], d = Math.hypot(player.position.x - st.out[0], player.position.z - st.out[1]);
  if (inside || (!path.length && d > 6)) { busWait = null; standBtn.classList.add('hidden'); return; }
  if (path.length) return;
  const B = transit.bus, here = B.wait > 0 && B.at === busWait.stop;
  const key = here ? 'here' : etaText(transit.busEta(busWait.stop));
  if (key !== busWait.key) {
    busWait.key = key;
    standBtn.innerHTML = `<span class="nextstop">🚏 ${here ? 'The 207 is here' : `207 to ${BUS_STOPS[busWait.dest].name} · ${key}`}</span>${here ? '<button data-l="board" class="gold">🚌 Get on</button>' : ''}<button data-l="nowait" class="up">✕</button>`;
    standBtn.classList.remove('hidden');
    if (!here) player.rotation.y = Math.atan2(st.pole[0] - st.out[0], st.pole[1] - st.out[1]) + Math.PI / 2;
  }
  if (!here) busWait.asked = false;
  else if (!sheetOpen && !busWait.asked) { busWait.asked = true; boardBus(); }
}

// ---------- the 207 bus: wait at the stop, tap on, sit on the top deck, ring the bell ----------
let busRide = null, pendingBus = false, busBarKey = '';
function ride207() {
  ui.close();
  const B = transit.bus;
  if (B.wait > 0 && B.at === 'campus') return tapBus();
  const stop = BUS_STOPS.campus.out;
  walkTo(stop[0], stop[1]);
  game.notify(`🚌 The next 207 is ${etaText(transit.busEta('campus'))}. Wait at the stop and tap the bus when it pulls in.`, 'info');
}
function tapBus() {
  const B = transit.bus, bp = transit.busMesh.position;
  if (!(B.wait > 0 && B.at)) {
    const near = Object.entries(BUS_STOPS).sort((a, b) => Math.hypot(player.position.x - a[1].out[0], player.position.z - a[1].out[1]) - Math.hypot(player.position.x - b[1].out[0], player.position.z - b[1].out[1]))[0];
    return game.notify(`The 207 is between stops. Next at ${near[1].name} ${etaText(transit.busEta(near[0]))}.`, 'info');
  }
  if (Math.hypot(player.position.x - bp.x, player.position.z - bp.z) < 8) return boardBus();
  const st = BUS_STOPS[B.at].out;
  pendingBus = true; pendingSeat = null; pendingPlace = null; pendingStudent = null;
  walkTo(st[0], st[1]);
}
function boardBus() {
  const B = transit.bus;
  if (busRide || !(B.wait > 0 && B.at)) return;
  B.wait = Math.max(B.wait, 4); // the driver waits while you tap on
  ui.showCard({ title: 'Tap on: 207 bus · £1.75', oyster: !!game.s.flags.oyster, contactless: !game.s.flags.oyster, onTap: () => {
    if (!game.apply('Transport', 175, '207 bus')) return { ok: false, text: 'Card declined' };
    return { ok: true, text: '✓ £1.75 · Hold on tight' };
  } }, ok => {
    if (!ok) return;
    if (game.s.riding) game.toggleRide();
    standUp(true);
    path = []; pendingPlace = null; pendingStudent = null;
    busRide = { from: B.at, bell: false, left: false, slot: Math.floor(Math.random() * 4) * 2 + (Math.random() < 0.5 ? 1 : 0), dest: busWait?.dest || null, target: busWait?.target || null };
    busWait = null;
    transit.setGhost(true);
    player.sitting = true;
    if (nameTag) nameTag.visible = false;
    document.body.classList.add('lounging');
    standBtn.classList.remove('hidden');
    busBarKey = '';
    sfx.action();
    game.notify(`🚌 You tapped on and found a seat upstairs on the 207. Next stop: ${BUS_STOPS[transit.nextStop()].name}. Ring the bell to get off.`, 'good');
    game.completed('Bus');
    announce(`2 0 7, to ${BUS_STOPS[transit.nextStop()].name}`, { chime: false });
  });
}
function renderBusBar() {
  const B = transit.bus, atStop = B.wait > 0 && B.at;
  const key = `${atStop}|${busRide.bell}|${B.at}|${busRide.slot}`;
  if (key === busBarKey) return;
  busBarKey = key;
  standBtn.innerHTML = atStop
    ? `<button data-l="off" class="up">🚪 Get off at ${BUS_STOPS[B.at].name}</button><button data-l="phone">📱</button>`
    : `<button data-l="bell" class="${busRide.bell ? 'gold' : ''}">${busRide.bell ? '🔔 Bus stopping' : '🔔 Ring the bell'}</button><button data-l="seat">🔄 Seat</button><button data-l="deck">${transit.SLOTS[busRide.slot].deck === 'top' ? '⬇️ Downstairs' : '⬆️ Upstairs'}</button><button data-l="phone">📱</button><span class="nextstop">Next: ${BUS_STOPS[transit.nextStop()].name}</span>`;
}
function updateBusRide() {
  if (!busRide) return;
  const [x, y, z] = transit.seatPos(busRide.slot);
  player.position.set(x, y, z);
  player.rotation.y = transit.bus.heading + Math.PI / 2;
  const B = transit.bus;
  if (busRide.dest && !busRide.bell && !(B.wait > 0) && transit.nextStop() === busRide.dest) { busRide.bell = true; busBarKey = ''; sfx.busBell(); game.notify(`🔔 Ding! You rang the bell for ${BUS_STOPS[busRide.dest].name}.`); }
  renderBusBar();
}
function getOffBus() {
  const B = transit.bus;
  if (!busRide) return;
  const at = B.at || transit.nextStop(), then = busRide.target;
  busRide = null;
  transit.setGhost(false);
  player.sitting = false;
  if (nameTag) nameTag.visible = true;
  document.body.classList.remove('lounging');
  standBtn.classList.add('hidden');
  const out = BUS_STOPS[at].out;
  player.position.set(out[0], 0, out[1]);
  cam.target.copy(player.position);
  game.notify(`You got off the 207 at ${BUS_STOPS[at].name}.`);
  if (then) setTimeout(() => finishTrip(then), 400);
}
transit.update.onStop = id => {
  const bp = transit.busMesh.position;
  if (!inside && Math.hypot(player.position.x - bp.x, player.position.z - bp.z) < 30) sfx.doors();
  if (!busRide) return;
  sfx.notify();
  announce(BUS_STOPS[id].name, { chime: false });
  if (busRide.bell) { busRide.bell = false; setTimeout(getOffBus, 900); return; }
  game.notify(`🚌 ${BUS_STOPS[id].name}. Tap 🚪 Get off, or stay on.`);
};

const bigmap = new BigMap({
  player, game, home: () => homePlace(),
  waypoint: () => waypoint,
  here: () => herePos(),
  quote: at => ({ price: fmtMoney(game.cabQuote(herePos(), at).price) }),
  onWalk: t => travelTo(t),
  onWaypoint: t => setWaypoint(t),
  onCab: t => takeCab(t),
  onTube: () => { const st = nearestTube(); if (st) walkToPlace(st); },
  extras: (g, X, Z) => {
    if (job) { const [tx, tz] = jobTarget(); g.fillStyle = '#39d98a'; g.beginPath(); g.arc(X(tx), Z(tz), 7, 0, 7); g.fill(); }
    const e = streets.event(); if (e) { g.font = '18px sans-serif'; g.fillText(e.icon, X(e.at[0]), Z(e.at[1])); }
    if (marker.visible && marker.userData.pos && !inside) { const p = marker.userData.pos; g.fillStyle = '#ffcf3d'; g.fillRect(X(p[0]) - 6, Z(p[1]) - 6, 12, 12); }
  },
});

// The 3D map (the live city from above, with place labels). The flat map is its "2D" button.
const map3d = new Map3D({
  camera, scene, renderer, player, game,
  here: () => herePos(),
  waypoint: () => waypoint,
  placeMeshes: () => world.placeMeshes, ground: () => world.ground,
  quote: at => ({ price: fmtMoney(game.cabQuote(herePos(), at).price) }),
  onWalk: t => travelTo(t),
  onWaypoint: t => setWaypoint(t),
  onCab: t => takeCab(t),
  onTube: () => { const st = nearestTube(); if (st) walkToPlace(st); },
  open2d: () => bigmap.open(),
  online: () => (net ? net.others.size + 1 : 1),
  money: () => (game.state ? fmtMoney(game.s.money) : ''),
  time: () => (game.state ? `${game.weekday} ${game.timeText}` : ''),
});
addEventListener('keydown', e => { if (e.key === 'Escape' && map3d.active) map3d.close(); });

// ---------- international students arrive with a suitcase ----------
let suitcase = null;
function syncSuitcase() {
  const need = game.state && game.intl && !game.s.flags.unpacked;
  if (need && !suitcase) {
    suitcase = new THREE.Group();
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.62, 0.24), new THREE.MeshLambertMaterial({ color: '#c8102e' })); b.position.y = 0.36; b.castShadow = true; suitcase.add(b);
    const h = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.5, 0.04), new THREE.MeshLambertMaterial({ color: '#222' })); h.position.set(0, 0.9, 0); suitcase.add(h);
    suitcase.position.set(0.42, 0, -0.35);
    player.add(suitcase);
  }
  if (!need && suitcase) { player.remove(suitcase); suitcase = null; }
}

// ---------- movement ----------
let path = [];
let pendingPlace = null, pendingStudent = null;
const keys = new Set();
let stepTimer = 0;

// GPS: a gold line along your route on the ground.
const gpsMat = new THREE.LineDashedMaterial({ color: '#ffcf3d', dashSize: 0.8, gapSize: 0.5, transparent: true, opacity: 0.9 });
let gpsLine = null;
function drawGps() {
  if (gpsLine) { scene.remove(gpsLine); gpsLine.geometry.dispose(); gpsLine = null; }
  if (path.length < 2 || pathLength() < 10) return;
  const pts = [new THREE.Vector3(player.position.x, 0.15, player.position.z), ...path.map(([x, z]) => new THREE.Vector3(x, 0.15, z))];
  gpsLine = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), gpsMat);
  gpsLine.computeLineDistances();
  scene.add(gpsLine);
}
let gpsLen = 0;
function updateGps() {
  if (gpsLine && (!path.length || inside)) { scene.remove(gpsLine); gpsLine = null; }
  if (path.length !== gpsLen) { gpsLen = path.length; if (!inside) drawGps(); }
}
function walkTo(x, z) {
  const p = findPath(W(), [player.position.x, player.position.z], [x, z]);
  path = p || [];
  ring.position.set(x, 0.1, z); ring.material.opacity = 1;
}
let pendingAction = null;
function nearestTube() {
  const [x, z] = herePos(), mine = regionOf(x, z);
  let best = null, bd = 1e9;
  for (const p of PLACES) if ((p.tube || p.id === 'station') && regionOf(p.door[0], p.door[1]) === mine) { const d = Math.hypot(x - p.door[0], z - p.door[1]); if (d < bd) { bd = d; best = p; } }
  return best;
}
function walkToPlace(place, action = null) {
  const [hx, hz] = herePos();
  if (regionOf(hx, hz) !== regionOf(place.door[0], place.door[1])) return travelTo(place);
  if (inside) {
    if (inside.id === place.id) { if (action) walkToAction(action); else game.notify(`You're already in the ${place.name}.`); return; }
    exitInterior();
  }
  pendingPlace = place; pendingStudent = null; pendingAction = action;
  walkTo(place.door[0], place.door[1] + (place.door[1] > place.z ? 0.6 : -0.6));
}
function goInside(place, action = null) {
  if (WALK_IN.includes(place.id)) enterInterior(place, action);
  else ui.openPlace(place);
}

function nearPlace() {
  for (const p of PLACES) if (Math.hypot(player.position.x - p.door[0], player.position.z - p.door[1]) < 2.6) return p;
  return null;
}

function updatePlayer(dt) {
  if (!game.state) return;
  let speed = 0;
  const kx = (keys.has('KeyD') || keys.has('ArrowRight') ? 1 : 0) - (keys.has('KeyA') || keys.has('ArrowLeft') ? 1 : 0);
  const kz = (keys.has('KeyS') || keys.has('ArrowDown') ? 1 : 0) - (keys.has('KeyW') || keys.has('ArrowUp') ? 1 : 0);
  const running = keys.has('ShiftLeft') || keys.has('ShiftRight');
  const busy = sheetOpen || game.paused || game.s.gameOver || seated || !!busRide || !!trainRide;
  if (joy.active) { kxA = joy.x; kzA = joy.y; }

  const jx = joy.active ? kxA : kx, jz = joy.active ? kzA : kz;
  if (lounging && (jx || jz) && !sheetOpen) standUp();
  const driving = !inside && game.s.riding === 'car';
  if (driving && !busy && (jx || jz || Math.abs(car.v) > 0.05)) {
    // Proper driving: forward/back to accelerate and brake, left/right to steer.
    path = []; pendingPlace = null; pendingStudent = null;
    const throttle = -jz, steer = -jx;
    const max = 16, accel = throttle > 0 ? 9 : throttle < 0 ? (car.v > 0.5 ? 18 : 5) : 0;
    car.v += throttle * accel * dt;
    if (!throttle) car.v *= Math.max(0, 1 - dt * 1.2);
    car.v = THREE.MathUtils.clamp(car.v, -5, max);
    car.heading += steer * dt * 2.2 * THREE.MathUtils.clamp(car.v / 6, -1, 1);
    const dx = Math.sin(car.heading) * car.v * dt, dz = Math.cos(car.heading) * car.v * dt;
    const bx = player.position.x, bz = player.position.z;
    move(dx, dz);
    if (Math.hypot(player.position.x - bx, player.position.z - bz) < Math.abs(car.v * dt) * 0.3 && Math.abs(car.v) > 3) { car.v *= -0.3; sfx.bad(); } // bump
    player.rotation.y = car.heading;
    speed = Math.abs(car.v);
    cam.manualAt = -1e9; cam.follow = true;
  } else if (!busy && (jx || jz)) {
    path = []; pendingPlace = null; pendingStudent = null; pendingSeat = null; pendingBus = false;
    if (tubeWait && Math.hypot(player.position.x + 50, player.position.z + 4.6) > 10) { tubeWait = null; game.notify('You left the platform.'); }
    // camera-relative
    const fwd = new THREE.Vector3(-Math.sin(cam.yaw), 0, -Math.cos(cam.yaw));
    const right = new THREE.Vector3(-fwd.z, 0, fwd.x);
    const mag = Math.min(1, Math.hypot(jx, jz));
    const dir = right.multiplyScalar(jx).add(fwd.multiplyScalar(-jz)).normalize();
    speed = (running || (joy.active && mag > 0.92) ? RUN : WALK * (joy.active ? Math.max(0.45, mag) : 1)) * (inside ? 1 : game.rideSpeed);
    move(dir.x * speed * dt, dir.z * speed * dt);
    player.rotation.y = lerpAngle(player.rotation.y, Math.atan2(dir.x, dir.z), Math.min(1, dt * 12));
  } else if (!busy && path.length) {
    const [tx, tz] = path[0];
    const dx = tx - player.position.x, dz = tz - player.position.z;
    const d = Math.hypot(dx, dz);
    const remaining = d + pathLength();
    speed = (remaining > 18 || running ? RUN : WALK) * (inside ? 1 : game.rideSpeed);
    if (d < 0.15) path.shift();
    else {
      const step = Math.min(d, speed * dt);
      player.position.x += (dx / d) * step; player.position.z += (dz / d) * step;
      player.rotation.y = lerpAngle(player.rotation.y, Math.atan2(dx, dz), Math.min(1, dt * 12));
    }
    if (!path.length) arrive();
  }
  if (pendingSeat && !busy) {
    const age = (performance.now() - seatT) / 1000;
    const st = pendingSeat, d = Math.hypot(player.position.x - st.from[0] - st.ox, player.position.z - st.from[1]);
    if (d < 0.9 || (!path.length && age > 0.3) || age > 6) { pendingSeat = null; path = []; sitOn(st); }
  }

  // Following a student who keeps walking.
  if (!busy && pendingStudent) {
    const sp = (pendingStudent.char || pendingStudent.c).getWorldPosition(tmpV);
    const d = Math.hypot(sp.x - player.position.x, sp.z - player.position.z);
    if (d < 2.2) { const st = pendingStudent; pendingStudent = null; path = []; meetPerson(st); }
    else if (!path.length || Math.random() < dt * 2) {
      // aim for a spot just in front of them (they're standing in their own space)
      const k = 1.4 / d, tx = sp.x + (player.position.x - sp.x) * k, tz = sp.z + (player.position.z - sp.z) * k;
      path = findPath(W(), [player.position.x, player.position.z], [tx, tz]) || findPath(W(), [player.position.x, player.position.z], [sp.x, sp.z]) || [];
      if (!path.length && d < 5) { const st = pendingStudent; pendingStudent = null; meetPerson(st); }
      else if (!path.length) { pendingStudent = null; game.notify("Can't get to them from here.", 'bad'); }
    }
  }

  if (!driving) { car.v = 0; car.heading = player.rotation.y; cam.follow = false; }
  speedo.classList.toggle('hidden', !driving);
  if (driving) speedo.innerHTML = `<b>${Math.round(Math.abs(car.v) * 2.237)}</b><small>mph</small>`;
  player.texting = phone.isOpen?.() || false;
  player.animate(dt, speed);
  if (speed > 0) { stepTimer -= dt; if (stepTimer <= 0) { stepTimer = speed > 7 ? 0.27 : 0.38; if (!game.s.riding || inside) sfx.step(!!inside); } }

  if (inside) {
    const h = nearHotspot();
    promptHotspot = h; promptPlace = null;
    ui.setPrompt(!sheetOpen && !seated && h && !pendingHotspot ? `${h.icon || ''} Tap: ${h.label}` : null);
    const d = inside.place.door;
    if (game.state) game.s.pos = [d[0], d[1] + (d[1] > inside.place.z ? 1.4 : -1.4)];
  } else {
    const here = nearPlace();
    promptHotspot = null;
    const B = transit.bus, bp = transit.busMesh.position;
    promptBus = !busRide && !sheetOpen && B.wait > 0 && B.at && Math.hypot(player.position.x - bp.x, player.position.z - bp.z) < 8;
    if (busRide) ui.setPrompt(null);
    else if (promptBus) ui.setPrompt(`🚌 Board the 207 · ${B.at === 'campus' ? "to Shepherd's Bush" : B.at === 'sb' ? 'to White City' : 'back to campus'}`);
    else if (tubeWait) ui.setPrompt(`🚇 Waiting for the train · ${(() => { const t = transit.trainState(); return t.phase === 'platform' ? (t.left > 2 ? 'boarding' : etaText(t.left + 44)) : t.phase === 'arriving' ? 'pulling in' : etaText(t.eta + TRAIN_IN); })()}`);
    else ui.setPrompt(!sheetOpen && here && !pendingPlace ? (WALK_IN.includes(here.id) ? `🚪 Go inside: ${here.name}` : `Tap to go into ${here.name}`) : null);
    promptPlace = here;
    if (game.state) game.s.pos = [+player.position.x.toFixed(1), +player.position.z.toFixed(1)];
  }
}
let promptPlace = null, promptHotspot = null, kxA = 0, kzA = 0;
const speedo = document.getElementById('speedo');
let promptBus = false;
document.getElementById('prompt').addEventListener('click', () => {
  if (promptBus) return boardBus();
  if (tubeWait) return;
  if (promptHotspot) useHotspot(promptHotspot);
  else if (promptPlace) goInside(promptPlace);
});

function pathLength() {
  let t = 0;
  for (let i = 1; i < path.length; i++) t += Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1]);
  return t;
}

function move(dx, dz) {
  const p = player.position;
  if (!W().collides(p.x + dx, p.z, 0.45)) p.x += dx;
  if (!W().collides(p.x, p.z + dz, 0.45)) p.z += dz;
}

function arrive() {
  if (pendingBus) { pendingBus = false; const B = transit.bus; if (B.wait > 0 && B.at) boardBus(); else game.notify(`You missed it! The next 207 is ${etaText(transit.busEta('campus'))}.`, 'bad'); return; }
  if (pendingSeat) { const st = pendingSeat; pendingSeat = null; sitOn(st); return; }
  if (pendingHotspot) { const h = pendingHotspot; pendingHotspot = null; useHotspot(h); return; }
  if (pendingPlace) { const p = pendingPlace, a = pendingAction; pendingPlace = null; pendingAction = null; goInside(p, a); }
}

// ---------- camera ----------
const cam = { yaw: 0.35, pitch: 0.82, dist: 19, target: new THREE.Vector3(), manualAt: -1e9, side: 'south' };
function updateCamera(dt) {
  if (map3d.active) { map3d.update(dt); return; }
  // Front page / applying: a slow flyover of the city behind the menus.
  if (ui.attract && !game.state) {
    cam.yaw += dt * 0.035;
    const t = new THREE.Vector3(72, 0, -18), d = 95, p = 0.34;
    camera.position.set(t.x + Math.sin(cam.yaw) * d * Math.cos(p), d * Math.sin(p), t.z + Math.cos(cam.yaw) * d * Math.cos(p));
    camera.lookAt(t.x, 6, t.z);
    return;
  }
  // Character creator / ID photo: a close-up portrait of you, standing to the right of the menu.
  if (ui.portrait && !game.state) {
    const r = player.rotation.y, d = innerWidth < 700 ? 7 : 5.2;
    const rx = Math.cos(r), rz = -Math.sin(r), shift = innerWidth < 700 ? 0 : 1.5;
    const t = new THREE.Vector3(player.position.x - rx * shift, 1.05, player.position.z - rz * shift);
    camera.position.set(t.x + Math.sin(r) * d, 1.7, t.z + Math.cos(r) * d);
    camera.lookAt(t);
    return;
  }
  // In a lecture the camera looks past you at the stage, so you can see the slides.
  const focus = seated && inside ? new THREE.Vector3(inside.ox, 0, -8.5) : lounging ? player.position.clone().add(new THREE.Vector3(0, 0.4, 0)) : inside ? player.position.clone().add(new THREE.Vector3(0, 0, -3.5)) : player.position;
  cam.target.lerp(focus, Math.min(1, dt * (seated ? 2.5 : 6)));
  // Doors on the north side of campus face south and vice versa, so the camera swings to the
  // side you're on (unless you've just turned it yourself or you're steering with the keys).
  const z = player.position.z;
  if (z > 8) cam.side = 'north'; else if (z < 3) cam.side = 'south';
  const steering = keys.size > 0 || joy.active;
  if ((!steering || cam.follow) && performance.now() - cam.manualAt > 6000) {
    const want = inside ? 0 : cam.follow ? car.heading + Math.PI : cam.side === 'north' ? Math.PI + 0.35 : 0.35;
    cam.yaw = lerpAngle(cam.yaw, want, Math.min(1, dt * 1.8));
  }
  if (busRide) {
    const h = transit.bus.heading;
    if (performance.now() - cam.manualAt > 2500) cam.yaw = lerpAngle(cam.yaw, Math.atan2(-Math.cos(h), Math.sin(h)) + 0.55, Math.min(1, dt * 2));
  }
  const lz = lounging && performance.now() - cam.manualAt > 1500;
  if (lz && !inside) cam.yaw = lerpAngle(cam.yaw, lounging.face + 0.5, Math.min(1, dt * 2));
  const dist = busRide ? 16 : seated ? 19 : lz ? (inside ? 9.5 : 8) : inside ? Math.min(cam.dist, 15) : cam.dist;
  const pitch = busRide ? 0.6 : seated ? 0.62 : lz ? (inside ? 0.8 : 0.42) : inside ? Math.max(cam.pitch, 0.9) : cam.pitch;
  const cp = Math.cos(pitch), sp = Math.sin(pitch);
  camera.position.set(cam.target.x + Math.sin(cam.yaw) * dist * cp, cam.target.y + dist * sp, cam.target.z + Math.cos(cam.yaw) * dist * cp);
  camera.lookAt(cam.target.x, cam.target.y + 1, cam.target.z);
}

// Fade trees that stand between the camera and you.
const occRay = new THREE.Raycaster();
let occFrame = 0;
const faded = new Set();
function updateOcclusion() {
  if (++occFrame % 3 || inside) return;
  const head = player.position.clone().add(new THREE.Vector3(0, 1.4, 0));
  const dir = head.clone().sub(camera.position);
  occRay.set(camera.position, dir.clone().normalize());
  occRay.far = dir.length();
  const hits = new Set(occRay.intersectObjects(world.foliage, false).map(h => h.object));
  for (const m of world.foliage) {
    const want = hits.has(m) ? 0.25 : 1;
    if (m.material.opacity !== want) {
      m.material.opacity += (want - m.material.opacity) * 0.5;
      if (Math.abs(m.material.opacity - want) < 0.05) m.material.opacity = want;
      m.material.depthWrite = m.material.opacity > 0.9;
    }
  }
}

// ---------- input ----------
world.city.update.onHonk = () => sfx.bad();
const raycaster = new THREE.Raycaster();
const pointers = new Map();
let drag = null;

function screenRay(x, y) {
  const r = canvas.getBoundingClientRect();
  raycaster.setFromCamera(new THREE.Vector2(((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1), camera);
}

function tap(x, y) {
  if (!game.state || sheetOpen || game.paused) return;
  unlockAudio();
  screenRay(x, y);
  if (seated) return;
  if (busRide) return game.notify(transit.bus.wait > 0 && transit.bus.at ? 'Tap 🚪 Get off to leave the bus here.' : 'Ring the bell 🔔 to get off at the next stop.');
  if (!inside && transit.busMesh.visible) {
    const bh = raycaster.intersectObject(transit.busMesh, true)[0];
    if (bh && bh.distance < 70) { sfx.tap(); return tapBus(); }
  }
  const seatHit = raycaster.intersectObjects(inside ? inside.seatMeshes : world.seatMeshes || [], false)[0];
  if (seatHit && seatHit.distance < 60) { sfx.tap(); const st = seatHit.object.userData.seat; if (lounging === st) return; standUp(); goSit(st); return; }
  pendingSeat = null;
  if (lounging) standUp();
  if (inside) {
    const ph = raycaster.intersectObjects(inside.personHits, false)[0];
    const hh0 = raycaster.intersectObjects(inside.placeMeshes, false)[0];
    if (ph && (!hh0 || ph.distance < hh0.distance)) { sfx.tap(); standUp(); pendingStudent = ph.object.userData.person; pendingHotspot = null; pendingPlace = null; return; }
    const hh = raycaster.intersectObjects(inside.placeMeshes, false);
    if (hh.length) { sfx.tap(); walkToHotspot(hh[0].object.userData.hotspot); return; }
    const gi = raycaster.intersectObject(inside.ground, false)[0];
    if (gi) { pendingHotspot = null; afterCard = null; walkTo(gi.point.x, gi.point.z); sfx.tap(); }
    return;
  }
  const hitsS = raycaster.intersectObjects([...students.hitMeshes.filter(m => m.parent.visible), ...world.city.pedHits], false);
  if (hitsS.length) {
    const st = hitsS[0].object.userData.student || hitsS[0].object.userData.person;
    standUp();
    pendingStudent = st; pendingPlace = null;
    sfx.tap();
    return;
  }
  const hitB = raycaster.intersectObjects(billboards.meshes, false)[0];
  const hitsP = raycaster.intersectObjects(world.placeMeshes, false);
  if (hitB && (!hitsP.length || hitB.distance < hitsP[0].distance) && hitB.distance < 90) { sfx.tap(); tapBillboard(hitB.object.userData.billboard); return; }
  if (hitsP.length) {
    const place = hitsP[0].object.userData.place;
    sfx.tap();
    if (Math.hypot(player.position.x - place.door[0], player.position.z - place.door[1]) < 3) goInside(place);
    else walkToPlace(place);
    return;
  }
  const g = raycaster.intersectObject(world.ground, false)[0];
  if (g) { pendingPlace = null; pendingStudent = null; walkTo(g.point.x, g.point.z); sfx.tap(); }
}

addEventListener('pointerdown', () => { unlockAudio(); startMusic(); updateMusic(); }, { once: true });
canvas.addEventListener('pointerdown', e => {
  unlockAudio();
  canvas.setPointerCapture(e.pointerId);
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, button: e.button });
  if (pointers.size === 2) {
    const [a, b] = [...pointers.values()];
    drag = { pinch: Math.hypot(a.x - b.x, a.y - b.y), dist: cam.dist };
  }
});
canvas.addEventListener('pointermove', e => {
  const p = pointers.get(e.pointerId);
  if (!p) return;
  const dx = e.clientX - p.x, dy = e.clientY - p.y;
  p.x = e.clientX; p.y = e.clientY;
  if (pointers.size === 2 && drag?.pinch) {
    const [a, b] = [...pointers.values()];
    cam.dist = THREE.MathUtils.clamp(drag.dist * drag.pinch / Math.max(20, Math.hypot(a.x - b.x, a.y - b.y)), 10, 48);
    return;
  }
  if (Math.hypot(p.x - p.sx, p.y - p.sy) > (e.pointerType === 'touch' ? 14 : 8) || p.button === 2) {
    p.dragged = true;
    cam.manualAt = performance.now();
    cam.yaw -= dx * 0.006;
    cam.pitch = THREE.MathUtils.clamp(cam.pitch + dy * 0.004, 0.45, 1.35);
  }
});
const endPointer = e => {
  const p = pointers.get(e.pointerId);
  pointers.delete(e.pointerId);
  if (pointers.size < 2) drag = null;
  if (p && !p.dragged && p.button !== 2 && e.type === 'pointerup') tap(e.clientX, e.clientY);
};
canvas.addEventListener('pointerup', endPointer);
canvas.addEventListener('pointercancel', endPointer);
canvas.addEventListener('contextmenu', e => e.preventDefault());
canvas.addEventListener('wheel', e => { e.preventDefault(); cam.dist = THREE.MathUtils.clamp(cam.dist * (e.deltaY > 0 ? 1.1 : 0.9), 10, 48); }, { passive: false });

addEventListener('keydown', e => {
  if (e.target.tagName === 'INPUT') return;
  keys.add(e.code);
  unlockAudio();
  if (!game.state) return;
  if (e.code === 'KeyE' && !sheetOpen) { if (promptHotspot) useHotspot(promptHotspot); else if (promptPlace) goInside(promptPlace); }
  if (e.code === 'Escape' && game.state && !game.s.gameOver) ui.close();
  if (e.code === 'KeyF') setFastForward(true);
  if (e.code === 'KeyM') toggleMute();
  if (e.code === 'KeyP' && !game.s.gameOver) { if (phone.isOpen()) phone.close(); else phone.open('home'); }
});
addEventListener('keyup', e => { keys.delete(e.code); if (e.code === 'KeyF') setFastForward(false); });
addEventListener('blur', () => { keys.clear(); setFastForward(false); });

const ffBtn = document.getElementById('ff');
function setFastForward(on) { game.fastForward = on; ffBtn.classList.toggle('on', on); ui.updateClock(); }
ffBtn.addEventListener('click', () => setFastForward(!game.fastForward));

// ---------- touch joystick ----------
const joy = { active: false, x: 0, y: 0, id: null };
const joyEl = document.getElementById('joy'), knob = document.getElementById('joyKnob');
if (mobile) { document.body.classList.add('touch'); joyEl.classList.remove('hidden'); }
const joyMove = e => {
  const r = joyEl.getBoundingClientRect(), R = r.width / 2;
  let dx = e.clientX - (r.left + R), dy = e.clientY - (r.top + R);
  const d = Math.hypot(dx, dy);
  if (d > R) { dx *= R / d; dy *= R / d; }
  joy.x = dx / R; joy.y = dy / R;
  if (Math.hypot(joy.x, joy.y) < 0.15) { joy.x = 0; joy.y = 0; }
  knob.style.transform = `translate(${dx}px, ${dy}px)`;
};
joyEl.addEventListener('pointerdown', e => { e.preventDefault(); unlockAudio(); joy.active = true; joy.id = e.pointerId; try { joyEl.setPointerCapture(e.pointerId); } catch { /* synthetic or already released */ } path = []; pendingPlace = null; pendingHotspot = null; joyMove(e); });
joyEl.addEventListener('pointermove', e => { if (joy.active && e.pointerId === joy.id) joyMove(e); });
const joyEnd = e => { if (e.pointerId !== joy.id) return; joy.active = false; joy.x = joy.y = 0; knob.style.transform = ''; };
joyEl.addEventListener('pointerup', joyEnd);
joyEl.addEventListener('pointercancel', joyEnd);

// ---------- markers & minimap ----------
function updateMarker() {
  const place = game.state ? ui.missionPlace() : null;
  if (inside) {
    const st = game.missionStep;
    const h = place && place.id === inside.id && st ? hotspotFor(st.id) : null;
    marker.visible = !!h;
    if (h) marker.userData.pos = inside.toWorld(h);
    return;
  }
  marker.visible = !!place;
  if (place) { marker.userData.at = place; marker.userData.pos = place.door; }
}

const mini = document.querySelector('#minimap canvas');
const mctx = mini.getContext('2d');
const MAP_R = 55; // metres shown each side of you
// The corner minimap is a live 3D view: a second camera above you, drawn into the minimap's corner
// of the screen. A small 2D layer on top adds you, other players, your route and markers.
const miniCam = new THREE.PerspectiveCamera(42, 1, 1, 420);
const miniEl = document.getElementById('minimap');
let miniRect = null;
addEventListener('resize', () => { miniRect = null; });
function drawMinimap() {
  if (!miniEl.offsetParent || map3d.active) return;
  const r = miniRect ||= miniEl.getBoundingClientRect();
  if (!r.width) { miniRect = null; return; }
  const cx = player.position.x, cz = player.position.z;
  miniCam.position.set(cx, 78, cz + 34);
  miniCam.lookAt(cx, 0, cz - 4);
  // render the city into the minimap's corner of the main canvas
  const H = renderer.domElement.clientHeight;
  renderer.setScissorTest(true);
  renderer.setScissor(r.left, H - r.bottom, r.width, r.height);
  renderer.setViewport(r.left, H - r.bottom, r.width, r.height);
  const sh = renderer.shadowMap.autoUpdate; renderer.shadowMap.autoUpdate = false;
  renderer.clear();
  renderer.render(scene, miniCam);
  renderer.shadowMap.autoUpdate = sh;
  renderer.setScissorTest(false);
  renderer.setViewport(0, 0, renderer.domElement.clientWidth, H);
  // overlay: project world points into the minimap
  const W = mini.width, v = new THREE.Vector3();
  const P = (x, z, y = 0) => { v.set(x, y, z).project(miniCam); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * W, v.z < 1]; };
  mctx.clearRect(0, 0, W, W);
  if (path.length) {
    mctx.strokeStyle = '#ffcf3d'; mctx.lineWidth = 4; mctx.beginPath(); const [sx, sy] = P(cx, cz); mctx.moveTo(sx, sy);
    for (const [x, z] of path) { const [px, py] = P(x, z); mctx.lineTo(px, py); }
    mctx.stroke();
  }
  if (net) { mctx.fillStyle = '#39d98a'; mctx.strokeStyle = '#000'; mctx.lineWidth = 2; for (const o of net.others.values()) { const [x, y, ok] = P(o.char.position.x, o.char.position.z); if (ok) { mctx.beginPath(); mctx.arc(x, y, 6, 0, 7); mctx.fill(); mctx.stroke(); } } }
  if (job) { const [tx, tz] = jobTarget(); const [x, y] = P(tx, tz); mctx.fillStyle = '#39d98a'; mctx.strokeStyle = '#000'; mctx.lineWidth = 2; mctx.beginPath(); mctx.arc(x, y, 9, 0, 7); mctx.fill(); mctx.stroke(); }
  if (marker.visible && marker.userData.pos) { const p = marker.userData.pos; const [x, y] = P(p[0], p[1]); mctx.fillStyle = '#ffcf3d'; mctx.strokeStyle = '#000'; mctx.lineWidth = 2; mctx.fillRect(x - 7, y - 7, 14, 14); mctx.strokeRect(x - 7, y - 7, 14, 14); }
  if (waypoint) { const [x, y] = P(waypoint[0], waypoint[1]); mctx.fillStyle = '#b07cff'; mctx.beginPath(); mctx.arc(x, y, 8, 0, 7); mctx.fill(); }
  const [px, py] = P(cx, cz, 0.5), rot = player.rotation.y;
  mctx.save(); mctx.translate(px, py); mctx.rotate(-rot + Math.PI);
  mctx.fillStyle = '#ffcf3d'; mctx.strokeStyle = '#000'; mctx.lineWidth = 3;
  mctx.beginPath(); mctx.moveTo(0, -14); mctx.lineTo(10, 11); mctx.lineTo(-10, 11); mctx.closePath(); mctx.fill(); mctx.stroke();
  mctx.restore();
  mctx.fillStyle = 'rgba(0,0,0,.55)'; mctx.fillRect(W / 2 - 14, 4, 28, 22); mctx.fillStyle = '#fff'; mctx.font = '800 16px Inter, Arial'; mctx.textAlign = 'center'; mctx.fillText('N', W / 2, 21);
}
mini.addEventListener('click', () => { if (game.state && !sheetOpen) map3d.open(); });
document.getElementById('mapBtn').addEventListener('click', () => { if (game.state && !sheetOpen) map3d.open(); });

// ---------- loop ----------
function resize() {
  const w = innerWidth, h = innerHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.fov = w < h ? 60 : 45;
  camera.updateProjectionMatrix();
}
addEventListener('resize', resize);
resize();

const clock = new THREE.Clock();
function frame() {
  const dt = Math.min(0.05, clock.getDelta());
  const now = performance.now();
  if (game.state && !sheetOpen) game.tick(dt);
  updatePlayer(dt);
  students.update(dt, inside ? new THREE.Vector3(9999, 0, 9999) : player.position, now);
  net?.update(dt, player);
  updateCamera(dt);
  look.update(dt, camera, world.sun, !inside);
  updateOcclusion();
  if (ring.material.opacity > 0) ring.material.opacity = Math.max(0, ring.material.opacity - dt * 1.2);
  if (marker.visible) {
    const p = marker.userData.pos;
    marker.position.set(p[0], (inside ? 2.9 : 3.2) + Math.sin(now / 300) * 0.25, p[1]);
    marker.rotation.y += dt * 2;
  }
  if (inside) {
    world.setTime(13, player.position);
    scene.background.set('#121a33'); scene.fog.color.set('#121a33');
    inside.update(dt, now, player.position);
  } else {
    world.setTime(game.state ? game.s.hour : 15, map3d.active ? map3d.target : player.position);
    if (game.state && game.raining) { scene.background.lerp(GREY, 0.55); scene.fog.color.copy(scene.background); world.sun.intensity *= 0.45; }
  }
  updateRain(dt);
  if (!sheetOpen && !game.paused) transit.update(dt);
  updateBusRide(dt);
  updateTrainRide();
  updateSoundscape();
  updateBusWait();
  if (trip?.tapped && !trainRide && !trip.boarded && inside?.id === trip.from.id && inside.trainStopped && !path.length && player.position.z < -6) { trip.boarded = true; boardTrain(); }
  updateTubeWait();
  if (!inside) world.city.update(dt, player, null, students.list.filter(st => st.char.visible).map(st => st.char.position));
  else if (world.walkers) world.walkers.length = 0; // nobody from outside blocks the bus while you're indoors
  if (game.state) updateDelivery(dt, now);
  if (!inside) { billboards.update(now); world.london.update(dt); world.marbleArch.update(dt); }
  streets.update(dt, now, !!inside);
  updateRest(dt);
  updateCompanion(dt);
  updateWaypoint(dt);
  updateGps(now);
  if (game.state) {
    // Fewer students around late at night, everyone out in the day.
    const h = game.s.hour, n = students.list.length;
    const showN = h < 1 ? Math.ceil(n * 0.6) : h < 6.5 ? 2 : h < 8 ? Math.ceil(n * 0.5) : h >= 23 ? Math.ceil(n * 0.7) : n;
    students.list.forEach((st, i) => { st.char.visible = !inside && (i < showN || !!st.following); });
  }
  renderer.render(scene, camera);
  frameN++;
  if (PORTAL) portalGameplay(!!game.state && !sheetOpen && !document.hidden && !map3d.active);
  if (game.state && !inside && frameN % (gfx === 'low' ? 4 : 2) === 0) drawMinimap();
  adaptRes(now);
  requestAnimationFrame(frame);
}

// ---------- phone speed: drop the render resolution when frames get slow, raise it again when there's headroom ----------
let frameN = 0, fpsT = performance.now(), fpsN = 0, resScale = 1;
const baseRatio = gfx === 'low' ? Math.min(1, devicePixelRatio) : Math.min(devicePixelRatio, mobile ? 1.5 : 2);
function adaptRes(now) {
  fpsN++;
  if (now - fpsT < 2500) return;
  const fps = fpsN * 1000 / (now - fpsT); fpsT = now; fpsN = 0;
  if (document.hidden) return;
  const was = resScale;
  if (fps < 28 && resScale > 0.55) resScale = Math.max(0.55, resScale - 0.15);
  else if (fps > 52 && resScale < 1) resScale = Math.min(1, resScale + 0.1);
  if (resScale !== was) { renderer.setPixelRatio(baseRatio * resScale); renderer.setSize(innerWidth, innerHeight, false); }
}

// ---------- rain ----------
const GREY = new THREE.Color('#7d8794');
const RAIN_N = gfx === 'low' ? 700 : 1600;
const rainGeo = new THREE.BufferGeometry();
const rainPos = new Float32Array(RAIN_N * 6);
for (let i = 0; i < RAIN_N; i++) {
  const x = (Math.random() - 0.5) * 50, y = Math.random() * 25, z = (Math.random() - 0.5) * 50;
  rainPos.set([x, y, z, x + 0.05, y - 0.6, z], i * 6);
}
rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPos, 3));
const rain = new THREE.LineSegments(rainGeo, new THREE.LineBasicMaterial({ color: '#bcd3ee', transparent: true, opacity: 0.55 }));
rain.frustumCulled = false;
rain.visible = false;
scene.add(rain);
function updateRain(dt) {
  rain.visible = !!(game.state && game.raining && !inside);
  if (!rain.visible) return;
  rain.position.set(player.position.x, 0, player.position.z);
  const a = rainGeo.attributes.position.array;
  for (let i = 0; i < RAIN_N; i++) {
    const k = i * 6;
    let y = a[k + 1] - dt * 22;
    if (y < 0) y += 25;
    a[k + 1] = y; a[k + 4] = y - 0.6;
  }
  rainGeo.attributes.position.needsUpdate = true;
}

// ---------- weekly event bonuses and the Uni League ----------
game.on('activity', id => {
  if (!game.state) return;
  const w = thisWeek(), a = String(id);
  if (w.id === 'jobs' && /Shift$/.test(a)) { game.apply('MissionReward', 1000, `${w.name} bonus`); game.notify(`${w.icon} ${w.name}: +£10 bonus`, 'money'); }
  if (w.id === 'society' && (a === 'SUHangout' || a.startsWith('JoinSociety') || a === 'JoinIntlSoc')) { game.change('rep', 2, true); game.notify(`${w.icon} ${w.name}: +2 Rep`, 'good'); }
  if (w.id === 'study' && ['LibraryStudy', 'Coursework', 'Revise'].includes(a)) { game.change('grades', 1, true); game.notify(`${w.icon} ${w.name}: +1 Grades`, 'good'); }
  if (w.id === 'clubs' && /Club|Dance/.test(a)) { game.change('rep', 2, true); game.notify(`${w.icon} ${w.name}: +2 Rep`, 'good'); }
});
function postLeague() { if (game.state && game.s.school) cloud.postLeague(game.s.school, leagueScore(game.s, thisWeek()), thisWeek().key); }
setInterval(postLeague, 120000);

// ---------- your first day at UWL: a guided checklist with GPS to each stop ----------
const dayDone = new Set();
game.on('activity', id => dayDone.add(String(id)));
const placeBy = id => PLACES.find(p => p.id === id);
const nearDoor = id => { const p = placeBy(id); return p && !inside && Math.hypot(player.position.x - p.door[0], player.position.z - p.door[1]) < 3.5; };
const FOOD = ['MealDeal', 'CanteenBreakfast', 'CanteenLunch', 'CanteenDinner', 'Eat', 'CityMeal', 'Vending', 'Groceries'];
const TUT = [
  { icon: '👋', text: 'Welcome to UWL Ealing, St Mary\'s Road. Tap the ground to walk (or drag the joystick on a phone). Drag to turn the camera.', done: () => tut.start && player.position.distanceTo(tut.start) > 4 },
  { icon: '🪪', text: 'Collect your student card at the William Brake Student Services Centre. Follow the purple GPS line.', go: 'services', done: () => nearDoor('services') || ui.current === 'services', onDone: () => { game.notify('🪪 Here\'s your student card. You tap it at the gates, the library and the lecture register.', 'good'); setTimeout(() => ui.showShareCard?.(), 1200); } },
  { icon: '🎓', text: 'Go into the St Mary\'s Road Building through the Heartspace and tap your card at the gates to Weston Hall.', go: 'lecture', done: () => (game.s.uni.log || []).length > 0 },
  { icon: '🪑', text: 'Take a seat in Weston Hall. If a lecture is on, it starts when you sit down.', go: 'lecture', done: () => dayDone.has('Lecture') || !!(lounging && lounging.lecture) },
  { icon: '🍛', text: 'You must be hungry. Eat at Pillars Restaurant on campus, or grab a meal deal at the Corner Shop.', go: 'canteen', done: () => FOOD.some(f => dayDone.has(f)) },
  { icon: '🎉', text: 'First night out! Clubs open at 20:00 in the city. Tap Go and pick the 207 bus, the Tube or a cab.', go: 'club-afro', done: () => !!inside?.place?.club },
];
const tut = { i: -1, start: null };
const tutEl = document.getElementById('tut');
function startTutorial() {
  tut.i = 0; tut.start = player.position.clone();
  tutEl.classList.remove('hidden');
  renderTut();
}
function renderTut() {
  const st = TUT[tut.i];
  if (!st) {
    tutEl.classList.add('hidden');
    if (tut.i === TUT.length) {
      game.apply('Gift', 2000, 'First day bonus'); game.change('rep', 5, true); game.emit('changed'); sfx.mission();
      game.notify('🎓 First day done! +£20 and +5 Rep. Welcome to uni.', 'mission');
    }
    tut.i = -1; return;
  }
  if (st.go) setWaypoint(placeBy(st.go));
  const dots = TUT.map((_, k) => `<i class="${k < tut.i ? 'on' : k === tut.i ? 'now' : ''}"></i>`).join('');
  tutEl.innerHTML = `<div class="k">Your first day · ${tut.i + 1}/${TUT.length}</div><div class="tutrow"><span class="ti">${st.icon}</span><div>${st.text}</div></div><div class="tutdots">${dots}</div><div class="b"><button id="tutSkip">Skip</button>${st.go ? '<button id="tutGo" class="go">🧭 Take me there</button>' : ''}</div>`;
  tutEl.querySelector('#tutSkip')?.addEventListener('click', () => { tut.i = 99; waypoint = null; renderTut(); });
  tutEl.querySelector('#tutGo')?.addEventListener('click', () => travelTo(placeBy(st.go)));
}
setInterval(() => {
  if (tut.i < 0 || !game.state) return;
  const st = TUT[tut.i];
  if (st?.done && st.done()) { st.onDone?.(); tut.i++; sfx.mission(); renderTut(); }
}, 400);

world.setTime(15, player.position);
updateCamera(1);
renderer.render(scene, camera);
document.getElementById('loading').remove();
requestAnimationFrame(frame);

// Autosave every 30 seconds and when the tab is hidden.
setInterval(() => game.state && !game.s.gameOver && game.save(true), 30000);
setInterval(() => { if (game.state && net) net.updateStats(game.myStats()); }, 15000);
document.addEventListener('visibilitychange', () => { if (document.hidden && game.state) game.save(true); });

// Every player needs an account with a username. If the online service can't be reached, play offline.
async function gateThen(next) {
  const timeout = new Promise(r => setTimeout(() => r('timeout'), 7000));
  const res = await Promise.race([cloud.ready.then(() => 'ok', () => 'fail'), timeout]);
  if (res === 'ok' && cloud.user && cloud.recovery) return ui.showNewPassword(() => location.reload());
  if (res === 'ok' && cloud.available && (!cloud.user || !cloud.username)) {
    // If a signed-in player's profile lookup failed (network), retry once before asking for a username.
    if (cloud.user && !cloud.username) { try { await cloud.loadProfile(); } catch { /* ignore */ } }
    if (!cloud.user || !cloud.username) return ui.showAuthGate(() => location.reload(), profile ? 'signin' : 'create');
  }
  next();
}
const boot = () => { if (profile) showTitle(); else applyThen(() => startPlaying(true)); };
ui.hooks.offline = boot;
/** Game sites: one click from loading to playing. A quick-start student at UWL; menus let you change it later. */
function portalBoot() {
  if (profile) { if (Game.hasSave()) startPlaying(false); else startPlaying(true); }
  else {
    const NAMES = ['Ada', 'Tobi', 'Priya', 'Jay', 'Amara', 'Kai', 'Leah', 'Femi', 'Zara', 'Musa', 'Chloe', 'Theo'];
    const name = NAMES[Math.floor(Math.random() * NAMES.length)];
    profile = { name, look: { skin: SKIN_TONES[Math.floor(Math.random() * SKIN_TONES.length)], hair: HAIR_COLOURS[Math.floor(Math.random() * 4)], hairStyle: Math.floor(Math.random() * 6) }, course: 'general', country: 'uk', uni: 'uwl', studentNo: `26${String(Math.floor(Math.random() * 1e6)).padStart(6, '0')}`, degree: 'Foundation Year in General Studies', grades: 'abb', ps: 'passion', decision: 'met', about: { stage: '', realUni: '', updates: false } };
    saveProfile(profile); player.setLook(fullLook(profile.look));
    startPlaying(true);
  }
  portalLoading(false);
}
(async () => {
  await portalInit();
  portalLoading(true);
  const go = () => { ui.showCookieNotice(); if (PORTAL) portalBoot(); else gateThen(boot); };
  if (ageOk()) go(); else ui.showAgeCheck(go, { portal: !!PORTAL });
})();

// Debug hook for automated tests.
window.__tapHot = h => walkToHotspot(h);
window.__freshers = { map3d, meetPerson, camera, cam, game, player, ui, phone, walkToPlace, PLACES, students, enterInterior, exitInterior, world, bigmap, takeCab, setWaypoint, sitOn, standUp, goSit, get lounging() { return lounging; }, get path() { return path; }, transit, boardBus, getOffBus, tapBus, get busRide() { return busRide; }, get tubeWait() { return tubeWait; }, tubeTo, get inside() { return inside; }, get net() { return net; }, showFoodMenu, orderFood, eatMeal, tubeTapIn, boardTrain, useHotspot, get meal() { return meal; }, get trainRide() { return trainRide; }, get tubeTrip() { return tubeTrip; }, travelTo, get trip() { return trip; }, get busWait() { return busWait; } };
