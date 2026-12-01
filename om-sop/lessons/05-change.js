import { tx, node, edge, step, option } from '../../agent-lifecycle/js/lessons/build.js';

// 매니저 SOP 라이브러리, lesson 5. Copy: docs/superpowers/specs/2026-12-01-om-sop-copy-ko.md.
// Four stages run down one column, like the SME courses.
const wide = (n) => ({ ...n, hw: 76 });

const procedure = ["write", "impact", "internal", "agree"];
const flow = ["write", "impact", "internal", "agree", "write-impact", "impact-internal", "internal-agree"];

export default {
  id: "change",
  order: 5,
  title: tx("계약 변경 요청", "Contract Change Request"),
  short: tx("변경 요청", "Change request"),
  subtitle: tx("범위, 시간, 인원이 달라지면 문서로 합의한 뒤 시작합니다.", "When scope, hours or headcount change, agree in writing and then start."),
  roles: tx("고객사 → 매니저 → 영업·법무 담당", "Client → Manager → Sales and legal"),
  personaName: tx("민석", "Minseok"),
  procedure,
  diagram: {
    nodes: [
      wide(node("write", "요청 적기", 180, 36, "Write it down")),
      wide(node("impact", "영향 계산", 180, 92, "Work out impact")),
      wide(node("internal", "내부 검토", 180, 148, "Internal review")),
      wide(node("agree", "합의와 시행", 180, 204, "Agree and start")),
    ],
    edges: [edge("write", "impact"), edge("impact", "internal"), edge("internal", "agree")],
  },
  steps: [
    step(tx("이 절차의 목적은 서비스 범위, 운영 시간, 인원, 지표 목표가 달라질 때 문서로 합의하고 나서 시작하는 것입니다.", "This procedure exists to agree in writing, before starting, whenever the scope of service, operating hours, headcount or metric targets change."), flow, procedure, null),
    step(tx("첫 단계는 요청 적기입니다. 고객사 담당자가 말이나 채팅으로 요청하면, 민석은 무엇을, 언제부터, 얼마 동안 바꾸려는지 적어 고객사에 확인받습니다. 우리 쪽에서 필요한 변경도 같은 양식으로 씁니다.", "The first stage is writing it down. When the client contact asks by voice or chat, Minseok writes what is to change, from when and for how long, and has the client confirm it. Changes we need ourselves use the same form."), flow, ["write"], null),
    step(tx("둘째 단계는 영향 계산입니다. 인력관리팀과 필요한 인원과 준비 기간을, 재무 담당과 비용과 청구 금액을 계산합니다. SLA 지표와 목표가 달라지는지도 함께 봅니다.", "The second stage is working out the impact. With WFM he works out the people and lead time needed, and with Finance the cost and the billing amount. He also checks whether SLA metrics and targets change."), flow, ["impact"], null),
    step(tx("셋째 단계는 내부 검토입니다. 금액과 계약 문구가 걸리면 회사의 영업·법무 담당에게 넘겨 검토받습니다. 민석은 운영에서 가능한 시작일과 조건을 분명히 적어 줍니다.", "The third stage is internal review. When money and contract wording are involved, he passes it to the company's sales and legal contacts for review. Minseok states clearly the start date and conditions operations can meet."), flow, ["internal"], null),
    step(tx("고객사가 \"급하니 먼저 시작하고 문서는 나중에 하자\"고 하면, 민석은 시작일을 맞추기 위해 지금 할 수 있는 준비를 말하고 합의 문서의 기한을 정합니다. 문서 없이 인원을 움직이지는 않습니다.", "If the client says, \"It's urgent, so let's start first and do the paperwork later,\" Minseok says what can be prepared now to meet the start date and sets a deadline for the written agreement. He doesn't move people without a document."), flow, ["internal"], null),
    step(tx("넷째 단계는 합의와 시행입니다. 양쪽이 서명하거나 이메일로 확인한 변경 요청서를 남기고 시행합니다. 바뀐 내용은 수진 부매니저를 거쳐 모든 마켓에 지침으로 내립니다.", "The fourth stage is agreeing and starting. A change request signed by both sides, or confirmed by email, goes on record and then takes effect. The change goes out to every market as an instruction through Sujin."), flow, ["agree"], null),
    step(tx("시행 뒤 첫 달은 바뀐 범위의 지표와 비용을 따로 봅니다. 계산과 다르면 다음 리뷰에서 고객사와 다시 맞춥니다.", "For the first month afterwards, the metrics and cost of the changed scope are watched separately. If they differ from the estimate, he matches them again with the client at the next review."), flow, ["agree"], null),
    step(tx("미소의 한마디: 좋은 뜻으로 문서 없이 운영 시간을 늘려 줬다가, 석 달 치 인건비를 청구하지 못했어요. 급할수록 한 장짜리 합의부터 받으세요.", "A word from Miso: With good intentions I once extended operating hours without a document, and couldn't bill three months of people cost. The more urgent it is, the more you need a one-page agreement first."), flow, ["agree"], null),
  ],
  checkpoint: [
    {
      id: "change-q1",
      prompt: tx("고객사 담당자가 \"급하니 다음 주부터 먼저 시작하고 문서는 나중에 하자\"고 합니다. 어떻게 할까요?", "The client contact says, \"It's urgent, so let's start next week and do the paperwork later.\" What does he do?"),
      options: [
        option("a", tx("준비는 시작하고, 합의 문서를 받을 기한을 정한다.", "Start preparing, and set a deadline for the written agreement.")),
        option("b", tx("관계를 생각해 먼저 시작하고 문서를 기다린다.", "Start first for the relationship and wait for the document."), tx("문서 없이 시작하면 늘어난 인원과 시간을 청구할 근거가 없습니다.", "Starting without a document leaves no basis to bill the added people and hours.")),
        option("c", tx("문서가 끝날 때까지 준비도 하지 않고 기다린다.", "Wait without preparing until the document is finished."), tx("준비까지 멈추면 합의가 되어도 시작일을 맞출 수 없습니다. 준비와 문서를 함께 진행합니다.", "If preparation stops too, the start date can't be met even once it is agreed. Run both together.")),
      ],
      answer: "a",
      explanation: tx("시작일에 맞춰 준비는 하되, 인원을 움직이기 전에 합의 문서를 받습니다.", "Prepare for the start date, but get the written agreement before moving people."),
    },
    {
      id: "change-q2",
      prompt: tx("변경 요청에 금액과 계약 문구가 걸려 있습니다. 민석의 몫은 무엇일까요?", "A change request involves money and contract wording. What is Minseok's part?"),
      options: [
        option("a", tx("금액과 문구를 직접 정해 고객사에 답한다.", "Set the amount and wording himself and answer the client."), tx("금액과 계약 문구는 영업·법무 담당이 검토합니다. 매니저 혼자 정하지 않습니다.", "Money and contract wording are reviewed by sales and legal. The manager doesn't set them alone.")),
        option("b", tx("가능한 시작일과 조건을 영업·법무에 넘긴다.", "Pass sales and legal the start date and conditions he can meet.")),
        option("c", tx("영업·법무에 모두 맡기고 결과만 기다린다.", "Leave it all to sales and legal and wait for the result."), tx("운영에서 가능한 날짜와 조건은 매니저만 압니다. 그 정보 없이는 검토할 수 없습니다.", "Only the manager knows the dates and conditions operations can meet. Without them there is nothing to review.")),
      ],
      answer: "b",
      explanation: tx("매니저는 운영에서 가능한 시작일과 조건을 내고, 금액과 문구는 영업·법무 담당과 함께 정합니다.", "The manager gives the start date and conditions operations can meet, and settles money and wording with sales and legal."),
    },
  ],
  connection: { to: "crisis", text: tx("계획대로 되지 않는 날도 있습니다. 다음은 위기 대응 지휘와 고객사 보고 절차입니다.", "Some days don't go to plan. Next is leading a crisis response and reporting to the client.") },
};
