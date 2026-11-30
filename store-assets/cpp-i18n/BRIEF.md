# Custom product page text — brief for every translator

Input: `store-assets/cpp-pages.json` (32 pages; each has `key`, `caption` (English first-screenshot caption, or null),
`promo` (English promotional text), `keywords` (en-US words), `locales`). Locale UI wording: `src/i18n/<code>.ts`;
the locale's store listing (name, subtitle, keywords, captions) is in `store-assets/listing.json` and
`store-assets/captions.json` — reuse their terms.

Output: one file per locale you own, `store-assets/cpp-i18n/<locale>.json`:

```json
{ "<pageKey>": { "caption": "...", "promo": "...", "link": ["word", "word"] }, ... }
```

- Only pages whose `locales` include this locale.
- `caption`: only if the page's English `caption` is not null. Short, like the default captions (4–7 words; CJK/Thai ≤ 9
  characters a line feel). It sits on top of a phone screenshot.
- `promo`: ≤ 170 characters. Natural, not a literal translation.
- `link`: words that already appear in THIS locale's `keywords` field in listing.json (exact, as written there) and match the
  page's intent. Each keyword word may be linked to at most ONE page in this locale. Empty list if nothing fits. Never link a
  word that isn't in the field.
- Rules (App Review rejected the owner's other app for these): no price words (free/gratis/gratuit/kostenlos/grátis …), no
  audience words in caption or promo (kids, seniors, students, women, moms …), no health claims (weight loss, skin, kidney,
  detox, "prevents"), never the word "ads".
- English locales (en-GB/en-AU/en-CA): copy the English, adjust spelling (litres, colour) only.
- Validate: every file parses as JSON, every promo ≤ 170 characters, every `link` word is in that locale's keywords field
  and used once.
