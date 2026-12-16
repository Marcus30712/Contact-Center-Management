// 10-second shorts (2026-12-17): which checkpoint questions fit a 10-second
// card, and what the card shows at each moment.
import test from 'node:test';
import assert from 'node:assert/strict';
import { LIMITS, DURATION, FPS, TIMES, cardOf, fits, allCards, pick, stateAt } from '../../shorts/model.js';
import { COURSE_INFO } from '../../shared/courses.js';
import { orderedOptions } from '../../shared/option-order.js';
import { castOf, roleText } from '../../shared/cast.js';

const tx = (ko, en) => ({ ko, en });
const of = (n, ch = '가') => ch.repeat(n);
function question({ prompt = tx('질문', 'Question'), options, why = tx('이유', 'Why'), answer = 'b', id = 'q1' } = {}) {
  const opts = options ?? ['a', 'b', 'c'].map((k) => ({ id: k, text: tx(`보기 ${k}`, `Option ${k}`) }));
  return { id, prompt, options: opts, answer, explanation: why };
}
const lesson = (qs, extra = {}) => ({ id: 'l1', title: tx('레슨 제목', 'Lesson title'), steps: [], checkpoint: qs, ...extra });
const courses = (qs, extra) => ({ agent: { lessons: [lesson(qs, extra)] } });

test('the numbers the design fixes', () => {
  assert.deepEqual(LIMITS, { ko: { prompt: 45, option: 32, why: 40 }, en: { prompt: 90, option: 64, why: 80 } });
  assert.equal(DURATION, 10);
  assert.equal(FPS, 30);
  assert.deepEqual(TIMES, { prompt: 0.1, options: [0.7, 1.05, 1.4], countStart: 3.4, reveal: 6.4, why: 6.7, end: 9.0 });
});

test('fits: exactly three options', () => {
  const two = question({ options: [{ id: 'a', text: tx('가', 'a') }, { id: 'b', text: tx('나', 'b') }] });
  const four = question({ options: ['a', 'b', 'c', 'd'].map((k) => ({ id: k, text: tx(k, k) })) });
  assert.equal(allCards(courses([two, four, question()]), 'ko').length, 1);
});

test('fits: at the limit passes, one over fails', () => {
  const count = (q, lang) => allCards(courses([q]), lang).length;
  const opts = (n, ch, lang) => ['a', 'b', 'c'].map((k) => ({ id: k, text: lang === 'ko' ? tx(of(n, ch), 'x') : tx('가', of(n, ch)) }));
  assert.equal(count(question({ prompt: tx(of(45), 'x') }), 'ko'), 1);
  assert.equal(count(question({ prompt: tx(of(46), 'x') }), 'ko'), 0);
  assert.equal(count(question({ options: opts(32, '가', 'ko') }), 'ko'), 1);
  assert.equal(count(question({ options: opts(33, '가', 'ko') }), 'ko'), 0);
  assert.equal(count(question({ why: tx(of(40), 'x') }), 'ko'), 1);
  assert.equal(count(question({ why: tx(of(41), 'x') }), 'ko'), 0);
  assert.equal(count(question({ prompt: tx('가', of(90, 'a')) }), 'en'), 1);
  assert.equal(count(question({ prompt: tx('가', of(91, 'a')) }), 'en'), 0);
  assert.equal(count(question({ options: opts(64, 'a', 'en') }), 'en'), 1);
  assert.equal(count(question({ options: opts(65, 'a', 'en') }), 'en'), 0);
  assert.equal(count(question({ why: tx('가', of(80, 'a')) }), 'en'), 1);
  assert.equal(count(question({ why: tx('가', of(81, 'a')) }), 'en'), 0);
});

test('judges each language on its own', () => {
  const q = question({ prompt: tx('짧은 질문', of(91, 'a')) });
  assert.equal(allCards(courses([q]), 'ko').length, 1);
  assert.equal(allCards(courses([q]), 'en').length, 0);
  const noEnglish = question({ prompt: { ko: '영어가 없는 질문' } });
  assert.equal(allCards(courses([noEnglish]), 'en').length, 0);
});

