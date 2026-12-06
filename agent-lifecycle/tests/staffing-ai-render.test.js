import { test } from 'node:test';
import assert from 'node:assert/strict';
import { setupDom } from './dom.js';
import { renderAiMix } from '../../staffing-calculator/ai-mix-render.js';
import { aiMixInitial } from '../../staffing-calculator/ai-mix.js';
import { initialChannels } from '../../staffing-calculator/channels.js';

function mount(lang = 'ko', values = aiMixInitial(), state = initialChannels()) {
  const { root, window, document } = setupDom();
  const calls = [];
  const toggles = [];
  const view = renderAiMix(root, state, values, lang, {
    onInput: (id, v) => calls.push([id, v]), onEvidence: (open) => toggles.push(open), evidenceOpen: false, statusDelay: 0,
  });
  const q = (s) => root.querySelector(s);
  const cell = (row, c) => q(`tr[data-row="${row}"] [data-cell="${c}"]`).textContent;
  return { root, q, cell, calls, toggles, view, window, document, state };
}
const tick = () => new Promise((r) => setTimeout(r, 5));

test('starting values: the cut verdict and the table', () => {
  const m = mount();
  assert.match(m.q('[data-ai-intro]').textContent, /^보이스봇이나 챗봇이 문의 일부를/);
  assert.equal(m.q('[data-verdict]').getAttribute('data-verdict-kind'), 'cut');
  assert.equal(m.q('[data-verdict]').textContent, 'AI가 문의의 30%를 해결해도 필요 인원은 72명에서 63명으로 12.5%만 줄어듭니다. AI가 쉬운 문의를 가져가 남은 문의가 길어지고, 문의가 적어지면 한 사람이 맡을 수 있는 몫도 줄기 때문입니다.');
  assert.deepEqual(['volume', 'aht', 'needed'].map((c) => m.cell('phone', c)), ['1,600건 → 1,120건', '5분 → 5.86분', '39명 → 33명']);
  assert.deepEqual([...m.root.querySelectorAll('tbody tr')].map((r) => r.getAttribute('data-row')), ['phone', 'chat', 'email', 'total']);
  assert.equal(m.cell('total', 'needed'), '72명 → 63명 (−9명, −12.5%)');
  assert.equal(m.cell('total', 'volume'), '2,700건 → 1,890건');
});

test('other verdicts follow the sliders', () => {
  const m = mount();
  m.view.update(m.state, { aiShare: 30, easyLength: 100 });
  assert.equal(m.q('[data-verdict]').getAttribute('data-verdict-kind'), 'even');
  assert.match(m.q('[data-verdict]').textContent, /72명에서 54명으로 25% 줄어듭니다/);
  m.view.update(m.state, { aiShare: 30, easyLength: 0 });
  assert.equal(m.q('[data-verdict]').getAttribute('data-verdict-kind'), 'same');
  assert.equal(m.cell('total', 'needed'), '72명 → 72명');
  m.view.update(m.state, { aiShare: 0, easyLength: 60 });
  assert.equal(m.q('[data-verdict]').textContent, 'AI가 해결하는 문의가 없어 필요 인원은 72명 그대로입니다.');
});

test('a switched-off channel has no row; a change of channel state redraws the rows', () => {
  const s = initialChannels();
  const m = mount('ko', aiMixInitial(), { ...s, on: { ...s.on, chat: false } });
  assert.deepEqual([...m.root.querySelectorAll('tbody tr')].map((r) => r.getAttribute('data-row')), ['phone', 'email', 'total']);
  m.view.update(s, aiMixInitial());
  assert.deepEqual([...m.root.querySelectorAll('tbody tr')].map((r) => r.getAttribute('data-row')), ['phone', 'chat', 'email', 'total']);
});

test('sliders: labels, hints, values; moving one reports a number; update keeps focus', () => {
  const m = mount();
  assert.deepEqual([...m.root.querySelectorAll('input[data-ai-input]')].map((i) => i.getAttribute('data-ai-input')), ['aiShare', 'easyLength']);
  assert.deepEqual(['aiShare', 'easyLength'].map((id) => m.q(`[data-ai-value="${id}"]`).textContent), ['30%', '60%']);
  for (const input of m.root.querySelectorAll('input[data-ai-input]')) {
    assert.ok(m.root.querySelector(`label[for="${input.id}"]`));
    assert.ok(m.root.querySelector(`#${input.getAttribute('aria-describedby')}`).textContent.length > 20);
    assert.ok(input.getAttribute('aria-valuetext').endsWith('%'));
  }
  const slider = m.q('input[data-ai-input="aiShare"]');
  slider.value = '45';
  slider.dispatchEvent(new m.window.Event('input', { bubbles: true }));
  assert.deepEqual(m.calls, [['aiShare', 45]]);
  slider.focus();
  m.view.update(m.state, { aiShare: 45, easyLength: 60 });
  assert.equal(m.q('input[data-ai-input="aiShare"]'), slider);
  assert.equal(m.document.activeElement, slider);
  assert.equal(m.q('[data-ai-value="aiShare"]').textContent, '45%');
});

test('screen readers hear the verdict after a change, not on the first draw', async () => {
  const m = mount();
  const status = m.q('[data-status]');
  assert.equal(status.getAttribute('role'), 'status');
  await tick();
  assert.equal(status.textContent, '');
  m.view.update(m.state, { aiShare: 50, easyLength: 60 });
  await tick();
  assert.equal(status.textContent, m.q('[data-verdict]').textContent);
});

test('the evidence box is folded, reports its toggle and links to the reports; limits are folded', () => {
  const m = mount();
  const box = m.q('details[data-evidence]');
  assert.ok(!box.open);
  assert.equal(box.querySelectorAll('li').length, 3);
  assert.equal(box.querySelector('a[data-evidence-link]').getAttribute('href'), '../references/#reports');
  box.open = true;
  box.dispatchEvent(new m.window.Event('toggle'));
  assert.deepEqual(m.toggles, [true]);
  const limits = m.q('details[data-limits]');
  assert.ok(!limits.open);
  assert.equal(limits.querySelectorAll('li').length, 4);
  assert.equal(m.q('[data-example]').textContent, '예시 가정');
  for (const td of m.root.querySelectorAll('td[data-cell]')) assert.ok(td.getAttribute('data-label'));
});

test('English, with no Hangul in text or attributes', () => {
  const m = mount('en');
  assert.match(m.q('[data-verdict]').textContent, /^Even with AI resolving 30% of contacts, staff needed falls only from 72 to 63, by 12\.5%/);
  assert.equal(m.cell('phone', 'aht'), '5 min → 5.86 min');
  assert.equal(m.cell('total', 'needed'), '72 → 63 (−9, −12.5%)');
  assert.ok(!/[가-힣]/.test(m.root.innerHTML));
});

test('staff going up is told as going up', () => {
  const m = mount();
  m.view.update(m.state, { aiShare: 60, easyLength: 0 });
  assert.equal(m.q('[data-verdict]').getAttribute('data-verdict-kind'), 'more');
  assert.match(m.q('[data-verdict]').textContent, /72명에서 7\d명으로 늘어납니다/);
  assert.doesNotMatch(m.cell('total', 'needed'), /−/);
});
