// Wording for the Staffing Lab's "AI와 함께" tab, in both languages. Korean is
// the design's section 5 (docs/superpowers/specs/2026-12-07-staffing-ai-mix-design.md)
// and a test compares the two. In English "agent" is a person; the machine is
// a voicebot, chatbot, automated reply or AI. {name} slots are filled by fill().
const tx = (ko, en) => ({ ko, en });

export const AI_MIX_TEXT = {
  tab: tx('AI와 함께', 'With AI'),
  intro: tx(
    '보이스봇이나 챗봇이 문의 일부를 스스로 해결하면 상담사는 몇 명이 필요할까요? 채널 비교 탭의 값으로 계산합니다.',
    'If voicebots or chatbots resolve part of the contacts on their own, how many agents do you need? Worked out from the values on the channel comparison tab.',
  ),
  verdict: {
    cut: tx(
      'AI가 문의의 {r}%를 해결해도 필요 인원은 {a}명에서 {b}명으로 {p}%만 줄어듭니다. AI가 쉬운 문의를 가져가 남은 문의가 길어지고, 문의가 적어지면 한 사람이 맡을 수 있는 몫도 줄기 때문입니다.',
      'Even with AI resolving {r}% of contacts, staff needed falls only from {a} to {b}, by {p}%. AI takes the easy contacts, so what is left takes longer, and with fewer contacts each agent can absorb less of the load.',
    ),
    even: tx(
      'AI가 문의의 {r}%를 해결해 필요 인원은 {a}명에서 {b}명으로 {p}% 줄어듭니다. 남은 문의의 길이는 그대로지만, 문의가 적어지면 한 사람이 맡을 수 있는 몫도 줄어 해결률만큼 줄지는 않습니다.',
      'With AI resolving {r}% of contacts, staff needed falls from {a} to {b}, by {p}%. What is left keeps its length, but with fewer contacts each agent can absorb less of the load, so staff falls by less than the AI share.',
    ),
    same: tx(
      'AI가 문의의 {r}%를 해결해도 필요 인원은 {a}명 그대로입니다. 줄어든 상담 시간이 한 사람 몫에 못 미칩니다.',
      'Even with AI resolving {r}% of contacts, staff needed stays at {a}. The handling time saved is less than one person\'s share.',
    ),
    more: tx(
      'AI가 문의의 {r}%를 해결했는데도 필요 인원은 {a}명에서 {b}명으로 늘어납니다. 문의 수는 줄었지만 남은 문의가 길어져, 같은 응답 시간 목표를 지키려면 사람이 더 필요합니다.',
      'Even with AI resolving {r}% of contacts, staff needed rises from {a} to {b}. There are fewer contacts, but the ones left take longer, and keeping the same answer-time target takes more people.',
    ),
    none: tx(
      'AI가 해결하는 문의가 없어 필요 인원은 {a}명 그대로입니다.',
      'AI resolves no contacts, so staff needed stays at {a}.',
    ),
  },
  tableHeading: tx('AI가 해결한 뒤 상담사에게 남는 일', 'The work left for agents once AI has done its part'),
  tableNote: tx('모두 "AI 없이 → AI와 함께" 순서입니다.', 'Every cell reads "without AI → with AI".'),
  col: {
    channel: tx('채널', 'Channel'),
    volume: tx('상담사에게 오는 문의', 'Contacts reaching agents'),
    aht: tx('평균 처리 시간 (AHT)', 'Average handle time (AHT)'),
    needed: tx('필요 인원', 'Staff needed'),
  },
  channel: {
    phone: tx('전화', 'Phone'),
    chat: tx('채팅', 'Chat'),
    email: tx('이메일', 'Email'),
  },
  totalRow: tx('합계', 'Total'),
  cell: {
    count: tx('{a}건 → {b}건', '{a} → {b}'),
    aht: tx('{a}분 → {b}분', '{a} min → {b} min'),
    people: tx('{a}명 → {b}명', '{a} → {b}'),
    cut: tx(' (−{m}명, −{p}%)', ' (−{m}, −{p}%)'),
  },
  inputsHeading: tx('바꿔 볼 값', 'Values to change'),
  exampleTag: tx('예시 가정', 'Example assumption'),
  label: {
    aiShare: tx('AI 자동 해결률', 'Resolved by AI'),
    easyLength: tx('AI가 가져가는 문의의 길이', 'Length of the contacts AI takes'),
  },
  hint: {
    aiShare: tx(
      '전체 문의 가운데 보이스봇, 챗봇, 자동 답장이 상담사 없이 끝낸 비율입니다.',
      'The share of all contacts that voicebots, chatbots and automated replies finish without an agent.',
    ),
    easyLength: tx(
      'AI가 해결한 문의를 상담사가 받았다면 걸렸을 시간을 평균 처리 시간과 비교한 값입니다. 쉬운 문의일수록 짧고, 100%이면 평균적인 문의입니다.',
      'How long the contacts AI resolved would have taken an agent, compared with the average handle time. The easier they are, the shorter; 100% means average contacts.',
    ),
  },
  unit: { percent: tx('%', '%') },
  limitsSummary: tx('이 실험실이 보지 않는 것', 'What this lab leaves out'),
  limits: [
    tx('AI를 쓰는 비용은 계산하지 않습니다.', 'It does not count what the AI costs.'),
    tx('봇이 풀지 못하고 상담사에게 넘긴 문의의 추가 시간은 AI 인계 실험실에서 봅니다.', 'The extra time on contacts the bot could not solve and passed to an agent is in the AI Handoff Lab.'),
    tx('AI 해결률은 하루 내내 같다고 봅니다. 시간대별 차이는 넣지 않았습니다.', 'The AI share is taken as the same all day. Differences by time of day are left out.'),
    tx('모든 값은 예시입니다. 채널 비교 탭에서 켜 둔 채널만 계산합니다.', 'Every value is an example. Only the channels switched on in the channel comparison are counted.'),
  ],
  evidenceSummary: tx('시장 근거', 'Market evidence'),
  evidence: [
    tx(
      'Gartner (2026년 3월, 고객서비스 리더 321명): AI 때문에 상담 인력을 줄였다는 조직은 20%였습니다. 자동화만으로 인력을 대체하려 하지 말고, 인력을 급히 줄이지 말라고 권했습니다.',
      'Gartner (March 2026, 321 customer service leaders): 20% of organizations said they had reduced agent headcount because of AI. It advises not relying on automation alone to replace the workforce, and not cutting staff quickly.',
    ),
    tx(
      'Gartner (2026년 1월): 2030년이면 생성형 AI가 문의 한 건을 해결하는 비용이 3달러를 넘어, 소비자 대상(B2C) 해외 상담사 상당수보다 비싸질 것으로 내다봤습니다.',
      'Gartner (January 2026): by 2030 it expects generative AI to cost more than $3 per resolved contact, more than many B2C offshore human agents.',
    ),
    tx(
      'McKinsey (2026년 2월): AI가 처리 대상이 되는 고객센터 문의의 최대 60%를 맡을 수 있다는 전망을 실었습니다. 낙관적인 상한이라, 이 탭의 해결률 슬라이더도 60%까지만 둡니다.',
      'McKinsey (February 2026): it projects that AI could unlock up to 60% of addressable care volume. That is an optimistic ceiling, so this tab\'s slider stops at 60%.',
    ),
  ],
  evidenceNote: tx(
    '전망과 설문은 발표한 회사의 관점입니다. 정확한 수치보다 방향으로 읽으세요.',
    'Forecasts and surveys reflect the view of the firm that published them. Read them for direction rather than exact figures.',
  ),
  evidenceLink: tx('참고 자료에서 원문 보기', 'See the sources in References'),
};
