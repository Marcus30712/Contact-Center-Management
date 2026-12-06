// Miso's Excel practice, case files on screen (2026-12-06): who sees the case,
// when it opens, the briefing, the level label and running score, the bonus
// for managers, and the result with the saved best score.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { setupDom, click } from './dom.js';
import { fakeStorage } from './helpers.js';
import { renderExcel, newExcelView } from '../../excel/render.js';
import { EXCEL_UI as UI, EXCEL_LESSONS } from '../../excel/data.js';
import { EXCEL_ADVANCED } from '../../excel/advanced.js';
import { CASE_UI, CASE_SHEETS, EXCEL_CASES, CASE_FEEDBACK } from '../../excel/cases.js';
import { caseQuestions, loadProgress, saveProgress } from '../../excel/engine.js';

const CASE = EXCEL_CASES[0];
const AM = { cases: true, bonus: false, role: 'am' };
const OM = { cases: true, bonus: true, role: 'om' };
const TL = { role: 'tl' };
const ALL_LESSONS = [...EXCEL_LESSONS, ...EXCEL_ADVANCED].map((l) => l.id);
const Q = (short) => caseQuestions(CASE, { bonus: true }).find((x) => x.q.id === `${CASE.id}/${short}`).q;

function page(opts, { storage = fakeStorage(), route = '', lang = 'ko', lessonsDone = true } = {}) {
  if (lessonsDone) saveProgress(storage, { ...loadProgress(storage), completed: ALL_LESSONS });
  const { root } = setupDom();
  const view = newExcelView();
  const p = { root, view, storage, route, lang, opts };
  p.draw = (r = p.route, l = p.lang, o = p.opts) => { p.route = r; p.lang = l; p.opts = o; renderExcel(root, l, storage, r, view, o); };
  p.draw();
  return p;
}
const text = (p, sel) => p.root.querySelector(sel)?.textContent ?? '';
const has = (p, sel) => p.root.querySelector(sel) !== null;
const start = (p) => { p.draw(CASE.id); click(p.root.querySelector('[data-start]')); };
const next = (p) => click(p.root.querySelector('[data-next]'));

function answerRight(p, q, lang = 'ko') {
  const r = p.root;
  if (q.type === 'choice') click(r.querySelector(`[data-option="${q.answer}"]`));
  if (q.type === 'blank') click(r.querySelector(`[data-chip="${q.answer}"]`));
  if (q.type === 'build') {
    const used = new Set();
    for (const w of q.cards[lang]) {
      const btn = [...r.querySelectorAll('[data-bank] [data-card]')].find((b) => b.textContent === w && !b.disabled && !used.has(b));
      used.add(btn);
      click(btn);
    }
    click(r.querySelector('[data-check]'));
  }
  if (q.type === 'cell') {
    click(r.querySelector(`td[data-cell="${q.answer}"]`));
    click(r.querySelector('[data-check]'));
  }
}
function answerWrong(p, q) {
  const r = p.root;
  if (q.type === 'choice') click(r.querySelector(`[data-option="${q.answer === 0 ? 1 : 0}"]`));
  if (q.type === 'blank') click(r.querySelector(`[data-chip="${q.answer === 0 ? 1 : 0}"]`));
  if (q.type === 'build') { click(r.querySelector('[data-bank] [data-card]')); click(r.querySelector('[data-check]')); }
  if (q.type === 'cell') { click(r.querySelector('td[data-cell="A2"]')); click(r.querySelector('[data-check]')); }
}
// Answers every question right, except the ids in `miss` (wrong first, then retried right).
function run(p, { bonus, miss = [], stopBefore = null }) {
  for (const { q } of caseQuestions(CASE, { bonus })) {
    if (q.id === stopBefore) return;
    if (miss.includes(q.id)) { answerWrong(p, q); click(p.root.querySelector('[data-retry]')); }
    answerRight(p, q, p.lang);
    next(p);
  }
}

test('team leaders and people without a role see no case section', () => {
  for (const opts of [TL, {}, { role: 'agent', advanced: false }]) {
    const p = page(opts);
    assert.equal(has(p, '[data-cases]'), false, JSON.stringify(opts));
  }
  // The lessons in an assistant manager's list read the same as without the case file.
  const lessons = (p) => [...p.root.querySelectorAll('[data-lesson]')].map((li) => li.textContent);
  assert.deepEqual(lessons(page(AM)), lessons(page({ role: 'am' })));
  assert.equal(lessons(page(AM)).length, 16);
});

