// Wording for the Recovery Lab, in both languages. Korean is the approved
// source text (reviewed 2026-12-05); English follows it.
// {name} marks a number filled in from the calculation (see fill()).
import { BRAND } from '../shared/brand.js';

export { fill } from '../staffing-calculator/text.js';

const tx = (ko, en) => ({ ko, en });

export const RECOVERY_TEXT = {
  title: tx('회복 시간 실험실', 'Recovery Lab'),
  back: BRAND,
  intro: tx(
    '어려운 콜 뒤 2분 이석은 비용일까요, 투자일까요? 상담사 화면에서 회복 타이머를 눌러 보고, 운영 대시보드에서 회복 시간을 줄 때와 안 줄 때의 운영 숫자를 비교해 보세요.',
    'Are two minutes off the phone after a hard call a cost or an investment? Try the recovery timer on the agent screen, then compare the operations numbers with and without recovery time on the operations dashboard.',
  ),
  exampleNote: tx(
    '모든 값은 연구 결과가 아니라 예시 가정입니다. 우리 센터의 데이터로 바꿔 보는 것이 이 화면의 목적입니다.',
    'Every value is an example assumption, not a research finding. The point of this screen is to replace them with your own center\'s data.',
  ),
  tabsLabel: tx('회복 시간 실험실 화면', 'Recovery Lab screens'),
  tabAgent: tx('상담사 화면', 'Agent screen'),
  tabDashboard: tx('운영 대시보드', 'Operations dashboard'),
  demoBadge: tx('시연', 'Demo'),

  // --- dashboard ---
  group: {
    core: tx('먼저 바꿔 볼 값', 'Values to try first'),
    base: tx('기본 운영 값', 'Basic operations values'),
    recovery: tx('회복 시간', 'Recovery time'),
    impact: tx('회복 시간을 안 줄 때의 영향', 'Effects of not giving recovery time'),
  },
  moreSummary: tx('가정 더 바꿔 보기 ({n}개)', 'Change more assumptions ({n})'),
  exampleTag: tx('예시 가정', 'Example assumption'),
  label: {
    volume: tx('문의량', 'Contact volume'),
    aht: tx('평균 처리 시간 (AHT)', 'Average handle time (AHT)'),
    rostered: tx('편성 인원', 'Rostered staff'),
    planned: tx('계획된 Shrinkage', 'Planned Shrinkage'),
    unplanned: tx('계획되지 않은 Shrinkage', 'Unplanned Shrinkage'),
    target: tx('목표 응답 시간', 'Target answer time'),
    hardShare: tx('어려운 콜 비율', 'Share of hard calls'),
    recoveryMin: tx('어려운 콜 뒤 회복 시간', 'Recovery time after a hard call'),
    affectedCalls: tx('지친 뒤 영향을 받는 콜 수', 'Calls affected by fatigue'),
    ahtIncrease: tx('그 콜들의 처리 시간 증가', 'Handle time increase on those calls'),
    repeatRate: tx('그 콜들의 재문의율', 'Repeat contact rate on those calls'),
    absenceUp: tx('조퇴·결근 증가', 'Increase in early leave and absence'),
    extraLeavers: tx('1년 동안 늘어나는 퇴사', 'Extra leavers in a year'),
    retrainWeeks: tx('퇴사 1명당 다시 드는 교육 기간', 'Training time to replace one leaver'),
  },
  hint: {
    volume: tx('1시간 동안 들어오는 문의 수입니다.', 'Contacts arriving in 1 hour.'),
    aht: tx('문의 한 건을 처리하는 데 걸리는 평균 시간입니다. 통화, 보류, 후처리(ACW) 시간을 합친 값입니다.', 'The average time it takes to handle one contact. It adds up talk, hold and after-call work (ACW) time.'),
    rostered: tx('이 시간대 근무표에 있는 상담사 수입니다.', 'Agents on the schedule for this time slot.'),
    planned: tx('휴식, 교육, 회의처럼 미리 계획된 시간입니다.', 'Time planned in advance, such as breaks, training and meetings.'),
    unplanned: tx('결근, 지각, 병가처럼 계획되지 않은 시간입니다.', 'Time that is not planned, such as absence, lateness and sick leave.'),
    target: tx('이 시간 안에 응답하는 것을 목표로 합니다.', 'The aim is to answer within this time.'),
    hardShare: tx(
      '폭언, 강한 항의, 긴 분쟁처럼 감정 소모가 큰 콜의 비율입니다.',
      'The share of emotionally draining calls, such as abusive callers, strong complaints and long disputes.',
    ),
    recoveryMin: tx(
      '어려운 콜이 끝난 뒤 다음 콜을 받기 전에 쉬는 시간입니다. 후처리 시간(ACW)처럼 상담사를 붙잡아 둡니다.',
      'A short break after a hard call, before the next call. Like after-call work (ACW), it keeps the agent off the queue.',
    ),
    affectedCalls: tx(
      '쉬지 못하고 바로 받은 다음 콜 가운데 피로의 영향을 받는 콜 수입니다.',
      'How many of the next calls, taken without a break, are affected by fatigue.',
    ),
    ahtIncrease: tx(
      '지친 상태에서 받은 콜의 처리 시간이 평소보다 늘어나는 정도입니다.',
      'How much longer calls take when the agent is worn out.',
    ),
    repeatRate: tx(
      '지친 상태에서 받은 콜 가운데 실수나 누락으로 고객이 다시 문의하는 비율입니다.',
      'The share of those calls where a mistake or a missed step makes the customer contact you again.',
    ),
    absenceUp: tx(
      '쌓인 피로로 조퇴, 다음 날 결근이 늘어 계획되지 않은 Shrinkage가 올라가는 폭입니다.',
      'How much Unplanned Shrinkage rises as built-up fatigue leads to leaving early and next-day absence.',
    ),
    extraLeavers: tx('번아웃으로 1년 동안 더 나가는 상담사 수입니다.', 'Additional agents who leave in a year because of burnout.'),
    retrainWeeks: tx(
      '빈자리를 채운 신입이 기본 교육부터 실무 교육, 실무 체험을 거쳐 실전 배치될 때까지의 기간입니다.',
      'The time a new hire filling the seat takes to go from Basic Training through OJT and Nesting to Go Live.',
    ),
  },
  unit: {
    count: tx('건', ' contacts'),
    min: tx('분', ' min'),
    people: tx('명', ' people'),
    percent: tx('%', '%'),
    sec: tx('초', ' sec'),
    calls: tx('콜', ' calls'),
    points: tx('%p', ' pts'),
    weeks: tx('주', ' weeks'),
  },
  column: {
    recovery: tx('회복 시간을 줄 때', 'With recovery time'),
    short: tx('안 줄 때 (단기)', 'Without it (short term)'),
    long: tx('안 줄 때 (단기 + 장기)', 'Without it (short + long term)'),
  },
  columnNote: {
    recovery: tx('어려운 콜 뒤 회복 시간만큼 이석이 늘어납니다.', 'Time off the queue grows by the recovery time after each hard call.'),
    short: tx('지친 채 받은 콜의 처리 시간과 재문의가 늘어납니다.', 'Calls taken while worn out take longer and bring more repeat contacts.'),
    long: tx('단기 영향에 조퇴·결근 증가까지 더합니다.', 'The short-term effects plus more early leave and absence.'),
  },
  metric: {
    sl: tx('서비스 레벨', 'Service level'),
    aht: tx('평균 처리 시간', 'Average handle time'),
    volume: tx('1시간 문의량', 'Contacts in 1 hour'),
    unplanned: tx('계획되지 않은 Shrinkage', 'Unplanned Shrinkage'),
    seated: tx('착석 인원', 'Agents seated'),
  },
  overload: tx('과부하: 대기열이 계속 늘어납니다', 'Overloaded: the queue keeps growing'),
  resultsHeading: tx('결과 비교', 'Results compared'),
  inputsHeading: tx('바꿔 볼 가정', 'Assumptions to change'),
  verdict: {
    recovery: tx(
      '이 가정에서는 회복 시간을 주는 쪽이 서비스 레벨이 {diff}%p 높습니다.',
      'Under these assumptions, service level is {diff} points higher with recovery time.',
    ),
    recoveryOverload: tx(
      '이 가정에서는 회복 시간을 주지 않으면 과부하가 됩니다. 회복 시간을 주는 쪽이 유리합니다.',
      'Under these assumptions, the queue overloads without recovery time. Giving it comes out ahead.',
    ),
    none: tx(
      '이 가정에서는 회복 시간을 주지 않는 쪽이 서비스 레벨이 {diff}%p 높습니다. 우리 센터의 실제 값으로 다시 확인해 보세요.',
      'Under these assumptions, service level is {diff} points higher without recovery time. Check again with your own center\'s numbers.',
    ),
    overload: tx(
      '이 가정에서는 회복 시간을 줘도, 안 줘도 과부하입니다. 문의량이나 편성 인원부터 다시 맞춰 보세요.',
      'Under these assumptions, the queue overloads with or without recovery time. Adjust contact volume or rostered staff first.',
    ),
    noneOverload: tx(
      '이 가정에서는 회복 시간을 주면 과부하가 되고, 안 주는 쪽은 버틸 수 있습니다. 회복 시간이나 어려운 콜 비율을 우리 센터 값으로 다시 확인해 보세요.',
      'Under these assumptions, the queue overloads with recovery time but holds without it. Check the recovery time and the share of hard calls against your own center.',
    ),
    tie: tx(
      '이 가정에서는 회복 시간을 줄 때와 안 줄 때의 서비스 레벨 차이가 없습니다.',
      'Under these assumptions, service level is the same with and without recovery time.',
    ),
  },
  retrainLine: tx(
    '1년에 다시 드는 교육: {total}주 (퇴사 {leavers}명 × {weeksEach}주)',
    'Training needed again each year: {total} weeks ({leavers} leavers × {weeksEach} weeks)',
  ),
  retrainHeading: tx('장기 비용', 'Long-term cost'),
  assumptions: tx(
    '이 숫자는 연구 결과가 아니라 예시 가정입니다. 어려운 콜 뒤 처리 시간, 재문의, 결근 기록처럼 우리 센터의 데이터로 바꿔 보는 것이 이 화면의 목적입니다. 회복 시간을 주면 지친 채 받는 콜의 영향(처리 시간 증가, 재문의, 조퇴·결근, 퇴사)이 생기지 않는다고 가정합니다. 서비스 레벨은 인력 산정 실험실과 같은 계산(얼랭 C, 1시간 한 구간)입니다. 상담사 한 명씩 실제 흐름대로 시뮬레이션하면 결론은 같지만, 안 줄 때의 손실은 이보다 조금 작게(예시 값에서 약 1%p) 나옵니다.',
    'These numbers are example assumptions, not research findings. The point of this screen is to replace them with your own center\'s data, such as handle time after hard calls, repeat contacts and absence records. With recovery time, the effects of taking calls while worn out (longer handle time, repeat contacts, early leave and absence, leavers) are assumed not to happen. Service level uses the same calculation as the Staffing Lab (Erlang C, one 1-hour interval). Simulated call by call, agent by agent, the conclusion is the same, but the loss without recovery time comes out slightly smaller (about 1 point with the example values).',
  ),
  glossaryLink: tx('용어집', 'Glossary'),

  // --- agent screen (demo) ---
  agentHeading: tx('상담사 화면', 'Agent screen'),
  agentNote: tx(
    '실제 상담 시스템과 연결되지 않은 시연 화면입니다. 기록은 남지 않습니다.',
    'A demo screen, not connected to a real contact center system. Nothing is saved.',
  ),
  onCall: tx('통화 중', 'On a call'),
  onCallLine: tx('고객과 통화하고 있어요.', 'You are talking with a customer.'),
  endCall: tx('통화 종료', 'End call'),
  hardCall: tx('어려운 콜이었어요', 'That was a hard call'),
  recovering: tx('회복 중', 'Recovering'),
  breathe: tx('4초 들이쉬고, 4초 내쉬어요.', 'Breathe in for 4 seconds, out for 4 seconds.'),
  remaining: tx('남은 시간', 'Time left'),
  ready: tx('준비됐어요', 'I\'m ready'),
  fastDemo: tx('시연용 빠르게 (10초)', 'Fast demo (10 seconds)'),
  todayHard: tx('오늘 어려운 콜 {n}건', 'Hard calls today: {n}'),
  alert: tx(
    '팀장에게 알림이 갔어요 (시연): 오늘 어려운 콜 {n}건',
    'Your Team Leader has been notified (demo): {n} hard calls today',
  ),
  reset: tx('처음부터', 'Start over'),
};

