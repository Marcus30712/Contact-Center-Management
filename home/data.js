// Wording for the home screen. Korean is the approved copy in
// docs/superpowers/specs/2026-11-20-app-shell-design.md (§4.3); card texts
// are the ones the hub already used.
export const HOME_UI = {
  brand: BRAND,
  title: BRAND,
  tagline: {
    ko: '그때 알았더라면 좋았을 고객센터 이야기를, 상담사부터 매니저까지 자리별로 모았습니다.',
    en: "The contact center lessons I wish I'd known back then, gathered role by role from agent to manager.",
  },
  greeting: { ko: '안녕하세요, 김미소예요. 오늘도 조금씩 같이 가 봐요.', en: "Hi, I'm Miso Kim. Let's take another small step together today." },
  misoRole: { ko: '새 자리를 준비하는 사람을 돕는 선배 매니저', en: 'A senior manager who helps people get ready for a new role' },
  misoAlt: { ko: '김미소, 활짝 웃는 얼굴', en: 'Miso Kim, smiling broadly' },
  myLearning: { ko: '내 학습', en: 'My learning' },
  continue: { ko: '이어서:', en: 'Next:' },
  allDone: { ko: '다 마쳤어요. 필요한 레슨은 언제든 다시 볼 수 있어요.', en: "You've finished everything. Come back to any lesson whenever you need it." },
  courseDone: { ko: '다 마침', en: 'Done' },
  review: { ko: '다시 보기', en: 'Review' },
  learn: { ko: '배우기', en: 'Learn' },
  browse: { ko: '찾아보기', en: 'Browse' },
  install: {
    ko: '휴대폰 홈 화면에 추가하면 앱처럼 쓰고 오프라인에서도 볼 수 있어요. (아이폰: 공유 → 홈 화면에 추가)',
    en: 'Add this to your phone\'s home screen to use it like an app, even offline. (iPhone: Share → Add to Home Screen)',
  },
  privacy: { ko: '개인정보처리방침', en: 'Privacy Policy' },
  lifecycle: { ko: '상담사 라이프사이클', en: 'The Agent Lifecycle' },
  sop: { ko: '팀장 SOP 라이브러리', en: 'TL SOP Library' },
  lessonWord: { ko: '레슨', en: 'Lesson' },
};

import { EXCEL_UI } from '../excel/data.js';
import { SME_UI } from '../sme/ui.js';
import { SL_UI } from '../sme-lifecycle/ui.js';
import { SS_UI } from '../sme-sop/ui.js';
import { TL_UI } from '../tl/ui.js';
import { TS_UI } from '../tl-support/ui.js';
import { AGENT_UI } from '../agent/ui.js';
import { AC_UI } from '../agent-career/ui.js';
import { AS_UI } from '../agent-sop/ui.js';
import { AM_UI } from '../am/ui.js';
import { AMS_UI } from '../am-sop/ui.js';
import { OM_UI } from '../om/ui.js';
import { OMS_UI } from '../om-sop/ui.js';
import { AML_UI } from '../am-lifecycle/ui.js';
import { OML_UI } from '../om-lifecycle/ui.js';
import { roleOf } from '../shared/role.js';
import { BRAND } from '../shared/brand.js';

// A course card can name the role it is written for; home puts that role's cards first.
const forRole = (role, c) => ({ ...c, role });
const card = (href, ko, en, textKo, textEn, group) => ({ href, title: { ko, en }, text: { ko: textKo, en: textEn }, ...(group ? { group } : {}) });

export const GUIDE_CARD = card('./guide/', '어디서부터 볼까요? · 팀장 상황별 길잡이', 'Where to start? · TL Situation Guide',
  '지금 겪는 상황을 고르면 먼저 볼 곳을 알려 드립니다.', "Pick the situation you're in and see where to look first.");

