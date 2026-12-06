// The AI Handoff Lab's agent screen: a channel switch, the four steps of taking
// over for that channel, and a three-situation practice. Each situation shows
// the bot's handoff memo and three ways to open; the agent chooses one.
// Choosing a channel only reports the choice; the lab redraws for the new channel.
import { h } from '../agent-lifecycle/js/render/dom.js';
import { t } from '../agent-lifecycle/js/engine/i18n.js';
import { HANDOFF_CHANNELS } from './model.js';
import { HANDOFF_TEXT as T, fill } from './text.js';

const OPTION_IDS = ['a', 'b', 'c'];
const MEMO_FIELDS = ['customer', 'issue', 'done', 'left', 'first'];

export function renderAgent(root, { channel }, lang, { onChannel = () => {} } = {}) {
  const tr = (text) => t(text, lang).text;
  const items = T.practice[channel];
  const fieldName = (key) => tr(key === 'first' ? T.memoField[channel === 'phone' ? 'firstPhone' : 'firstChat'] : T.memoField[key]);

  const switcher = h('div', { class: 'px-channels hx-channels', role: 'group', 'aria-label': tr(T.channelLabel) },
    HANDOFF_CHANNELS.map((k) => h('button', {
      type: 'button', class: 'px-channel', 'data-channel': k, 'aria-pressed': String(k === channel),
      text: tr(T.channel[k]), onclick: () => { if (k !== channel) onChannel(k); },
    })));

  const steps = h('ol', { class: 'px-steps hx-steps', 'data-steps': true }, T.steps.map((step) => h('li', {}, [
    h('h3', { text: tr(step.title) }),
    h('p', { text: tr(step[channel]) }),
  ])));

  // --- practice: built once, then only the words change ---
  let index = 0;
  let score = 0;
  let answered = false;

  const progress = h('p', { class: 'px-progress', 'data-progress': true });
  const memo = h('dl', { class: 'hx-memo-list', 'data-memo': true });
  const memoCard = h('div', { class: 'hx-memo', 'data-memo-card': true, role: 'group', 'aria-label': tr(T.memoLabel) }, [
    h('p', { class: 'hx-memo-head' }, [
      h('strong', { text: tr(T.memoLabel) }), ' ',
      h('span', { class: 'px-example', 'data-memo-tag': true, text: tr(T.memoTag) }),
    ]),
    memo,
  ]);
  const buttons = Object.fromEntries(OPTION_IDS.map((id) => [id, h('button', {
    type: 'button', class: 'btn hx-option', 'data-option': id, onclick: () => pick(id),
  })]));
  const options = h('div', { class: 'hx-options', 'data-options': true, role: 'group', 'aria-label': tr(T.optionsLabel) },
    OPTION_IDS.map((id) => buttons[id]));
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
    for (const el of [progress, memoCard, memo, options]) el.hidden = done;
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
    const item = items[index];
    progress.textContent = fill(tr(T.progress), { i: index + 1, n: items.length });
    memo.replaceChildren(...MEMO_FIELDS.filter((key) => item.memo[key]).flatMap((key) => [
      h('dt', { text: fieldName(key) }),
      h('dd', { text: tr(item.memo[key]) }),
    ]));
    item.options.forEach((o) => {
      const b = buttons[o.id];
      b.textContent = tr(o.say);
      b.disabled = false;
      b.removeAttribute('data-picked');
      b.removeAttribute('data-right');
    });
  }

  function pick(id) {
    if (answered || index >= items.length) return;
    answered = true;
    const item = items[index];
    const chosen = item.options.find((o) => o.id === id);
    const right = Boolean(chosen.right);
    if (right) score += 1;
    for (const b of OPTION_IDS) buttons[b].disabled = true;
    buttons[id].setAttribute('data-picked', right ? 'right' : 'wrong');
    if (!right) buttons[item.options.find((o) => o.right).id].setAttribute('data-right', '');
    feedback.setAttribute('data-result', right ? 'right' : 'wrong');
    feedback.textContent = `${tr(right ? T.right : T.wrong)} ${tr(chosen.note)}`;
    say(feedback.textContent);
    next.textContent = tr(index === items.length - 1 ? T.finish : T.next);
    next.hidden = false;
    next.focus();
  }

  const announce = () => {
    if (index >= items.length) return say(result.textContent);
    const m = items[index].memo;
    return say(`${progress.textContent}. ${tr(m.customer)}, ${tr(m.issue)}`);
  };

  function advance() {
    index += 1;
    show();
    announce();
    (index >= items.length ? again : buttons[OPTION_IDS[0]]).focus();
  }

  function restart() {
    index = 0;
    score = 0;
    show();
    announce();
    buttons[OPTION_IDS[0]].focus();
  }

  root.replaceChildren(
    switcher,
    h('p', { class: 'hx-channel-note', 'data-channel-note': true, text: tr(T.channelNote[channel]) }),
    h('section', { class: 'px-card' }, [
      h('h2', { text: tr(T.stepsHeading) }),
      steps,
      h('p', { class: 'px-field-note', 'data-memo-note': true, text: tr(T.memoNote) }),
    ]),
    h('section', { class: 'px-card px-practice', 'data-practice': true }, [
      h('h2', { text: tr(T.practiceHeading) }),
      h('p', { class: 'px-practice-intro', text: tr(T.practiceIntro) }),
      progress, memoCard, options, feedback, live, next, result, again,
    ]),
  );
  show();
}
