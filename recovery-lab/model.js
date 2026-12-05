// Recovery Lab maths: the same one-hour interval as the Staffing Lab, run
// three times — giving recovery time after hard calls, not giving it (short
// term), and not giving it (short + long term). No DOM here.
//
// Every starting value is an example assumption for practice, not research.
import { compute, INTERVAL_MINUTES } from '../staffing-calculator/model.js';
import { trafficIntensity, waitingProbability } from '../staffing-calculator/erlang.js';

// `core: true` marks the four sliders shown first; the rest sit under "change more assumptions".
export const RECOVERY_INPUTS = [
  { id: 'volume', group: 'base', min: 20, max: 600, step: 10, initial: 200, unit: 'count' },
  { id: 'aht', group: 'base', min: 1, max: 15, step: 0.5, initial: 3, unit: 'min' },
  { id: 'rostered', core: true, group: 'base', min: 1, max: 80, step: 1, initial: 20, unit: 'people' },
  { id: 'planned', group: 'base', min: 0, max: 40, step: 1, initial: 20, unit: 'percent' },
  { id: 'unplanned', group: 'base', min: 0, max: 30, step: 1, initial: 10, unit: 'percent' },
  { id: 'target', group: 'base', min: 10, max: 120, step: 5, initial: 20, unit: 'sec' },
  { id: 'hardShare', core: true, group: 'recovery', min: 0, max: 40, step: 1, initial: 10, unit: 'percent' },
  { id: 'recoveryMin', core: true, group: 'recovery', min: 0, max: 10, step: 0.5, initial: 2, unit: 'min' },
  { id: 'affectedCalls', group: 'impact', min: 0, max: 10, step: 1, initial: 3, unit: 'calls' },
  { id: 'ahtIncrease', group: 'impact', min: 0, max: 50, step: 1, initial: 15, unit: 'percent' },
  { id: 'repeatRate', group: 'impact', min: 0, max: 50, step: 1, initial: 10, unit: 'percent' },
  { id: 'absenceUp', core: true, group: 'impact', min: 0, max: 15, step: 1, initial: 3, unit: 'points' },
  { id: 'extraLeavers', group: 'impact', min: 0, max: 10, step: 1, initial: 2, unit: 'people' },
  { id: 'retrainWeeks', group: 'impact', min: 1, max: 26, step: 1, initial: 8, unit: 'weeks' },
];

export function recoveryInitial() {
  return Object.fromEntries(RECOVERY_INPUTS.map((i) => [i.id, i.initial]));
}

// Round away floating-point dust (3.1350000000000002 → 3.135).
const tidy = (x) => Math.round(x * 1e6) / 1e6;

function column(base, { volume, aht, unplanned }) {
  const r = compute({ ...base, volume, aht, unplanned });
  // The Erlang pieces, so the formula box can show the same numbers.
  const intensity = trafficIntensity(volume, aht, INTERVAL_MINUTES);
  return {
    volume: tidy(volume),
    aht: tidy(aht),
    unplanned,
    seated: r.seated,
    overloaded: r.overloaded,
    intensity,
    pw: r.overloaded ? null : waitingProbability(r.seated, intensity),
    slPercent: r.overloaded ? null : (r.serviceLevel * 100).toFixed(1),
  };
}

export function scenarios(values) {
  const { volume, aht, rostered, planned, unplanned, target } = values;
  const base = { volume, aht, rostered, planned, unplanned, target };
  const share = values.hardShare / 100;
  // Calls touched by fatigue after each hard call, as a share of all calls.
  const touched = share * values.affectedCalls;

  // Recovery time holds the agent after the call, like after-call work.
  const recovery = column(base, { volume, aht: aht + share * values.recoveryMin, unplanned });
  const shortTerm = {
    volume: volume * (1 + touched * (values.repeatRate / 100)),
    aht: aht * (1 + touched * (values.ahtIncrease / 100)),
    unplanned,
  };
  const short = column(base, shortTerm);
  // Long-term effects come from hard calls without recovery: with no hard
  // calls there is nothing to recover from, so they do not apply.
  const noHard = share === 0;
  const absenceUp = noHard ? 0 : values.absenceUp;
  const leavers = noHard ? 0 : values.extraLeavers;
  const long = column(base, { ...shortTerm, unplanned: unplanned + absenceUp });
  // Recovery of 0 minutes is the same as not giving it.
  const giving = values.recoveryMin === 0 ? long : recovery;

  let verdict;
  if (giving.overloaded && long.overloaded) verdict = { kind: 'overload', diff: null };
  else if (giving.overloaded) verdict = { kind: 'noneOverload', diff: null };
  else if (long.overloaded) verdict = { kind: 'recovery', diff: null };
  else {
    const diff = Number(giving.slPercent) - Number(long.slPercent);
    if (Math.abs(diff) < 0.05) verdict = { kind: 'tie', diff: '0.0' };
    else verdict = diff > 0 ? { kind: 'recovery', diff: diff.toFixed(1) } : { kind: 'none', diff: (-diff).toFixed(1) };
  }

  // Short-term break-even (approximation that drops the tiny cross term):
  // recovery wins on its own while r < T × k × (a + q).
  const limit = tidy(aht * values.affectedCalls * ((values.ahtIncrease + values.repeatRate) / 100));
  let kind;
  if (noHard) kind = 'noHard';
  else if (Math.abs(values.recoveryMin - limit) < 1e-9) kind = 'equal';
  else kind = values.recoveryMin < limit ? 'win' : 'lose';

  return {
    breakeven: { limit, kind },
    recovery: giving,
    short,
    long,
    retrain: { leavers, weeksEach: values.retrainWeeks, total: leavers * values.retrainWeeks },
    verdict,
  };
}
