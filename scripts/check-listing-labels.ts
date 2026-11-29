// Store descriptions quote two in-app labels (the reminder's quick-log and snooze buttons).
// Prints each locale whose description does not contain the app's exact wording.
//   npx tsx scripts/check-listing-labels.ts
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Strings } from '../src/i18n/en';

const ROOT = join(__dirname, '..');
const listing = JSON.parse(readFileSync(join(ROOT, 'store-assets/listing.json'), 'utf8')).locales;
const ALIAS: Record<string, string> = { no: 'nb', 'zh-Hant': 'zh' };
let bad = 0;
for (const [locale, v] of Object.entries<{ description: string }>(listing)) {
  const code = ALIAS[locale] ?? locale.split('-')[0];
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const t: Strings = require(join(ROOT, 'src/i18n', `${code}.ts`))[code];
  // The snooze label's "(1 h)" part is never quoted in prose: compare the words only.
  const want = [t.notifications.quickLog('250 ml'), t.notifications.snooze.replace(/\s*[（(].*$/, '')];
  const missing = want.filter((w) => !v.description.includes(w));
  if (missing.length) {
    bad++;
    console.log(`${locale}: ${missing.map((m) => JSON.stringify(m)).join(' + ')}`);
  }
}
console.log(`${bad} locales quote labels that differ from the app`);
