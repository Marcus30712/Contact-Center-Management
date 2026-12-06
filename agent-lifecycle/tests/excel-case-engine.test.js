// Miso's Excel practice, case files (2026-12-06): grading on the case's own
// table, points by level, and the saved best scores.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { EXCEL_CASES, CASE_SHEETS } from '../../excel/cases.js';
import { EXCEL_ADVANCED } from '../../excel/advanced.js';
import { EXCEL_LESSONS } from '../../excel/data.js';
import {
  grade, caseQuestions, caseScore, isCaseOpen, finishCase, finishLesson, loadProgress, saveProgress, PROGRESS_KEY, casesForRole,
} from '../../excel/engine.js';
import { fakeStorage } from './helpers.js';

const CASE = EXCEL_CASES[0];
const all = (bonus = true) => caseQuestions(CASE, { bonus });
const Q = (short) => all().find((x) => x.q.id === `${CASE.id}/${short}`).q;
const stored = (value) => { const s = fakeStorage(); s.setItem(PROGRESS_KEY, JSON.stringify(value)); return s; };

test('every case question grades right with its answer and wrong with a decoy', () => {
  assert.equal(EXCEL_CASES.length, 7);
  for (const [c, lang] of EXCEL_CASES.flatMap((x) => [[x, 'ko'], [x, 'en']])) {
    const sheet = CASE_SHEETS[c.id][lang];
    for (const { q } of caseQuestions(c, { bonus: true })) {
      const where = `${lang} ${q.id}`;
      if (q.type === 'choice' || q.type === 'blank') {
        (q.options ?? q.chips).forEach((_, i) => assert.equal(grade(q, i, lang, sheet).correct, i === q.answer, `${where} pick ${i}`));
      }
      if (q.type === 'build') {
        const right = q.cards[lang];
        assert.equal(grade(q, right, lang, sheet).correct, true, where);
        right.forEach((_, i) => {
          const swapped = [...right.slice(0, i), q.decoys[lang][0], ...right.slice(i + 1)];
          assert.equal(grade(q, swapped, lang, sheet).correct, false, `${where} decoy at ${i}`);
        });
      }
      if (q.type === 'cell') {
        assert.equal(grade(q, q.answer, lang, sheet).correct, true, where);
        assert.equal(grade(q, 'A2', lang, sheet).correct, false, where);
      }
    }
  }
});

test('a right fill-in or build reports the value worked out on the case table', () => {
  const ko = CASE_SHEETS[CASE.id].ko;
  assert.equal(grade(Q('2-1'), Q('2-1').answer, 'ko', ko).value, 6900);
  assert.equal(grade(Q('3-1'), Q('3-1').cards.ko, 'ko', ko).value, 318);
  assert.equal(grade(Q('B-2'), Q('B-2').cards.en, 'en', CASE_SHEETS[CASE.id].en).value, 1898);
});

test('a build that only reorders its conditions still counts', () => {
  const q = Q('4-1');
  const swapped = ['IF(', 'AND(', 'E9', '>=', '85', ',', 'D9', '/', 'C9', '<=', '300', ')', ',', '"달성"', ',', '"미달"', ')'];
  assert.equal(grade(q, swapped, 'ko', CASE_SHEETS[CASE.id].ko).correct, true);
});

test('case questions come level by level, with the bonus only when asked', () => {
  assert.deepEqual(all(false).map((x) => x.points), [40, 40, 60, 60, 100, 100, 120, 120, 180, 180]);
  assert.deepEqual(all(false).map((x) => x.level), [1, 1, 2, 2, 3, 3, 4, 4, 5, 5]);
  assert.deepEqual(all(true).map((x) => x.points).slice(10), [125, 125]);
  assert.deepEqual(all(true).map((x) => x.level).slice(10), ['bonus', 'bonus']);
  assert.equal(caseQuestions(CASE).length, 10);
});

test('the score counts first-try answers by level', () => {
  const everything = Object.fromEntries(all().map(({ q }) => [q.id, true]));
  assert.deepEqual(caseScore(CASE, everything), { levels: [80, 120, 200, 240, 360], regular: 1000, bonus: 250 });
  const twoMissed = { ...everything, [`${CASE.id}/3-1`]: false, [`${CASE.id}/B-2`]: false };
  assert.deepEqual(caseScore(CASE, twoMissed), { levels: [80, 120, 100, 240, 360], regular: 900, bonus: 125 });
  assert.deepEqual(caseScore(CASE, {}), { levels: [0, 0, 0, 0, 0], regular: 0, bonus: 0 });
});

test('the case opens once all five advanced lessons are finished', () => {
  const basics = EXCEL_LESSONS.map((l) => l.id);
  const advanced = EXCEL_ADVANCED.map((l) => l.id);
  assert.equal(isCaseOpen({ completed: basics, scores: {}, cases: {} }), false);
  assert.equal(isCaseOpen({ completed: [...basics, ...advanced.slice(0, 4)], scores: {}, cases: {} }), false);
  assert.equal(isCaseOpen({ completed: [...basics, ...advanced], scores: {}, cases: {} }), true);
});

