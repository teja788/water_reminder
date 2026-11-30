/// <reference types="node" />
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calcGoalMl, goalInputToMl } from '../hydration';

test('goal input: litres only with a decimal separator', () => {
  assert.equal(goalInputToMl('2.5'), 2500);
  assert.equal(goalInputToMl('2,5'), 2500);
  assert.equal(goalInputToMl('3.'), 3000);
  assert.equal(goalInputToMl('2500'), 2500);
  assert.equal(goalInputToMl('8'), 8); // half of "800": rejected by the range check
});

test('suggested goal is the drinks share (~80%) of total water', () => {
  assert.equal(calcGoalMl(70, 'moderate'), 2050); // was 2,600 before the food share was taken out
  assert.equal(calcGoalMl(60, 'sedentary'), 1550);
  assert.equal(calcGoalMl(45, 'sedentary'), 1500); // floor
  assert.equal(calcGoalMl(150, 'active'), 3500); // ceiling
});
