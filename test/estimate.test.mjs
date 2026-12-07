import assert from 'node:assert/strict';
import test from 'node:test';
import { estimate1RM, FORMULAS, logEstimate } from '1rmscore';

test('returns the named formula, every estimate, and the full spread', () => {
  const result = estimate1RM(100, 5, 'kg', 'Epley');
  const values = result.estimates.map(([, value]) => value).sort((a, b) => a - b);
  assert.equal(result.value.toFixed(1), '116.7');
  assert.deepEqual(result.estimates.map(([name]) => name), FORMULAS.slice(1));
  assert.equal(values.length, 7);
  assert.equal(result.low, values[0]);
  assert.equal(result.high, values.at(-1));
  assert.equal(estimate1RM(100, 5, 'kg').value, values[3]);
  assert.equal(estimate1RM(100, 5, 'kg', 'unknown').value, values[3]);
});

test('preserves a completed single and supports both unit limits', () => {
  assert.deepEqual(
    estimate1RM(2000, 1).estimates.map(([, value]) => value),
    [2000, 2000, 2000, 2000, 2000, 2000, 2000],
  );
  assert.ok(estimate1RM(900, 30, 'kg'));
  assert.equal(logEstimate(100, 1), 100);
  assert.equal(logEstimate(100, 5).toFixed(1), '114.6');
});

test('returns null for invalid weights, rep counts, or units', () => {
  for (const [weight, reps, unit] of [
    [0, 5, 'kg'], [901, 5, 'kg'], [2001, 5, 'lb'], [Infinity, 5, 'lb'],
    [100, 0, 'kg'], [100, 31, 'kg'], [100, 5.5, 'kg'], [100, 5, 'stone'],
  ]) {
    assert.equal(estimate1RM(weight, reps, unit), null);
  }
  assert.equal(logEstimate(901, 5), null);
});
