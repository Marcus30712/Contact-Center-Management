import { test } from 'node:test';
import assert from 'node:assert/strict';
import { RECOVERY_TEXT as T, FORMULA_TEXT as F } from '../../recovery-lab/text.js';
import { RECOVERY_INPUTS } from '../../recovery-lab/model.js';

function leaves(obj, path = []) {
  if (obj && typeof obj === 'object' && 'ko' in obj) return [[path.join('.'), obj]];
  return Object.entries(obj).flatMap(([k, v]) => (typeof v === 'object' ? leaves(v, [...path, k]) : []));
}

test('every text has Korean and English (English filled after the Korean review, 2026-12-05)', () => {
  const all = leaves(T);
  assert.ok(all.length > 40);
  for (const [p, x] of all) {
    assert.ok(x.ko.trim().length > 0, p);
    assert.ok(x.en.trim().length > 0, `${p} needs English`);
    assert.ok(!/[가-힣]/.test(x.en), `${p} English has Hangul`);
  }
});

test('English keeps the placeholders and site terms', () => {
  assert.match(T.verdict.recovery.en, /\{diff\}/);
  assert.match(T.verdict.none.en, /\{diff\}/);
  assert.match(T.retrainLine.en, /\{total\}.*\{leavers\}.*\{weeksEach\}/s);
  assert.match(T.todayHard.en, /\{n\}/);
  assert.match(T.alert.en, /\{n\}/);
  assert.equal(T.label.aht.en, 'Average handle time (AHT)');
  assert.equal(T.label.planned.en, 'Planned Shrinkage');
  assert.equal(T.label.unplanned.en, 'Unplanned Shrinkage');
  assert.match(T.hint.retrainWeeks.en, /Basic Training.*OJT.*Nesting.*Go Live/s);
  assert.match(T.alert.en, /Team Leader/);
});

test('every input has a label and a hint; every unit is named', () => {
  for (const i of RECOVERY_INPUTS) {
    assert.ok(T.label[i.id]?.ko, i.id);
    assert.ok(T.hint[i.id]?.ko, i.id);
    assert.ok(T.unit[i.unit]?.ko, i.unit);
  }
  for (const g of ['base', 'recovery', 'impact']) assert.ok(T.group[g]?.ko, g);
});

test('site wording rules', () => {
  const ko = leaves(T).map(([, x]) => x.ko).join('\n');
  for (const banned of ['OJT', '네스팅', '고라이브', '이직률', 'TL']) assert.ok(!ko.includes(banned), banned);
  assert.ok(!/AHT(?!\))/.test(ko.replace('평균 처리 시간 (AHT)', '')), 'AHT only inside the label');
  assert.match(T.verdict.recovery.ko, /\{diff\}/);
  assert.match(T.retrainLine.ko, /\{total\}.*\{leavers\}.*\{weeksEach\}/s);
  assert.match(T.exampleNote.ko, /예시 가정/);
});

test('the formula box has Korean and English', () => {
  const all = leaves(F);
  assert.ok(all.length > 30);
  for (const [p, x] of all) {
    assert.ok(x.ko.trim().length > 0, p);
    assert.ok(x.en.trim().length > 0, `${p} needs English`);
    assert.ok(!/[가-힣]/.test(x.en), `${p} English has Hangul`);
  }
  for (const k of ['beWin', 'beLose', 'beEqual']) assert.match(F[k].en, /\{r\}/);
});

test('the assumptions note says what the call-by-call simulation found (2026-12-05 verification)', () => {
  assert.match(T.assumptions.ko, /상담사 한 명씩 실제 흐름대로 시뮬레이션하면/);
  assert.match(T.assumptions.ko, /안 줄 때의 손실은 이보다 조금 작게/);
  assert.match(T.assumptions.en, /call by call/);
  assert.match(T.assumptions.en, /slightly smaller/);
});
