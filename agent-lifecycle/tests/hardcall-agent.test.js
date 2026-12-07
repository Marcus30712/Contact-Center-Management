import { test } from 'node:test';
import assert from 'node:assert/strict';
import { setupDom, click } from './dom.js';
import { renderAgent, newState } from '../../hard-call-lab/render-agent.js';
import { HARDCALL_TEXT as T } from '../../hard-call-lab/text.js';

const S = T.scenarios;
function mount(state = newState(), lang = 'ko') {
  const { document, root, window } = setupDom();
  renderAgent(root, state, lang);
  const q = (s) => root.querySelector(s);
  const all = (s) => [...root.querySelectorAll(s)];
  const idOf = (i, grade) => S[state.current === undefined ? 0 : S.findIndex((s) => s.id === state.current)].turns[i].options.find((o) => o.grade === grade).id;
  const choose = (n) => click(q(`[data-scenario="${S[n].id}"]`));
  const pick = (id) => click(q(`[data-option="${id}"]`));
  const next = () => click(q('[data-action="next"]'));
  const play = (n, grades) => {
    choose(n);
    grades.forEach((g, i) => {
      pick(S[n].turns[i].options.find((o) => o.grade === g).id);
      next();
    });
  };
  return { root, q, all, choose, pick, next, play, state, document, idOf };
}

test('four situation cards with their starting mood', () => {
  const m = mount();
  assert.equal(m.q('h2').textContent, '연습할 상황을 고르세요.');
  const cards = m.all('[data-scenario]');
  assert.deepEqual(cards.map((c) => c.getAttribute('data-scenario')), S.map((s) => s.id));
  assert.match(cards[0].textContent, /챗봇에서 지친 고객/);
  assert.match(cards[0].textContent, /시작: 화남/);
  assert.match(cards[3].textContent, /시작: 매우 화남/);
  assert.equal(m.q('[data-end-tag]'), null);
});

test('choosing a situation shows its rule, the mood meter and the first turn', () => {
  const m = mount();
  m.choose(0);
  assert.equal(m.q('h2').textContent, '챗봇에서 지친 고객');
  assert.match(m.q('[data-rule]').textContent, /^예시 회사 기준/);
  const meter = m.q('[role="meter"]');
  assert.deepEqual(['aria-valuemin', 'aria-valuemax', 'aria-valuenow', 'aria-valuetext'].map((a) => meter.getAttribute(a)), ['0', '4', '1', '화남']);
  assert.match(meter.textContent, /고객 감정: 화남/);
  assert.equal(m.q('[data-turn-head]').textContent, '1/4 첫 반응');
  assert.equal(m.q('[data-prompt]').textContent, S[0].turns[0].prompt.ko);
  assert.equal(m.q('[data-prompt]').getAttribute('data-speaker'), 'customer');
  assert.deepEqual(m.all('[data-option]').map((b) => b.textContent), S[0].turns[0].options.map((o) => o.say.ko));
  assert.equal(m.document.activeElement, m.q('[data-turn-head]'));
});

test('a best pick: agent and customer bubbles, a good note, mood up, options gone, next focused', () => {
  const m = mount();
  m.choose(0);
  const best = S[0].turns[0].options.find((o) => o.grade === 'best');
  m.pick(best.id);
  assert.equal(m.all('[data-option]').length, 0);
  assert.equal(m.q('[data-said]').textContent, best.say.ko);
  assert.equal(m.q('[data-reply]').textContent, best.reply.ko);
  assert.equal(m.q('[data-note]').getAttribute('data-grade'), 'best');
  assert.equal(m.q('[data-note]').textContent, `좋아요 ${best.note.ko}`);
  assert.equal(m.q('[data-better]'), null);
  assert.equal(m.q('[role="meter"]').getAttribute('aria-valuenow'), '2');
  assert.equal(m.q('[data-live]').textContent, `${best.reply.ko} 고객 감정: 불편함. 좋아요 ${best.note.ko}`);
  assert.equal(m.q('[data-action="next"]').textContent, '다음');
  assert.equal(m.document.activeElement, m.q('[data-action="next"]'));
});

test('a weaker pick shows the better line and moves the mood down for bad', () => {
  const m = mount();
  m.choose(0);
  const bad = S[0].turns[0].options.find((o) => o.grade === 'bad');
  const best = S[0].turns[0].options.find((o) => o.grade === 'best');
  m.pick(bad.id);
  assert.equal(m.q('[data-note]').textContent, `다시 보기 ${bad.note.ko}`);
  assert.equal(m.q('[data-better]').textContent, `이렇게 말할 수도 있어요: ${best.say.ko}`);
  assert.equal(m.q('[role="meter"]').getAttribute('aria-valuenow'), '0');
  assert.equal(m.q('[role="meter"]').getAttribute('aria-valuetext'), '매우 화남');
  assert.equal(m.q('[data-live]').textContent, `${bad.reply.ko} 고객 감정: 매우 화남. 다시 보기 ${bad.note.ko} 이렇게 말할 수도 있어요: ${best.say.ko}`);
});

