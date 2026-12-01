import { tx, node, edge, step, option } from '../../agent-lifecycle/js/lessons/build.js';

// 매니저 첫걸음, lesson 4. Copy: docs/superpowers/specs/2026-12-01-om-course-copy-ko.md.
// Four stages run down one column, like the SME courses.
const wide = (n) => ({ ...n, hw: 76 });

const procedure = ["read", "watch", "warn", "change"];
const flow = ["read", "watch", "warn", "change", "read-watch", "watch-warn", "warn-change"];

export default {
  id: "contract",
  order: 4,
  title: tx("계약·SLA·페널티", "Contract, SLA and Penalties"),
  short: tx("계약과 SLA", "Contract and SLA"),
  subtitle: tx("무엇을 약속했는지 알고, 놓치기 전에 먼저 알립니다.", "Know what was promised, and speak up before you miss it."),
  personaName: tx("민석", "Minseok"),
  procedure,
  diagram: {
    nodes: [
      wide(node("read", "계약 읽기", 180, 36, "Read the contract")),
      wide(node("watch", "지표 지켜보기", 180, 92, "Watch the metrics")),
      wide(node("warn", "미리 알리기", 180, 148, "Warn early")),
      wide(node("change", "변경 협의", 180, 204, "Agree changes")),
    ],
    edges: [edge("read", "watch"), edge("watch", "warn"), edge("warn", "change")],
  },
  steps: [
    step(tx("이 레슨의 목적은 고객사와 무엇을 약속했는지 알고, 약속을 놓칠 것 같을 때 어떻게 움직이는지 아는 것입니다. SLA는 계약에 적힌 서비스 수준 약속입니다.", "This lesson is about knowing what was promised to the client and how to act when a promise is at risk. The SLA is the service level promise written into the contract."), flow, procedure, null),
    step(tx("이번 달 둘째 주, 일본 마켓의 서비스 레벨이 목표 아래로 내려가기 시작했습니다. 이대로면 월말에 SLA를 놓치고 페널티가 생깁니다.", "In the second week of the month, the Japanese market's service level starts to slip below target. At this rate the SLA will be missed at month end and a penalty will apply."), flow, [], null),
    step(tx("첫 단계는 계약 읽기입니다. 서비스 범위, 지표마다의 목표와 재는 방법, 페널티와 보너스 조건, 예외 조건을 직접 읽습니다. 고객사 시스템 장애나 예측을 크게 넘은 문의량은 예외로 적혀 있는 경우가 많습니다.", "The first stage is reading the contract. He reads for himself the scope of service, each metric's target and how it is measured, the penalty and bonus terms, and the exclusions. A client system outage, or volume far above forecast, is often written in as an exclusion."), flow, ["read"], null),
    step(tx("둘째 단계는 지표 지켜보기입니다. SLA는 월말에 한 번 보는 숫자가 아닙니다. 민석은 주마다 월말 예상치를 받아, 놓칠 위험이 있는 지표를 일찍 찾습니다.", "The second stage is watching the metrics. The SLA is not a number you look at once at month end. Every week Minseok gets a month-end projection and spots early any metric at risk."), flow, ["watch"], null),
    step(tx("셋째 단계는 미리 알리기입니다. 놓칠 위험이 보이면 원인과 지금 하는 조치, 월말 예상을 고객사 담당자에게 먼저 알립니다. 예외 조건에 해당하면 날짜와 숫자가 담긴 근거를 그때 함께 남깁니다.", "The third stage is warning early. When a risk shows, he tells the client contact first: the cause, what is being done, and the month-end projection. If an exclusion applies, he records the evidence with dates and numbers at that point."), flow, ["warn"], null),
    step(tx("넷째 단계는 변경 협의입니다. 서비스 범위나 운영 시간, 인원이 달라져야 하면 말로 합의하지 않고 변경 요청을 문서로 주고받습니다. 금액과 계약 문구가 걸리면 회사의 영업·법무 담당과 함께 진행합니다.", "The fourth stage is agreeing changes. If scope, operating hours or headcount must change, he doesn't settle it by word of mouth but exchanges a written change request. When money or contract wording is involved, he works with the company's sales and legal contacts."), flow, ["change"], null),
    step(tx("페널티를 피하려고 숫자를 재는 방법을 임의로 바꾸거나 불리한 숫자를 빼면 신뢰를 잃습니다. 놓친 것은 놓친 대로 보고하고, 원인과 다시 지킬 계획을 함께 냅니다.", "Changing how a number is measured, or leaving out a bad one, to avoid a penalty costs trust. Report a miss as a miss, with the cause and the plan to get back on target."), flow, ["change"], null),
    step(tx("미소의 한마디: 월말에 SLA를 놓쳤다고 처음 말했을 때 고객사가 화낸 건 숫자가 아니라 \"왜 이제 말하느냐\"였어요. 나쁜 소식일수록 먼저, 계획과 함께 가져가세요.", "A word from Miso: The first time I reported a missed SLA at month end, the client was angry not about the number but that they were \"only hearing this now.\" Bring bad news early, with a plan."), flow, ["change"], null),
  ],
  checkpoint: [
    {
      id: "contract-q1",
      prompt: tx("둘째 주에 보니 일본 마켓의 서비스 레벨이 이대로면 월말 SLA를 놓칠 것으로 보입니다. 어떻게 할까요?", "In week two, the Japanese market's service level looks set to miss the month-end SLA at this rate. What does he do?"),
      options: [
        option("a", tx("원인과 조치, 월말 예상을 고객사 담당자에게 먼저 알린다.", "Tell the client contact first: cause, action and projection.")),
        option("b", tx("남은 두 주에 만회하기로 하고 월말 결과가 나온 뒤에 알린다.", "Plan to recover in the two weeks left, and tell them after the month-end result."), tx("월말에 처음 들으면 고객사는 대비할 수 없고, 숫자보다 늦게 알린 것을 문제 삼습니다.", "Hearing it first at month end leaves the client no time to prepare, and they will object to the late notice more than the number.")),
        option("c", tx("서비스 레벨을 재는 시간대를 바꿔 목표를 맞춘다.", "Change the hours the service level is measured over to hit the target."), tx("재는 방법을 임의로 바꾸는 것은 계약 위반이고, 한 번 잃은 신뢰는 되찾기 어렵습니다.", "Changing the measurement on your own breaks the contract, and lost trust is hard to win back.")),
      ],
      answer: "a",
      explanation: tx("위험이 보일 때 원인·조치·예상을 함께 먼저 알립니다.", "When a risk shows, tell the client first, with the cause, the action and the projection."),
    },
    {
      id: "contract-q2",
      prompt: tx("고객사 담당자가 통화에서 \"다음 주부터 운영 시간을 두 시간 늘려 주세요\"라고 요청했습니다. 어떻게 할까요?", "On a call, the client contact asks, \"Please extend operating hours by two hours from next week.\" What does he do?"),
      options: [
        option("a", tx("관계를 생각해 바로 늘리고 비용은 나중에 이야기한다.", "Extend them right away for the relationship and talk about cost later."), tx("문서 없이 범위를 늘리면 늘어난 인원과 시간을 청구할 근거가 없습니다.", "Widening scope without a document leaves no basis to bill the added people and hours.")),
        option("b", tx("계약에 없는 요청이라 받을 수 없다고 답한다.", "Answer that it can't be accepted because it isn't in the contract."), tx("계약은 바꿀 수 있습니다. 필요한 인원과 비용을 내고 변경을 협의하면 됩니다.", "A contract can change. Give the people and cost needed and agree the change.")),
        option("c", tx("인원과 비용을 계산해 변경 요청을 문서로 남긴다.", "Work out people and cost, and put a change request in writing.")),
      ],
      answer: "c",
      explanation: tx("범위·시간·인원이 달라지면 변경 요청을 문서로 남기고 합의한 뒤 시작합니다.", "When scope, hours or headcount change, record a change request in writing and start after it is agreed."),
    },
  ],
  connection: { to: "review", text: tx("이런 숫자와 약속을 고객사와 정기적으로 함께 보는 자리가 비즈니스 리뷰입니다.", "The regular place to look at these numbers and promises with the client is the business review.") },
};
