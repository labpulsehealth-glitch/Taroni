# Taroni: Read. Write. Listen.

Front-end starter for Phase 1 (web-first). This is a clickable prototype:
opening splash with the fairy, home page, Fairy Godmother chat (sample replies),
Reader Wishes (upvotes), genre Community preview, "Once Upon a Year" teaser and a waitlist box.

**Not built yet:** real accounts, novel library, payments, database and the real Fairy Godmother.

## Run it
Open `index.html` in a browser. No install needed.

## Put it on GitHub (no coding tools needed)
1. Sign in at github.com, click **New repository**, name it `taroni`, choose **Private**, create it.
2. Click **uploading an existing file**, drag in everything from this folder (`index.html`, `README.md`, `assets/`), then **Commit changes**.
3. To show it online for free: repo **Settings, Pages**, choose branch `main`, folder `/ (root)`, Save.

## Design tokens (from the logo)
Midnight Navy `#001129`, Deep Ocean `#00264D`, Ocean Cyan `#35C9F5`, Magic Violet `#7A5AC1`,
Lavender Mist `#BFB4FB`, Starlight Gold `#FED983`, Moon White `#F4FBFB`.
Style: soft neo-brutalism (thick outlines, hard offset shadows, lots of space, one focus per screen).

## Phase 1 build list (make each one a GitHub Issue)
- [ ] Accounts and profiles
- [ ] Novel upload, chapters, covers, genres
- [ ] Reader: dark mode, font size, bookmarks, progress
- [ ] Music button (embedded links, royalty-free playlists)
- [ ] Fairy Godmother v1 (recommendations, search, surprise me)
- [ ] Reader Wishes and author Demand Board
- [ ] Offline reading and low-data mode (installable web app)
- [ ] Reading streaks and goals
- [ ] Shareable quote cards
- [ ] Referral rewards
- [ ] Writing contests (cash prizes, sponsored)
- [ ] Author tips and gifts
- [ ] Payments: subscription, coins, diaspora (multi-currency), author payouts
- [ ] Chapter price test: NGN 100 / 200 / 300
- [ ] Moderation panel and activity tracking for Once Upon a Year

## Suggested stack for the real build
Next.js (website and installable web app), Supabase or Firebase (accounts and database),
Paystack or Flutterwave (payments), an AI model API for the Fairy Godmother.
