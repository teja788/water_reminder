import AsyncStorage from '@react-native-async-storage/async-storage';
import { dayKey } from './logic/hydration';
import { wasPrompted } from './logic/reminders';

/** Reminder times of the latest schedule, plus ones that fired in the last hour. */
const SCHEDULE_KEY = 'wr:schedule';
/** Days with a drink logged in the app before any reminder asked for it. */
const SELF_DAYS_KEY = 'wr:selfDays';
const HOUR_MS = 60 * 60 * 1000;

let schedule: number[] | null = null;

async function loadSchedule(): Promise<number[]> {
  if (schedule === null) {
    const raw = await AsyncStorage.getItem(SCHEDULE_KEY);
    schedule = raw ? (JSON.parse(raw) as number[]) : [];
  }
  return schedule;
}

/** Called with each new reminder schedule. Reminders that fired in the last hour are kept:
 *  opening the app from a banner reschedules before the drink is logged. */
export async function rememberSchedule(times: number[], now: number): Promise<void> {
  try {
    const fired = (await loadSchedule()).filter((t) => t <= now && now - t <= HOUR_MS);
    schedule = [...fired, ...times];
    await AsyncStorage.setItem(SCHEDULE_KEY, JSON.stringify(schedule));
  } catch {
    // Best-effort: it only feeds the quiet-mode offer.
  }
}

/** A drink tapped in the app: if no reminder was due in the hour before, today counts as self-started. */
export async function noteInAppDrink(now: number): Promise<void> {
  try {
    if (wasPrompted(await loadSchedule(), now)) {
      return;
    }
    const raw = await AsyncStorage.getItem(SELF_DAYS_KEY);
    const days = raw ? (JSON.parse(raw) as string[]) : [];
    const today = dayKey(now);
    if (!days.includes(today)) {
      await AsyncStorage.setItem(SELF_DAYS_KEY, JSON.stringify([...days, today].slice(-30)));
    }
  } catch {
    // Best-effort, as above.
  }
}

export async function loadSelfLedDays(): Promise<string[]> {
  try {
    const raw = await AsyncStorage.getItem(SELF_DAYS_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}
