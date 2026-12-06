import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { setupDom, click } from './dom.js';
import { mountHandoffLab } from '../../ai-handoff-lab/lab.js';

function mount(hash = '') {
  const { document, root, window } = setupDom();
  const lang = document.createElement('div'); document.body.prepend(lang);
  const store = new Map();
  const storage = { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, v) };
  const loc = { hash };
  const page = mountHandoffLab(root, lang, storage, loc);
  const go = (h) => { loc.hash = h; page.draw(); };
  const slide = (id, v) => {
    const s = root.querySelector(`input[data-input="${id}"]`);
    s.value = String(v);
    s.dispatchEvent(new window.Event('input', { bubbles: true }));
  };
  return { root, lang, go, slide, q: (s) => root.querySelector(s), window, document, store };
}
const english = (m) => click(m.lang.querySelector('[data-lang="en"]'));

test('agent screen by default, team leader screen on #manager', () => {
  const m = mount();
  assert.equal(m.q('h1').textContent, 'AI 인계 실험실');
  assert.match(m.q('.tagline').textContent, /^보이스봇이나 챗봇이 풀지 못한 문의가 넘어오면/);
  assert.ok(m.q('[data-practice]'));
  assert.equal(m.q('a[data-tab="agent"]').getAttribute('aria-current'), 'page');
  assert.equal(m.q('a[data-tab="manager"]').getAttribute('aria-current'), null);
  assert.equal(m.document.title, '상담사 화면 · AI 인계 실험실');
  m.go('#manager');
  assert.ok(m.q('[data-verdict]'));
  assert.ok(!m.q('[data-practice]'));
  assert.equal(m.q('a[data-tab="manager"]').getAttribute('aria-current'), 'page');
  assert.equal(m.document.title, '팀장 화면 · AI 인계 실험실');
  m.go('#something-else');
  assert.ok(m.q('[data-practice]'));
  assert.equal(m.q('a[data-back]').getAttribute('href'), '../');
});

test('state survives: the channel, the slider values and an opened evidence box', () => {
  const m = mount();
  click(m.q('[data-channel="chat"]'));
  assert.equal(m.q('[data-channel="chat"]').getAttribute('aria-pressed'), 'true');
  assert.equal(m.document.activeElement, m.q('[data-channel="chat"]'));
  const box = m.q('details[data-evidence]');
  box.open = true;
  box.dispatchEvent(new m.window.Event('toggle'));
  m.go('#manager');
  m.slide('handoffShare', 40); m.slide('repeatShare', 80); m.slide('repeatMin', 1.5);
  assert.equal(m.q('[data-verdict]').getAttribute('data-verdict-kind'), 'cost');
  english(m);
  assert.equal(m.q('[data-verdict]').getAttribute('data-verdict-kind'), 'cost');
  assert.equal(m.q('[data-value="handoffShare"]').textContent, '40%');
  assert.ok(m.q('details[data-evidence]').open);
  m.go('#agent');
  assert.equal(m.q('[data-channel="chat"]').getAttribute('aria-pressed'), 'true');
  assert.equal(m.q('[data-channel="chat"]').textContent, 'Chat');
  assert.ok(m.q('details[data-evidence]').open);
  m.go('#manager');
  assert.equal(m.q('[data-value="repeatMin"]').textContent, '1.5 min');
});

test('changing the channel restarts the practice', () => {
  const m = mount();
  click(m.q('[data-option="b"]'));
  click(m.q('[data-action="next"]'));
  assert.equal(m.q('[data-progress]').textContent, '상황 2 / 3');
  click(m.q('[data-channel="chat"]'));
  assert.equal(m.q('[data-progress]').textContent, '상황 1 / 3');
  assert.match(m.q('dl[data-memo]').textContent, /정민아/);
});

