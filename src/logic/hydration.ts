import { ActivityLevel, DrinkEntry, Units } from '../types';

const ACTIVITY_BONUS_ML: Record<ActivityLevel, number> = {
  sedentary: 0,
  moderate: 350,
  active: 700,
};

/** Share of daily water that comes from drinks; the rest comes from food (US IOM, 2004: ~80/20). */
const DRINK_SHARE = 0.8;

/**
 * Suggested amount to DRINK a day: ~32 ml per kg + activity bonus is total water, food
 * included, so only the drinks' share of it, clamped to a sane range. (It used to ask for the
 * whole total: 2,600 ml for 70 kg, and users met it on ~1 day in 4.)
 */
export function calcGoalMl(weightKg: number, activity: ActivityLevel): number {
  const raw = (weightKg * 32 + ACTIVITY_BONUS_ML[activity]) * DRINK_SHARE;
  const clamped = Math.min(3500, Math.max(1500, raw));
  return Math.round(clamped / 50) * 50;
}

/** A typed goal in ml, or in litres when it has a decimal separator
 *  ("2.5" or "2," = litres). Bare digits stay ml, so a half-typed "8" on the
 *  way to "800" is never saved as 8 L. */
export function goalInputToMl(text: string): number {
  const value = Number(text.trim().replace(',', '.'));
  return Math.round(/[.,]/.test(text) ? value * 1000 : value);
}

const KG_PER_LB = 0.45359237;

/** Weight is typed in lb when amounts show in oz, else kg; stored in kg. */
export function weightFromKg(kg: number, units: Units): number {
  return Math.round(units === 'oz' ? kg / KG_PER_LB : kg);
}

export function weightToKg(value: number, units: Units): number {
  return units === 'oz' ? Math.round(value * KG_PER_LB * 10) / 10 : value;
}

const ML_PER_OZ = 29.5735;

export function mlToOz(ml: number): number {
  return ml / ML_PER_OZ;
}

/** A typed amount in the units on screen, as whole ml (storage is ml). */
export function amountToMl(value: number, units: Units): number {
  return Math.round(units === 'oz' ? value * ML_PER_OZ : value);
}

/** Stored ml as the whole number shown in a field of the given units. */
export function mlToAmount(ml: number, units: Units): number {
  return units === 'oz' ? Math.round(mlToOz(ml)) : ml;
}

export function formatAmount(ml: number, units: Units): string {
  if (units === 'oz') {
    return `${Math.round(mlToOz(ml))} oz`;
  }
  return `${ml.toLocaleString()} ml`;
}

/** Local-time day key, e.g. "2026-08-08". */
export function dayKey(timestamp: number): string {
  const d = new Date(timestamp);
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
}

export function totalForDay(entries: DrinkEntry[], dayTimestamp: number): number {
  const key = dayKey(dayTimestamp);
  return entries.reduce(
    (sum, e) => (dayKey(e.timestamp) === key ? sum + e.amountMl : sum),
    0
  );
}

export interface DayTotal {
  key: string;
  /** Local midnight of the day, epoch ms. */
  dayStart: number;
  totalMl: number;
}

/** Totals for the last `days` days, oldest first, including today. */
export function dailyTotals(entries: DrinkEntry[], days: number, now: Date): DayTotal[] {
  const totals = new Map<string, number>();
  for (const e of entries) {
    const k = dayKey(e.timestamp);
    totals.set(k, (totals.get(k) ?? 0) + e.amountMl);
  }
  const result: DayTotal[] = [];
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
    const k = dayKey(d.getTime());
    result.push({ key: k, dayStart: d.getTime(), totalMl: totals.get(k) ?? 0 });
  }
  return result;
}

/** Every day with at least one entry, newest first. Unlike dailyTotals this
 *  has no window — it is the full logged history — and skips empty days, so
 *  its length grows by at most one per day of real use. */
export function loggedDayTotals(entries: DrinkEntry[]): DayTotal[] {
  const totals = new Map<string, number>();
  for (const e of entries) {
    const k = dayKey(e.timestamp);
    totals.set(k, (totals.get(k) ?? 0) + e.amountMl);
  }
  const result: DayTotal[] = [];
  for (const [key, totalMl] of totals) {
    // dayKey is zero-padded "YYYY-MM-DD"; rebuild local midnight from it
    // rather than keeping per-entry timestamps around.
    const [y, m, d] = key.split('-').map(Number);
    result.push({ key, dayStart: new Date(y, m - 1, d).getTime(), totalMl });
  }
  return result.sort((a, b) => b.dayStart - a.dayStart);
}

/** A missed day is forgiven once per this many days, so one off day (travel,
 *  illness) does not wipe a habit the user has otherwise kept. */
export const GRACE_EVERY_DAYS = 7;

/**
 * Days meeting the goal, counting back from today. Today not yet meeting the
 * goal does not break the streak (the day is still in progress). One missed
 * day per GRACE_EVERY_DAYS is forgiven when the day before it was met; it does
 * not add to the count but is listed in `forgiven` (day keys), so History can
 * show it. Two misses in a row always end the streak.
 */
export function streakDetails(
  entries: DrinkEntry[],
  goalMl: number,
  now: Date
): { days: number; forgiven: string[] } {
  // 0/negative goals would make the loop below walk back forever
  // (0 >= 0 every day). Written negated so null/NaN from a corrupt persisted
  // settings blob also bail out to 0 instead of hanging the render.
  if (!(goalMl > 0)) {
    return { days: 0, forgiven: [] };
  }
  const totals = new Map<string, number>();
  for (const e of entries) {
    const k = dayKey(e.timestamp);
    totals.set(k, (totals.get(k) ?? 0) + e.amountMl);
  }
  const met = (d: Date): boolean => (totals.get(dayKey(d.getTime())) ?? 0) >= goalMl;
  const cursor = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (!met(cursor)) {
    cursor.setDate(cursor.getDate() - 1);
  }
  let days = 0;
  const forgiven: string[] = [];
  // Days walked since the last forgiven miss; starts "long ago" so the first
  // miss can be forgiven.
  let sinceGrace = GRACE_EVERY_DAYS;
  for (;;) {
    if (met(cursor)) {
      days++;
      sinceGrace++;
    } else {
      const before = new Date(cursor.getFullYear(), cursor.getMonth(), cursor.getDate() - 1);
      if (sinceGrace < GRACE_EVERY_DAYS - 1 || !met(before)) {
        break;
      }
      forgiven.push(dayKey(cursor.getTime()));
      sinceGrace = 0;
    }
    cursor.setDate(cursor.getDate() - 1);
  }
  // A miss forgiven with nothing met after it (today in progress) only counts
  // once there is a streak to keep.
  return { days, forgiven: days > 0 ? forgiven : [] };
}

export function currentStreak(entries: DrinkEntry[], goalMl: number, now: Date): number {
  return streakDetails(entries, goalMl, now).days;
}
