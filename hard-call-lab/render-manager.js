// The Hard Call Lab's Team Leader screen: a one-page summary of the practice
// finished on the agent screen, for one-to-one coaching. Nothing is saved.
import { h } from '../agent-lifecycle/js/render/dom.js';
import { t } from '../agent-lifecycle/js/engine/i18n.js';
import { SKILLS, summarize } from './model.js';
import { HARDCALL_TEXT as T, fill } from './text.js';

export function renderManager(root, runs, lang, { onGoAgent = () => {} } = {}) {
  const tr = (text) => t(text, lang).text;
  const limits = h('details', { class: 'lab-limits', 'data-limits': true }, [
    h('summary', { text: tr(T.limitsSummary) }),
    h('ul', {}, T.limits.map((line) => h('li', { text: tr(line) }))),
  ]);
  const sum = summarize(runs, T.scenarios);

  if (!sum) {
    root.replaceChildren(
      h('section', { class: 'px-card' }, [
        h('p', { 'data-empty': true, text: tr(T.empty) }),
        h('button', { type: 'button', class: 'btn primary', 'data-action': 'to-agent', text: tr(T.toAgent), onclick: () => onGoAgent() }),
      ]),
      limits,
    );
    return;
  }

  const byId = Object.fromEntries(T.scenarios.map((s) => [s.id, s]));
  const mood = (n) => tr(T.moods[n]);
  const table = (attr, headingId, heading, cols, rows) => h('section', { class: 'px-card' }, [
    h('h2', { id: headingId, text: tr(heading) }),
    h('div', { class: 'px-table-wrap' }, h('table', { class: 'px-table', [attr]: true, 'aria-labelledby': headingId }, [
      h('thead', {}, h('tr', {}, cols.map((c) => h('th', { scope: 'col', text: tr(c) })))),
      h('tbody', {}, rows.map(([name, ...cells]) => h('tr', {}, [
        h('th', { scope: 'row', text: name }), ...cells.map((c, i) => h('td', { 'data-label': tr(cols[i + 1]), text: c })),
      ]))),
    ])),
  ]);

  const scenarioRows = sum.byScenario.map((r) => [
    tr(byId[r.id].title),
    tr(T.endTag[r.end]),
    fill(tr(T.moodCell), { a: mood(r.start), b: mood(r.mood) }),
    fill(tr(T.bestCell), { n: r.best, m: 4 }),
  ]);
  const skillRows = SKILLS.map((k) => [tr(T.skill[k]), fill(tr(T.bestCell), { n: sum.bySkill[k][0], m: sum.bySkill[k][1] })]);
  const review = sum.review.map(({ scenario, turn }) => {
    const s = byId[scenario];
    const o = s.turns[turn].options.find((x) => x.id === runs[scenario][turn]);
    return fill(tr(T.reviewLine), { scenario: tr(s.title), note: tr(o.note) });
  });

  root.replaceChildren(...[
    h('p', { class: 'px-verdict', 'data-readiness': true, 'data-level': sum.readiness,
      text: fill(tr(T.readiness[sum.readiness]), { p: sum.percent }) }),
    h('p', { class: 'px-field-note', 'data-done-count': true,
      text: fill(tr(T.doneCount), { n: sum.byScenario.length }) + (sum.byScenario.length < T.scenarios.length ? tr(T.doneMore) : '') }),
    table('data-scenario-table', 'hc-scenario-heading', T.scenarioTable,
      [T.scenarioCol.scenario, T.scenarioCol.end, T.scenarioCol.mood, T.scenarioCol.best], scenarioRows),
    table('data-skill-table', 'hc-skill-heading', T.skillTable, [T.skillCol.skill, T.skillCol.best], skillRows),
    review.length ? h('section', { class: 'px-card', 'data-review': true }, [
      h('h2', { text: tr(T.reviewHeading) }),
      h('ul', {}, review.map((line) => h('li', { text: line }))),
    ]) : null,
    h('section', { class: 'px-card hc-coach', 'data-coach': true }, [
      h('h2', { text: tr(T.coachHeading) }),
      h('p', { text: tr(sum.percent === 100 ? T.coachAll : T.coach[sum.coachSkill]) }),
    ]),
    h('p', { class: 'px-field-note', 'data-save-note': true, text: tr(T.saveNote) }),
    limits,
  ].filter(Boolean));
}
