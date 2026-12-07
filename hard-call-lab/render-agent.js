// The Hard Call Lab's agent screen: choose one of four hard calls, then go
// through it turn by turn. Each pick adds the agent's words and the customer's
// reply to the conversation and moves the customer's mood. The state lives in
// one object the lab keeps, so a tab or language change redraws the same place.
import { h } from '../agent-lifecycle/js/render/dom.js';
import { t } from '../agent-lifecycle/js/engine/i18n.js';
import { SKILLS, MOOD_MAX, scoreRun } from './model.js';

// True when a bad pick met a mood that was already at its lowest.
const atFloor = (s, picks, i, grade) => grade === 'bad' && (i === 0 ? s.start : scoreRun(s, picks.slice(0, i)).mood) === 0;
import { HARDCALL_TEXT as T, fill } from './text.js';

// view: 'choose' | 'talk' | 'result'. picks: option ids of the run in progress.
// shown: how many turns of that run are open. runs: the last finished run of
// each situation (what the Team Leader screen reads).
export function newState() {
  return { view: 'choose', current: null, picks: [], shown: 0, runs: {} };
}

export function renderAgent(root, state, lang, { onChange = () => {} } = {}) {
  const tr = (text) => t(text, lang).text;
  const scenario = () => T.scenarios.find((s) => s.id === state.current);
  const moodName = (n) => tr(T.moods[n]);

  // One live region, always in the page, so screen readers hear each reply,
  // each new turn and the result once.
  const live = h('p', { class: 'visually-hidden', 'data-live': true, role: 'status' });
  const view = h('div', { class: 'hc-view' });
  root.replaceChildren(view, live);
  const say = (text) => { live.textContent = text; };

  const meter = (mood) => h('div', {
    class: 'hc-meter', role: 'meter', 'data-mood': String(mood),
    'aria-valuemin': '0', 'aria-valuemax': String(MOOD_MAX), 'aria-valuenow': String(mood),
    'aria-valuetext': moodName(mood), 'aria-label': tr(T.moodLabel),
  }, [
    h('span', { class: 'hc-meter-bar', 'aria-hidden': 'true' },
      Array.from({ length: MOOD_MAX + 1 }, (_, i) => h('span', { class: 'hc-meter-cell', 'data-on': i <= mood ? '' : null }))),
    h('span', { class: 'hc-meter-text', text: fill(tr(T.moodNow), { mood: moodName(mood) }) }),
  ]);

  function choose() {
    const cards = T.scenarios.map((s) => {
      const run = state.runs[s.id];
      const end = run ? scoreRun(s, run).end : null;
      return h('li', {}, [h('button', {
        type: 'button', class: 'hc-card', 'data-scenario': s.id,
        onclick: () => start(s.id),
      }, [
        h('strong', { class: 'hc-card-title', text: tr(s.title) }),
        h('span', { class: 'hc-card-text', text: tr(s.card) }),
        h('span', { class: 'hc-card-meta' }, [
          h('span', { text: fill(tr(T.startMood), { mood: moodName(s.start) }) }),
          end ? h('span', { class: 'hc-tag', 'data-end-tag': true, 'data-end': end, text: tr(T.endTag[end]) }) : null,
        ]),
      ])]);
    });
    view.replaceChildren(h('section', { class: 'px-card' }, [
      h('h2', { text: tr(T.chooseHeading) }),
      h('ul', { class: 'hc-cards' }, cards),
    ]));
  }

  function turnBlock(s, i) {
    const turn = s.turns[i];
    const head = h('h3', { class: 'hc-turn-head', 'data-turn-head': true, tabindex: '-1',
      text: fill(tr(T.turnHead), { i: i + 1, skill: tr(T.skill[SKILLS[i]]) }) });
    const speaker = i === 0 ? 'customer' : 'note';
    const prompt = h('p', { class: `hc-bubble hc-${speaker}`, 'data-prompt': true, 'data-speaker': speaker, text: tr(turn.prompt) });
    const parts = [head, prompt];
    const id = state.picks[i];
    if (id === undefined) {
      parts.push(h('div', { class: 'hc-options', role: 'group', 'aria-label': tr(T.optionsLabel) },
        turn.options.map((o) => h('button', {
          type: 'button', class: 'btn hc-option', 'data-option': o.id, text: tr(o.say), onclick: () => pick(o.id),
        }))));
    } else {
      const o = turn.options.find((x) => x.id === id);
      const best = turn.options.find((x) => x.grade === 'best');
      parts.push(
        h('p', { class: 'hc-bubble hc-agent', 'data-said': true, text: tr(o.say) }),
        h('p', { class: 'hc-bubble hc-customer', 'data-reply': true, text: tr(o.reply) }),
        h('p', { class: 'hc-note', 'data-note': true, 'data-grade': o.grade }, [
          h('strong', { text: tr(o.grade === 'best' ? T.good : T.review) }), ` ${tr(o.note)}`,
        ]),
      );
      if (atFloor(s, state.picks, i, o.grade)) parts.push(h('p', { class: 'hc-better', 'data-floor': true, text: tr(T.floor) }));
      if (o.grade !== 'best') parts.push(h('p', { class: 'hc-better', 'data-better': true, text: `${tr(T.better)}: ${tr(best.say)}` }));
    }
    return h('li', { class: 'hc-turn', 'data-turn': String(i) }, parts);
  }

  function talk() {
    const s = scenario();
    const { mood } = scoreRun(s, state.picks);
    const turns = Array.from({ length: state.shown }, (_, i) => turnBlock(s, i));
    const answered = state.picks.length === state.shown;
    const last = state.shown === s.turns.length;
    view.replaceChildren(h('section', { class: 'px-card hc-talk' }, [
      h('h2', { text: tr(s.title) }),
      h('div', { class: 'hc-rule', 'data-rule': true }, [h('strong', { text: tr(T.ruleHeading) }), ` ${tr(s.rule)}`]),
      meter(mood),
      h('ol', { class: 'hc-turns' }, turns),
      h('div', { class: 'hc-actions' }, [
        answered ? h('button', { type: 'button', class: 'btn primary', 'data-action': 'next',
          text: tr(last ? T.finish : T.next), onclick: () => advance() }) : null,
        h('button', { type: 'button', class: 'btn', 'data-action': 'other', text: tr(T.other), onclick: () => back() }),
      ]),
    ]));
  }

  function result() {
    const s = scenario();
    const run = scoreRun(s, state.runs[s.id]);
    const well = run.grades.map((g, i) => (g === 'best' ? tr(T.skill[SKILLS[i]]) : null)).filter(Boolean);
    const again = run.grades.map((g, i) => (g === 'best' ? null
      : tr(s.turns[i].options.find((o) => o.id === state.runs[s.id][i]).note))).filter(Boolean);
    const list = (attr, heading, lines, none) => h('div', { [attr]: true }, [
      h('h3', { text: tr(heading) }),
      lines.length ? h('ul', {}, lines.map((x) => h('li', { text: x }))) : h('p', { text: tr(none) }),
    ]);
    view.replaceChildren(h('section', { class: 'px-card hc-result' }, [
      h('h2', { text: tr(s.title) }),
      meter(run.mood),
      h('p', { class: 'hc-ending', 'data-ending': true, 'data-end': run.end, tabindex: '-1', text: tr(T.ending[run.end]) }),
      list('data-well', T.wellHeading, well, T.wellNone),
      list('data-again', T.againHeading, again, T.againNone),
      h('div', { class: 'hc-actions' }, [
        h('button', { type: 'button', class: 'btn primary', 'data-action': 'again', text: tr(T.again), onclick: () => start(s.id) }),
        h('button', { type: 'button', class: 'btn', 'data-action': 'other', text: tr(T.other), onclick: () => back() }),
      ]),
    ]));
  }

  function draw() {
    if (state.view === 'talk' && scenario()) talk();
    else if (state.view === 'result' && scenario() && state.runs[state.current]) result();
    else choose();
  }

  const focus = (sel) => view.querySelector(sel)?.focus();
  const lastHead = () => [...view.querySelectorAll('[data-turn-head]')].pop()?.focus();

  function start(id) {
    Object.assign(state, { view: 'talk', current: id, picks: [], shown: 1 });
    draw();
    lastHead();
    const s = scenario();
    // The focused heading is read on its own; the live region adds only the opening words.
    say(tr(s.turns[0].prompt));
    onChange();
  }

  function pick(id) {
    const s = scenario();
    if (state.picks.length >= state.shown) return;
    state.picks = [...state.picks, id];
    draw();
    const turn = s.turns[state.picks.length - 1];
    const o = turn.options.find((x) => x.id === id);
    // Focus goes to "Next", so the reply, the note and the better line are all read here.
    const better = o.grade === 'best' ? '' : ` ${tr(T.better)}: ${tr(turn.options.find((x) => x.grade === 'best').say)}`;
    const floor = atFloor(s, state.picks, state.picks.length - 1, o.grade) ? ` ${tr(T.floor)}` : '';
    say(`${tr(o.reply)} ${fill(tr(T.moodNow), { mood: moodName(scoreRun(s, state.picks).mood) })}. ${tr(o.grade === 'best' ? T.good : T.review)} ${tr(o.note)}${floor}${better}`);
    focus('[data-action="next"]');
    onChange();
  }

  function advance() {
    const s = scenario();
    if (state.shown < s.turns.length) {
      state.shown += 1;
      draw();
      lastHead();
      say(tr(s.turns[state.shown - 1].prompt));
    } else {
      state.runs = { ...state.runs, [s.id]: state.picks };
      state.view = 'result';
      draw();
      say('');
      focus('[data-ending]'); // read once by focus
    }
    onChange();
  }

  function back() {
    const left = state.current;
    Object.assign(state, { view: 'choose', current: null, picks: [], shown: 0 });
    draw();
    focus(`[data-scenario="${left}"]`);
    onChange();
  }

  draw();
}
