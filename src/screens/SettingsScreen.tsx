import { ReactNode, useEffect, useRef, useState } from 'react';
import {
  AppState,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import * as Notifications from 'expo-notifications';
import { Theme } from '../theme';
import { ActivityLevel, Settings, Units } from '../types';
import { HydrationState } from '../state';
import {
  amountToMl,
  calcGoalMl,
  formatAmount,
  goalInputToMl,
  mlToAmount,
  weightFromKg,
  weightToKg,
} from '../logic/hydration';
import { requestNotificationPermission } from '../notifications';
import { QUIET_CHECK_MINUTES } from '../logic/reminders';
import { healthAvailable, requestHealthAccess } from '../health';
import { hourLabel, t } from '../i18n';
import { count } from '../analytics';

/** Whole hours only — these ranges guarantee sleep > wake by construction. */
const WAKE_HOURS = [5, 6, 7, 8, 9, 10, 11, 12];
const SLEEP_HOURS = [18, 19, 20, 21, 22, 23];
const MIN_WEIGHT_KG = 20;
const MAX_WEIGHT_KG = 300;
// Commits happen per valid keystroke, so an abandoned intermediate value must
// not be a plausible amount — a 2 ml goal would mark every day as met.
const MIN_GOAL_ML = 500;
const MAX_GOAL_ML = 8000;
const MIN_CUP_ML = 50;
const MAX_CUP_ML = 5000;
/** "My bottle" sizes outside this are a typo, not a bottle. */
const MIN_BOTTLE_ML = 250;
const MAX_BOTTLE_ML = 3000;
const APP_VERSION = '1.4.0';
// Apple's own "leave a review" deep link. The in-app StoreKit sheet is NOT
// used here on purpose: it silently does nothing once the user's three yearly
// prompts are spent, so a button wired to it looks broken. See src/review.ts
// for the earned-moment prompt.
const REVIEW_URL = 'https://apps.apple.com/app/id6801325939?action=write-review';

const ACTIVITIES: Array<{ id: ActivityLevel; label: string }> = [
  { id: 'sedentary', label: t.fields.sedentary },
  { id: 'moderate', label: t.fields.moderate },
  { id: 'active', label: t.fields.active },
];

/** Number('') is 0, not NaN — every caller also range-checks the result. */
function parseNumber(text: string): number {
  return Number(text.trim().replace(',', '.'));
}

/** Typed goal as ml: litres allowed in ml mode ("2.5"), plain ounces in oz. */
function goalTextToMl(text: string, units: Units): number {
  return units === 'oz' ? amountToMl(parseNumber(text), 'oz') : goalInputToMl(text);
}

function Chip(props: {
  theme: Theme;
  label: string;
  selected: boolean;
  accessibilityLabel?: string;
  onPress: () => void;
}): React.JSX.Element {
  const { theme, label, selected, onPress } = props;
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={props.accessibilityLabel ?? label}
      accessibilityState={{ selected }}
      style={({ pressed }) => [
        styles.chip,
        {
          backgroundColor: pressed
            ? theme.accentSoftPressed
            : selected
              ? theme.accentSoft
              : 'transparent',
          borderColor: selected ? theme.accent : theme.border,
        },
      ]}
    >
      <Text
        numberOfLines={1}
        maxFontSizeMultiplier={1.5}
        style={[
          styles.chipLabel,
          { color: selected ? theme.accent : theme.textSecondary },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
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

export default function SettingsScreen(props: {
  theme: Theme;
  hydration: HydrationState;
  settings: Settings;
}): React.JSX.Element {
  const { theme, hydration, settings } = props;
  // Drafts seed from the persisted settings ONCE. Re-syncing them on every
  // prop change would fight the user's keystrokes on each committed render.
  const [weightDraft, setWeightDraft] = useState(() =>
    String(weightFromKg(settings.weightKg, settings.units))
  );
  // Every field shows the selected units (lb + oz, or kg + ml); storage is
  // kg and ml, so changeUnits re-seeds all of them.
  const [goalDraft, setGoalDraft] = useState(() =>
    String(mlToAmount(settings.goalMl, settings.units))
  );
  const [cupDrafts, setCupDrafts] = useState<string[]>(() =>
    settings.cupSizesMl.map((ml) => String(mlToAmount(ml, settings.units)))
  );
  const [bottleDraft, setBottleDraft] = useState(() =>
    settings.bottleMl ? String(mlToAmount(settings.bottleMl, settings.units)) : ''
  );
  const [permissionDenied, setPermissionDenied] = useState(false);
  const [healthDenied, setHealthDenied] = useState(false);
  // If the user follows the hint to iOS Settings and grants permission there,
  // clear the hint when they come back — it would otherwise claim a problem
  // that no longer exists. Ref-gated so the listener only does work while the
  // hint is actually showing.
  const permissionDeniedRef = useRef(permissionDenied);
  permissionDeniedRef.current = permissionDenied;
  useEffect(() => {
    const sub = AppState.addEventListener('change', (state) => {
      if (state !== 'active' || !permissionDeniedRef.current) {
        return;
      }
      void (async () => {
        try {
          const perm = await Notifications.getPermissionsAsync();
          if (perm.granted) {
            setPermissionDenied(false);
          }
        } catch {
          // Best-effort; keep the hint if the check itself fails.
        }
      })();
    });
    return () => sub.remove();
  }, []);

  // Screens unmount on tab switch, so commit on every VALID change rather
  // than on blur — blur never fires on unmount and the edit would be lost.
  //
  // Text-field commits are additionally DEBOUNCED (400 ms): every committed
  // settings change rebuilds the notification schedule (~100 native calls in
  // a keystroke burst otherwise). All refs so the flush-on-unmount effect can
  // stay mounted once and never fire early on re-renders.
  const pendingRef = useRef<Partial<Settings> | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const settingsRef = useRef(settings);
  settingsRef.current = settings;
  const updateSettingsRef = useRef(hydration.updateSettings);
  updateSettingsRef.current = hydration.updateSettings;

  const flushPending = (): void => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    const patch = pendingRef.current;
    if (patch) {
      pendingRef.current = null;
      updateSettingsRef.current({ ...settingsRef.current, ...patch });
    }
  };
  const flushRef = useRef(flushPending);
  flushRef.current = flushPending;

  // Flush on unmount so a just-typed edit survives a tab switch.
  useEffect(() => () => flushRef.current(), []);

  /** Immediate commit (chips, switches). Folds in any pending typed patch so
   *  a chip tap 200 ms after a keystroke can't discard the typed value. */
  const commit = (patch: Partial<Settings>): void => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    const merged = { ...pendingRef.current, ...patch };
    pendingRef.current = null;
    // settingsRef, not `settings`: the reminders toggle commits after awaiting
    // the permission alert, and the render it closed over may be stale by then.
    hydration.updateSettings({ ...settingsRef.current, ...merged });
  };

  /** Debounced commit for text fields. */
  const commitDebounced = (patch: Partial<Settings>): void => {
    pendingRef.current = { ...pendingRef.current, ...patch };
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
    }
    timerRef.current = setTimeout(() => flushRef.current(), 400);
  };

  /** Settings as they will be once any pending debounce lands — the base for
   *  edits that derive from current values (cup sizes / default cup). */
  const effectiveSettings = (): Settings => ({
    ...settings,
    ...pendingRef.current,
  });

  const oz = settings.units === 'oz';
  const draftWeight = weightToKg(parseNumber(weightDraft), settings.units);
  const draftWeightValid =
    Number.isFinite(draftWeight) &&
    draftWeight >= MIN_WEIGHT_KG &&
    draftWeight <= MAX_WEIGHT_KG;
  // A typed goal the app will not accept — explained rather than ignored.
  const draftGoal = goalTextToMl(goalDraft, settings.units);
  const goalOutOfRange =
    goalDraft.trim() !== '' &&
    !(
      Number.isFinite(draftGoal) &&
      draftGoal >= MIN_GOAL_ML &&
      draftGoal <= MAX_GOAL_ML
    );
  const suggestedMl = calcGoalMl(
    draftWeightValid ? draftWeight : settings.weightKg,
    settings.activity
  );

  const onWeightChange = (text: string): void => {
    setWeightDraft(text);
    const value = weightToKg(parseNumber(text), settings.units);
    if (
      !Number.isFinite(value) ||
      value < MIN_WEIGHT_KG ||
      value > MAX_WEIGHT_KG
    ) {
      return;
    }
    commitDebounced({ weightKg: value });
  };

  const changeUnits = (units: Units): void => {
    if (units === settings.units) {
      return;
    }
    const s = effectiveSettings();
    setWeightDraft(String(weightFromKg(s.weightKg, units)));
    setGoalDraft(String(mlToAmount(s.goalMl, units)));
    setCupDrafts(s.cupSizesMl.map((ml) => String(mlToAmount(ml, units))));
    setBottleDraft(s.bottleMl ? String(mlToAmount(s.bottleMl, units)) : '');
    commit({ units });
  };

  const onGoalChange = (text: string): void => {
    setGoalDraft(text);
    const value = goalTextToMl(text, settings.units);
    if (!Number.isFinite(value) || value < MIN_GOAL_ML || value > MAX_GOAL_ML) {
      return;
    }
    commitDebounced({ goalMl: value });
  };

  const useSuggested = (): void => {
    setGoalDraft(String(mlToAmount(suggestedMl, settings.units)));
    commit({ goalMl: suggestedMl });
  };

  const onCupChange = (index: number, text: string): void => {
    setCupDrafts((prev) => prev.map((d, i) => (i === index ? text : d)));
    const ml = amountToMl(parseNumber(text), settings.units);
    if (!Number.isFinite(ml) || ml < MIN_CUP_ML || ml > MAX_CUP_ML) {
      return;
    }
    // Base on effective (pending-inclusive) settings: editing cup 1 then cup 2
    // inside one debounce window must not lose cup 1's edit.
    const base = effectiveSettings();
    const previous = base.cupSizesMl[index];
    const cupSizesMl = base.cupSizesMl.map((s, i) => (i === index ? ml : s));
    // The default cup follows its own size edit, or it would point at an
    // amount that is no longer on any button.
    const defaultCupMl =
      previous === base.defaultCupMl ? ml : base.defaultCupMl;
    commitDebounced({ cupSizesMl, defaultCupMl });
  };

  /** Empty turns "My bottle" off; a valid size turns it on. */
  const onBottleChange = (text: string): void => {
    setBottleDraft(text);
    if (text.trim() === '') {
      commitDebounced({ bottleMl: undefined });
      return;
    }
    const ml = amountToMl(parseNumber(text), settings.units);
    if (Number.isFinite(ml) && ml >= MIN_BOTTLE_ML && ml <= MAX_BOTTLE_ML) {
      commitDebounced({ bottleMl: ml });
    }
  };

  const onToggleHealth = async (on: boolean): Promise<void> => {
    if (!on) {
      setHealthDenied(false);
      commit({ healthEnabled: false });
      return;
    }
    const granted = await requestHealthAccess();
    setHealthDenied(!granted);
    if (granted) {
      count({ health: 1 });
    }
    commit({ healthEnabled: granted });
  };

  const onToggleReminders = async (value: boolean): Promise<void> => {
    if (!value) {
      setPermissionDenied(false);
      commit({ remindersEnabled: false });
      return;
    }
    let granted = false;
    try {
      granted = await requestNotificationPermission();
    } catch {
      // Treat a native failure exactly like a denial: the inline hint below
      // points the user at iOS Settings, which is the only real recovery.
    }
    setPermissionDenied(!granted);
    commit({ remindersEnabled: granted });
  };

  return (
    <ScrollView
      style={styles.root}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="on-drag"
      automaticallyAdjustKeyboardInsets
    >
      <Text maxFontSizeMultiplier={1.5} style={[styles.title, { color: theme.text }]}>
        {t.settings.title}
      </Text>

      <Section theme={theme} title={t.settings.sectionGoal}>
        <Text
          maxFontSizeMultiplier={1.5}
          style={[styles.label, { color: theme.textSecondary }]}
        >
          {settings.units === 'oz' ? t.fields.weightLabelLb : t.fields.weightLabel}
        </Text>
        <TextInput
          value={weightDraft}
          onChangeText={onWeightChange}
          keyboardType="number-pad"
          maxLength={3}
          maxFontSizeMultiplier={1.5}
          placeholder={settings.units === 'oz' ? '154' : '70'}
          placeholderTextColor={theme.textSecondary}
          accessibilityLabel={
            settings.units === 'oz' ? t.fields.weightA11yLb : t.fields.weightA11y
          }
          style={[
            styles.input,
            {
              color: theme.text,
              borderColor: theme.border,
              backgroundColor: theme.background,
            },
          ]}
        />

        <Text
          maxFontSizeMultiplier={1.5}
          style={[styles.label, styles.labelSpaced, { color: theme.textSecondary }]}
        >
          {t.fields.activityLabel}
        </Text>
        <View style={styles.chipRow}>
          {ACTIVITIES.map((a) => (
            <Chip
              key={a.id}
              theme={theme}
              label={a.label}
              selected={settings.activity === a.id}
              onPress={() => commit({ activity: a.id })}
            />
          ))}
        </View>

        <View style={styles.suggestionRow}>
          <View style={styles.suggestionText}>
            <Text
              maxFontSizeMultiplier={1.5}
              style={[styles.label, { color: theme.textSecondary }]}
            >
              {t.settings.suggested}
            </Text>
            <Text
              maxFontSizeMultiplier={1.5}
              style={[styles.suggestion, { color: theme.accent }]}
            >
              {formatAmount(suggestedMl, settings.units)}
            </Text>
          </View>
          <Pressable
            onPress={useSuggested}
            accessibilityRole="button"
            accessibilityLabel={t.settings.useSuggestedA11y}
            style={({ pressed }) => [
              styles.softButton,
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
              style={[styles.softButtonLabel, { color: theme.accent }]}
            >
              {t.settings.useSuggested}
            </Text>
          </Pressable>
        </View>

        <Text
          maxFontSizeMultiplier={1.5}
          style={[styles.label, styles.labelSpaced, { color: theme.textSecondary }]}
        >
          {oz ? t.onboarding.goalLabel('oz') : t.settings.goalLabel}
        </Text>
        <TextInput
          value={goalDraft}
          onChangeText={onGoalChange}
          keyboardType="decimal-pad"
          maxLength={5}
          maxFontSizeMultiplier={1.5}
          placeholder={oz ? '85' : '2500 / 2.5'}
          placeholderTextColor={theme.textSecondary}
          accessibilityLabel={
            oz ? t.onboarding.goalA11y(t.fields.unitNameOz) : t.settings.goalA11y
          }
          style={[
            styles.input,
            {
              color: theme.text,
              borderColor: theme.border,
              backgroundColor: theme.background,
            },
          ]}
        />
        {goalOutOfRange && (
          <Text
            maxFontSizeMultiplier={1.5}
            style={[styles.note, { color: theme.danger }]}
          >
            {oz
              ? t.onboarding.goalRange(
                  mlToAmount(MIN_GOAL_ML, 'oz').toLocaleString(),
                  mlToAmount(MAX_GOAL_ML, 'oz').toLocaleString(),
                  'oz'
                )
              : t.settings.goalRange(
                  MIN_GOAL_ML.toLocaleString(),
                  MAX_GOAL_ML.toLocaleString()
                )}
          </Text>
        )}
      </Section>

      <Section theme={theme} title={t.settings.sectionUnits}>
        <View style={styles.chipRowTight}>
          <Chip
            theme={theme}
            label="ml"
            selected={settings.units === 'ml'}
            accessibilityLabel={t.fields.showMl}
            onPress={() => changeUnits('ml')}
          />
          <Chip
            theme={theme}
            label="oz"
            selected={settings.units === 'oz'}
            accessibilityLabel={t.fields.showOz}
            onPress={() => changeUnits('oz')}
          />
        </View>
        <Text
          maxFontSizeMultiplier={1.5}
          style={[styles.note, { color: theme.textSecondary }]}
        >
          {t.settings.unitsNote}
        </Text>
      </Section>

      <Section theme={theme} title={t.settings.sectionSchedule}>
        <Text
          maxFontSizeMultiplier={1.5}
          style={[styles.label, { color: theme.textSecondary }]}
        >
          {t.fields.wakeLabel}
        </Text>
        <View style={styles.chipRow}>
          {WAKE_HOURS.map((h) => (
            <Chip
              key={h}
              theme={theme}
              label={hourLabel(h)}
              selected={settings.wakeMinutes === h * 60}
              accessibilityLabel={t.fields.wakeA11y(hourLabel(h))}
              onPress={() => commit({ wakeMinutes: h * 60 })}
            />
          ))}
        </View>

        <Text
          maxFontSizeMultiplier={1.5}
          style={[styles.label, styles.labelSpaced, { color: theme.textSecondary }]}
        >
          {t.fields.sleepLabel}
        </Text>
        <View style={styles.chipRow}>
          {SLEEP_HOURS.map((h) => (
            <Chip
              key={h}
              theme={theme}
              label={hourLabel(h)}
              selected={settings.sleepMinutes === h * 60}
              accessibilityLabel={t.fields.sleepA11y(hourLabel(h))}
              onPress={() => commit({ sleepMinutes: h * 60 })}
            />
          ))}
        </View>
      </Section>

      <Section theme={theme} title={t.settings.sectionCups}>
        <Text
          maxFontSizeMultiplier={1.5}
          style={[styles.label, { color: theme.textSecondary }]}
        >
          {oz ? t.settings.presetSizesOz : t.settings.presetSizes}
        </Text>
        <View style={styles.cupRow}>
          {cupDrafts.map((draft, index) => (
            <TextInput
              key={index}
              value={draft}
              onChangeText={(text) => onCupChange(index, text)}
              keyboardType="number-pad"
              maxLength={4}
              maxFontSizeMultiplier={1.5}
              placeholder={oz ? '8' : '250'}
              placeholderTextColor={theme.textSecondary}
              accessibilityLabel={
                oz ? t.settings.cupA11yOz(index + 1) : t.settings.cupA11y(index + 1)
              }
              style={[
                styles.input,
                styles.cupInput,
                {
                  color: theme.text,
                  borderColor: theme.border,
                  backgroundColor: theme.background,
                },
              ]}
            />
          ))}
        </View>

        <Text
          maxFontSizeMultiplier={1.5}
          style={[styles.label, styles.labelSpaced, { color: theme.textSecondary }]}
        >
          {t.settings.defaultCup}
        </Text>
        <View style={styles.chipRow}>
          {settings.cupSizesMl.map((size, index) => (
            <Chip
              key={`${size}-${index}`}
              theme={theme}
              label={formatAmount(size, settings.units)}
              selected={settings.defaultCupMl === size}
              accessibilityLabel={t.settings.defaultCupA11y(
                formatAmount(size, settings.units)
              )}
              onPress={() => commit({ defaultCupMl: size })}
            />
          ))}
        </View>
        <Text
          maxFontSizeMultiplier={1.5}
          style={[styles.note, { color: theme.textSecondary }]}
        >
          {t.settings.cupNote}
        </Text>

        <Text maxFontSizeMultiplier={1.5} style={[styles.label, styles.labelSpaced, { color: theme.textSecondary }]}>
          {t.settings.bottleLabel(oz ? 'oz' : 'ml')}
        </Text>
        <TextInput
          value={bottleDraft}
          onChangeText={onBottleChange}
          keyboardType="number-pad"
          maxLength={4}
          maxFontSizeMultiplier={1.5}
          placeholder={oz ? '25' : '750'}
          placeholderTextColor={theme.textSecondary}
          accessibilityLabel={t.settings.bottleA11y(oz ? t.fields.unitNameOz : t.fields.unitNameMl)}
          style={[styles.input, { color: theme.text, borderColor: theme.border, backgroundColor: theme.background }]}
        />
        <Text maxFontSizeMultiplier={1.5} style={[styles.note, { color: theme.textSecondary }]}>
          {t.settings.bottleNote}
        </Text>
      </Section>

      <Section theme={theme} title={t.settings.sectionReminders}>
        <View style={styles.switchRow}>
          <Text
            maxFontSizeMultiplier={1.5}
            style={[styles.switchLabel, { color: theme.text }]}
          >
            {t.settings.reminders}
          </Text>
          <Switch
            value={settings.remindersEnabled}
            onValueChange={onToggleReminders}
            accessibilityLabel={t.settings.reminders}
            trackColor={{ false: theme.border, true: theme.accent }}
          />
        </View>
        {permissionDenied && (
          <Text
            maxFontSizeMultiplier={1.5}
            style={[styles.note, { color: theme.danger }]}
          >
            {t.settings.enableInIosSettings}
          </Text>
        )}
        {settings.remindersEnabled && (
          <>
            <View style={[styles.switchRow, { marginTop: 14 }]}>
              <Text maxFontSizeMultiplier={1.5} style={[styles.switchLabel, { color: theme.text }]}>
                {t.settings.quietMode}
              </Text>
              <Switch
                value={settings.quietMode === true}
                onValueChange={(quietMode) => commit({ quietMode })}
                accessibilityLabel={t.settings.quietMode}
                trackColor={{ false: theme.border, true: theme.accent }}
              />
            </View>
            <Text maxFontSizeMultiplier={1.5} style={[styles.note, { color: theme.textSecondary }]}>
              {t.settings.quietNote(hourLabel(QUIET_CHECK_MINUTES / 60))}
            </Text>
          </>
        )}
      </Section>

      {healthAvailable() && (
        <Section theme={theme} title={t.settings.health.toUpperCase()}>
          <View style={styles.switchRow}>
            <Text maxFontSizeMultiplier={1.5} style={[styles.switchLabel, { color: theme.text }]}>
              {t.settings.health}
            </Text>
            <Switch
              value={settings.healthEnabled === true}
              onValueChange={(on) => void onToggleHealth(on)}
              accessibilityLabel={t.settings.health}
              trackColor={{ false: theme.border, true: theme.accent }}
            />
          </View>
          <Text maxFontSizeMultiplier={1.5} style={[styles.note, { color: healthDenied ? theme.danger : theme.textSecondary }]}>
            {healthDenied ? t.settings.healthDenied : t.settings.healthNote}
          </Text>
        </Section>
      )}

      <Section theme={theme} title={t.settings.sectionAbout}>
        <Text
          maxFontSizeMultiplier={1.5}
          style={[styles.aboutLine, { color: theme.text }]}
        >
          {t.settings.version(APP_VERSION)}
        </Text>
        <Text
          maxFontSizeMultiplier={1.5}
          style={[styles.note, { color: theme.textSecondary }]}
        >
          {t.settings.privacyNote}
        </Text>
        <Pressable
          onPress={() => {
            // Nothing to recover if the store won't open — no error UI for it.
            void Linking.openURL(REVIEW_URL).catch(() => {});
          }}
          accessibilityRole="link"
          accessibilityLabel={t.settings.rateA11y}
          style={({ pressed }) => [
            styles.softButton,
            styles.rateButton,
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
            style={[styles.softButtonLabel, { color: theme.accent }]}
          >
            {t.settings.rate}
          </Text>
        </Pressable>
      </Section>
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
  label: { fontSize: 13, fontWeight: '600', letterSpacing: 0.3 },
  labelSpaced: { marginTop: 18 },
  input: {
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 20,
    fontWeight: '600',
    marginTop: 8,
    minHeight: 48,
  },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 10 },
  chipRowTight: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 14,
    borderWidth: 1,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipLabel: { fontSize: 15, fontWeight: '600' },
  suggestionRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: 12,
    marginTop: 18,
  },
  suggestionText: { flexShrink: 1 },
  suggestion: { fontSize: 24, fontWeight: '700', marginTop: 2 },
  softButton: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 14,
    minHeight: 44,
    flexShrink: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  softButtonLabel: { fontSize: 14, fontWeight: '700' },
  rateButton: { alignSelf: 'flex-start', marginTop: 14 },
  cupRow: { flexDirection: 'row', gap: 10 },
  cupInput: { flex: 1, fontSize: 18 },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  switchLabel: { fontSize: 16, fontWeight: '600', flexShrink: 1 },
  note: { fontSize: 12, fontWeight: '500', marginTop: 10, lineHeight: 17 },
  aboutLine: { fontSize: 15, fontWeight: '600' },
});
