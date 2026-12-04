import { test } from 'node:test';
import assert from 'node:assert/strict';
import { setupDom, click } from './dom.js';
import { recoveryInitial, scenarios } from '../../recovery-lab/model.js';
import { renderAgent } from '../../recovery-lab/render-agent.js';
import { renderDashboard } from '../../recovery-lab/render-dashboard.js';

const v = (over = {}) => ({ ...recoveryInitial(), ...over });

test('I1: no hard calls → no difference anywhere, tie verdict, no extra retraining', () => {
  const s = scenarios(v({ hardShare: 0 }));
  assert.deepEqual([s.recovery.slPercent, s.short.slPercent, s.long.slPercent], ['88.8', '88.8', '88.8']);
  assert.equal(s.verdict.kind, 'tie');
  assert.equal(s.retrain.total, 0);
});

test('I1: recovery 0 minutes → giving it is the same as not giving it', () => {
  const s = scenarios(v({ recoveryMin: 0 }));
  assert.equal(s.recovery.slPercent, s.long.slPercent);
  assert.equal(s.verdict.kind, 'tie');
});

test('I2: recovery overloaded but not giving it works → verdict says not giving is ahead', () => {
  const s = scenarios(v({ hardShare: 40, recoveryMin: 10, absenceUp: 0 }));
  assert.equal(s.recovery.overloaded, true);
  assert.equal(s.long.overloaded, false);
  assert.equal(s.verdict.kind, 'noneOverload');
});

function fakeClock() {
  let now = 0; const timers = new Map(); let next = 1;
  return { now: () => now, every(fn) { const id = next++; timers.set(id, fn); return id; }, stop(id) { timers.delete(id); },
    advance(ms) { now += ms; for (const fn of [...timers.values()]) fn(); } };
}

test('I3: focus moves to the next sensible button after each action', () => {
  const { root, document } = setupDom();
  const clock = fakeClock();
  renderAgent(root, { hardToday: 0, fast: false, recoveryMin: 2 }, 'ko', { clock });
  click(root.querySelector('[data-action="hard"]'));
  assert.equal(document.activeElement.getAttribute('data-action'), 'ready');
  click(root.querySelector('[data-action="ready"]'));
  assert.equal(document.activeElement.getAttribute('data-action'), 'hard');
  click(root.querySelector('[data-action="hard"]'));
  clock.advance(120_000);
  assert.equal(document.activeElement.getAttribute('data-action'), 'hard');
});

test('I4: one live region outside the redrawn area announces start, end and alert; remaining time has a visible label', () => {
  const { root, document } = setupDom();
  const clock = fakeClock();
  const view = renderAgent(root, { hardToday: 2, fast: false, recoveryMin: 2 }, 'ko', { clock });
  const live = document.querySelector('[data-agent-live]');
  assert.ok(live && !root.contains(live));
  assert.equal(live.getAttribute('role'), 'status');
  click(root.querySelector('[data-action="hard"]'));
  assert.match(live.textContent, /회복 중.*2:00/);
  assert.match(live.textContent, /팀장에게 알림/);
  assert.equal(document.querySelector('[data-agent-live]'), live);
  clock.advance(120_000);
  assert.match(live.textContent, /통화 중/);
  assert.equal(root.querySelector('[data-remaining]'), null);
  click(root.querySelector('[data-action="hard"]'));
  assert.equal(root.querySelector('[data-remaining]').getAttribute('aria-label'), null);
  assert.match(root.querySelector('.rl-timer').textContent, /남은 시간/);
  view.destroy();
  assert.equal(document.querySelector('[data-agent-live]'), null);
});

test('I5: the dashboard verdict is not a live region; a delayed status line is', () => {
  const { root } = setupDom();
  renderDashboard(root, recoveryInitial(), 'ko', { onInput() {} });
  assert.equal(root.querySelector('[data-verdict]').getAttribute('role'), null);
  const status = root.querySelector('[data-status]');
  assert.equal(status.getAttribute('role'), 'status');
  assert.equal(status.textContent, ''); // nothing announced on first draw
});

test('I6: a tie reads as no difference', () => {
  const { root } = setupDom();
  const view = renderDashboard(root, recoveryInitial(), 'ko', { onInput() {} });
  view.update(v({ hardShare: 0 }));
  assert.match(root.querySelector('[data-verdict]').textContent, /차이가 없습니다/);
});
