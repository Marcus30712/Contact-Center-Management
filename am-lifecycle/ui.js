// Strings and settings that belong to the course "팀장 라이프사이클" (2026-12-02), the AM's lifecycle course.
// Copy: docs/superpowers/specs/2026-12-02-am-lifecycle-copy-ko.md §1 (and .en.md).
import { AM_UI, AM_FIGURE } from '../am/ui.js';

export const AML_PROGRESS_KEY = 'am-lifecycle:v1';

// Same figures rule as AM First Steps: counts and times carry an "example" label.
export const AML_FIGURE = AM_FIGURE;

export const AML_UI = {
  courseTitle: { ko: "팀장 라이프사이클", en: "Team Leader Lifecycle" },
  courseTagline: { ko: "부매니저를 위한 6단계 강의입니다. 팀장 한 사람을 뽑고, 자리 잡게 돕고, 다음 자리로 보내기까지 단계마다 무엇을 보고 결정하는지 따라갑니다.", en: "A six-stage course for assistant managers. Follow one Team Leader from the day you pick him, through settling in, to the day he moves on, and see what you look at and decide at each stage." },
  listNote: { ko: "레슨에 나오는 기간, 횟수, 지표는 예시이며 센터마다 다를 수 있습니다.", en: "Periods, counts and metrics in the lessons are examples and may differ from center to center." },
  homeCard: { ko: "부매니저를 위한 6단계 강의: 팀장을 뽑는 날부터 다음 자리로 보내는 날까지.", en: "A six-stage course for assistant managers: from picking a Team Leader to sending him on to the next role." },
  // Lesson-screen labels: as AM First Steps, but each lesson is a stage.
  home: { ko: '목록', en: 'All stages' },
  checkpoint: AM_UI.checkpoint,
  connection: AM_UI.connection,
  nextLesson: { ko: '다음 단계', en: 'Next stage' },
  toList: AM_UI.toList,
  done: AM_UI.done,
};
