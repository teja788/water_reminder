/**
 * Anonymous usage counts: daily totals with no ID (counts.ts, copied from the
 * ship-ios-app skill's app-counts). Set at build time:
 *
 *   EXPO_PUBLIC_COUNTS_URL  the counts Worker's POST address; unset = nothing is counted or sent
 *
 * Keys (one per fact, never anything about the person): drink, drink.reminder,
 * drink.widget, drink.watch, drink.past, quiet, health, goal, undo, snooze, onboard, secs,
 * reminder.open, remind.<new|week1|later>.<on|off|denied>.
 */
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Application from 'expo-application';
import { AppState, Platform } from 'react-native';
import { lang } from './i18n';
import { createCounts, localDay, type Counts } from './counts';
import { reminderCountKey } from './logic/reminderCount';

const URL = process.env.EXPO_PUBLIC_COUNTS_URL ?? '';

let counts: Counts | null = null;

/** When Sip was installed (ms), or null if iOS does not say. */
const installedAt = async (): Promise<number | null> =>
  // web: a first visit with nothing stored counts as the install
  Platform.OS === 'web' ? Date.now() : ((await Application.getInstallationTimeAsync())?.getTime() ?? null);

/** Safe to call twice (React runs effects twice in development): one counter. */
export function startAnalytics(): () => void {
  if (!URL) return () => {};
  counts ??= createCounts({
    app: 'sip',
    url: URL,
    storage: AsyncStorage,
    version: Application.nativeApplicationVersion ?? '?',
    platform: Platform.OS === 'ios' ? (Platform.isPad ? 'ios-pad' : 'ios-phone') : Platform.OS,
    lang,
    installedAt,
  });
  const c = counts;
  c.foreground(true);
  const sub = AppState.addEventListener('change', (s) => c.foreground(s === 'active'));
  return () => sub.remove();
}

export function count(n: Record<string, number>): void {
  try {
    counts?.add(n);
  } catch {
    /* counting must never break the app */
  }
}

const REMIND_DAY_KEY = 'wr:remindCounted';
let remindCountedOn: string | null = null;

/** Once a day per device: can reminders reach this person (iOS permission + Sip's switch)? */
export async function countReminders(granted: boolean, enabled: boolean): Promise<void> {
  if (!counts) {
    return;
  }
  try {
    const now = Date.now();
    const day = localDay(now);
    const [stored, installed] = await Promise.all([AsyncStorage.getItem(REMIND_DAY_KEY), installedAt()]);
    // No await between this check and the assignment: launch and foreground can race here.
    if (stored === day || remindCountedOn === day) {
      return;
    }
    remindCountedOn = day;
    const ageDays =
      installed === null
        ? null
        : Math.round((Date.parse(day) - Date.parse(localDay(installed))) / 864e5);
    count({ [reminderCountKey({ ageDays, granted, enabled })]: 1 });
    await AsyncStorage.setItem(REMIND_DAY_KEY, day);
  } catch {
    /* counting must never break the app */
  }
}
