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
import { caseQuestions, casesForRole, loadProgress, saveProgress } from '../../excel/engine.js';

const CASE = EXCEL_CASES[0];
// What each role is shown: an assistant manager four cases, a manager all seven.
const AM_CASES = casesForRole('am');
const OM_ONLY = EXCEL_CASES.filter((c) => !c.roles.includes('am'));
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
const start = (p, c = CASE) => { p.draw(c.id); click(p.root.querySelector('[data-start]')); };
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
function run(p, { bonus, miss = [], stopBefore = null, c = CASE }) {
  for (const { q } of caseQuestions(c, { bonus })) {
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
  // Once this case is done, its own button goes away.
  start(p);
  run(p, { bonus: false });
  p.draw('');
  assert.equal(p.root.querySelector(`li[data-case="${CASE.id}"] a.ex-go`), null);
  // Still locked: no pointer either.
  const locked = page(AM, { lessonsDone: false });
  assert.notEqual(intro(locked), CASE_UI.caseNext.ko);
  assert.equal(locked.root.querySelector('a.ex-go[href^="#case"]'), null);
});

test('the right option of a case question is never the single longest', () => {
  for (const { q } of EXCEL_CASES.flatMap((c) => caseQuestions(c, { bonus: true }))) {
    if (q.type !== 'choice') continue;
    for (const lang of ['ko', 'en']) {
      const lengths = q.options.map((o) => o[lang].length);
      const longest = Math.max(...lengths);
      assert.ok(!(lengths[q.answer] === longest && lengths.filter((n) => n === longest).length === 1), `${lang} ${q.id}: ${q.options[q.answer][lang]}`);
    }
  }
});

// 2026-12-06: cases 2 to 4.
test('the list shows the four cases, all open once the advanced lessons are done', () => {
  const locked = page(AM, { lessonsDone: false });
  const items = (p) => [...p.root.querySelectorAll('[data-cases] li[data-case]')];
  assert.equal(AM_CASES.length, 4);
  assert.deepEqual(items(locked).map((li) => li.getAttribute('data-case')), AM_CASES.map((c) => c.id));
  assert.ok(items(locked).every((li) => !li.querySelector('a') && li.textContent.includes(CASE_UI.caseLocked.ko)));
  const open = page(AM);
  assert.deepEqual(items(open).map((li) => li.querySelector('a').getAttribute('href')), AM_CASES.map((c) => `#${c.id}`));
  assert.deepEqual(items(open).map((li) => li.querySelector('a').textContent), AM_CASES.map((c) => c.title.ko));
  open.draw('', 'en');
  assert.deepEqual(items(open).map((li) => li.querySelector('a').textContent), AM_CASES.map((c) => c.title.en));
});

test('the pointer moves to the next case not yet worked, and goes away after the last', () => {
  const p = page(AM);
  const pointer = () => p.root.querySelector('[data-cases] a.ex-go')?.getAttribute('href') ?? null;
  const intro = () => text(p, '.ex-intro p');
  AM_CASES.forEach((c, i) => {
    p.draw('');
    assert.equal(pointer(), `#${c.id}`, `before ${c.id}`);
    assert.equal(p.root.querySelectorAll('[data-cases] a.ex-go').length, 1);
    assert.equal(intro(), CASE_UI.caseNext.ko);
    start(p, c);
    run(p, { bonus: false, c });
    assert.equal(text(p, '[data-case-result]'), '1000점 / 1000점', c.id);
    assert.equal(p.root.querySelectorAll('[data-level-score]').length, 5);
    assert.ok(p.root.textContent.includes(CASE_UI.caseDone.ko));
    assert.equal(Object.keys(loadProgress(p.storage).cases).length, i + 1);
  });
  p.draw('');
  assert.equal(pointer(), null);
  assert.notEqual(intro(), CASE_UI.caseNext.ko);
  assert.equal(p.root.querySelectorAll('[data-case-best]').length, 4);
});

test('someone who had only finished case 1 keeps that best score and sees the new cases open', () => {
  const s = fakeStorage();
  saveProgress(s, { completed: ALL_LESSONS, scores: {}, cases: { 'case-1': { best: 900, bonusBest: 125 } } });
  const am = page(AM, { storage: s, lessonsDone: false });
  assert.equal(text(am, 'li[data-case="case-1"] [data-case-best]'), '✓ 내 최고 점수 900점 / 1000점');
  for (const id of ['case-2', 'case-3', 'case-4']) {
    assert.ok(am.root.querySelector(`li[data-case="${id}"] a[href="#${id}"]`), id);
    assert.equal(am.root.querySelector(`li[data-case="${id}"] [data-case-best]`), null, id);
  }
  assert.equal(am.root.querySelector('[data-cases] a.ex-go').getAttribute('href'), '#case-2');
  const om = page(OM, { storage: s, lessonsDone: false });
  assert.equal(text(om, 'li[data-case="case-1"] [data-case-best]'), '✓ 내 최고 점수 1025점 / 1250점');
  // Working case 2 leaves case 1's record alone.
  start(am, EXCEL_CASES[1]);
  run(am, { bonus: false, c: EXCEL_CASES[1] });
  assert.deepEqual(loadProgress(s).cases, { 'case-1': { best: 900, bonusBest: 125 }, 'case-2': { best: 1000, bonusBest: 0 } });
});

