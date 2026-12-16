// The stage draws one card at second t (jsdom): what is written, and what shows.
import test from 'node:test';
import assert from 'node:assert/strict';
import { setupDom } from './dom.js';
import { buildStage } from '../../shorts/stage.js';

const card = { id: 'agent:q1', courseId: 'agent', role: '상담사', lessonTitle: '근태와 스케줄', prompt: '어떻게 할까요?', options: ['쉬지 않는다.', '휴식을 지킨다.', '확인을 건너뛴다.'], answer: 2, why: '휴식도 스케줄의 일부입니다.' };
const enCard = { ...card, role: 'Agent', lessonTitle: 'Attendance and Schedules', prompt: 'What should the agent do?', options: ['Skip breaks.', 'Keep breaks.', 'Skip checks.'], why: 'Breaks are part of the schedule.' };
const text = (el, sel) => el.querySelector(sel).textContent;
const opacity = (el, sel) => Number(el.querySelector(sel).style.opacity);

test('the stage writes the card as given', () => {
  setupDom();
  const { el, draw } = buildStage(card, 'ko');
  draw(2);
  assert.ok(el.classList.contains('shorts-stage'));
  assert.equal(el.lang, 'ko');
  assert.equal(text(el, '.shorts-q small'), '상담사 · 근태와 스케줄');
  assert.equal(text(el, '.shorts-q p'), '어떻게 할까요?');
  const opts = [...el.querySelectorAll('.shorts-opt')];
  assert.deepEqual(opts.map((o) => o.dataset.n), ['1', '2', '3']);
  assert.deepEqual(opts.map((o) => o.querySelector('.shorts-opt-text').textContent), card.options);
  assert.deepEqual(opts.map((o) => o.querySelector('i').textContent), ['1', '2', '3']);
  assert.ok(opts.every((o) => !o.dataset.state));
  assert.equal(text(el, '.shorts-pill'), '10초 퀴즈');
  assert.equal(opacity(el, '.shorts-q'), 1);
  assert.equal(opacity(el, '.shorts-count'), 0);
  assert.equal(opacity(el, '.shorts-why'), 0);
  assert.equal(opacity(el, '.shorts-end'), 0);
});

test('the countdown shows 3, 2, 1', () => {
  setupDom();
  const { el, draw } = buildStage(card, 'ko');
  draw(3.6); assert.equal(text(el, '.shorts-num'), '3');
  draw(4.5); assert.equal(text(el, '.shorts-num'), '2');
  assert.ok(opacity(el, '.shorts-count') > 0.9);
  assert.equal(text(el, '.shorts-count em'), '정답은?');
  draw(5.9); assert.equal(text(el, '.shorts-num'), '1');
});

test('at the reveal only the right option is marked, and the reason shows', () => {
  setupDom();
  const { el, draw } = buildStage(card, 'ko');
  draw(7.5);
  const opts = [...el.querySelectorAll('.shorts-opt')];
  assert.deepEqual(opts.map((o) => o.dataset.state), ['dim', 'right', 'dim']);
  assert.equal(opts[1].querySelector('i').textContent, '✓');
  assert.equal(text(el, '.shorts-why small'), '정답 2번');
  assert.equal(text(el, '.shorts-why p'), '휴식도 스케줄의 일부입니다.');
  assert.equal(opacity(el, '.shorts-why'), 1);
  assert.equal(opacity(el, '.shorts-count'), 0);
});

test('drawing an earlier second again undoes the reveal', () => {
  setupDom();
  const { el, draw } = buildStage(card, 'ko');
  draw(7.5);
  draw(2);
  const opts = [...el.querySelectorAll('.shorts-opt')];
  assert.ok(opts.every((o) => !o.dataset.state));
  assert.equal(opts[1].querySelector('i').textContent, '2');
});

test('the last second is the brand; English has no small line', () => {
  setupDom();
  const ko = buildStage(card, 'ko');
  ko.draw(9.5);
  assert.equal(opacity(ko.el, '.shorts-end'), 1);
  assert.equal(text(ko.el, '.shorts-end b'), 'CX 2회차');
  assert.equal(text(ko.el, '.shorts-end span'), 'CX Replay');
  const en = buildStage(enCard, 'en');
  en.draw(7.5);
  assert.equal(en.el.lang, 'en');
  assert.equal(text(en.el, '.shorts-end b'), 'CX Replay');
  assert.equal(en.el.querySelector('.shorts-end span'), null);
  assert.equal(text(en.el, '.shorts-why small'), 'Answer: 2');
  assert.equal(text(en.el, '.shorts-pill'), '10-second quiz');
  assert.ok(!/[가-힣]/.test(en.el.textContent));
});

test('the bar follows the clock', () => {
  setupDom();
  const { el, draw } = buildStage(card, 'ko');
  draw(5);
  assert.equal(el.querySelector('.shorts-bar').style.width, '50%');
});
