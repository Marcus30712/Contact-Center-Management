// The Recovery Lab's operations dashboard: assumption sliders in three groups
// and three result columns (giving recovery / not giving it, short term /
// not giving it, short + long term). Built once; update() rewrites only the
// numbers, so a slider keeps focus while it is being dragged.
import { h } from '../agent-lifecycle/js/render/dom.js';
import { t } from '../agent-lifecycle/js/engine/i18n.js';
import { RECOVERY_INPUTS, scenarios } from './model.js';
import { RECOVERY_TEXT as T, FORMULA_TEXT as F, fill } from './text.js';
import { renderFormulas } from './render-formulas.js';
import { renderLimits } from '../staffing-calculator/limits.js';

const GROUPS = ['base', 'recovery', 'impact'];
const COLUMNS = ['recovery', 'short', 'long'];
const METRICS = ['sl', 'aht', 'volume', 'unplanned', 'seated'];
const GLOSSARY = { aht: 'aht', planned: 'shrinkage', unplanned: 'shrinkage' };

export function renderDashboard(root, values, lang, { onInput, statusDelay = 600 }) {
  const tr = (text) => t(text, lang).text;
  const withUnit = (value, unit) => `${value}${tr(T.unit[unit])}`;

  // --- sliders ---
  const outputs = {};
  const sliders = {};
  const field = (input) => {
    const id = `rl-${input.id}`;
    const name = tr(T.label[input.id]);
    outputs[input.id] = h('span', { class: 'field-value', 'data-value': input.id, 'aria-hidden': 'true' });
    sliders[input.id] = h('input', {
      type: 'range', id, 'data-input': input.id, min: input.min, max: input.max, step: input.step,
      value: values[input.id], 'aria-describedby': `${id}-hint`,
      oninput: (event) => onInput(input.id, Number(event.target.value)),
    });
    const term = GLOSSARY[input.id];
    return h('div', { class: 'field' }, [
      h('div', { class: 'field-head' }, [h('label', { for: id, text: name }), outputs[input.id]]),
      sliders[input.id],
      h('p', { class: 'field-hint', id: `${id}-hint` }, [
        tr(T.hint[input.id]),
        term ? ' ' : null,
        term ? h('a', {
          class: 'glossary-link', 'data-glossary': term, href: `../glossary/#${term}`,
          'aria-label': `${tr(T.glossaryLink)}: ${name}`, text: tr(T.glossaryLink),
        }) : null,
      ]),
    ]);
  };
  // Four sliders first; the other ten are folded away so the screen stays simple.
  const group = (id, inputs) => h('fieldset', { class: 'rl-group', 'data-group': id }, [
    h('legend', {}, [tr(T.group[id]), ' ', h('span', { class: 'rl-example', 'data-example': true, text: tr(T.exampleTag) })]),
    ...inputs.map(field),
  ]);
  const rest = RECOVERY_INPUTS.filter((i) => !i.core);
  const groups = [
    group('core', RECOVERY_INPUTS.filter((i) => i.core)),
    h('details', { class: 'rl-more', 'data-more': true }, [
      h('summary', { text: fill(tr(T.moreSummary), { n: rest.length }) }),
      ...GROUPS.map((g) => [g, rest.filter((i) => i.group === g)]).filter(([, list]) => list.length).map(([g, list]) => group(g, list)),
    ]),
  ];

  // --- result columns ---
  const cells = {};
  const overloads = {};
  const columns = COLUMNS.map((c) => {
    cells[c] = {};
    overloads[c] = h('p', { class: 'overload', 'data-overload': true, text: tr(T.overload), hidden: true });
    return h('section', { class: `rl-column rl-column-${c}`, 'data-column': c }, [
      h('h3', { text: tr(T.column[c]) }),
      h('p', { class: 'rl-column-note', text: tr(T.columnNote[c]) }),
      overloads[c],
      h('dl', { class: 'rl-metrics' }, METRICS.flatMap((m) => {
        cells[c][m] = h('dd', { 'data-metric': m });
        return [h('dt', { text: tr(T.metric[m]) }), cells[c][m]];
      })),
    ]);
  });
  const verdict = h('p', { class: 'rl-verdict', 'data-verdict': true });
  // Screen readers hear the verdict once a slider settles, not on every step.
  const status = h('p', { class: 'visually-hidden', 'data-status': true, role: 'status' });
  let statusTimer = null;
  let announce = false; // nothing is announced for the first draw
  const retrain = h('p', { class: 'rl-retrain', 'data-retrain': true });
  const formulaBody = h('div', { class: 'rl-formulas-body' });
  const formulaBox = h('details', { class: 'rl-formulas', 'data-formulas': true }, [
    h('summary', { text: tr(F.summary) }),
    h('p', { class: 'rl-formulas-intro', text: tr(F.intro) }),
    formulaBody,
  ]);

  function update(v) {
    for (const input of RECOVERY_INPUTS) {
      outputs[input.id].textContent = withUnit(v[input.id], input.unit);
      sliders[input.id].setAttribute('aria-valuetext', withUnit(v[input.id], input.unit));
      if (Number(sliders[input.id].value) !== v[input.id]) sliders[input.id].value = v[input.id];
    }
    const s = scenarios(v);
    for (const c of COLUMNS) {
      const col = s[c];
      overloads[c].hidden = !col.overloaded;
      cells[c].sl.textContent = col.overloaded ? '—' : `${col.slPercent}%`;
      cells[c].aht.textContent = withUnit(Number(col.aht.toFixed(2)), 'min');
      cells[c].volume.textContent = withUnit(Math.round(col.volume), 'count');
      cells[c].unplanned.textContent = withUnit(col.unplanned, 'percent');
      cells[c].seated.textContent = withUnit(col.seated, 'people');
    }
    const key = s.verdict.kind === 'recovery' && s.verdict.diff === null ? 'recoveryOverload' : s.verdict.kind;
    verdict.setAttribute('data-verdict-kind', key);
    verdict.textContent = fill(tr(T.verdict[key]), { diff: s.verdict.diff ?? '' });
    if (announce) {
      clearTimeout(statusTimer);
      const text = verdict.textContent;
      statusTimer = setTimeout(() => { status.textContent = text; }, statusDelay);
    }
    retrain.textContent = fill(tr(T.retrainLine), s.retrain);
    renderFormulas(formulaBody, v, s, lang);
  }

  const section = (cls, heading, children) => h('section', { class: cls }, [h('h2', { text: tr(heading) }), ...children]);
  root.replaceChildren(
    h('p', { class: 'example-note', 'data-example-note': true, text: tr(T.exampleNote) }),
    verdict,
    status,
    section('rl-results', T.resultsHeading, [
      h('div', { class: 'rl-columns' }, columns),
      h('div', { class: 'rl-long-cost' }, [h('h3', { text: tr(T.retrainHeading) }), retrain]),
      formulaBox,
    ]),
    section('rl-inputs', T.inputsHeading, groups),
    h('p', { class: 'rl-assumptions', text: tr(T.assumptions) }),
    renderLimits(lang),
  );
  update(values);
  announce = true;
  return { update };
}
