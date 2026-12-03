# Taroni Phase 1 build: code batch 2

Merge these folders into your repo next to the existing `index.html` and `assets/`. Your old prototype is untouched.

| Part | Folder | What it does |
|---|---|---|
| 1. Website and app (Next.js) | `web/` | Sign in, library, reader with paid chapters and offline save, Fairy Godmother chat, Reader Wishes, coin shop |
| 2. Database (Supabase) | `supabase/` | Tables, security rules, coin unlock with 70% author share, wish voting |
| 3. Backend routes | `web/app/api/` | Fairy Godmother (Anthropic API, grounded in your catalogue) and Paystack payments with signature check |
| 4. Automation | `.github/workflows/` | Builds the site on every push |

## Setup, step by step
1. **Supabase:** create a free project. In **SQL Editor**, run `supabase/schema.sql`, then `supabase/seed.sql`. In **Authentication**, keep email sign-in on. Copy the project URL, anon key and service role key.
2. **Images:** copy `assets/art.jpg` from your repo into `web/public/assets/` if you want the fairy on pages.
3. **Environment:** copy `web/.env.example` to `web/.env.local` and fill it in (Paystack secret key, Anthropic API key).
4. **Run:** `cd web`, `npm install`, `npm run dev`, open http://localhost:3000.
5. **Deploy:** import the repo into Vercel, set the **Root Directory** to `web`, add the same environment variables. In Paystack, set the webhook URL to `https://YOUR-SITE/api/paystack/webhook`.

## Before real users
- Add a daily message limit for the Fairy Godmother (it costs money per message).
- Never put the service role, Paystack or Anthropic keys in the browser or in GitHub.
- Test Paystack in test mode first. Confirm current Paystack fees and the Anthropic model name.
- Author payouts are recorded in `author_earnings`; the payout process is still to build.

## Next code batches
Author studio (write and publish chapters), quote cards, streaks, referral codes, contests, tips and gifts, genre community rooms, installable offline mode, Once Upon a Year.
