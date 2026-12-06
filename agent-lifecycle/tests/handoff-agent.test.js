import { test } from 'node:test';
import assert from 'node:assert/strict';
import { setupDom, click } from './dom.js';
import { renderAgent } from '../../ai-handoff-lab/render-agent.js';
import { HANDOFF_TEXT as T } from '../../ai-handoff-lab/text.js';

function mount(channel = 'phone', lang = 'ko') {
  const { document, root, window } = setupDom();
  const calls = [];
  renderAgent(root, { channel }, lang, { onChannel: (k) => calls.push(k) });
  const q = (s) => root.querySelector(s);
  const all = (s) => [...root.querySelectorAll(s)];
  const pick = (id) => click(q(`[data-option="${id}"]`));
  const next = () => click(q('[data-action="next"]'));
  return { root, q, all, pick, next, calls, document, window };
}
const rightId = (channel, i) => T.practice[channel][i].options.find((o) => o.right).id;
const wrongId = (channel, i) => T.practice[channel][i].options.find((o) => !o.right).id;

test('phone is pressed, with its note and the four phone steps', () => {
  const m = mount();
  assert.equal(m.q('[data-channel="phone"]').getAttribute('aria-pressed'), 'true');
  assert.equal(m.q('[data-channel="chat"]').getAttribute('aria-pressed'), 'false');
  assert.equal(m.all('[data-channel]').length, 2);
  assert.equal(m.q('[data-channel-note]').textContent, '보이스봇에서 넘어온 통화입니다.');
  const steps = m.all('ol[data-steps] > li');
  assert.equal(steps.length, 4);
  assert.equal(steps[0].querySelector('h3').textContent, '메모 먼저 읽기');
  assert.match(steps[0].querySelector('p').textContent, /^연결되기 전 몇 초 동안/);
  assert.match(m.q('[data-memo-note]').textContent, /^인계 메모의 칸은 예시입니다/);
});

test('the chat channel shows the chat wording and the chat practice', () => {
  const m = mount('chat');
  assert.match(m.q('ol[data-steps] > li p').textContent, /^첫 답을 쓰기 전에/);
  assert.equal(m.q('[data-channel-note]').textContent, '챗봇에서 넘어온 채팅입니다.');
  assert.match(m.q('dl[data-memo]').textContent, /정민아/);
});

test('a channel button only reports the choice, and the pressed one does nothing', () => {
  const m = mount();
  click(m.q('[data-channel="chat"]'));
  click(m.q('[data-channel="phone"]'));
  assert.deepEqual(m.calls, ['chat']);
  assert.equal(m.q('[data-channel="phone"]').getAttribute('aria-pressed'), 'true');
});

test('the memo card: four fields, five when the customer has already spoken', () => {
  const m = mount();
  assert.equal(m.q('[data-progress]').textContent, '상황 1 / 3');
  assert.deepEqual(m.all('dl[data-memo] dt').map((e) => e.textContent), ['고객', '문의', '봇이 한 일', '남은 일']);
  assert.deepEqual(m.all('dl[data-memo] dd').map((e) => e.textContent), ['김하늘', '배송지 변경', '본인 확인, 주문 조회', '새 주소 받기']);
  assert.equal(m.q('[data-memo-tag]').textContent, '예시');
  assert.equal(m.all('[data-option]').length, 3);
  assert.equal(m.q('[data-option="b"]').textContent, T.practice.phone[0].options[1].say.ko);
  m.pick('b'); m.next(); m.pick('a'); m.next();
  assert.deepEqual(m.all('dl[data-memo] dt').map((e) => e.textContent), ['고객', '문의', '봇이 한 일', '남은 일', '고객의 첫 마디']);
  assert.match(m.all('dl[data-memo] dd')[4].textContent, /날짜를 바꾸고 싶다고/);
  const chat = mount('chat');
  chat.pick('a'); chat.next(); chat.pick('b'); chat.next();
  assert.equal(chat.all('dl[data-memo] dt')[4].textContent, '고객의 첫 메시지');
});

test('a right answer says so with its reason, locks the options and moves focus to next', () => {
  const m = mount();
  assert.ok(m.q('[data-action="next"]').hidden);
  m.pick('b');
  assert.equal(m.q('[data-feedback]').getAttribute('data-result'), 'right');
  assert.equal(m.q('[data-feedback]').textContent, '맞습니다. 이름과 건을 말해 이어받고, 남은 일만 물었습니다.');
  assert.equal(m.q('[data-option="b"]').getAttribute('data-picked'), 'right');
  assert.ok(m.all('[data-option]').every((b) => b.disabled));
  assert.ok(!m.root.querySelector('[data-right]'));
  const next = m.q('[data-action="next"]');
  assert.ok(!next.hidden);
  assert.equal(next.textContent, '다음 상황');
  assert.equal(m.document.activeElement, next);
});

