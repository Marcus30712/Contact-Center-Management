// The OM SOP Library's first screen: the eight procedures as one numbered
// list, each with who takes part, like the team-lead SOP Library.
import { h } from '../agent-lifecycle/js/render/dom.js';
import { t } from '../agent-lifecycle/js/engine/i18n.js';
import { lessonHref } from '../agent-lifecycle/js/engine/router.js';
import { OMS_UI } from './ui.js';

export function renderOmSopHome(root, lessons, progress, lang) {
  const tr = (text) => t(text, lang).text;
  const done = new Set(progress.completed);
  document.documentElement.lang = lang;

  const card = (l) => h('li', {}, [
    h('a', { href: lessonHref(l.id, 0), 'data-om-sop': l.id, class: done.has(l.id) ? 'stage-card is-done' : 'stage-card' }, [
      h('span', { class: 'stage-card-num', text: String(l.order) }),
      h('span', { class: 'stage-card-text' }, [
        h('strong', { text: tr(l.title) }),
        h('span', { text: tr(l.subtitle) }),
        h('span', { class: 'sop-roles', 'data-roles': true, text: `${tr(OMS_UI.rolesLabel)}: ${tr(l.roles)}` }),
      ]),
      h('span', { class: 'stage-card-done', 'data-done': true, text: done.has(l.id) ? `✓ ${tr(OMS_UI.done)}` : '' }),
    ]),
  ]);

  root.replaceChildren(
    h('header', { class: 'home-head' }, [
      h('h1', { text: tr(OMS_UI.courseTitle) }),
      h('p', { class: 'tagline', text: tr(OMS_UI.courseTagline) }),
      h('p', { class: 'track-hint', 'data-list-note': true, text: tr(OMS_UI.listNote) }),
    ]),
    h('ol', { class: 'stage-list sop-list', 'data-om-sop-list': true }, [...lessons].sort((a, b) => a.order - b.order).map(card)),
  );
}
