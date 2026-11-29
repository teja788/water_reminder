import { ReactNode, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Theme } from '../theme';
import { Settings } from '../types';
import { HydrationState } from '../state';
import { t } from '../i18n';
import {
  DayTotal,
  dailyTotals,
  formatAmount,
  loggedDayTotals,
} from '../logic/hydration';
import DaySheet from '../components/DaySheet';

/** Fixed drawing area for the 7-day chart, in points. */
const CHART_HEIGHT = 140;
/** So a small-but-nonzero day is still visible as a bar. */
const MIN_BAR_HEIGHT = 4;
/** History is unlimited, but rows mount inside a plain ScrollView — render
 *  in slices so a year of daily use can't dump 350+ rows in one mount. */
const INITIAL_HISTORY_ROWS = 60;
const HISTORY_ROWS_STEP = 120;

function weekdayInitial(dayStart: number): string {
  return new Date(dayStart).toLocaleDateString(undefined, { weekday: 'narrow' });
}

function shortDate(dayStart: number): string {
  return new Date(dayStart).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
  });
}

function Section(props: {
  theme: Theme;
  title: string;
  children: ReactNode;
}): React.JSX.Element {
  const { theme, title, children } = props;
  return (
    <View style={styles.section}>
      <Text
        maxFontSizeMultiplier={1.5}
        style={[styles.sectionTitle, { color: theme.textSecondary }]}
      >
        {title}
      </Text>
      <View
        style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}
      >
        {children}
      </View>
    </View>
  );
}

