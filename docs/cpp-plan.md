# Sip custom product pages: from 3 to 32

Date: 2026-11-29. Owner: "49 locales and 32 custom pages" (match Color Catch). Tooling: `store-assets/custom-pages.mjs`
(build + push), skill notes in `~/.claude/skills/ship-ios-app/SKILL.md` → "Custom product pages".

## How a Sip page is made

- Same captioned screenshots as the default page, **reordered** so the first shot answers the search, plus a **page-specific
  first caption** (new: per-page caption for the lead shot, composed like `compose-screenshots.mjs` does) and a page
  **promotional text** (≤ 170 chars).
- Keyword linking: a word can link to one page per locale, and must already be in **that locale's live keyword field**
  (it 409s until the version carrying the word is live — Sip's `widget` keyword did exactly this in Oct 2026).
  So pages are created and reviewed with 1.4.0, and keywords are linked after 1.4.0 is live.
- Every page needs an **en-US** localization (Apple rule). Other locales only where the page has a linked keyword or the
  market is a fit, so uploads stay at ~2–3 k shots in total instead of ~23 k (49 locales × 3 devices × 5 shots × 32).
- Metadata rules (Color Catch's 2.3.7/2.3.8 rejections): no price words, no audience words in captions/promo, no health
  claims (no weight loss, skin, kidney, "detox"), never link the word "ads".

## The 32 pages

Lead = first screenshot. Keywords = words to link (must exist in the locale's field; the per-locale words are filled in
after the 49 keyword fields are final).

| # | Page | Lead | First caption (en) | Link (en-US / others) | Locales beyond en-US |
|---|---|---|---|---|---|
| 1 | Widget (live) | 02-widget | Log water from your Home Screen | widget | all with "widget" |
| 2 | Reminder (live) | 03-reminder | Log or snooze right from the reminder | alarm, remind | all |
| 3 | Habit (live) | 04-history | Build a streak worth keeping | habit, streak | all |
| 4 | Apple Watch | 06-watch (new) | Log a glass from your wrist | watch, wrist | de, fr, ja, ko, en-GB/AU/CA |
| 5 | Tracker | 01-home | Every glass, counted | tracker, log, intake | es, pt, it, tr, hi |
| 6 | Goal | 05-settings | A daily goal from your weight | goal, calculator | de, fr, es, pt |
| 7 | Quiet reminders | 03-reminder | Reminders that stop at your goal | calm, quiet, gentle | nl, sv, da, no |
| 8 | Private | 05-settings | No account. Stays on your phone | private, offline | de, nl, fr |
| 9 | Ounces | 01-home | Track in ounces | oz, ounce | en-GB/AU/CA |
| 10 | Litres | 01-home | Track in litres and ml | liter, litre, ml | most European |
| 11 | Bottle | 01-home | Your day fills a bottle | bottle | all |
| 12 | Glass / cup | 01-home | One tap per glass | glass, cup | all |
| 13 | Daily water | 01-home | Drink enough, every day | daily, drink | all |
| 14 | Hydration | 01-home | Stay hydrated, quietly | hydrate, hydration | all |
| 15 | Thirst | 03-reminder | A nudge before you're thirsty | thirst | es, pt, it, fr |
| 16 | H2O | 01-home | H2O, tracked | h2o, aqua | it, es, pt |
| 17 | Summer heat | 03-reminder | Hot day? Small sips, often | summer, heat | hi + Indic, pt-BR, ar, th, id, ms, vi |
| 18 | Workout | 01-home | Refill after every workout | gym, workout, sport | de, es, pt, tr |
| 19 | Office / desk | 03-reminder | A water break between meetings | office, work, desk | de, nl, ja, ko |
| 20 | Study | 03-reminder | Water breaks while you study | study | hi + Indic, ko, ja, vi, id |
| 21 | Fasting / Ramadan | 03-reminder | Water from iftar to suhoor | fasting, ramadan, iftar | ar, ur, id, ms, tr — **only once Ramadan mode ships** |
| 22 | Morning routine | 05-settings | Start your day with water | morning, routine | all |
| 23 | Self-care | 01-home | A small daily act of care | selfcare, wellness | en-*, pt, es, fr |
| 24 | Notifications | 03-reminder | Gentle alerts, never spam | notification, alert | all |
| 25 | Snooze | 03-reminder | "Not now" holds reminders an hour | snooze | de, fr, es |
| 26 | History / chart | 04-history | Your week at a glance | chart, history, stats | all |
| 27 | iPad | 01-home (iPad set) | Made for iPad too | ipad, tablet | all |
| 28 | Simple | 01-home | Simple. One screen, one bottle | simple, minimal, easy | all |
| 29 | Counter | 01-home | A water counter that just works | counter | de (zähler), ru, pl, cs |
| 30 | Haptics / feel | 01-home | Feel every glass you log | — (link nothing; ad-group/own-link page) | en-US |
| 31 | India | 01-home (hi) | पानी की आदत, हर दिन | Indic native words | hi, bn, gu, mr, pa, or, ta, te, kn, ml |
| 32 | Brazil | 01-home (pt-BR) | Beba água no seu ritmo | água, beber, lembrete | pt-BR, pt-PT |

## Order of work

1. 49 store locales + keyword fields (in progress, `store-assets/listing-drafts/`).
2. Screenshots for the 32 new locales (`capture-screenshots.mjs` with the new UI languages + captions), and a `06-watch`
   iPhone frame (Watch screenshot from CI composed beside the phone).
3. Per-page lead captions: one string per page × its locales (another translation round, ~32 × 6 avg ≈ 200 strings).
4. Extend `PAGES` in `custom-pages.mjs` (+ per-page caption + promo text), `build`, `push --dry-run`, then push drafts
   (2 parallel runs max on home Wi-Fi; `caffeinate -i`; retry loop) and submit them with 1.4.0.
5. After 1.4.0 is live: link the keywords per locale (rerun push).
