// "Freshers Apply": the start of a new game works like a real uni application.
// 1 Your application (name, where you're from, grades, personal statement)
// 2 Choose a university and a course
// 3 The decision: your offer letter and student number
// 4 Online enrolment: details, funding, student agreement, ID photo -> your student ID card
import { badName } from './safety.js';
import { COURSES } from './courses.js';
import { COUNTRIES } from './content.js';
import { UNIS, GRADES, STATEMENTS, STAGES, REAL_UNI_HINTS, uniById, decide, studentNumber } from './admissions.js';

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const NAMES = ['Ada', 'Tobi', 'Priya', 'Jay', 'Amara', 'Kai', 'Leah', 'Femi', 'Zara', 'Musa', 'Chloe', 'Theo', 'Simi', 'Chidi', 'Bayo'];

const head = (step, title, sub) => `
  <div class="ap-top"><b>FRESHERS APPLY</b><span>2026 entry</span></div>
  <div class="ap-steps">${['Application', 'Choices', 'Decision', 'Enrolment'].map((t, i) => `<i class="${i + 1 < step ? 'done' : i + 1 === step ? 'on' : ''}">${i + 1 < step ? '✓' : i + 1} ${t}</i>`).join('')}</div>
  <h2>${title}</h2>${sub ? `<p class="sub">${sub}</p>` : ''}`;

