// Miso's Excel practice, case files (2026-12-06): one story and one table worked
// through five levels, with bonus questions for managers. The wording, table and
// questions are the approved copy; every answer computes on the case table.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { CASE_UI, CASE_SHEETS, EXCEL_CASES, CASE_FEEDBACK } from '../../excel/cases.js';
import { EXCEL_LESSONS } from '../../excel/data.js';
import { EXCEL_ADVANCED } from '../../excel/advanced.js';
import { evaluate } from '../../excel/formula.js';

const read = (name) => readFileSync(new URL(`../../docs/superpowers/specs/${name}`, import.meta.url), 'utf8');
const T = {
  ko: { doc: read('2026-12-06-excel-case-file-copy-ko.md'), ui: '## 화면 문구', audience: '대상: 매니저', caseHead: /^## 사건 (\d+) · (.+)$/, table: /^### 표: (.+)$/, briefing: '### 브리핑',
    level: /^### 레벨 (\d) · (.+) \(문제당 (\d+)점\)$/, bonus: /^### 보너스 · (.+) \(문제당 (\d+)점, 매니저만\)$/,
    types: { '칸 누르기': 'cell', 객관식: 'choice', 빈칸: 'blank', '수식 조립': 'build' },
    keys: { 질문: 'prompt', 보기: 'options', 정답: 'answer', 해설: 'explanation', 수식: 'template', 칩: 'chips', '결과 값': 'result', '카드(정답 순서)': 'cards', '헷갈림 카드': 'decoys', 오답: 'wrong' } },
  en: { doc: read('2026-12-06-excel-case-file-copy.en.md'), ui: '## Screen wording', audience: 'Audience: managers', caseHead: /^## Case (\d+) · (.+)$/, table: /^### Table: (.+)$/, briefing: '### Briefing',
    level: /^### Level (\d) · (.+) \((\d+) points each\)$/, bonus: /^### Bonus · (.+) \((\d+) points each, managers only\)$/,
    types: { cell: 'cell', choice: 'choice', blank: 'blank', build: 'build' },
    keys: { Question: 'prompt', Options: 'options', Answer: 'answer', Explanation: 'explanation', Formula: 'template', Chips: 'chips', Result: 'result', 'Cards (answer order)': 'cards', 'Decoy cards': 'decoys', Wrong: 'wrong' } },
};
const unquote = (s) => s.trim().replace(/^`|`$/g, '');
const list = (s) => s.split(' · ').map(unquote);
const cellsOfRow = (line) => line.split('|').slice(1, -1).map((c) => c.trim());

