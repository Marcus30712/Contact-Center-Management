// Strings and settings that belong to the OM course "매니저 SOP 라이브러리" (2026-12-01).
// Korean: docs/superpowers/specs/2026-12-01-om-sop-copy-ko.md §1 (and .en.md).
import { OM_UI, OM_FIGURE } from '../om/ui.js';

export const OMS_PROGRESS_KEY = 'om-sop:v1';

// Same figures as OM First Steps: counts and times carry an "example" label.
export const OMS_FIGURE = OM_FIGURE;

export const OMS_UI = {
  courseTitle: { ko: "매니저 SOP 라이브러리", en: "OM SOP Library" },
  courseTagline: { ko: "매니저가 매주·매달·분기마다 되풀이하는 표준 절차 8개를 순서대로 배웁니다. 숫자를 받아 결정하고, 고객사와 회사에 남기는 길을 함께 봅니다.", en: "Learn the eight standard procedures an operations manager repeats every week, month and quarter, in order. See the path from receiving the numbers to deciding and putting it on record with the client and the company." },
  listNote: { ko: "숫자가 붙은 시간, 기한, 횟수는 예시이며, 실제 값은 센터와 계약마다 정합니다.", en: "Times, deadlines and counts with numbers are examples; each center and contract sets its own values." },
  // The same line as the OM home card (role-home HOME_COPY.omSop); a test keeps them equal.
  homeCard: { ko: "월간 손익 점검부터 승계 점검까지, 매니저가 따르는 표준 절차 8개.", en: "From the monthly P&L check to the succession check: the eight standard procedures an OM follows." },
  rolesLabel: { ko: '누가', en: 'Who' },
  // Lesson-screen labels: as OM First Steps, but the next lesson is the next SOP.
  home: { ko: '목록', en: 'All SOPs' },
  checkpoint: OM_UI.checkpoint,
  connection: OM_UI.connection,
  nextLesson: { ko: '다음 SOP', en: 'Next SOP' },
  toList: OM_UI.toList,
  done: OM_UI.done,
};