test('the case is locked until the advanced lessons are finished', () => {
  const s = fakeStorage();
  saveProgress(s, { ...loadProgress(s), completed: ALL_LESSONS.slice(0, -1) });
  let p = page(AM, { storage: s, lessonsDone: false });
  const section = p.root.querySelector('[data-cases]');
  assert.equal(section.querySelector('h2').textContent, CASE_UI.caseHeading.ko);
  assert.ok(section.textContent.includes(CASE_UI.caseNote.ko));
  let item = p.root.querySelector(`li[data-case="${CASE.id}"]`);
  assert.equal(item.querySelector('a'), null);
  assert.ok(item.textContent.includes(CASE.title.ko));
  assert.ok(item.textContent.includes(CASE_UI.caseLocked.ko));
  p = page(AM, { storage: s });
  item = p.root.querySelector(`li[data-case="${CASE.id}"]`);
  assert.ok(item.querySelector(`a[href="#${CASE.id}"]`));
  assert.ok(!item.textContent.includes(CASE_UI.caseLocked.ko));
  assert.equal(has(p, '[data-case-best]'), false);
});

test('opening #case-1 without the right role or before it opens shows the list', () => {
  for (const [opts, lessonsDone] of [[TL, true], [{}, true], [AM, false], [OM, false]]) {
    const p = page(opts, { route: CASE.id, lessonsDone });
    assert.equal(text(p, 'h1'), UI.title.ko, JSON.stringify(opts));
    assert.equal(has(p, '[data-start]'), false);
  }
});

test('the briefing shows the three cards, the scoring rule and the 12-row table', () => {
  for (const lang of ['ko', 'en']) {
    const p = page(AM, { route: CASE.id, lang });
    assert.equal(text(p, 'h1'), CASE.title[lang]);
    assert.deepEqual([...p.root.querySelectorAll('[data-explain-card]')].map((e) => e.textContent), CASE.briefing.map((b) => b[lang]));
    assert.equal(text(p, '[data-score-rule]'), CASE_UI.scoreRule[lang]);
    assert.equal(text(p, 'figcaption'), CASE_SHEETS[CASE.id][lang].title);
    assert.equal(text(p, 'td[data-cell="G13"]'), '3');
    assert.equal(p.root.querySelectorAll('tbody tr').length, 13);
    assert.equal(text(p, '[data-start]'), CASE_UI.caseStart[lang]);
  }
});

test('an assistant manager works ten questions and sees 1,000 as the full score', () => {
  const p = page(AM);
  start(p);
  run(p, { bonus: false });
  assert.ok(has(p, '[data-done]'));
  assert.equal(text(p, '[data-case-result]'), '1000점 / 1000점');
  assert.deepEqual([1, 2, 3, 4, 5].map((n) => /(\d+) \/ (\d+)$/.exec(text(p, `[data-level-score="${n}"]`)).slice(1).map(Number)),
    [[80, 80], [120, 120], [200, 200], [240, 240], [360, 360]]);
  assert.ok(text(p, '[data-level-score="1"]').includes(CASE.levels[0].title.ko));
  assert.equal(has(p, '[data-level-score="bonus"]'), false);
  assert.equal(has(p, '[data-bonus-intro]'), false);
  assert.ok(p.root.textContent.includes(CASE_UI.caseDone.ko));
  assert.deepEqual(loadProgress(p.storage).cases, { [CASE.id]: { best: 1000, bonusBest: 0 } });
  // Back on the list, the best score shows.
  p.draw('');
  assert.equal(text(p, '[data-case-best]'), '✓ 내 최고 점수 1000점 / 1000점');
});

test('a manager gets the bonus intro and two more questions, out of 1,250', () => {
  const p = page(OM);
  start(p);
  run(p, { bonus: true, stopBefore: `${CASE.id}/B-1` });
  assert.equal(text(p, '[data-level]'), '보너스 · 문제 11 / 12');
  assert.equal(text(p, '[data-bonus-intro]'), CASE_UI.bonusIntro.ko);
  answerRight(p, Q('B-1'));
  next(p);
  assert.equal(has(p, '[data-bonus-intro]'), false);
  answerRight(p, Q('B-2'));
  next(p);
  assert.equal(text(p, '[data-case-result]'), '1250점 / 1250점');
  assert.match(text(p, '[data-level-score="bonus"]'), /250 \/ 250$/);
  assert.deepEqual(loadProgress(p.storage).cases, { [CASE.id]: { best: 1000, bonusBest: 250 } });
  p.draw('');
  assert.equal(text(p, '[data-case-best]'), '✓ 내 최고 점수 1250점 / 1250점');
});

test('a manager who leaves during the bonus still has the case finished', () => {
  const p = page(OM);
  start(p);
  run(p, { bonus: true, stopBefore: `${CASE.id}/B-1` });
  assert.deepEqual(loadProgress(p.storage).cases, { [CASE.id]: { best: 1000, bonusBest: 0 } });
});

