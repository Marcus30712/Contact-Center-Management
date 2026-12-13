// Full-site copy audit fixes (2026-12-09, LOG 123).
// Design: docs/superpowers/specs/2026-12-09-copy-audit-fixes-design.md
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { BADGES } from '../../practice/data.js';

const ROOT = new URL('../../', import.meta.url);
const SKIP = new Set(['node_modules', 'agent-lifecycle/tests', 'agent-lifecycle/scripts', 'tools', 'docs', '.git', '.superpowers', 'sw.js']);

function walk(dir, out = []) {
  for (const name of readdirSync(new URL(dir, ROOT))) {
    const rel = dir + name;
    if (SKIP.has(rel) || SKIP.has(name)) continue;
    if (statSync(new URL(rel, ROOT)).isDirectory()) walk(`${rel}/`, out);
    else if (/\.(js|html)$/.test(name)) out.push(rel);
  }
  return out;
}

const read = (rel) => readFileSync(new URL(rel, ROOT), 'utf8');

// Text a reader can see: string literals in JS (comments are not text), the whole file in HTML.
function pieces(rel) {
  const src = read(rel);
  if (rel.endsWith('.html')) return [src];
  return src.match(/'(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*"|`(?:[^`\\]|\\.)*`/g) ?? [];
}

const FILES = walk('');

function hits(re, files = FILES) {
  const out = [];
  for (const rel of files) for (const p of pieces(rel)) if (re.test(p)) out.push(`${rel}: ${p.slice(0, 90)}`);
  return out;
}

const RETIRED = {
  '추가근무': /추가 ?근무/,
  '연장 근무': /연장 근무/,
  '얼랑': /얼랑/,
  '고난도 콜': /고난도 콜/,
  '힘든 콜': /힘든 콜/,
  '클라이언트': /클라이언트/,
  '챗GPT': /챗GPT|ChatGPT/,
  '운영 매니저': /운영 매니저/,
  '최초 통화 해결률': /최초 통화 해결률/,
  '채용팀': /채용팀/,
  '교육팀': /교육팀/,
  '품질팀': /품질팀/,
  '품질 평가 담당': /품질 평가 담당/,
  '그 다음': /그 다음/,
  'Operation Manager': /operation manager/i,
  'hyper-care': /hyper-care/i,
  'British practise': /practis/,
  'One-to-one': /one-to-one/i,
  'a compensation (uncountable)': /a large compensation|give a compensation/,
  'team lead': /team leads?\b/i,
  'classroom / initial training': /classroom training|initial training/i,
  'Emergency Leave': /Emergency Leave/,
};

// The glossary keeps the old spelling 얼랑 as a search word only.
const SEARCH_ONLY = { '얼랑': 'glossary/terms.js' };

for (const [name, re] of Object.entries(RETIRED)) {
  test(`retired wording is gone: ${name}`, () => {
    assert.deepEqual(hits(re, FILES.filter((f) => f !== SEARCH_ONLY[name])), []);
  });
}

test('"(Example)" is lowercase in the middle of a sentence', () => {
  assert.deepEqual(hits(/\S \(Example[):]/), []);
});

const LESSONS = FILES.filter((f) => /\/lessons\/[^/]+\.js$/.test(f) || f === 'review/data.js');

test('lesson and quiz sentences say "AM", not "assistant manager"', () => {
  assert.deepEqual(hits(/assistant manager/, LESSONS), []);
});

test('the OM SOP lessons count steps, like the other SOP libraries', () => {
  assert.deepEqual(hits(/\bstage is\b/, FILES.filter((f) => f.startsWith('om-sop/lessons/'))), []);
});

test('AM SOP quiz prompts ask about Minseok, as their options do', () => {
  assert.deepEqual(hits(/What do you do\?/, FILES.filter((f) => f.startsWith('am-sop/lessons/'))), []);
});

const HAS = [
  ['review/data.js', "I didn't know the shifts would rotate this often."],
  ['review/data.js', 'you join a hiring interview panel'],
  ['hard-call-lab/text.js', "I was told it's fine within 7 days!"],
  ['am-lifecycle/lessons/04-performance.js', '미룬 코칭은 태오를 코칭해 풀게 한다.'],
  ['am-lifecycle/lessons/04-performance.js', 'coaches Taeo on the coaching he put off.'],
  ['sme-lifecycle/lessons/02-graduate.js', '트레이너와 함께 본 실무 교육 관찰 기록을 이어받고'],
  ['sme-lifecycle/lessons/02-graduate.js', 'Pick up the OJT observation record you went through with the trainer'],
  ['shared/tour-data.js', '실험실 5개와 Codex 원페이저, 용어집, 참고 자료'],
  ['shared/tour-data.js', 'five labs, the Codex One-Pagers, Glossary and References'],
  ['browse/index.html', '실험실 5개와 Codex 원페이저, 용어집, 참고 자료'],
  ['privacy/text.js', '고객센터에서 일하는 사람을 위한 학습 자료'],
  ['privacy/text.js', 'for people who work in contact centers'],
  ['om/lessons/08-succession.js', 'AM and Team Leader Development and Succession'],
  ['codex/data/links.js', 'Lifecycle lesson 6 · Career Development and Offboarding'],
  ['glossary/terms.js', '첫 문의 해결률'],
  ['agent-career/lessons/01-ready.js', '기록이 생기지 않게 평소부터 준비해야 합니다.'],
  ['agent-career/lessons/03-tlprep.js', '기록이 생기지 않게 평소부터 준비해야 합니다.'],
  ['sme-sop/lessons/07-voc.js', "Organize the customer feedback that agents can't act on, so the client can use it."],
  ['am/lessons/08-mentoring.js', 'Teach Taeo with the templates Minseok used'],
  ['settings/data.js', "업데이트가 안 보이면 '새로 받기'를 눌러 주세요."],
  ['om-sop/lessons/01-pnl.js', '(예시: 다섯째 영업일)'],
  ['excel/advanced.js', '콜 목표에 못 미치거나 30초 안 응답률이 80% 미만이면'],
  ['hard-call-lab/text.js', 'One-on-one coaching question'],
  ['agent-sop/lessons/02-abuse.js', 'For swearing, start with a warning.'],
  ['tl-support/lessons/01-agents.js', 'move to a performance improvement plan (PIP)'],
  ['glossary/render.js', 'Look up the terms used in the courses and guides.'],
  ['home/data.js', 'Look up operations terms such as AHT, Shrinkage and SME in Korean and English.'],
  ['om-sop/lessons/07-departments.js', 'Training & Development (training and quality), WFM and HR regularly'],
  ['agent-career/lessons/01-ready.js', 'take care from the start so that no such record is created.'],
  ['om/lessons/07-departments.js', '인재영입팀, 교육개발팀(교육·품질), 인력관리팀(WFM), 인사팀'],
].filter(([, s]) => s);

for (const [rel, s] of HAS) {
  test(`${rel} says: ${s.slice(0, 50)}`, () => {
    assert.ok(read(rel).includes(s), `${rel} is missing: ${s}`);
  });
}

test('the Agent Lifecycle page description has an English sentence', () => {
  const m = read('agent-lifecycle/index.html').match(/name="description" content="([^"]*)"/);
  assert.match(m[1], /[A-Za-z]{4,} [a-z]{2,} [a-z]{2,}/);
});

