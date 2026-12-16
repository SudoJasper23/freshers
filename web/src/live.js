// Going live: a stream overlay over the game. Viewers pile in (more with Rep, a fresh fit and
// a good spot), comments roll, people send gifts. Ends after 45 seconds or when you end it.
const NAMES = ['tolu.x', 'kai_ldn', 'amara🦋', 'jaydenn', 'priya.k', 'femi_bigman', 'zara', 'chidi.ok', 'nia_xo', 'theo.w', 'ife', 'musa10', 'remi✨', 'leah.b', 'bayo.wav'];
const SAY = ['🔥🔥🔥', 'where is this??', 'the fit is hard', 'DEGESH 💙', 'hiii', 'drop the link', 'W stream', 'say hi to me!!', 'from Peckham 👋', 'is that the uni?', 'tune name??', 'go to Peckham Social later', 'LOL', 'you look tired 😂', 'need that tracksuit', 'ayyy', 'first time here', 'come to my uni next'];
const GIFTS = [['🌹 Rose', 10], ['🍦 Ice cream', 30], ['💙 DGH heart', 100], ['🦁 Lion', 500]];

export function startLive({ game, sfx, setup, friends = [], onEnd }) {
  const el = document.getElementById('live');
  el.classList.remove('hidden');
  el.innerHTML = `<div class="lv"><div class="top"><span class="rec">LIVE</span><span>${String(game.s.name ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`)}</span><span class="vw">👁 <b>0</b></span></div>
    <div class="cm"></div><div class="bot"><button data-a="hi">👋 Shout out</button><button data-a="fit">🧥 Show fit</button><button class="end" data-a="end">End</button></div></div><div class="hearts"></div>`;
  const vwEl = el.querySelector('.vw b'), cm = el.querySelector('.cm'), hearts = el.querySelector('.hearts');
  const t0 = performance.now(), LEN = 45000;
  let viewers = 0, peak = 0, gifts = 0, boost = 1, ended = false;
  const people = [...friends.map(f => f.toLowerCase().replace(/\s+/g, '_')), ...NAMES];
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const line = (html, cls = '') => { const d = document.createElement('div'); d.className = cls; d.innerHTML = html; cm.appendChild(d); while (cm.children.length > 9) cm.firstChild.remove(); };
  const heart = () => { const i = document.createElement('i'); i.textContent = pick(['❤️', '💙', '🔥', '😂']); i.style.left = Math.random() * 40 + 'px'; hearts.appendChild(i); setTimeout(() => i.remove(), 2300); };
  line('<b>you</b> started a live 🔴');
  el.querySelectorAll('[data-a]').forEach(b => b.onclick = () => {
    const a = b.dataset.a;
    if (a === 'end') return end();
    if (b.disabled) return;
    b.disabled = true;
    if (a === 'hi') { boost += 0.25; line(`<b>you</b> shouted out ${pick(people)} 👋`); }
    if (a === 'fit') { boost += 0.3; line('<b>you</b> showed the fit 🧥 chat is going crazy'); for (let k = 0; k < 6; k++) setTimeout(heart, k * 120); }
  });
  const timer = setInterval(() => {
    const t = (performance.now() - t0) / LEN;
    const target = setup.peak * boost * Math.min(1, t * 2.2) * (t > 0.85 ? 1 - (t - 0.85) * 2 : 1);
    viewers = Math.max(0, Math.round(viewers + (target - viewers) * 0.25 + (Math.random() - 0.4) * Math.max(2, target * 0.04)));
    peak = Math.max(peak, viewers);
    vwEl.textContent = viewers;
    if (Math.random() < 0.55) line(`<b>${pick(people)}</b>${pick(SAY)}`);
    if (Math.random() < 0.5) heart();
    if (Math.random() < Math.min(0.5, viewers / 400)) {
      const [name, p] = Math.random() < 0.06 + viewers / 4000 ? GIFTS[3] : Math.random() < 0.2 ? GIFTS[2] : Math.random() < 0.5 ? GIFTS[1] : GIFTS[0];
      gifts += p;
      line(`<b>${pick(people)}</b> sent ${name}`, 'gift');
      sfx.gift?.();
    }
    if (t >= 1) end();
  }, 700);
  function end() {
    if (ended) return;
    ended = true;
    clearInterval(timer);
    el.classList.add('hidden'); el.innerHTML = '';
    onEnd?.(Math.max(peak, 1), Math.min(5000, gifts));
  }
  return { end };
}
