// Live content the game pulls in: DEGESH drops, the DEGESH TikTok live link, and sponsor ads
// for the billboards. Managed from /admin.html (Supabase tables), with drops.json and the
// built-in defaults as fallbacks so the game always has something to show.
import { OUTFITS } from './data.js';
import { DEFAULT_DROPS, DEGESH_SITE } from './content.js';
import { client } from './cloud.js';

const REFRESH = 5 * 60 * 1000;

export const Feeds = {
  drops: [],      // normalised drops (see norm())
  ads: [],        // sponsor ads: { id, brand, headline, sub, image, link, colour }
  live: null,     // { on, url, title } for the DEGESH TikTok live
  source: 'default',
  listeners: [],
  on(fn) { this.listeners.push(fn); },
  emit() { this.listeners.forEach(fn => { try { fn(this); } catch (e) { console.warn(e); } }); },

  async load() {
    let drops = null, ads = [], live = null, source = 'default';
    try {
      const c = await client();
      if (c) {
        const d = await c.from('degesh_drops').select('*').eq('active', true).order('release_at', { ascending: false }).limit(24);
        if (!d.error && d.data?.length) { drops = d.data.map(fromRow); source = 'live'; }
        const a = await c.from('game_ads').select('*').eq('active', true).limit(20);
        if (!a.error && a.data) ads = a.data.filter(r => (!r.starts_at || Date.parse(r.starts_at) <= Date.now()) && (!r.ends_at || Date.parse(r.ends_at) > Date.now())).map(r => ({ id: r.id, brand: r.brand, headline: r.headline, sub: r.sub || '', image: r.image_url || null, link: safeUrl(r.link_url), colour: r.colour || '#121214', sponsor: true }));
        const s = await c.from('site_settings').select('value').eq('key', 'live').maybeSingle();
        if (!s.error && s.data?.value) live = s.data.value;
      }
    } catch { /* offline: fall back below */ }
    if (!drops || !live) {
      try {
        const r = await fetch('./drops.json', { cache: 'no-store' });
        if (r.ok) {
          const j = await r.json();
          if (!drops && Array.isArray(j.drops) && j.drops.length) { drops = j.drops.map(norm); source = 'file'; }
          if (!live && j.live) live = j.live;
          if (!ads.length && Array.isArray(j.ads)) ads = j.ads.map(x => ({ ...x, link: safeUrl(x.link), sponsor: true }));
        }
      } catch { /* ignore */ }
    }
    this.drops = drops || DEFAULT_DROPS.map(norm);
    this.ads = ads;
    this.live = live && live.url ? { on: !!live.on, url: safeUrl(live.url), title: String(live.title || 'DEGESH is LIVE on TikTok').slice(0, 60) } : (live ? { on: false, url: null, title: '' } : null);
    this.source = drops ? source : 'default';
    registerOutfits(this.drops);
    this.loaded = true;
    this.emit();
    return this;
  },
  start() {
    // show the built-in collection straight away; the live feed replaces it when it arrives
    if (!this.drops.length) { this.drops = DEFAULT_DROPS.map(norm); registerOutfits(this.drops); }
    this.load(); setInterval(() => this.load(), REFRESH);
  },

  /** Drops that are out now, and the next one coming (for countdowns). */
  get released() { return this.drops.filter(d => !d.releaseAt || d.releaseAt <= Date.now()); },
  get upcoming() { return this.drops.filter(d => d.releaseAt && d.releaseAt > Date.now()).sort((a, b) => a.releaseAt - b.releaseAt)[0] || null; },
};

function fromRow(r) {
  return norm({ id: r.id, name: r.name, price: r.price_pence, colour: r.colour, piping: r.piping, cat: r.cat, line: r.line, image: r.image_url, url: r.product_url, tag: r.tagline, releaseAt: r.release_at, stock: r.stock });
}
function norm(d) {
  const id = String(d.id || d.name || Math.random()).toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 40);
  const price = Math.max(500, Math.min(20000, Math.round(Number(d.price) || 5000)));
  return {
    id, name: String(d.name || 'DEGESH drop').slice(0, 40), price,
    colour: /^#[0-9a-f]{6}$/i.test(d.colour) ? d.colour : '#1a38d9',
    piping: /^#[0-9a-f]{6}$/i.test(d.piping) ? d.piping : '#ffffff',
    cat: ['track', 'hoodie', 'tee', 'cap', 'shoes'].includes(d.cat) ? d.cat : 'track',
    line: String(d.line || 'DEGESH').slice(0, 30), image: safeUrl(d.image), url: safeUrl(d.url) || DEGESH_SITE,
    tag: d.tag ? String(d.tag).slice(0, 60) : '', releaseAt: d.releaseAt ? Date.parse(d.releaseAt) || null : null,
    stock: d.stock ? Number(d.stock) : null,
  };
}
function safeUrl(u) { try { const x = new URL(u); return x.protocol === 'https:' ? x.href : null; } catch { return null; } }

/** Each drop is also a piece you can buy and wear in the game. */
export function dropOutfit(d) {
  return {
    id: 'drop-' + d.id, cat: d.cat, name: /degesh/i.test(d.name) ? d.name : `DEGESH ${d.name}`, suit: d.colour, piping: d.piping,
    price: d.price, rep: Math.min(12, 3 + Math.round(d.price / 1500)),
    drop: { image: d.image, url: d.url, line: d.line, tag: d.tag, releaseAt: d.releaseAt },
  };
}
export function registerOutfits(drops) {
  for (const d of drops) {
    const o = dropOutfit(d), i = OUTFITS.findIndex(x => x.id === o.id);
    if (i >= 0) OUTFITS[i] = o; else OUTFITS.push(o);
  }
}
/** Bought drops are kept in the save so they never disappear from your wardrobe. */
export function restoreOwned(defs = []) { for (const o of defs) if (!OUTFITS.some(x => x.id === o.id)) OUTFITS.push(o); }
