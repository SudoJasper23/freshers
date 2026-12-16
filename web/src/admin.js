// Freshers admin: publish DEGESH drops, the TikTok live switch and billboard ads.
// Writes go to Supabase; row-level security only lets the admin account change anything.
import { client } from './cloud.js';

const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
let c = null, editDrop = null, editAd = null;

function say(text, ok = true) {
  $('msg').innerHTML = `<div class="msg ${ok ? 'ok' : 'bad'}">${esc(text)}</div>`;
  setTimeout(() => { $('msg').innerHTML = ''; }, 6000);
}
const toLocal = iso => { if (!iso) return ''; const d = new Date(iso); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 16); };
const fromLocal = v => (v ? new Date(v).toISOString() : null);

async function upload(file, folder) {
  if (!file) return null;
  if (file.size > 6 * 1024 * 1024) throw new Error('Image is over 6 MB. Use a smaller one.');
  const ext = (file.name.split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '');
  const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 7)}.${ext}`;
  const { error } = await c.storage.from('media').upload(path, file, { cacheControl: '3600', upsert: false, contentType: file.type });
  if (error) throw error;
  return c.storage.from('media').getPublicUrl(path).data.publicUrl;
}

// ---------- auth ----------
async function init() {
  c = await client();
  if (!c) { say('Online features are not set up (config.json missing).', false); return; }
  const { data } = await c.auth.getSession();
  show(data.session?.user || null);
  c.auth.onAuthStateChange((_e, s) => show(s?.user || null));
}
function show(user) {
  $('login').classList.toggle('hidden', !!user);
  $('app').classList.toggle('hidden', !user);
  $('out').classList.toggle('hidden', !user);
  $('who').textContent = user ? user.email : '';
  if (user) { loadDrops(); loadLive(); loadAds(); loadPlayers(); loadStore(); loadReports(); }
}
$('signin').onclick = async () => {
  const { error } = await c.auth.signInWithPassword({ email: $('email').value.trim(), password: $('pw').value });
  if (error) say(error.message, false);
};
$('signup').onclick = async () => {
  const { error } = await c.auth.signUp({ email: $('email').value.trim(), password: $('pw').value });
  if (error) say(error.message, false); else say('Account created. Sign in.');
};
$('out').onclick = () => c.auth.signOut();
document.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => {
  document.querySelectorAll('[data-tab]').forEach(x => x.classList.toggle('on', x === b));
  for (const t of ['drops', 'live', 'ads', 'players', 'store', 'reports']) $('tab-' + t).classList.toggle('hidden', t !== b.dataset.tab);
});
const preview = (input, img) => input.addEventListener('change', () => { const f = input.files[0]; img.classList.toggle('hidden', !f); if (f) img.src = URL.createObjectURL(f); });
preview($('dImage'), $('dPreview'));
preview($('aImage'), $('aPreview'));

// ---------- reports (from the in-game chat) ----------
async function loadReports() {
  const { data, error } = await c.from('reports').select('*').order('created_at', { ascending: false }).limit(200);
  if (error) { $('rList').innerHTML = `<p class="note">Couldn't load reports: ${esc(error.message)}. Has the v39 SQL been run?</p>`; return; }
  $('rList').innerHTML = data.length ? data.map(r => `<div class="item"><div class="tx"><b>${esc(r.reported_name)} · ${esc(r.reason.replace('_', ' '))}</b><small>"${esc(r.message || '')}" · ${new Date(r.created_at).toLocaleString('en-GB')}</small></div><span class="pill ${r.status === 'open' ? 'soon' : 'off'}">${r.status === 'open' ? 'Open' : 'Handled'}</span>${r.status === 'open' ? `<button data-done="${r.id}">Mark handled</button>` : ''}</div>`).join('') : '<p class="note">No reports. 🎉</p>';
  $('rList').querySelectorAll('[data-done]').forEach(b => b.onclick = async () => { await c.from('reports').update({ status: 'handled' }).eq('id', b.dataset.done); loadReports(); });
}