test('a first miss scores nothing for that question even after a retry', () => {
  const p = page(AM);
  start(p);
  run(p, { bonus: false, miss: [`${CASE.id}/3-1`] });
  assert.equal(text(p, '[data-case-result]'), '900점 / 1000점');
  assert.match(text(p, '[data-level-score="3"]'), /100 \/ 200$/);
  assert.equal(loadProgress(p.storage).cases[CASE.id].best, 900);
});

test('the level label and running score follow the questions', () => {
  const p = page(AM);
  start(p);
  assert.equal(text(p, '[data-level]'), '레벨 1 / 5 · 문제 1 / 10');
  assert.equal(text(p, '[data-score-now]'), CASE_UI.scoreNow.ko.replace('{score}', '0'));
  run(p, { bonus: false, stopBefore: `${CASE.id}/3-1` });
  assert.equal(text(p, '[data-level]'), '레벨 3 / 5 · 문제 5 / 10');
  assert.equal(text(p, '[data-score-now]'), '지금까지 200점');
  assert.equal(text(p, '[data-prompt]'), Q('3-1').prompt.ko);
});

test('switching to assistant manager after a manager run shows the best out of 1,000', () => {
  const s = fakeStorage();
  const om = page(OM, { storage: s });
  start(om);
  run(om, { bonus: true });
  const am = page(AM, { storage: s });
  assert.equal(text(am, '[data-case-best]'), '✓ 내 최고 점수 1000점 / 1000점');
  // A weaker run as an assistant manager changes neither best.
  start(am);
  run(am, { bonus: false, miss: [`${CASE.id}/5-2`] });
  assert.equal(text(am, '[data-case-result]'), '820점 / 1000점');
  assert.deepEqual(loadProgress(s).cases, { [CASE.id]: { best: 1000, bonusBest: 250 } });
});

test('a graded case answer is regraded on the case table after a language switch', () => {
  const p = page(AM);
  start(p);
  run(p, { bonus: false, stopBefore: `${CASE.id}/2-1` });
  answerRight(p, Q('2-1'));
  assert.ok(text(p, '[data-result]').includes('6900'));
  p.draw(CASE.id, 'en');
  assert.ok(has(p, '.ex-chip.is-correct'));
  assert.ok(has(p, '.ex-feedback.is-correct'));
  assert.ok(text(p, '[data-result]').includes('6900'));
  assert.equal(text(p, '[data-template]'), Q('2-1').template.en);
  assert.equal(text(p, 'td[data-cell="B4"]'), 'Team C');
  assert.equal(text(p, '[data-level]'), 'Level 2 of 5 · Question 3 of 10');
  // A build placed in Korean is regraded in English too.
  next(p);
  answerRight(p, Q('2-2'), 'en');
  p.draw(CASE.id, 'ko');
  assert.ok(has(p, '.ex-feedback.is-correct'));
});

test('wrong picks in a case show their own feedback line', () => {
  const p = page(AM);
  start(p);
  run(p, { bonus: false, stopBefore: `${CASE.id}/1-2` });
  const q = Q('1-2');
  const wrong = q.answer === 0 ? 1 : 0;
  click(p.root.querySelector(`[data-option="${wrong}"]`));
  assert.equal(text(p, '[data-feedback]'), CASE_FEEDBACK[q.id][wrong].ko);
  assert.ok(text(p, '[data-explanation]').includes(q.explanation.ko));
});

test('lessons still use the team table and their own screens', () => {
  const p = page(AM, { route: 'lesson-12' });
  assert.equal(p.root.querySelectorAll('tbody tr').length, 9);
  assert.equal(has(p, '[data-score-rule]'), false);
  click(p.root.querySelector('[data-start]'));
  assert.equal(has(p, '[data-level]'), false);
  assert.equal(has(p, '[data-score-now]'), false);
});

