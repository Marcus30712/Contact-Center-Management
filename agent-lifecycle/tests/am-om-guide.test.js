// 부매니저·매니저 상황별 길잡이 (2026-12-01). The tables in
// docs/superpowers/specs/2026-12-01-am-om-guide-design.md and the data files must agree.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { AM_GUIDE_UI, AM_GROUPS } from '../../am-guide/data.js';
import { OM_GUIDE_UI, OM_GROUPS } from '../../om-guide/data.js';
import { AM_LESSONS } from '../../am/lessons/index.js';
import { AMS_LESSONS } from '../../am-sop/lessons/index.js';
import { OM_LESSONS } from '../../om/lessons/index.js';
import { OMS_LESSONS } from '../../om-sop/lessons/index.js';
import { OM_UI } from '../../om/ui.js';
import { AML_LESSONS } from '../../am-lifecycle/lessons/index.js';
import { OML_LESSONS } from '../../om-lifecycle/lessons/index.js';
import { DAILY } from '../../codex/data/daily.js';
import { guideFor } from '../../guide/link.js';
import { renderGuide, newGuideState } from '../../guide/render.js';
import { renderLesson } from '../js/render/lesson.js';
import { setupDom, click } from './dom.js';

const DOC = readFileSync(new URL('../../docs/superpowers/specs/2026-12-01-am-om-guide-design.md', import.meta.url), 'utf8');
const GUIDES = {
  am: { ui: AM_GUIDE_UI, groups: AM_GROUPS, prefix: 'b', title: ['부매니저 상황별 길잡이', 'AM Situation Guide'] },
  om: { ui: OM_GUIDE_UI, groups: OM_GROUPS, prefix: 'o', title: ['매니저 상황별 길잡이', 'OM Situation Guide'] },
};
const COURSES = {
  'am/': { lessons: AM_LESSONS, name: (l) => ({ ko: `부매니저 첫걸음 레슨 ${l.order} · ${l.title.ko}`, en: `AM First Steps lesson ${l.order} · ${l.title.en}` }) },
  'am-sop/': { lessons: AMS_LESSONS, name: (l) => ({ ko: `부매니저 SOP · ${l.title.ko}`, en: `AM SOP · ${l.title.en}` }) },
  'om/': { lessons: OM_LESSONS, name: (l) => ({ ko: `매니저 첫걸음 레슨 ${l.order} · ${l.title.ko}`, en: `OM First Steps lesson ${l.order} · ${l.title.en}` }) },
  'om-sop/': { lessons: OMS_LESSONS, name: (l) => ({ ko: `매니저 SOP · ${l.title.ko}`, en: `OM SOP · ${l.title.en}` }) },
  'am-lifecycle/': { lessons: AML_LESSONS, name: (l) => ({ ko: `팀장 라이프사이클 레슨 ${l.order} · ${l.title.ko}`, en: `Team Leader Lifecycle lesson ${l.order} · ${l.title.en}` }) },
  'om-lifecycle/': { lessons: OML_LESSONS, name: (l) => ({ ko: `프로젝트 라이프사이클 레슨 ${l.order} · ${l.title.ko}`, en: `Project Lifecycle lesson ${l.order} · ${l.title.en}` }) },
};
const lessonOf = (href) => {
  const [, path, hash = ''] = href.match(/^\.\.\/([^#]+)(?:#(.*))?$/);
  const c = COURSES[path];
  return c ? { c, l: c.lessons.find((x) => `${x.id}-0` === hash) } : { path, hash };
};
const flat = (g) => g.groups.flatMap((group) => group.situations.map((s) => ({ group, s })));
const rowsOf = (prefix) => {
  const rows = [];
  for (const m of DOC.matchAll(new RegExp(`^\\| (${prefix}\\d+) \\|(.*?)\\| (.+?) \\| (.+?) \\| (.+?) \\|$`, 'gm'))) {
    rows.push({ id: m[1], group: m[2].trim() || rows.at(-1).group, text: m[3], first: m[4], then: m[5] });
  }
  return rows;
};
const EN = Object.fromEntries([...DOC.matchAll(/^\| ([^|]+?) \| ([^|]+?) \|$/gm)].map((m) => [m[1].trim(), m[2].trim()]));

for (const [role, g] of Object.entries(GUIDES)) {
  test(`${role} guide: twenty situations in six groups, the same as the table`, () => {
    const rows = rowsOf(g.prefix);
    assert.equal(rows.length, 20);
    assert.equal(g.groups.length, 6);
    assert.deepEqual(flat(g).map(({ s }) => s.id), Array.from({ length: 20 }, (_, i) => `${g.prefix}${i + 1}`));
    assert.deepEqual(flat(g).map(({ group, s }) => ({ id: s.id, group: `${group.chip.ko} / ${group.heading.ko}`, text: s.text.ko, first: s.first.title.ko, then: s.then.title.ko })), rows);
    assert.deepEqual([g.ui.title.ko, g.ui.title.en], g.title);
  });

  test(`${role} guide: every link goes to a place that exists and carries its current title`, () => {
    for (const { s } of flat(g)) {
      assert.notEqual(s.first.href, s.then.href, s.id);
      for (const link of [s.first, s.then]) {
        const found = lessonOf(link.href);
        if (found.c) {
          assert.ok(found.l, link.href);
          assert.deepEqual(link.title, found.c.name(found.l), link.href);
        } else if (found.path === 'codex/') {
          assert.ok(DAILY.roles.some((r) => `daily-${r.id}` === found.hash), link.href);
        } else assert.equal(link.href, '../staffing-calculator/');
      }
    }
  });

  test(`${role} guide: English is the table's English and has no Korean`, () => {
    for (const group of g.groups) {
      assert.equal(group.chip.en, EN[group.chip.ko], group.id);
      assert.equal(group.heading.en, EN[group.heading.ko], group.id);
      for (const s of group.situations) {
        assert.equal(s.text.en, EN[s.text.ko], s.id);
        for (const x of [s.text.en, s.first.title.en, s.then.title.en]) assert.ok(x && !/[가-힣]/.test(x), `${s.id}: ${x}`);
        assert.ok(!/\bteam leader\b/.test(s.text.en), s.id);
      }
    }
  });

  test(`${role} guide: the page shows seven chips and twenty closed situations, and a card opens to two links`, () => {
    for (const lang of ['ko', 'en']) {
      const { root } = setupDom();
      renderGuide(root, lang, newGuideState(), { ui: g.ui, groups: g.groups });
      assert.equal(root.querySelector('h1').textContent, g.ui.title[lang]);
      assert.equal(root.querySelectorAll('[data-tab]').length, 7);
      assert.equal(root.querySelectorAll('[data-card]').length, 20);
      if (lang === 'en') assert.ok(!/[가-힣]/.test(root.textContent));
    }
    const { root } = setupDom();
    renderGuide(root, 'ko', newGuideState(), { ui: g.ui, groups: g.groups });
    const card = root.querySelector(`[data-card="${g.prefix}1"]`);
    card.querySelector('button').click();
    const links = [...root.querySelector(`[data-card="${g.prefix}1"]`).querySelectorAll('a[data-go]')].map((a) => a.getAttribute('href'));
    assert.equal(links.length, 2);
    assert.ok(links[0].includes(`?guide=${g.prefix}1`), links[0]);
  });
}

test('guideFor finds AM and OM situations only on their own lesson', () => {
  assert.equal(guideFor('?guide=b4', 'am', 'leaders').id, 'b4');
  assert.equal(guideFor('?guide=b4', 'am', 'cover'), null);
  assert.equal(guideFor('?guide=b15', 'am-sop', 'cover').then.href, '../am/#cover-0');
  assert.equal(guideFor('?guide=o8', 'om', 'contract').id, 'o8');
  assert.equal(guideFor('?guide=o7', 'om-sop', 'staffing').then.href, '../staffing-calculator/');
  assert.equal(guideFor('?guide=o8', 'am', 'leaders'), null);
  assert.equal(guideFor('?guide=b17', 'am-lifecycle', 'select').then.href, '../am-lifecycle/#ninety-0');
  assert.equal(guideFor('?guide=o19', 'om-lifecycle', 'steady').then.href, '../om-sop/#pnl-0');
});

test('a lesson opened from the OM guide ends with its "then" link', () => {
  const { root } = setupDom();
  const o8 = guideFor('?guide=o8', 'om', 'contract');
  const lesson = OM_LESSONS.find((l) => l.id === 'contract');
  renderLesson(root, lesson, 99, 'ko', { onNavigate() {}, onComplete() {}, track: 'general', lessonCount: 8, text: OM_UI, guide: o8 });
  click(root.querySelector('[data-next]'));
  for (const q of lesson.checkpoint) click(root.querySelector(`[data-question="${q.id}"] [data-option="${q.answer}"]`));
  assert.equal(root.querySelector('[data-connection] a[data-guide-then]').getAttribute('href'), '../om-sop/#sla-0');
});

test('the AM and OM course apps settle the guide', () => {
  for (const dir of ['am', 'am-sop', 'om', 'om-sop', 'am-lifecycle', 'om-lifecycle']) {
    const src = readFileSync(new URL(`../../${dir}/app.js`, import.meta.url), 'utf8');
    assert.ok(src.includes(`settleGuide(location, history, '${dir}',`), dir);
    assert.ok(/\n\s+guide,\n/.test(src), `${dir} passes the guide to the lesson`);
  }
});