// ---------- drops ----------
async function loadDrops() {
  const { data, error } = await c.from('degesh_drops').select('*').order('release_at', { ascending: false });
  if (error) { $('dList').innerHTML = `<p class="note">Couldn't load drops: ${esc(error.message)}. Has the v2.9 SQL been run?</p>`; return; }
  $('dList').innerHTML = data.length ? data.map(d => {
    const soon = Date.parse(d.release_at) > Date.now();
    return `<div class="item">${d.image_url ? `<img src="${esc(d.image_url)}" alt="">` : `<div class="sw" style="background:${esc(d.colour)}"></div>`}
      <div class="tx"><b>${esc(d.name)}</b><small>${esc(d.line)} · £${(d.price_pence / 100).toFixed(2)} · ${new Date(d.release_at).toLocaleString('en-GB')}</small></div>
      <span class="pill ${!d.active ? 'off' : soon ? 'soon' : ''}">${!d.active ? 'Hidden' : soon ? 'Coming soon' : 'Live'}</span>
      <button data-edit="${d.id}">Edit</button><button data-toggle="${d.id}" data-on="${d.active}">${d.active ? 'Hide' : 'Show'}</button><button class="danger" data-del="${d.id}">Delete</button></div>`;
  }).join('') : '<p class="note">No drops yet. The game shows the built-in DEGESH collection until you publish one.</p>';
  $('dList').querySelectorAll('[data-edit]').forEach(b => b.onclick = () => fillDrop(data.find(x => x.id === b.dataset.edit)));
  $('dList').querySelectorAll('[data-toggle]').forEach(b => b.onclick = async () => { await c.from('degesh_drops').update({ active: b.dataset.on !== 'true' }).eq('id', b.dataset.toggle); loadDrops(); });
  $('dList').querySelectorAll('[data-del]').forEach(b => b.onclick = async () => { if (!confirm('Delete this drop?')) return; await c.from('degesh_drops').delete().eq('id', b.dataset.del); loadDrops(); });
}
function fillDrop(d) {
  editDrop = d || null;
  $('dTitle').textContent = d ? `Edit: ${d.name}` : 'Add a drop';
  $('dSave').textContent = d ? 'Save changes' : 'Publish drop';
  $('dCancel').classList.toggle('hidden', !d);
  $('dName').value = d?.name || ''; $('dPrice').value = d ? d.price_pence / 100 : 65; $('dCat').value = d?.cat || 'track';
  $('dLine').value = d?.line || 'DEGESH'; $('dColour').value = d?.colour || '#1a38d9'; $('dPiping').value = d?.piping || '#ffffff';
  $('dUrl').value = d?.product_url || ''; $('dTag').value = d?.tagline || ''; $('dRelease').value = toLocal(d?.release_at || new Date().toISOString());
  $('dStock').value = d?.stock ?? ''; $('dImage').value = '';
  $('dPreview').classList.toggle('hidden', !d?.image_url); if (d?.image_url) $('dPreview').src = d.image_url;
  scrollTo({ top: 0, behavior: 'smooth' });
}
$('dCancel').onclick = () => fillDrop(null);
$('dSave').onclick = async () => {
  const name = $('dName').value.trim();
  if (!name) return say('Give the drop a name.', false);
  $('dSave').disabled = true;
  try {
    const image = await upload($('dImage').files[0], 'drops');
    const row = {
      name, price_pence: Math.round(Number($('dPrice').value) * 100), cat: $('dCat').value, line: $('dLine').value.trim() || 'DEGESH',
      colour: $('dColour').value, piping: $('dPiping').value, product_url: $('dUrl').value.trim() || null, tagline: $('dTag').value.trim() || null,
      release_at: fromLocal($('dRelease').value) || new Date().toISOString(), stock: $('dStock').value ? Number($('dStock').value) : null,
      ...(image ? { image_url: image } : {}),
    };
    const { error } = editDrop ? await c.from('degesh_drops').update(row).eq('id', editDrop.id) : await c.from('degesh_drops').insert(row);
    if (error) throw error;
    say(editDrop ? 'Drop updated. Players see it within 5 minutes.' : 'Drop published. Players see it within 5 minutes.');
    fillDrop(null); loadDrops();
  } catch (e) { say(e.message || String(e), false); }
  $('dSave').disabled = false;
};
fillDrop(null);

