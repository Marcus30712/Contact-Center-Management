// The formula box: the Recovery Lab's formulas with today's slider values put
// in. Numbers come from the same scenarios() result as the columns above, so
// the two never disagree. Slider values are marked .f-in, results .f-out.
import { h } from '../agent-lifecycle/js/render/dom.js';
import { t } from '../agent-lifecycle/js/engine/i18n.js';
import { FORMULA_TEXT as F } from './text.js';
import { fill } from './text.js';

// Plain numbers: at most `d` decimals, no trailing zeros (0.10 → 0.1).
const num = (x, d = 3) => String(Number(Number(x).toFixed(d)));
const pct = (x) => num(x / 100, 3);

export function renderFormulas(root, v, s, lang) {
  const tr = (text) => t(text, lang).text;
  const u = (key) => tr(F.units[key]);
  const IN = (x) => h('span', { class: 'f-in', text: String(x) });
  const OUT = (x) => h('strong', { class: 'f-out', text: String(x) });
  const sym = (base, sub) => h('span', { class: 'f-sym' }, [base, sub ? h('sub', { text: sub }) : null]);
  const line = (id, label, parts) => h('p', { class: 'f-line', 'data-formula': id }, [
    label ? h('span', { class: 'f-label', text: `${tr(label)} ` }) : null,
    ...parts,
  ]);
  const head = (label) => h('h4', { class: 'f-head', text: tr(label) });

  const seatedParts = (unplanned, seated) => [
    sym('S'), ' = ⌊', IN(v.rostered), ' × (100 − ', IN(v.planned), ' − ', IN(unplanned), ') ÷ 100⌋ = ', OUT(`${seated}${u('people')}`),
  ];
  const hard = pct(v.hardShare);

  function erlangLines(prefix, col, ahtSym) {
    if (col.overloaded) {
      return [line(`${prefix}-a`, F.intensity, [sym('A'), ' = ', IN(num(col.volume)), ' ÷ 60 × ', IN(num(col.aht)), ' = ', OUT(num(col.intensity, 2))]),
        line(`${prefix}-sl`, F.sl, [OUT(tr(F.overload))])];
    }
    return [
      line(`${prefix}-a`, F.intensity, [sym('A'), ' = ', num(col.volume), ' ÷ 60 × ', num(col.aht), ' = ', OUT(`${num(col.intensity, 2)} ${tr(F.erlang)}`)]),
      line(`${prefix}-pw`, F.pw, [sym('P', 'w'), ' = ', OUT(num(col.pw, 3))]),
      line(`${prefix}-sl`, F.sl, [
        'SL = 1 − ', num(col.pw, 3), ' × e', h('sup', {}, [`−(${col.seated} − ${num(col.intensity, 2)}) × (`, IN(v.target), ' ÷ 60) ÷ ', ahtSym]),
        ' = ', OUT(`${col.slPercent}%`),
      ]),
    ];
  }

  // ⓪ what Erlang C is, with its general formulas
  const gen = (label, body) => h('p', { class: 'f-line' }, [h('span', { class: 'f-label', text: `${tr(label)}` }), h('br'), ...body]);
  const erlang = h('section', { class: 'f-erlang', 'data-formula-erlang': true }, [
    head(F.erlangHead),
    h('p', { class: 'f-line', text: tr(F.erlangWhat) }),
    gen(F.erlangTraffic, [sym('A'), ' = λ ÷ 60 × ', sym('T')]),
    gen(F.erlangPw, [
      sym('P', 'w'), ' = ', h('span', { class: 'f-frac' }, [
        h('span', {}, ['A', h('sup', { text: 'S' }), ' ÷ S! × S ÷ (S − A)']),
        h('span', {}, ['Σ', h('sub', { text: 'i=0…S−1' }), ' A', h('sup', { text: 'i' }), ' ÷ i! + A', h('sup', { text: 'S' }), ' ÷ S! × S ÷ (S − A)']),
      ]),
    ]),
    gen(F.erlangSl, ['SL = 1 − ', sym('P', 'w'), ' × e', h('sup', { text: '−(S − A) × t ÷ T' })]),
    h('p', { class: 'f-note' }, [tr(F.erlangLimits), ' ', h('a', {
      class: 'glossary-link', 'data-glossary': 'erlang-c', href: '../glossary/#erlang-c', text: tr(F.erlangLink),
    })]),
  ]);
  const parts = [erlang, h('p', { class: 'f-note', text: tr(F.erlangNote) })];

  // ① seated
  parts.push(head(F.seated),
    line('seated', null, seatedParts(v.unplanned, s.recovery.seated)),
    line('seated-long', F.seatedLong, seatedParts(s.long.unplanned, s.long.seated)));

  // ② giving recovery
  parts.push(head(F.recovery));
  if (v.recoveryMin === 0) parts.push(line('recovery-zero', null, [tr(F.zeroRecovery)]));
  else {
    parts.push(line('recovery-aht', F.aht, [
      sym('T', 'R'), ' = ', IN(num(v.aht)), ' + ', IN(hard), ' × ', IN(num(v.recoveryMin)), ' = ', OUT(`${num(s.recovery.aht)}${u('min')}`),
    ]), ...erlangLines('recovery', s.recovery, num(s.recovery.aht)));
  }

  // ③ not giving, short term
  const touched = () => [IN(hard), ' × ', IN(v.affectedCalls), ' × '];
  parts.push(head(F.short),
    line('short-aht', F.aht, [sym('T', 'S'), ' = ', IN(num(v.aht)), ' × (1 + ', ...touched(), IN(pct(v.ahtIncrease)), ') = ', OUT(`${num(s.short.aht)}${u('min')}`)]),
    line('short-volume', F.volume, [sym('λ', 'S'), ' = ', IN(v.volume), ' × (1 + ', ...touched(), IN(pct(v.repeatRate)), ') = ', OUT(`${num(s.short.volume, 1)}${u('count')}`)]),
    ...erlangLines('short', s.short, num(s.short.aht)));

  // ④ not giving, short + long term
  parts.push(head(F.long),
    line('long-u', F.unplanned, [sym('u', 'L'), ' = ', IN(v.unplanned), ' + ', IN(s.long.unplanned - v.unplanned), ' = ', OUT(`${s.long.unplanned}${u('percent')}`)]),
    line('long-same', null, [tr(F.sameAsShort)]),
    ...erlangLines('long', s.long, num(s.long.aht)));

  // ⑤ break-even
  const be = s.breakeven;
  const verdictKey = { win: F.beWin, lose: F.beLose, equal: F.beEqual, noHard: F.beNoHard }[be.kind];
  parts.push(head(F.breakeven),
    line('breakeven', null, be.kind === 'noHard' ? [OUT(tr(verdictKey))] : [
      'r < T × k × (a + q) = ', IN(num(v.aht)), ' × ', IN(v.affectedCalls), ' × (', IN(pct(v.ahtIncrease)), ' + ', IN(pct(v.repeatRate)), ') = ',
      OUT(`${num(be.limit)}${u('min')}`), h('br'), OUT(fill(tr(verdictKey), { r: num(v.recoveryMin) })),
    ]),
    h('p', { class: 'f-note', text: tr(F.beNote) }));

  // ⑥ long-term cost
  parts.push(head(F.retrain),
    line('retrain', null, [IN(`${s.retrain.leavers}${u('people')}`), ' × ', IN(`${s.retrain.weeksEach}${u('weeks')}`), ' = ', OUT(`${s.retrain.total}${u('weeks')}`)]));

  root.replaceChildren(...parts);
}
