// The Browse page (2026-11-25): reference material, reached from the bottom menu.
// Wording: docs/superpowers/specs/2026-11-25-role-home-copy.md §5; cards: home/data.js BROWSE.
import { h } from '../agent-lifecycle/js/render/dom.js';
import { t } from '../agent-lifecycle/js/engine/i18n.js';
import { BROWSE, BROWSE_GROUPS } from '../home/data.js';

export const BROWSE_UI = {
  title: { ko: '찾아보기', en: 'Browse' },
  intro: { ko: '연습해 보는 실험실과 필요할 때 꺼내 보는 자료입니다.', en: 'Labs to practice with, and material to pull up when you need it.' },
};

export function renderBrowse(root, lang) {
  const tr = (text) => t(text, lang).text;
  root.replaceChildren(
    h('header', { class: 'hm-head' }, [
      h('h1', { text: tr(BROWSE_UI.title) }),
      h('p', { class: 'hm-tagline', 'data-intro': true, text: tr(BROWSE_UI.intro) }),
    ]),
    // One group per folding block (2026-12-07), all open at first. Tap a heading to fold it. The cards are written for home (./x/);
    // from this page they are one folder up.
    ...BROWSE_GROUPS.map((g) => h('details', { class: 'hm-group', 'data-group': g.id, open: true }, [
      h('summary', { class: 'hm-group-head' }, h('h2', { class: 'hm-group-title', id: `browse-${g.id}`, text: tr(g.title) })),
      h('ul', { class: 'hm-cards' }, BROWSE.filter((c) => c.group === g.id).map((c) => h('li', {}, [
        h('a', { class: 'card', href: `.${c.href}` }, [h('strong', { text: tr(c.title) }), h('span', { text: tr(c.text) })]),
      ]))),
    ])),
  );
}
