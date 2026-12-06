import { test } from 'node:test';
import assert from 'node:assert/strict';
import { HANDOFF_INPUTS, HANDOFF_CHANNELS, handoffInitial, handoffImpact } from '../../ai-handoff-lab/model.js';
import { initialChannels, computeChannel } from '../../staffing-calculator/channels.js';

const round2 = (n) => Number(n.toFixed(2));

test('three sliders with the agreed ranges and starting values', () => {
  assert.deepEqual(HANDOFF_INPUTS.map((i) => [i.id, i.min, i.max, i.step, i.initial, i.unit]), [
    ['handoffShare', 0, 60, 1, 30, 'percent'],
    ['repeatShare', 0, 100, 5, 60, 'percent'],
    ['repeatMin', 0, 3, 0.5, 1, 'min'],
  ]);
  assert.deepEqual(handoffInitial(), { handoffShare: 30, repeatShare: 60, repeatMin: 1 });
});

test('phone and chat only: email is not a live handoff', () => {
  assert.deepEqual(HANDOFF_CHANNELS, ['phone', 'chat']);
  assert.deepEqual(Object.keys(handoffImpact(handoffInitial()).rows), ['phone', 'chat']);
});

test('starting values: 432 customers a day repeat themselves, 7.2 hours, no extra staff', () => {
  const r = handoffImpact(handoffInitial());
  assert.deepEqual([r.rows.phone.repeated, r.rows.phone.ahtBefore, round2(r.rows.phone.ahtAfter), r.rows.phone.neededBefore, r.rows.phone.neededAfter], [288, 5, 5.18, 39, 39]);
  assert.deepEqual([r.rows.chat.repeated, r.rows.chat.ahtBefore, round2(r.rows.chat.ahtAfter), r.rows.chat.neededBefore, r.rows.chat.neededAfter], [144, 12, 12.18, 24, 24]);
  assert.deepEqual(r.total, { repeated: 432, extra: 0, hours: 7.2 });
  assert.equal(r.kind, 'free');
});

test('staff before is what the Staffing Lab works out for its example center', () => {
  const r = handoffImpact(handoffInitial());
  const s = initialChannels();
  for (const k of HANDOFF_CHANNELS) assert.equal(r.rows[k].neededBefore, computeChannel(k, s[k], s.common).needed);
});

test('more handoffs, more repeats, longer repeats: two more agents on the phone', () => {
  const r = handoffImpact({ handoffShare: 40, repeatShare: 80, repeatMin: 1.5 });
  assert.deepEqual([r.rows.phone.repeated, r.rows.phone.neededBefore, r.rows.phone.neededAfter, r.rows.phone.extra], [512, 39, 41, 2]);
  assert.deepEqual([r.rows.chat.repeated, r.rows.chat.neededBefore, r.rows.chat.neededAfter, r.rows.chat.extra], [256, 24, 24, 0]);
  assert.deepEqual(r.total, { repeated: 768, extra: 2, hours: 19.2 });
  assert.equal(r.kind, 'cost');
  const top = handoffImpact({ handoffShare: 60, repeatShare: 100, repeatMin: 3 });
  assert.deepEqual([top.rows.phone.neededAfter, top.rows.chat.neededAfter], [50, 26]);
});

test('the ends of the sliders', () => {
  for (const v of [{ handoffShare: 0 }, { repeatShare: 0 }]) {
    const r = handoffImpact({ ...handoffInitial(), ...v });
    assert.equal(r.kind, 'none');
    assert.deepEqual(r.total, { repeated: 0, extra: 0, hours: 0 });
  }
  const zeroTime = handoffImpact({ ...handoffInitial(), repeatMin: 0 });
  assert.equal(zeroTime.kind, 'free');
  assert.deepEqual(zeroTime.total, { repeated: 432, extra: 0, hours: 0 });
  assert.equal(zeroTime.rows.phone.ahtAfter, 5);
});
