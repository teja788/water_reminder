#!/usr/bin/env node
/**
 * Do reminders reach people, and do people they reach come back more?
 *
 *   node scripts/reminder-report.mjs [days=30]
 *   node scripts/reminder-report.mjs --test     check the decision rule
 *
 * Reads the daily totals (src/analytics.ts countReminders) with the same token
 * file as the ship-ios-app skill's app-counts/report.mjs.
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';

/** Enough for the shares to mean something: about ±18 points at 30 new devices. */
const MIN_NEW = 30;
const MIN_WEEK1 = 20;
/** Published iOS opt-in medians sit around 49-56% (Airship, Batch, 2025). */
const LOW_SHARE = 0.5;

export function decide(n) {
  const group = (g) => {
    const [on, off, denied] = ['on', 'off', 'denied'].map((s) => n[`remind.${g}.${s}`] ?? 0);
    const all = on + off + denied;
    return { on, off, denied, all, share: all ? on / all : 0 };
  };
  const fresh = group('new');
  const week1 = group('week1');
  let next;
  if (fresh.all < MIN_NEW || week1.all < MIN_WEEK1)
    next = `Wait: ${fresh.all} of ${MIN_NEW} new devices and ${week1.all} of ${MIN_WEEK1} first-week visits so far.`;
  else if (fresh.share < LOW_SHARE) next = 'Fix the ask: under half allow reminders. Ask after the first drink, not during setup.';
  else if (week1.share - fresh.share > 0.1) next = 'Reminders keep people: get more of the rest to turn them on.';
  else next = 'Reminders reach people but do not bring them back: change what the first week offers.';
  return { fresh, week1, later: group('later'), next };
}

if (process.argv.includes('--test')) {
  assert.match(decide({ 'remind.new.on': 5 }).next, /^Wait/);
  assert.match(decide({ 'remind.new.on': 15, 'remind.new.denied': 20, 'remind.week1.on': 20 }).next, /^Fix the ask/);
  assert.match(decide({ 'remind.new.on': 25, 'remind.new.denied': 10, 'remind.week1.on': 19, 'remind.week1.denied': 1 }).next, /^Reminders keep/);
  assert.match(decide({ 'remind.new.on': 25, 'remind.new.denied': 10, 'remind.week1.on': 14, 'remind.week1.denied': 6 }).next, /^Reminders reach/);
  console.log('ok');
} else {
  const days = Number(process.argv[2] ?? 30);
  const conf = JSON.parse(fs.readFileSync(`${os.homedir()}/.app-counts.json`, 'utf8'));
  const res = await fetch(`${conf.url}/stats?app=sip&days=${days}`, { headers: { authorization: `Bearer ${conf.token}` } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const n = {};
  for (const row of await res.json()) for (const [k, v] of Object.entries(row.n ?? {})) n[k] = (n[k] ?? 0) + v;
  const r = decide(n);
  for (const [name, g] of [['install day', r.fresh], ['days 1-7', r.week1], ['later', r.later]]) {
    console.log(`${name.padEnd(12)} on ${g.on}, switched off ${g.off}, denied ${g.denied}  (${Math.round(g.share * 100)}% on)`);
  }
  console.log(`reminder taps that opened Sip: ${n['reminder.open'] ?? 0}`);
  console.log(`\n${r.next}`);
}
