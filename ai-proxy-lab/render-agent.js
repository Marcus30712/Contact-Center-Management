// The AI Proxy Lab's agent screen: a channel switch, the four steps for that
// channel, and a practice of three situations at a time (each channel has two
// sets of three; "try again" brings the other set). Choosing a channel only reports the
// choice; the lab redraws this screen for the new channel.
import { h } from '../agent-lifecycle/js/render/dom.js';
import { t } from '../agent-lifecycle/js/engine/i18n.js';
import { PROXY_TEXT as T, fill } from './text.js';

const CHANNELS = ['phone', 'chat', 'email'];
const ANSWERS = ['inform', 'verify', 'refer', 'close'];
const ROUND = 3;

export function renderAgent(root, { channel }, lang, { onChannel = () => {} } = {}) {
  const tr = (text) => t(text, lang).text;
  const pool = T.practice[channel];
  let round = 0;
  let items = pool.slice(0, ROUND);

  const switcher = h('div', { class: 'px-channels', role: 'group', 'aria-label': tr(T.channelLabel) },
    CHANNELS.map((k) => h('button', {
      type: 'button', class: 'px-channel', 'data-channel': k, 'aria-pressed': String(k === channel),
      text: tr(T.channel[k]), onclick: () => { if (k !== channel) onChannel(k); },
    })));

  const steps = h('ol', { class: 'px-steps', 'data-steps': true }, T.steps.map((step) => h('li', {}, [
    h('h3', { text: tr(step.title) }),
    h('p', { text: tr(step[channel]) }),
  ])));

  // --- practice: built once, then only the words change ---
  let index = 0;
  let score = 0;
  let answered = false;

  const progress = h('p', { class: 'px-progress', 'data-progress': true });
  const situation = h('p', { class: 'px-situation', 'data-situation': true });
  const buttons = Object.fromEntries(ANSWERS.map((a) => [a, h('button', {
    type: 'button', class: 'btn', 'data-answer': a, text: tr(T.answer[a]), onclick: () => pick(a),
  })]));
  const answers = h('div', { class: 'px-answers', 'data-answers': true }, ANSWERS.map((a) => buttons[a]));
  const feedback = h('p', { class: 'px-feedback', 'data-feedback': true });
  // One live region, always in the page and never hidden, so screen readers
  // hear each result, each new situation and the score once.
  const live = h('p', { class: 'visually-hidden', 'data-live': true, role: 'status' });
  const say = (text) => { live.textContent = text; };
  const next = h('button', { type: 'button', class: 'btn primary', 'data-action': 'next', hidden: true, onclick: () => advance() });
  const result = h('p', { class: 'px-score', 'data-score': true, hidden: true });
  const again = h('button', { type: 'button', class: 'btn', 'data-action': 'again', hidden: true, text: tr(T.again), onclick: () => restart() });

  function show() {
    const done = index >= items.length;
    for (const el of [progress, situation, answers]) el.hidden = done;
    result.hidden = !done;
    again.hidden = !done;
    next.hidden = true;
    feedback.textContent = '';
    feedback.removeAttribute('data-result');
    if (done) {
      result.textContent = fill(tr(T.score), { n: score });
      return;
    }
    answered = false;
    progress.textContent = fill(tr(T.progress), { i: index + 1, n: items.length });
    situation.textContent = tr(items[index].situation);
    for (const a of ANSWERS) { buttons[a].disabled = false; buttons[a].removeAttribute('data-picked'); }
  }

  function pick(a) {
    if (answered) return;
    answered = true;
    const item = items[index];
    const right = a === item.answer;
    if (right) score += 1;
    for (const b of ANSWERS) buttons[b].disabled = true;
    buttons[a].setAttribute('data-picked', right ? 'right' : 'wrong');
    const lead = right ? tr(T.right) : fill(tr(T.wrong), { answer: tr(T.answer[item.answer]) });
    feedback.setAttribute('data-result', right ? 'right' : 'wrong');
    feedback.textContent = `${lead} ${tr(item.why)}`;
    say(feedback.textContent);
    next.textContent = tr(index === items.length - 1 ? T.finish : T.next);
    next.hidden = false;
    next.focus();
  }

  const announce = () => say(index >= items.length ? result.textContent : `${progress.textContent}. ${situation.textContent}`);

  function advance() {
    index += 1;
    show();
    announce();
    (index >= items.length ? again : buttons[ANSWERS[0]]).focus();
  }

  function restart() {
    round = (round + 1) % Math.ceil(pool.length / ROUND);
    items = pool.slice(round * ROUND, round * ROUND + ROUND);
    index = 0;
    score = 0;
    show();
    announce();
    buttons[ANSWERS[0]].focus();
  }

  root.replaceChildren(
    switcher,
    h('section', { class: 'px-card' }, [
      h('h2', { text: tr(T.stepsHeading) }),
      steps,
      h('details', { class: 'lab-limits', 'data-laws': true }, [
        h('summary', { text: tr(T.lawSummary) }),
        h('ul', {}, T.laws.map((line) => h('li', { text: tr(line) }))),
        h('p', { class: 'px-law-link' }, [h('a', { 'data-law-link': true, href: '../references/#laws', text: tr(T.lawLink) })]),
      ]),
    ]),
    h('section', { class: 'px-card px-practice', 'data-practice': true }, [
      h('h2', { text: tr(T.practiceHeading) }),
      h('p', { class: 'px-practice-intro', text: tr(T.practiceIntro) }),
      progress, situation, answers, feedback, live, next, result, again,
    ]),
  );
  show();
}
