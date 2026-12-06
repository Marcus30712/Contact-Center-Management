// The AI Proxy Lab's team leader screen: three sliders, a verdict that follows
// the calculation, and a table of cost (staff) and risk (requests) by channel.
// Built once; update() rewrites only the numbers, so a slider keeps focus.
import { h } from '../agent-lifecycle/js/render/dom.js';
import { t } from '../agent-lifecycle/js/engine/i18n.js';
import { CHANNELS, initialChannels } from '../staffing-calculator/channels.js';
import { PROXY_INPUTS, proxyImpact } from './model.js';
import { PROXY_TEXT as T, fill } from './text.js';

const round2 = (n) => Number(n.toFixed(2));

export function renderManager(root, values, lang, { onInput, statusDelay = 600 }) {
  const tr = (text) => t(text, lang).text;
  const withUnit = (value, unit) => `${value}${tr(T.unit[unit])}`;

  const outputs = {};
  const sliders = {};
  const field = (input) => {
    const id = `px-${input.id}`;
    outputs[input.id] = h('span', { class: 'field-value', 'data-value': input.id, 'aria-hidden': 'true' });
    sliders[input.id] = h('input', {
      type: 'range', id, 'data-input': input.id, min: input.min, max: input.max, step: input.step,
      value: values[input.id], 'aria-describedby': `${id}-hint`,
      oninput: (event) => onInput(input.id, Number(event.target.value)),
    });
    return h('div', { class: 'field' }, [
      h('div', { class: 'field-head' }, [h('label', { for: id, text: tr(T.label[input.id]) }), outputs[input.id]]),
      sliders[input.id],
      h('p', { class: 'field-hint', id: `${id}-hint`, text: tr(T.hint[input.id]) }),
    ]);
  };

  const verdict = h('p', { class: 'px-verdict', 'data-verdict': true });
  // Screen readers hear the verdict once a slider settles, not on every step.
  const status = h('p', { class: 'visually-hidden', 'data-status': true, role: 'status' });
  let statusTimer = null;
  let announce = false; // nothing is announced for the first draw

  const cells = {};
  const row = (id, name) => {
    cells[id] = Object.fromEntries(['verified', 'aht', 'needed'].map((c) => [c, h('td', { 'data-cell': c, 'data-label': tr(T.col[c]) })]));
    return h('tr', { 'data-row': id }, [h('th', { scope: 'row', text: name }), cells[id].verified, cells[id].aht, cells[id].needed]);
  };
  const table = h('table', { class: 'px-table', 'data-impact': true, 'aria-labelledby': 'px-table-heading' }, [
    h('thead', {}, h('tr', {}, ['channel', 'verified', 'aht', 'needed'].map((c) => h('th', { scope: 'col', text: tr(T.col[c]) })))),
    h('tbody', {}, [...CHANNELS.map((k) => row(k, tr(T.channel[k]))), row('total', tr(T.totalRow))]),
  ]);

  function update(v) {
    for (const input of PROXY_INPUTS) {
      outputs[input.id].textContent = withUnit(v[input.id], input.unit);
      sliders[input.id].setAttribute('aria-valuetext', withUnit(v[input.id], input.unit));
      if (Number(sliders[input.id].value) !== v[input.id]) sliders[input.id].value = v[input.id];
    }
    const r = proxyImpact(v);
    const people = (a, b) => fill(tr(T.cell.people), { a, b });
    for (const k of CHANNELS) {
      const x = r.rows[k];
      cells[k].verified.textContent = fill(tr(T.cell.count), { n: x.verified });
      cells[k].aht.textContent = fill(tr(T.cell.aht), { a: round2(x.ahtBefore), b: round2(x.ahtAfter) });
      cells[k].needed.textContent = people(x.neededBefore, x.neededAfter);
    }
    const before = CHANNELS.reduce((n, k) => n + r.rows[k].neededBefore, 0);
    cells.total.verified.textContent = fill(tr(T.cell.count), { n: r.total.verified });
    cells.total.aht.textContent = '';
    cells.total.needed.textContent = people(before, before + r.total.extra)
      + (r.total.extra > 0 ? fill(tr(T.cell.extra), { m: r.total.extra }) : '');
    verdict.setAttribute('data-verdict-kind', r.kind);
    verdict.textContent = fill(tr(T.verdict[r.kind]), { n: r.total.verified, m: r.total.extra });
    if (announce) {
      clearTimeout(statusTimer);
      const text = verdict.textContent;
      statusTimer = setTimeout(() => { status.textContent = text; }, statusDelay);
    }
  }

  const center = initialChannels();
  const volumes = Object.fromEntries(CHANNELS.map((k) => [k, center[k].dailyVolume]));
  root.replaceChildren(
    verdict,
    status,
    h('section', { class: 'px-card' }, [
      h('h2', { id: 'px-table-heading', text: tr(T.tableHeading) }),
      h('p', { class: 'px-table-note', 'data-table-note': true, text: tr(T.tableNote) }),
      h('div', { class: 'px-table-wrap' }, table),
    ]),
    h('section', { class: 'px-card' }, [
      h('h2', {}, [tr(T.inputsHeading), ' ', h('span', { class: 'px-example', text: tr(T.exampleTag) })]),
      ...PROXY_INPUTS.map(field),
      h('p', { class: 'px-center-note', 'data-center-note': true, text: fill(tr(T.centerNote), volumes) }),
    ]),
    h('details', { class: 'lab-limits', 'data-limits': true }, [
      h('summary', { text: tr(T.limitsSummary) }),
      h('ul', {}, T.limits.map((line) => h('li', { text: tr(line) }))),
    ]),
  );
  update(values);
  announce = true;
  return { update };
}