test('English screen: no Hangul in the page text or attributes on either tab', () => {
  const m = mount();
  english(m);
  assert.equal(m.q('h1').textContent, 'AI Handoff Lab');
  assert.equal(m.document.title, 'Agent screen · AI Handoff Lab');
  assert.equal(m.document.documentElement.lang, 'en');
  assert.ok(!/[가-힣]/.test(m.root.innerHTML), m.root.innerHTML.match(/[^<>]{0,20}[가-힣]+[^<>]{0,20}/)?.[0]);
  m.go('#manager');
  assert.equal(m.document.title, 'Team Leader screen · AI Handoff Lab');
  assert.ok(!/[가-힣]/.test(m.root.innerHTML));
  assert.equal(m.store.get('agent-lifecycle-course:lang'), 'en');
});

test('the market evidence is folded between the intro and the tabs and links to the reports', () => {
  const m = mount();
  for (const hash of ['#agent', '#manager']) {
    m.go(hash);
    const box = m.q('details[data-evidence]');
    assert.ok(!box.hasAttribute('open'), 'folded until asked for');
    assert.equal(box.querySelector('summary').textContent, '시장 근거');
    assert.equal(box.querySelectorAll('li').length, 3);
    assert.match(box.querySelector('[data-evidence-note]').textContent, /수치보다 방향/);
    assert.equal(box.querySelector('a[data-evidence-link]').getAttribute('href'), '../references/#reports');
    assert.ok(m.q('header').compareDocumentPosition(box) & 4, 'after the header');
    assert.ok(box.compareDocumentPosition(m.q('nav[data-tabs]')) & 4, 'before the tabs');
  }
});

test('the page loads its script, both style sheets, and says what it is', () => {
  const html = readFileSync(new URL('../../ai-handoff-lab/index.html', import.meta.url), 'utf8');
  assert.match(html, /<title>AI 인계 실험실<\/title>/);
  assert.match(html, /<meta name="description" content="[^"]{40,}"/);
  for (const ref of ['../ai-proxy-lab/proxy.css', './handoff.css', '../staffing-calculator/calculator.css', './handoff.js', '../shared/appbar.js', '../shared/theme-boot.js', '../manifest.webmanifest']) assert.ok(html.includes(`"${ref}"`), ref);
  assert.ok(html.indexOf('proxy.css') < html.indexOf('handoff.css'), 'the lab\'s own styles come last');
  const entry = readFileSync(new URL('../../ai-handoff-lab/handoff.js', import.meta.url), 'utf8');
  assert.match(entry, /mountHandoffLab\(/);
  assert.match(entry, /hashchange/);
});

test('Browse lists the lab straight after the AI Proxy Lab, in the design\'s words', async () => {
  const { BROWSE } = await import('../../home/data.js');
  const hrefs = BROWSE.map((c) => c.href);
  assert.equal(hrefs[hrefs.indexOf('./ai-proxy-lab/') + 1], './ai-handoff-lab/');
  const card = BROWSE.find((c) => c.href === './ai-handoff-lab/');
  assert.deepEqual(card.title, { ko: 'AI 인계 실험실', en: 'AI Handoff Lab' });
  assert.equal(card.text.ko, '보이스봇이나 챗봇이 넘긴 문의를 고객이 다시 설명하지 않게 이어받는 연습을 하고, 다시 설명하는 시간이 필요 인원에 주는 영향을 확인합니다.');
  assert.ok(card.text.en.length > 40 && !/[가-힣]/.test(card.text.en));
  const spec = readFileSync(new URL('../../docs/superpowers/specs/2026-12-07-ai-handoff-lab-design.md', import.meta.url), 'utf8');
  assert.ok(spec.includes(card.text.ko));
});

// From the final review: a one-line option sat centred on wide screens.
test('option sentences start at the left edge of their button', () => {
  const css = readFileSync(new URL('../../ai-handoff-lab/handoff.css', import.meta.url), 'utf8');
  const at = css.indexOf('.hx-option {');
  assert.ok(css.slice(at, css.indexOf('}', at)).includes('justify-content: flex-start'));
});
