// AI Handoff Lab numbers: what it costs when customers handed over by a bot
// have to explain themselves again. No DOM here.
// Spec: docs/superpowers/specs/2026-12-07-ai-handoff-lab-design.md
import { initialChannels, computeChannel } from '../staffing-calculator/channels.js';

// A handoff happens live, so only phone (from a voicebot) and chat (from a chatbot).
export const HANDOFF_CHANNELS = ['phone', 'chat'];

// `initial` values are examples for practice, not benchmarks.
export const HANDOFF_INPUTS = [
  { id: 'handoffShare', min: 0, max: 60, step: 1, initial: 30, unit: 'percent' },
  { id: 'repeatShare', min: 0, max: 100, step: 5, initial: 60, unit: 'percent' },
  { id: 'repeatMin', min: 0, max: 3, step: 0.5, initial: 1, unit: 'min' },
];

export function handoffInitial() {
  return Object.fromEntries(HANDOFF_INPUTS.map((i) => [i.id, i.initial]));
}

// The center is the Staffing Lab's example center. "Before" is taking over from
// the memo; "after" adds the time spent explaining again.
export function handoffImpact(values) {
  const center = initialChannels();
  const share = (values.handoffShare / 100) * (values.repeatShare / 100);
  const rows = {};
  for (const kind of HANDOFF_CHANNELS) {
    const v = center[kind];
    const ahtAfter = v.aht + share * values.repeatMin;
    const neededBefore = computeChannel(kind, v, center.common).needed;
    const neededAfter = computeChannel(kind, { ...v, aht: ahtAfter }, center.common).needed;
    rows[kind] = {
      repeated: Math.round(v.dailyVolume * share),
      ahtBefore: v.aht,
      ahtAfter,
      neededBefore,
      neededAfter,
      extra: neededAfter - neededBefore,
    };
  }
  const sum = (f) => HANDOFF_CHANNELS.reduce((n, k) => n + f(rows[k]), 0);
  const repeated = sum((r) => r.repeated);
  const total = {
    repeated,
    extra: sum((r) => r.extra),
    hours: Math.round((repeated * values.repeatMin) / 6) / 10, // hours a day, one decimal
  };
  const kind = total.repeated === 0 ? 'none' : total.extra === 0 ? 'free' : 'cost';
  return { rows, total, kind };
}
