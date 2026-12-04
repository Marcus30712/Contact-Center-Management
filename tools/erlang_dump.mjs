// Dumps the Staffing Lab and Recovery Lab maths for tools/verify_erlang.py.
// Usage: node tools/erlang_dump.mjs > /tmp/erlang-js.json
import {
  trafficIntensity, waitingProbability, serviceLevel, occupancy, averageWait, requiredPositions,
} from '../staffing-calculator/erlang.js';
import { compute, INPUTS } from '../staffing-calculator/model.js';
import { RECOVERY_INPUTS, scenarios } from '../recovery-lab/model.js';

// Small seeded random generator, so every run checks the same cases.
let seed = 20261205;
const rand = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
const pick = (input) => input.min + Math.round(rand() * ((input.max - input.min) / input.step)) * input.step;

const erlang = [];
for (const positions of [1, 2, 3, 5, 8, 10, 14, 20, 30, 50, 80, 120]) {
  for (const share of [0.05, 0.3, 0.6, 0.8, 0.9, 0.97, 0.995]) {
    const intensity = positions * share;
    for (const [aht, targetSec] of [[0.5, 10], [3, 20], [6, 60], [15, 120]]) {
      const target = targetSec / 60;
      erlang.push({
        positions, intensity, aht, target,
        pw: waitingProbability(positions, intensity),
        sl: serviceLevel(positions, intensity, aht, target),
        occ: occupancy(positions, intensity),
        asa: averageWait(positions, intensity, aht),
      });
    }
  }
}

const required = [];
for (const [volume, aht, targetSec, shrinkage] of [[100, 3, 20, 0.3], [40, 6, 30, 0.25], [300, 4.5, 60, 0.35], [12, 10, 120, 0], [250, 2, 15, 0.1]]) {
  const intensity = trafficIntensity(volume, aht, 30);
  required.push({ volume, aht, targetSec, shrinkage, intensity, ...requiredPositions(intensity, aht, targetSec / 60, { serviceLevel: 0.8, shrinkage }) });
}

const staffing = [];
for (let i = 0; i < 300; i += 1) {
  const v = Object.fromEntries(INPUTS.map((input) => [input.id, pick(input)]));
  staffing.push({ v, r: compute(v) });
}

const recovery = [];
for (let i = 0; i < 1000; i += 1) {
  const v = Object.fromEntries(RECOVERY_INPUTS.map((input) => [input.id, pick(input)]));
  recovery.push({ v, s: scenarios(v) });
}
recovery.push({ v: Object.fromEntries(RECOVERY_INPUTS.map((i) => [i.id, i.initial])), s: scenarios(Object.fromEntries(RECOVERY_INPUTS.map((i) => [i.id, i.initial]))) });

process.stdout.write(JSON.stringify({ erlang, required, staffing, recovery }));
