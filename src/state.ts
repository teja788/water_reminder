import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AppState, Platform } from 'react-native';
import * as Notifications from 'expo-notifications';
import * as Haptics from 'expo-haptics';
import { DrinkEntry, Settings, makeEntryId } from './types';
import { loadEntries, loadSettings, saveEntries, saveSettings } from './storage';
import { loggedDayTotals, streakDetails, totalForDay } from './logic/hydration';
import { IntakeNotice, intakeNotice } from './logic/intake';
import { computeTodayReminderTimes } from './logic/reminders';
import {
  ACTION_LOG_DEFAULT,
  ACTION_SNOOZE,
  SNOOZE_MS,
  rescheduleReminders,
  setupQuickLogCategory,
} from './notifications';
import { maybeRequestReview } from './review';
import { onWidgetTap, syncWidget } from './widget';
import { onWatchDrink, syncWatch } from './watch';
import { syncHealth } from './health';
import { noteInAppDrink } from './selfLed';
import { count, countReminders } from './analytics';

/** Rating ask after a drink lands (in-app or widget). The policy in
 *  ./logic/review decides; this only gathers its inputs. */
function askForReview(entries: DrinkEntry[], s: Settings): void {
  const now = Date.now();
  // Asking for five stars in the same breath as "you are drinking too fast"
  // reads badly, so a live notice takes the moment.
  if (intakeNotice({ entries, goalMl: s.goalMl, now })) {
    return;
  }
  void maybeRequestReview({
    todayTotalMl: totalForDay(entries, now),
    goalMl: s.goalMl,
    goalDays: loggedDayTotals(entries).filter((d) => d.totalMl >= s.goalMl).length,
  });
}

// expo-notifications has no web implementation and this hook throws there,
// blanking the iPad Safari test build. Fixed per platform, so hook order holds.
const useLastNotificationResponse =
  Platform.OS === 'web' ? () => undefined : Notifications.useLastNotificationResponse;

export interface HydrationState {
  /** False until AsyncStorage has been read. */
  ready: boolean;
  /** null = onboarding not completed yet. */
  settings: Settings | null;
  entries: DrinkEntry[];
  todayTotalMl: number;
  streak: number;
  /** Day keys of the missed days the streak forgave (shown in History). */
  streakForgiven: string[];
  /** First upcoming reminder today, or null. */
  nextReminder: Date | null;
  /** Gentle over-drinking notice to show, or null. */
  notice: IntakeNotice;
  logDrink: (amountMl: number, timestampMs?: number) => void;
  /** A forgotten drink added from a day's sheet in History (no rating ask, no reminder count). */
  addDrinkAt: (amountMl: number, timestampMs: number) => void;
  deleteDrink: (id: string) => void;
  undoLast: () => void;
  updateSettings: (next: Settings) => void;
}

