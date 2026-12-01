import { tx, node, edge, step, option } from '../../agent-lifecycle/js/lessons/build.js';

// 매니저 첫걸음, lesson 2. Copy: docs/superpowers/specs/2026-12-01-om-course-copy-ko.md.
// Four stages run down one column, like the SME courses.
const wide = (n) => ({ ...n, hw: 76 });

const procedure = ["revenue", "cost", "gap", "fix"];
const flow = ["revenue", "cost", "gap", "fix", "revenue-cost", "cost-gap", "gap-fix"];

export default {
  id: "pnl",
  order: 2,
  title: tx("손익(P&L) 읽기", "Reading the P&L"),
  short: tx("손익", "P&L"),
  subtitle: tx("매출과 비용이 어디서 생기는지 알고, 계획과 달라진 곳을 찾습니다.", "Know where revenue and cost come from, and find where they left the plan."),
  personaName: tx("민석", "Minseok"),
  procedure,
  diagram: {
    nodes: [
      wide(node("revenue", "매출 보기", 180, 36, "Read revenue")),
      wide(node("cost", "비용 보기", 180, 92, "Read costs")),
      wide(node("gap", "차이 찾기", 180, 148, "Find the gaps")),
      wide(node("fix", "손볼 곳 정하기", 180, 204, "Choose what to fix")),
    ],
    edges: [edge("revenue", "cost"), edge("cost", "gap"), edge("gap", "fix")],
  },
  steps: [
    step(tx("이 레슨의 목적은 프로젝트의 손익 보고를 읽고, 계획과 달라진 곳과 그 이유를 찾는 것입니다. 손익(P&L)은 한 기간에 번 돈에서 쓴 돈을 뺀 결과입니다.", "This lesson is about reading the project's P&L report and finding where it left the plan, and why. P&L (profit and loss) is what was earned in a period minus what was spent."), flow, procedure, null),
    step(tx("민석은 정은에게서 지난 석 달의 손익 보고를 받았습니다. 지난달 이익이 계획보다 낮았는데(예시), 어디서 달라졌는지는 보고서 한 장으로는 보이지 않습니다.", "Minseok got the last three months of P&L reports from Jeongeun. Last month's profit came in below plan (Example), but one page doesn't show where it slipped."), flow, [], null),
    step(tx("첫 단계는 매출 보기입니다. 계약에 따라 상담사 한 명당, 처리한 건당, 일한 시간당으로 고객사에 청구합니다. 그래서 같은 인원이어도 청구 방식에 따라 매출이 달라지고, SLA를 놓쳐 페널티가 생기면 매출에서 빠집니다.", "The first stage is reading revenue. Depending on the contract, the client is billed per agent, per contact handled or per hour worked. So the same headcount can bring in different revenue, and a penalty for a missed SLA comes out of it."), flow, ["revenue"], null),
    step(tx("둘째 단계는 비용 보기입니다. 고객센터에서 가장 큰 비용은 인건비이고, 그다음이 자리와 시스템, 채용과 교육입니다. 초과 근무와 퇴사 뒤 다시 뽑고 가르치는 비용은 따로 보이지 않아 놓치기 쉽습니다.", "The second stage is reading costs. In a contact center the biggest cost is people, followed by seats and systems, then hiring and training. Overtime and the cost of rehiring and retraining after someone leaves are easy to miss because they don't show on a line of their own."), flow, ["cost"], null),
    step(tx("셋째 단계는 차이 찾기입니다. 계획과 실제를 항목마다 나란히 놓고 차이가 큰 줄부터 봅니다. 지난달은 퇴사가 늘어 초과 근무와 신입 교육 비용이 함께 올랐습니다(예시).", "The third stage is finding the gaps. He puts plan and actual side by side for each line and starts with the biggest gap. Last month more people left, so overtime and new-hire training costs rose together (Example)."), flow, ["gap"], null),
    step(tx("넷째 단계는 손볼 곳 정하기입니다. 민석이 움직일 수 있는 것은 퇴사율, 초과 근무, 일정 준수, 청구에서 빠진 시간처럼 운영에서 나오는 숫자입니다. 한두 가지를 골라 담당과 기한을 정하고 다음 달 보고에서 다시 봅니다.", "The fourth stage is choosing what to fix. What Minseok can move are numbers that come from operations: attrition, overtime, schedule adherence and hours that went unbilled. He picks one or two, sets an owner and a date, and looks again in next month's report."), flow, ["fix"], null),
    step(tx("비용을 줄이려고 인원이나 교육을 먼저 깎으면 품질과 SLA가 흔들려 페널티로 돌아옵니다. 손익은 운영 지표와 함께 놓고 읽습니다.", "Cutting headcount or training first to save cost shakes quality and the SLA, and comes back as a penalty. Read the P&L next to the operating metrics."), flow, ["fix"], null),
    step(tx("미소의 한마디: 처음 손익 보고를 받았을 때 저는 맨 아랫줄만 봤어요. 퇴사 한 명이 채용·교육·초과 근무로 몇 줄에 걸쳐 나타난다는 걸 알고 나서야 숫자가 읽혔어요.", "A word from Miso: When I got my first P&L report I only looked at the bottom line. The numbers made sense only after I saw that one resignation shows up across several lines: hiring, training and overtime."), flow, ["fix"], null),
  ],
  checkpoint: [
    {
      id: "pnl-q1",
      prompt: tx("지난달 이익이 계획보다 낮게 나왔습니다. 민석이 가장 먼저 할 일은 무엇일까요?", "Last month's profit came in below plan. What should Minseok do first?"),
      options: [
        option("a", tx("다음 달 초과 근무를 모두 막아 비용부터 줄여 둔다.", "Stop all overtime next month to cut cost first."), tx("원인을 모르고 초과 근무를 막으면 응대가 밀려 SLA를 놓칠 수 있습니다.", "Stopping overtime without knowing the cause can leave contacts waiting and miss the SLA.")),
        option("b", tx("계획과 실제를 항목마다 놓고 큰 차이부터 본다.", "Compare plan and actual line by line, biggest gap first.")),
        option("c", tx("고객사에 단가를 올려 달라고 바로 요청한다.", "Ask the client right away to raise the rate."), tx("단가는 계약이 걸린 일입니다. 안에서 달라진 곳을 먼저 찾아야 근거를 댈 수 있습니다.", "The rate is a contract matter. You need to find what changed inside first to have any grounds.")),
      ],
      answer: "b",
      explanation: tx("계획과 실제의 차이가 어디서 났는지 먼저 찾고, 그다음에 손볼 곳을 정합니다.", "First find where plan and actual parted, then choose what to fix."),
    },
    {
      id: "pnl-q2",
      prompt: tx("퇴사가 늘면 손익 보고에서 어떻게 나타날까요?", "How does rising attrition show up in the P&L report?"),
      options: [
        option("a", tx("인건비가 줄어 그달의 이익이 조금 올라간다.", "People cost falls, so that month's profit rises a little."), tx("빈자리를 메우는 초과 근무와 새로 뽑고 가르치는 비용이 더 크게 들어옵니다.", "The overtime that fills the gap and the cost of hiring and training replacements are larger.")),
        option("b", tx("운영 지표에만 나타나고 손익과는 관계가 없다.", "It shows only in operating metrics and has nothing to do with P&L."), tx("퇴사는 채용·교육·초과 근무 비용으로 손익에 그대로 들어옵니다.", "Attrition lands straight in the P&L as hiring, training and overtime cost.")),
        option("c", tx("채용·교육·초과 근무 비용이 함께 올라간다.", "Hiring, training and overtime costs rise together.")),
      ],
      answer: "c",
      explanation: tx("퇴사 한 명은 여러 비용 항목에 걸쳐 나타납니다. 그래서 퇴사율은 손익의 숫자이기도 합니다.", "One resignation shows up across several cost lines. That makes attrition a P&L number too."),
    },
  ],
  connection: { to: "staffing", text: tx("손익에서 가장 큰 줄은 사람입니다. 다음 분기에 몇 명이 필요한지 어떻게 정하는지 봅니다.", "The biggest line in the P&L is people. Next, how to decide how many you need next quarter.") },
};
