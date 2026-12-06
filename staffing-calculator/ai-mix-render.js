// The Staffing Lab's "AI와 함께" tab: an intro, a folded evidence box, a
// verdict, a table of the work left for agents by channel, two sliders and a
// folded note of what the tab leaves out. Built once; update() rewrites the
// numbers (and the rows, when channels are switched on or off), so a slider
// keeps focus. Same pattern as ai-handoff-lab/render-manager.js.
import { h } from '../agent-lifecycle/js/render/dom.js';
import { t } from '../agent-lifecycle/js/engine/i18n.js';
import { CHANNELS } from './channels.js';
import { fill } from './text.js';
import { AI_MIX_INPUTS, aiMix } from './ai-mix.js';
import { AI_MIX_TEXT as T } from './ai-mix-text.js';

const COLUMNS = ['volume', 'aht', 'needed'];
const round2 = (n) => Number(n.toFixed(2));

export function renderAiMix(root, state, values, lang, { onInput, onEvidence = () => {}, evidenceOpen = false, statusDelay = 600 }) {
  const tr = (text) => t(text, lang).text;
  const pct = (v) => `${v}${tr(T.unit.percent)}`;
  const num = (n) => n.toLocaleString(lang === 'ko' ? 'ko-KR' : 'en-US'); // as on the channel tab

  const outputs = {};
  const sliders = {};
  const field = (input) => {
    const id = `ai-${input.id}`;
    outputs[input.id] = h('span', { class: 'field-value', 'data-ai-value': input.id, 'aria-hidden': 'true' });
    sliders[input.id] = h('input', {
      type: 'range', id, 'data-ai-input': input.id, min: input.min, max: input.max, step: input.step,
      value: values[input.id], 'aria-describedby': `${id}-hint`,
      oninput: (event) => onInput(input.id, Number(event.target.value)),
    });
    return h('div', { class: 'field' }, [
      h('div', { class: 'field-head' }, [h('label', { for: id, text: tr(T.label[input.id]) }), outputs[input.id]]),
      sliders[input.id],
      h('p', { class: 'field-hint', id: `${id}-hint`, text: tr(T.hint[input.id]) }),
    ]);
  };

  const evidence = h('details', { class: 'lab-limits', 'data-evidence': true, open: evidenceOpen }, [
    h('summary', { text: tr(T.evidenceSummary) }),
    h('ul', {}, T.evidence.map((line) => h('li', { text: tr(line) }))),
    h('p', { class: 'ai-note', text: tr(T.evidenceNote) }),
    h('p', { class: 'ai-note' }, [h('a', { 'data-evidence-link': true, href: '../references/#reports', text: tr(T.evidenceLink) })]),
  ]);
  evidence.addEventListener('toggle', () => onEvidence(evidence.open));

  const verdict = h('p', { class: 'ai-verdict', 'data-verdict': true });
  // Screen readers hear the verdict once a slider settles, not on every step.
  const status = h('p', { class: 'visually-hidden', 'data-status': true, role: 'status' });
  let statusTimer = null;
  let announce = false;

  const tbody = h('tbody');
  const table = h('table', { class: 'ai-table', 'data-ai-mix': true, 'aria-labelledby': 'ai-table-heading' }, [
    h('thead', {}, h('tr', {}, ['channel', ...COLUMNS].map((c) => h('th', { scope: 'col', text: tr(T.col[c]) })))),
    tbody,
  ]);
  const row = (id, name, cells) => h('tr', { 'data-row': id, class: id === 'total' ? 'is-total' : null }, [
    h('th', { scope: 'row', text: name }),
    ...COLUMNS.map((c) => h('td', { 'data-cell': c, 'data-label': tr(T.col[c]), text: cells[c] })),
  ]);

  function update(nextState, v) {
    for (const input of AI_MIX_INPUTS) {
      outputs[input.id].textContent = pct(v[input.id]);
      sliders[input.id].setAttribute('aria-valuetext', pct(v[input.id]));
      if (Number(sliders[input.id].value) !== v[input.id]) sliders[input.id].value = v[input.id];
    }
    const r = aiMix(nextState, v);
    const count = (a, b) => fill(tr(T.cell.count), { a: num(a), b: num(b) });
    const people = (a, b) => fill(tr(T.cell.people), { a, b });
    const kinds = CHANNELS.filter((k) => r.rows[k]);
    const sum = (f) => kinds.reduce((n, k) => n + f(r.rows[k]), 0);
    tbody.replaceChildren(
      ...kinds.map((k) => {
        const x = r.rows[k];
        return row(k, tr(T.channel[k]), {
          volume: count(x.volumeBefore, x.volumeAfter),
          aht: fill(tr(T.cell.aht), { a: round2(x.ahtBefore), b: round2(x.ahtAfter) }),
          needed: people(x.neededBefore, x.neededAfter),
        });
      }),
      row('total', tr(T.totalRow), {
        volume: count(sum((x) => x.volumeBefore), sum((x) => x.volumeAfter)),
        aht: '',
        needed: people(r.total.before, r.total.after) + (r.total.cut > 0 ? fill(tr(T.cell.cut), { m: r.total.cut, p: r.total.pct }) : ''),
      }),
    );
    verdict.setAttribute('data-verdict-kind', r.kind);
    verdict.textContent = fill(tr(T.verdict[r.kind]), { r: v.aiShare, a: r.total.before, b: r.total.after, p: r.total.pct });
    if (announce) {
      clearTimeout(statusTimer);
      const text = verdict.textContent;
      statusTimer = setTimeout(() => { status.textContent = text; }, statusDelay);
    }
  }

  root.replaceChildren(
    h('p', { class: 'ai-intro', 'data-ai-intro': true, text: tr(T.intro) }),
    evidence,
    verdict,
    status,
    h('section', { class: 'ai-card' }, [
      h('h2', { id: 'ai-table-heading', text: tr(T.tableHeading) }),
      h('p', { class: 'ai-note', 'data-table-note': true, text: tr(T.tableNote) }),
      h('div', { class: 'ai-table-wrap' }, table),
    ]),
    h('section', { class: 'ai-card' }, [
      h('h2', {}, [tr(T.inputsHeading), ' ', h('span', { class: 'ai-example', 'data-example': true, text: tr(T.exampleTag) })]),
      ...AI_MIX_INPUTS.map(field),
    ]),
    h('details', { class: 'lab-limits', 'data-limits': true }, [
      h('summary', { text: tr(T.limitsSummary) }),
      h('ul', {}, T.limits.map((line) => h('li', { text: tr(line) }))),
    ]),
  );
  update(state, values);
  announce = true;
  return { update };
}