test('a wrong answer explains itself and marks the right option; a second press does not count', () => {
  const m = mount();
  m.pick('a');
  assert.equal(m.q('[data-feedback]').getAttribute('data-result'), 'wrong');
  assert.equal(m.q('[data-feedback]').textContent, '아쉽습니다. 고객은 봇에게 한 말을 처음부터 다시 해야 합니다.');
  assert.equal(m.q('[data-option="a"]').getAttribute('data-picked'), 'wrong');
  assert.ok(m.q('[data-option="b"]').hasAttribute('data-right'));
  m.q('[data-option="b"]').disabled = false;
  m.pick('b');
  assert.equal(m.q('[data-feedback]').getAttribute('data-result'), 'wrong');
  m.next(); m.pick(rightId('phone', 1)); m.next(); m.pick(rightId('phone', 2)); m.next();
  assert.equal(m.q('[data-score]').textContent, '3개 중 2개를 맞혔습니다.');
});

test('after three answers the score shows, and try again goes back to the first situation', () => {
  const m = mount();
  for (let i = 0; i < 3; i += 1) {
    m.pick(rightId('phone', i));
    assert.equal(m.q('[data-action="next"]').textContent, i === 2 ? '결과 보기' : '다음 상황');
    m.next();
  }
  assert.equal(m.q('[data-score]').textContent, '3개 중 3개를 맞혔습니다.');
  assert.ok(m.q('dl[data-memo]').hidden && m.q('[data-options]').hidden);
  const again = m.q('[data-action="again"]');
  assert.equal(m.document.activeElement, again);
  click(again);
  assert.equal(m.q('[data-progress]').textContent, '상황 1 / 3');
  assert.ok(m.q('[data-score]').hidden);
  assert.ok(m.all('[data-option]').every((b) => !b.disabled && !b.hasAttribute('data-picked') && !b.hasAttribute('data-right')));
  assert.equal(m.document.activeElement, m.q('[data-option="a"]'));
  m.pick(wrongId('phone', 0)); m.next(); m.pick(wrongId('phone', 1)); m.next(); m.pick(wrongId('phone', 2)); m.next();
  assert.equal(m.q('[data-score]').textContent, '3개 중 0개를 맞혔습니다.');
});

test('screen readers hear each result, each new situation and the score once', () => {
  const m = mount();
  const live = m.q('[data-live]');
  assert.equal(live.getAttribute('role'), 'status');
  assert.equal(live.textContent, '');
  assert.equal(m.q('[data-feedback]').getAttribute('role'), null);
  m.pick('b');
  assert.equal(live.textContent, m.q('[data-feedback]').textContent);
  m.next();
  assert.equal(live.textContent, '상황 2 / 3. 박준영, 환불 요청');
  assert.equal(m.document.activeElement, m.q('[data-option="a"]'));
  m.pick('a'); m.next(); m.pick('c'); m.next();
  assert.equal(live.textContent, '3개 중 3개를 맞혔습니다.');
});

test('English wording, with no Hangul in text or attributes', () => {
  for (const channel of ['phone', 'chat']) {
    const m = mount(channel, 'en');
    assert.equal(m.q('[data-channel="phone"]').textContent, 'Phone');
    assert.equal(m.q('[data-progress]').textContent, 'Situation 1 of 3');
    m.pick(wrongId(channel, 0));
    assert.match(m.q('[data-feedback]').textContent, /^Not quite\. /);
    m.next(); m.pick(rightId(channel, 1)); m.next();
    const html = m.root.innerHTML;
    assert.ok(!/[가-힣]/.test(html), html.match(/[^<>]{0,20}[가-힣]+[^<>]{0,20}/)?.[0]);
  }
});

test('the memo and the options are labelled for screen readers', () => {
  const m = mount();
  assert.equal(m.q('[data-options]').getAttribute('role'), 'group');
  assert.equal(m.q('[data-options]').getAttribute('aria-label'), '첫 마디');
  assert.equal(m.q('[data-memo-card]').getAttribute('aria-label'), '인계 메모');
});
