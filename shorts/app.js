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

window.addEventListener('resize', fit);
show();
