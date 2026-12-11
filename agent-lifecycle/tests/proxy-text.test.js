import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PROXY_TEXT as T, fill } from '../../ai-proxy-lab/text.js';

const CH = ['phone', 'chat', 'email'];
function leaves(node, path = 'T', out = []) {
  if (node && typeof node === 'object' && typeof node.ko === 'string') out.push([path, node]);
  else if (Array.isArray(node)) node.forEach((n, i) => leaves(n, `${path}[${i}]`, out));
  else if (node && typeof node === 'object') for (const [k, v] of Object.entries(node)) leaves(v, `${path}.${k}`, out);
  return out;
}

test('every line has Korean and English', () => {
  const all = leaves(T);
  assert.ok(all.length > 60);
  for (const [path, x] of all) {
    assert.ok(x.ko.trim(), `${path} ko`);
    assert.ok(typeof x.en === 'string' && x.en.trim(), `${path} en`);
  }
});

test('Korean lines do not chain items with a middle dot', () => {
  for (const [path, x] of leaves(T)) assert.ok(!x.ko.includes('·'), path);
});

test('every practice situation says who is asking: the AI assistant, never just "the caller"', () => {
  for (const k of CH) for (const p of T.practice[k]) {
    assert.match(p.situation.ko, /AI 비서/, p.situation.ko);
    assert.match(p.situation.en, /AI assistant/, p.situation.en);
    assert.ok(!/상대/.test(p.situation.ko), p.situation.ko);
  }
});

test('a new number or address for the check is a change to registered details: pass it on with the documents the law asks for', () => {
  const phone = T.practice.phone[5]; const email = T.practice.email[5];
  assert.match(phone.situation.ko, /새 번호/); assert.equal(phone.answer, 'refer');
  assert.match(email.situation.ko, /새 주소/); assert.equal(email.answer, 'refer');
  for (const p of [phone, email]) assert.match(p.why.ko, /서류/);
});

test('four steps, each written for the three channels', () => {
  assert.equal(T.steps.length, 4);
  for (const s of T.steps) for (const k of ['title', ...CH]) assert.ok(s[k].ko, k);
  assert.match(T.steps[2].phone.ko, /인증 문자/);
  assert.match(T.steps[2].chat.ko, /다시 인증/);
  assert.match(T.steps[2].email.ko, /확인 메일/);
});

test('six practice situations a channel: two sets of three, each set in a different answer order', () => {
  assert.deepEqual(T.practice.phone.map((p) => p.answer), ['inform', 'verify', 'close', 'refer', 'verify', 'refer']);
  assert.deepEqual(T.practice.chat.map((p) => p.answer), ['verify', 'close', 'inform', 'verify', 'refer', 'inform']);
  assert.deepEqual(T.practice.email.map((p) => p.answer), ['verify', 'inform', 'close', 'verify', 'refer', 'refer']);
  assert.equal(T.answer.refer.ko, '담당 부서로 넘기기');
  for (const k of CH) assert.match(T.practice[k].find((p) => p.answer === 'refer').situation.ko, /삭제|열람|정정|처리정지/);
  for (const k of CH) {
    for (const p of T.practice[k]) { assert.ok(p.situation.ko); assert.ok(p.why.ko); }
  }
  for (const a of ['inform', 'verify', 'refer', 'close']) assert.ok(T.answer[a].ko);
});

test('the verdicts follow the approved wording', () => {
  assert.equal(T.verdict.none.ko, '지금 가정에서는 달라지는 것이 없습니다.');
  assert.equal(fill(T.verdict.free.ko, { n: 108 }), '하루 108건의 계정 요청이 본인 동의 확인을 거칩니다. 필요 인원은 늘지 않습니다.');
  assert.equal(fill(T.verdict.cost.ko, { n: 300, m: 4 }), '하루 300건의 계정 요청이 본인 동의 확인을 거칩니다. 그 비용은 필요 인원 4명입니다.');
  assert.equal(fill(T.verdict.free.en, { n: 1 }), 'Account requests that go through the check each day: 1. You need no extra staff.');
  assert.match(T.steps[2].phone.ko, /받은 인증번호/);
  assert.equal(T.limits.length, 3);
  assert.equal(T.title.ko, 'AI 대리인 응대 실험실');
});

test('legal basis: three request kinds, re-check each contact, no refusal for being an AI', () => {
  for (const k of CH) {
    assert.match(T.steps[0][k].ko, /이 기록은 이력용입니다\. 다음에 연락이 오면 확인을 처음부터 다시 합니다\.$/);
    assert.match(T.steps[1][k].ko, /^요청을 세 가지로 나눕니다\./);
    assert.match(T.steps[1][k].ko, /열람, 정정, 삭제, 처리정지 요청은 법이 정한 위임 증빙이 필요하므로 담당 부서의 절차로 넘깁니다\.$/);
    assert.match(T.steps[3][k].ko, /^AI 비서라는 이유로 거절하지 않습니다\./);
    assert.match(T.steps[3][k].ko, /위임 증빙을 내는 방법/);
  }
  assert.equal(T.lawSummary.ko, '법 기준 참고');
  assert.equal(T.laws.length, 4);
  assert.match(T.laws[0].ko, /^한국: 개인정보 보호법 제38조, 시행령 제45조\./);
  assert.match(T.laws[2].ko, /위임장\(Power of Attorney\)을 필수로 요구할 수 없습니다/);
  assert.ok(T.lawLink.ko && T.lawLink.en);
});

// 2026-12-06: market evidence from consulting and research firms, read on the day.
test('market evidence: four reports named with their year, and a note on how to read them', () => {
  assert.deepEqual(T.evidenceSummary, { ko: '시장 근거', en: 'Market evidence' });
  assert.equal(T.evidence.length, 4);
  const firms = [['Gartner', '2025'], ['Deloitte Digital', '2026'], ['Capgemini', '2026'], ['Accenture', '2026']];
  T.evidence.forEach((line, i) => {
    // "Gartner (2025년 3월): …" / "Gartner (March 2025): …"
    for (const lang of ['ko', 'en']) {
      const head = line[lang].slice(0, line[lang].indexOf('):'));
      assert.ok(head.startsWith(`${firms[i][0]} (`) && head.includes(firms[i][1]), `${lang}: ${line[lang]}`);
    }
    assert.ok(!/[가-힣]/.test(line.en), line.en);
  });
  assert.match(T.evidence[0].ko, /기계 고객/);
  assert.match(T.evidence[1].ko, /응대 절차를 교육/);
  assert.match(T.evidence[2].ko, /누구를 대리하는지/);
  assert.match(T.evidence[3].ko, /25,590명/);
  assert.match(T.evidence[3].ko, /74%/);
  assert.match(T.evidence[3].en, /25,590/);
  assert.match(T.evidenceNote.ko, /수치보다 방향/);
  assert.equal(T.evidenceLink.ko, '참고 자료에서 원문 보기');
});