test('a case with a shorter table draws only its own rows', () => {
  const c = EXCEL_CASES[1];
  for (const lang of ['ko', 'en']) {
    const p = page(AM, { route: c.id, lang });
    assert.equal(text(p, 'figcaption'), CASE_SHEETS[c.id][lang].title);
    assert.equal(p.root.querySelectorAll('tbody tr').length, 10);
    assert.equal(p.root.querySelector('td[data-cell="A11"]'), null);
    assert.equal(text(p, 'td[data-cell="G10"]'), '16');
    click(p.root.querySelector('[data-start]'));
    const q = caseQuestions(c)[0].q;
    assert.equal(q.type, 'cell');
    assert.equal(p.root.querySelectorAll('tbody tr').length, 10);
    answerRight(p, q, lang);
    assert.ok(has(p, '.ex-feedback.is-correct'), lang);
  }
});

test('moving to another case in the middle of one starts that case fresh', () => {
  const [one, two] = EXCEL_CASES;
  const p = page(AM);
  start(p, one);
  run(p, { bonus: false, c: one, stopBefore: `${one.id}/3-1` });
  assert.equal(text(p, '[data-score-now]'), '지금까지 200점');
  p.draw(two.id);
  assert.equal(text(p, 'h1'), two.title.ko);
  assert.ok(has(p, '[data-start]'), 'case 2 opens at its briefing');
  click(p.root.querySelector('[data-start]'));
  assert.equal(text(p, '[data-level]'), '레벨 1 / 5 · 문제 1 / 10');
  assert.equal(text(p, '[data-score-now]'), '지금까지 0점');
  assert.equal(text(p, '[data-prompt]'), caseQuestions(two)[0].q.prompt.ko);
  run(p, { bonus: false, c: two });
  assert.equal(text(p, '[data-case-result]'), '1000점 / 1000점');
  // Nothing from the half-worked case 1 was saved, and case 2's score is its own.
  assert.deepEqual(loadProgress(p.storage).cases, { [two.id]: { best: 1000, bonusBest: 0 } });
});

test('every case can be worked to a full score by a manager, in both languages', () => {
  for (const lang of ['ko', 'en']) {
    const p = page(OM, { lang });
    for (const c of EXCEL_CASES) {
      p.draw(c.id);
      assert.equal(p.root.querySelectorAll('[data-explain-card]').length, 3, c.id);
      click(p.root.querySelector('[data-start]'));
      run(p, { bonus: true, c });
      assert.equal(text(p, '[data-case-result]'), lang === 'ko' ? '1250점 / 1250점' : '1250 of 1250 points', `${lang} ${c.id}`);
      assert.match(text(p, '[data-level-score="bonus"]'), /250 \/ 250$/);
    }
    assert.deepEqual(Object.values(loadProgress(p.storage).cases), Array(EXCEL_CASES.length).fill({ best: 1000, bonusBest: 250 }));
  }
});

// 2026-12-06: cases 5 to 7 are for managers only.
test('an assistant manager sees four cases and a manager seven, with a tag on the manager-only ones', () => {
  const ids = (p) => [...p.root.querySelectorAll('[data-cases] li[data-case]')].map((li) => li.getAttribute('data-case'));
  const am = page(AM);
  assert.deepEqual(ids(am), ['case-1', 'case-2', 'case-3', 'case-4']);
  assert.equal(am.root.querySelectorAll('[data-manager-only]').length, 0);
  assert.ok(!am.root.textContent.includes(CASE_UI.caseManagerOnly.ko));
  for (const c of OM_ONLY) assert.ok(!am.root.textContent.includes(c.title.ko), c.id);
  const om = page(OM);
  assert.deepEqual(ids(om), EXCEL_CASES.map((c) => c.id));
  assert.equal(OM_ONLY.length, 3);
  for (const c of EXCEL_CASES) {
    const tag = om.root.querySelector(`li[data-case="${c.id}"] [data-manager-only]`);
    assert.equal(tag?.textContent ?? null, OM_ONLY.includes(c) ? CASE_UI.caseManagerOnly.ko : null, c.id);
  }
  om.draw('', 'en');
  assert.equal(text(om, 'li[data-case="case-5"] [data-manager-only]'), CASE_UI.caseManagerOnly.en);
});

