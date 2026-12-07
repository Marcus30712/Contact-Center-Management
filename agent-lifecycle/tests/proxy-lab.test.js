import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { setupDom, click } from './dom.js';
import { mountProxyLab } from '../../ai-proxy-lab/lab.js';
import { BROWSE } from '../../home/data.js';

function mount(hash = '') {
  const { document, root, window } = setupDom();
  const lang = document.createElement('div'); document.body.prepend(lang);
  const store = new Map();
  const storage = { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, v) };
  const loc = { hash };
  const page = mountProxyLab(root, lang, storage, loc);
  const go = (h) => { loc.hash = h; page.draw(); };
  return { root, lang, go, q: (s) => root.querySelector(s), window, document };
}

test('agent screen by default, team leader screen on #manager', () => {
  const m = mount();
  assert.equal(m.q('h1').textContent, 'AI 대리인 응대 실험실');
  assert.ok(m.q('[data-practice]'));
  assert.equal(m.q('a[data-tab="agent"]').getAttribute('aria-current'), 'page');
  m.go('#manager');
  assert.ok(m.q('[data-verdict]'));
  assert.equal(m.q('a[data-tab="manager"]').getAttribute('aria-current'), 'page');
  assert.equal(m.document.title, '팀장 화면 · AI 대리인 응대 실험실');
});

test('choosing a channel redraws, keeps focus on it, and survives a tab change', () => {
  const m = mount();
  click(m.q('[data-channel="chat"]'));
  assert.equal(m.q('[data-channel="chat"]').getAttribute('aria-pressed'), 'true');
  assert.equal(m.document.activeElement, m.q('[data-channel="chat"]'));
  assert.match(m.q('[data-situation]').textContent, /구독 해지/);
  m.go('#manager'); m.go('#agent');
  assert.equal(m.q('[data-channel="chat"]').getAttribute('aria-pressed'), 'true');
});

test('changing the channel restarts the practice', () => {
  const m = mount();
  click(m.q('[data-answer="inform"]')); click(m.q('[data-action="next"]'));
  assert.equal(m.q('[data-progress]').textContent, '상황 2 / 3');
  click(m.q('[data-channel="email"]'));
  assert.equal(m.q('[data-progress]').textContent, '상황 1 / 3');
});

test('slider values survive tab and language changes', () => {
  const m = mount('#manager');
  const slider = m.q('[data-input="aiShare"]');
  slider.value = '0';
  slider.dispatchEvent(new m.window.Event('input', { bubbles: true }));
  assert.equal(m.q('[data-verdict]').getAttribute('data-verdict-kind'), 'none');
  m.go('#agent'); m.go('#manager');
  assert.equal(m.q('[data-input="aiShare"]').value, '0');
  click(m.lang.querySelector('[data-lang="en"]'));
  assert.equal(m.q('h1').textContent, 'AI Proxy Lab');
  assert.equal(m.q('[data-input="aiShare"]').value, '0');
  assert.equal(m.q('[data-verdict]').textContent, 'With these assumptions, nothing changes.');
});

test('the language change keeps the channel', () => {
  const m = mount();
  click(m.q('[data-channel="email"]'));
  click(m.lang.querySelector('[data-lang="en"]'));
  assert.equal(m.q('[data-channel="email"]').getAttribute('aria-pressed'), 'true');
  assert.equal(m.q('[data-channel="email"]').textContent, 'Email');
});

test('the home screen lists the lab after the Recovery Lab', () => {
  assert.deepEqual(BROWSE.map((c) => c.href), ['./ai-proxy-lab/', './ai-handoff-lab/', './hard-call-lab/', './staffing-calculator/', './recovery-lab/', './codex/', './glossary/', './references/']);
});

test('the page loads its script and styles', () => {
  const html = readFileSync(new URL('../../ai-proxy-lab/index.html', import.meta.url), 'utf8');
  assert.match(html, /src="\.\/proxy\.js"/);
  assert.match(html, /href="\.\/proxy\.css"/);
  assert.match(html, /<title>AI 대리인 응대 실험실<\/title>/);
});

// 2026-12-06: the market evidence sits folded under the intro, on both screens.
test('the market evidence is folded under the intro on both screens and links to the reports', () => {
  const m = mount();
  for (const hash of ['#agent', '#manager']) {
    m.go(hash);
    const box = m.q('details[data-evidence]');
    assert.ok(box, hash);
    assert.ok(!box.hasAttribute('open'), 'folded until asked for');
    assert.equal(box.querySelector('summary').textContent, '시장 근거');
    assert.equal(box.querySelectorAll('li').length, 4);
    assert.equal(box.querySelector('a[data-evidence-link]').getAttribute('href'), '../references/#reports');
    assert.ok(box.compareDocumentPosition(m.q('nav[data-tabs]')) & 4, 'above the tabs');
  }
  click(m.lang.querySelector('[data-lang="en"]'));
  const en = m.q('details[data-evidence]');
  assert.equal(en.querySelector('summary').textContent, 'Market evidence');
  assert.ok(!/[가-힣]/.test(en.textContent), en.textContent);
});

test('an opened evidence box stays open when the page redraws', () => {
  const m = mount();
  const box = m.q('details[data-evidence]');
  box.open = true;
  box.dispatchEvent(new m.window.Event('toggle'));
  click(m.q('[data-channel="chat"]'));
  assert.ok(m.q('details[data-evidence]').open, 'still open after choosing a channel');
  m.go('#manager');
  assert.ok(m.q('details[data-evidence]').open, 'still open on the team leader screen');
});
