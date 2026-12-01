import { tx, node, edge, step, option } from '../../agent-lifecycle/js/lessons/build.js';

// 프로젝트 라이프사이클, lesson 4. Copy: docs/superpowers/specs/2026-12-02-om-lifecycle-copy-ko.md.
// Four stages run down one column, like the SME courses.
const wide = (n) => ({ ...n, hw: 76 });

const procedure = ["exit", "rhythm", "pnl", "procedures"];
const flow = ["exit", "rhythm", "pnl", "procedures", "exit-rhythm", "rhythm-pnl", "pnl-procedures"];

export default {
  id: "steady",
  order: 4,
  title: tx("안정화와 정상 운영", "Stabilization and Steady State"),
  short: tx("안정화", "Steady state"),
  subtitle: tx("끝내는 기준을 정하고, 매일에서 주간·월간의 리듬으로 넘어갑니다.", "Set the exit criteria, and move from daily to a weekly and monthly rhythm."),
  personaName: tx("민석", "Minseok"),
  procedure,
  diagram: {
    nodes: [
      wide(node("exit", "끝내는 기준", 180, 36, "Exit criteria")),
      wide(node("rhythm", "리듬 바꾸기", 180, 92, "Change the rhythm")),
      wide(node("pnl", "손익 맞추기", 180, 148, "Fit the P&L")),
      wide(node("procedures", "절차 굳히기", 180, 204, "Lock in procedures")),
    ],
    edges: [edge("exit", "rhythm"), edge("rhythm", "pnl"), edge("pnl", "procedures")],
  },
  steps: [
    step(tx("이 단계의 목적은 초기 집중 관리를 언제 끝낼지 기준으로 정하고, 프로젝트를 주간·월간의 리듬으로 옮기는 것입니다.", "This stage is about deciding by criteria when hypercare ends, and moving the project to a weekly and monthly rhythm."), flow, procedure, null),
    step(tx("론칭 여섯 주(예시)가 지났습니다. 지표는 목표 가까이 왔지만, 민석과 수진 부매니저는 여전히 매일 현장에 붙어 있습니다.", "Six weeks (Example) have passed since launch. Metrics are near target, but Minseok and Sujin are still on the floor every day."), flow, [], null),
    step(tx("첫 단계는 끝내는 기준입니다. 주요 지표가 정한 기간(예시: 2주) 연속 목표 안에 있고, 새 문제가 줄고, 팀장들이 혼자 하루를 운영하면 초기 집중 관리를 끝냅니다. 이 기준은 고객사와 함께 확인합니다.", "The first stage is the exit criteria. Hypercare ends when key metrics stay within target for a set period (Example: 2 weeks), new problems are falling, and the TLs run the day on their own. The criteria are confirmed with the client."), flow, ["exit"], null),
    step(tx("둘째 단계는 리듬 바꾸기입니다. 매일 보고를 주간 리뷰로, 매일 현장 지원을 주간 성과 미팅으로 옮깁니다. 민석이 하던 일을 수진 부매니저와 팀장들에게 넘기는 날짜를 적어 둡니다.", "The second stage is changing the rhythm. Daily reports become the weekly review, and daily floor support becomes the weekly performance meeting. He writes down the dates when his work passes to Sujin and the TLs."), flow, ["rhythm"], null),
    step(tx("셋째 단계는 손익 맞추기입니다. 론칭 기간의 추가 인원과 초과 근무를 걷어 내고, 프로젝트의 손익이 계획 안으로 들어오는지 봅니다. 예측과 실제의 차이로 인원 계획도 다시 맞춥니다.", "The third stage is fitting the P&L. He removes the extra people and overtime of the launch period, and checks that the project's P&L comes inside the plan. The staffing plan is reset from the gap between forecast and actual."), flow, ["pnl"], null),
    step(tx("넷째 단계는 절차 굳히기입니다. 론칭 동안 만든 임시 안내와 그때그때의 결정을 정식 절차와 지식 베이스로 옮깁니다. 팀과 돌아보는 자리에서 다음 론칭에 쓸 것을 남깁니다.", "The fourth stage is locking in procedures. Temporary scripts and on-the-spot decisions from launch move into formal procedures and the knowledge base. A look-back with the team leaves notes for the next launch."), flow, ["procedures"], null),
    step(tx("초기 집중 관리를 너무 일찍 끝내면 문제가 다시 올라오고, 너무 늦게 끝내면 팀이 혼자 서지 못하고 비용이 계획을 넘습니다. 그래서 느낌이 아니라 기준으로 끝냅니다.", "End hypercare too early and problems come back; end it too late and the team never stands alone while cost runs over plan. So it ends on criteria, not on a feeling."), flow, ["procedures"], null),
    step(tx("미소의 한마디: 론칭이 잘 끝난 뒤에도 석 달을 매일 현장에 있었어요. 팀장들은 제 눈치만 봤고, 손익은 계속 빨간색이었죠. 끝내는 날을 미리 정해 두세요.", "A word from Miso: After a launch that went well, I stayed on the floor every day for three more months. The TLs kept looking to me, and the P&L stayed red. Set the end date in advance."), flow, ["procedures"], null),
  ],
  checkpoint: [
    {
      id: "steady-q1",
      prompt: tx("론칭 여섯 주(예시) 뒤, 초기 집중 관리를 끝낼지 정해야 합니다. 무엇으로 정할까요?", "Six weeks after launch (Example), it is time to decide whether hypercare ends. What decides it?"),
      options: [
        option("a", tx("이제는 괜찮아 보인다는 민석의 판단 하나.", "Minseok's sense that things look fine by now."), tx("느낌은 사람마다 다릅니다. 미리 정한 기준으로 고객사와 함께 확인합니다.", "A feeling differs from person to person. Confirm against set criteria, with the client.")),
        option("b", tx("계획에 적어 둔 날짜가 되었는지.", "Whether the date written in the plan has come."), tx("날짜만 보면 준비되지 않은 팀을 혼자 두게 될 수 있습니다.", "Going by the date alone can leave an unready team on its own.")),
        option("c", tx("지표와 새 문제, 팀장의 운영을 본 기준.", "Criteria on metrics, new problems and how the TLs run the day.")),
      ],
      answer: "c",
      explanation: tx("지표가 이어서 목표 안에 있고, 새 문제가 줄고, 팀장이 혼자 운영할 때 끝냅니다.", "It ends when metrics stay within target, new problems fall, and the TLs run the day alone."),
    },
    {
      id: "steady-q2",
      prompt: tx("정상 운영으로 넘어가며 손익에서 가장 먼저 볼 것은 무엇일까요?", "Moving to steady state, what is the first thing to look at in the P&L?"),
      options: [
        option("a", tx("론칭 때의 추가 인원과 초과 근무가 남았는지.", "Whether launch-period extra people and overtime are still there.")),
        option("b", tx("다음 분기에 고객사 단가를 올릴 수 있는지.", "Whether the client's rate can go up next quarter."), tx("단가는 계약의 일입니다. 먼저 론칭의 임시 비용이 남아 있는지 봅니다.", "The rate is a contract matter. First check whether launch's temporary costs remain.")),
        option("c", tx("교육 비용을 더 줄일 수 있는지.", "Whether training cost can be cut further."), tx("교육을 줄이면 막 안정된 품질이 다시 흔들립니다.", "Cutting training shakes the quality that has only just settled.")),
      ],
      answer: "a",
      explanation: tx("론칭 기간의 임시 비용을 걷어 내야 손익이 계획 안으로 들어옵니다.", "The P&L comes inside the plan only once the launch period's temporary costs are removed."),
    },
  ],
  connection: { to: "expand", text: tx("프로젝트가 자리를 잡았습니다. 다음은 프로젝트가 커지거나 달라지는 단계입니다.", "The project has settled. Next is the stage where it grows or changes.") },
};
