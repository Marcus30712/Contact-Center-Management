import { test } from 'node:test';
import assert from 'node:assert/strict';
import { RECOVERY_TEXT as T } from '../../recovery-lab/text.js';
import { RECOVERY_INPUTS } from '../../recovery-lab/model.js';

function leaves(obj, path = []) {
  if (obj && typeof obj === 'object' && 'ko' in obj) return [[path.join('.'), obj]];
  return Object.entries(obj).flatMap(([k, v]) => (typeof v === 'object' ? leaves(v, [...path, k]) : []));
}

test('every text has Korean; English is a string (filled after Korean is confirmed)', () => {
  const all = leaves(T);
  assert.ok(all.length > 40);
  for (const [p, x] of all) {
    assert.equal(typeof x.ko, 'string', p);
    assert.ok(x.ko.trim().length > 0, p);
    assert.equal(typeof x.en, 'string', p);
  }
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
