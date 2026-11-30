import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateMoonPhase, SYNODIC_MONTH_DAYS } from '../src/moon.js';

test('known new-moon date is almost unilluminated', () => {
  const result = calculateMoonPhase('2000-01-06');
  assert.equal(result.phaseLabel, 'ماه نو');
  assert.ok(result.illumination < 1);
});
test('date near the following full moon is reported as full', () => {
  const result = calculateMoonPhase('2000-01-21');
  assert.equal(result.phaseLabel, 'ماه کامل');
  assert.ok(result.illumination > 99);
});
test('phase repeats after one mean synodic month', () => {
  const start = Date.parse('2024-03-01T12:00:00Z');
  const first = calculateMoonPhase(new Date(start));
  const next = calculateMoonPhase(new Date(start + SYNODIC_MONTH_DAYS * 86_400_000));
  assert.ok(Math.abs(first.illumination - next.illumination) <= 1);
});
test('invalid date input returns null', () => {
  assert.equal(calculateMoonPhase('not-a-date'), null);
  assert.equal(calculateMoonPhase(''), null);
});
