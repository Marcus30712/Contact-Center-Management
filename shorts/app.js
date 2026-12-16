// Shorts page entry: picks a card, fits the stage to the screen and runs the
// clock. The filming tool opens ?film=1 and calls window.shortsRender(t) itself.
import { loadLang, saveLang } from '../agent-lifecycle/js/engine/i18n.js';
import { renderLangToggle } from '../agent-lifecycle/js/render/langToggle.js';
import { h } from '../agent-lifecycle/js/render/dom.js';
import { COURSE_INFO } from '../shared/courses.js';
import { allCards, pick, DURATION } from './model.js';
import { buildStage } from './stage.js';
import { SHORTS_TEXT as T } from './text.js';

function getStorage() {
  try {
    return window.localStorage ?? null;
  } catch {
    return null;
  }
}

const params = new URLSearchParams(window.location.search);
const film = params.get('film') === '1';
const wantId = params.get('id');
const wantCourse = params.get('course');
const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
const storage = getStorage();
const root = document.getElementById('app');
const langRoot = document.getElementById('lang');
if (film) document.documentElement.dataset.film = '';

let lang = loadLang(storage);
let cardId = wantId;
// An address with ?id= shows that question or nothing; "Another one" lets go of it.
let fixed = Boolean(wantId);
let stage = null;
let frame = null;
let startedAt = 0;
let timer = 0;

const pool = () => allCards(COURSE_INFO, lang).filter((c) => !wantCourse || c.courseId === wantCourse);

function fit() {
  if (!frame || film) return;
  const wide = Math.min(root.clientWidth, 420);
  const tall = Math.max(320, window.innerHeight - 250);
  const k = Math.min(wide / 1080, tall / 1920);
  frame.style.width = `${1080 * k}px`;
  frame.style.height = `${1920 * k}px`;
  stage.el.style.transform = `scale(${k})`;
}

function tick(now) {
  const t = Math.min(DURATION, (now - startedAt) / 1000);
  stage.draw(t);
  if (t < DURATION) timer = window.requestAnimationFrame(tick);
}

function play() {
  window.cancelAnimationFrame(timer);
  if (film) return stage.draw(0);
  if (reducedMotion) return stage.draw(8.5);
  startedAt = window.performance.now();
  timer = window.requestAnimationFrame(tick);
}

function show({ another = false, focusLang = false } = {}) {
  window.cancelAnimationFrame(timer);
  document.documentElement.lang = lang;
  document.title = T.title[lang];
  renderLangToggle(langRoot, lang, (next) => { lang = next; saveLang(storage, lang); show({ focusLang: true }); });
  if (focusLang) langRoot.querySelector('select')?.focus();

  const cards = pool();
  let card = cards.find((c) => c.id === cardId) ?? null;
  if (another) fixed = false;
  if ((!card && !fixed) || another) {
    const others = cards.filter((c) => c.id !== cardId);
    card = pick(others.length ? others : cards, Math.random);
  }
  cardId = card?.id ?? cardId;
  window.shortsCard = card?.id ?? null;

  if (!card) {
    stage = null;
    frame = null;
    window.shortsRender = () => {};
    root.replaceChildren(h('h1', { class: 'shorts-title' }, [T.title[lang]]), h('p', { class: 'shorts-none' }, [T.none[lang]]));
    window.shortsReady = true;
    return;
  }

  stage = buildStage(card, lang);
  frame = h('div', { class: 'shorts-frame' }, [stage.el]);
  root.replaceChildren(
    h('h1', { class: 'shorts-title' }, [T.title[lang]]),
    frame,
    h('div', { class: 'shorts-controls' }, [
      h('button', { type: 'button', class: 'btn', 'data-shorts': 'replay', onclick: play }, [T.replay[lang]]),
      h('button', { type: 'button', class: 'btn', 'data-shorts': 'another', onclick: () => show({ another: true }) }, [T.another[lang]]),
    ]),
  );
  window.shortsRender = (t) => stage.draw(t);
  fit();
  play();
  window.shortsReady = true;
}

// What is wrong with the picture now on the stage, in stage pixels (empty when
// nothing is). The browser check and the filming tool both ask this at second
// 8.5, so a question whose text does not fit is never filmed.
const SAFE_BOTTOM = 1700;
window.shortsProblems = () => {
  if (!stage) return ['no card'];
  const k = stage.el.getBoundingClientRect().width / 1080;
  const box = (el) => el.getBoundingClientRect();
  const column = [stage.el.querySelector('.shorts-q'), ...stage.el.querySelectorAll('.shorts-opt'), stage.el.querySelector('.shorts-why')];
  const out = [];
  column.forEach((el, i) => {
    if (i > 0 && box(el).top < box(column[i - 1]).bottom) out.push(`overlap at ${el.className}`);
  });
  const bottom = Math.round((box(column[column.length - 1]).bottom - box(stage.el).top) / k);
  if (bottom > SAFE_BOTTOM) out.push(`answer card ends at ${bottom}px, past ${SAFE_BOTTOM}px`);
  for (const el of stage.el.querySelectorAll('.shorts-q p, .shorts-q small, .shorts-opt-text, .shorts-why p, .shorts-top b, .shorts-pill')) {
    if (el.scrollWidth > el.clientWidth + 1) out.push(`too wide: ${el.textContent.slice(0, 20)}`);
  }
  const top = box(stage.el.querySelector('.shorts-top'));
  if (top.right > box(stage.el).right || box(stage.el.querySelector('.shorts-pill')).left < box(stage.el.querySelector('.shorts-top b')).right) out.push('header does not fit');
  return out;
};

window.addEventListener('resize', fit);
show();
