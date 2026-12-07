import { test } from 'node:test';
import assert from 'node:assert/strict';
import { setupDom, click } from './dom.js';
import { renderManager } from '../../hard-call-lab/render-manager.js';
import { HARDCALL_TEXT as T } from '../../hard-call-lab/text.js';

const S = T.scenarios;
const picks = (n, grades) => grades.map((g, i) => S[n].turns[i].options.find((o) => o.grade === g).id);
const four = {
  [S[0].id]: picks(0, ['best', 'best', 'best', 'best']),
  [S[1].id]: picks(1, ['ok', 'best', 'ok', 'ok']),
  [S[2].id]: picks(2, ['ok', 'ok', 'bad', 'ok']),
  [S[3].id]: picks(3, ['bad', 'best', 'best', 'best']),
};
function mount(runs, lang = 'ko') {
  const { root, document } = setupDom();
  const calls = [];
  renderManager(root, runs, lang, { onGoAgent: () => calls.push('agent') });
  const q = (s) => root.querySelector(s);
  const all = (s) => [...root.querySelectorAll(s)];
  return { root, q, all, calls, document };
}

test('nothing finished: the empty line and a button to the agent screen', () => {
  const m = mount({});
  assert.equal(m.q('[data-empty]').textContent, T.empty.ko);
  click(m.q('[data-action="to-agent"]'));
  assert.deepEqual(m.calls, ['agent']);
  assert.equal(m.q('[data-readiness]'), null);
  assert.ok(m.q('[data-limits]'));
});

test('four finished runs: readiness, the situation table and the task table', () => {
  const m = mount(four);
  assert.equal(m.q('[data-readiness]').getAttribute('data-level'), 'almost');
  assert.equal(m.q('[data-readiness]').textContent, T.readiness.almost.ko.replace('{p}', '50'));
  assert.equal(m.q('[data-done-count]').textContent, '네 상황 중 4개를 끝냈습니다.');
  const rows = m.all('[data-scenario-table] tbody tr').map((tr) => [...tr.children].map((td) => td.textContent));
  assert.deepEqual(rows, [
    ['챗봇에서 지친 고객', '해결', '화남 → 진정됨', '4/4'],
    ['AI가 약속했다는 고객', '해결', '불편함 → 누그러짐', '1/4'],
    ['정책 예외 요청', '악화', '화남 → 매우 화남', '0/4'],
    ['상급자 바꿔 달라는 고객', '해결', '매우 화남 → 누그러짐', '3/4'],
  ]);
  const skills = m.all('[data-skill-table] tbody tr').map((tr) => [...tr.children].map((td) => td.textContent));
  assert.deepEqual(skills, [['첫 반응', '1/4'], ['확인', '3/4'], ['해결·판단', '2/4'], ['마무리', '2/4']]);
  assert.equal(m.q('[data-coach] p').textContent, T.coach.open.ko);
  assert.deepEqual([...m.q('[data-scenario-table] tbody tr').querySelectorAll('td')].map((td) => td.getAttribute('data-label')), ['결과', '고객 감정', '좋은 선택']);
  assert.equal(m.q('[data-skill-table] tbody td').getAttribute('data-label'), '좋은 선택');
  assert.equal(m.q('[data-save-note]').textContent, T.saveNote.ko);
});

test('the review list names the situation and the note, and caps at 8', () => {
  const m = mount(four);
  const lines = m.all('[data-review] li').map((li) => li.textContent);
  assert.equal(lines.length, 8);
  const o = S[1].turns[0].options.find((x) => x.id === four[S[1].id][0]);
  assert.equal(lines[0], `AI가 약속했다는 고객: ${o.note.ko}`);
  const allBad = Object.fromEntries(S.map((s, n) => [s.id, picks(n, ['bad', 'bad', 'bad', 'bad'])]));
  assert.equal(mount(allBad).all('[data-review] li').length, 8);
});

test('all best: ready, and no review list', () => {
  const m = mount({ [S[0].id]: picks(0, ['best', 'best', 'best', 'best']) });
  assert.equal(m.q('[data-readiness]').getAttribute('data-level'), 'ready');
  assert.equal(m.q('[data-review]'), null);
  assert.equal(m.q('[data-done-count]').textContent, '네 상황 중 1개를 끝냈습니다. 남은 상황도 해 보세요.');
  assert.ok(!m.root.textContent.includes('null'));
  assert.equal(m.q('[data-coach] p').textContent, T.coachAll.ko);
  assert.equal(T.coachAll.ko, '오늘 고른 말 가운데 실제 콜에서 가장 쓰기 어려울 것 같은 말은 무엇이고, 왜 그런가요?');
});

test('English', () => {
  const m = mount(four, 'en');
  assert.equal(m.q('[data-readiness]').textContent, T.readiness.almost.en.replace('{p}', '50'));
  assert.equal(m.q('[data-scenario-table] tbody td:last-child').textContent, '4 of 4');
});
