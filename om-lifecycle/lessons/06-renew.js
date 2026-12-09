import { tx, node, edge, step, option } from '../../agent-lifecycle/js/lessons/build.js';

// 프로젝트 라이프사이클, lesson 6. Copy: docs/superpowers/specs/2026-12-02-om-lifecycle-copy-ko.md.
// Four stages run down one column, like the SME courses.
const wide = (n) => ({ ...n, hw: 76 });

const procedure = ["results", "terms", "talks", "carry"];
const flow = ["results", "terms", "talks", "carry", "results-terms", "terms-talks", "talks-carry"];

export default {
  id: "renew",
  order: 6,
  title: tx("재계약 또는 종료", "Renewal or Close"),
  short: tx("재계약", "Renewal"),
  subtitle: tx("재계약은 마지막 달이 아니라 계약 기간 내내 준비합니다.", "Renewal is prepared all through the contract term, not in its last month."),
  personaName: tx("민석", "Minseok"),
  procedure,
  diagram: {
    nodes: [
      wide(node("results", "성과 정리", 180, 36, "Sum up results")),
      wide(node("terms", "조건 준비", 180, 92, "Prepare terms")),
      wide(node("talks", "협의 지원", 180, 148, "Back the talks")),
      wide(node("carry", "이어 가기 또는 마무리", 180, 204, "Carry on or close")),
    ],
    edges: [edge("results", "terms"), edge("terms", "talks"), edge("talks", "carry")],
  },
  steps: [
    step(tx("이 단계의 목적은 계약이 끝나기 전에 성과를 정리해 재계약을 준비하고, 종료나 이관이 정해지면 사람과 고객을 지키며 마무리하는 것입니다.", "This stage is about summing up results before the contract ends to prepare for renewal, and, if a close or a transfer is decided, finishing while protecting people and customers."), flow, procedure, null),
    step(tx("계약 만료가 여섯 달(예시) 남았습니다. 고객사는 다른 업체의 제안도 받아 보겠다고 합니다.", "The contract expires in six months (example). The client says it will also take proposals from other vendors."), flow, [], null),
    step(tx("첫 단계는 성과 정리입니다. 계약 기간의 지표, 고친 문제, 고객사에 제안해 바꾼 것을 한 장으로 정리합니다. 분기 리뷰마다 남긴 기록이 여기서 쓰입니다.", "The first stage is summing up results. The term's metrics, the problems fixed and the changes proposed to the client and made go on one page. The records kept at each quarterly review are used here."), flow, ["results"], null),
    step(tx("둘째 단계는 조건 준비입니다. 프로젝트의 손익, 다음 기간에 필요한 인원과 비용, 바꾸고 싶은 조건을 회사의 영업·재무 담당에게 냅니다. 지키기 어려웠던 지표와 그 이유도 함께 냅니다.", "The second stage is preparing terms. He gives the company's sales and finance contacts the project's P&L, the people and cost needed for the next term and the terms he wants changed. He also gives the metrics that were hard to meet, and why."), flow, ["terms"], null),
    step(tx("셋째 단계는 협의 지원입니다. 금액과 계약 문구는 영업·법무 담당이 협의하고, 민석은 운영에서 가능한 것과 불가능한 것을 숫자로 받쳐 줍니다. 운영이 지킬 수 없는 조건은 서명 전에 말합니다.", "The third stage is backing the talks. Sales and legal negotiate the money and wording, and Minseok backs them with numbers on what operations can and can't do. Terms operations can't keep are raised before signing."), flow, ["talks"], null),
    step(tx("넷째 단계는 이어 가기 또는 마무리입니다. 재계약이 되면 바뀐 조건으로 작은 킥오프를 다시 합니다. 종료나 이관이 정해지면 마지막 날까지의 지표, 지식과 기록의 인계, 사람의 재배치를 계획으로 만듭니다.", "The fourth stage is carrying on or closing. On renewal, a small kickoff is run again on the changed terms. If a close or a transfer is decided, he plans metrics through the last day, the handover of knowledge and records, and where people go next."), flow, ["carry"], null),
    step(tx("종료가 정해져도 마지막 날까지 고객은 같은 서비스를 받아야 합니다. 팀에는 정해진 것과 각자의 다음 자리를 일찍, 사실대로 알립니다.", "Even after a close is decided, customers must get the same service through the last day. He tells the team early and truthfully what is decided and where each person goes next."), flow, ["carry"], null),
    step(tx("미소의 한마디: 재계약 두 달 전에야 성과 자료를 만들기 시작했어요. 고객사는 이미 마음을 정한 뒤였죠. 재계약은 분기 리뷰 한 번 한 번에 쌓이는 거예요.", "A word from Miso: I started building the results material only two months before renewal. The client had already made up its mind. Renewal is built up one quarterly review at a time."), flow, ["carry"], null),
  ],
  checkpoint: [
    {
      id: "renew-q1",
      prompt: tx("재계약 협의에서 영업 담당이 서비스 레벨 목표를 더 높여 주자고 합니다. 지금 인원으로는 지키기 어렵습니다. 민석은 어떻게 할까요?", "In renewal talks the salesperson suggests raising the service level target. It would be hard to meet with today's headcount. What does Minseok do?"),
      options: [
        option("a", tx("재계약이 먼저이므로 받아들이고 나중에 방법을 찾는다.", "Renewal comes first, so accept and find a way later."), tx("지킬 수 없는 조건에 서명하면 다음 기간 내내 페널티를 내게 됩니다.", "Signing terms that can't be kept means paying penalties all through the next term.")),
        option("b", tx("필요한 인원과 비용을 숫자로 내고 서명 전에 말한다.", "Give the people and cost needed in numbers, before signing.")),
        option("c", tx("협의는 영업의 일이므로 의견을 내지 않는다.", "Give no view, as negotiating is sales' job."), tx("운영에서 가능한지는 매니저만 압니다. 말하지 않으면 영업은 모르고 약속합니다.", "Only the manager knows whether operations can do it. Unsaid, sales promises without knowing.")),
      ],
      answer: "b",
      explanation: tx("금액과 문구는 영업·법무가 협의하지만, 운영이 지킬 수 있는지는 매니저가 숫자로 말합니다.", "Sales and legal negotiate money and wording, but the manager says in numbers whether operations can keep the terms."),
    },
    {
      id: "renew-q2",
      prompt: tx("프로젝트 종료가 정해졌습니다. 팀에는 언제, 어떻게 알릴까요?", "The project's close has been decided. When and how is the team told?"),
      options: [
        option("a", tx("동요를 막기 위해 마지막 달에 알린다.", "In the last month, to keep people from being unsettled."), tx("늦게 알수록 다음 자리를 준비할 시간이 없고, 소문으로 먼저 퍼집니다.", "The later they learn, the less time to prepare for what is next, and rumor gets there first.")),
        option("b", tx("정해지지 않은 재배치 자리까지 약속하며 알린다.", "With promises of new seats that aren't settled yet."), tx("지키지 못할 약속은 더 큰 불신이 됩니다. 정해진 것만 사실대로 말합니다.", "A promise that can't be kept breeds deeper distrust. Say only what is decided, truthfully.")),
        option("c", tx("정해진 것과 다음 자리 계획을 일찍 알린다.", "Early, with what is decided and the plan for next seats.")),
      ],
      answer: "c",
      explanation: tx("정해진 것은 일찍 사실대로 알리고, 재배치는 인사팀과 찾은 자리부터 말합니다.", "Tell people early and truthfully what is decided, and speak of the seats found with HR first."),
    },
  ],
  connection: { to: "home", text: tx("프로젝트 라이프사이클을 마쳤습니다. 재계약은 다음 킥오프로, 종료는 다음 프로젝트의 교훈으로 이어집니다.", "You have finished the Project Lifecycle. A renewal leads to the next kickoff, and a close to lessons for the next project.") },
};