export function startApplication(ui, start, onDone) {
  const a = {
    name: start.name || NAMES[Math.floor(Math.random() * NAMES.length)],
    country: start.country || 'uk', grades: 'abb', ps: 'passion',
    uni: start.uni || 'uwl', course: start.course || 'general',
    look: { ...start.look }, ticks: {}, about: { stage: '', realUni: '', updates: false },
  };
  const points = () => (GRADES.find(g => g.id === a.grades) || GRADES[0]).points;
  const country = () => COUNTRIES.find(c => c.id === a.country) || COUNTRIES[0];
  const open = (html, step) => { const w = ui.open(html, { dismiss: false, cls: 'apply' }); ui.attract = true; w.classList.add('apwrap'); w.dataset.step = step; return w; };

  // ---------- 1: your application ----------
  function step1() {
    const w = open(`${head(1, 'Your application', 'Apply to study in London. It takes about a minute.')}
      <label class="k">Your name (how players will see you)</label>
      <div class="row"><input class="name" id="aName" maxlength="16" value="${esc(a.name)}" style="flex:1" /><button class="chip" id="aRand">Random</button></div>
      <label class="k">Where are you from?</label>
      <div class="row">${COUNTRIES.map(c => `<button class="chip ${a.country === c.id ? 'on' : ''}" data-country="${c.id}">${c.flag} ${c.id === 'uk' ? 'UK' : esc(c.name)}</button>`).join('')}</div>
      <p class="sub small">Fee status: <b>${a.country === 'uk' ? 'Home student' : 'International student'}</b>${a.country === 'uk' ? ' · tuition paid by Student Finance, maintenance loan every term' : ' · money from home every term, up to 20 hours a week of work in term time'}</p>
      <label class="k">Your qualifications</label>
      <div class="row">${GRADES.map(g => `<button class="chip ${a.grades === g.id ? 'on' : ''}" data-grades="${g.id}">${esc(g.label)} <small>${g.points} pts</small></button>`).join('')}</div>
      <label class="k">Your personal statement opens with...</label>
      ${STATEMENTS.map(s => `<div class="opt ${a.ps === s.id ? 'sel' : ''}" data-ps="${s.id}"><div><b>${esc(s.text)}</b><small>${esc(s.note)}</small></div><span>${a.ps === s.id ? '✓' : ''}</span></div>`).join('')}
      <button class="primary" id="aNext">Next: choose your uni ›</button>`, 1);
    const nameIn = w.querySelector('#aName');
    nameIn.oninput = () => { a.name = nameIn.value; };
    w.querySelector('#aRand').onclick = () => { a.name = NAMES[Math.floor(Math.random() * NAMES.length)]; step1(); };
    w.querySelectorAll('[data-country]').forEach(b => b.onclick = () => { a.country = b.dataset.country; if (a.country !== 'uk' && a.grades !== 'intl') a.grades = 'intl'; if (a.country === 'uk' && a.grades === 'intl') a.grades = 'abb'; step1(); });
    w.querySelectorAll('[data-grades]').forEach(b => b.onclick = () => { a.grades = b.dataset.grades; step1(); });
    w.querySelectorAll('[data-ps]').forEach(b => b.onclick = () => { a.ps = b.dataset.ps; step1(); });
    w.querySelector('#aNext').onclick = () => {
      a.name = (a.name || '').trim().slice(0, 16);
      if (a.name.length < 2) { nameIn.focus(); nameIn.placeholder = 'Type your name'; return; }
      if (badName(a.name)) { a.name = ''; nameIn.value = ''; nameIn.focus(); nameIn.placeholder = 'Please pick a different name'; return; }
      step2();
    };
  }

  // ---------- 2: choose a university and a course ----------
  function step2() {
    const u = uniById(a.uni);
    if (!u.courses.includes(a.course)) a.course = u.courses[0];
    const p = points();
    const w = open(`${head(2, 'Choose your university', `You have <b>${p} UCAS points</b>. Pick where you want to go and what you want to study.<br/><small>Real London universities, played for fun: Freshers isn't affiliated with them, and entry points are rough guides for the game.</small>`)}
      <div class="unis">${UNIS.map(x => `
        <button class="uni ${a.uni === x.id ? 'on' : ''}" data-uni="${x.id}" style="--uc:${x.colour};--uc2:${x.colour2}">
          <span class="crest">${x.short}</span>
          <span class="ut"><b>${esc(x.name)}</b><small>${esc(x.area)}</small><small class="vibe">${esc(x.vibe)}</small>
            <small class="req ${p >= x.tariff ? 'ok' : 'low'}">Entry ${x.tariff} pts ${p >= x.tariff ? '✓ you meet it' : '· a reach for you'} · ${esc(x.perk)}</small></span>
        </button>`).join('')}</div>
      <label class="k">Course at ${esc(u.short)}</label>
      <div class="row">${COURSES.filter(c => u.courses.includes(c.id)).map(c => `<button class="chip ${a.course === c.id ? 'on' : ''}" data-course="${c.id}">${c.icon} ${esc(c.id === 'general' ? 'Foundation / General Studies' : c.name)}</button>`).join('')}</div>
      <div class="row" style="margin-top:14px"><button class="ghost" id="aBack" style="flex:1">‹ Back</button><button class="primary" id="aSend" style="flex:2">Send application</button></div>`, 2);
    w.querySelectorAll('[data-uni]').forEach(b => b.onclick = () => { a.uni = b.dataset.uni; step2(); });
    w.querySelectorAll('[data-course]').forEach(b => b.onclick = () => { a.course = b.dataset.course; step2(); });
    w.querySelector('#aBack').onclick = step1;
    w.querySelector('#aSend').onclick = step3;
  }

  // ---------- 3: the decision ----------
  function step3() {
    const u = uniById(a.uni), c = COURSES.find(x => x.id === a.course) || COURSES[0];
    const d = decide(u, points());
    a.decision = d.type;
    a.studentNo ||= studentNumber(a.name, u.id);
    const w = open(`${head(3, 'Your decision', '')}<div class="ap-wait"><div class="spin"></div><b>${esc(u.name)} is reviewing your application...</b></div>`, 3);
    setTimeout(() => {
      if (!w.isConnected) return;
      const deg = c.id === 'general' ? 'Foundation Year in General Studies' : c.id === 'law' ? 'LLB (Hons) Law' : c.id === 'nursing' ? 'BSc (Hons) Adult Nursing' : `BSc (Hons) ${c.name}`;
      a.degree = deg;
      w.querySelector('.sheet').innerHTML = `${head(3, d.type === 'clearing' ? '🎉 You got in through Clearing!' : '🎉 You got an offer!', '')}
        <div class="letter game" style="--uc:${u.colour}">
          <div class="gamebadge">🎮 FRESHERS GAME · IN-GAME OFFER</div>
          <div class="lh"><span class="crest">${u.short}</span><div><b>${esc(u.name)}</b><small>${esc(u.area)} · in Freshers</small></div></div>
          <p>Hi ${esc(a.name)},</p>
          <p>In the game, you've got a place on <b>${esc(deg)}</b> at <b>${esc(u.name)}</b>, starting in <b>September 2026</b>.</p>
          <p class="dtype">${esc(d.title)}</p><p>${esc(d.line)}</p>
          <p>Your in-game student number is <b>${a.studentNo}</b>. Accept your offer to start enrolment.</p>
          <p class="fine">This is part of the Freshers game, not a real offer. Freshers is not affiliated with or endorsed by ${esc(u.name)}. To apply for real, use UCAS.</p>
        </div>
        <div class="row"><button class="ghost" id="aChange" style="flex:1">Change choice</button><button class="primary" id="aAccept" style="flex:2">Accept offer (firm) ✓</button></div>`;
      w.querySelector('#aChange').onclick = step2;
      w.querySelector('#aAccept').onclick = () => { ui.hooks.sfx?.('mission'); step4(); };
    }, 1600);
  }

  // ---------- 4: online enrolment ----------
  function step4() {
    const u = uniById(a.uni), intl = a.country !== 'uk', cn = country();
    const items = [
      ['details', '👤 Confirm your personal details', `${a.name} · ${intl ? `${cn.flag} ${cn.name}` : '🇬🇧 Home student'} · ${a.studentNo}`],
      ['fees', intl ? '💷 Pay your deposit and get your CAS' : '💷 Student Finance', intl ? 'Deposit paid · CAS issued · Student visa approved ✈️' : 'Tuition fee loan paid to the uni · maintenance loan lands on day 1'],
      ['rules', '📜 Accept the student agreement', 'Attend your lectures, tap in on campus, no fighting with the flat next door'],
      ['photo', '📸 Upload your ID card photo', a.ticks.photo ? 'Looking good ✓' : 'Style your character for your student ID'],
    ];
    const done = items.every(([k]) => a.ticks[k]);
    const w = open(`${head(4, 'Online enrolment', `Welcome to ${esc(u.name)}. Finish these to get your student ID card.`)}
      ${items.map(([k, t, s]) => `<div class="opt ${a.ticks[k] ? 'sel' : ''}" data-tick="${k}"><div><b>${t}</b><small>${esc(s)}</small></div><span class="tick">${a.ticks[k] ? '✅' : k === 'photo' ? '›' : 'Tap'}</span></div>`).join('')}
      <details class="about" ${a.about.stage ? 'open' : ''}><summary>About you in real life (optional)</summary>
        <p class="sub small">Helps us make Freshers better. Not shown to other players.</p>
        <label class="k">Where are you at?</label>
        <div class="row">${STAGES.map((s, i) => `<button class="chip ${a.about.stage === s ? 'on' : ''}" data-stage="${i}">${esc(s)}</button>`).join('')}</div>
        <label class="k">Your real uni, or the one you want (optional)</label>
        <input class="name" id="aReal" list="realUnis" maxlength="60" placeholder="e.g. University of West London" value="${esc(a.about.realUni)}" />
        <datalist id="realUnis">${REAL_UNI_HINTS.map(n => `<option value="${esc(n)}"></option>`).join('')}</datalist>
        <label class="chk"><input type="checkbox" id="aUpd" ${a.about.updates ? 'checked' : ''}/> Tell me about new Freshers updates and DEGESH drops</label>
      </details>
      <button class="primary" id="aDone" ${done ? '' : 'disabled'}>${done ? 'Complete enrolment 🎓' : `Finish ${items.filter(([k]) => !a.ticks[k]).length} more`}</button>`, 4);
    const keepAbout = () => { a.about.realUni = w.querySelector('#aReal')?.value.trim().slice(0, 60) || ''; a.about.updates = !!w.querySelector('#aUpd')?.checked; };
    w.querySelectorAll('[data-tick]').forEach(b => b.onclick = () => {
      keepAbout();
      const k = b.dataset.tick;
      if (k === 'photo') {
        return ui.showCreator({ name: a.name, look: a.look }, p => { a.look = p.look; a.ticks.photo = true; step4(); }, { lookOnly: true, title: 'Your ID card photo', button: 'Use this photo ✓' });
      }
      a.ticks[k] = true; ui.hooks.sfx?.('tap'); step4();
    });
    w.querySelectorAll('[data-stage]').forEach(b => b.onclick = () => { keepAbout(); a.about.stage = STAGES[Number(b.dataset.stage)]; step4(); });
    w.querySelector('#aDone').onclick = () => { keepAbout(); if (done) idCard(); };
  }

  // ---------- your student ID card ----------
  function idCard() {
    const u = uniById(a.uni), c = COURSES.find(x => x.id === a.course) || COURSES[0];
    const w = open(`${head(5, "You're enrolled! 🎓", 'Here is your Freshers student card. You tap it at the gates, the library and the lecture register in the game.')}
      <div class="idcard big" style="background:linear-gradient(135deg, ${u.colour}, ${u.colour2})">
        <div class="top"><b>FRESHERS · ${esc(u.short)}</b><span>GAME CARD</span></div>
        <div class="mid"><div class="photo" style="background:${a.look.skin}"><i style="background:${a.look.hair}"></i></div>
          <div class="who"><b>${esc(a.name)}</b><small>${esc(c.id === 'general' ? 'Foundation Year' : c.name)}</small><small>Student no. ${a.studentNo}</small><small>Valid until 07/2029</small></div></div>
        <div class="crestmini">${u.short}</div><div class="yr">In-game card · not a real ID</div>
        <div class="nfc">))))</div>
      </div>
      <button class="primary" id="aGo">Start Freshers' Week ›</button>
      <button class="ghost" id="aShare">📣 Share my Freshers uni pick</button>`, 5);
    w.querySelector('#aGo').onclick = () => {
      ui.close();
      onDone({ name: a.name, look: a.look, course: a.course, country: a.country, uni: a.uni, studentNo: a.studentNo, degree: a.degree, grades: a.grades, ps: a.ps, decision: a.decision, about: a.about });
    };
    w.querySelector('#aShare').onclick = () => {
      const text = `I picked ${u.name} for ${c.id === 'general' ? 'a foundation year' : c.name} in Freshers 🎓 Uni life in London, free in your browser:`;
      const url = location.origin + '/';
      if (navigator.share) navigator.share({ title: 'Freshers', text, url }).catch(() => {});
      else { navigator.clipboard?.writeText(`${text} ${url}`); w.querySelector('#aShare').textContent = 'Copied! Paste it on TikTok or LinkedIn ✓'; }
    };
  }

  step1();
}
