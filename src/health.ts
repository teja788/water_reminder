import AsyncStorage from '@react-native-async-storage/async-storage';
import SipHealth from '../modules/sip-health';
import { DrinkEntry, Settings } from './types';

/** Ids of the drinks already written to Apple Health. */
const SYNCED_KEY = 'wr:healthSynced';
/** Only this much history is kept in step (a first switch-on also backfills it). */
const WINDOW_MS = 60 * 24 * 60 * 60 * 1000;

export const healthAvailable = (): boolean => {
  try {
    return SipHealth?.isAvailable() ?? false;
  } catch {
    return false;
  }
};

/** Apple's permission sheet; true when Sip may write water. */
export async function requestHealthAccess(): Promise<boolean> {
  try {
    return (await SipHealth?.requestAccess()) ?? false;
  } catch {
    return false;
  }
}

let queue: Promise<void> = Promise.resolve();

/**
 * Make Apple Health hold exactly Sip's drinks of the last 60 days: write the new
 * ones, delete the ones deleted or undone in Sip. Queued, so quick logs can't
 * interleave. A failure leaves the synced list as it was, so the next change retries.
 */
export function syncHealth(entries: DrinkEntry[], settings: Settings | null): Promise<void> {
  queue = queue
    .then(async () => {
      if (!SipHealth || !settings?.healthEnabled) {
        return;
      }
      const since = Date.now() - WINDOW_MS;
      const current = entries.filter((e) => e.timestamp >= since);
      const ids = new Set(current.map((e) => e.id));
      const raw = await AsyncStorage.getItem(SYNCED_KEY);
      const synced = new Set<string>(raw ? (JSON.parse(raw) as string[]) : []);
      const added = current.filter((e) => !synced.has(e.id));
      const removed = [...synced].filter((id) => !ids.has(id));
      let ok = true;
      if (removed.length) {
        ok = (await SipHealth.remove(removed)) && ok;
      }
      if (added.length) {
        ok = (await SipHealth.save(added.map((e) => ({ id: e.id, t: e.timestamp, ml: e.amountMl })))) && ok;
      }
      if (ok) {
        await AsyncStorage.setItem(SYNCED_KEY, JSON.stringify([...ids]));
      }
    })
    .catch(() => {
      // Health is a mirror: a failed write must never touch logging.
    });
  return queue;
}
