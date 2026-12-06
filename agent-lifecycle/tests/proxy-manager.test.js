import { test } from 'node:test';
import assert from 'node:assert/strict';
import { setupDom } from './dom.js';
import { renderManager } from '../../ai-proxy-lab/render-manager.js';
import { proxyInitial } from '../../ai-proxy-lab/model.js';

function mount(lang = 'ko', values = proxyInitial()) {
  const { root, window } = setupDom();
  const calls = [];
  const view = renderManager(root, values, lang, { onInput: (id, v) => calls.push([id, v]), statusDelay: 0 });
  const q = (s) => root.querySelector(s);
  const cell = (row, c) => q(`tr[data-row="${row}"] [data-cell="${c}"]`).textContent;
  return { root, q, cell, calls, view, window };
}

test('starting values: 108 requests checked, no extra staff', () => {
  const m = mount();
  assert.equal(m.q('[data-verdict]').getAttribute('data-verdict-kind'), 'free');
  assert.equal(m.q('[data-verdict]').textContent, '하루 108건의 계정 요청이 본인 동의 확인을 거칩니다. 필요 인원은 늘지 않습니다.');
  assert.equal(m.cell('phone', 'verified'), '64건');
  assert.equal(m.cell('phone', 'aht'), '5분 → 5.06분');
  assert.equal(m.cell('phone', 'needed'), '39명 → 39명');
  assert.equal(m.cell('total', 'verified'), '108건');
  assert.equal(m.cell('total', 'needed'), '72명 → 72명');
  assert.equal(m.q('[data-value="aiShare"]').textContent, '10%');
  assert.equal(m.q('[data-value="verifyMin"]').textContent, '1.5분');
  assert.match(m.q('[data-center-note]').textContent, /전화 1600건, 채팅 800건, 이메일 300건/);
});

test('update follows the calculation: nothing changes, then a cost', () => {
  const m = mount();
  m.view.update({ ...proxyInitial(), aiShare: 0 });
  assert.equal(m.q('[data-verdict]').getAttribute('data-verdict-kind'), 'none');
  assert.equal(m.q('[data-verdict]').textContent, '지금 가정에서는 달라지는 것이 없습니다.');
  assert.equal(m.cell('chat', 'aht'), '12분 → 12분');
  m.view.update({ aiShare: 50, accountShare: 100, verifyMin: 5 });
  assert.equal(m.q('[data-verdict]').getAttribute('data-verdict-kind'), 'cost');
  assert.match(m.q('[data-verdict]').textContent, /^하루 1350건의 계정 요청.*그 비용은 필요 인원 \d+명입니다\.$/);
  assert.match(m.cell('total', 'needed'), /^72명 → \d+명 \(\+\d+\)$/);
  assert.equal(m.q('[data-input="aiShare"]').value, '50');
});

test('a slider reports its id and number', () => {
  const m = mount();
  const slider = m.q('[data-input="verifyMin"]');
  slider.value = '3';
  slider.dispatchEvent(new m.window.Event('input', { bubbles: true }));
  assert.deepEqual(m.calls, [['verifyMin', 3]]);
  assert.equal(m.root.querySelectorAll('[data-input]').length, 3);
});

test('the status line is only spoken after a change', async () => {
  const m = mount();
  assert.equal(m.q('[data-status]').textContent, '');
  m.view.update({ ...proxyInitial(), aiShare: 0 });
  await new Promise((r) => setTimeout(r, 5));
  assert.equal(m.q('[data-status]').textContent, '지금 가정에서는 달라지는 것이 없습니다.');
});

test('what the lab leaves out is folded, with three lines', () => {
  const m = mount();
  const box = m.q('details[data-limits]');
  assert.equal(box.open, false);
  assert.equal(m.q('table[data-impact]').getAttribute('aria-labelledby'), m.q('h2[id]').id);
  assert.equal(box.querySelectorAll('li').length, 3);
  assert.match(m.q('[data-table-note]').textContent, /본인 동의 없이 처리될 수 있습니다/);
});

test('English wording', () => {
  const m = mount('en');
  assert.equal(m.q('[data-verdict]').textContent, 'Account requests that go through the check each day: 108. You need no extra staff.');
  assert.equal(m.cell('phone', 'needed'), '39 → 39');
  assert.equal(m.cell('phone', 'verified'), '64');
  assert.equal(m.cell('phone', 'aht'), '5 min → 5.06 min');
});
