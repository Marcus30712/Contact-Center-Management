// The Browse page (2026-11-25): the four reference cards moved off home.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { setupDom } from './dom.js';
import { renderBrowse, BROWSE_UI } from '../../browse/render.js';
import { BROWSE } from '../../home/data.js';
import { browseRedirect } from '../../home/start.js';

const DOC = readFileSync(new URL('../../docs/superpowers/specs/2026-11-25-role-home-copy.md', import.meta.url), 'utf8');
const row = (place) => DOC.split(/^## 5\. /m)[1].split('\n').find((l) => l.startsWith(`| ${place} |`)).slice(1, -1).split(' | ').map((c) => c.trim());

test('the page shows the title, intro and the four cards', () => {
  assert.deepEqual(BROWSE_UI.title, { ko: row('페이지 제목')[1], en: row('페이지 제목')[2] });
  assert.deepEqual(BROWSE_UI.intro, { ko: row('페이지 소개')[1], en: row('페이지 소개')[2] });
  for (const lang of ['ko', 'en']) {
    const { root } = setupDom();
    renderBrowse(root, lang);
    assert.equal(root.querySelector('h1').textContent, BROWSE_UI.title[lang]);
    assert.equal(root.querySelector('[data-intro]').textContent, BROWSE_UI.intro[lang]);
    assert.deepEqual([...root.querySelectorAll('a.card')].map((a) => a.getAttribute('href')), BROWSE.map((c) => `.${c.href}`), 'cards in BROWSE order, which is group order');
    assert.deepEqual([...root.querySelectorAll('a.card strong')].map((x) => x.textContent), BROWSE.map((c) => c.title[lang]));
    if (lang === 'en') assert.ok(!/[가-힣]/.test(root.textContent));
  }
});

test('the old browse address opens the browse page', () => {
  assert.equal(browseRedirect('https://x.test/kb/#browse'), 'https://x.test/kb/browse/');
  assert.equal(browseRedirect('https://x.test/kb/index.html#browse'), 'https://x.test/kb/browse/');
  assert.equal(browseRedirect('https://x.test/kb/#learn'), null);
  assert.equal(browseRedirect('https://x.test/kb/'), null);
});

// 2026-12-07: eight cards, so the page is split under three group headings on one screen.
test('three groups that fold, each with a heading, every card in exactly one', async () => {
  const { BROWSE_GROUPS } = await import('../../home/data.js');
  assert.deepEqual(BROWSE_GROUPS.map((g) => g.id), ['ai', 'numbers', 'reading']);
  for (const g of BROWSE_GROUPS) assert.deepEqual(g.title, { ko: row(`묶음 ${g.id}`)[1], en: row(`묶음 ${g.id}`)[2] });
  assert.deepEqual(BROWSE.map((c) => [c.href, c.group]), [
    ['./ai-proxy-lab/', 'ai'], ['./ai-handoff-lab/', 'ai'], ['./hard-call-lab/', 'ai'],
    ['./staffing-calculator/', 'numbers'], ['./recovery-lab/', 'numbers'],
    ['./codex/', 'reading'], ['./glossary/', 'reading'], ['./references/', 'reading'],
  ]);
  for (const lang of ['ko', 'en']) {
    const { root } = setupDom();
    renderBrowse(root, lang);
    const sections = [...root.querySelectorAll('details[data-group]')];
    assert.deepEqual(sections.map((s) => s.getAttribute('data-group')), ['ai', 'numbers', 'reading']);
    sections.forEach((sec, i) => {
      const h2 = sec.querySelector(':scope > summary > h2');
      assert.equal(h2.textContent, BROWSE_GROUPS[i].title[lang]);
      assert.ok(sec.open, 'every group starts open, so all labs show at first');
      assert.deepEqual([...sec.querySelectorAll('a.card')].map((x) => x.getAttribute('href')),
        BROWSE.filter((c) => c.group === BROWSE_GROUPS[i].id).map((c) => `.${c.href}`));
    });
    assert.equal(root.querySelectorAll('h1').length, 1);
  }
});