test('finishing keeps the best score, and a run without the bonus keeps the bonus best', () => {
  let p = { completed: ['1'], scores: { 1: 6 }, cases: {} };
  p = finishCase(p, CASE.id, { regular: 820, bonus: 125 });
  assert.deepEqual(p.cases, { [CASE.id]: { best: 820, bonusBest: 125 } });
  p = finishCase(p, CASE.id, { regular: 700 });
  assert.deepEqual(p.cases, { [CASE.id]: { best: 820, bonusBest: 125 } });
  p = finishCase(p, CASE.id, { regular: 1000, bonus: 0 });
  assert.deepEqual(p.cases, { [CASE.id]: { best: 1000, bonusBest: 125 } });
  assert.deepEqual([p.completed, p.scores], [['1'], { 1: 6 }]);
  assert.deepEqual(finishCase({ completed: [], scores: {}, cases: {} }, CASE.id, { regular: 0 }).cases, { [CASE.id]: { best: 0, bonusBest: 0 } });
});

test('old or damaged records still load', () => {
  const base = { completed: ['1', '2'], scores: { 1: 6, 2: 4 } };
  const keeps = (p) => assert.deepEqual([p.completed, p.scores], [['1', '2'], { 1: 6, 2: 4 }]);
  let p = loadProgress(stored(base));
  keeps(p);
  assert.deepEqual(p.cases, {});
  for (const cases of ['x', 7, null, [], { [CASE.id]: { best: 5000 } }, { [CASE.id]: { best: 400.5 } }, { [CASE.id]: { best: -1 } },
    { [CASE.id]: 'done' }, { 'case-9': { best: 100, bonusBest: 0 } }, { [CASE.id]: { best: 100, bonusBest: 300 } }]) {
    p = loadProgress(stored({ ...base, cases }));
    keeps(p);
    assert.deepEqual(p.cases, {}, JSON.stringify(cases));
  }
  p = loadProgress(stored({ ...base, cases: { [CASE.id]: { best: 900 }, 'case-9': { best: 1 } } }));
  assert.deepEqual(p.cases, { [CASE.id]: { best: 900, bonusBest: 0 } });
  p = loadProgress(stored({ ...base, cases: { 'case-4': { best: 10 }, 'case-9': { best: 10 } } }));
  assert.deepEqual(p.cases, { 'case-4': { best: 10, bonusBest: 0 } });
  p = loadProgress(stored({ ...base, cases: { [CASE.id]: { best: 1000, bonusBest: 250 } } }));
  assert.deepEqual(p.cases, { [CASE.id]: { best: 1000, bonusBest: 250 } });
  assert.deepEqual(loadProgress(fakeStorage()).cases, {});
});

test('finishing a lesson keeps case scores, and case scores survive a save and load', () => {
  const s = fakeStorage();
  let p = finishCase(loadProgress(s), CASE.id, { regular: 640, bonus: 250 });
  p = finishLesson(p, '1', 5);
  assert.deepEqual(p.cases, { [CASE.id]: { best: 640, bonusBest: 250 } });
  saveProgress(s, p);
  assert.deepEqual(loadProgress(s), { completed: ['1'], scores: { 1: 5 }, cases: { [CASE.id]: { best: 640, bonusBest: 250 } } });
});

// Final review (2026-12-06): "rate × hours" is as natural as "hours × rate".
test('a product written the other way round still counts', () => {
  const c = EXCEL_CASES[1];
  const q = caseQuestions(c, { bonus: true }).find((x) => x.q.id === 'case-2/B-2').q;
  for (const lang of ['ko', 'en']) {
    const sheet = CASE_SHEETS[c.id][lang];
    const cards = q.cards[lang];
    const at = cards.indexOf('*');
    const swapped = [...cards.slice(at + 1), '*', ...cards.slice(0, at)];
    assert.deepEqual(swapped.slice(0, 3), ['15000', '*', '(']);
    const g = grade(q, swapped, lang, sheet);
    assert.equal(g.correct, true, lang);
    assert.equal(g.value, 315000);
    // The same shape with the wrong range is still wrong.
    const wrong = swapped.map((x) => (x === 'F2:F5' ? 'F2:F10' : x));
    assert.equal(grade(q, wrong, lang, sheet).correct, false, lang);
  }
});

// 2026-12-06: manager-only cases.
test('the two arguments of MAX may come in either order', () => {
  const c = EXCEL_CASES.find((x) => x.id === 'case-7');
  const q = caseQuestions(c, { bonus: true }).find((x) => x.q.id === 'case-7/3-1').q;
  for (const lang of ['ko', 'en']) {
    const sheet = CASE_SHEETS[c.id][lang];
    assert.deepEqual(q.cards[lang], ['MAX(', 'B5', '-', 'F5', ',', '0', ')']);
    const g = grade(q, ['MAX(', '0', ',', 'B5', '-', 'F5', ')'], lang, sheet);
    assert.equal(g.correct, true, lang);
    assert.equal(g.value, 18);
    assert.equal(grade(q, ['MAX(', '0', ',', 'B5', '-', 'C5', ')'], lang, sheet).correct, false, lang);
    assert.equal(grade(q, ['MAX(', 'F5', '-', 'B5', ',', '0', ')'], lang, sheet).correct, false, lang);
  }
});

test('each role gets its own cases', () => {
  assert.deepEqual(casesForRole('am').map((c) => c.id), ['case-1', 'case-2', 'case-3', 'case-4']);
  assert.deepEqual(casesForRole('om').map((c) => c.id), EXCEL_CASES.map((c) => c.id));
  assert.equal(casesForRole('om').length, 7);
  for (const role of ['tl', 'sme', 'agent', null, undefined, 'x']) assert.deepEqual(casesForRole(role), [], String(role));
});
