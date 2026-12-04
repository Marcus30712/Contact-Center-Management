// Wording for the Recovery Lab. Korean is written first; English (`en`) is
// filled in after the Korean is confirmed — until then the page shows Korean.
// {name} marks a number filled in from the calculation (see fill()).
import { BRAND } from '../shared/brand.js';

export { fill } from '../staffing-calculator/text.js';

const ko = (text) => ({ ko: text, en: '' });

export const RECOVERY_TEXT = {
  title: ko('회복 시간 실험실'),
  back: BRAND,
  intro: ko('힘든 콜 뒤 2분 이석은 비용일까요, 투자일까요? 상담사 화면에서 회복 타이머를 눌러 보고, 운영 대시보드에서 회복 시간을 줄 때와 안 줄 때의 운영 숫자를 비교해 보세요.'),
  exampleNote: ko('모든 값은 연구 결과가 아니라 예시 가정입니다. 우리 센터의 데이터로 바꿔 보는 것이 이 화면의 목적입니다.'),
  tabsLabel: ko('회복 시간 실험실 화면'),
  tabAgent: ko('상담사 화면'),
  tabDashboard: ko('운영 대시보드'),
  demoBadge: ko('시연'),

  // --- dashboard ---
  group: {
    base: ko('기본 운영 값'),
    recovery: ko('회복 시간'),
    impact: ko('회복 시간을 안 줄 때의 영향'),
  },
  exampleTag: ko('예시 가정'),
  label: {
    volume: ko('문의량'),
    aht: ko('평균 처리 시간 (AHT)'),
    rostered: ko('편성 인원'),
    planned: ko('계획된 Shrinkage'),
    unplanned: ko('계획되지 않은 Shrinkage'),
    target: ko('목표 응답 시간'),
    hardShare: ko('고난도 콜 비율'),
    recoveryMin: ko('고난도 콜 뒤 회복 시간'),
    affectedCalls: ko('지친 뒤 영향을 받는 콜 수'),
    ahtIncrease: ko('그 콜들의 처리 시간 증가'),
    repeatRate: ko('그 콜들의 재문의율'),
    absenceUp: ko('조퇴·결근 증가'),
    extraLeavers: ko('1년 동안 늘어나는 퇴사'),
    retrainWeeks: ko('퇴사 1명당 다시 드는 교육 기간'),
  },
  hint: {
    volume: ko('30분 동안 들어오는 문의 수입니다.'),
    aht: ko('문의 한 건을 처리하는 데 걸리는 평균 시간입니다.'),
    rostered: ko('이 시간대 근무표에 있는 상담사 수입니다.'),
    planned: ko('휴식, 교육, 회의처럼 미리 계획된 시간입니다.'),
    unplanned: ko('결근, 지각, 병가처럼 계획되지 않은 시간입니다.'),
    target: ko('이 시간 안에 응답하는 것을 목표로 합니다.'),
    hardShare: ko('폭언, 강한 항의, 긴 분쟁처럼 감정 소모가 큰 콜의 비율입니다.'),
    recoveryMin: ko('고난도 콜이 끝난 뒤 다음 콜을 받기 전에 쉬는 시간입니다. 콜 뒤 처리 시간처럼 상담사를 붙잡아 둡니다.'),
    affectedCalls: ko('쉬지 못하고 바로 받은 다음 콜 가운데 피로의 영향을 받는 콜 수입니다.'),
    ahtIncrease: ko('지친 상태에서 받은 콜의 처리 시간이 평소보다 늘어나는 정도입니다.'),
    repeatRate: ko('지친 상태에서 받은 콜 가운데 실수나 누락으로 고객이 다시 문의하는 비율입니다.'),
    absenceUp: ko('쌓인 피로로 조퇴, 다음 날 결근이 늘어 계획되지 않은 Shrinkage가 올라가는 폭입니다.'),
    extraLeavers: ko('번아웃으로 1년 동안 더 나가는 상담사 수입니다.'),
    retrainWeeks: ko('빈자리를 채운 신입이 기본 교육부터 실무 교육, 실무 체험을 거쳐 실전 배치될 때까지의 기간입니다.'),
  },
  unit: {
    count: ko('건'),
    min: ko('분'),
    people: ko('명'),
    percent: ko('%'),
    sec: ko('초'),
    calls: ko('콜'),
    points: ko('%p'),
    weeks: ko('주'),
  },
  column: {
    recovery: ko('회복 시간을 줄 때'),
    short: ko('안 줄 때 (단기)'),
    long: ko('안 줄 때 (단기 + 장기)'),
  },
  columnNote: {
    recovery: ko('고난도 콜 뒤 회복 시간만큼 이석이 늘어납니다.'),
    short: ko('지친 채 받은 콜의 처리 시간과 재문의가 늘어납니다.'),
    long: ko('단기 영향에 조퇴·결근 증가까지 더합니다.'),
  },
  metric: {
    sl: ko('서비스 레벨'),
    aht: ko('평균 처리 시간'),
    volume: ko('30분 문의량'),
    unplanned: ko('계획되지 않은 Shrinkage'),
    seated: ko('착석 인원'),
  },
  overload: ko('과부하: 대기열이 계속 늘어납니다'),
  resultsHeading: ko('결과 비교'),
  inputsHeading: ko('바꿔 볼 가정'),
  verdict: {
    recovery: ko('이 가정에서는 회복 시간을 주는 쪽이 서비스 레벨이 {diff}%p 높습니다.'),
    recoveryOverload: ko('이 가정에서는 회복 시간을 주지 않으면 과부하가 됩니다. 회복 시간을 주는 쪽이 유리합니다.'),
    none: ko('이 가정에서는 회복 시간을 주지 않는 쪽이 서비스 레벨이 {diff}%p 높습니다. 우리 센터의 실제 값으로 다시 확인해 보세요.'),
    overload: ko('이 가정에서는 회복 시간을 줘도, 안 줘도 과부하입니다. 문의량이나 편성 인원부터 다시 맞춰 보세요.'),
    noneOverload: ko('이 가정에서는 회복 시간을 주면 과부하가 되고, 안 주는 쪽은 버틸 수 있습니다. 회복 시간이나 고난도 콜 비율을 우리 센터 값으로 다시 확인해 보세요.'),
    tie: ko('이 가정에서는 회복 시간을 줄 때와 안 줄 때의 서비스 레벨 차이가 없습니다.'),
  },
  retrainLine: ko('1년에 다시 드는 교육: {total}주 (퇴사 {leavers}명 × {weeksEach}주)'),
  retrainHeading: ko('장기 비용'),
  assumptions: ko('이 숫자는 연구 결과가 아니라 예시 가정입니다. 고난도 콜 뒤 처리 시간, 재문의, 결근 기록처럼 우리 센터의 데이터로 바꿔 보는 것이 이 화면의 목적입니다. 회복 시간을 주면 지친 채 받는 콜의 영향(처리 시간 증가, 재문의, 조퇴·결근, 퇴사)이 생기지 않는다고 가정합니다. 서비스 레벨은 인력 산정 실험실과 같은 계산(얼랑 C, 30분 한 구간)입니다.'),
  glossaryLink: ko('용어집'),

  // --- agent screen (demo) ---
  agentHeading: ko('상담사 화면'),
  agentNote: ko('실제 상담 시스템과 연결되지 않은 시연 화면입니다. 기록은 남지 않습니다.'),
  onCall: ko('통화 중'),
  onCallLine: ko('고객과 통화하고 있어요.'),
  endCall: ko('통화 종료'),
  hardCall: ko('힘든 콜이었어요'),
  recovering: ko('회복 중'),
  breathe: ko('4초 들이쉬고, 4초 내쉬어요.'),
  remaining: ko('남은 시간'),
  ready: ko('준비됐어요'),
  fastDemo: ko('시연용 빠르게 (10초)'),
  todayHard: ko('오늘 고난도 콜 {n}건'),
  alert: ko('팀장에게 알림이 갔어요 (시연): 오늘 고난도 콜 {n}건'),
  reset: ko('처음부터'),
};
