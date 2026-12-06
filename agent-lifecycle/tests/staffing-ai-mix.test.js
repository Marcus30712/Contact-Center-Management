import { test } from 'node:test';
import assert from 'node:assert/strict';
import { AI_MIX_INPUTS, aiMixInitial, aiMix } from '../../staffing-calculator/ai-mix.js';
import { initialChannels } from '../../staffing-calculator/channels.js';

const r2 = (n) => Number(n.toFixed(2));
const at = (aiShare, easyLength, state = initialChannels()) => aiMix(state, { aiShare, easyLength });

test('two sliders with the agreed ranges and starting values', () => {
  assert.deepEqual(AI_MIX_INPUTS.map((i) => [i.id, i.min, i.max, i.step, i.initial, i.unit]), [
    ['aiShare', 0, 60, 5, 30, 'percent'],
    ['easyLength', 0, 100, 10, 60, 'percent'],
  ]);
  assert.deepEqual(aiMixInitial(), { aiShare: 30, easyLength: 60 });
});

test('starting values: AI solves 30%, staff falls only 12.5%, from 72 to 63', () => {
  const r = at(30, 60);
  const row = (k) => [r.rows[k].volumeBefore, r.rows[k].volumeAfter, r.rows[k].ahtBefore, r2(r.rows[k].ahtAfter), r.rows[k].neededBefore, r.rows[k].neededAfter];
  assert.deepEqual(row('phone'), [1600, 1120, 5, 5.86, 39, 33]);
  assert.deepEqual(row('chat'), [800, 560, 12, 14.06, 24, 22]);
  assert.deepEqual(row('email'), [300, 210, 8, 9.37, 9, 8]);
  assert.deepEqual(r.total, { before: 72, after: 63, cut: 9, pct: 12.5 });
  assert.equal(r.kind, 'cut');
});

test('if AI took average contacts the cut would be 25%; more AI, a bigger cut', () => {
  const even = at(30, 100);
  assert.deepEqual([even.rows.phone.neededAfter, even.rows.chat.neededAfter, even.rows.email.neededAfter], [28, 18, 8]);
  assert.deepEqual(even.total, { before: 72, after: 54, cut: 18, pct: 25 });
  assert.equal(even.kind, 'even');
  const half = at(50, 60);
  assert.deepEqual([half.rows.phone.volumeAfter, r2(half.rows.phone.ahtAfter), half.rows.phone.neededAfter], [800, 7, 28]);
  assert.deepEqual(half.total, { before: 72, after: 56, cut: 16, pct: 22.2 });
});

test('the ends of the sliders', () => {
  const none = at(0, 60);
  assert.equal(none.kind, 'none');
  assert.deepEqual(none.total, { before: 72, after: 72, cut: 0, pct: 0 });
  assert.equal(none.rows.phone.ahtAfter, 5);
  const same = at(30, 0);
  assert.equal(same.kind, 'same');
  assert.equal(r2(same.rows.phone.ahtAfter), 7.14);
  assert.deepEqual(same.total, { before: 72, after: 72, cut: 0, pct: 0 });
  const top = at(60, 100);
  for (const k of ['phone', 'chat', 'email']) assert.ok(Number.isFinite(top.rows[k].ahtAfter) && top.rows[k].neededAfter >= 0, k);
  assert.equal(top.kind, 'even');
});

test('switched-off channels are left out of the rows and the totals', () => {
  const s = initialChannels();
  const state = { ...s, on: { ...s.on, chat: false } };
  const r = aiMix(state, aiMixInitial());
  assert.deepEqual(Object.keys(r.rows), ['phone', 'email']);
  assert.deepEqual(r.total, { before: 48, after: 41, cut: 7, pct: 14.6 });
});

test('Shrinkage and volume come from the shared state', () => {
  const s = initialChannels();
  const busier = { ...s, phone: { ...s.phone, dailyVolume: 3200 } };
  assert.ok(aiMix(busier, aiMixInitial()).rows.phone.neededBefore > 39);
  const lean = { ...s, common: { ...s.common, planned: 0, unplanned: 0 } };
  assert.ok(aiMix(lean, aiMixInitial()).total.before < 72);
});

// From the final review: fewer but longer contacts can need more agents.
test('when staff goes up the verdict says so: kind "more"', () => {
  const r = at(60, 0);
  assert.equal(r.total.after > r.total.before, true);
  assert.equal(r.kind, 'more');
});