// Wording for the formula box (added 2026-12-05; English and the Erlang C
// introduction added after the Korean review).
export const FORMULA_TEXT = {
  summary: tx('계산식 보기', 'Show the formulas'),
  intro: tx(
    '지금 슬라이더 값을 넣은 식입니다. 강조된 숫자는 바꿀 수 있는 값과 계산 결과입니다. 슬라이더를 움직이면 함께 바뀝니다.',
    'These are the formulas with your current slider values put in. Highlighted numbers are values you can change and the results. They change as you move the sliders.',
  ),
  // ⓪ Erlang C
  erlangHead: tx('⓪ 얼랭 C란?', '⓪ What is Erlang C?'),
  erlangWhat: tx(
    '문의가 무작위로 들어올 때, 상담사 S명이 트래픽 A를 받으면 고객이 기다리게 될 확률을 구하는 공식입니다. 이 확률로 서비스 레벨을 계산합니다.',
    'A formula for the chance that a customer has to wait when contacts arrive at random and S agents take traffic A. Service level is worked out from that chance.',
  ),
  erlangTraffic: tx('트래픽: 일이 고르게 들어온다면 몇 명이 계속 바쁜가', 'Traffic: how many people the work would keep busy if it arrived evenly'),
  erlangPw: tx('대기 확률: 고객이 기다리게 될 확률 (S가 A보다 커야 함)', 'Waiting probability: the chance a customer has to wait (S must be greater than A)'),
  erlangSl: tx('서비스 레벨: 목표 시간 t 안에 응답하는 비율', 'Service level: the share answered within the target time t'),
  erlangLimits: tx(
    '가정: 문의가 무작위로 들어오고, 기다리다 끊는 고객이 없다고 봅니다. 그래서 실제보다 대기를 길게 볼 수 있습니다. 아래 ①~④는 이 식에 지금 값을 넣은 것입니다.',
    'Assumptions: contacts arrive at random and no waiting customer hangs up, so it can show longer waits than real life. ① to ④ below put your current values into these formulas.',
  ),
  erlangLink: tx('용어집: 얼랭 C', 'Glossary: Erlang C'),
  seated: tx('① 착석 인원', '① Agents seated'),
  seatedLong: tx('(안 줄 때 장기)', '(without it, long term)'),
  recovery: tx('② 회복 시간을 줄 때', '② With recovery time'),
  short: tx('③ 안 줄 때 (단기)', '③ Without it (short term)'),
  long: tx('④ 안 줄 때 (단기 + 장기)', '④ Without it (short + long term)'),
  breakeven: tx('⑤ 손익분기', '⑤ Break-even'),
  retrain: tx('⑥ 장기 비용', '⑥ Long-term cost'),
  aht: tx('처리 시간', 'Handle time'),
  volume: tx('문의량', 'Contacts'),
  intensity: tx('트래픽', 'Traffic'),
  pw: tx('대기 확률', 'Waiting probability'),
  sl: tx('서비스 레벨', 'Service level'),
  unplanned: tx('계획되지 않은 Shrinkage', 'Unplanned Shrinkage'),
  erlang: tx('얼랭', 'Erlangs'),
  sameAsShort: tx('처리 시간과 문의량은 단기와 같습니다.', 'Handle time and contacts are the same as the short term.'),
  zeroRecovery: tx('회복 시간이 0분이면 안 줄 때 (단기 + 장기)와 같습니다.', 'With 0 minutes of recovery, this is the same as without it (short + long term).'),
  overload: tx('과부하 (S ≤ A): 대기열이 계속 늘어납니다', 'Overloaded (S ≤ A): the queue keeps growing'),
  erlangNote: tx(
    'P_w는 얼랭 C로 구한 대기 확률이고, t는 목표 응답 시간(분)입니다. 식은 인력 산정 실험실과 같습니다.',
    'P_w is the waiting probability from Erlang C, and t is the target answer time in minutes. The formulas are the same as the Staffing Lab.',
  ),
  beWin: tx('지금 회복 {r}분 → 단기만으로도 이득', 'Recovery now {r} min → it pays off even in the short term'),
  beLose: tx(
    '지금 회복 {r}분 → 단기로는 손해, 장기 영향(조퇴·결근, 퇴사)이 있어야 이득',
    'Recovery now {r} min → a loss in the short term; it pays off only with the long-term effects (early leave and absence, leavers)',
  ),
  beEqual: tx('지금 회복 {r}분 → 단기로는 비슷', 'Recovery now {r} min → about even in the short term'),
  beNoHard: tx('어려운 콜이 없으면 회복 시간의 효과도 없습니다.', 'With no hard calls, recovery time has no effect.'),
  beNote: tx('아주 작은 곱셈 항을 뺀 근사입니다.', 'An approximation that leaves out a very small cross term.'),
  units: {
    min: tx('분', ' min'), count: tx('건', ' contacts'), people: tx('명', ' people'), weeks: tx('주', ' weeks'), percent: tx('%', '%'),
  },
};
