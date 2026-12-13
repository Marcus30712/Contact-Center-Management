// 등장인물 줄 · 본문 직급 표시 on the lesson screen (2026-11-28).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { setupDom, click } from './dom.js';
import { renderLesson } from '../js/render/lesson.js';
import { AMS_LESSONS } from '../../am-sop/lessons/index.js';
import { AMS_UI } from '../../am-sop/ui.js';
import { AS_LESSONS } from '../../agent-sop/lessons/index.js';
import { AS_UI } from '../../agent-sop/ui.js';

function open(lessons, ui, id, step = 0, lang = 'ko') {
  const { root } = setupDom();
  renderLesson(root, lessons.find((l) => l.id === id), step, lang, { onNavigate() {}, onComplete() {}, track: 'general', lessonCount: lessons.length, text: ui });
  return root;
}
const chips = (root) => [...root.querySelectorAll('[data-cast] [data-cast-person]')].map((c) => [c.textContent, c.getAttribute('data-role')]);

test('the cast row sits under the subtitle with "name (role)" chips', () => {
  const root = open(AMS_LESSONS, AMS_UI, 'backup', 2);
  const row = root.querySelector('.lesson-head [data-cast]');
  assert.ok(row, 'cast row in the header');
  assert.equal(row.previousElementSibling.className.includes('subtitle') || row.previousElementSibling.hasAttribute('data-translation-note'), true);
  assert.equal(row.querySelector('[data-cast-label]').textContent, '등장인물');
  assert.deepEqual(chips(root), [['하린 (직무전문가)', 'sme'], ['수진 (팀장)', 'tl'], ['유키 (팀장)', 'tl'], ['태오 (팀장)', 'tl'], ['민석 (부매니저)', 'am']]);
  const en = open(AMS_LESSONS, AMS_UI, 'backup', 2, 'en');
  assert.equal(en.querySelector('[data-cast-label]').textContent, 'People');
  assert.deepEqual(chips(en).map(([t]) => t), ['Harin (SME)', 'Sujin (TL)', 'Yuki (TL)', 'Taeo (TL)', 'Minseok (AM)']);
});

// Chips are for the cast row only; the text below names roles in plain words (owner, 2026-12-14).
test('the caption names roles in plain text: no chips below the cast row', () => {
  const root = open(AMS_LESSONS, AMS_UI, 'backup', 2);
  const cap = root.querySelector('[data-caption]');
  assert.equal(cap.querySelector('[data-role-pill], .role-pill, [data-pill-wrap]'), null);
  assert.equal(cap.children.length, 0, 'plain text, no wrappers');
  assert.ok(cap.textContent.includes('수진 팀장의 휴가 동안 직무전문가가 허들, 실시간 응대 관리, 상담사 질문 같은 현장 실무를 대행합니다.'));
  assert.ok(cap.textContent.includes('고객사 보고는 부매니저가 대행합니다.'));
  assert.ok(root.querySelectorAll('[data-cast] .role-pill').length > 0, 'the cast row keeps its chips');
});

test('English body text writes agent, manager and trainer in lower case, acronyms as they are', () => {
  const cap = open(AMS_LESSONS, AMS_UI, 'backup', 2, 'en').querySelector('[data-caption]');
  assert.equal(cap.querySelector('.role-pill'), null);
  assert.ok(/\bthe SME\b/.test(cap.textContent) && /\bthe AM\b|\bThe AM\b/.test(cap.textContent), cap.textContent);
  assert.ok(!/\b(?:Agent|Manager|Trainer)\b(?! First| Lifecycle| Career)/.test(cap.textContent.replace(/^[A-Z]/, '')), cap.textContent);
});

test('checkpoint prompts, options and explanations name roles in plain text too; quotes keep names', () => {
  const root = open(AS_LESSONS, AS_UI, 'request');
  click(root.querySelector('[data-next]'));
  const q = root.querySelector('[data-question]');
  assert.equal(q.querySelector('.role-pill'), null, 'no chips in the question');
  assert.ok(/상담사|팀장|직무전문가/.test(q.querySelector('[data-prompt]').textContent), 'the prompt names a role');
  const quoted = [...root.querySelectorAll('[data-option]')].find((b) => b.textContent.includes('"'));
  if (quoted) assert.ok(!/직무전문가/.test(quoted.textContent.match(/"[^"]*"/)[0]) || quoted.textContent.includes('하린'));
  click(q.querySelector('[data-option]'));
  assert.ok(q.querySelector('[data-explanation]').textContent.length > 0);
});

test('a lesson with no people shows no cast row', () => {
  const lesson = { ...AS_LESSONS[0], steps: AS_LESSONS[0].steps.map((s) => ({ ...s, caption: { ko: '사람 없음', en: 'No one' } })), checkpoint: [], connection: { ...AS_LESSONS[0].connection, text: { ko: '다음', en: 'Next' } } };
  const { root } = setupDom();
  renderLesson(root, lesson, 0, 'ko', { onNavigate() {}, onComplete() {}, track: 'general', lessonCount: 8, text: AS_UI });
  assert.equal(root.querySelector('[data-cast]'), null);
});
