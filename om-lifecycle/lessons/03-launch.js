import { tx, node, edge, step, option } from '../../agent-lifecycle/js/lessons/build.js';

// 프로젝트 라이프사이클, lesson 3. Copy: docs/superpowers/specs/2026-12-02-om-lifecycle-copy-ko.md.
// Four stages run down one column, like the SME courses.
const wide = (n) => ({ ...n, hw: 76 });

const procedure = ["day", "daily", "fix", "review"];
const flow = ["day", "daily", "fix", "review", "day-daily", "daily-fix", "fix-review"];

export default {
  id: "launch",
  order: 3,
  title: tx("론칭과 초기 집중 관리", "Launch and Hypercare"),
  short: tx("론칭", "Launch"),
  subtitle: tx("처음 몇 주는 가까이에서 보고, 매일 고객사와 맞춥니다.", "Stay close for the first weeks, and align with the client every day."),
  personaName: tx("민석", "Minseok"),
  procedure,
  diagram: {
    nodes: [
      wide(node("day", "론칭 날", 180, 36, "Launch day")),
      wide(node("daily", "매일 보고", 180, 92, "Report daily")),
      wide(node("fix", "빨리 고치기", 180, 148, "Fix fast")),
      wide(node("review", "첫 리뷰", 180, 204, "First review")),
    ],
    edges: [edge("day", "daily"), edge("daily", "fix"), edge("fix", "review")],
  },
  steps: [
    step(tx("이 단계의 목적은 론칭 뒤 처음 몇 주를 평소보다 촘촘히 관리해, 문제를 일찍 찾고 고객사와 매일 맞추는 것입니다. 이 기간을 초기 집중 관리라고 부릅니다.", "This stage is about managing the first weeks after launch more closely than usual, to find problems early and align with the client every day. This period is called hypercare."), flow, procedure, null),
    step(tx("론칭 첫 주입니다. 예측보다 문의가 많고, 교육에서 다루지 않은 유형이 계속 들어옵니다.", "It is launch week. Contacts are above forecast, and types that training didn't cover keep coming in."), flow, [], null),
    step(tx("첫 단계는 론칭 날입니다. 민석과 수진 부매니저, 직무전문가가 현장에 함께 있고, 교육팀과 품질팀도 가까이 둡니다. 문제를 모으는 창구는 하나로 정합니다.", "The first stage is launch day. Minseok, Sujin and the SMEs are on the floor together, with Training and Quality close by. There is one channel for collecting problems."), flow, ["day"], null),
    step(tx("둘째 단계는 매일 보고입니다. 하루를 마칠 때 문의량, 주요 지표, 새로 나온 문제와 조치를 짧게 고객사 담당자에게 보냅니다. 처음 몇 주(예시: 4주)는 주간이 아니라 매일 맞춥니다.", "The second stage is reporting daily. At the end of each day he sends the client contact a short note: volume, key metrics, new problems and actions. For the first weeks (Example: 4 weeks) alignment is daily, not weekly."), flow, ["daily"], null),
    step(tx("셋째 단계는 빨리 고치기입니다. 새 유형은 그날 임시 안내를 만들고, 다음 날 허들과 보충 교육으로 넣습니다. 예측과 실제의 차이는 매일 인력관리팀과 보고 스케줄을 고칩니다.", "The third stage is fixing fast. A new contact type gets a temporary script that day, and goes into the huddle and top-up training the next day. The gap between forecast and actual is reviewed daily with WFM and the schedule is adjusted."), flow, ["fix"], null),
    step(tx("처음 몇 주의 지표는 흔들리는 것이 보통입니다. 계약에 안정화 기간이 있으면 그 기간의 기준으로 보고, 없으면 킥오프 때 합의해 둡니다.", "Metrics usually wobble in the first weeks. If the contract has a stabilization period, read them against that period's terms, and if not, agree it at kickoff."), flow, ["fix"], null),
    step(tx("넷째 단계는 첫 리뷰입니다. 론칭 한 달(예시) 뒤 첫 비즈니스 리뷰에서 지난 결과, 배운 것, 안정화 계획을 고객사와 봅니다. 예측과 달랐던 것은 다음 인력 계획의 근거가 됩니다.", "The fourth stage is the first review. A month after launch (Example), the first business review looks at results, lessons and the stabilization plan with the client. What differed from forecast becomes the basis of the next staffing plan."), flow, ["review"], null),
    step(tx("미소의 한마디: 론칭 첫 주에 문제가 없다는 보고만 올라오길래 안심했어요. 사실은 아무도 문제를 모으지 않았던 거죠. 처음 몇 주는 문제가 많이 보이는 게 건강한 거예요.", "A word from Miso: In launch week every report said there were no problems, and I relaxed. In fact nobody was collecting them. In the first weeks, seeing many problems is the healthy sign."), flow, ["review"], null),
  ],
  checkpoint: [
    {
      id: "launch-q1",
      prompt: tx("론칭 첫 주, 교육에서 다루지 않은 문의 유형이 계속 들어옵니다. 어떻게 할까요?", "In launch week, contact types that training didn't cover keep coming in. What does he do?"),
      options: [
        option("a", tx("다음 달 정기 교육 때 한꺼번에 다룬다.", "Cover them all at next month's regular training."), tx("한 달 동안 상담사마다 다른 답을 하게 됩니다. 초기에는 그날 고칩니다.", "For a month every agent gives a different answer. In hypercare it is fixed that day.")),
        option("b", tx("그날 임시 안내를 만들고 다음 날 허들에 넣는다.", "Write a temporary script that day and add it to the next huddle.")),
        option("c", tx("유형이 정리될 때까지 그 문의는 고객사로 넘긴다.", "Pass those contacts to the client until the types are sorted out."), tx("모두 넘기면 고객사의 부담이 커지고, 우리 팀은 배울 기회를 잃습니다.", "Passing them all on loads the client, and our team loses the chance to learn.")),
      ],
      answer: "b",
      explanation: tx("초기 집중 관리에서는 문제를 그날 모아 임시 안내로 막고, 다음 날 교육으로 넣습니다.", "In hypercare, problems are collected that day, held with a temporary script, and trained the next day."),
    },
    {
      id: "launch-q2",
      prompt: tx("론칭 뒤 처음 몇 주, 고객사에는 얼마나 자주 보고할까요?", "In the first weeks after launch, how often does he report to the client?"),
      options: [
        option("a", tx("매일, 지표와 새 문제와 조치를 짧게.", "Daily, with metrics, new problems and actions in brief.")),
        option("b", tx("주간 리뷰 때 한 주 치를 모두 모아서.", "At the weekly review, with the whole week together."), tx("초기에는 하루에도 많은 것이 바뀝니다. 주간으로는 늦습니다.", "In the first weeks a lot changes in a day. Weekly is too late.")),
        option("c", tx("지표가 목표에 못 미칠 때만 그날.", "That day, but only when a metric misses target."), tx("나쁠 때만 보고하면 평소의 모습을 알 수 없고, 연락이 곧 나쁜 소식이 됩니다.", "Reporting only bad days hides the normal picture, and every contact starts to mean bad news.")),
      ],
      answer: "a",
      explanation: tx("초기 집중 관리 동안은 매일 짧게 보고해, 고객사와 같은 그림을 봅니다.", "During hypercare, report briefly every day so the client sees the same picture."),
    },
  ],
  connection: { to: "steady", text: tx("처음 몇 주가 지났습니다. 다음은 초기 집중 관리를 끝내고 정상 운영으로 넘어가는 단계입니다.", "The first weeks are over. Next is ending hypercare and moving to steady operations.") },
};
