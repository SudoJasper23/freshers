# Security

## Reporting a problem
Found a security issue in Freshers? Please don't open a public issue. Email **support@degeshfashions.com** with the details and we'll get back to you.

## Notes for contributors
- `web/public/config.json` holds the Supabase **publishable** key. That key is meant to be public; access is controlled by Row Level Security in the `supabase_v*.sql` files.
- Never commit a Supabase service-role key, a Stripe secret key (`sk_...`) or a webhook secret (`whsec_...`). They live in Supabase > Edge Functions > Secrets only.
- Payments are only confirmed by `web/supabase/functions/stripe-webhook`, which checks Stripe's signature and the amount paid.
- Run every `supabase_v*.sql` file in order on a new project. `supabase_v40.sql` is the security hardening pass.
