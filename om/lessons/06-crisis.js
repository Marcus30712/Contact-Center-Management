import { tx, node, edge, step, option } from '../../agent-lifecycle/js/lessons/build.js';

// 매니저 첫걸음, lesson 6. Copy: docs/superpowers/specs/2026-12-01-om-course-copy-ko.md.
// Four stages run down one column, like the SME courses.
const wide = (n) => ({ ...n, hw: 76 });

const procedure = ["assess", "report", "lead", "final"];
const flow = ["assess", "report", "lead", "final", "assess-report", "report-lead", "lead-final"];

export default {
  id: "crisis",
  order: 6,
  title: tx("위기 관리와 고객사 보고", "Crisis Management and Client Reporting"),
  short: tx("위기 관리", "Crisis management"),
  subtitle: tx("다 알 때까지 기다리지 않고, 아는 만큼 먼저 알립니다.", "Don't wait until you know everything. Report what you know first."),
  personaName: tx("민석", "Minseok"),
  procedure,
  diagram: {
    nodes: [
      wide(node("assess", "상황 파악", 180, 36, "Size it up")),
      wide(node("report", "첫 보고", 180, 92, "First report")),
      wide(node("lead", "대응 지휘", 180, 148, "Lead the response")),
      wide(node("final", "결과 보고", 180, 204, "Final report")),
    ],
    edges: [edge("assess", "report"), edge("report", "lead"), edge("lead", "final")],
  },
  steps: [
    step(tx("이 레슨의 목적은 운영이 크게 흔들리는 위기에서 매니저가 무엇을 결정하고 누구에게 알리는지 아는 것입니다. 시스템 장애, 문의 급증, 개인정보 사고, 많은 인원의 결근이 모두 위기입니다.", "This lesson is about what a manager decides and whom they tell when operations are badly shaken. A system outage, a surge in contacts, a personal data incident and many people absent at once are all crises."), flow, procedure, null),
    step(tx("화요일 오전, 고객사의 결제 오류로 세 마켓에 문의가 평소의 세 배(예시)로 몰립니다. 대기 시간이 길어지고, 같은 불만이 계속 들어옵니다.", "On Tuesday morning a payment error at the client sends three times the usual contacts (Example) into all three markets. Wait times grow, and the same complaint keeps coming in."), flow, [], null),
    step(tx("첫 단계는 상황 파악입니다. 수진 부매니저와 마켓 팀장들에게서 언제부터, 어느 마켓에, 어떤 문의가, 얼마나 들어오는지를 받습니다. 원인을 다 알 때까지 기다리지 않고, 지금 아는 것과 모르는 것을 나눠 적습니다.", "The first stage is sizing it up. From Sujin and the market TLs he gets since when, which markets, what kind of contact and how many. He doesn't wait to know the full cause, and writes down what is known and what isn't."), flow, ["assess"], null),
    step(tx("둘째 단계는 첫 보고입니다. 정해진 시간 안에(예시: 30분) 고객사 담당자와 회사에 지금 상황, 영향, 하고 있는 조치, 다음 보고 시각을 알립니다. 그 뒤로는 정한 간격으로 계속 알립니다.", "The second stage is the first report. Within a set time (Example: 30 minutes) he tells the client contact and the company the situation, the impact, the action under way and the time of the next report. After that he keeps reporting at the set interval."), flow, ["report"], null),
    step(tx("셋째 단계는 대응 지휘입니다. 인력관리팀과 인원을 다시 배치하고, 교육팀·품질팀과 임시 안내 문구를 정해 모든 마켓에 같은 내용으로 내립니다. 초과 근무처럼 비용이 드는 결정과 고객사와 나눌 결정은 민석이 합니다.", "The third stage is leading the response. He moves people around with WFM, and agrees a temporary script with Training and Quality that goes to every market with the same wording. Decisions that cost money, like overtime, and decisions to share with the client are Minseok's."), flow, ["lead"], null),
    step(tx("넷째 단계는 결과 보고입니다. 상황이 끝나면 원인, 대응 과정, 결과, 다시 일어나지 않게 할 대책을 보고서로 만들어 고객사와 회사에 냅니다. 이 기간의 SLA는 계약의 예외 조건에 해당하는지 근거와 함께 협의합니다.", "The fourth stage is the final report. When it is over he writes up the cause, the response, the result and the steps to stop it happening again, and gives it to the client and the company. Whether the SLA for the period falls under a contract exclusion is discussed with evidence."), flow, ["final"], null),
    step(tx("마지막으로 모든 팀이 모여 잘된 것과 고칠 것을 돌아보고 SOP에 반영합니다. 누구 잘못인지 찾는 자리가 아니라 다음에 더 빨리 움직이려는 자리입니다.", "Last, every team meets to look back at what went well and what to fix, and the SOP is updated. It is not a meeting to find who was at fault, but one to move faster next time."), flow, ["final"], null),
    step(tx("미소의 한마디: 원인을 다 파악하고 보고하려다 두 시간이 지났어요. 고객사는 다른 곳에서 먼저 소식을 들었고요. 아는 만큼 먼저, 다음 보고 시각과 함께 알리세요.", "A word from Miso: I waited to understand the whole cause before reporting, and two hours went by. The client heard the news elsewhere first. Report what you know first, with the time of your next report."), flow, ["final"], null),
  ],
  checkpoint: [
    {
      id: "crisis-q1",
      prompt: tx("문의가 갑자기 세 배(예시)로 늘었는데 원인은 아직 확인 중입니다. 고객사에는 언제 알릴까요?", "Contacts have suddenly tripled (Example) and the cause is still being checked. When does he tell the client?"),
      options: [
        option("a", tx("원인과 해결 시각이 확인되면 한 번에 정리해 알린다.", "Once the cause and the fix time are confirmed, in one tidy report."), tx("다 알 때까지 기다리면 고객사가 대비할 시간을 잃고, 다른 길로 먼저 듣게 됩니다.", "Waiting until everything is known costs the client time to prepare, and they hear it elsewhere first.")),
        option("b", tx("SLA에 영향이 있는지 월말에 확인한 뒤 알린다.", "After checking at month end whether the SLA was affected."), tx("위기는 그 자리에서 알려야 합니다. 월말에 알리면 예외 협의의 근거도 약해집니다.", "A crisis is reported as it happens. Reporting at month end also weakens the case for an exclusion.")),
        option("c", tx("지금 아는 것과 조치, 다음 보고 시각을 바로 알린다.", "Right away, with what is known, the action and the next report time.")),
      ],
      answer: "c",
      explanation: tx("아는 만큼 먼저 알리고, 다음 보고 시각을 약속해 정한 간격으로 계속 알립니다.", "Report what you know first, promise the time of the next report, and keep reporting at the set interval."),
    },
    {
      id: "crisis-q2",
      prompt: tx("위기 대응 중 마켓마다 상담사 안내가 서로 다르게 나가고 있습니다. 민석은 어떻게 할까요?", "During the response, agents in each market are telling customers different things. What does Minseok do?"),
      options: [
        option("a", tx("마켓 사정에 맞게 팀장마다 알아서 안내하게 둔다.", "Leave each TL to handle the wording to suit their market."), tx("안내가 다르면 고객마다 다른 답을 받아 불만과 재문의가 늘어납니다.", "Different wording means customers get different answers, and complaints and repeat contacts rise.")),
        option("b", tx("임시 안내를 하나로 정해 모든 마켓에 내린다.", "Agree one temporary script and send it to every market.")),
        option("c", tx("안내가 정해질 때까지 해당 문의의 응대를 멈춘다.", "Stop handling those contacts until the wording is settled."), tx("응대를 멈추면 대기가 더 길어집니다. 임시 안내를 빨리 정해 응대를 이어 갑니다.", "Stopping makes the wait longer. Agree a temporary script quickly and keep handling contacts.")),
      ],
      answer: "b",
      explanation: tx("교육팀·품질팀과 임시 안내를 하나로 정하고, 모든 마켓에 같은 내용으로 내립니다.", "Agree one temporary script with Training and Quality, and send the same wording to every market."),
    },
  ],
  connection: { to: "departments", text: tx("위기에서 여러 팀이 함께 움직였습니다. 평소에 이 팀들과 어떻게 일하는지 봅니다.", "Several teams moved together in the crisis. Next, how to work with those teams day to day.") },
};
