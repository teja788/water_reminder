import SipWatch, { WatchDrink } from '../modules/sip-watch';
import { DrinkEntry, Settings } from './types';
import { dayKey, totalForDay } from './logic/hydration';

/**
 * Collect drinks logged on the Apple Watch, hand the new ones to `add`, then
 * send the Watch today's progress. Runs wherever the widget sync runs (launch,
 * foreground, every log, settings changes). No-op without the native module.
 */
export function syncWatch(
  settings: () => Settings | null,
  entries: () => DrinkEntry[],
  add: (drinks: WatchDrink[]) => void
): void {
  if (!SipWatch) {
    return;
  }
  try {
    const current = settings();
    // Watch drinks plus Siri/Shortcuts/Control Center drinks (same {t, ml} shape).
    const drinks = [...SipWatch.take(), ...SipWatch.takeExternal()];
    // Same rule as the widget: a timestamp already logged is not a new drink.
    const known = new Set(entries().map((e) => e.timestamp));
    const fresh = drinks.filter((d) => !known.has(d.t));
    if (fresh.length > 0) {
      add(fresh);
    }
    if (current === null) {
      return;
    }
    SipWatch.setShared(current.defaultCupMl, current.units === 'oz');
    const now = Date.now();
    SipWatch.send({
      day: dayKey(now),
      totalMl: totalForDay(entries(), now),
      goalMl: current.goalMl,
      cupMl: current.defaultCupMl,
      oz: current.units === 'oz',
    });
  } catch {
    // The Watch link must never break logging on the phone.
  }
}

/** Fires when the Watch sends a drink while the app is running. */
export function onWatchDrink(listener: () => void): { remove(): void } {
  try {
    return SipWatch?.addListener('onDrinks', listener) ?? { remove() {} };
  } catch {
    return { remove() {} };
  }
}
