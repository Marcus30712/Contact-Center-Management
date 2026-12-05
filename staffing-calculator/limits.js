// A folded note under each lab: what the simple model leaves out.
import { h } from '../agent-lifecycle/js/render/dom.js';
import { t } from '../agent-lifecycle/js/engine/i18n.js';
import { LIMITS_TEXT } from './text.js';

export function renderLimits(lang) {
  const tr = (text) => t(text, lang).text;
  return h('details', { class: 'lab-limits', 'data-limits': true }, [
    h('summary', { text: tr(LIMITS_TEXT.summary) }),
    h('ul', {}, LIMITS_TEXT.items.map((x) => h('li', { text: tr(x) }))),
  ]);
}