// What the copy file says, read without the generator's help.
function parse(lang) {
  const t = T[lang];
  const ui = {};
  const cases = [];
  let section = null; let c = null; let group = null; let q = null;
  for (const line of t.doc.split('\n')) {
    let m;
    if (line === t.ui) { section = 'ui'; continue; }
    if ((m = t.caseHead.exec(line))) { c = { n: Number(m[1]), title: m[2], managersOnly: false, sheet: { title: '', headers: [], cells: {} }, briefing: [], levels: [], bonus: null }; cases.push(c); section = 'case'; continue; }
    // A line under the case title marks a case that only managers see.
    if (section === 'case' && line === t.audience) { c.managersOnly = true; continue; }
    if ((m = t.table.exec(line))) { c.sheet.title = m[1]; section = 'table'; continue; }
    if (line === t.briefing) { section = 'briefing'; continue; }
    if ((m = t.level.exec(line))) { group = { n: Number(m[1]), title: m[2], points: Number(m[3]), questions: [] }; c.levels.push(group); section = 'q'; continue; }
    if ((m = t.bonus.exec(line))) { group = { title: m[1], points: Number(m[2]), questions: [] }; c.bonus = group; section = 'q'; continue; }
    if ((m = /^#### (\S+) · (.+)$/.exec(line))) { q = { id: m[1], type: t.types[m[2]], wrong: [] }; assert.ok(q.type, `${lang} ${line}`); group.questions.push(q); continue; }
    if (section === 'ui' && /^\| (?!키 |Key |---)/.test(line)) { const [k, v] = cellsOfRow(line); ui[k] = v; continue; }
    if (section === 'table' && /^\| \d+ \|/.test(line)) {
      const [r, ...vals] = cellsOfRow(line);
      vals.forEach((v, i) => { c.sheet.cells[`${'ABCDEFG'[i]}${r}`] = r !== '1' && /^\d+$/.test(v) ? Number(v) : v; });
      if (r === '1') c.sheet.headers = vals;
      continue;
    }
    if (section === 'briefing' && /^\d+\. /.test(line)) { c.briefing.push(line.replace(/^\d+\. /, '')); continue; }
    if (section === 'q' && q && line.startsWith('- ')) {
      const i = line.indexOf(': ');
      const key = t.keys[line.slice(2, i)];
      assert.ok(key, `${lang} unknown key in: ${line}`);
      const value = line.slice(i + 2);
      if (key === 'wrong') q.wrong.push(value.split(' → '));
      else q[key] = value;
    }
  }
  return { ui, cases };
}

const DOC = { ko: parse('ko'), en: parse('en') };
const allQuestions = (c) => [...c.levels.flatMap((l) => l.questions), ...c.bonus.questions];
const num = (v) => (/^-?\d+(\.\d+)?$/.test(String(v)) ? Number(v) : v);

test('case wording, table and questions match both copy files', () => {
  assert.equal(Object.keys(CASE_UI).length, 16);
  for (const lang of ['ko', 'en']) {
    const doc = DOC[lang];
    assert.deepEqual(Object.fromEntries(Object.entries(CASE_UI).map(([k, v]) => [k, v[lang]])), doc.ui, `${lang} screen wording`);
    assert.equal(EXCEL_CASES.length, doc.cases.length);
    EXCEL_CASES.forEach((c, ci) => {
      const d = doc.cases[ci];
      assert.equal(c.id, `case-${d.n}`);
      assert.equal(c.title[lang], d.title);
      assert.deepEqual(c.roles, d.managersOnly ? ['om'] : ['am', 'om'], `${lang} ${c.id} audience`);
      const sheet = CASE_SHEETS[c.id][lang];
      assert.equal(sheet.title, d.sheet.title);
      assert.deepEqual(sheet.headers, d.sheet.headers);
      assert.deepEqual(sheet.cells, d.sheet.cells, `${lang} table cells`);
      // Seven columns, a header row, and data rows numbered from 2 without a gap.
      const dataRows = Object.keys(d.sheet.cells).length / 7 - 1;
      assert.ok(Number.isInteger(dataRows) && dataRows >= 4 && dataRows <= 12, `${c.id} has ${dataRows} rows`);
      assert.equal(Object.keys(sheet.cells).length, 7 * (dataRows + 1));
      assert.deepEqual(sheet.rows, Array.from({ length: dataRows }, (_, k) => k + 2));
      assert.deepEqual(c.briefing.map((b) => b[lang]), d.briefing);
      assert.equal(d.briefing.length, 3);
      assert.deepEqual(c.levels.map((l) => [l.n, l.title[lang], l.points]), d.levels.map((l) => [l.n, l.title, l.points]));
      assert.deepEqual([c.bonus.title[lang], c.bonus.points], [d.bonus.title, d.bonus.points]);
      const got = allQuestions(c);
      const want = allQuestions(d);
      assert.equal(got.length, want.length);
      got.forEach((q, i) => {
        const w = want[i];
        const where = `${lang} ${q.id}`;
        assert.equal(q.id, `${c.id}/${w.id}`);
        assert.equal(q.type, w.type, where);
        assert.equal(q.prompt[lang], w.prompt, where);
        assert.equal(q.explanation[lang], w.explanation, where);
        if (q.type === 'cell') assert.equal(q.answer, w.answer, where);
        if (q.type === 'choice' || q.type === 'blank') {
          const field = q.type === 'choice' ? 'options' : 'chips';
          const texts = q[field].map((o) => o[lang]);
          assert.deepEqual(texts, list(w[field]), where);
          assert.equal(texts[q.answer], unquote(w.answer), where);
          // One feedback line for every wrong pick, and none for the right one.
          const fb = CASE_FEEDBACK[q.id];
          assert.deepEqual(Object.keys(fb).map(Number).sort(), texts.map((_, k) => k).filter((k) => k !== q.answer), where);
          for (const [pick, line] of w.wrong) assert.equal(fb[texts.indexOf(pick)][lang], line, `${where} wrong: ${pick}`);
        }
        if (q.type === 'blank') {
          assert.equal(q.template[lang], unquote(w.template), where);
          assert.equal(q.result[lang], num(w.result), where);
        }
        if (q.type === 'build') {
          assert.deepEqual(q.cards[lang], list(w.cards), where);
          assert.deepEqual(q.decoys[lang], list(w.decoys), where);
          assert.equal(q.result[lang], num(w.result), where);
          assert.equal(q.exact, true, where);
          assert.ok(Array.isArray(q.alternatives[lang]), where);
        }
      });
    });
  }
});

test('points add up to 1,000 plus 250', () => {
  for (const c of EXCEL_CASES) {
    assert.deepEqual(c.levels.map((l) => l.points), [40, 60, 100, 120, 180]);
    assert.ok(c.levels.every((l) => l.questions.length === 2));
    assert.equal(c.levels.reduce((s, l) => s + l.points * l.questions.length, 0), 1000);
    assert.equal(c.bonus.points * c.bonus.questions.length, 250);
  }
});

test('every answer computes on the case table', () => {
  const results = {};
  for (const c of EXCEL_CASES) {
    for (const lang of ['ko', 'en']) {
      const sheet = CASE_SHEETS[c.id][lang];
      for (const q of allQuestions(c)) {
        let formula = null;
        if (q.type === 'blank') formula = q.template[lang].replace('___', q.chips[q.answer][lang]);
        if (q.type === 'build') formula = `=${q.cards[lang].join(' ')}`;
        if (!formula) continue;
        const r = evaluate(formula, sheet);
        assert.ok(r.ok, `${lang} ${q.id}: ${r.error}`);
        assert.equal(r.value, q.result[lang], `${lang} ${q.id}`);
        ((results[c.id] ??= {})[lang] ??= []).push(r.value);
      }
    }
  }
  assert.deepEqual(results['case-1'].ko, [6900, 3, 318, '미달', 3, 5700, 1898]);
  assert.deepEqual(results['case-1'].en, [6900, 3, 318, 'Missed', 3, 5700, 1898]);
  // At least seven worked formulas in every case, the same number in both languages
  // (the rest are choices and one cell pick; case 6 has a fill-in at level 5 too).
  for (const c of EXCEL_CASES) {
    assert.ok(results[c.id].ko.length >= 7, c.id);
    assert.equal(results[c.id].en.length, results[c.id].ko.length, c.id);
  }
  // Numbers come out the same in both languages; only wording differs.
  for (const c of EXCEL_CASES) {
    results[c.id].ko.forEach((v, i) => { if (typeof v === 'number') assert.equal(results[c.id].en[i], v, `${c.id} #${i}`); });
  }
});

// 2026-12-06: three more cases, in the order the owner listed them.
// 2026-12-06 (later the same day): cases 5 to 7 are for managers only.
test('there are seven cases; the last three are for managers only', () => {
  assert.deepEqual(EXCEL_CASES.map((c) => c.id), ['case-1', 'case-2', 'case-3', 'case-4', 'case-5', 'case-6', 'case-7']);
  assert.deepEqual(EXCEL_CASES.map((c) => c.title.ko),
    ['세 팀 주간 실적 비교', '월요일 아침 콜 폭주', '이번 달 QA 점수표', '이번 달 근태·결근 표', '월 손익표', '계약 SLA와 페널티', '여섯 달 인력 계획']);
  assert.deepEqual(EXCEL_CASES.map((c) => c.roles.join('+')), ['am+om', 'am+om', 'am+om', 'am+om', 'om', 'om', 'om']);
  assert.deepEqual(EXCEL_CASES.map((c) => CASE_SHEETS[c.id].ko.rows.length), [12, 9, 12, 12, 8, 5, 6]);
  assert.equal(CASE_UI.caseManagerOnly.ko, '매니저 전용');
  for (const c of EXCEL_CASES) assert.equal(c.levels.length, 5, c.id);
});

test('every cell a case question points at is inside that case table', () => {
  for (const c of EXCEL_CASES) {
    const cells = CASE_SHEETS[c.id].ko.cells;
    for (const q of allQuestions(c).filter((x) => x.type === 'cell')) assert.ok(q.answer in cells, q.id);
  }
});

test('a wrong chip never gives the right value', () => {
  for (const c of EXCEL_CASES) {
    for (const lang of ['ko', 'en']) {
      const sheet = CASE_SHEETS[c.id][lang];
      for (const q of allQuestions(c).filter((x) => x.type === 'blank')) {
        q.chips.forEach((chip, i) => {
          if (i === q.answer) return;
          const r = evaluate(q.template[lang].replace('___', chip[lang]), sheet);
          assert.ok(!r.ok || r.value !== q.result[lang], `${lang} ${q.id} chip ${chip[lang]}`);
        });
      }
    }
  }
});

test('case question ids do not collide with lesson ids', () => {
  const lessonIds = new Set([...EXCEL_LESSONS, ...EXCEL_ADVANCED].flatMap((l) => l.questions.map((q) => q.id)));
  const caseIds = EXCEL_CASES.flatMap((c) => allQuestions(c).map((q) => q.id));
  assert.equal(new Set(caseIds).size, caseIds.length);
  for (const id of caseIds) assert.ok(!lessonIds.has(id), id);
  const picked = EXCEL_CASES.flatMap((c) => allQuestions(c)).filter((q) => q.type === 'choice' || q.type === 'blank').map((q) => q.id);
  assert.deepEqual(Object.keys(CASE_FEEDBACK).sort(), [...picked].sort());
});

test('case figures are marked as examples', () => {
  for (const c of EXCEL_CASES) {
    assert.match(CASE_SHEETS[c.id].ko.title, /예시/);
    assert.match(CASE_SHEETS[c.id].en.title, /example/i);
    assert.match(c.briefing[1].ko, /예시/);
    assert.match(c.briefing[1].en, /example/i);
  }
});
