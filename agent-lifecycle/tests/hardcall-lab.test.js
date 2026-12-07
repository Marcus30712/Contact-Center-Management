import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { setupDom, click } from './dom.js';
import { mountHardCallLab } from '../../hard-call-lab/lab.js';
import { HARDCALL_TEXT as T } from '../../hard-call-lab/text.js';

const S = T.scenarios;
function mount(hash = '') {
  const { document, root, window } = setupDom();
  const lang = document.createElement('div'); document.body.prepend(lang);
  const store = new Map();
  const storage = { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, v) };
  const loc = { hash };
  const page = mountHardCallLab(root, lang, storage, loc);
  const go = (h) => { loc.hash = h; page.draw(); };
  const q = (s) => root.querySelector(s);
  const play = (n, grades) => {
    click(q(`[data-scenario="${S[n].id}"]`));
    grades.forEach((g, i) => {
      click(q(`[data-option="${S[n].turns[i].options.find((o) => o.grade === g).id}"]`));
      click(q('[data-action="next"]'));
    });
  };
  return { root, lang, go, q, play, document, window, loc };
}
const english = (m) => click(m.lang.querySelector('[data-lang="en"]'));

test('agent screen by default, team leader screen on #manager', () => {
  const m = mount();
  assert.equal(m.q('h1').textContent, '어려운 콜 실험실');
  assert.equal(m.q('.tagline').textContent, T.intro.ko);
  assert.ok(m.q('[data-scenario]'));
  assert.equal(m.q('a[data-tab="agent"]').getAttribute('aria-current'), 'page');
  assert.equal(m.document.title, '상담사 화면 · 어려운 콜 실험실');
  m.go('#manager');
  assert.equal(m.q('a[data-tab="manager"]').getAttribute('aria-current'), 'page');
  assert.ok(m.q('[data-empty]'));
  assert.equal(m.document.title, '팀장 화면 · 어려운 콜 실험실');
});

test('finished runs show on the team leader screen, and a repeat keeps the last', () => {
  const m = mount();
  m.play(0, ['bad', 'bad', 'bad', 'bad']);
  click(m.q('[data-action="again"]'));
  [0, 1, 2, 3].forEach((i) => {
    click(m.q(`[data-option="${S[0].turns[i].options.find((o) => o.grade === 'best').id}"]`));
    click(m.q('[data-action="next"]'));
  });
  m.go('#manager');
  assert.equal(m.q('[data-readiness]').getAttribute('data-level'), 'ready');
  assert.equal(m.q('[data-scenario-table] tbody td:last-child').textContent, '4/4');
});

test('keeps progress across tabs', () => {
  const m = mount();
  click(m.q(`[data-scenario="${S[1].id}"]`));
  click(m.q('[data-option="a"]'));
  m.go('#manager');
  assert.ok(m.q('[data-empty]'), 'an unfinished run is not counted');
  m.go('#agent');
  assert.equal(m.q('h2').textContent, S[1].title.ko);
  assert.ok(m.q('[data-said]'));
  assert.ok(m.q('[data-action="next"]'));
});

test('language redraw keeps the run and the evidence box state', () => {
  const m = mount();
  const box = m.q('[data-evidence]');
  assert.equal(box.querySelector('summary').textContent, '시장 근거');
  assert.equal(box.querySelectorAll('li').length, 3);
  box.open = true; box.dispatchEvent(new m.window.Event('toggle'));
  click(m.q(`[data-scenario="${S[2].id}"]`));
  click(m.q('[data-option="b"]'));
  english(m);
  assert.equal(m.q('h1').textContent, 'Hard Call Lab');
  assert.equal(m.q('h2').textContent, S[2].title.en);
  assert.equal(m.q('[data-said]').textContent, S[2].turns[0].options[1].say.en);
  assert.equal(m.q('[data-evidence]').open, true);
  assert.equal(m.q('[data-evidence-link]').getAttribute('href'), '../references/#reports');
});

test('the empty team leader screen button goes to the agent tab', () => {
  const m = mount('#manager');
  click(m.q('[data-action="to-agent"]'));
  assert.equal(m.loc.hash, '#agent');
});

test('the page loads its styles and scripts', () => {
  const html = readFileSync(new URL('../../hard-call-lab/index.html', import.meta.url), 'utf8');
  assert.match(html, /<title>어려운 콜 실험실<\/title>/);
  for (const ref of ['../ai-proxy-lab/proxy.css', './hardcall.css', './hardcall.js', '../shared/appbar.js', '../shared/theme-boot.js']) assert.ok(html.includes(ref), ref);
});

test('the lab is on the browse page, in References and in both READMEs', async () => {
  const { BROWSE } = await import('../../home/data.js');
  const { BROWSE_UI } = await import('../../browse/render.js');
  const card = BROWSE.find((c) => c.href === './hard-call-lab/');
  assert.deepEqual([card.title.ko, card.title.en], ['어려운 콜 실험실', 'Hard Call Lab']);
  assert.equal(BROWSE[BROWSE.indexOf(card) - 1].href, './ai-handoff-lab/');
  assert.equal(card.group, 'ai'); // the intro no longer lists names (2026-12-07); the group heading does the job
  assert.ok(BROWSE_UI.intro.ko.length > 10);
  const R = await import('../../references/text.js');
  assert.deepEqual(R.REFERENCE_HARDCALL_REPORTS.map((r) => r.firm), ['CX Dive', 'Verint', 'Gartner']);
  for (const r of R.REFERENCE_HARDCALL_REPORTS) {
    assert.ok(r.text.ko.startsWith(r.firm) && r.text.en.startsWith(r.firm));
    assert.ok(!/[가-힣]/.test(r.text.en));
    assert.match(r.url, /^https:\/\//);
  }
  assert.match(R.REFERENCES_TEXT.hardCallReportIntro.ko, /^어려운 콜 실험실/);
  assert.equal(R.REFERENCES_TEXT.hardCallLabLink.ko, '어려운 콜 실험실 열기');
  const js = readFileSync(new URL('../../references/references.js', import.meta.url), 'utf8');
  assert.ok(js.indexOf('REFERENCE_HARDCALL_REPORTS.map') > js.indexOf('REFERENCE_AI_MIX_REPORTS.map'));
  assert.ok(js.indexOf('REFERENCE_HARDCALL_REPORTS.map') < js.indexOf('T.reportNote'));
  assert.match(js, /'data-hard-call-lab-link': true, href: '\.\.\/hard-call-lab\/'/);
  for (const f of ['README.md', 'README.en.md']) assert.ok(readFileSync(new URL(`../../${f}`, import.meta.url), 'utf8').includes('[`hard-call-lab/`](hard-call-lab/)'), f);
  assert.ok(readFileSync(new URL('../../LICENSE-CONTENT', import.meta.url), 'utf8').includes('hard-call-lab/text.js'));
});
