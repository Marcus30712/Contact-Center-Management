// The 1080×1920 stage for one card. draw(t) sets everything from stateAt(t), so
// playing on the page and filming frame by frame give the same picture.
import { h } from '../agent-lifecycle/js/render/dom.js';
import { stateAt } from './model.js';
import { SHORTS_TEXT as T } from './text.js';

const rise = (el, k, dy = 60) => {
  el.style.opacity = String(k);
  el.style.transform = `translateY(${Math.round((1 - k) * dy)}px)`;
};

export function buildStage(card, lang) {
  const icon = () => h('img', { src: '../icons/icon-192.png', alt: '' });
  const bar = h('div', { class: 'shorts-bar' });
  const top = h('div', { class: 'shorts-top' }, [icon(), h('b', {}, [T.brand[lang]]), h('span', { class: 'shorts-pill' }, [T.pill[lang]])]);
  const question = h('div', { class: 'shorts-q' }, [h('small', {}, [`${card.role} · ${card.lessonTitle}`]), h('p', {}, [card.prompt])]);
  const marks = [];
  const options = card.options.map((text, i) => {
    const mark = h('i', {}, [String(i + 1)]);
    marks.push(mark);
    return h('div', { class: 'shorts-opt', 'data-n': String(i + 1) }, [mark, h('div', { class: 'shorts-opt-text' }, [text])]);
  });
  const num = h('div', { class: 'shorts-num' }, ['3']);
  const count = h('div', { class: 'shorts-count' }, [num, h('em', {}, [T.countdown[lang]])]);
  const why = h('div', { class: 'shorts-why' }, [h('small', {}, [T.answer[lang].replace('{n}', String(card.answer))]), h('p', {}, [card.why])]);
  const end = h('div', { class: 'shorts-end' }, [icon(), h('b', {}, [T.brand[lang]]), ...(T.endSub[lang] ? [h('span', {}, [T.endSub[lang]])] : [])]);
  const el = h('div', { class: 'shorts-stage', lang }, [
    h('div', { class: 'shorts-bg' }), top,
    // Question, options and the answer run down one column, so a long option
    // pushes the answer card down instead of sliding under it.
    h('div', { class: 'shorts-flow' }, [question, h('div', { class: 'shorts-opts' }, options), h('div', { class: 'shorts-slot' }, [count, why])]),
    end, bar,
  ]);

  function draw(t) {
    const s = stateAt(t);
    bar.style.width = `${Math.round(s.progress * 10000) / 100}%`;
    rise(question, s.prompt);
    options.forEach((opt, i) => {
      const right = i + 1 === card.answer;
      rise(opt, s.options[i]);
      if (s.revealed) {
        opt.dataset.state = right ? 'right' : 'dim';
        if (right) opt.style.transform = `scale(${1 + 0.03 * Math.sin(Math.PI * s.reveal)})`;
        else opt.style.opacity = String(1 - 0.6 * s.reveal);
      } else {
        delete opt.dataset.state;
      }
      marks[i].textContent = s.revealed && right ? '✓' : String(i + 1);
    });
    count.style.opacity = s.count === null ? '0' : '1';
    if (s.count !== null) num.textContent = String(s.count);
    num.style.transform = `scale(${1 + 0.25 * s.countPulse})`;
    rise(why, s.why, 50);
    end.style.opacity = String(s.end);
  }

  draw(0);
  return { el, draw };
}
