// Staffing Lab "AI와 함께" tab numbers: agents needed when voicebots, chatbots
// and automated replies resolve part of the contacts. No DOM here.
// Spec: docs/superpowers/specs/2026-12-07-staffing-ai-mix-design.md
import { CHANNELS, computeChannel } from './channels.js';

// `initial` values are examples for practice, not benchmarks. The 60% ceiling
// follows McKinsey's "up to 60% of care volume" (see the tab's evidence box).
export const AI_MIX_INPUTS = [
  { id: 'aiShare', min: 0, max: 60, step: 5, initial: 30, unit: 'percent' },
  { id: 'easyLength', min: 0, max: 100, step: 10, initial: 60, unit: 'percent' },
];

export function aiMixInitial() {
  return Object.fromEntries(AI_MIX_INPUTS.map((i) => [i.id, i.initial]));
}

// state: the channel comparison's state (on, common, phone, chat, email).
// The contacts AI takes are the easy ones: each would have taken `easyLength`%
// of the average handle time. Take that work out of the day and spread what is
// left over the contacts that still reach agents, so their average grows.
export function aiMix(state, values) {
  const r = values.aiShare / 100;
  const e = values.easyLength / 100;
  const rows = {};
  for (const kind of CHANNELS) {
    if (!state.on[kind]) continue;
    const v = state[kind];
    const volumeAfter = Math.round(v.dailyVolume * (1 - r));
    const ahtAfter = (v.aht * (1 - r * e)) / (1 - r); // r is at most 0.6
    rows[kind] = {
      volumeBefore: v.dailyVolume,
      volumeAfter,
      ahtBefore: v.aht,
      ahtAfter,
      neededBefore: computeChannel(kind, v, state.common).needed,
      neededAfter: computeChannel(kind, { ...v, dailyVolume: volumeAfter, aht: ahtAfter }, state.common).needed,
    };
  }
  const list = Object.values(rows);
  const before = list.reduce((n, x) => n + x.neededBefore, 0);
  const after = list.reduce((n, x) => n + x.neededAfter, 0);
  const cut = before - after;
  const total = { before, after, cut, pct: before === 0 ? 0 : Math.round((1000 * cut) / before) / 10 };
  let kind = 'cut';
  if (values.aiShare === 0) kind = 'none';
  else if (cut < 0) kind = 'more'; // fewer, longer contacts can need more people for the same answer-time target
  else if (cut === 0) kind = 'same';
  else if (values.easyLength === 100) kind = 'even';
  return { rows, total, kind };
}
