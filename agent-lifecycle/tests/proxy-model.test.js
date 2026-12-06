import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PROXY_INPUTS, proxyInitial, proxyImpact } from '../../ai-proxy-lab/model.js';
import { initialChannels, computeChannel, CHANNELS } from '../../staffing-calculator/channels.js';

test('three sliders with the agreed starting values', () => {
  assert.deepEqual(PROXY_INPUTS.map((i) => i.id), ['aiShare', 'accountShare', 'verifyMin']);
  assert.deepEqual(proxyInitial(), { aiShare: 10, accountShare: 40, verifyMin: 1.5 });
});

test('starting values: 108 requests a day are verified and no extra staff are needed', () => {
  const r = proxyImpact(proxyInitial());
  assert.deepEqual(CHANNELS.map((k) => r.rows[k].verified), [64, 32, 12]);
  assert.equal(r.total.verified, 108);
  assert.equal(r.total.extra, 0);
  assert.equal(r.kind, 'free');
});

test('staff before the procedure is what the Staffing Lab works out', () => {
  const r = proxyImpact(proxyInitial());
  const s = initialChannels();
  for (const k of CHANNELS) assert.equal(r.rows[k].neededBefore, computeChannel(k, s[k], s.common).needed);
  assert.deepEqual(CHANNELS.map((k) => r.rows[k].neededBefore), [39, 24, 9]);
});

test('no AI contacts or no account requests: nothing changes', () => {
  for (const v of [{ aiShare: 0 }, { accountShare: 0 }]) {
    const r = proxyImpact({ ...proxyInitial(), ...v });
    assert.equal(r.kind, 'none');
    assert.equal(r.total.verified, 0);
    for (const k of CHANNELS) { assert.equal(r.rows[k].extra, 0); assert.equal(r.rows[k].ahtAfter, r.rows[k].ahtBefore); }
  }
});

test('a check that takes no time still counts the requests, at no cost', () => {
  const r = proxyImpact({ ...proxyInitial(), verifyMin: 0 });
  assert.equal(r.total.verified, 108);
  assert.equal(r.total.extra, 0);
  assert.equal(r.kind, 'free');
});

test('the heaviest setting costs staff', () => {
  const r = proxyImpact({ aiShare: 50, accountShare: 100, verifyMin: 5 });
  assert.equal(r.kind, 'cost');
  assert.equal(r.rows.phone.ahtAfter, 7.5);
  assert.ok(r.total.extra > 0);
  assert.equal(r.total.extra, CHANNELS.reduce((n, k) => n + r.rows[k].extra, 0));
  for (const k of CHANNELS) assert.equal(r.rows[k].extra, r.rows[k].neededAfter - r.rows[k].neededBefore);
});
