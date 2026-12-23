/**
 * Which counter a device adds to once a day: can reminders reach this person,
 * and how long have they had Sip? Comparing `new` with `week1` shows whether
 * people who allow reminders come back more (scripts/reminder-report.mjs).
 */
export function reminderCountKey(args: {
  /** Whole days since install, or null if unknown. */
  ageDays: number | null;
  /** iOS lets Sip send notifications. */
  granted: boolean;
  /** The Reminders switch in Settings. */
  enabled: boolean;
}): string {
  const { ageDays, granted, enabled } = args;
  const state = !granted ? 'denied' : enabled ? 'on' : 'off';
  const group = ageDays === null || ageDays > 7 ? 'later' : ageDays > 0 ? 'week1' : 'new';
  return `remind.${group}.${state}`;
}
