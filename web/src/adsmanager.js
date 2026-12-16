// Freshers Ads Manager: brands create a billboard ad, pay on Stripe, and the Freshers admin approves it.
// The stripe-webhook function marks an ad as paid; nothing here can make an ad go live by itself.
import { client, Cloud } from './cloud.js';

const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
let c = null, user = null, pkgs = [], pick = null, imgUrl = null;
const pence = p => `£${(p / 100).toFixed(2).replace(/\.00$/, '')}`;
function say(text, ok = true) { $('msg').innerHTML = `<div class="msg ${ok ? 'ok' : 'bad'}">${esc(text)}</div>`; window.scrollTo({ top: 0, behavior: 'smooth' }); }

async function init() {
  c = await client();
  if (!c) return say('Ads are not available right now.', false);
  const { count } = await c.from('profiles').select('id', { count: 'exact', head: true });
  if (count) $('stPlayers').textContent = count.toLocaleString();
  const { data } = await c.auth.getSession();
  show(data.session?.user || null);
  c.auth.onAuthStateChange((_e, s) => show(s?.user || null));
  const q = new URLSearchParams(location.search);
  if (q.get('paid')) say('Payment received, thank you! Your ad is now waiting for review. We usually approve within 24 hours.');
}
function show(u) {
  user = u;
  $('login').classList.toggle('hidden', !!u); $('app').classList.toggle('hidden', !u); $('out').classList.toggle('hidden', !u);
  $('who').textContent = u ? u.email : '';
  if (u) { loadPkgs(); loadMine(); }
}
$('signin').onclick = async () => {
  const { error } = await c.auth.signInWithPassword({ email: $('email').value.trim(), password: $('pw').value });
  if (error) say(/invalid/i.test(error.message) ? 'Wrong email or password.' : error.message, false);
};
$('signup').onclick = async () => {
  const email = $('email').value.trim(), password = $('pw').value;
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || password.length < 6) return say('Enter your email and a password of 6+ characters.', false);
  const { data, error } = await c.auth.signUp({ email, password });
  if (error) return say(error.message, false);
  if (!data.session) say('Check your email to confirm your account, then sign in.');
};
$('out').onclick = () => c.auth.signOut();

async function loadPkgs() {
  const { data } = await c.from('store_products').select('*').eq('kind', 'ad').eq('active', true).order('sort');
  pkgs = data || [];
  pick ||= pkgs[0]?.id || null;
  $('pkgs').innerHTML = pkgs.length ? pkgs.map(p => `<button class="pkg ${pick === p.id ? 'on' : ''}" data-pkg="${esc(p.id)}"><span><b>${esc(p.name)}</b><small>${esc(p.blurb || '')}</small></span><span class="pr">${pence(p.price_pence)}</span></button>`).join('') : '<p class="note">Ad packages are not on sale yet.</p>';
  $('pkgs').querySelectorAll('[data-pkg]').forEach(b => b.onclick = () => { pick = b.dataset.pkg; loadPkgs(); });
}

// live preview
const preview = () => {
  $('pBrand').textContent = ($('aBrand').value || 'YOUR BRAND').toUpperCase();
  $('pHead').textContent = $('aHead').value || 'Your headline here';
  $('pSub').textContent = $('aSub').value || 'Your sub line';
  $('bb').style.backgroundColor = $('aColour').value;
};
['aBrand', 'aHead', 'aSub', 'aColour'].forEach(id => $(id).addEventListener('input', preview));
$('aImage').addEventListener('change', () => {
  const f = $('aImage').files[0];
  imgUrl = null;
  $('bb').style.backgroundImage = f ? `url(${URL.createObjectURL(f)})` : '';
});

$('aPay').onclick = async () => {
  const brand = $('aBrand').value.trim(), headline = $('aHead').value.trim(), link = $('aLink').value.trim();
  const pkg = pkgs.find(p => p.id === pick);
  if (!brand || !headline) return say('Add your brand and a headline.', false);
  if (link && !/^https:\/\/[^\s]+\.[^\s]+/.test(link)) return say('The link must be a full https:// address.', false);
  if (!pkg) return say('Pick how long you want your ad to run.', false);
  if (!pkg.payment_link) return say('Payments for ads are being set up. Please try again soon.', false);
  $('aPay').disabled = true;
  try {
    const f = $('aImage').files[0];
    if (f) {
      if (f.size > 4 * 1024 * 1024) throw new Error('Image is over 4 MB. Use a smaller one.');
      const ext = (f.type.split('/')[1] || 'jpg').replace('jpeg', 'jpg');
      const path = `brand-ads/${user.id}/${Date.now()}.${ext}`;
      const up = await c.storage.from('media').upload(path, f, { contentType: f.type, upsert: false });
      if (up.error) throw up.error;
      imgUrl = c.storage.from('media').getPublicUrl(path).data.publicUrl;
    }
    const row = { owner: user.id, brand, headline, sub: $('aSub').value.trim() || null, link_url: link || null, colour: $('aColour').value, image_url: imgUrl, active: false, status: 'awaiting_payment', package: pkg.id, contact_email: user.email };
    const { data, error } = await c.from('game_ads').insert(row).select('id').single();
    if (error) throw error;
    location.href = Cloud.payUrl(pkg, data.id, user.email);
  } catch (e) { say(e.message || String(e), false); $('aPay').disabled = false; }
};

const STATUS = { awaiting_payment: ['Awaiting payment', 'soon'], in_review: ['Paid · in review', 'review'], live: ['Live', ''], rejected: ['Not approved · refunded', 'bad'], ended: ['Ended', 'off'] };
async function loadMine() {
  const { data, error } = await c.from('game_ads').select('*').eq('owner', user.id).order('created_at', { ascending: false });
  if (error) return;
  const rows = data || [];
  if (!rows.length) return;
  $('myAds').innerHTML = rows.map(a => {
    const st = a.status === 'live' && a.ends_at && Date.parse(a.ends_at) < Date.now() ? 'ended' : a.status;
    const [label, cls] = STATUS[st] || [st, 'off'];
    return `<div class="item">${a.image_url ? `<img src="${esc(a.image_url)}" alt="" style="width:120px;flex-basis:120px;height:60px">` : `<div class="sw" style="background:${esc(a.colour)};width:120px;flex-basis:120px;height:60px"></div>`}
      <div class="tx"><b>${esc(a.brand)}: ${esc(a.headline)}</b><small>${esc(pkgs.find(p => p.id === a.package)?.name || a.package || '')}${a.ends_at && st === 'live' ? ` · until ${new Date(a.ends_at).toLocaleDateString('en-GB')}` : ''}${a.review_note ? ` · ${esc(a.review_note)}` : ''}</small></div>
      <span class="pill ${cls}">${label}</span>
      ${st === 'awaiting_payment' ? `<button class="gold" data-pay="${a.id}">Pay now</button><button class="danger" data-del="${a.id}">Delete</button>` : ''}</div>`;
  }).join('');
  $('myAds').querySelectorAll('[data-pay]').forEach(b => b.onclick = () => { const a = rows.find(x => x.id === b.dataset.pay), p = pkgs.find(x => x.id === a.package); const url = p && Cloud.payUrl(p, a.id, user.email); if (url) location.href = url; else say('Payments are being set up.', false); });
  $('myAds').querySelectorAll('[data-del]').forEach(b => b.onclick = async () => { await c.from('game_ads').delete().eq('id', b.dataset.del); loadMine(); });
}

init();
