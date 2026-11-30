import { useEffect, useState } from 'react';
import {
  LayoutChangeEvent,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Theme } from '../theme';
import { Settings } from '../types';
import { HydrationState } from '../state';
import { hourLabel, t } from '../i18n';
import { loadQuietOfferDone, loadWidgetTipDone, saveQuietOfferDone, saveWidgetTipDone } from '../storage';
import { QUIET_CHECK_MINUTES, quietModeEarned } from '../logic/reminders';
import { count } from '../analytics';
import { loadSelfLedDays } from '../selfLed';
import ProgressBottle from '../components/ProgressBottle';
import LogButtons from '../components/LogButtons';
import IntakeNotice from '../components/IntakeNotice';
import DaySheet from '../components/DaySheet';

/** 1.5, 2.7 … in the device's number format. */
function bottleCount(n: number): string {
  return (Math.round(n * 10) / 10).toLocaleString(undefined, { maximumFractionDigits: 1 });
}

/** How far through the waking day (wake → half an hour before sleep) it is, 0–1; null outside it. */
function paceRatio(settings: Settings, now: Date): number | null {
  const minutes = now.getHours() * 60 + now.getMinutes();
  const end = settings.sleepMinutes - 30;
  if (minutes <= settings.wakeMinutes || minutes >= end) {
    return null;
  }
  return (minutes - settings.wakeMinutes) / (end - settings.wakeMinutes);
}

function reminderHint(hydration: HydrationState, settings: Settings): string {
  if (settings.remindersEnabled === false) {
    return t.home.remindersOff;
  }
  if (hydration.todayTotalMl >= settings.goalMl) {
    return t.home.doneForToday;
  }
  if (hydration.nextReminder) {
    const time = hydration.nextReminder.toLocaleTimeString(undefined, {
      hour: 'numeric',
      minute: '2-digit',
    });
    return t.home.nextReminder(time);
  }
  return t.home.noneTonight;
}