test('review badges are named for the quiz they mark, not for a whole course', () => {
  const names = Object.fromEntries(BADGES.filter((b) => b.id.startsWith('review-')).map((b) => [b.id, [b.name.ko, b.name.en]]));
  assert.deepEqual(names, {
    'review-tl': ['팀장 복습 퀴즈 통과', 'TL review quiz passed'],
    'review-sme': ['직무전문가 복습 퀴즈 통과', 'SME review quiz passed'],
    'review-agent': ['상담사 복습 퀴즈 통과', 'Agent review quiz passed'],
    'review-am': ['부매니저 복습 퀴즈 통과', 'AM review quiz passed'],
    'review-om': ['매니저 복습 퀴즈 통과', 'OM review quiz passed'],
  });
});

test('a figure needs the "(example)" label itself, not just the word "example"', async () => {
  const { validateLesson } = await import('../js/engine/lessonSchema.js');
  const { LESSONS } = await import('../js/lessons/index.js');
  const l = structuredClone(LESSONS[0]);
  l.steps[0].caption = { ko: l.steps[0].caption.ko, en: 'For example, 30% of agents leave within 6 months.' };
  assert.ok(validateLesson(l, { requireEnglish: true }).some((e) => /no "Example" label/.test(e)));
});

test('the departments are called by their full English name in sentences', () => {
  const files = ['om/lessons/07-departments.js', 'om-sop/lessons/02-staffing.js', 'om-sop/lessons/07-departments.js', 'review/data.js'];
  assert.deepEqual(hits(/(Talent Acquisition and|blames|while|ask|but) Training(?! &)|(?<!& )Training's (rooms|dates)/, files), []);
});

test('"AM or OM": neither short form is spelled out next to the other', () => {
  assert.deepEqual(hits(/AM or operations manager \(OM\)/), []);
});

test('searching the glossary for the old spelling 얼랑 still finds Erlang C, which shows 얼랭', async () => {
  const { TERMS } = await import('../../glossary/terms.js');
  const { filterTerms } = await import('../../glossary/filter.js');
  assert.deepEqual(filterTerms(TERMS, { query: '얼랑' }).map((t) => t.id), ['erlang-c']);
  const e = TERMS.find((t) => t.id === 'erlang-c');
  assert.equal(e.name.ko, '얼랭 C');
  assert.ok(!e.definition.ko.includes('얼랑'));
});

test('Hard Call Lab: the person the customer asks for is 상급자 / a supervisor throughout (2026-12-12)', () => {
  const text = read('hard-call-lab/text.js');
  assert.ok(!text.includes('책임자'), 'no 책임자');
  assert.ok(!/someone in charge|\ba manager\b/.test(text), 'no "someone in charge" or "a manager"');
  assert.equal((text.match(/상급자/g) ?? []).length, 7);
  assert.equal((text.match(/supervisor/gi) ?? []).length, 7);
});

// English carries everything the Korean says in the three "AI 시대 응대" labs (2026-12-12).
for (const [rel, text] of [
  ['hard-call-lab/text.js', 'The item is tested the day after it is collected, and a faulty refund is made within 3 working days.'],
  ['hard-call-lab/text.js', 'The earliest visit is tomorrow between 9 a.m. and 12 noon,'],
  ['hard-call-lab/text.js', "It\\'s booked for tomorrow, 9 a.m. to 12 noon."],
  ['hard-call-lab/index.html', 'the four hard calls left once AI takes the easy questions'],
  ['ai-proxy-lab/text.js', 'then see the operating numbers of the procedure on the Team Leader screen.'],
  ['ai-proxy-lab/index.html', 'and seeing its operating numbers.'],
  ['ai-handoff-lab/index.html', 'what repeated explanations do to the operating numbers.'],
  ['ai-handoff-lab/text.js', 'May I just have the new address?'],
]) {
  test(`${rel} says: ${text.slice(0, 48)}`, () => {
    const body = read(rel);
    assert.ok(body.includes(text) || body.includes(text.replace(/\\'/g, "'")), `${rel} is missing: ${text}`);
  });
}

// "인정하기" can read as admitting fault; the stage is 공감하기 / Empathize (owner, 2026-12-13).
test('Agent First Steps 5: the second stage is 공감하기, in the diagram, the step and the review quiz', () => {
  const lesson = read('agent/lessons/05-customers.js');
  assert.ok(!lesson.includes('인정'), 'no 인정 left in the lesson');
  assert.ok(lesson.includes('node("acknowledge", "공감하기", 180, 92, "Empathize")'));
  assert.ok(lesson.includes('둘째 단계는 공감하기입니다. \\"많이 불편하셨겠습니다\\"처럼 고객의 불편한 마음을 먼저 알아줍니다.'));
  assert.ok(lesson.includes('The second stage is empathizing. Show first that you understand how they feel, with something like'));
  const quiz = read('review/data.js');
  assert.ok(quiz.includes('화난 고객의 말은 끝까지 듣고 공감합니다.'));
  assert.ok(quiz.includes('Listen to an angry customer and show you understand.'));
});
