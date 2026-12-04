import { test } from 'node:test';
import assert from 'node:assert/strict';
import { setupDom, click } from './dom.js';
import { renderAgent } from '../../recovery-lab/render-agent.js';

function fakeClock() {
  let now = 0; const timers = new Map(); let next = 1; const stopped = [];
  return {
    now: () => now,
    every(fn) { const id = next++; timers.set(id, fn); return id; },
    stop(id) { timers.delete(id); stopped.push(id); },
    advance(ms) { now += ms; for (const fn of [...timers.values()]) fn(); },
    running: () => timers.size,
    stopped,
  };
}

function mount(over = {}) {
  const { root } = setupDom();
  const clock = fakeClock();
  let state = { hardToday: 0, fast: false, recoveryMin: 2, ...over.state };
  const opts = { clock, reducedMotion: over.reducedMotion ?? false, onChange: (s) => { state = s; } };
  const view = renderAgent(root, state, 'ko', opts);
  const q = (sel) => root.querySelector(sel);
  return { root, clock, view, q, state: () => state, opts };
}

test('starts on a call; ending a normal call keeps the hard-call count', () => {
  const { q, state } = mount();
  assert.match(q('[data-phase]').textContent, /통화 중/);
  click(q('[data-action="end"]'));
  assert.match(q('[data-phase]').textContent, /통화 중/);
  assert.equal(state().hardToday, 0);
});

test('a hard call starts recovery and counts down to the next call', () => {
  const { q, clock, state } = mount();
  click(q('[data-action="hard"]'));
  assert.equal(state().hardToday, 1);
  assert.match(q('[data-hard-today]').textContent, /1건/);
  assert.match(q('[data-phase]').textContent, /회복 중/);
  assert.equal(q('[data-remaining]').textContent, '2:00');
  clock.advance(60_000);
  assert.equal(q('[data-remaining]').textContent, '1:00');
  clock.advance(60_000);
  assert.match(q('[data-phase]').textContent, /통화 중/);
  assert.equal(clock.running(), 0);
});

test('fast demo makes recovery 10 seconds', () => {
  const { q } = mount({ state: { fast: true } });
  click(q('[data-action="hard"]'));
  assert.equal(q('[data-remaining]').textContent, '0:10');
});

test('ready ends recovery early and stops the timer', () => {
  const { q, clock } = mount();
  click(q('[data-action="hard"]'));
  click(q('[data-action="ready"]'));
  assert.match(q('[data-phase]').textContent, /통화 중/);
  assert.equal(clock.running(), 0);
});

test('the team leader banner shows from the third hard call; reset clears it', () => {
  const { q, state } = mount();
  for (let i = 0; i < 2; i += 1) { click(q('[data-action="hard"]')); click(q('[data-action="ready"]')); }
  assert.equal(q('[data-alert]').hidden, true);
  click(q('[data-action="hard"]')); click(q('[data-action="ready"]'));
  assert.equal(q('[data-alert]').hidden, false);
  assert.match(q('[data-alert]').textContent, /3건/);
  click(q('[data-action="reset"]'));
  assert.equal(state().hardToday, 0);
  assert.equal(q('[data-alert]').hidden, true);
});

test('the fast switch is reported through onChange', () => {
  const { q, state, root } = mount();
  const sw = q('[data-fast]');
  sw.checked = true;
  sw.dispatchEvent(new root.ownerDocument.defaultView.Event('change', { bubbles: true }));
  assert.equal(state().fast, true);
});

test('a running timer keeps its length; destroy stops it', () => {
  const { q, clock, view } = mount({ state: { recoveryMin: 3 } });
  click(q('[data-action="hard"]'));
  assert.equal(q('[data-remaining]').textContent, '3:00');
  view.destroy();
  assert.equal(clock.running(), 0);
});

test('reduced motion: no ring animation, numbers only', () => {
  const { q } = mount({ reducedMotion: true });
  click(q('[data-action="hard"]'));
  assert.equal(q('[data-ring]'), null);
  assert.equal(q('[data-remaining]').textContent, '2:00');
  const m = mount();
  click(m.q('[data-action="hard"]'));
  assert.ok(m.q('[data-ring]'));
});
