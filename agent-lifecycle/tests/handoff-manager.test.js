import { test } from 'node:test';
import assert from 'node:assert/strict';
import { setupDom } from './dom.js';
import { renderManager } from '../../ai-handoff-lab/render-manager.js';
import { handoffInitial } from '../../ai-handoff-lab/model.js';

function mount(lang = 'ko', values = handoffInitial()) {
  const { root, window, document } = setupDom();
  const calls = [];
  const view = renderManager(root, values, lang, { onInput: (id, v) => calls.push([id, v]), statusDelay: 0 });
  const q = (s) => root.querySelector(s);
  const cell = (row, c) => q(`tr[data-row="${row}"] [data-cell="${c}"]`).textContent;
  return { root, q, cell, calls, view, window, document };
}
const tick = () => new Promise((r) => setTimeout(r, 5));

test('starting values: 432 repeats, 7.2 hours, the team absorbs it', () => {
  const m = mount();
  assert.equal(m.q('[data-verdict]').getAttribute('data-verdict-kind'), 'free');
  assert.equal(m.q('[data-verdict]').textContent, '하루 432건에서 고객이 같은 말을 다시 합니다. 상담 시간으로 하루 7.2시간입니다. 지금 인원으로 감당되지만, 고객의 불편은 이 숫자에 잡히지 않습니다.');
  assert.deepEqual(['repeated', 'aht', 'needed'].map((c) => m.cell('phone', c)), ['288건', '5분 → 5.18분', '39명 → 39명']);
  assert.deepEqual(['repeated', 'aht', 'needed'].map((c) => m.cell('chat', c)), ['144건', '12분 → 12.18분', '24명 → 24명']);
  assert.deepEqual(['repeated', 'aht', 'needed'].map((c) => m.cell('total', c)), ['432건', '', '63명 → 63명']);
  assert.deepEqual([...m.root.querySelectorAll('tbody tr')].map((r) => r.getAttribute('data-row')), ['phone', 'chat', 'total']);
});

test('heavier values: the cost verdict, with the extra staff on the total row', () => {
  const m = mount();
  m.view.update({ handoffShare: 40, repeatShare: 80, repeatMin: 1.5 });
  assert.equal(m.q('[data-verdict]').getAttribute('data-verdict-kind'), 'cost');
  assert.equal(m.q('[data-verdict]').textContent, '하루 768건에서 고객이 같은 말을 다시 합니다. 상담 시간으로 하루 19.2시간이고, 그 때문에 상담사 2명이 더 필요합니다.');
  assert.equal(m.cell('phone', 'needed'), '39명 → 41명');
  assert.equal(m.cell('total', 'needed'), '63명 → 65명 (+2)');
  m.view.update({ handoffShare: 0, repeatShare: 80, repeatMin: 1.5 });
  assert.equal(m.q('[data-verdict]').getAttribute('data-verdict-kind'), 'none');
  assert.equal(m.q('[data-verdict]').textContent, '다시 설명하는 고객이 없습니다. 넘어온 문의를 모두 메모로 이어받고 있습니다.');
  assert.equal(m.cell('total', 'needed'), '63명 → 63명');
});

test('three sliders with their values, units and hints; moving one reports a number', () => {
  const m = mount();
  const ids = ['handoffShare', 'repeatShare', 'repeatMin'];
  assert.deepEqual([...m.root.querySelectorAll('input[data-input]')].map((i) => i.getAttribute('data-input')), ids);
  assert.deepEqual(ids.map((id) => m.q(`[data-value="${id}"]`).textContent), ['30%', '60%', '1분']);
  assert.deepEqual(ids.map((id) => m.q(`input[data-input="${id}"]`).getAttribute('aria-valuetext')), ['30%', '60%', '1분']);
  for (const id of ids) {
    const input = m.q(`input[data-input="${id}"]`);
    assert.ok(m.root.querySelector(`label[for="${input.id}"]`), id);
    assert.ok(m.root.querySelector(`#${input.getAttribute('aria-describedby')}`).textContent.length > 10, id);
  }
  const slider = m.q('input[data-input="repeatMin"]');
  slider.value = '2.5';
  slider.dispatchEvent(new m.window.Event('input', { bubbles: true }));
  assert.deepEqual(m.calls, [['repeatMin', 2.5]]);
});

test('an update rewrites the numbers and keeps the same slider, so focus stays', () => {
  const m = mount();
  const slider = m.q('input[data-input="handoffShare"]');
  slider.focus();
  m.view.update({ handoffShare: 45, repeatShare: 60, repeatMin: 1 });
  assert.equal(m.q('input[data-input="handoffShare"]'), slider);
  assert.equal(m.document.activeElement, slider);
  assert.equal(m.q('[data-value="handoffShare"]').textContent, '45%');
  assert.equal(slider.getAttribute('aria-valuetext'), '45%');
});

test('screen readers hear the verdict after a slider settles, not on the first draw', async () => {
  const m = mount();
  const status = m.q('[data-status]');
  assert.equal(status.getAttribute('role'), 'status');
  await tick();
  assert.equal(status.textContent, '');
  m.view.update({ handoffShare: 40, repeatShare: 80, repeatMin: 1.5 });
  await tick();
  assert.equal(status.textContent, m.q('[data-verdict]').textContent);
});

test('the table says which way to read it, the center is named, and what is left out is folded', () => {
  const m = mount();
  assert.equal(m.q('table[data-impact]').getAttribute('aria-labelledby'), m.q('section h2').id);
  assert.match(m.q('[data-table-note]').textContent, /"이어받을 때 → 다시 물을 때"/);
  assert.equal(m.q('[data-center-note]').textContent, '전화 하루 1600건, 채팅 하루 800건인 인력 산정 실험실의 예시 센터로 계산합니다.');
  assert.equal(m.q('[data-example]').textContent, '예시 가정');
  const limits = m.q('details[data-limits]');
  assert.ok(!limits.hasAttribute('open'));
  assert.equal(limits.querySelector('summary').textContent, '이 실험실이 보지 않는 것');
  assert.equal(limits.querySelectorAll('li').length, 4);
  for (const td of m.root.querySelectorAll('td[data-cell]')) assert.ok(td.getAttribute('data-label'), 'each cell names its column for narrow screens');
});

test('English wording, with no Hangul in text or attributes', () => {
  const m = mount('en');
  assert.match(m.q('[data-verdict]').textContent, /^In 432 contacts a day .* 7\.2 hours/);
  assert.equal(m.cell('phone', 'aht'), '5 min → 5.18 min');
  assert.equal(m.q('[data-value="repeatMin"]').textContent, '1 min');
  m.view.update({ handoffShare: 40, repeatShare: 80, repeatMin: 1.5 });
  assert.equal(m.cell('total', 'needed'), '63 → 65 (+2)');
  assert.ok(!/[가-힣]/.test(m.root.innerHTML));
});
