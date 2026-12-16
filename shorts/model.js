// 10-second shorts (2026-12-17): which checkpoint questions fit one card, and
// what the card shows at each moment. No DOM here; the stage draws stateAt(t).
// Design: docs/superpowers/specs/2026-12-17-shorts-design.md.
import { castOf, roleText } from '../shared/cast.js';
import { orderedOptions } from '../shared/option-order.js';
import { roleOf } from '../shared/role.js';
import { ROLE_SHORT } from '../shared/role-data.js';

// Longest shown text that still fits the 1080×1920 stage (design §4).
export const LIMITS = { ko: { prompt: 45, option: 32, why: 40 }, en: { prompt: 90, option: 64, why: 80 } };
export const DURATION = 10;
export const FPS = 30;
export const TIMES = { prompt: 0.1, options: [0.7, 1.05, 1.4], countStart: 3.4, reveal: 6.4, why: 6.7, end: 9.0 };

const ENTER = 0.45;

// One checkpoint question as the card shows it: names become roles, options
// come in the site's order, and the answer is its place (1 to 3) in that order.
// A text with no version in this language comes back empty, so it never fits.
export function cardOf(courseId, lesson, q, lang) {
  const cast = castOf(lesson);
  const shown = (text) => (text?.[lang] ? roleText(text[lang], lang, cast) : '');
  const options = orderedOptions(q);
  return {
    id: `${courseId}:${q.id}`,
    courseId,
    role: ROLE_SHORT[roleOf(courseId)]?.[lang] ?? '',
    lessonTitle: lesson.title?.[lang] ?? '',
    prompt: shown(q.prompt),
    options: options.map((o) => shown(o.text)),
    answer: options.findIndex((o) => o.id === q.answer) + 1,
    why: shown(q.explanation),
  };
}

const within = (text, max) => text.length >= 1 && text.length <= max;

export function fits(card, lang) {
  const limit = LIMITS[lang];
  return card.options.length === 3
    && card.answer >= 1
    && within(card.prompt, limit.prompt)
    && card.options.every((o) => within(o, limit.option))
    && within(card.why, limit.why);
}

// Every card that fits, in course, lesson and question order.
export function allCards(courses, lang) {
  const out = [];
  for (const [courseId, info] of Object.entries(courses)) {
    for (const lesson of info.lessons) {
      for (const q of lesson.checkpoint ?? []) {
        const card = cardOf(courseId, lesson, q, lang);
        if (fits(card, lang)) out.push(card);
      }
    }
  }
  return out;
}

// rand: a function returning a number from 0 up to (not including) 1.
export function pick(list, rand) {
  if (list.length === 0) return null;
  return list[Math.min(list.length - 1, Math.floor(rand() * list.length))];
}

const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => 1 - (1 - clamp(x)) ** 3;
// Whole frames only: 3.4 + 3 must not land a hair under 6.4.
const at = (t, start) => Math.round((t - start) * 1000) / 1000;
const enter = (t, start) => ease(at(t, start) / ENTER);

// Everything the stage needs at second t; the same t always gives the same picture.
export function stateAt(time) {
  const t = Math.max(0, Math.min(DURATION, time));
  const sinceCount = at(t, TIMES.countStart);
  const counting = sinceCount >= 0 && at(t, TIMES.reveal) < 0;
  const revealed = at(t, TIMES.reveal) >= 0;
  return {
    progress: t / DURATION,
    prompt: enter(t, TIMES.prompt),
    options: TIMES.options.map((start) => enter(t, start)),
    count: counting ? 3 - Math.floor(sinceCount) : null,
    countPulse: counting ? 1 - ease((sinceCount % 1) / 0.35) : 0,
    revealed,
    reveal: revealed ? ease(at(t, TIMES.reveal) / 0.4) : 0,
    why: enter(t, TIMES.why),
    end: ease(at(t, TIMES.end) / 0.35),
  };
}
