import { test } from 'node:test';
import assert from 'node:assert/strict';
import { reminderCountKey } from '../reminderCount';

const key = (ageDays: number | null, granted = true, enabled = true) =>
  reminderCountKey({ ageDays, granted, enabled });

test('reminder count: install age picks the group', () => {
  assert.equal(key(0), 'remind.new.on');
  assert.equal(key(1), 'remind.week1.on');
  assert.equal(key(7), 'remind.week1.on');
  assert.equal(key(8), 'remind.later.on');
  assert.equal(key(null), 'remind.later.on');
  // A clock set back past the install day is still a new device.
  assert.equal(key(-1), 'remind.new.on');
});

test('reminder count: denied by iOS is told apart from switched off in Sip', () => {
  assert.equal(key(0, true, false), 'remind.new.off');
  assert.equal(key(0, false, false), 'remind.new.denied');
  assert.equal(key(0, false, true), 'remind.new.denied');
});
