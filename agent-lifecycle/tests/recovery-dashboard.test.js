import { test } from 'node:test';
import assert from 'node:assert/strict';
import { setupDom } from './dom.js';
import { renderDashboard } from '../../recovery-lab/render-dashboard.js';
import { recoveryInitial } from '../../recovery-lab/model.js';

const metric = (root, col, m) => root.querySelector(`[data-column="${col}"] [data-metric="${m}"]`).textContent;

test('sliders in groups (four first, the rest folded), each marked as example assumptions', () => {
  const { root } = setupDom();
  renderDashboard(root, recoveryInitial(), 'ko', { onInput() {} });
  assert.equal(root.querySelectorAll('input[type=range][data-input]').length, 14);
  const groups = root.querySelectorAll('[data-group]');
  assert.deepEqual([...groups].map((g) => g.getAttribute('data-group')), ['core', 'base', 'impact']);
  for (const g of groups) assert.match(g.querySelector('[data-example]').textContent, /예시 가정/);
});

test('example values: three columns, verdict and retraining line', () => {
  const { root } = setupDom();
  renderDashboard(root, recoveryInitial(), 'ko', { onInput() {} });
  assert.deepEqual(['recovery', 'short', 'long'].map((c) => metric(root, c, 'sl')), ['82.0%', '81.0%', '67.0%']);
  assert.equal(metric(root, 'short', 'volume'), '206건');
  assert.equal(metric(root, 'long', 'unplanned'), '13%');
  assert.match(root.querySelector('[data-verdict]').textContent, /15\.0%p 높습니다/);
  assert.match(root.querySelector('[data-retrain]').textContent, /16주 \(퇴사 2명 × 8주\)/);
});

test('moving a slider calls onInput; update keeps the same nodes', () => {
  const { root, window } = setupDom();
  const calls = [];
  const view = renderDashboard(root, recoveryInitial(), 'ko', { onInput: (id, v) => calls.push([id, v]) });
  const slider = root.querySelector('[data-input="hardShare"]');
  slider.value = '0';
  slider.dispatchEvent(new window.Event('input', { bubbles: true }));
  assert.deepEqual(calls, [['hardShare', 0]]);
  view.update({ ...recoveryInitial(), hardShare: 0 });
  assert.equal(root.querySelector('[data-input="hardShare"]'), slider);
  assert.equal(metric(root, 'recovery', 'sl'), '88.8%');
  assert.equal(metric(root, 'short', 'sl'), '88.8%');
});

test('overload shows a message, not numbers, and the verdict still reads', () => {
  const { root } = setupDom();
  const view = renderDashboard(root, recoveryInitial(), 'ko', { onInput() {} });
  view.update({ ...recoveryInitial(), volume: 250 });
  assert.match(root.querySelector('[data-column="long"]').textContent, /과부하/);
  assert.match(root.querySelector('[data-verdict]').textContent, /과부하가 됩니다/);
  view.update({ ...recoveryInitial(), volume: 600 });
  assert.match(root.querySelector('[data-verdict]').textContent, /줘도, 안 줘도 과부하/);
  view.update({ ...recoveryInitial(), affectedCalls: 0, absenceUp: 0 });
  assert.match(root.querySelector('[data-verdict]').textContent, /주지 않는 쪽이/);
});

test('glossary links for handle time and Shrinkage', () => {
  const { root } = setupDom();
  renderDashboard(root, recoveryInitial(), 'ko', { onInput() {} });
  const hrefs = [...root.querySelectorAll('a[data-glossary]')].map((a) => a.getAttribute('href'));
  assert.ok(hrefs.includes('../glossary/#aht'));
  assert.ok(hrefs.includes('../glossary/#shrinkage'));
});
