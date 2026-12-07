import { test } from 'node:test';
import assert from 'node:assert/strict';
import { playMood, endingOf, scoreRun, summarize, SKILLS, readinessOf } from '../../hard-call-lab/model.js';
import { HARDCALL_TEXT as T } from '../../hard-call-lab/text.js';

const S = T.scenarios;
// The option id with a given grade in turn i of scenario s.
const idOf = (s, i, grade) => S[s].turns[i].options.find((o) => o.grade === grade).id;
const picks = (s, grades) => grades.map((g, i) => idOf(s, i, g));

test('mood moves +1 / 0 / -1 and clamps every turn', () => {
  assert.deepEqual(playMood(1, ['best', 'best', 'best', 'best']), [2, 3, 4, 4]);
  assert.deepEqual(playMood(0, ['bad', 'best', 'best', 'best']), [0, 1, 2, 3]);
  assert.deepEqual(playMood(4, ['best', 'bad']), [4, 3]);
  assert.deepEqual(playMood(1, ['ok', 'ok', 'bad', 'ok']), [1, 1, 0, 0]);
});

test('endings: 3 or more good, 2 mid, 1 or less bad', () => {
  assert.deepEqual([0, 1, 2, 3, 4].map(endingOf), ['bad', 'bad', 'mid', 'good', 'good']);
});

test('readiness: 75% ready, 50% almost, below practice', () => {
  assert.deepEqual([100, 75, 74, 50, 49, 0].map(readinessOf), ['ready', 'ready', 'almost', 'almost', 'practice', 'practice']);
});

test('the four scenarios start as in the design', () => {
  assert.deepEqual(S.map((s) => s.start), [1, 2, 1, 0]);
  assert.deepEqual(SKILLS, ['open', 'check', 'solve', 'close']);
});

test('design check values for one run each', () => {
  const r1 = scoreRun(S[0], picks(0, ['best', 'best', 'best', 'best']));
  assert.deepEqual([r1.moods, r1.end, r1.best], [[2, 3, 4, 4], 'good', 4]);
  const r4 = scoreRun(S[3], picks(3, ['bad', 'best', 'best', 'best']));
  assert.deepEqual([r4.moods, r4.end, r4.best], [[0, 1, 2, 3], 'good', 3]);
  const r3 = scoreRun(S[2], picks(2, ['ok', 'ok', 'bad', 'ok']));
  assert.deepEqual([r3.moods, r3.end, r3.best], [[1, 1, 0, 0], 'bad', 0]);
  const r2 = scoreRun(S[1], picks(1, ['ok', 'best', 'ok', 'ok']));
  assert.deepEqual([r2.moods, r2.end, r2.best], [[2, 3, 3, 3], 'good', 1]);
});

test('summary of the four runs: almost, 50%, skills, coach the first-reaction', () => {
  const runs = {
    [S[0].id]: picks(0, ['best', 'best', 'best', 'best']),
    [S[1].id]: picks(1, ['ok', 'best', 'ok', 'ok']),
    [S[2].id]: picks(2, ['ok', 'ok', 'bad', 'ok']),
    [S[3].id]: picks(3, ['bad', 'best', 'best', 'best']),
  };
  const s = summarize(runs, S);
  assert.equal(s.percent, 50);
  assert.equal(s.readiness, 'almost');
  assert.deepEqual(s.bySkill, { open: [1, 4], check: [3, 4], solve: [2, 4], close: [2, 4] });
  assert.equal(s.coachSkill, 'open');
  assert.deepEqual(s.byScenario.map((r) => [r.id, r.end, r.best]), [[S[0].id, 'good', 4], [S[1].id, 'good', 1], [S[2].id, 'bad', 0], [S[3].id, 'good', 3]]);
  assert.equal(s.review.length, 8);
  assert.deepEqual(s.review[0], { scenario: S[1].id, turn: 0 });
});

test('summary keeps scenario order, skips unfinished runs, ties go to the earlier skill', () => {
  const runs = { [S[3].id]: picks(3, ['best', 'best', 'best', 'best']), [S[0].id]: picks(0, ['best', 'best']) };
  const s = summarize(runs, S);
  assert.deepEqual(s.byScenario.map((r) => r.id), [S[3].id]);
  assert.equal(s.percent, 100);
  assert.equal(s.readiness, 'ready');
  assert.equal(s.coachSkill, 'open');
  assert.equal(summarize({}, S), null);
});

test('the review list caps at 8', () => {
  const runs = Object.fromEntries(S.map((sc, i) => [sc.id, picks(i, ['bad', 'bad', 'bad', 'bad'])]));
  assert.equal(summarize(runs, S).review.length, 8);
});