test('next opens turn 2 with its narration; earlier turns stay as a transcript', () => {
  const m = mount();
  m.choose(0);
  m.pick(S[0].turns[0].options[0].id);
  m.next();
  assert.equal(m.q('[data-turn="1"] [data-turn-head]').textContent, '2/4 확인');
  assert.equal(m.q('[data-turn="1"] [data-prompt]').getAttribute('data-speaker'), 'note');
  assert.ok(m.q('[data-turn="0"] [data-said]'));
  assert.equal(m.all('[data-option]').length, 3);
  assert.equal(m.document.activeElement, m.q('[data-turn="1"] [data-turn-head]'));
  assert.equal(m.q('[data-live]').textContent, S[0].turns[1].prompt.ko);
});

test('the last turn offers the result; the result lists what went well and what to look at', () => {
  const m = mount();
  m.choose(3);
  ['bad', 'best', 'best'].forEach((g, i) => { m.pick(S[3].turns[i].options.find((o) => o.grade === g).id); m.next(); });
  m.pick(S[3].turns[3].options.find((o) => o.grade === 'best').id);
  assert.equal(m.q('[data-action="next"]').textContent, '결과 보기');
  m.next();
  assert.equal(m.q('[data-ending]').textContent, T.ending.good.ko);
  assert.equal(m.q('[data-ending]').getAttribute('data-end'), 'good');
  assert.deepEqual(m.all('[data-well] li').map((li) => li.textContent), ['확인', '해결·판단', '마무리']);
  assert.deepEqual(m.all('[data-again] li').map((li) => li.textContent), [S[3].turns[0].options.find((o) => o.grade === 'bad').note.ko]);
  assert.equal(m.q('[data-live]').textContent, '', 'the focused ending is read once, not announced again');
  assert.deepEqual(m.state.runs[S[3].id].length, 4);
  assert.equal(m.document.activeElement, m.q('[data-ending]'));
});

test('all-best and no-best results use the empty lines', () => {
  const a = mount();
  a.play(0, ['best', 'best', 'best', 'best']);
  assert.equal(a.q('[data-again]').textContent.includes('네 턴 모두 좋았어요.'), true);
  const b = mount();
  b.play(2, ['ok', 'ok', 'bad', 'ok']);
  assert.equal(b.q('[data-ending]').getAttribute('data-end'), 'bad');
  assert.equal(b.q('[data-well]').textContent.includes('이번에는 없었어요. 다시 해 보세요.'), true);
});

test('try again restarts the same situation; another goes back to the cards with a result tag', () => {
  const m = mount();
  m.play(1, ['ok', 'best', 'ok', 'ok']);
  click(m.q('[data-action="again"]'));
  assert.equal(m.q('h2').textContent, S[1].title.ko);
  assert.equal(m.q('[data-turn-head]').textContent, '1/4 첫 반응');
  assert.equal(m.state.runs[S[1].id].length, 4, 'the finished run is kept until a new one finishes');
  click(m.q('[data-action="other"]'));
  assert.equal(m.all('[data-scenario]').length, 4);
  assert.equal(m.q(`[data-scenario="${S[1].id}"] [data-end-tag]`).textContent, '해결');
});

test('the state survives a redraw mid-run (tab or language change)', () => {
  const state = newState();
  const m = mount(state);
  m.choose(2);
  m.pick(S[2].turns[0].options[1].id);
  const again = mount(state, 'en');
  assert.equal(again.q('h2').textContent, S[2].title.en);
  assert.equal(again.q('[data-said]').textContent, S[2].turns[0].options[1].say.en);
  assert.equal(again.q('[data-action="next"]').textContent, 'Next');
});

test('English wording', () => {
  const m = mount(newState(), 'en');
  assert.equal(m.q('h2').textContent, 'Choose a situation to practice.');
  m.choose(0);
  assert.equal(m.q('[data-turn-head]').textContent, '1 of 4: First reaction');
  assert.match(m.q('[role="meter"]').textContent, /Customer mood: Angry/);
});

test('starting a situation announces the opening words only (the focused heading is read by itself)', () => {
  const m = mount();
  m.choose(0);
  assert.equal(m.q('[data-live]').textContent, S[0].turns[0].prompt.ko);
});

test('choose another situation returns focus to the card just left', () => {
  const m = mount();
  m.choose(2);
  click(m.q('[data-action="other"]'));
  assert.equal(m.document.activeElement, m.q(`[data-scenario="${S[2].id}"]`));
});

test('a bad pick at the lowest mood says the mood could not drop further', () => {
  const m = mount();
  m.choose(3); // starts very angry
  const bad = S[3].turns[0].options.find((o) => o.grade === 'bad');
  m.pick(bad.id);
  assert.equal(m.q('[data-floor]').textContent, '고객은 이미 가장 화난 상태라 감정이 더 내려가지 않았어요.');
  assert.match(m.q('[data-live]').textContent, /더 내려가지 않았어요/);
  const n = mount();
  n.choose(3);
  n.pick(S[3].turns[0].options.find((o) => o.grade === 'ok').id);
  assert.equal(n.q('[data-floor]'), null, 'an ok pick at the floor is not a drop');
  const k = mount();
  k.choose(0);
  k.pick(S[0].turns[0].options.find((o) => o.grade === 'bad').id);
  assert.equal(k.q('[data-floor]'), null, 'a bad pick that does lower the mood needs no line');
});
