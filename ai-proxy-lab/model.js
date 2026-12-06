// AI Proxy Lab numbers: what a "did the customer agree?" check costs in staff,
// and how many account requests a day it covers. No DOM here.
// Spec: docs/superpowers/specs/2026-12-06-ai-proxy-lab-design.md
import { CHANNELS, initialChannels, computeChannel } from '../staffing-calculator/channels.js';

// `initial` values are examples for practice, not benchmarks.
export const PROXY_INPUTS = [
  { id: 'aiShare', min: 0, max: 50, step: 1, initial: 10, unit: 'percent' },
  { id: 'accountShare', min: 0, max: 100, step: 5, initial: 40, unit: 'percent' },
  { id: 'verifyMin', min: 0, max: 5, step: 0.5, initial: 1.5, unit: 'min' },
];

export function proxyInitial() {
  return Object.fromEntries(PROXY_INPUTS.map((i) => [i.id, i.initial]));
}

// The center is the Staffing Lab's example center (channel comparison).
export function proxyImpact(values) {
  const center = initialChannels();
  const share = (values.aiShare / 100) * (values.accountShare / 100);
  const rows = {};
  for (const kind of CHANNELS) {
    const v = center[kind];
    const ahtAfter = v.aht + share * values.verifyMin;
    const neededBefore = computeChannel(kind, v, center.common).needed;
    const neededAfter = computeChannel(kind, { ...v, aht: ahtAfter }, center.common).needed;
    rows[kind] = {
      verified: Math.round(v.dailyVolume * share),
      ahtBefore: v.aht,
      ahtAfter,
      neededBefore,
      neededAfter,
      extra: neededAfter - neededBefore,
    };
  }
  const sum = (f) => CHANNELS.reduce((n, k) => n + f(rows[k]), 0);
  const total = { verified: sum((r) => r.verified), extra: sum((r) => r.extra) };
  const kind = total.verified === 0 ? 'none' : total.extra === 0 ? 'free' : 'cost';
  return { rows, total, kind };
}