/** A one-time card above the reminder line (widget tip, quiet-mode offer). */
function TipCard(props: {
  theme: Theme;
  title: string;
  body: string;
  actions: Array<{ label: string; onPress: () => void }>;
}): React.JSX.Element {
  const { theme, title, body, actions } = props;
  return (
    <View style={[styles.tip, { backgroundColor: theme.accentSoft, borderColor: theme.accent }]}>
      <Text maxFontSizeMultiplier={1.5} style={[styles.tipTitle, { color: theme.accent }]}>
        {title}
      </Text>
      <Text maxFontSizeMultiplier={1.5} style={[styles.tipBody, { color: theme.text }]}>
        {body}
      </Text>
      <View style={styles.tipActions}>
        {actions.map((a) => (
          <Pressable
            key={a.label}
            onPress={a.onPress}
            accessibilityRole="button"
            accessibilityLabel={a.label}
            style={styles.tipButton}
          >
            <Text maxFontSizeMultiplier={1.5} style={[styles.tipButtonLabel, { color: theme.accent }]}>
              {a.label}
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

export default function HomeScreen(props: {
  theme: Theme;
  hydration: HydrationState;
  settings: Settings;
}): React.JSX.Element {
  const { theme, hydration, settings } = props;
  // The bottle sizes itself to this, so it grows on a big screen and stays
  // clear of the log buttons on a small one.
  const [gaugeHeight, setGaugeHeight] = useState(0);
  const onGaugeLayout = (e: LayoutChangeEvent): void => {
    setGaugeHeight(e.nativeEvent.layout.height);
  };
  // Nobody had used the widget as of Nov 2026, so point it out once, after
  // the second drink (the app has proved useful by then). iOS only: there is
  // no widget anywhere else.
  const [todayOpen, setTodayOpen] = useState<number | null>(null);
  const [tipDone, setTipDone] = useState(true);
  useEffect(() => {
    if (Platform.OS === 'ios') {
      void loadWidgetTipDone().then(setTipDone);
    }
  }, []);
  const showTip = !tipDone && hydration.entries.length >= 2 && hydration.notice === null;
  const dismissTip = (): void => {
    setTipDone(true);
    saveWidgetTipDone();
  };
  // Quiet autonomy: offered once, when the goal was met on most recent days.
  const [quietDone, setQuietDone] = useState(true);
  const [selfLedDays, setSelfLedDays] = useState<string[]>([]);
  useEffect(() => {
    void loadQuietOfferDone().then(setQuietDone);
  }, []);
  useEffect(() => {
    void loadSelfLedDays().then(setSelfLedDays);
  }, [hydration.entries.length]);
  const showQuiet =
    !quietDone &&
    settings.remindersEnabled &&
    !settings.quietMode &&
    hydration.notice === null &&
    quietModeEarned(hydration.entries, settings.goalMl, new Date(), selfLedDays);
  const answerQuiet = (yes: boolean): void => {
    setQuietDone(true);
    saveQuietOfferDone();
    if (yes) {
      count({ quiet: 1 });
      hydration.updateSettings({ ...settings, quietMode: true });
    }
  };
  // My bottle: log in refills of the user's own bottle instead of cups.
  const bottle = settings.bottleMl ?? 0;
  const dateLabel = new Date().toLocaleDateString(undefined, {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  return (
    <View style={styles.container}>
      <Text
        maxFontSizeMultiplier={1.5}
        style={[styles.date, { color: theme.textSecondary }]}
      >
        {dateLabel}
      </Text>

      <View style={styles.gaugeArea} onLayout={onGaugeLayout}>
        <ProgressBottle
          theme={theme}
          totalMl={hydration.todayTotalMl}
          goalMl={settings.goalMl}
          units={settings.units}
          availableHeight={gaugeHeight}
          paceRatio={paceRatio(settings, new Date())}
        />
      </View>

      {bottle > 0 && (
        <Text maxFontSizeMultiplier={1.5} style={[styles.bottles, { color: theme.textSecondary }]}>
          {t.home.bottles(bottleCount(hydration.todayTotalMl / bottle), bottleCount(settings.goalMl / bottle))}
        </Text>
      )}

      <LogButtons
        theme={theme}
        cupSizesMl={
          bottle > 0
            ? [Math.min(...settings.cupSizesMl), Math.round(bottle / 2), bottle]
            : settings.cupSizesMl
        }
        units={settings.units}
        canUndo={hydration.todayTotalMl > 0}
        onLog={hydration.logDrink}
        onUndo={hydration.undoLast}
      />

      {hydration.todayTotalMl > 0 && (
        <Pressable
          onPress={() => {
            const n = new Date();
            setTodayOpen(new Date(n.getFullYear(), n.getMonth(), n.getDate()).getTime());
          }}
          accessibilityRole="button"
          accessibilityLabel={t.home.todayList}
          style={styles.todayHit}
        >
          <Text maxFontSizeMultiplier={1.5} style={[styles.todayLink, { color: theme.accent }]}>
            {t.home.todayList}
          </Text>
        </Pressable>
      )}

      <IntakeNotice
        theme={theme}
        notice={hydration.notice}
        units={settings.units}
      />

      {showTip ? (
        <TipCard
          theme={theme}
          title={t.home.widgetTipTitle}
          body={t.home.widgetTipBody}
          actions={[{ label: t.home.widgetTipDismiss, onPress: dismissTip }]}
        />
      ) : showQuiet ? (
        <TipCard
          theme={theme}
          title={t.home.quietTitle}
          body={t.home.quietBody(hourLabel(QUIET_CHECK_MINUTES / 60))}
          actions={[
            { label: t.home.quietNo, onPress: () => answerQuiet(false) },
            { label: t.home.quietYes, onPress: () => answerQuiet(true) },
          ]}
        />
      ) : null}

      <Text
        maxFontSizeMultiplier={1.5}
        style={[styles.hint, { color: theme.textSecondary }]}
      >
        {reminderHint(hydration, settings)}
      </Text>

      <DaySheet
        theme={theme}
        dayStart={todayOpen}
        entries={hydration.entries}
        settings={settings}
        onAdd={hydration.addDrinkAt}
        onDelete={hydration.deleteDrink}
        onClose={() => setTodayOpen(null)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 70,
    paddingHorizontal: 24,
    paddingBottom: 8,
    alignItems: 'center',
    // Tablets: keep the column readable instead of stretching the log buttons
    // across a 1024pt-wide iPad.
    width: '100%',
    maxWidth: 560,
    alignSelf: 'center',
  },
  date: {
    fontSize: 15,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  gaugeArea: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
  },
  bottles: { fontSize: 13, fontWeight: '600', marginBottom: 10 },
  todayHit: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 12 },
  todayLink: { fontSize: 14, fontWeight: '700' },
  tip: {
    width: '100%',
    borderRadius: 18,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingTop: 14,
    marginTop: 16,
  },
  tipTitle: { fontSize: 14, fontWeight: '700', letterSpacing: 0.2 },
  tipBody: { fontSize: 13, fontWeight: '500', lineHeight: 19, marginTop: 6 },
  tipActions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 20 },
  tipButton: { minHeight: 44, justifyContent: 'center' },
  tipButtonLabel: { fontSize: 14, fontWeight: '700' },
  hint: {
    fontSize: 13,
    fontWeight: '500',
    textAlign: 'center',
    marginTop: 18,
    marginBottom: 6,
  },
});
