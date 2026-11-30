import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Theme } from '../theme';
import { DrinkEntry, Settings } from '../types';
import { dayKey, formatAmount } from '../logic/hydration';
import { t } from '../i18n';

/** A drink added to a past day lands at noon: the time was forgotten anyway. */
const PAST_DAY_HOUR = 12;

function timeLabel(ts: number): string {
  return new Date(ts).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
}

/**
 * One day's drinks: each with its time and a delete button, plus the preset
 * cups to add one that was forgotten. Opened from a day in History, or from
 * "Today's drinks" on Home. `dayStart` null = closed.
 */
export default function DaySheet(props: {
  theme: Theme;
  dayStart: number | null;
  entries: DrinkEntry[];
  settings: Settings;
  onAdd: (amountMl: number, timestampMs: number) => void;
  onDelete: (id: string) => void;
  onClose: () => void;
}): React.JSX.Element {
  const { theme, dayStart, entries, settings, onAdd, onDelete, onClose } = props;
  const key = dayStart === null ? '' : dayKey(dayStart);
  const drinks = entries.filter((e) => dayKey(e.timestamp) === key).sort((a, b) => a.timestamp - b.timestamp);
  const total = drinks.reduce((sum, e) => sum + e.amountMl, 0);
  const isToday = key === dayKey(Date.now());
  const title =
    dayStart === null
      ? ''
      : new Date(dayStart).toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' });

  const add = (ml: number): void => {
    if (dayStart === null) {
      return;
    }
    const d = new Date(dayStart);
    onAdd(ml, isToday ? Date.now() : new Date(d.getFullYear(), d.getMonth(), d.getDate(), PAST_DAY_HOUR).getTime());
  };

  return (
    <Modal
      visible={dayStart !== null}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <View style={[styles.root, { backgroundColor: theme.background }]}>
        <View style={styles.header}>
          <Text
            maxFontSizeMultiplier={1.5}
            accessibilityRole="header"
            style={[styles.title, { color: theme.text }]}
          >
            {title}
          </Text>
          <Pressable onPress={onClose} accessibilityRole="button" accessibilityLabel={t.day.done} style={styles.doneHit}>
            <Text maxFontSizeMultiplier={1.5} style={[styles.done, { color: theme.accent }]}>
              {t.day.done}
            </Text>
          </Pressable>
        </View>
        <Text maxFontSizeMultiplier={1.5} style={[styles.total, { color: theme.textSecondary }]}>
          {t.bottle.progressA11y(formatAmount(total, settings.units), formatAmount(settings.goalMl, settings.units))}
        </Text>

        <ScrollView style={styles.list} contentContainerStyle={styles.listContent}>
          <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
            {drinks.length === 0 ? (
              <Text maxFontSizeMultiplier={1.5} style={[styles.empty, { color: theme.textSecondary }]}>
                {t.day.empty}
              </Text>
            ) : (
              drinks.map((e, i) => (
                <View
                  key={e.id}
                  style={[
                    styles.row,
                    i > 0 && { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: theme.border },
                  ]}
                >
                  <Text maxFontSizeMultiplier={1.5} style={[styles.time, { color: theme.textSecondary }]}>
                    {timeLabel(e.timestamp)}
                  </Text>
                  <Text maxFontSizeMultiplier={1.5} style={[styles.amount, { color: theme.text }]}>
                    {formatAmount(e.amountMl, settings.units)}
                  </Text>
                  <Pressable
                    onPress={() => onDelete(e.id)}
                    accessibilityRole="button"
                    accessibilityLabel={t.day.deleteA11y(formatAmount(e.amountMl, settings.units), timeLabel(e.timestamp))}
                    hitSlop={8}
                    style={styles.deleteHit}
                  >
                    <Text maxFontSizeMultiplier={1.5} style={[styles.delete, { color: theme.danger }]}>
                      ✕
                    </Text>
                  </Pressable>
                </View>
              ))
            )}
          </View>

          <Text maxFontSizeMultiplier={1.5} style={[styles.addLabel, { color: theme.textSecondary }]}>
            {t.day.add}
          </Text>
          <View style={styles.cups}>
            {settings.cupSizesMl.map((ml, i) => (
              <Pressable
                key={`${ml}-${i}`}
                onPress={() => add(ml)}
                accessibilityRole="button"
                accessibilityLabel={t.day.addA11y(formatAmount(ml, settings.units))}
                style={({ pressed }) => [
                  styles.cup,
                  { backgroundColor: pressed ? theme.accentSoftPressed : theme.accentSoft },
                ]}
              >
                <Text numberOfLines={1} maxFontSizeMultiplier={1.5} style={[styles.cupLabel, { color: theme.accent }]}>
                  +{formatAmount(ml, settings.units)}
                </Text>
              </Pressable>
            ))}
          </View>
        </ScrollView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, paddingTop: 24, paddingHorizontal: 22 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  title: { fontSize: 22, fontWeight: '700', flexShrink: 1 },
  doneHit: { minHeight: 44, minWidth: 44, justifyContent: 'center', alignItems: 'flex-end' },
  done: { fontSize: 17, fontWeight: '700' },
  total: { fontSize: 15, fontWeight: '600', marginTop: 4, marginBottom: 16 },
  list: { flex: 1 },
  listContent: { paddingBottom: 40, width: '100%', maxWidth: 560, alignSelf: 'center' },
  card: { borderRadius: 22, borderWidth: StyleSheet.hairlineWidth, paddingHorizontal: 18, paddingVertical: 6 },
  empty: { fontSize: 14, fontWeight: '500', paddingVertical: 12 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 48 },
  time: { fontSize: 15, fontWeight: '600', width: 84 },
  amount: { fontSize: 15, fontWeight: '700', flex: 1 },
  deleteHit: { minHeight: 44, minWidth: 44, alignItems: 'center', justifyContent: 'center' },
  delete: { fontSize: 16, fontWeight: '700' },
  addLabel: { fontSize: 12, fontWeight: '700', letterSpacing: 1, marginTop: 22, marginBottom: 8, marginLeft: 4 },
  cups: { flexDirection: 'row', gap: 10 },
  cup: { flex: 1, minHeight: 48, borderRadius: 14, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 8 },
  cupLabel: { fontSize: 15, fontWeight: '700' },
});
