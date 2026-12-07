import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { HARDCALL_TEXT as T } from '../../hard-call-lab/text.js';

const SPEC = readFileSync(new URL('../../docs/superpowers/specs/2026-12-07-hard-call-lab-design.md', import.meta.url), 'utf8');

function leaves(node, path = 'T', out = []) {
  if (node && typeof node === 'object' && typeof node.ko === 'string') out.push([path, node]);
  else if (Array.isArray(node)) node.forEach((n, i) => leaves(n, `${path}[${i}]`, out));
  else if (node && typeof node === 'object') for (const [k, v] of Object.entries(node)) leaves(v, `${path}.${k}`, out);
  return out;
}
const unquote = (s) => s.replace(/^"(.*)"$/, '$1');

// One scenario section of the design: card line, rule line and the table rows.
function specScenario(n) {
  const from = SPEC.indexOf(`### 5.${n + 1} 상황 ${n}`);
  const rest = SPEC.slice(from + 5);
  const part = rest.slice(0, rest.indexOf('\n### '));
  const card = part.match(/- 카드 설명: (.+)/)[1];
  const rule = part.match(/- 예시 회사 기준: (.+)/)[1];
  const rows = [];
  for (const line of part.split('\n')) {
    const c = line.startsWith('|') ? line.trim().slice(1, -1).split('|').map((x) => x.trim()) : [];
    if (c.length === 6 && ['best', 'ok', 'bad'].includes(c[3])) rows.push({ prompt: c[1], say: c[2], grade: c[3], reply: unquote(c[4]), note: c[5] });
  }
  return { card, rule, rows };
}

test('every line has Korean and English, and English has no Hangul', () => {
  const all = leaves(T);
  assert.ok(all.length > 230, `only ${all.length} lines`);
  for (const [path, v] of all) {
    assert.ok(v.ko.trim(), `${path}.ko`);
    assert.ok(v.en.trim(), `${path}.en`);
    assert.ok(!/[가-힣]/.test(v.en), `${path}.en has Hangul: ${v.en}`);
  }
});

test('the names and the intro', () => {
  assert.deepEqual(T.title, { ko: '어려운 콜 실험실', en: 'Hard Call Lab' });
  assert.deepEqual([T.tabAgent.ko, T.tabManager.ko, T.tabManager.en], ['상담사 화면', '팀장 화면', 'Team Leader screen']);
  assert.ok(SPEC.includes(T.intro.ko));
  assert.deepEqual(T.moods.map((m) => m.ko), ['매우 화남', '화남', '불편함', '누그러짐', '진정됨']);
  assert.deepEqual(Object.values(T.skill).map((m) => m.ko), ['첫 반응', '확인', '해결·판단', '마무리']);
  for (const k of ['good', 'mid', 'bad']) assert.ok(SPEC.includes(T.ending[k].ko), k);
});

test('four scenarios with four turns of three options, as written in the design', () => {
  assert.equal(T.scenarios.length, 4);
  T.scenarios.forEach((s, n) => {
    const spec = specScenario(n + 1);
    assert.ok(SPEC.includes(`상황 ${n + 1} — ${s.title.ko} (`), s.title.ko);
    assert.equal(s.card.ko, spec.card);
    assert.equal(s.rule.ko, spec.rule);
    assert.equal(spec.rows.length, 12, s.title.ko);
    assert.equal(s.turns.length, 4);
    s.turns.forEach((turn, i) => {
      assert.equal(unquote(spec.rows[i * 3].prompt), turn.prompt.ko);
      assert.deepEqual(turn.options.map((o) => o.id), ['a', 'b', 'c']);
      assert.deepEqual([...turn.options.map((o) => o.grade)].sort(), ['bad', 'best', 'ok']);
      turn.options.forEach((o, j) => {
        const row = spec.rows[i * 3 + j];
        assert.deepEqual([o.say.ko, o.grade, o.reply.ko, o.note.ko], [row.say, row.grade, row.reply, row.note]);
      });
    });
  });
});

test('the best option is never the only longest one, in either language', () => {
  for (const s of T.scenarios) for (const turn of s.turns) for (const lang of ['ko', 'en']) {
    const lens = turn.options.map((o) => [...o.say[lang]].length);
    const best = lens[turn.options.findIndex((o) => o.grade === 'best')];
    assert.ok(lens.some((l, i) => turn.options[i].grade !== 'best' && l >= best - 3), `${s.title.ko} ${lang}: ${lens}`);
  }
});

test('the best option moves around inside each scenario', () => {
  for (const s of T.scenarios) {
    const spots = s.turns.map((t) => t.options.findIndex((o) => o.grade === 'best'));
    assert.ok(new Set(spots).size >= 2, s.title.ko);
  }
});

test('manager wording as in the design', () => {
  for (const k of ['ready', 'almost', 'practice']) assert.ok(SPEC.includes(T.readiness[k].ko.replace('{p}', '{p}')), k);
  for (const k of ['open', 'check', 'solve', 'close']) assert.ok(SPEC.includes(T.coach[k].ko), k);
  assert.ok(SPEC.includes(T.empty.ko));
  assert.ok(SPEC.includes(T.saveNote.ko));
  assert.equal(T.limits.length, 4);
  for (const l of T.limits) assert.ok(SPEC.includes(l.ko), l.ko);
});