test('an assistant manager who opens a manager-only case gets the list', () => {
  for (const c of OM_ONLY) {
    const p = page(AM, { route: c.id });
    assert.equal(text(p, 'h1'), UI.title.ko, c.id);
    assert.equal(has(p, '[data-start]'), false);
  }
  // A manager in the middle of case 5 whose role changes to assistant manager lands on the list too.
  const p = page(OM);
  start(p, OM_ONLY[0]);
  run(p, { bonus: true, c: OM_ONLY[0], stopBefore: `${OM_ONLY[0].id}/3-1` });
  assert.equal(text(p, '[data-level]'), '레벨 3 / 5 · 문제 5 / 12');
  assert.doesNotThrow(() => p.draw(OM_ONLY[0].id, 'ko', AM));
  assert.equal(text(p, 'h1'), UI.title.ko);
  assert.equal(has(p, '[data-prompt]'), false);
  // Back as a manager, the case starts again at its briefing.
  p.draw(OM_ONLY[0].id, 'ko', OM);
  assert.ok(has(p, '[data-start]'));
});

test('an assistant manager is never pointed at a manager-only case', () => {
  const s = fakeStorage();
  saveProgress(s, { completed: ALL_LESSONS, scores: {}, cases: Object.fromEntries(AM_CASES.map((c) => [c.id, { best: 1000, bonusBest: 0 }])) });
  const am = page(AM, { storage: s, lessonsDone: false });
  assert.equal(am.root.querySelector('[data-cases] a.ex-go'), null);
  assert.notEqual(text(am, '.ex-intro p'), CASE_UI.caseNext.ko);
  // The same record as a manager: the first manager-only case is next.
  const om = page(OM, { storage: s, lessonsDone: false });
  assert.equal(om.root.querySelector('[data-cases] a.ex-go').getAttribute('href'), '#case-5');
  assert.equal(text(om, '.ex-intro p'), CASE_UI.caseNext.ko);
  assert.ok(om.root.querySelector('li[data-case="case-5"]').classList.contains('is-next'));
});

test('manager-only records survive a spell as assistant manager', () => {
  const s = fakeStorage();
  const om = page(OM, { storage: s });
  start(om, OM_ONLY[1]);
  run(om, { bonus: true, c: OM_ONLY[1] });
  assert.equal(text(om, '[data-case-result]'), '1250점 / 1250점');
  const am = page(AM, { storage: s, lessonsDone: false });
  assert.equal(am.root.querySelector(`li[data-case="${OM_ONLY[1].id}"]`), null);
  assert.equal(am.root.querySelectorAll('[data-case-best]').length, 0);
  start(am, CASE);
  run(am, { bonus: false });
  assert.deepEqual(loadProgress(s).cases, { [OM_ONLY[1].id]: { best: 1000, bonusBest: 250 }, [CASE.id]: { best: 1000, bonusBest: 0 } });
  const back = page(OM, { storage: s, lessonsDone: false });
  assert.equal(text(back, `li[data-case="${OM_ONLY[1].id}"] [data-case-best]`), '✓ 내 최고 점수 1250점 / 1250점');
  assert.equal(text(back, `li[data-case="${CASE.id}"] [data-case-best]`), '✓ 내 최고 점수 1000점 / 1250점');
});

// Narrow columns must not split a short Korean word over two lines ("매/출", "예/상").
test('a case table keeps its words whole, and lesson tables are left as they were', () => {
  const p = page(OM, { route: 'case-5' });
  assert.ok(p.root.querySelector('figure.ex-sheet').classList.contains('is-case'));
  click(p.root.querySelector('[data-start]'));
  assert.ok(p.root.querySelector('figure.ex-sheet').classList.contains('is-case'));
  p.draw('lesson-12');
  assert.equal(p.root.querySelector('figure.ex-sheet').classList.contains('is-case'), false);
});

// Final review (2026-12-06): a case table may be wider than a narrow phone, so its
// scrolling box can be reached and scrolled from the keyboard and has a name.
test('a case table sits in a named region that the keyboard can scroll', () => {
  for (const lang of ['ko', 'en']) {
    const p = page(OM, { route: 'case-5', lang });
    const box = p.root.querySelector('figure.ex-sheet .ex-sheet-scroll');
    assert.equal(box.getAttribute('tabindex'), '0', lang);
    assert.equal(box.getAttribute('role'), 'region', lang);
    assert.equal(box.getAttribute('aria-label'), CASE_SHEETS['case-5'][lang].title, lang);
  }
  const lesson = page(OM, { route: 'lesson-12' });
  const plain = lesson.root.querySelector('figure.ex-sheet .ex-sheet-scroll');
  assert.equal(plain.hasAttribute('tabindex'), false);
  assert.equal(plain.hasAttribute('role'), false);
});
