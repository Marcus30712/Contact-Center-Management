// AM and OM review quizzes (2026-12-01). Korean and English must be the copy in
// docs/superpowers/specs/2026-12-01-am-om-review-quiz-copy-ko.md and .en.md.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fakeStorage } from './helpers.js';
import { setupDom, click } from './dom.js';
import { QUIZZES, REVIEW_UI } from '../../review/data.js';
import { REVIEW_KEY, loadReview, recordRun, unlocked } from '../../review/engine.js';
import { renderReview, newReviewView } from '../../review/render.js';
import { renderHome } from '../../home/render.js';
import { BADGES } from '../../practice/data.js';
import { checkBadges, courseFacts } from '../../practice/engine.js';
import { AM_LESSONS } from '../../am/lessons/index.js';
import { AMS_LESSONS } from '../../am-sop/lessons/index.js';
import { OM_LESSONS } from '../../om/lessons/index.js';
import { OMS_LESSONS } from '../../om-sop/lessons/index.js';

const doc = (lang) => readFileSync(new URL(`../../docs/superpowers/specs/2026-12-01-am-om-review-quiz-copy${lang === 'ko' ? '-ko' : '.en'}.md`, import.meta.url), 'utf8');
const cells = (line) => line.slice(1, -1).split(' | ').map((c) => c.trim());
const rowIn = (text, place) => cells(text.split('\n').find((l) => l.startsWith(`| ${place} |`)))[1];
function parseQuestion(block) {
  const q = { options: [] };
  for (const line of block.split('\n')) {
    if (!line.startsWith('| ') || line.startsWith('| 항목') || line.startsWith('|---')) continue;
    const [key, value] = cells(line);
    let m;
    if (key === '질문') q.prompt = value;
    else if ((m = key.match(/^보기 ([a-c]) \((오답|정답)\)$/))) {
      q.options.push({ id: m[1], text: value });
      if (m[2] === '정답') q.answer = m[1];
    } else if ((m = key.match(/^([a-c]) 피드백$/))) q.options.find((o) => o.id === m[1]).feedback = value;
    else if (key === '해설') q.explanation = value;
    else if (key === '관련 레슨') q.lessons = [...value.matchAll(/(.+?) \((\.\.\/\S+)\)(?: · |$)/g)].map((m2) => ({ title: m2[1], href: m2[2] }));
  }
  return q;
}
const ROLES = {
  am: { n: 4, ko: '부매니저', first: AM_LESSONS, sop: AMS_LESSONS, keys: ['am-course:v1', 'am-sop:v1'], dirs: ['am', 'am-sop'], names: [['부매니저 첫걸음 레슨', 'AM First Steps lesson'], ['부매니저 SOP', 'AM SOP']] },
  om: { n: 5, ko: '매니저', first: OM_LESSONS, sop: OMS_LESSONS, keys: ['om-course:v1', 'om-sop:v1'], dirs: ['om', 'om-sop'], names: [['매니저 첫걸음 레슨', 'OM First Steps lesson'], ['매니저 SOP', 'OM SOP']] },
};
const parsed = (text, n) => text.split(new RegExp(`^## 퀴즈 ${n}\\. `, 'm'))[1].split(/^## /m)[0].split(/^### 문제 \d+/m).slice(1).map(parseQuestion);
const section = (text, n) => text.split(new RegExp(`^## ${n}\\. `, 'm'))[1].split(/^## /m)[0];
const done = (lessons) => JSON.stringify({ completed: lessons.map((l) => l.id) });
function page(storage, role, lang = 'ko') {
  const { root } = setupDom();
  const view = newReviewView();
  const draw = () => renderReview(root, lang, storage, view, role, draw);
  draw();
  return root;
}

for (const [role, r] of Object.entries(ROLES)) {
  for (const lang of ['ko', 'en']) {
    test(`the ${role} quiz is the ${lang} copy, word for word`, () => {
      const text = doc(lang);
      const want = parsed(text, r.n);
      const qs = QUIZZES[role].questions;
      assert.equal(qs.length, 6);
      qs.forEach((q, i) => {
        const w = want[i];
        assert.equal(q.id, `${role}-q${i + 1}`);
        assert.equal(q.prompt[lang], w.prompt, q.id);
        assert.equal(q.answer, w.answer, q.id);
        assert.equal(q.explanation[lang], w.explanation, q.id);
        assert.deepEqual(q.options.map((o) => ({ id: o.id, text: o.text[lang], ...(o.feedback ? { feedback: o.feedback[lang] } : {}) })), w.options, q.id);
        assert.deepEqual(q.lessons.map((l) => ({ title: l.title[lang], href: l.href })), w.lessons, q.id);
      });
      assert.equal(QUIZZES[role].name[lang], rowIn(section(text, 1), `${r.ko} 퀴즈 이름`));
      assert.equal(QUIZZES[role].scope[lang], rowIn(section(text, 1), `${r.ko} 퀴즈 범위`));
      const badge = BADGES.find((b) => b.id === `review-${role}`);
      assert.equal(badge.name[lang], rowIn(section(text, 2), `${r.ko} 배지 이름`));
      assert.equal(badge.rule[lang], rowIn(section(text, 2), `${r.ko} 배지 조건`));
    });
  }

  test(`the ${role} quiz: answers over a, b and c, feedback only on wrong options, no Korean in English`, () => {
    const qs = QUIZZES[role].questions;
    for (const id of ['a', 'b', 'c']) assert.ok(qs.some((q) => q.answer === id), id);
    for (const q of qs) {
      for (const o of q.options) assert.equal(Boolean(o.feedback), o.id !== q.answer, `${q.id} ${o.id}`);
      for (const x of [q.prompt.en, q.explanation.en, ...q.options.flatMap((o) => [o.text.en, o.feedback?.en ?? ''])]) {
        assert.ok(!/[가-힣]/.test(x) && !/\bteam leader\b/.test(x), `${q.id}: ${x}`);
      }
    }
  });

  test(`the ${role} quiz: related lessons are real lessons, named by their titles`, () => {
    const courses = Object.fromEntries(r.dirs.map((d, i) => [`${d}/`, {
      lessons: i === 0 ? r.first : r.sop,
      name: (l) => (i === 0 ? { ko: `${r.names[0][0]} ${l.order} · ${l.title.ko}`, en: `${r.names[0][1]} ${l.order} · ${l.title.en}` } : { ko: `${r.names[1][0]} · ${l.title.ko}`, en: `${r.names[1][1]} · ${l.title.en}` }),
    }]));
    for (const q of QUIZZES[role].questions) {
      assert.ok(q.lessons.length >= 2, q.id);
      for (const link of q.lessons) {
        const [, path, id] = link.href.match(/^\.\.\/([^#]+)#(.+)-0$/);
        const l = courses[path].lessons.find((x) => x.id === id);
        assert.ok(l, link.href);
        assert.deepEqual(link.title, courses[path].name(l), link.href);
      }
    }
  });

  test(`the ${role} quiz opens once both ${role} courses are finished, and home shows its card then`, () => {
    const [k1, k2] = r.keys;
    assert.deepEqual(unlocked(fakeStorage(), role), { open: false, left: 16, next: { href: `../${r.dirs[0]}/#${r.first[0].id}-0` } });
    assert.deepEqual(unlocked(fakeStorage({ [k1]: done(r.first) }), role), { open: false, left: 8, next: { href: `../${r.dirs[1]}/#${r.sop[0].id}-0` } });
    assert.deepEqual(unlocked(fakeStorage({ [k1]: done(r.first), [k2]: done(r.sop) }), role), { open: true, left: 0, next: null });
    const card = (storage) => {
      const { root } = setupDom();
      renderHome(root, 'ko', storage, '2026-12-01', role);
      return root.querySelector('a[data-review-quiz]');
    };
    assert.equal(card(fakeStorage({ [k1]: done(r.first) })), null);
    assert.equal(card(fakeStorage({ [k1]: done(r.first), [k2]: done(r.sop) })).getAttribute('href'), `./review/#${role}`);
  });

  test(`passing the ${role} quiz awards its badge; the English run has no Korean`, () => {
    const s = fakeStorage({ [r.keys[0]]: done(r.first), [r.keys[1]]: done(r.sop) });
    const root = page(s, role);
    assert.equal(root.querySelector('[data-quiz]').getAttribute('data-quiz'), role);
    click(root.querySelector(`[data-start-quiz="${role}"]`));
    for (const q of QUIZZES[role].questions) {
      click(root.querySelector(`[data-option="${q.answer}"]`));
      click(root.querySelector('[data-next]'));
    }
    const badge = root.querySelector('[data-new-badge]');
    assert.ok(badge, 'badge shown');
    assert.ok(badge.textContent.includes(BADGES.find((b) => b.id === `review-${role}`).name.ko));
    assert.equal(loadReview(s)[role].passed, true);
    const key = role === 'am' ? 'reviewAm' : 'reviewOm';
    assert.equal(courseFacts(s, { answered: {}, days: [], badges: [] }, [])[key], true);
    assert.deepEqual(checkBadges({ answered: {}, days: [], badges: [] }, { today: '2026-12-01', [key]: true }), [`review-${role}`]);

    const en = page(fakeStorage({ [r.keys[0]]: done(r.first), [r.keys[1]]: done(r.sop) }), role, 'en');
    click(en.querySelector(`[data-start-quiz="${role}"]`));
    for (const q of QUIZZES[role].questions) {
      click(en.querySelector(`[data-option="${q.options.find((o) => o.id !== q.answer).id}"]`));
      assert.ok(!/[가-힣]/.test(en.textContent), q.id);
      click(en.querySelector('[data-next]'));
    }
    assert.ok(!/[가-힣]/.test(en.textContent), 'result');
  });
}

test('AM and OM records are kept beside the others', () => {
  const s = fakeStorage({ [REVIEW_KEY]: JSON.stringify({ sme: { best: 5, total: 6, passed: true } }) });
  assert.deepEqual(recordRun(s, 'om', 4, 6), { best: 4, total: 6, passed: false, firstPass: false });
  assert.deepEqual(loadReview(s), { sme: { best: 5, total: 6, passed: true }, om: { best: 4, total: 6, passed: false } });
  assert.ok(REVIEW_UI.nameAm.ko && REVIEW_UI.nameOm.en);
});
