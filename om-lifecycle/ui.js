// Strings and settings that belong to the course "프로젝트 라이프사이클" (2026-12-02), the OM's lifecycle course.
// Copy: docs/superpowers/specs/2026-12-02-om-lifecycle-copy-ko.md §1 (and .en.md).
import { OM_UI, OM_FIGURE } from '../om/ui.js';

export const OML_PROGRESS_KEY = 'om-lifecycle:v1';

// Same figures rule as OM First Steps: counts and times carry an "example" label.
export const OML_FIGURE = OM_FIGURE;

export const OML_UI = {
  courseTitle: { ko: "프로젝트 라이프사이클", en: "Project Lifecycle" },
  courseTagline: { ko: "매니저를 위한 6단계 강의입니다. 프로젝트 하나를 넘겨받아 론칭하고, 안정시키고, 재계약에 이르기까지 단계마다 무엇을 보고 결정하는지 따라갑니다.", en: "A six-stage course for operations managers. Follow one project from taking it over through launch and steady state to renewal, and see what you look at and decide at each stage." },
  listNote: { ko: "레슨에 나오는 기간, 인원, 지표는 예시이며 센터와 계약마다 다를 수 있습니다.", en: "Periods, headcounts and metrics in the lessons are examples and may differ by center and contract." },
  homeCard: { ko: "매니저를 위한 6단계 강의: 킥오프부터 재계약 또는 종료까지.", en: "A six-stage course for operations managers: from kickoff to renewal or close." },
  // Lesson-screen labels: as OM First Steps, but each lesson is a stage.
  home: { ko: '목록', en: 'All stages' },
  checkpoint: OM_UI.checkpoint,
  connection: OM_UI.connection,
  nextLesson: { ko: '다음 단계', en: 'Next stage' },
  toList: OM_UI.toList,
  done: OM_UI.done,
};
