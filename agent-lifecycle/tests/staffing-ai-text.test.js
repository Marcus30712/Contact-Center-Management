import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { AI_MIX_TEXT as T } from '../../staffing-calculator/ai-mix-text.js';
import { fill } from '../../staffing-calculator/text.js';

const SPEC = readFileSync(new URL('../../docs/superpowers/specs/2026-12-07-staffing-ai-mix-design.md', import.meta.url), 'utf8');
function leaves(node, path = 'T', out = []) {
  if (node && typeof node === 'object' && typeof node.ko === 'string') out.push([path, node]);
  else if (Array.isArray(node)) node.forEach((n, i) => leaves(n, `${path}[${i}]`, out));
  else if (node && typeof node === 'object') for (const [k, v] of Object.entries(node)) leaves(v, `${path}.${k}`, out);
  return out;
}

test('every line has Korean and English, and English has no Hangul', () => {
  const all = leaves(T);
  assert.ok(all.length > 30, String(all.length));
  for (const [path, v] of all) {
    assert.ok(v.ko.trim() && v.en.trim(), path);
    assert.ok(!/[가-힣]/.test(v.en), `${path}: ${v.en}`);
  }
});

test('the Korean sentences are the design document\'s', () => {
  const sentences = [T.intro, ...Object.values(T.verdict), T.tableHeading, T.tableNote, ...Object.values(T.hint), ...T.limits, ...T.evidence, T.evidenceNote];
  for (const s of sentences) assert.ok(SPEC.includes(s.ko), s.ko);
  assert.equal(T.tab.ko, 'AI와 함께');
  assert.deepEqual(Object.keys(T.verdict), ['cut', 'even', 'same', 'more', 'none']);
  assert.deepEqual([T.col.volume.ko, T.col.aht.ko, T.col.needed.ko], ['상담사에게 오는 문의', '평균 처리 시간 (AHT)', '필요 인원']);
  assert.deepEqual([T.label.aiShare.ko, T.label.easyLength.ko], ['AI 자동 해결률', 'AI가 가져가는 문의의 길이']);
  assert.equal(T.limits.length, 4);
});

test('the verdicts and cells read as the design shows', () => {
  assert.equal(fill(T.verdict.cut.ko, { r: 30, a: 72, b: 63, p: 12.5 }), 'AI가 문의의 30%를 해결해도 필요 인원은 72명에서 63명으로 12.5%만 줄어듭니다. AI가 쉬운 문의를 가져가 남은 문의가 길어지고, 문의가 적어지면 한 사람이 맡을 수 있는 몫도 줄기 때문입니다.');
  assert.equal(fill(T.verdict.none.ko, { a: 72 }), 'AI가 해결하는 문의가 없어 필요 인원은 72명 그대로입니다.');
  assert.equal(fill(T.cell.count.ko, { a: 1600, b: 1120 }), '1600건 → 1120건');
  assert.equal(fill(T.cell.cut.ko, { m: 9, p: 12.5 }), ' (−9명, −12.5%)');
  assert.match(fill(T.verdict.cut.en, { r: 30, a: 72, b: 63, p: 12.5 }), /30%.*72 to 63.*12\.5%/);
});

test('market evidence: two Gartner lines and one McKinsey line, read for direction', () => {
  assert.equal(T.evidence.length, 3);
  assert.match(T.evidence[0].ko, /^Gartner \(2026년 3월, 고객서비스 리더 321명\):.*20%/);
  assert.match(T.evidence[1].ko, /^Gartner \(2026년 1월\):.*3달러/);
  assert.match(T.evidence[1].en, /\$3/);
  assert.match(T.evidence[2].ko, /^McKinsey \(2026년 2월.*최대 60%/);
  assert.match(T.evidenceNote.ko, /수치보다 방향/);
  assert.deepEqual(T.evidenceSummary, { ko: '시장 근거', en: 'Market evidence' });
});

// ---------- from the final review (2026-12-07) ----------
test('verdicts: "만" for a smaller cut, scale named, a "more" case, no invented cause for "same"', () => {
  assert.deepEqual(Object.keys(T.verdict), ['cut', 'even', 'same', 'more', 'none']);
  assert.match(T.verdict.cut.ko, /\{p\}%만 줄어듭니다/);
  assert.match(T.verdict.cut.ko, /한 사람이 맡을 수 있는 몫/);
  assert.match(T.verdict.even.ko, /한 사람이 맡을 수 있는 몫/);
  assert.match(T.verdict.more.ko, /\{a\}명에서 \{b\}명으로 늘어납니다/);
  assert.doesNotMatch(T.verdict.same.ko, /아주 짧아서/);
  assert.match(T.verdict.same.ko, /한 사람 몫에 못 미칩니다/);
});

test('McKinsey 60% is told as an optimistic ceiling on the contacts AI can address', () => {
  assert.doesNotMatch(T.evidence[2].ko, /440명/);
  assert.match(T.evidence[2].ko, /처리 대상이 되는 .*최대 60%/);
  assert.match(T.evidence[2].ko, /낙관적인 상한/);
  assert.match(T.evidence[2].en, /addressable/);
  assert.match(T.evidence[1].ko, /B2C/);
  assert.match(T.evidence[1].en, /B2C/);
});