export const LEARN = [
  forRole(roleOf('agent'), { href: './agent/', title: AGENT_UI.courseTitle, text: AGENT_UI.homeCard }),
  forRole(roleOf('agent-career'), { href: './agent-career/', title: AC_UI.courseTitle, text: AC_UI.homeCard }),
  forRole(roleOf('agent-sop'), { href: './agent-sop/', title: AS_UI.courseTitle, text: AS_UI.homeCard }),
  forRole(roleOf('am'), { href: './am/', title: AM_UI.courseTitle, text: AM_UI.homeCard }),
  forRole(roleOf('am-lifecycle'), { href: './am-lifecycle/', title: AML_UI.courseTitle, text: AML_UI.homeCard }),
  forRole(roleOf('am-sop'), { href: './am-sop/', title: AMS_UI.courseTitle, text: AMS_UI.homeCard }),
  forRole(roleOf('om'), { href: './om/', title: OM_UI.courseTitle, text: OM_UI.homeCard }),
  forRole(roleOf('om-lifecycle'), { href: './om-lifecycle/', title: OML_UI.courseTitle, text: OML_UI.homeCard }),
  forRole(roleOf('om-sop'), { href: './om-sop/', title: OMS_UI.courseTitle, text: OMS_UI.homeCard }),
  forRole(roleOf('tl'), { href: './tl/', title: TL_UI.courseTitle, text: TL_UI.homeCard }),
  forRole(roleOf('lifecycle'), card('./agent-lifecycle/', '상담사 라이프사이클', 'The Agent Lifecycle',
    '신입 팀장을 위한 6단계 강의: 채용부터 경력 개발까지.', 'A six-stage course for new Team Leaders, from hiring to career growth.')),
  forRole(roleOf('tl-support'), { href: './tl-support/', title: TS_UI.courseTitle, text: TS_UI.homeCard }),
  forRole(roleOf('sop'), card('./sop-library/', '팀장 SOP 라이브러리', 'TL SOP Library',
    "팀장이 알아야 할 절차 10개를 순서대로 배웁니다: 에스컬레이션, 스크러빙, 1:1 코칭, PIP, 캘리브레이션, 동료에서 팀장으로, 온보딩, 대규모 이슈 대응, 기존 상담사 육성, 신규 프로젝트 론칭.",
    "Learn ten procedures a Team Leader needs to know, step by step: escalation, scrubbing, 1:1 coaching, PIP, calibration, from colleague to Team Leader, onboarding, large-scale issue response, developing existing agents, new project launch.")),
  { href: './excel/', title: EXCEL_UI.homeCard, text: EXCEL_UI.homeCardLine },
  forRole(roleOf('sme'), { href: './sme/', title: SME_UI.courseTitle, text: SME_UI.homeCard }),
  forRole(roleOf('sme-lifecycle'), { href: './sme-lifecycle/', title: SL_UI.courseTitle, text: SL_UI.homeCard }),
  forRole(roleOf('sme-sop'), { href: './sme-sop/', title: SS_UI.courseTitle, text: SS_UI.homeCard }),
];

// Browse cards in display order, each under one group (2026-12-07: eight cards,
// so the page shows three group headings on one screen; tabs would hide groups).
export const BROWSE_GROUPS = [
  { id: 'ai', title: { ko: 'AI 시대 응대', en: 'Service in the AI era' } },
  { id: 'numbers', title: { ko: '운영 숫자', en: 'Operations numbers' } },
  { id: 'reading', title: { ko: '찾아 읽기', en: 'Reading' } },
];

export const BROWSE = [
  card('./ai-proxy-lab/', 'AI 대리인 응대 실험실', 'AI Proxy Lab',
    '고객 대신 AI 비서가 연락해 올 때의 채널별 응대 절차를 연습하고, 그 절차에 드는 인원을 확인합니다.', 'Practice how to handle AI assistants that contact you for a customer, by channel, and see the staff the procedure takes.', 'ai'),
  card('./ai-handoff-lab/', 'AI 인계 실험실', 'AI Handoff Lab',
    '보이스봇이나 챗봇이 넘긴 문의를 고객이 다시 설명하지 않게 이어받는 연습을 하고, 다시 설명하는 시간이 필요 인원에 주는 영향을 확인합니다.', 'Practice taking over a contact handed on by a voicebot or chatbot so the customer need not explain again, and see what repeated explanations do to the staff you need.', 'ai'),
  card('./hard-call-lab/', '어려운 콜 실험실', 'Hard Call Lab',
    'AI가 쉬운 문의를 가져간 뒤 남는 어려운 콜 네 가지를 첫 콜 전에 모의 상담으로 겪어 보고, 팀장이 결과를 코칭에 씁니다.', 'Go through four hard calls that are left once AI takes the easy questions, as practice conversations before your first call, and let Team Leaders use the results for coaching.', 'ai'),
  card('./staffing-calculator/', '인력 산정 실험실', 'Staffing Lab',
    '문의량, 처리 시간, 인원, Shrinkage를 움직여 보며 필요한 인원을 익힙니다.', 'Move volume, handle time, headcount and Shrinkage to see how required staff is worked out.', 'numbers'),
  card('./recovery-lab/', '회복 시간 실험실', 'Recovery Lab',
    '어려운 콜 뒤 회복 시간을 줄 때와 안 줄 때의 서비스 레벨, 결근, 퇴사 비용을 비교해 봅니다.', 'Compare service level, absence and attrition cost with and without recovery time after hard calls.', 'numbers'),
  card('./codex/', 'Codex 원페이저', 'Codex One-Pagers',
    '운영 최적화 원칙, 5대 핵심팀, 커리어 매트릭스, 직무별 하루를 한 장씩 봅니다.', 'The optimization principles, five core teams, career matrix and a day in each role, one page each.', 'reading'),
  card('./glossary/', '용어집', 'Glossary',
    'AHT, Shrinkage, 직무전문가 같은 운영 용어를 한국어와 영어로 찾아봅니다.', 'Look up operations terms such as AHT, Shrinkage and SME in Korean and English.', 'reading'),
  card('./references/', '참고 자료', 'References',
    'CX 2회차의 바탕 자료와 참고한 공개 자료.', 'What CX Replay is built on.', 'reading'),
];