export function useHydration(): HydrationState {
  const [ready, setReady] = useState(false);
  const [settings, setSettings] = useState<Settings | null>(null);
  const [entries, setEntries] = useState<DrinkEntry[]>([]);
  // Synchronous mirror of `entries` so same-tick updates (double-tapping a
  // cup button, or a manual log racing the quick-log effect) can't build
  // from a stale closure and silently drop a drink.
  const entriesRef = useRef<DrinkEntry[]>([]);
  // Bumped on every return to foreground. It is ONLY a dependency that forces
  // the day-based memos below to recompute — without it, an app backgrounded
  // over midnight would keep showing yesterday's totals.
  const [nowTick, setNowTick] = useState(() => Date.now());
  // Set by the notification's "Not now" action: no reminder before this.
  // ponytail: in memory only — an app kill inside the hour forgets the snooze
  // and the next reminder comes 45 min after relaunch; persist it if that bites.
  const snoozeRef = useRef(0);
  // Synchronous mirror of `settings` (set wherever settings are), for async
  // work that must act on the settings current when it resumes.
  const settingsRef = useRef<Settings | null>(null);

  useEffect(() => {
    (async () => {
      let [s, e] = await Promise.all([loadSettings(), loadEntries()]);
      if (s) {
        try {
          // The user may have revoked notification permission in iOS Settings
          // since last launch; don't keep pretending reminders are on.
          const perm = await Notifications.getPermissionsAsync();
          if (s.remindersEnabled && !perm.granted) {
            s = { ...s, remindersEnabled: false };
            void saveSettings(s);
          }
          void countReminders(perm.granted, s.remindersEnabled);
        } catch {
          // Permission plumbing must never block startup: an unguarded throw
          // here would skip setReady(true) and hang the loading screen forever.
        }
      }
      settingsRef.current = s;
      setSettings(s);
      entriesRef.current = e;
      setEntries(e);
      setReady(true);
      if (s) {
        // Enqueue synchronously, before yielding: this baseline reschedule
        // must be ordered ahead of any reschedule a pending quick-log effect
        // enqueues, so the quick-log's (higher) total is the queue's last word.
        void rescheduleReminders(s, e, snoozeRef.current);
        void setupQuickLogCategory(s.defaultCupMl, s.units);
        void importDrinks();
      }
    })();
  }, []);

  const todayTotalMl = useMemo(
    () => totalForDay(entries, Date.now()),
    [entries, nowTick]
  );

  const streakInfo = useMemo(
    () => (settings ? streakDetails(entries, settings.goalMl, new Date()) : { days: 0, forgiven: [] }),
    [entries, settings, nowTick]
  );

  const nextReminder = useMemo(() => {
    if (!settings) {
      return null;
    }
    const times = computeTodayReminderTimes(new Date(), settings, entries, snoozeRef.current);
    return times.length > 0 ? times[0] : null;
  }, [settings, entries, nowTick]);

  const notice = useMemo(
    () =>
      settings
        ? intakeNotice({ entries, goalMl: settings.goalMl, now: Date.now() })
        : null,
    [entries, settings, nowTick]
  );

  // The pace notice is about a rolling hour, so it has to expire on its own —
  // nowTick alone only moves on a log or a return to foreground, which would
  // leave the card sitting there all evening. One minute is finer than the
  // notice needs and costs nothing; the interval exists only while it shows.
  useEffect(() => {
    if (notice !== 'pace') {
      return;
    }
    const id = setInterval(() => setNowTick(Date.now()), 60 * 1000);
    return () => clearInterval(id);
  }, [notice]);

  const commitEntries = useCallback((next: DrinkEntry[], s: Settings | null) => {
    // Backoff note: every reschedule restarts the unanswered count, so opening
    // the app without logging brings back the firmer reminders. Deliberate —
    // opening the app is attention; counting fired reminders would need state.
    // ponytail: undo then re-log across the goal counts the goal twice; fine for totals.
    if (s) {
      const now = Date.now();
      if (totalForDay(entriesRef.current, now) < s.goalMl && totalForDay(next, now) >= s.goalMl) {
        count({ goal: 1 });
      }
    }
    entriesRef.current = next;
    setEntries(next);
    void saveEntries(next);
    void syncHealth(next, s);
    if (s) {
      void rescheduleReminders(s, next, snoozeRef.current);
    }
  }, []);

  // Drinks logged off the phone: on the home-screen widget (kept in the
  // widget's own storage) and on the Apple Watch (queued by the native
  // module). Both are collected on launch, on foreground, on a live tap, and
  // before every widget/Watch update, backdated to the tap, so a tap from
  // yesterday lands on yesterday.
  const importDrinks = useCallback(() => {
    const add = (drinks: Array<{ t: number; ml: number }>, source: 'drink.widget' | 'drink.watch') => {
      count({ drink: drinks.length, [source]: drinks.length });
      const next = [
        ...entriesRef.current,
        ...drinks.map((d) => ({ id: makeEntryId(d.t), timestamp: d.t, amountMl: d.ml })),
      ];
      commitEntries(next, settingsRef.current);
      // Widget and Watch users log without opening the app, so this import
      // (on launch/foreground) is the only moment they could be asked.
      if (settingsRef.current) {
        askForReview(next, settingsRef.current);
      }
    };
    syncWatch(
      () => settingsRef.current,
      () => entriesRef.current,
      (drinks) => add(drinks, 'drink.watch')
    );
    return syncWidget(
      () => settingsRef.current,
      () => entriesRef.current,
      (drinks) => add(drinks, 'drink.widget')
    );
  }, [commitEntries]);

  const persistEntries = useCallback(
    (update: (prev: DrinkEntry[]) => DrinkEntry[], s: Settings | null) => {
      const next = update(entriesRef.current);
      commitEntries(next, s);
      if (s) {
        void importDrinks();
      }
      return next;
    },
    [commitEntries, importDrinks]
  );

  const logDrink = useCallback(
    (amountMl: number, timestampMs?: number) => {
      const ts = timestampMs ?? Date.now();
      const entry: DrinkEntry = {
        id: makeEntryId(ts),
        timestamp: ts,
        amountMl,
      };
      // Only a notification's quick-log passes a timestamp.
      count(timestampMs === undefined ? { drink: 1 } : { drink: 1, 'drink.reminder': 1 });
      if (timestampMs === undefined) {
        void noteInAppDrink(ts);
      }
      const prevTodayMl = totalForDay(entriesRef.current, Date.now());
      const next = persistEntries((prev) => [...prev, entry], settings);
      // A tap you can feel, and a stronger one on the drink that reaches the
      // goal. Only for taps in the app: a notification quick-log runs with
      // the app in the background, where there is nothing to feel.
      if (timestampMs === undefined) {
        const reached =
          settings !== null &&
          prevTodayMl < settings.goalMl &&
          totalForDay(next, Date.now()) >= settings.goalMl;
        (reached
          ? Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)
          : Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)
        ).catch(() => {});
      }
      // Hooked here and not in persistEntries so undoLast can never trigger it.
      if (settings) {
        askForReview(next, settings);
      }
    },
    [settings, persistEntries]
  );

  const addDrinkAt = useCallback(
    (amountMl: number, timestampMs: number) => {
      count({ drink: 1, 'drink.past': 1 });
      persistEntries((prev) => [...prev, { id: makeEntryId(timestampMs), timestamp: timestampMs, amountMl }], settings);
    },
    [settings, persistEntries]
  );

  const deleteDrink = useCallback(
    (id: string) => {
      count({ undo: 1 });
      persistEntries((prev) => prev.filter((e) => e.id !== id), settings);
    },
    [settings, persistEntries]
  );

  const undoLast = useCallback(() => {
    if (entriesRef.current.length === 0) {
      return;
    }
    count({ undo: 1 });
    persistEntries((prev) => {
      // Backdated quick-log entries mean the last array element isn't
      // necessarily the most recent drink — remove the max-timestamp entry.
      let latest = 0;
      for (let i = 1; i < prev.length; i++) {
        if (prev[i].timestamp > prev[latest].timestamp) {
          latest = i;
        }
      }
      return prev.filter((_, i) => i !== latest);
    }, settings);
  }, [settings, persistEntries]);

  const updateSettings = useCallback(
    (next: Settings) => {
      if (!settingsRef.current) {
        count({ onboard: 1 });
        // Onboarding asks for permission and stores the answer in the switch.
        void countReminders(next.remindersEnabled, next.remindersEnabled);
      }
      settingsRef.current = next;
      setSettings(next);
      void saveSettings(next);
      void setupQuickLogCategory(next.defaultCupMl, next.units);
      void rescheduleReminders(next, entriesRef.current, snoozeRef.current);
      void importDrinks();
      // Switching Apple Health on backfills the last 60 days.
      void syncHealth(entriesRef.current, next);
    },
    [importDrinks]
  );

  // On foreground: refresh "today" and re-sync scheduled notifications with
  // reality (they were computed against stale progress if the app slept over
  // midnight, and tomorrow's batch needs to keep rolling forward).
  // Declared AFTER updateSettings: the dependency array below is evaluated at
  // render time, so referencing updateSettings any earlier would be a
  // temporal-dead-zone ReferenceError, not a lint nit.
  useEffect(() => {
    const sub = AppState.addEventListener('change', (state) => {
      if (state !== 'active') {
        return;
      }
      setNowTick(Date.now());
      if (!settings) {
        return;
      }
      void rescheduleReminders(settings, entriesRef.current, snoozeRef.current);
      void importDrinks();
      // Mirror the launch-time revocation check: without this, revoking
      // permission while backgrounded leaves the Settings switch on and
      // keeps scheduling notifications iOS silently drops.
      void (async () => {
        try {
          const perm = await Notifications.getPermissionsAsync();
          const current = settingsRef.current;
          if (!current) {
            return;
          }
          if (current.remindersEnabled && !perm.granted) {
            updateSettings({ ...current, remindersEnabled: false });
          }
          void countReminders(perm.granted, current.remindersEnabled);
        } catch {
          // Best-effort; a failed check must not disturb foregrounding.
        }
      })();
    });
    return () => sub.remove();
  }, [settings, updateSettings, importDrinks]);

  useEffect(() => {
    if (!settings) {
      return;
    }
    const subs = [
      onWidgetTap(() => void importDrinks()),
      onWatchDrink(() => void importDrinks()),
    ];
    return () => subs.forEach((sub) => sub.remove());
  }, [settings, importDrinks]);

  // Quick-log action tapped on a notification (works from background; if the
  // app was killed, the response arrives on next launch). The entry is
  // backdated to when the notification FIRED (not when it was tapped), so an
  // overnight-delayed response lands on the day the reminder belonged to.
  // Known v1 limitation: only the most recent response survives an app kill.
  const lastResponse = useLastNotificationResponse();
  const processedResponses = useRef<Set<string>>(new Set());
  useEffect(() => {
    if (!lastResponse || !settings) {
      return;
    }
    const action = lastResponse.actionIdentifier;
    if (action === Notifications.DEFAULT_ACTION_IDENTIFIER) {
      // Tapped the reminder itself, which opens Sip. Cleared so it counts once.
      count({ 'reminder.open': 1 });
      Notifications.clearLastNotificationResponse();
      return;
    }
    if (action !== ACTION_LOG_DEFAULT && action !== ACTION_SNOOZE) {
      return;
    }
    const id = lastResponse.notification.request.identifier;
    if (processedResponses.current.has(id)) {
      return;
    }
    processedResponses.current.add(id);
    if (action === ACTION_SNOOZE) {
      count({ snooze: 1 });
      snoozeRef.current = Date.now() + SNOOZE_MS;
      setNowTick(Date.now());
      void rescheduleReminders(settings, entriesRef.current, snoozeRef.current);
      Notifications.clearLastNotificationResponse();
      return;
    }
    // expo-notifications serializes Notification.date as SECONDS on iOS
    // (timeIntervalSince1970 in NotificationRecords.swift) but MILLISECONDS
    // on Android, with no JS-side normalization. 1e11 sits unambiguously
    // between the two for any plausible date.
    const rawDate = lastResponse.notification.date;
    const firedAtMs = Math.round(rawDate < 1e11 ? rawDate * 1000 : rawDate);
    logDrink(settings.defaultCupMl, firedAtMs);
    Notifications.clearLastNotificationResponse();
  }, [lastResponse, settings, logDrink]);

  return {
    ready,
    settings,
    entries,
    todayTotalMl,
    streak: streakInfo.days,
    streakForgiven: streakInfo.forgiven,
    nextReminder,
    notice,
    logDrink,
    addDrinkAt,
    deleteDrink,
    undoLast,
    updateSettings,
  };
}
