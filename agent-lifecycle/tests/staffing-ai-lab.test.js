import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { setupDom, click } from './dom.js';
import { mountLab } from '../../staffing-calculator/lab.js';
import { fakeStorage } from './helpers.js';

function lab(hash = '') {
  const { root, document, window } = setupDom();
  const langRoot = document.createElement('div');
  document.body.append(langRoot);
  const loc = { hash };
  const page = mountLab(root, langRoot, fakeStorage({ 'agent-lifecycle-course:lang': 'ko' }), loc);
  const $ = (sel) => root.querySelector(sel);
  const fire = (el, value) => { el.value = String(value); el.dispatchEvent(new window.Event('input', { bubbles: true })); };
  const go = (h) => { loc.hash = h; page.draw(); };
  return { root, document, window, langRoot, $, fire, go };
}
const rows = (m) => [...m.root.querySelectorAll('table[data-ai-mix] tbody tr')].map((r) => r.getAttribute('data-row'));

test('three tabs, and #ai opens the AI tab under the lab header', () => {
  const m = lab('#ai');
  assert.deepEqual([...m.root.querySelectorAll('a[data-tab]')].map((a) => [a.getAttribute('data-tab'), a.getAttribute('href')]),
    [['practice', '#practice'], ['channels', '#channels'], ['ai', '#ai']]);
  assert.equal(m.$('a[data-tab="ai"]').textContent, 'AI와 함께');
  assert.equal(m.$('a[data-tab="ai"]').getAttribute('aria-current'), 'page');
  assert.equal(m.document.title, 'AI와 함께 · 인력 산정 실험실');
  assert.equal(m.$('h1').textContent, '인력 산정 실험실');
  assert.equal(m.$('a[data-back]').getAttribute('href'), '../');
  assert.ok(m.$('header').compareDocumentPosition(m.$('nav[data-tabs]')) & 4);
  assert.ok(m.$('nav[data-tabs]').compareDocumentPosition(m.$('[data-ai-intro]')) & 4);
  assert.equal(m.$('[data-verdict]').getAttribute('data-verdict-kind'), 'cut');
  m.go('#channels');
  assert.ok(!m.$('[data-ai-intro]'));
  assert.equal(m.$('a[data-tab="channels"]').getAttribute('aria-current'), 'page');
});

test('follows the channel comparison: a new volume and a switched-off channel', () => {
  const m = lab('#channels');
  m.fire(m.$('#ch-phone-dailyVolume'), 3200);
  const chat = m.$('[data-ch-toggle="chat"]');
  chat.checked = false;
  chat.dispatchEvent(new m.window.Event('change', { bubbles: true }));
  m.go('#ai');
  assert.deepEqual(rows(m), ['phone', 'email', 'total']);
  assert.match(m.$('tr[data-row="phone"] [data-cell="volume"]').textContent, /^3,200건 → 2,240건$/);
});

test('Shrinkage set on the practice tab reaches the AI tab', () => {
  const m = lab('#ai');
  const before = m.$('tr[data-row="total"] [data-cell="needed"]').textContent;
  m.go('#practice');
  m.fire(m.root.querySelector('input[data-input="unplanned"]'), 0);
  m.fire(m.root.querySelector('input[data-input="planned"]'), 0);
  m.go('#ai');
  assert.notEqual(m.$('tr[data-row="total"] [data-cell="needed"]').textContent, before);
});

test('state survives: AI sliders and an opened evidence box across tab and language changes', () => {
  const m = lab('#ai');
  m.fire(m.$('input[data-ai-input="aiShare"]'), 50);
  const box = m.$('details[data-evidence]');
  box.open = true;
  box.dispatchEvent(new m.window.Event('toggle'));
  m.go('#channels');
  m.go('#ai');
  assert.equal(m.$('[data-ai-value="aiShare"]').textContent, '50%');
  assert.ok(m.$('details[data-evidence]').open);
  click(m.langRoot.querySelector('[data-lang="en"]'));
  assert.equal(m.$('a[data-tab="ai"]').textContent, 'With AI');
  assert.equal(m.document.title, 'With AI · Staffing Lab');
  assert.equal(m.$('[data-ai-value="aiShare"]').textContent, '50%');
  assert.ok(m.$('details[data-evidence]').open);
  assert.ok(!/[가-힣]/.test(m.root.innerHTML), m.root.innerHTML.match(/[^<>]{0,20}[가-힣]+[^<>]{0,20}/)?.[0]);
});

test('the page loads the tab\'s styles after the lab\'s', () => {
  const html = readFileSync(new URL('../../staffing-calculator/index.html', import.meta.url), 'utf8');
  assert.ok(html.includes('href="./ai-mix.css"'));
  assert.ok(html.indexOf('./calculator.css') < html.indexOf('./ai-mix.css'));
});
