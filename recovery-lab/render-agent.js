// The Recovery Lab's agent screen (a demo, not connected to any phone system).
// "어려운 콜이었어요" starts a recovery timer; the third hard call of the day
// shows a demo team-leader alert. The clock is passed in so tests can drive it.
import { h, s } from '../agent-lifecycle/js/render/dom.js';
import { t } from '../agent-lifecycle/js/engine/i18n.js';
import { RECOVERY_TEXT as T, fill } from './text.js';

export const ALERT_AT = 3; // hard calls in a day before the demo alert shows
export const FAST_SECONDS = 10;
const TICK_MS = 250;
const RING_R = 54;
const RING_LEN = 2 * Math.PI * RING_R;

export const systemClock = {
  now: () => Date.now(),
  every: (fn, ms) => setInterval(fn, ms),
  stop: (handle) => clearInterval(handle),
};

const mmss = (ms) => {
  const total = Math.max(0, Math.ceil(ms / 1000));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
};

export function renderAgent(root, initial, lang, { clock = systemClock, reducedMotion = false, onChange = () => {} } = {}) {
  const tr = (text) => t(text, lang).text;
  let state = { ...initial };
  let recovery = null; // { endsAt, length, handle } while recovering

  const set = (next) => { state = { ...state, ...next }; onChange(state); };

  // One live region outside the redrawn area, so screen readers hear each
  // change once (a region inserted already filled is often not read).
  const live = h('p', { class: 'visually-hidden', 'data-agent-live': true, role: 'status' });
  root.after(live);
  const say = (text) => { live.textContent = text; };

  function stopTimer() {
    if (recovery) clock.stop(recovery.handle);
    recovery = null;
  }

  function finishRecovery() {
    stopTimer();
    draw('hard');
    say(tr(T.onCall));
  }

  function startRecovery() {
    stopTimer();
    // The length is fixed when the timer starts; a later slider change applies to the next one.
    const length = state.fast ? FAST_SECONDS * 1000 : state.recoveryMin * 60 * 1000;
    set({ hardToday: state.hardToday + 1 });
    const alertText = state.hardToday >= ALERT_AT ? ` ${fill(tr(T.alert), { n: state.hardToday })}` : '';
    if (length <= 0) { draw('hard'); say(`${tr(T.onCall)}${alertText}`); return; }
    recovery = { endsAt: clock.now() + length, length, handle: null };
    recovery.handle = clock.every(tick, TICK_MS);
    draw('ready');
    say(`${tr(T.recovering)}, ${mmss(length)}.${alertText}`);
  }

  let remainingEl = null;
  let ringEl = null;
  function tick() {
    if (!recovery) return;
    const left = recovery.endsAt - clock.now();
    if (left <= 0) { finishRecovery(); return; }
    if (remainingEl) remainingEl.textContent = mmss(left);
    if (ringEl) ringEl.setAttribute('stroke-dashoffset', String(RING_LEN * (1 - left / recovery.length)));
  }

  const button = (action, label, cls = 'btn') => h('button', {
    type: 'button', class: cls, 'data-action': action, text: tr(label),
    onclick: () => {
      if (action === 'end') draw('end');
      if (action === 'hard') startRecovery();
      if (action === 'ready') finishRecovery();
      if (action === 'reset') { stopTimer(); set({ hardToday: 0 }); draw('reset'); say(fill(tr(T.todayHard), { n: 0 })); }
    },
  });

  function phaseCard() {
    if (!recovery) {
      return h('section', { class: 'rl-phase rl-phase-call' }, [
        h('p', { class: 'rl-phase-name', 'data-phase': true, text: tr(T.onCall) }),
        h('p', { class: 'rl-phase-line', text: tr(T.onCallLine) }),
        h('div', { class: 'rl-actions' }, [button('end', T.endCall), button('hard', T.hardCall, 'btn primary')]),
      ]);
    }
    const left = recovery.endsAt - clock.now();
    remainingEl = h('p', { class: 'rl-remaining', 'data-remaining': true, text: mmss(left) });
    ringEl = reducedMotion ? null : s('circle', {
      class: 'rl-ring-progress', cx: 60, cy: 60, r: RING_R, 'stroke-dasharray': RING_LEN,
      'stroke-dashoffset': RING_LEN * (1 - left / recovery.length),
    });
    return h('section', { class: 'rl-phase rl-phase-recovering' }, [
      h('p', { class: 'rl-phase-name', 'data-phase': true, text: tr(T.recovering) }),
      h('div', { class: 'rl-timer' }, [
        reducedMotion ? null : s('svg', { class: 'rl-ring', 'data-ring': true, viewBox: '0 0 120 120', 'aria-hidden': 'true' }, [
          s('circle', { class: 'rl-ring-track', cx: 60, cy: 60, r: RING_R }), ringEl,
        ]),
        h('div', { class: 'rl-timer-text' }, [h('p', { class: 'rl-remaining-label', text: tr(T.remaining) }), remainingEl]),
      ]),
      h('p', { class: 'rl-breathe', text: tr(T.breathe) }),
      h('div', { class: 'rl-actions' }, [button('ready', T.ready, 'btn primary')]),
    ]);
  }

  function draw(focusAction = null) {
    remainingEl = null;
    ringEl = null;
    const fast = h('input', {
      type: 'checkbox', id: 'rl-fast', 'data-fast': true, checked: state.fast ? true : null,
      onchange: (event) => set({ fast: event.target.checked }),
    });
    const alert = h('p', {
      class: 'rl-alert', 'data-alert': true, hidden: state.hardToday < ALERT_AT,
      text: fill(tr(T.alert), { n: state.hardToday }),
    });
    root.replaceChildren(
      h('p', { class: 'example-note', text: tr(T.agentNote) }),
      h('p', { class: 'rl-today', 'data-hard-today': true, text: fill(tr(T.todayHard), { n: state.hardToday }) }),
      alert,
      phaseCard(),
      h('div', { class: 'rl-demo-tools' }, [
        h('label', { class: 'rl-fast', for: 'rl-fast' }, [fast, ' ', tr(T.fastDemo)]),
        button('reset', T.reset, 'btn ghost'),
      ]),
    );
    if (focusAction) root.querySelector(`[data-action="${focusAction}"]`)?.focus();
  }

  draw();
  return { destroy() { stopTimer(); live.remove(); } };
}
