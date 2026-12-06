// The AI Proxy Lab page: one header and two tabs over one state.
// "#manager" opens the team leader screen; anything else the agent screen.
// The channel and slider values live here, so they survive tab and language changes.
import { loadLang, saveLang, t } from '../agent-lifecycle/js/engine/i18n.js';
import { renderLangToggle } from '../agent-lifecycle/js/render/langToggle.js';
import { h } from '../agent-lifecycle/js/render/dom.js';
import { proxyInitial } from './model.js';
import { PROXY_TEXT as T } from './text.js';
import { renderAgent } from './render-agent.js';
import { renderManager } from './render-manager.js';

export function mountProxyLab(app, langRoot, storage, loc) {
  let lang = loadLang(storage);
  let channel = 'phone';
  let values = proxyInitial();
  let evidenceOpen = false;

  const tabOf = () => (loc.hash === '#manager' ? 'manager' : 'agent');

  function draw({ focusTab = false } = {}) {
    const tab = tabOf();
    const tr = (x) => t(x, lang).text;
    document.documentElement.lang = lang;
    document.title = `${tr(tab === 'manager' ? T.tabManager : T.tabAgent)} · ${tr(T.title)}`;
    renderLangToggle(langRoot, lang, (next) => {
      lang = next;
      saveLang(storage, lang);
      draw();
      langRoot.querySelector(`[data-lang="${lang}"]`)?.focus();
    });

    const link = (id, href, label) => h('a', {
      class: 'lab-tab', 'data-tab': id, href, 'aria-current': id === tab ? 'page' : null, text: tr(label),
    });
    const body = h('div', { class: 'px-body', 'data-tab-body': tab });
    // Market evidence (2026-12-06): folded under the intro on both screens. The
    // whole page redraws on a tab, channel or language change, so the box
    // remembers whether the reader opened it.
    const evidence = h('details', { class: 'lab-limits px-evidence', 'data-evidence': true, open: evidenceOpen }, [
      h('summary', { text: tr(T.evidenceSummary) }),
      h('ul', {}, T.evidence.map((line) => h('li', { text: tr(line) }))),
      h('p', { class: 'px-law-link', 'data-evidence-note': true, text: tr(T.evidenceNote) }),
      h('p', { class: 'px-law-link' }, [h('a', { 'data-evidence-link': true, href: '../references/#reports', text: tr(T.evidenceLink) })]),
    ]);
    evidence.addEventListener('toggle', () => { evidenceOpen = evidence.open; });
    app.replaceChildren(
      h('header', { class: 'glossary-head' }, [
        h('a', { class: 'home-link', 'data-back': true, href: '../', text: `← ${tr(T.back)}` }),
        h('h1', { text: tr(T.title) }),
        h('p', { class: 'tagline', text: tr(T.intro) }),
      ]),
      evidence,
      h('nav', { class: 'lab-tabs', 'data-tabs': true, 'aria-label': tr(T.tabsLabel) }, [
        link('agent', '#agent', T.tabAgent),
        link('manager', '#manager', T.tabManager),
      ]),
      body,
    );

    if (tab === 'manager') {
      const view = renderManager(body, values, lang, {
        onInput: (id, v) => { values = { ...values, [id]: v }; view.update(values); },
      });
    } else {
      renderAgent(body, { channel }, lang, {
        onChannel: (next) => {
          channel = next;
          draw();
          app.querySelector(`[data-channel="${next}"]`)?.focus();
        },
      });
    }
    if (focusTab) app.querySelector(`a[data-tab="${tab}"]`)?.focus({ preventScroll: true });
  }

  draw();
  return { draw };
}
