import { getCalendars, getLocales } from 'expo-localization';
import { Units } from '../types';
import { Strings, en } from './en';
import { ar } from './ar';
import { bn } from './bn';
import { ca } from './ca';
import { cs } from './cs';
import { da } from './da';
import { de } from './de';
import { el } from './el';
import { es } from './es';
import { fi } from './fi';
import { fr } from './fr';
import { gu } from './gu';
import { he } from './he';
import { hi } from './hi';
import { hr } from './hr';
import { hu } from './hu';
import { id } from './id';
import { it } from './it';
import { ja } from './ja';
import { kn } from './kn';
import { ko } from './ko';
import { ml } from './ml';
import { mr } from './mr';
import { ms } from './ms';
import { nb } from './nb';
import { nl } from './nl';
import { or } from './or';
import { pa } from './pa';
import { pl } from './pl';
import { pt } from './pt';
import { ro } from './ro';
import { ru } from './ru';
import { sk } from './sk';
import { sl } from './sl';
import { sv } from './sv';
import { ta } from './ta';
import { te } from './te';
import { th } from './th';
import { tr } from './tr';
import { uk } from './uk';
import { ur } from './ur';
import { vi } from './vi';
import { zh } from './zh';

/** zh is Traditional Chinese (zh-Hant), used for every Chinese locale. */
export const CATALOGS: Record<string, Strings> = {
  en, ar, bn, ca, cs, da, de, el, es, fi, fr, gu, he, hi, hr, hu, id, it, ja, kn, ko, ml, mr, ms,
  nb, nl, or, pa, pl, pt, ro, ru, sk, sl, sv, ta, te, th, tr, uk, ur, vi, zh,
};
const FALLBACK = 'en';

function pickLanguage(): string {
  try {
    // getLocales() is the device's preference order, so the first catalog we
    // hold a translation for is the one the user most wants.
    for (const locale of getLocales()) {
      let code = locale.languageCode;
      // Norwegian: iOS says nb, some devices say no or nn.
      if (code === 'no' || code === 'nn') {
        code = 'nb';
      }
      // Own keys only: "constructor" is not a language.
      if (code !== null && Object.prototype.hasOwnProperty.call(CATALOGS, code)) {
        return code;
      }
    }
  } catch {
    // Never let locale detection stop the app from rendering.
  }
  return FALLBACK;
}

/**
 * The active catalog. Resolved once at import: iOS relaunches the app when its
 * language is changed, so this cannot go stale while the app is running, and
 * keeping it a plain constant spares every screen a context or a hook.
 */
/** Active catalog's language code, e.g. "de". */
export const lang: string = pickLanguage();
export const t: Strings = CATALOGS[lang] ?? en;

function deviceSetting<T>(read: () => T, fallback: T): T {
  try {
    return read();
  } catch {
    return fallback;
  }
}

/** oz (with weight in lb) for US-measurement devices, ml otherwise. */
export const defaultUnits: Units = deviceSetting(
  () => (getLocales()[0]?.measurementSystem === 'us' ? 'oz' : 'ml'),
  'ml'
);

const uses24h = deviceSetting(() => getCalendars()[0]?.uses24hourClock !== false, true);

/** "07:00", or "7 AM" (in the device's language) on a 12-hour clock. */
export function hourLabel(hour: number): string {
  return uses24h
    ? `${String(hour).padStart(2, '0')}:00`
    : new Date(2000, 0, 1, hour).toLocaleTimeString(undefined, { hour: 'numeric' });
}
