import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { HANDOFF_TEXT as T, fill } from '../../ai-handoff-lab/text.js';

const CH = ['phone', 'chat'];
const SPEC = readFileSync(new URL('../../docs/superpowers/specs/2026-12-07-ai-handoff-lab-design.md', import.meta.url), 'utf8');

function leaves(node, path = 'T', out = []) {
  if (node && typeof node === 'object' && typeof node.ko === 'string') out.push([path, node]);
  else if (Array.isArray(node)) node.forEach((n, i) => leaves(n, `${path}[${i}]`, out));
  else if (node && typeof node === 'object') for (const [k, v] of Object.entries(node)) leaves(v, `${path}.${k}`, out);
  return out;
}

// The spec's practice tables: one row per option, the right one in bold.
function specOptions(heading) {
  const from = SPEC.indexOf(`**${heading}**`);
  const rest = SPEC.slice(from + heading.length + 4);
  const to = rest.search(/\n(\*\*[가-힣]+\*\*|### )/);
  const rows = [];
  for (const line of rest.slice(0, to).split('\n')) {
    const m = line.match(/\| [①②③] (\*\*)?"(.+?)"(\*\*)? \| (.+?) \|$/);
    if (m) rows.push({ say: m[2], right: Boolean(m[1]), note: m[4] });
  }
  return rows;
}

test('every line has Korean and English, and English has no Hangul', () => {
  const all = leaves(T);
  assert.ok(all.length > 120, `only ${all.length} lines`);
  for (const [path, v] of all) {
    assert.ok(v.ko.trim(), `${path}.ko`);
    assert.ok(v.en.trim(), `${path}.en`);
    assert.ok(!/[가-힣]/.test(v.en), `${path}.en has Hangul: ${v.en}`);
  }
});

test('the names', () => {
  assert.deepEqual(T.title, { ko: 'AI 인계 실험실', en: 'AI Handoff Lab' });
  assert.deepEqual([T.tabAgent.ko, T.tabManager.ko, T.tabManager.en], ['상담사 화면', '팀장 화면', 'Team Leader screen']);
  assert.deepEqual(Object.keys(T.channel), CH);
});

test('four steps, each written for phone and chat, titled as in the design', () => {
  assert.deepEqual(T.steps.map((s) => s.title.ko), ['메모 먼저 읽기', '이름과 건을 말해 이어받기', '빠진 것만 묻기', '메모와 다르면 고객 말을 따르고 기록하기']);
  for (const step of T.steps) for (const k of CH) assert.ok(step[k].ko && step[k].en, step.title.ko);
  for (const s of T.steps) assert.ok(SPEC.includes(s.phone.ko), s.phone.ko);
  assert.ok(SPEC.includes(T.steps[0].chat.ko) && SPEC.includes(T.steps[1].chat.ko));
  assert.ok(SPEC.includes(T.memoNote.ko));
});

test('three situations a channel: a memo, three options, one right, as written in the design', () => {
  for (const [k, heading] of [['phone', '전화'], ['chat', '채팅']]) {
    const spec = specOptions(heading);
    assert.equal(spec.length, 9, heading);
    assert.equal(T.practice[k].length, 3);
    T.practice[k].forEach((item, i) => {
      assert.deepEqual(Object.keys(item.memo), i === 2 ? ['customer', 'issue', 'done', 'left', 'first'] : ['customer', 'issue', 'done', 'left']);
      assert.deepEqual(item.options.map((o) => o.id), ['a', 'b', 'c']);
      assert.equal(item.options.filter((o) => o.right).length, 1);
      item.options.forEach((o, j) => {
        const want = spec[i * 3 + j];
        assert.equal(o.say.ko, want.say, `${k} ${i + 1}-${j + 1}`);
        assert.equal(o.note.ko, want.note, `${k} ${i + 1}-${j + 1} note`);
        assert.equal(Boolean(o.right), want.right, `${k} ${i + 1}-${j + 1} right`);
      });
    });
  }
});

test('the right option sits in a different place in each situation', () => {
  const place = (k) => T.practice[k].map((item) => item.options.findIndex((o) => o.right) + 1);
  assert.deepEqual(place('phone'), [2, 1, 3]);
  assert.deepEqual(place('chat'), [1, 2, 3]);
});

test('the right option is never the single longest, in either language', () => {
  for (const k of CH) T.practice[k].forEach((item, i) => {
    for (const lang of ['ko', 'en']) {
      const len = item.options.map((o) => o.say[lang].length);
      const right = len[item.options.findIndex((o) => o.right)];
      assert.ok(len.filter((n) => n >= right).length >= 2, `${k} ${i + 1} ${lang}: ${len}`);
    }
  });
});

test('memo names are a person, the customer\'s own words are quoted', () => {
  assert.equal(T.practice.phone[0].memo.customer.ko, '김하늘');
  assert.equal(T.practice.phone[0].memo.customer.en, 'Haneul Kim');
  for (const k of CH) assert.match(T.practice[k][2].memo.first.ko, /^".+"$/);
});

test('the three verdicts and the table wording follow the design', () => {
  for (const kind of ['cost', 'free', 'none']) assert.ok(SPEC.includes(`| 결론 \`${kind}\` | ${T.verdict[kind].ko} |`), kind);
  assert.equal(fill(T.verdict.cost.ko, { n: 768, h: 19.2, m: 2 }), '하루 768건에서 고객이 같은 말을 다시 합니다. 상담 시간으로 하루 19.2시간이고, 그 때문에 상담사 2명이 더 필요합니다.');
  assert.equal(fill(T.verdict.cost.en, { n: 768, h: 19.2, m: 2 }), 'In 768 contacts a day the customer says the same thing again. That is 19.2 hours of handling time a day. Extra staff needed: 2.');
  assert.deepEqual(Object.keys(T.col), ['channel', 'repeated', 'aht', 'needed']);
  assert.equal(T.col.aht.ko, '평균 처리 시간 (AHT)');
  assert.deepEqual(Object.keys(T.label), ['handoffShare', 'repeatShare', 'repeatMin']);
  assert.deepEqual(Object.keys(T.hint), ['handoffShare', 'repeatShare', 'repeatMin']);
  for (const id of Object.keys(T.hint)) assert.ok(SPEC.includes(T.hint[id].ko), id);
  assert.equal(T.limits.length, 4);
  for (const line of T.limits) assert.ok(SPEC.includes(line.ko), line.ko);
  assert.equal(fill(T.centerNote.ko, { phone: 1600, chat: 800 }), '전화 하루 1600건, 채팅 하루 800건인 인력 산정 실험실의 예시 센터로 계산합니다.');
});

test('Korean lines do not chain items with a middle dot', () => {
  for (const [path, v] of leaves(T)) assert.ok(!v.ko.includes('·'), `${path}: ${v.ko}`);
});

test('market evidence: three reports named with their year, read for direction', () => {
  assert.deepEqual(T.evidenceSummary, { ko: '시장 근거', en: 'Market evidence' });
  assert.equal(T.evidence.length, 3);
  const firms = [['Gartner', '2026'], ['Capgemini', '2026'], ['McKinsey', '2026']];
  T.evidence.forEach((line, i) => {
    for (const lang of ['ko', 'en']) {
      const head = line[lang].slice(0, line[lang].indexOf('):'));
      assert.ok(head.startsWith(`${firms[i][0]} (`) && head.includes(firms[i][1]), `${lang}: ${line[lang]}`);
    }
    assert.ok(SPEC.includes(line.ko), line.ko);
  });
  assert.match(T.evidence[0].ko, /3,566명.*87%/);
  assert.match(T.evidence[0].en, /3,566.*87%/);
  assert.match(T.evidence[2].ko, /440명/);
  assert.match(T.evidenceNote.ko, /수치보다 방향/);
});

// ---------- from the final review (2026-12-07) ----------
test('the memo says what the keyed answer needs: the exchange is about size', () => {
  assert.deepEqual(T.practice.chat[1].memo.issue, { ko: '사이즈 교환 요청', en: 'Size exchange request' });
});

test('length gives nothing away: the right option is sometimes the shortest, sometimes not', () => {
  for (const lang of ['ko', 'en']) {
    const ranks = CH.flatMap((k) => T.practice[k].map((item) => {
      const len = item.options.map((o) => o.say[lang].length);
      const right = len[item.options.findIndex((o) => o.right)];
      return right === Math.min(...len) ? 'shortest' : right === Math.max(...len) ? 'longest' : 'middle';
    }));
    assert.ok(new Set(ranks).size >= 2, `${lang}: ${ranks}`);
    assert.ok(ranks.filter((r) => r === 'shortest').length >= 2, `${lang}: ${ranks}`);
    assert.ok(ranks.filter((r) => r === 'middle').length <= 4, `${lang}: ${ranks}`);
  }
});

test('the first slider says what its share is a share of: the contacts agents handle', () => {
  assert.match(T.hint.handoffShare.ko, /^상담사가 받는 문의 가운데/);
  assert.match(T.hint.handoffShare.en, /^Of the contacts agents handle/);
});

test('the evidence lines say whose view they are and match the References page', async () => {
  const { REFERENCE_HANDOFF_REPORTS: R, REFERENCES_TEXT } = await import('../../references/text.js');
  assert.match(T.evidence[0].ko, /생성형 AI를 쓰는 회사/);
  assert.match(T.evidence[0].en, /generative AI/);
  assert.match(R[0].text.ko, /생성형 AI를 쓰는 회사/);
  assert.match(T.evidence[2].ko, /고객센터 리더와 임원 440명/);
  assert.match(T.evidence[2].en, /440 customer care leaders and executives\): it expects people/);
  assert.match(R[2].text.en, /it expects people/);
  assert.match(REFERENCES_TEXT.handoffReportIntro.en, /We checked how these reports see/);
});

test('"전달받은": the agent was passed the memo, as a Korean agent would say it', () => {
  for (const k of CH) assert.match(T.practice[k][2].options.find((o) => o.right).say.ko, /^죄송합니다, 제가 전달받은 내용과 달랐네요\./);
});
