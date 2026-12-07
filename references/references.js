// References page: what CX Replay is built on and what it credits.
import { loadLang, saveLang, t } from '../agent-lifecycle/js/engine/i18n.js';
import { renderLangToggle } from '../agent-lifecycle/js/render/langToggle.js';
import { h } from '../agent-lifecycle/js/render/dom.js';
import { REFERENCES_TEXT as T, PYWORKFORCE_URL, REFERENCE_LAWS, REFERENCE_REPORTS, REFERENCE_HANDOFF_REPORTS, REFERENCE_AI_MIX_REPORTS, REFERENCE_HARDCALL_REPORTS } from './text.js';

function getStorage() {
  try {
    return window.localStorage ?? null;
  } catch {
    return null;
  }
}

const storage = getStorage();
const app = document.getElementById('app');
const langRoot = document.getElementById('lang');
let lang = loadLang(storage);

function draw() {
  const tr = (text) => t(text, lang).text;
  document.documentElement.lang = lang;
  document.title = tr(T.title);
  renderLangToggle(langRoot, lang, (next) => {
    lang = next;
    saveLang(storage, lang);
    draw();
    langRoot.querySelector(`[data-lang="${lang}"]`)?.focus();
  });
  const section = (heading, children) => h('section', { class: 'ref-section' }, [h('h2', { text: tr(heading) }), ...children]);
  app.replaceChildren(
    h('header', { class: 'glossary-head' }, [
      h('a', { class: 'home-link', 'data-back': true, href: '../', text: `← ${tr(T.back)}` }),
      h('h1', { text: tr(T.title) }),
      h('p', { class: 'tagline', text: tr(T.intro) }),
    ]),
    section(T.basisHeading, [
      h('p', { text: tr(T.codex) }),
    ]),
    section(T.openHeading, [
      h('p', { text: tr(T.pyworkforce) }),
      h('p', {}, [h('a', { href: PYWORKFORCE_URL, rel: 'noopener', text: tr(T.pyworkforceLink) })]),
      h('p', {}, [h('a', { 'data-lab-link': true, href: '../staffing-calculator/', text: tr(T.labLink) })]),
    ]),
    h('section', { class: 'ref-section', id: 'laws', 'data-laws': true }, [
      h('h2', { text: tr(T.lawHeading) }),
      h('p', { text: tr(T.lawIntro) }),
      ...REFERENCE_LAWS.map((law) => h('p', {}, [
        tr(law.text), ' ',
        h('a', { href: law.url, rel: 'noopener', text: tr(T.lawLink) }),
      ])),
      h('p', { text: tr(T.lawNote) }),
      h('p', {}, [h('a', { 'data-proxy-lab-link': true, href: '../ai-proxy-lab/', text: tr(T.proxyLabLink) })]),
    ]),
    h('section', { class: 'ref-section', id: 'reports', 'data-reports': true }, [
      h('h2', { text: tr(T.reportHeading) }),
      h('p', { text: tr(T.reportIntro) }),
      ...REFERENCE_REPORTS.map((report) => h('p', {}, [
        tr(report.text), ' ',
        h('a', { 'data-report': true, href: report.url, rel: 'noopener', text: tr(T.reportLink) }),
      ])),
      h('p', {}, [h('a', { 'data-proxy-lab-link': true, href: '../ai-proxy-lab/', text: tr(T.proxyLabLink) })]),
      h('p', { 'data-handoff-intro': true, text: tr(T.handoffReportIntro) }),
      ...REFERENCE_HANDOFF_REPORTS.map((report) => h('p', {}, [
        tr(report.text), ' ',
        h('a', { 'data-report': true, href: report.url, rel: 'noopener', text: tr(T.reportLink) }),
      ])),
      h('p', {}, [h('a', { 'data-handoff-lab-link': true, href: '../ai-handoff-lab/', text: tr(T.handoffLabLink) })]),
      h('p', { 'data-ai-mix-intro': true, text: tr(T.aiMixReportIntro) }),
      ...REFERENCE_AI_MIX_REPORTS.map((report) => h('p', {}, [
        tr(report.text), ' ',
        h('a', { 'data-report': true, href: report.url, rel: 'noopener', text: tr(T.reportLink) }),
      ])),
      h('p', {}, [h('a', { 'data-ai-mix-link': true, href: '../staffing-calculator/#ai', text: tr(T.aiMixLink) })]),
      h('p', { 'data-hard-call-intro': true, text: tr(T.hardCallReportIntro) }),
      ...REFERENCE_HARDCALL_REPORTS.map((report) => h('p', {}, [
        tr(report.text), ' ',
        h('a', { 'data-report': true, href: report.url, rel: 'noopener', text: tr(T.reportLink) }),
      ])),
      h('p', {}, [h('a', { 'data-hard-call-lab-link': true, href: '../hard-call-lab/', text: tr(T.hardCallLabLink) })]),
      h('p', { text: tr(T.reportNote) }),
    ]),
    section(T.noteHeading, [
      h('p', { text: tr(T.countryNote) }),
      h('p', { text: tr(T.licenseNote) }),
      h('p', { 'data-miso-credit': true, text: tr(T.misoCredit) }),
      h('p', {}, [h('a', { 'data-privacy': true, href: '../privacy/', text: tr(T.privacyLink) })]),
    ]),
  );
}

draw();
