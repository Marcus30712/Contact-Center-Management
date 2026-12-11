import { test } from 'node:test';
import assert from 'node:assert/strict';
import { setupDom, click } from './dom.js';
import { renderAgent } from '../../ai-proxy-lab/render-agent.js';

function mount(channel = 'phone', lang = 'ko') {
  const { root, document } = setupDom();
  const calls = [];
  renderAgent(root, { channel }, lang, { onChannel: (k) => calls.push(k) });
  const q = (s) => root.querySelector(s);
  return { root, q, calls, document, answer: (a) => click(q(`[data-answer="${a}"]`)) };
}

test('phone is pressed and the four phone steps show', () => {
  const m = mount();
  assert.equal(m.q('[data-channel="phone"]').getAttribute('aria-pressed'), 'true');
  assert.equal(m.q('[data-channel="chat"]').getAttribute('aria-pressed'), 'false');
  const steps = m.root.querySelectorAll('ol[data-steps] > li');
  assert.equal(steps.length, 4);
  assert.match(steps[2].textContent, /인증 문자/);
  assert.equal(m.q('[data-field-note]'), null);
});

test('the email channel shows the email check', () => {
  const m = mount('email');
  assert.match(m.root.querySelectorAll('ol[data-steps] > li')[2].textContent, /확인 메일/);
  assert.match(m.q('[data-situation]').textContent, /주문 취소/);
});

test('a channel button only reports the choice', () => {
  const m = mount();
  click(m.q('[data-channel="chat"]'));
  assert.deepEqual(m.calls, ['chat']);
});

test('a right answer says so, locks the buttons and moves focus to next', () => {
  const m = mount();
  assert.equal(m.q('[data-progress]').textContent, '상황 1 / 3');
  assert.equal(m.q('[data-action="next"]').hidden, true);
  m.answer('inform');
  assert.match(m.q('[data-feedback]').textContent, /^맞습니다\. 누구에게나/);
  assert.equal(m.q('[data-feedback]').getAttribute('role'), null);
  assert.equal(m.q('[data-live]').getAttribute('role'), 'status');
  assert.equal(m.q('[data-live]').textContent, m.q('[data-feedback]').textContent);
  for (const b of m.root.querySelectorAll('[data-answer]')) assert.equal(b.disabled, true);
  assert.equal(m.q('[data-answer="inform"]').getAttribute('data-picked'), 'right');
  assert.equal(m.document.activeElement, m.q('[data-action="next"]'));
});

test('a wrong answer names the right one, and a second press does not count', () => {
  const m = mount();
  m.answer('close');
  assert.match(m.q('[data-feedback]').textContent, /^여기서는 "바로 안내"입니다\./);
  click(m.q('[data-answer="inform"]'));
  click(m.q('[data-action="next"]'));
  m.answer('verify');
  click(m.q('[data-action="next"]'));
  assert.equal(m.q('[data-progress]').textContent, '상황 3 / 3');
  m.answer('close');
  assert.equal(m.q('[data-action="next"]').textContent, '결과 보기');
  click(m.q('[data-action="next"]'));
  assert.equal(m.q('[data-score]').textContent, '3개 중 2개를 맞혔습니다.');
  assert.equal(m.q('[data-score]').hidden, false);
  assert.equal(m.q('[data-answers]').hidden, true);
  assert.equal(m.document.activeElement, m.q('[data-action="again"]'));
});

test('four answers to choose from, in the order of the steps', () => {
  const m = mount();
  assert.deepEqual([...m.root.querySelectorAll('[data-answer]')].map((b) => b.dataset.answer), ['inform', 'verify', 'refer', 'close']);
  assert.equal(m.q('[data-answer="refer"]').textContent, '담당 부서로 넘기기');
});

test('try again brings the other three situations, then the first three again', () => {
  const m = mount('chat');
  for (const a of ['verify', 'close', 'inform']) { m.answer(a); click(m.q('[data-action="next"]')); }
  assert.equal(m.q('[data-score]').textContent, '3개 중 3개를 맞혔습니다.');
  click(m.q('[data-action="again"]'));
  assert.equal(m.q('[data-progress]').textContent, '상황 1 / 3');
  assert.match(m.q('[data-situation]').textContent, /배송 현황/);
  assert.equal(m.q('[data-feedback]').textContent, '');
  assert.equal(m.q('[data-answer="inform"]').disabled, false);
  assert.equal(m.q('[data-score]').hidden, true);
  for (const a of ['verify', 'refer', 'close']) { m.answer(a); click(m.q('[data-action="next"]')); }
  assert.equal(m.q('[data-score]').textContent, '3개 중 2개를 맞혔습니다.');
  click(m.q('[data-action="again"]'));
  assert.match(m.q('[data-situation]').textContent, /구독 해지/);
});

test('English wording', () => {
  const m = mount('phone', 'en');
  assert.equal(m.q('[data-channel="phone"]').textContent, 'Phone');
  assert.equal(m.q('[data-progress]').textContent, 'Situation 1 of 3');
  m.answer('verify');
  assert.match(m.q('[data-feedback]').textContent, /^The right answer here is "Answer now"\./);
});

test('screen readers hear the next situation and the score', () => {
  const m = mount();
  assert.equal(m.q('[data-live]').textContent, '');
  m.answer('inform'); click(m.q('[data-action="next"]'));
  assert.match(m.q('[data-live]').textContent, /^상황 2 \/ 3\. AI 비서가 고객의 성함/);
  m.answer('verify'); click(m.q('[data-action="next"]'));
  m.answer('close'); click(m.q('[data-action="next"]'));
  assert.equal(m.q('[data-live]').textContent, '3개 중 3개를 맞혔습니다.');
  click(m.q('[data-action="again"]'));
  assert.match(m.q('[data-live]').textContent, /^상황 1 \/ 3\. /);
});

test('the pressed channel does nothing when pressed again', () => {
  const m = mount();
  click(m.q('[data-channel="phone"]'));
  assert.deepEqual(m.calls, []);
});

test('the legal basis is folded under the steps and links to the references page', () => {
  const m = mount();
  const box = m.q('details[data-laws]');
  assert.equal(box.open, false);
  assert.equal(box.querySelectorAll('li').length, 4);
  assert.equal(box.querySelector('a[data-law-link]').getAttribute('href'), '../references/#laws');
});
