// Hard Call Lab numbers: the customer's mood through a run, how a run ends,
// and the Team Leader's summary of finished runs. No DOM here.
// Spec: docs/superpowers/specs/2026-12-07-hard-call-lab-design.md (section 4)

// Turn i of every situation practices SKILLS[i].
export const SKILLS = ['open', 'check', 'solve', 'close'];
export const MOOD_MAX = 4; // 0 very angry … 4 calm
export const GRADE_STEP = { best: 1, ok: 0, bad: -1 };
export const REVIEW_MAX = 8;

const clamp = (n) => Math.max(0, Math.min(MOOD_MAX, n));

// The mood after each turn, clamped every turn.
export function playMood(start, grades) {
  const moods = [];
  let mood = start;
  for (const g of grades) {
    mood = clamp(mood + GRADE_STEP[g]);
    moods.push(mood);
  }
  return moods;
}

export function endingOf(mood) {
  if (mood >= 3) return 'good';
  return mood === 2 ? 'mid' : 'bad';
}

export function readinessOf(percent) {
  if (percent >= 75) return 'ready';
  return percent >= 50 ? 'almost' : 'practice';
}

// picks: the chosen option id per turn so far.
export function scoreRun(scenario, picks) {
  const grades = picks.map((id, i) => scenario.turns[i].options.find((o) => o.id === id).grade);
  const moods = playMood(scenario.start, grades);
  const mood = moods.length ? moods[moods.length - 1] : scenario.start;
  return {
    grades,
    moods,
    mood,
    end: endingOf(mood),
    best: grades.filter((g) => g === 'best').length,
    done: picks.length === scenario.turns.length,
  };
}

// runs: { [scenarioId]: picks } of the last attempt at each situation.
// Only finished runs count. Returns null when none are finished.
export function summarize(runs, scenarios) {
  const finished = scenarios
    .filter((s) => runs[s.id] && runs[s.id].length === s.turns.length)
    .map((s) => ({ scenario: s, run: scoreRun(s, runs[s.id]) }));
  if (!finished.length) return null;

  const bySkill = Object.fromEntries(SKILLS.map((k) => [k, [0, 0]]));
  const review = [];
  let best = 0;
  let turns = 0;
  for (const { scenario, run } of finished) {
    run.grades.forEach((g, i) => {
      const cell = bySkill[SKILLS[i]];
      cell[1] += 1;
      turns += 1;
      if (g === 'best') {
        cell[0] += 1;
        best += 1;
      } else if (review.length < REVIEW_MAX) {
        review.push({ scenario: scenario.id, turn: i });
      }
    });
  }
  const percent = Math.round((best / turns) * 100);
  // The weakest task by share of best choices; ties go to the earlier one.
  const coachSkill = SKILLS.reduce((low, k) => {
    const [b, n] = bySkill[k];
    const [lb, ln] = bySkill[low];
    return b * ln < lb * n ? k : low;
  }, SKILLS[0]);

  return {
    percent,
    readiness: readinessOf(percent),
    byScenario: finished.map(({ scenario, run }) => ({
      id: scenario.id, start: scenario.start, mood: run.mood, end: run.end, best: run.best,
    })),
    bySkill,
    review,
    coachSkill,
  };
}
