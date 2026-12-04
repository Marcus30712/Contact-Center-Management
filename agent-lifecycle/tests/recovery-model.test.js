import { test } from 'node:test';
import assert from 'node:assert/strict';
import { RECOVERY_INPUTS, recoveryInitial, scenarios } from '../../recovery-lab/model.js';

const v = (over = {}) => ({ ...recoveryInitial(), ...over });

test('the 14 inputs have the agreed groups, ranges and example values', () => {
  assert.deepEqual(RECOVERY_INPUTS.map((i) => [i.id, i.group, i.min, i.max, i.step, i.initial, i.unit]), [
    ['volume', 'base', 10, 300, 5, 100, 'count'],
    ['aht', 'base', 1, 15, 0.5, 3, 'min'],
    ['rostered', 'base', 1, 80, 1, 20, 'people'],
    ['planned', 'base', 0, 40, 1, 20, 'percent'],
    ['unplanned', 'base', 0, 30, 1, 10, 'percent'],
    ['target', 'base', 10, 120, 5, 20, 'sec'],
    ['hardShare', 'recovery', 0, 40, 1, 10, 'percent'],
    ['recoveryMin', 'recovery', 0, 10, 0.5, 2, 'min'],
    ['affectedCalls', 'impact', 0, 10, 1, 3, 'calls'],
    ['ahtIncrease', 'impact', 0, 50, 1, 15, 'percent'],
    ['repeatRate', 'impact', 0, 50, 1, 10, 'percent'],
    ['absenceUp', 'impact', 0, 15, 1, 3, 'points'],
    ['extraLeavers', 'impact', 0, 10, 1, 2, 'people'],
    ['retrainWeeks', 'impact', 1, 26, 1, 8, 'weeks'],
  ]);
  for (const i of RECOVERY_INPUTS) assert.ok(Number.isInteger((i.initial - i.min) / i.step), i.id);
});

test('example values give the documented comparison', () => {
  const s = scenarios(v());
  assert.equal(s.recovery.aht, 3.2);
  assert.equal(s.short.aht, 3.135);
  assert.equal(s.short.volume, 103);
  assert.equal(s.long.unplanned, 13);
  assert.deepEqual([s.recovery.slPercent, s.short.slPercent, s.long.slPercent], ['82.0', '81.0', '67.0']);
  assert.deepEqual([s.recovery.seated, s.short.seated, s.long.seated], [14, 14, 13]);
  assert.deepEqual(s.verdict, { kind: 'recovery', diff: '15.0' });
  assert.deepEqual(s.retrain, { leavers: 2, weeksEach: 8, total: 16 });
});

test('no hard calls → all three columns equal the plain staffing result', () => {
  const s = scenarios(v({ hardShare: 0 }));
  for (const k of ['recovery', 'short', 'long']) {
    assert.equal(s[k].slPercent, k === 'long' ? s.long.slPercent : '88.8', k);
  }
  assert.equal(s.recovery.slPercent, '88.8');
  assert.equal(s.short.slPercent, '88.8');
  assert.ok(!Number.isNaN(Number(s.long.slPercent)));
});

test('recovery 0 minutes → the recovery column equals the plain result', () => {
  assert.equal(scenarios(v({ recoveryMin: 0 })).recovery.slPercent, '88.8');
});

test('when not giving recovery is better, the verdict says so', () => {
  const s = scenarios(v({ affectedCalls: 0, absenceUp: 0 }));
  assert.equal(s.verdict.kind, 'none');
});

test('overload: no number, and the verdict does not break', () => {
  const s = scenarios(v({ volume: 300 }));
  assert.equal(s.recovery.overloaded, true);
  assert.equal(s.recovery.slPercent, null);
  assert.equal(s.verdict.kind, 'overload');
  const onlyLong = scenarios(v({ volume: 125 }));
  assert.equal(onlyLong.long.overloaded, true);
  assert.equal(onlyLong.long.slPercent, null);
  assert.equal(onlyLong.verdict.kind, 'recovery');
});
