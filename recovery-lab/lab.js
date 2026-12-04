// The Recovery Lab page: one header and two tabs over one set of values.
// "#dashboard" opens the operations dashboard; anything else the agent demo.
// Slider values and today's hard-call count live here, so they survive tab
// and language changes.
import { loadLang, saveLang, t } from '../agent-lifecycle/js/engine/i18n.js';
import { renderLangToggle } from '../agent-lifecycle/js/render/langToggle.js';
import { h } from '../agent-lifecycle/js/render/dom.js';
import { recoveryInitial } from './model.js';
import { RECOVERY_TEXT as T } from './text.js';
import { renderDashboard } from './render-dashboard.js';
import { renderAgent, systemClock } from './render-agent.js';

export function mountRecoveryLab(app, langRoot, storage, loc, { clock = systemClock, reducedMotion = false } = {}) {
  let lang = loadLang(storage);
  let values = recoveryInitial();
  let agent = { hardToday: 0, fast: false };
  let view = null;

  const tabOf = () => (loc.hash === '#dashboard' ? 'dashboard' : 'agent');

  function draw({ focusTab = false } = {}) {
    view?.destroy?.(); // a running recovery timer stops when its screen goes away
    const tab = tabOf();
    const tr = (x) => t(x, lang).text;
    document.documentElement.lang = lang;
    document.title = `${tr(tab === 'dashboard' ? T.tabDashboard : T.tabAgent)} · ${tr(T.title)}`;
    renderLangToggle(langRoot, lang, (next) => {
      lang = next;
      saveLang(storage, lang);
      draw();
      langRoot.querySelector(`[data-lang="${lang}"]`)?.focus();
    });

    const link = (id, href, label) => h('a', {
      class: 'lab-tab', 'data-tab': id, href, 'aria-current': id === tab ? 'page' : null, text: tr(label),
    });
    const body = h('div', { class: 'rl-body', 'data-tab-body': tab });
    app.replaceChildren(
      h('header', { class: 'glossary-head' }, [
        h('a', { class: 'home-link', 'data-back': true, href: '../', text: `← ${tr(T.back)}` }),
        h('h1', { text: tr(T.title) }),
        h('p', { class: 'tagline', text: tr(T.intro) }),
      ]),
      h('nav', { class: 'lab-tabs', 'data-tabs': true, 'aria-label': tr(T.tabsLabel) }, [
        link('agent', '#agent', T.tabAgent),
        link('dashboard', '#dashboard', T.tabDashboard),
      ]),
      body,
    );

    if (tab === 'dashboard') {
      const dash = renderDashboard(body, values, lang, {
        onInput: (id, v) => { values = { ...values, [id]: v }; dash.update(values); },
      });
      view = null;
    } else {
      view = renderAgent(body, { ...agent, recoveryMin: values.recoveryMin }, lang, {
        clock,
        reducedMotion,
        onChange: (next) => { agent = { hardToday: next.hardToday, fast: next.fast }; },
      });
    }
    if (focusTab) app.querySelector(`a[data-tab="${tab}"]`)?.focus({ preventScroll: true });
  }

  draw();
  return { draw };
}
