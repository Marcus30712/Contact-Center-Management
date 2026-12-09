import { test } from 'node:test';
import assert from 'node:assert/strict';
import { setupDom } from './dom.js';
import { recoveryInitial, scenarios } from '../../recovery-lab/model.js';
import { renderDashboard } from '../../recovery-lab/render-dashboard.js';

const v = (over = {}) => ({ ...recoveryInitial(), ...over });
const r2 = (x) => Math.round(x * 100) / 100;

test('each column exposes the Erlang pieces used in its formula', () => {
  const s = scenarios(v());
  assert.equal(r2(s.recovery.intensity), 10.67);
  assert.equal(r2(s.recovery.pw), 0.25);
  assert.equal(r2(s.short.intensity), 10.76);
  assert.equal(s.long.seated, 13);
  const over = scenarios(v({ volume: 600 }));
  assert.equal(over.recovery.pw, null);
});

test('break-even: r < T × k × (a + q)', () => {
  assert.deepEqual(scenarios(v()).breakeven, { limit: 2.25, kind: 'win' });
  assert.equal(scenarios(v({ recoveryMin: 3 })).breakeven.kind, 'lose');
  assert.equal(scenarios(v({ recoveryMin: 2.5, ahtIncrease: 20 })).breakeven.kind, 'win'); // 3×3×0.3 = 2.7
  assert.equal(scenarios(v({ hardShare: 0 })).breakeven.kind, 'noHard');
  assert.equal(scenarios(v({ aht: 2, affectedCalls: 4, ahtIncrease: 15, repeatRate: 10 })).breakeven.kind, 'equal'); // 2×4×0.25 = 2
});

const formulas = (root) => root.querySelector('[data-formulas]');
const line = (root, id) => root.querySelector(`[data-formula="${id}"]`).textContent.replace(/\s+/g, ' ');

test('the formula box is closed at first and shows today\'s numbers', () => {
  const { root } = setupDom();
  renderDashboard(root, recoveryInitial(), 'ko', { onInput() {} });
  const box = formulas(root);
  assert.equal(box.tagName, 'DETAILS');
  assert.equal(box.open, false);
  assert.match(box.querySelector('summary').textContent, /계산식 보기/);
  assert.match(line(root, 'seated'), /⌊20 × \(100 − 20 − 10\) ÷ 100⌋ = 14명/);
  assert.match(line(root, 'seated-long'), /⌊20 × \(100 − 20 − 13\) ÷ 100⌋ = 13명/);
  assert.match(line(root, 'recovery-aht'), /3 \+ 0\.1 × 2 = 3\.2분/);
  assert.match(line(root, 'recovery-a'), /200 ÷ 60 × 3\.2 = 10\.67/);
  assert.match(line(root, 'recovery-sl'), /= 82\.0%/);
  assert.match(line(root, 'short-aht'), /3 × \(1 \+ 0\.1 × 3 × 0\.15\) = 3\.135분/);
  assert.match(line(root, 'short-volume'), /200 × \(1 \+ 0\.1 × 3 × 0\.1\) = 206건/);
  assert.match(line(root, 'long-sl'), /= 67\.0%/);
  assert.match(line(root, 'breakeven'), /3 × 3 × \(0\.15 \+ 0\.1\) = 2\.25분/);
  assert.match(line(root, 'breakeven'), /단기만으로도 이득/);
  assert.match(line(root, 'retrain'), /2명 × 8주 = 16주/);
});

test('moving a slider rewrites the numbers in the formulas and keeps the box open', () => {
  const { root } = setupDom();
  const view = renderDashboard(root, recoveryInitial(), 'ko', { onInput() {} });
  formulas(root).open = true;
  view.update(v({ recoveryMin: 3, rostered: 24 }));
  assert.equal(formulas(root).open, true);
  assert.match(line(root, 'seated'), /⌊24 × /);
  assert.match(line(root, 'recovery-aht'), /3 \+ 0\.1 × 3 = 3\.3분/);
  assert.match(line(root, 'breakeven'), /장기 영향/);
  view.update(v({ volume: 600 }));
  assert.match(line(root, 'recovery-sl'), /과부하/);
  view.update(v({ hardShare: 0 }));
  assert.match(line(root, 'breakeven'), /어려운 콜이 없/);
});

test('slider values and results are marked so they stand out', () => {
  const { root } = setupDom();
  renderDashboard(root, recoveryInitial(), 'ko', { onInput() {} });
  assert.ok(formulas(root).querySelectorAll('.f-in').length > 10);
  assert.ok(formulas(root).querySelectorAll('.f-out').length > 8);
});

test('the formula box opens with what Erlang C is, its general formulas and a glossary link', () => {
  const { root } = setupDom();
  renderDashboard(root, recoveryInitial(), 'ko', { onInput() {} });
  const intro = root.querySelector('[data-formula-erlang]');
  const text = intro.textContent.replace(/\s+/g, ' ');
  assert.match(text, /얼랭 C란/);
  assert.match(text, /A = λ ÷ 60 × T/);
  assert.match(text, /SL = 1 − Pw × e/);
  assert.match(text, /기다리다 끊는 고객이 없다고/);
  assert.equal(intro.querySelector('a[data-glossary]').getAttribute('href'), '../glossary/#erlang-c');
  assert.ok(intro.compareDocumentPosition(root.querySelector('[data-formula="seated"]')) & 4, 'Erlang C comes before ①');
});

test('English formula box has no Hangul', () => {
  const { root } = setupDom();
  renderDashboard(root, recoveryInitial(), 'en', { onInput() {} });
  assert.ok(!/[가-힣]/.test(root.querySelector('[data-formulas]').textContent));
});