// Final review (2026-12-06): the page keeps its place between redraws, and the
// role can change under it (role picker, then Back; or Settings in another tab).
test('a role change in the middle of a case starts the case again instead of breaking', () => {
  const p = page(OM);
  start(p);
  run(p, { bonus: true, stopBefore: `${CASE.id}/B-1` });
  assert.equal(text(p, '[data-level]'), '보너스 · 문제 11 / 12');
  // Now an assistant manager: the bonus question no longer exists.
  assert.doesNotThrow(() => p.draw(CASE.id, 'ko', AM));
  assert.ok(has(p, '[data-start]'), 'back at the briefing');
  assert.equal(has(p, '[data-bonus-intro]'), false);
  // The other way: an assistant manager's result is not redrawn as a manager's.
  click(p.root.querySelector('[data-start]'));
  run(p, { bonus: false });
  assert.equal(text(p, '[data-case-result]'), '1000점 / 1000점');
  p.draw(CASE.id, 'ko', OM);
  assert.equal(has(p, '[data-case-result]'), false);
  assert.ok(has(p, '[data-start]'));
  // A language switch alone keeps the place.
  click(p.root.querySelector('[data-start]'));
  run(p, { bonus: true, stopBefore: `${CASE.id}/3-1` });
  p.draw(CASE.id, 'en', OM);
  assert.equal(text(p, '[data-level]'), 'Level 3 of 5 · Question 5 of 12');
});

// Polish after the final review (2026-12-06).
test('a manager who only finished as an assistant manager sees the best out of 1,250', () => {
  const s = fakeStorage();
  const am = page(AM, { storage: s });
  start(am);
  run(am, { bonus: false });
  const om = page(OM, { storage: s });
  assert.equal(text(om, '[data-case-best]'), '✓ 내 최고 점수 1000점 / 1250점');
  om.draw('', 'en');
  assert.equal(text(om, '[data-case-best]'), '✓ My best score: 1000 of 1250 points');
});

test('the two questions of a level read differently, so a screen reader can tell them apart', () => {
  const p = page(AM);
  start(p);
  const first = text(p, '[data-level]');
  answerRight(p, Q('1-1'));
  next(p);
  assert.equal(first, '레벨 1 / 5 · 문제 1 / 10');
  assert.equal(text(p, '[data-level]'), '레벨 1 / 5 · 문제 2 / 10');
});

test('the result lists the level scores under a heading', () => {
  const p = page(AM);
  start(p);
  run(p, { bonus: false });
  assert.equal(text(p, '[data-summary] h2'), CASE_UI.levelScores.ko);
  p.draw(CASE.id, 'en');
  assert.equal(text(p, '[data-summary] h2'), CASE_UI.levelScores.en);
});

test('finishing the advanced lessons points an assistant manager at the case file', () => {
  const intro = (p) => text(p, '.ex-intro p');
  // Before the case is done: the intro and a button on the case lead there.
  const p = page(AM);
  assert.equal(intro(p), CASE_UI.caseNext.ko);
  const go = p.root.querySelector(`li[data-case="${CASE.id}"] a.ex-go`);
  assert.equal(go.getAttribute('href'), `#${CASE.id}`);
  assert.equal(go.textContent, CASE_UI.caseStart.ko);
  assert.ok(p.root.querySelector(`li[data-case="${CASE.id}"]`).classList.contains('is-next'));
  // The last advanced lesson's summary says the same.
  p.draw('lesson-16');
  click(p.root.querySelector('[data-start]'));
  for (const q of EXCEL_ADVANCED[4].questions) { answerRight(p, q); next(p); }
  assert.ok(text(p, '[data-done]').includes(CASE_UI.caseNext.ko));
  // A team leader's wording is unchanged, on the list and on the summary.
  const tl = page(TL);
  assert.notEqual(intro(tl), CASE_UI.caseNext.ko);
  assert.ok(!tl.root.textContent.includes(CASE_UI.caseNext.ko));
  tl.draw('lesson-16');
  click(tl.root.querySelector('[data-start]'));
  for (const q of EXCEL_ADVANCED[4].questions) { answerRight(tl, q); next(tl); }
  assert.ok(!text(tl, '[data-done]').includes(CASE_UI.caseNext.ko));
  // Once the case is done, the pointer goes away.
  start(p);
  run(p, { bonus: false });
  p.draw('');
  assert.notEqual(intro(p), CASE_UI.caseNext.ko);
  assert.equal(p.root.querySelector(`li[data-case="${CASE.id}"] a.ex-go`), null);
  // Still locked: no pointer either.
  const locked = page(AM, { lessonsDone: false });
  assert.notEqual(intro(locked), CASE_UI.caseNext.ko);
  assert.equal(locked.root.querySelector('a.ex-go[href^="#case"]'), null);
});

test('the right option of a case question is never the single longest', () => {
  for (const { q } of caseQuestions(CASE, { bonus: true })) {
    if (q.type !== 'choice') continue;
    for (const lang of ['ko', 'en']) {
      const lengths = q.options.map((o) => o[lang].length);
      const longest = Math.max(...lengths);
      assert.ok(!(lengths[q.answer] === longest && lengths.filter((n) => n === longest).length === 1), `${lang} ${q.id}: ${q.options[q.answer][lang]}`);
    }
  }
});