// ---------- live ----------
async function loadLive() {
  const { data } = await c.from('site_settings').select('value').eq('key', 'live').maybeSingle();
  const v = data?.value || {};
  $('lUrl').value = v.url || ''; $('lTitle').value = v.title || ''; $('lOn').value = String(!!v.on);
}
$('lSave').onclick = async () => {
  const url = $('lUrl').value.trim();
  if (url && !/^https:\/\//.test(url)) return say('The link must start with https://', false);
  const value = { on: $('lOn').value === 'true', url: url || null, title: $('lTitle').value.trim() || 'DEGESH is LIVE on TikTok' };
  const { error } = await c.from('site_settings').upsert({ key: 'live', value, updated_at: new Date().toISOString() });
  say(error ? error.message : value.on ? '🔴 You are LIVE in the game.' : 'Saved.', !error);
};

// ---------- ads ----------
async function loadAds() {
  const { data, error } = await c.from('game_ads').select('*').order('created_at', { ascending: false });
  if (error) { $('aList').innerHTML = `<p class="note">Couldn't load ads: ${esc(error.message)}</p>`; return; }
  $('aList').innerHTML = data.length ? data.map(a => `<div class="item">${a.image_url ? `<img src="${esc(a.image_url)}" alt="" style="width:120px;flex-basis:120px;height:60px">` : `<div class="sw" style="background:${esc(a.colour)};width:120px;flex-basis:120px;height:60px"></div>`}
      <div class="tx"><b>${esc(a.brand)}: ${esc(a.headline)}</b><small>${a.link_url ? esc(a.link_url) : 'No link'}${a.ends_at ? ' · until ' + new Date(a.ends_at).toLocaleDateString('en-GB') : ''}</small></div>
      ${a.owner ? `<span class="pill ${a.status === 'in_review' ? 'soon' : a.status === 'live' ? '' : 'off'}">${{ awaiting_payment: 'Unpaid', in_review: '💷 Paid · needs review', live: 'Live (paid)', rejected: 'Rejected', ended: 'Ended' }[a.status] || a.status}</span>` : `<span class="pill ${a.active ? '' : 'off'}">${a.active ? 'Running' : 'Paused'}</span>`}
      ${a.status === 'in_review' ? `<button class="gold" data-approve="${a.id}">Approve & start</button><button class="danger" data-reject="${a.id}">Reject</button>` : ''}
      <button data-edit="${a.id}">Edit</button>${a.status === 'live' || !a.owner ? `<button data-toggle="${a.id}" data-on="${a.active}">${a.active ? 'Pause' : 'Run'}</button>` : ''}<button class="danger" data-del="${a.id}">Delete</button></div>`).join('') : '<p class="note">No ads yet.</p>';
  $('aList').querySelectorAll('[data-approve]').forEach(b => b.onclick = async () => {
    const a = data.find(x => x.id === b.dataset.approve);
    const { data: p } = await c.from('store_products').select('days').eq('id', a.package).maybeSingle();
    const now = new Date(), end = new Date(now.getTime() + (p?.days || 7) * 86400000);
    const { error } = await c.from('game_ads').update({ status: 'live', active: true, starts_at: now.toISOString(), ends_at: end.toISOString(), review_note: null }).eq('id', a.id);
    say(error ? error.message : `Approved. ${a.brand}'s ad runs until ${end.toLocaleDateString('en-GB')}.`, !error); loadAds();
  });
  $('aList').querySelectorAll('[data-reject]').forEach(b => b.onclick = async () => {
    const note = prompt('Why is this ad not approved? (the brand sees this). Remember to refund them in Stripe.', 'Doesn\'t meet our ad rules');
    if (note === null) return;
    await c.from('game_ads').update({ status: 'rejected', active: false, review_note: note.slice(0, 120) }).eq('id', b.dataset.reject);
    say('Rejected. Refund the payment in your Stripe dashboard.'); loadAds();
  });
  $('aList').querySelectorAll('[data-edit]').forEach(b => b.onclick = () => fillAd(data.find(x => x.id === b.dataset.edit)));
  $('aList').querySelectorAll('[data-toggle]').forEach(b => b.onclick = async () => { await c.from('game_ads').update({ active: b.dataset.on !== 'true' }).eq('id', b.dataset.toggle); loadAds(); });
  $('aList').querySelectorAll('[data-del]').forEach(b => b.onclick = async () => { if (!confirm('Delete this ad?')) return; await c.from('game_ads').delete().eq('id', b.dataset.del); loadAds(); });
}
function fillAd(a) {
  editAd = a || null;
  $('aTitle').textContent = a ? `Edit: ${a.brand}` : 'Add a billboard ad';
  $('aSave').textContent = a ? 'Save changes' : 'Publish ad';
  $('aCancel').classList.toggle('hidden', !a);
  $('aBrand').value = a?.brand || ''; $('aHead').value = a?.headline || ''; $('aSub').value = a?.sub || ''; $('aLink').value = a?.link_url || '';
  $('aColour').value = a?.colour || '#121214'; $('aStart').value = toLocal(a?.starts_at); $('aEnd').value = toLocal(a?.ends_at); $('aImage').value = '';
  $('aPreview').classList.toggle('hidden', !a?.image_url); if (a?.image_url) $('aPreview').src = a.image_url;
}
$('aCancel').onclick = () => fillAd(null);
$('aSave').onclick = async () => {
  const brand = $('aBrand').value.trim(), headline = $('aHead').value.trim();
  if (!brand || !headline) return say('Add a brand and a headline.', false);
  const link = $('aLink').value.trim();
  if (link && !/^https:\/\//.test(link)) return say('The link must start with https://', false);
  $('aSave').disabled = true;
  try {
    const image = await upload($('aImage').files[0], 'ads');
    const row = { brand, headline, sub: $('aSub').value.trim() || null, link_url: link || null, colour: $('aColour').value, starts_at: fromLocal($('aStart').value), ends_at: fromLocal($('aEnd').value), ...(image ? { image_url: image } : {}) };
    const { error } = editAd ? await c.from('game_ads').update(row).eq('id', editAd.id) : await c.from('game_ads').insert(row);
    if (error) throw error;
    say('Ad saved. It goes up on the billboards within 5 minutes.');
    fillAd(null); loadAds();
  } catch (e) { say(e.message || String(e), false); }
  $('aSave').disabled = false;
};

init();

// ---------- players: what people applied for ----------
import { UNIS, uniById } from './admissions.js';
const UNI_NAMES = new Proxy({}, { get: (_, id) => uniById(id).name });
let playerRows = [];
async function loadPlayers() {
  const { data, error } = await c.from('player_info').select('*').order('updated_at', { ascending: false }).limit(5000);
  if (error) { $('pStats').innerHTML = `<p class="note">Couldn't load players: ${esc(error.message)}</p>`; return; }
  playerRows = data || [];
  const count = key => { const m = {}; for (const r of playerRows) { const k = (key(r) || '').trim() || '(not given)'; m[k] = (m[k] || 0) + 1; } return Object.entries(m).sort((a, b) => b[1] - a[1]); };
  const table = (title, rows) => `<h4>${title}</h4><table class="tbl">${rows.slice(0, 15).map(([k, n]) => `<tr><td>${esc(k)}</td><td style="text-align:right"><b>${n}</b></td><td style="width:45%"><div style="height:8px;border-radius:4px;background:#ffcf3d;width:${Math.round(n / Math.max(1, playerRows.length) * 100)}%"></div></td></tr>`).join('')}</table>`;
  $('pStats').innerHTML = `<p><b>${playerRows.length}</b> players enrolled · <b>${playerRows.filter(r => r.updates_ok).length}</b> want updates</p>
    <div class="grid">${[
      table('In-game uni', count(r => UNI_NAMES[r.uni] || r.uni)),
      table('Course', count(r => r.course)),
      table('Real uni (optional)', count(r => r.real_uni)),
      table('Stage (optional)', count(r => r.stage)),
      table('From', count(r => r.country)),
      table('Admissions result', count(r => r.decision)),
    ].map(t => `<div>${t}</div>`).join('')}</div>`;
}
$('pLoad')?.addEventListener('click', loadPlayers);
$('pCsv')?.addEventListener('click', () => {
  const cols = ['username', 'uni', 'course', 'country', 'grades', 'decision', 'stage', 'real_uni', 'updates_ok', 'updated_at'];
  const csv = [cols.join(','), ...playerRows.map(r => cols.map(k => `"${String(r[k] ?? '').replace(/"/g, '""')}"`).join(','))].join('\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' })); a.download = 'freshers-players.csv'; a.click();
});