function Bar(props: {
  theme: Theme;
  day: DayTotal;
  goalMl: number;
  /** Tallest value the chart area represents; always > 0. */
  scaleMl: number;
  isToday: boolean;
  units: Settings['units'];
  onPress: () => void;
}): React.JSX.Element {
  const { theme, day, goalMl, scaleMl, isToday, units, onPress } = props;
  const ratio = day.totalMl / scaleMl;
  // A corrupt goal (NaN from a bad persisted blob) must not produce a NaN
  // height, which React Native would reject at layout time.
  const safeRatio = Number.isFinite(ratio) ? Math.min(1, Math.max(0, ratio)) : 0;
  const height =
    day.totalMl > 0
      ? Math.max(MIN_BAR_HEIGHT, Math.round(safeRatio * CHART_HEIGHT))
      : 0;
  const met = goalMl > 0 && day.totalMl >= goalMl;
  const label = weekdayInitial(day.dayStart);

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityHint={t.history.openDayHint}
      accessibilityLabel={t.history.barA11y(
        shortDate(day.dayStart),
        formatAmount(day.totalMl, units),
        isToday,
        met
      )}
      style={[
        styles.column,
        isToday && { backgroundColor: theme.accentSoft },
      ]}
    >
      <View style={styles.plot}>
        <View
          style={[
            styles.bar,
            {
              height,
              backgroundColor: met ? theme.success : theme.accent,
            },
          ]}
        />
      </View>
      <Text
        numberOfLines={1}
        maxFontSizeMultiplier={1.5}
        style={[
          styles.dayLabel,
          {
            color: isToday ? theme.accent : theme.textSecondary,
            fontWeight: isToday ? '800' : '600',
          },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

/** 30 days, oldest first: shade = share of the goal, green = met, ring = the
 *  missed day the streak forgave. Tap opens that day. */
function MonthGrid(props: {
  theme: Theme;
  days: DayTotal[];
  goalMl: number;
  forgiven: string[];
  units: Settings['units'];
  onPress: (dayStart: number) => void;
}): React.JSX.Element {
  const { theme, days, goalMl, forgiven, units, onPress } = props;
  return (
    <View style={styles.grid}>
      {[0, 10, 20].map((start) => (
      <View key={start} style={styles.gridRow}>
      {days.slice(start, start + 10).map((day) => {
        const ratio = goalMl > 0 ? Math.min(1, day.totalMl / goalMl) : 0;
        const met = goalMl > 0 && day.totalMl >= goalMl;
        const rest = forgiven.includes(day.key);
        const date = shortDate(day.dayStart);
        const amount = formatAmount(day.totalMl, units);
        return (
          <Pressable
            key={day.key}
            onPress={() => onPress(day.dayStart)}
            accessibilityRole="button"
            accessibilityHint={t.history.openDayHint}
            accessibilityLabel={rest ? t.history.restDayA11y(date, amount) : t.history.rowA11y(date, amount, met)}
            style={[
              styles.tile,
              { backgroundColor: theme.border },
              rest && { borderWidth: 2, borderColor: theme.success },
            ]}
          >
            {day.totalMl > 0 && (
              <View
                style={[
                  StyleSheet.absoluteFill,
                  styles.tileFill,
                  { backgroundColor: met ? theme.success : theme.accent, opacity: met ? 1 : 0.25 + 0.6 * ratio },
                ]}
              />
            )}
          </Pressable>
        );
      })}
      </View>
      ))}
    </View>
  );
}

export default function HistoryScreen(props: {
  theme: Theme;
  hydration: HydrationState;
  settings: Settings;
}): React.JSX.Element {
  const { theme, hydration, settings } = props;
  const { entries, streak, streakForgiven } = hydration;
  // The day whose drinks are open in the sheet (local midnight), or null.
  const [openDay, setOpenDay] = useState<number | null>(null);

  // Deliberately NOT memoized: a memo keyed on [entries] would cache this
  // `new Date()`, so backgrounding on this tab over midnight would leave the
  // chart pointing at yesterday as "today" while the streak banner above it
  // refreshes. O(entries) per render is cheaper than that inconsistency.
  const days7 = dailyTotals(entries, 7, new Date());

  const highest = days7.reduce((max, d) => Math.max(max, d.totalMl), 0);
  // Settings gates keep goalMl >= 500, but a corrupt persisted value must not
  // divide by zero. Degrade to the data: a NaN goal drops out of the max and
  // the bars stay proportional to the week's own highest day.
  const scaleMl = Math.max(highest, settings.goalMl > 0 ? settings.goalMl : 0) || 1;
  const todayKey = days7[days7.length - 1].key;
  const days30 = dailyTotals(entries, 30, new Date());
  const metThisWeek = days7.filter((d) => settings.goalMl > 0 && d.totalMl >= settings.goalMl).length;
  const weekIsEmpty = highest === 0;

  const loggedDays = loggedDayTotals(entries);
  const [visibleRows, setVisibleRows] = useState(INITIAL_HISTORY_ROWS);
  const visibleDays = loggedDays.slice(0, visibleRows);
  const hiddenCount = loggedDays.length - visibleDays.length;

  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.content}>
      <Text maxFontSizeMultiplier={1.5} style={[styles.title, { color: theme.text }]}>
        {t.history.title}
      </Text>

      <View
        style={[
          styles.card,
          styles.streakCard,
          { backgroundColor: theme.card, borderColor: theme.border },
        ]}
      >
        <Text
          maxFontSizeMultiplier={1.5}
          style={[styles.streakText, { color: streak > 0 ? theme.text : theme.textSecondary }]}
        >
          {streak > 0 ? t.history.streak(streak) : t.history.noStreak}
        </Text>
        {!weekIsEmpty && (
          <Text maxFontSizeMultiplier={1.5} style={[styles.streakSub, { color: theme.textSecondary }]}>
            {t.history.weekCount(metThisWeek)}
          </Text>
        )}
        {streakForgiven.length > 0 && (
          <Text maxFontSizeMultiplier={1.5} style={[styles.streakSub, { color: theme.success }]}>
            {t.history.restKept}
          </Text>
        )}
      </View>

      <Section theme={theme} title={t.history.sectionWeek}>
        {weekIsEmpty ? (
          <Text
            maxFontSizeMultiplier={1.5}
            style={[styles.empty, { color: theme.textSecondary }]}
          >
            {t.history.emptyWeek}
          </Text>
        ) : (
          <>
            <View style={styles.chart}>
              {days7.map((day) => (
                <Bar
                  key={day.key}
                  theme={theme}
                  day={day}
                  goalMl={settings.goalMl}
                  scaleMl={scaleMl}
                  isToday={day.key === todayKey}
                  units={settings.units}
                  onPress={() => setOpenDay(day.dayStart)}
                />
              ))}
            </View>
            {/* Color is the only encoding of "met", and one outlier day pushes
                the goal off the top of the scale — so the caption has to tie
                the color back to the number. */}
            <Text
              maxFontSizeMultiplier={1.5}
              style={[styles.note, { color: theme.textSecondary }]}
            >
              {t.history.legend(
                formatAmount(settings.goalMl, settings.units)
              )}
            </Text>
          </>
        )}
      </Section>

      <Section theme={theme} title={t.history.section30}>
        <MonthGrid
          theme={theme}
          days={days30}
          goalMl={settings.goalMl}
          forgiven={streakForgiven}
          units={settings.units}
          onPress={setOpenDay}
        />
        {streakForgiven.length > 0 && (
          <Text maxFontSizeMultiplier={1.5} style={[styles.note, { color: theme.textSecondary }]}>
            {t.history.restLegend}
          </Text>
        )}
      </Section>

      <Section theme={theme} title={t.history.sectionAll}>
        {loggedDays.length === 0 ? (
          <Text
            maxFontSizeMultiplier={1.5}
            style={[styles.empty, { color: theme.textSecondary }]}
          >
            {t.history.emptyAll}
          </Text>
        ) : (
          visibleDays.map((day, index) => {
            const met = settings.goalMl > 0 && day.totalMl >= settings.goalMl;
            return (
              <Pressable
                key={day.key}
                onPress={() => setOpenDay(day.dayStart)}
                accessibilityRole="button"
                accessibilityHint={t.history.openDayHint}
                accessibilityLabel={t.history.rowA11y(
                  shortDate(day.dayStart),
                  formatAmount(day.totalMl, settings.units),
                  met
                )}
                style={[
                  styles.row,
                  index > 0 && { borderTopWidth: StyleSheet.hairlineWidth },
                  { borderTopColor: theme.border },
                ]}
              >
                <Text
                  numberOfLines={1}
                  maxFontSizeMultiplier={1.5}
                  style={[styles.rowDate, { color: theme.text }]}
                >
                  {shortDate(day.dayStart)}
                </Text>
                <View style={styles.rowRight}>
                  <Text
                    numberOfLines={1}
                    maxFontSizeMultiplier={1.5}
                    style={[
                      styles.rowAmount,
                      { color: met ? theme.success : theme.textSecondary },
                    ]}
                  >
                    {formatAmount(day.totalMl, settings.units)}
                  </Text>
                  {met && (
                    <Text
                      maxFontSizeMultiplier={1.5}
                      style={[styles.check, { color: theme.success }]}
                    >
                      ✓
                    </Text>
                  )}
                </View>
              </Pressable>
            );
          })
        )}
        {hiddenCount > 0 && (
          <Pressable
            onPress={() => setVisibleRows((n) => n + HISTORY_ROWS_STEP)}
            accessibilityRole="button"
            accessibilityLabel={t.history.showEarlierA11y(hiddenCount)}
            style={({ pressed }) => [
              styles.moreButton,
              {
                backgroundColor: pressed
                  ? theme.accentSoftPressed
                  : theme.accentSoft,
              },
            ]}
          >
            <Text
              numberOfLines={1}
              maxFontSizeMultiplier={1.5}
              style={[styles.moreLabel, { color: theme.accent }]}
            >
              {t.history.showEarlier(hiddenCount)}
            </Text>
          </Pressable>
        )}
      </Section>

      <DaySheet
        theme={theme}
        dayStart={openDay}
        entries={entries}
        settings={settings}
        onAdd={hydration.addDrinkAt}
        onDelete={hydration.deleteDrink}
        onClose={() => setOpenDay(null)}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: {
    paddingTop: 64,
    paddingHorizontal: 22,
    paddingBottom: 40,
    // Tablets: keep the column readable instead of stretching it across a
    // 1024pt-wide iPad.
    width: '100%',
    maxWidth: 560,
    alignSelf: 'center',
  },
  title: { fontSize: 27, fontWeight: '700', letterSpacing: 0.2, marginBottom: 18 },
  section: { marginBottom: 18 },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
    marginBottom: 8,
    marginLeft: 4,
  },
  card: {
    borderRadius: 22,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 18,
  },
  streakCard: {
    marginBottom: 18,
    alignItems: 'center',
  },
  streakText: { fontSize: 20, fontWeight: '700', textAlign: 'center' },
  streakSub: { fontSize: 13, fontWeight: '600', textAlign: 'center', marginTop: 6 },
  grid: { gap: 6 },
  gridRow: { flexDirection: 'row', gap: 6 },
  tile: { flex: 1, aspectRatio: 1, borderRadius: 6, overflow: 'hidden' },
  tileFill: { borderRadius: 6 },
  chart: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 6,
  },
  column: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 6,
    borderRadius: 12,
  },
  plot: {
    height: CHART_HEIGHT,
    justifyContent: 'flex-end',
    alignSelf: 'stretch',
    alignItems: 'center',
  },
  bar: {
    width: '62%',
    minWidth: 8,
    borderRadius: 6,
  },
  dayLabel: { fontSize: 12, marginTop: 8 },
  note: { fontSize: 12, fontWeight: '500', marginTop: 14 },
  empty: { fontSize: 14, fontWeight: '500', lineHeight: 20 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    paddingVertical: 12,
  },
  rowDate: { fontSize: 15, fontWeight: '600', flexShrink: 1 },
  rowRight: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  rowAmount: { fontSize: 15, fontWeight: '600' },
  check: { fontSize: 15, fontWeight: '700' },
  moreButton: {
    marginTop: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 14,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  moreLabel: { fontSize: 14, fontWeight: '700' },
});
