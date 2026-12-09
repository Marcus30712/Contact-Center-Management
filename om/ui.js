// Strings and settings that belong to the course "매니저 첫걸음" (2026-12-01).
// Copy: docs/superpowers/specs/2026-12-01-om-course-copy-ko.md §1 (and .en.md).
import { SME_FIGURE } from '../sme/ui.js';

export const OM_PROGRESS_KEY = 'om-course:v1';

// Same figures rule as the other role courses: counts and times carry an "example" label.
export const OM_FIGURE = SME_FIGURE;

export const OM_UI = {
  courseTitle: { ko: '매니저 첫걸음', en: 'OM First Steps' },
  courseTagline: { ko: '막 매니저가 된 사람을 위한 8개 레슨입니다. 손익과 인력 계획, 계약과 위기 관리까지 프로젝트 전체를 책임지는 길을 민석의 자리에서 따라갑니다.', en: 'Eight lessons for people who have just become operations managers. Follow Minseok as he takes responsibility for the whole project, from P&L and staffing plans to contracts and crisis management.' },
  listNote: { ko: '레슨에 나오는 인원, 금액, 기간, 지표는 예시이며 센터와 계약마다 다를 수 있습니다.', en: 'Headcounts, amounts, periods and metrics in the lessons are examples and may differ by center and contract.' },
  homeCard: { ko: '막 매니저가 된 사람을 위한 8개 레슨: 손익을 읽고 프로젝트 전체를 책임지기까지.', en: 'Eight lessons for new operations managers, from reading the P&L to owning the whole project.' },
  // Home's first-visit line for an OM.
  startNote: { ko: '처음이라면 매니저 첫걸음 레슨 1부터 시작해 보세요.', en: 'New here? Start with OM First Steps lesson 1.' },
  // Lesson-screen labels.
  home: { ko: '목록', en: 'All lessons' },
  checkpoint: { ko: '매니저 체크포인트', en: 'OM checkpoint' },
  connection: { ko: '다음으로', en: 'Up next' },
  nextLesson: { ko: '다음 레슨', en: 'Next lesson' },
  toList: { ko: '목록으로', en: 'Back to the list' },
  done: { ko: '완료', en: 'Done' },
};