// ---------- store products, prices and Stripe Payment Links ----------
async function loadStore() {
  const { data, error } = await c.from('store_products').select('*').order('sort');
  if (error) { $('sList').innerHTML = `<p class="note">Run supabase_v37.sql first (${esc(error.message)})</p>`; return; }
  $('sList').innerHTML = data.map(p => `<div class="item" style="flex-wrap:wrap">
      <div class="tx" style="min-width:220px"><b>${p.kind === 'ad' ? '📢' : '🛍️'} ${esc(p.name)}</b><small>${esc(p.blurb || '')}</small></div>
      <label style="width:110px">Price £ <input data-price="${esc(p.id)}" type="number" min="0.3" step="0.01" value="${(p.price_pence / 100).toFixed(2)}" /></label>
      <label style="flex:1;min-width:240px">Stripe Payment Link <input data-link="${esc(p.id)}" type="url" placeholder="https://buy.stripe.com/..." value="${esc(p.payment_link || '')}" /></label>
      <label style="width:90px">On sale <select data-active="${esc(p.id)}"><option value="true" ${p.active ? 'selected' : ''}>Yes</option><option value="false" ${p.active ? '' : 'selected'}>No</option></select></label>
      <button class="gold" data-save="${esc(p.id)}">Save</button></div>`).join('');
  $('sList').querySelectorAll('[data-save]').forEach(b => b.onclick = async () => {
    const id = b.dataset.save, q = sel => $('sList').querySelector(`[${sel}="${id}"]`);
    const link = q('data-link').value.trim();
    if (link && !/^https:\/\/(buy|checkout)\.stripe\.com\//.test(link)) return say('Paste a Stripe Payment Link (https://buy.stripe.com/...).', false);
    const { error } = await c.from('store_products').update({ price_pence: Math.round(Number(q('data-price').value) * 100), payment_link: link || null, active: q('data-active').value === 'true' }).eq('id', id);
    say(error ? error.message : 'Saved. Make sure the Stripe link charges the same price.', !error);
  });
  const pays = await c.from('purchases').select('*').order('created_at', { ascending: false }).limit(30);
  $('payList').innerHTML = (pays.data || []).map(r => `<div class="item"><div class="tx"><b>£${((r.amount_pence || 0) / 100).toFixed(2)} · ${esc(r.product_id)}</b><small>${esc(r.email || '')} · ${new Date(r.created_at).toLocaleString('en-GB')}${r.kind === 'item' ? (r.claimed ? ' · delivered in game' : ' · waiting for the player to open the game') : ''}</small></div><span class="pill ${r.status === 'paid' ? '' : 'bad'}">${esc(r.status)}</span></div>`).join('') || '<p class="note">No payments yet.</p>';
}
