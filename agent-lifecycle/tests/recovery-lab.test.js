import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { setupDom, click } from './dom.js';
import { mountRecoveryLab } from '../../recovery-lab/lab.js';
import { BROWSE } from '../../home/data.js';

function fakeClock() {
  let now = 0; const timers = new Map(); let next = 1;
  return {
    now: () => now, every(fn) { const id = next++; timers.set(id, fn); return id; }, stop(id) { timers.delete(id); },
    advance(ms) { now += ms; for (const fn of [...timers.values()]) fn(); }, running: () => timers.size,
  };
}

function mount(hash = '') {
  const { document, root, window } = setupDom();
  const lang = document.createElement('div'); document.body.prepend(lang);
  const store = new Map();
  const storage = { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, v) };
  const loc = { hash };
  const clock = fakeClock();
  const page = mountRecoveryLab(root, lang, storage, loc, { clock, reducedMotion: false });
  const go = (h) => { loc.hash = h; page.draw(); };
  return { root, lang, page, go, clock, q: (s) => root.querySelector(s), window };
}

test('agent tab by default, dashboard on #dashboard, with tab links', () => {
  const m = mount();
  assert.ok(m.q('[data-action="hard"]'));
  assert.equal(m.q('a[data-tab="agent"]').getAttribute('aria-current'), 'page');
  m.go('#dashboard');
  assert.ok(m.q('[data-verdict]'));
  assert.equal(m.q('a[data-tab="dashboard"]').getAttribute('aria-current'), 'page');
  assert.equal(m.q('h1').textContent, '회복 시간 실험실');
});

test('the recovery-time slider sets the agent timer', () => {
  const m = mount('#dashboard');
  const slider = m.q('[data-input="recoveryMin"]');
  slider.value = '3';
  slider.dispatchEvent(new m.window.Event('input', { bubbles: true }));
  m.go('#agent');
  click(m.q('[data-action="hard"]'));
  assert.equal(m.q('[data-remaining]').textContent, '3:00');
});

test('hard-call count survives tab and language changes; leaving the tab stops the timer', () => {
  const m = mount();
  click(m.q('[data-action="hard"]')); click(m.q('[data-action="ready"]'));
  click(m.q('[data-action="hard"]'));
  assert.equal(m.clock.running(), 1);
  m.go('#dashboard');
  assert.equal(m.clock.running(), 0);
  m.go('#agent');
  assert.match(m.q('[data-hard-today]').textContent, /2건/);
  click(m.lang.querySelector('[data-lang="en"]'));
  assert.match(m.q('[data-hard-today]').textContent, /2/);
});

test('browse card right after the Staffing Lab; page head like the Staffing Lab', () => {
  const i = BROWSE.findIndex((c) => c.href === './staffing-calculator/');
  assert.equal(BROWSE[i + 1].href, './recovery-lab/');
  assert.equal(BROWSE[i + 1].title.ko, '회복 시간 실험실');
  const html = readFileSync(new URL('../../recovery-lab/index.html', import.meta.url), 'utf8');
  for (const s of ['../shared/theme-boot.js', '../manifest.webmanifest', '../shared/appbar.js', './recovery.js', '<title>회복 시간 실험실</title>', 'data-role-slot']) {
    assert.ok(html.includes(s), s);
  }
});
