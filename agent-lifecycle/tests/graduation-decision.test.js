// Who a new agent meets, and who decides graduation (2026-12-11, LOG 124).
// The owner's field rule: the trainer and the TL pass on results and feedback;
// the manager decides graduation and any extra Nesting, because the manager is
// the one who reports headcount, training dropouts and resignations to the client.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';

const ROOT = new URL('../../', import.meta.url);
const SKIP = new Set(['node_modules', 'tests', 'scripts', 'tools', 'docs', '.git', '.superpowers', 'sw.js']);
function walk(dir, out = []) {
  for (const name of readdirSync(new URL(dir, ROOT))) {
    if (SKIP.has(name)) continue;
    const rel = dir + name;
    if (statSync(new URL(rel, ROOT)).isDirectory()) walk(`${rel}/`, out);
    else if (name.endsWith('.js')) out.push(rel);
  }
  return out;
}
const read = (rel) => readFileSync(new URL(rel, ROOT), 'utf8');
const FILES = walk('');

const OLD = [
  /트레이너와 팀장이 (함께 )?(수료|정합)/, /수료 여부는 (트레이너와 )?팀장(이|과 함께) /, /유나와 함께 수료를 미루고/, /트레이너와 함께 수료를 미루고/,
  /trainer and (the )?TL decide/, /decide with the TL who graduates/, /[Dd]ecide with (Yuna|the trainer) to hold back/,
];

test('nowhere does the TL decide graduation', () => {
  const found = [];
  for (const rel of FILES) for (const re of OLD) if (re.test(read(rel))) found.push(`${rel}: ${re}`);
  assert.deepEqual(found, []);
});

const HAS = {
  'agent/lessons/01-start.js': [
    '여기서부터 실무 교육·체험까지는 인사 담당자, 트레이너, 품질전문가, 직무전문가를 만납니다.',
    'From here through OJT and Nesting, the people you meet are HR, the trainer, QA and the SME.',
    '실무 체험이 끝날 때 트레이너와 팀장이 의견을 전하고, 매니저가 수료 여부를 정합니다.',
    'the trainer and TL give their feedback, and the manager decides whether you graduate.',
    '수료하면 정식 팀에 합류해 팀장과 팀 동료를 만나고, 혼자 문의를 받기 시작합니다.',
    'you join the regular team, meet your TL and teammates, and start handling contacts on your own.',
    '사람은 단계마다 익힙니다.',
    '실전 배치 뒤에는 팀장 수진과 플로어 선임 준호를 만납니다.',
    'After Go Live you meet Sujin, your TL, and Junho, a senior agent on the floor.',
    '첫 주, 지민은 만나는 사람들의 이름이 잘 외워지지 않습니다.',
  ],
  'agent-lifecycle/js/lessons/03-nesting.js': [
    '트레이너와 팀장이 교육 결과와 의견을 전하고, 매니저가 수료를 정합니다.',
    '고객사에 인원과 교육 탈락, 퇴사를 보고하는 사람이 매니저이기 때문입니다.',
    'the manager is the one who reports headcount, training dropouts and resignations to the client.',
  ],
  'sme-lifecycle/lessons/01-trainee.js': [
    '수료 여부는 트레이너와 팀장의 의견을 듣고 매니저가 정합니다.',
    '수료는 실무 체험이 끝날 때 매니저가 정합니다.',
    'The manager decides on graduation when Nesting ends.',
  ],
  'sme-lifecycle/lessons/02-graduate.js': [
    '수료해 정식 팀으로 보낼지 실무 체험을 늘릴지는 매니저가 정합니다.',
    '고객사에 인원과 교육 탈락, 퇴사를 보고하는 사람이 매니저이기 때문입니다.',
    'The manager decides whether he graduates to a regular team or stays longer in Nesting.',
  ],
  'tl-support/lessons/04-trainers.js': [
    '유나와 함께 매니저에게 수료를 미루자는 의견과 실무 체험 연장이나 추가 교육 안을 전하고, 매니저가 정합니다.',
    '트레이너와 함께 매니저에게 수료를 미루자는 의견을 전하고, 실무 체험 연장이나 추가 교육을 제안한다.',
    'With the trainer, tell the manager that graduation should wait, and propose longer Nesting or extra training.',
  ],
  'agent-career/lessons/hidden-trainer.js': [
    '교육 결과와 의견을 매니저에게 전하고, 수료 여부는 매니저가 정합니다.',
  ],
};

for (const [rel, list] of Object.entries(HAS)) {
  for (const s of list) {
    test(`${rel} says: ${s.slice(0, 44)}`, () => {
      assert.ok(read(rel).includes(s), `${rel} is missing: ${s}`);
    });
  }
}

test('onboarding no longer introduces the TL and teammates', () => {
  assert.ok(!read('agent/lessons/01-start.js').includes('팀장과 동료, 직무전문가의 얼굴'));
});
