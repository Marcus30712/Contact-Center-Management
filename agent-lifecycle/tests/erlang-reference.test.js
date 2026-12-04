// erlang.js against textbook Erlang C at 50-digit precision (mpmath), and the
// Recovery Lab example against a call-by-call simulation. Reference values come
// from tools/verify_erlang.py; see docs/research/2026-12-05-erlang-verification.md.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { waitingProbability, serviceLevel, averageWait } from '../../staffing-calculator/erlang.js';
import { recoveryInitial, scenarios } from '../../recovery-lab/model.js';

const ref = JSON.parse(readFileSync(new URL('./erlang-reference.json', import.meta.url), 'utf8'));

test('erlang.js matches 50-digit Erlang C on every reference case', () => {
  assert.ok(ref.cases.length >= 40);
  for (const c of ref.cases) {
    const at = `c=${c.positions} A=${c.intensity}`;
    assert.ok(Math.abs(waitingProbability(c.positions, c.intensity) - Number(c.pw)) < 1e-12, `pw ${at}`);
    assert.ok(Math.abs(serviceLevel(c.positions, c.intensity, c.aht, c.target) - Number(c.sl)) < 1e-12, `sl ${at}`);
    assert.ok(Math.abs(averageWait(c.positions, c.intensity, c.aht) / Number(c.asa) - 1) < 1e-10, `asa ${at}`);
  }
});

test('Recovery Lab example: same order as the agent-by-agent simulation, within 1.5 points', () => {
  // simulated with tools/verify_erlang.py --sim (40 runs × 4 weeks): 82.2%, 81.7%, 68.1%
  const s = scenarios(recoveryInitial());
  const sim = { recovery: 82.2, short: 81.7, long: 68.1 };
  for (const k of ['recovery', 'short', 'long']) assert.ok(Math.abs(Number(s[k].slPercent) - sim[k]) <= 1.5, k);
  assert.ok(Number(s.recovery.slPercent) > Number(s.short.slPercent) && Number(s.short.slPercent) > Number(s.long.slPercent));
});
