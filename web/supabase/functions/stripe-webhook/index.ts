// Freshers: Stripe webhook. Stripe calls this after every Payment Link checkout.
// It checks Stripe's signature, checks the amount paid matches the product price, then:
//  - Store items: records the purchase so the game hands it out (claim_purchases()).
//  - Ads: marks the brand's ad as paid and sends it to the admin for review.
// Secrets (set in Supabase > Edge Functions > Secrets): STRIPE_WEBHOOK_SECRET (whsec_...).
// SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are provided automatically.
// Turn OFF "Enforce JWT verification" for this function (Stripe doesn't send a Supabase token).
import { createClient } from 'npm:@supabase/supabase-js@2';

const enc = new TextEncoder();
const hex = (b: ArrayBuffer) => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');

async function verify(body: string, header: string | null, secret: string) {
  if (!header) return false;
  const parts = Object.fromEntries(header.split(',').map(p => p.split('=') as [string, string]));
  const t = parts['t'];
  const sigs = header.split(',').filter(p => p.startsWith('v1=')).map(p => p.slice(3));
  if (!t || !sigs.length) return false;
  if (Math.abs(Date.now() / 1000 - Number(t)) > 600) return false; // older than 10 minutes
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const want = hex(await crypto.subtle.sign('HMAC', key, enc.encode(`${t}.${body}`)));
  return sigs.some(s => s.length === want.length && s === want);
}

Deno.serve(async req => {
  if (req.method !== 'POST') return new Response('ok');
  // Test (sandbox) and live mode each have their own endpoint secret; accept either.
  const secrets = [Deno.env.get('STRIPE_WEBHOOK_SECRET'), Deno.env.get('STRIPE_WEBHOOK_SECRET_LIVE')].filter(Boolean) as string[];
  if (!secrets.length) return new Response('webhook secret not set', { status: 500 });
  const body = await req.text();
  const sig = req.headers.get('stripe-signature');
  let ok = false;
  for (const sec of secrets) if (await verify(body, sig, sec)) { ok = true; break; }
  if (!ok) return new Response('bad signature', { status: 400 });

  const event = JSON.parse(body);
  if (event.type !== 'checkout.session.completed' && event.type !== 'checkout.session.async_payment_succeeded') return new Response('ignored');
  const s = event.data.object;
  if (s.payment_status !== 'paid') return new Response('not paid yet');

  // client_reference_id = "<kind>__<productId>__<target>" (target = player id for items, ad id for ads)
  const [kind, productId, target] = String(s.client_reference_id || '').split('__');
  if (!kind || !productId || !target) return new Response('no reference', { status: 200 });

  const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, { auth: { persistSession: false } });
  const { data: product } = await db.from('store_products').select('*').eq('id', productId).maybeSingle();
  // Adaptive Pricing: a customer abroad may pay in their own currency. Stripe then reports the original
  // (GBP) amount under currency_conversion, so check that instead of the converted figure.
  const cc = s.currency_conversion;
  const paid = Number(cc?.amount_total ?? s.amount_total ?? 0), currency = String(cc?.source_currency ?? s.currency ?? '').toLowerCase();
  const status = !product || product.kind !== kind ? 'unknown_product' : currency !== 'gbp' || paid < product.price_pence ? 'underpaid' : 'paid';

  let userId: string | null = null;
  if (kind === 'item') userId = target;
  if (kind === 'ad') {
    const { data: ad } = await db.from('game_ads').select('id, owner, status').eq('id', target).maybeSingle();
    userId = ad?.owner || null;
    if (ad && status === 'paid' && ad.status === 'awaiting_payment') {
      await db.from('game_ads').update({ status: 'in_review', paid_at: new Date().toISOString(), package: productId, contact_email: s.customer_details?.email || null }).eq('id', ad.id);
    }
  }
  const row = { user_id: userId, product_id: productId, kind, ref_id: target, amount_pence: paid, currency, email: s.customer_details?.email || null, stripe_session: s.id, status };
  let { error } = await db.from('purchases').insert(row);
  if (error && /foreign key/i.test(error.message)) ({ error } = await db.from('purchases').insert({ ...row, user_id: null, status: 'unknown_player' }));
  if (error && !/duplicate/i.test(error.message)) { console.error('purchase insert failed', error.message); return new Response('error', { status: 500 }); }
  return new Response('done');
});