test('fits measures the shown text: a name becomes the role', () => {
  // "지민이" (3) becomes "상담사가" (4): 44 + 3 = 47 raw, 44 + 4 = 48 shown.
  const steps = [{ caption: tx('지민은 상담사입니다.', 'Jimin is an agent.') }];
  const q = question({ prompt: tx('지민이 아침에 열이 나서 출근하기 어렵습니다.', 'Jimin wakes up with a fever.') });
  const [card] = allCards(courses([q], { steps }), 'ko');
  assert.ok(!card.prompt.includes('지민'), card.prompt);
  assert.ok(card.prompt.startsWith('상담사가'), card.prompt);
  const long = question({ prompt: tx(`지민이 ${of(41)}`, 'x') }); // shown: 4 + 1 + 41 = 46
  assert.equal(allCards(courses([long], { steps }), 'ko').length, 0);
});

test('a card carries its course, role, lesson title and id', () => {
  const [card] = allCards(courses([question()]), 'ko');
  assert.equal(card.id, 'agent:q1');
  assert.equal(card.courseId, 'agent');
  assert.equal(card.role, '상담사');
  assert.equal(card.lessonTitle, '레슨 제목');
  assert.equal(allCards(courses([question()]), 'en')[0].role, 'Agent');
});

test('answer number follows the shown order, on every real question', () => {
  let seen = 0;
  for (const [courseId, info] of Object.entries(COURSE_INFO)) {
    for (const l of info.lessons) {
      for (const q of l.checkpoint ?? []) {
        if (q.options.length !== 3) continue;
        const card = cardOf(courseId, l, q, 'ko');
        const shown = orderedOptions(q);
        assert.equal(shown[card.answer - 1].id, q.answer, card.id);
        assert.deepEqual(card.options, shown.map((o) => roleText(o.text.ko, 'ko', castOf(l))), card.id);
        seen += 1;
      }
    }
  }
  assert.ok(seen > 100, `only ${seen} questions seen`);
});

test('pick: same rand, same card; an empty list gives null', () => {
  const list = [{ id: 'a' }, { id: 'b' }, { id: 'c' }];
  assert.equal(pick(list, () => 0).id, 'a');
  assert.equal(pick(list, () => 0.5).id, 'b');
  assert.equal(pick(list, () => 0.999).id, 'c');
  assert.equal(pick([], () => 0.5), null);
});

test('stateAt boundaries', () => {
  assert.equal(stateAt(0).prompt, 0);
  assert.equal(stateAt(0.55).prompt, 1);
  assert.deepEqual(stateAt(0.69).options, [0, 0, 0]);
  assert.deepEqual(stateAt(1.85).options, [1, 1, 1]);
  assert.equal(stateAt(3.39).count, null);
  assert.equal(stateAt(3.4).count, 3);
  assert.equal(stateAt(4.4).count, 2);
  assert.equal(stateAt(5.4).count, 1);
  assert.equal(stateAt(6.39).count, 1);
  assert.equal(stateAt(6.4).count, null);
  assert.equal(stateAt(6.39).revealed, false);
  assert.equal(stateAt(6.4).revealed, true);
  assert.equal(stateAt(6.69).why, 0);
  assert.equal(stateAt(8.5).why, 1);
  assert.equal(stateAt(8.5).end, 0);
  assert.equal(stateAt(9.35).end, 1);
  assert.equal(stateAt(5).progress, 0.5);
  assert.deepEqual(stateAt(-1), stateAt(0));
  assert.deepEqual(stateAt(11), stateAt(10));
});

test('real courses: at least one card per language', () => {
  const ko = allCards(COURSE_INFO, 'ko');
  const en = allCards(COURSE_INFO, 'en');
  console.log(`shorts cards: ko ${ko.length}, en ${en.length}`);
  assert.ok(ko.length >= 1);
  assert.ok(en.length >= 1);
  assert.equal(new Set(ko.map((c) => c.id)).size, ko.length, 'card ids are unique');
  for (const card of ko) assert.ok(fits(card, 'ko'));
});
