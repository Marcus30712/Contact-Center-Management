import { tx, node, edge, step, option } from '../../agent-lifecycle/js/lessons/build.js';

// 매니저 SOP 라이브러리, lesson 2. Copy: docs/superpowers/specs/2026-12-01-om-sop-copy-ko.md.
// Four stages run down one column, like the SME courses.
const wide = (n) => ({ ...n, hw: 76 });

const procedure = ["forecast", "size", "approval", "dates"];
const flow = ["forecast", "size", "approval", "dates", "forecast-size", "size-approval", "approval-dates"];

export default {
  id: "staffing",
  order: 2,
  title: tx("분기 인력·예산 계획", "Quarterly Staffing and Budget Plan"),
  short: tx("인력 계획", "Staffing plan"),
  subtitle: tx("분기마다 같은 순서로 필요한 인원을 세고, 승인과 합의를 받습니다.", "Size the team in the same order every quarter, and get approval and agreement."),
  roles: tx("인력관리팀 → 매니저 → 회사·고객사", "WFM → Manager → Company and client"),
  personaName: tx("민석", "Minseok"),
  procedure,
  diagram: {
    nodes: [
      wide(node("forecast", "예측 받기", 180, 36, "Get the forecast")),
      wide(node("size", "인원 산정", 180, 92, "Size the team")),
      wide(node("approval", "승인 받기", 180, 148, "Get approval")),
      wide(node("dates", "일정 확정", 180, 204, "Fix the dates")),
    ],
    edges: [edge("forecast", "size"), edge("size", "approval"), edge("approval", "dates")],
  },
  steps: [
    step(tx("이 절차의 목적은 다음 분기에 필요한 인원과 예산을 정해 회사의 승인과 고객사의 합의를 받고, 채용과 교육 일정으로 잇는 것입니다.", "This procedure exists to set next quarter's headcount and budget, get the company's approval and the client's agreement, and turn them into hiring and training dates."), flow, procedure, null),
    step(tx("첫 단계는 예측 받기입니다. 민석은 분기 시작 여덟 주 전(예시)까지 인력관리팀에게서 다음 분기 문의량 예측을 받습니다. 고객사의 출시와 행사 일정은 민석이 고객사에 문서로 받아 인력관리팀에 넘깁니다.", "The first step is getting the forecast. Eight weeks before the quarter starts (example), Minseok gets next quarter's volume forecast from WFM. He gets the client's release and campaign dates in writing and passes them to WFM."), flow, ["forecast"], null),
    step(tx("둘째 단계는 인원 산정입니다. 예측 문의량, 평균 처리 시간, 목표 서비스 레벨, Shrinkage, 퇴사 예상으로 마켓마다 필요한 인원을 냅니다. 낮은 경우와 높은 경우의 인원도 함께 적습니다.", "The second step is sizing the team. Forecast volume, average handle time, the service level target, Shrinkage and expected attrition give the people each market needs. The low-case and high-case headcounts are written down too."), flow, ["size"], null),
    step(tx("셋째 단계는 승인 받기입니다. 인원 계획을 인건비와 채용·교육 비용으로 바꿔 회사에 승인을 요청합니다. 계약 인원을 넘으면 고객사 담당자에게 근거와 함께 보내 문서로 합의합니다.", "The third step is getting approval. He turns the staffing plan into people cost and hiring and training cost, and asks the company to approve it. If it goes above the contracted headcount, he sends it to the client contact with the basis and agrees it in writing."), flow, ["approval"], null),
    step(tx("회사가 예산을 이유로 인원을 줄이자고 하면, 민석은 줄인 인원으로 예상되는 서비스 레벨과 페널티를 함께 보여 줍니다. 결정은 숫자를 본 뒤에 내리게 합니다.", "If the company wants to cut headcount for budget reasons, Minseok shows the service level and penalty expected with the smaller team. The decision is made after seeing the numbers."), flow, ["approval"], null),
    step(tx("넷째 단계는 일정 확정입니다. 승인된 인원을 인재영입팀과 교육개발팀에 넘겨 채용 시작일, 교육 차수, 실전 배치일을 정합니다. 정한 일정은 수진 부매니저와 마켓 팀장에게 나눕니다.", "The fourth step is fixing the dates. He passes the approved headcount to Talent Acquisition and Training & Development and sets the hiring start, the training intakes and the Go Live date. The dates are shared with Sujin and the market TLs."), flow, ["dates"], null),
    step(tx("분기 중에는 매달 실제 문의량과 인원을 계획과 견줍니다. 정한 기준(예시: 10%) 넘게 벗어나면 계획을 고치고 회사와 고객사에 알립니다.", "During the quarter he compares actual volume and headcount with the plan every month. If they are off by more than a set threshold (example: 10%), he revises the plan and tells the company and the client."), flow, ["dates"], null),
    step(tx("미소의 한마디: 예산 회의에서 인원을 깎이고 나서 그 분기 내내 페널티를 냈어요. 인원 숫자만 들고 가지 말고, 그 인원으로 나올 서비스 레벨을 같이 들고 가세요.", "A word from Miso: I once had headcount cut in a budget meeting and paid penalties all quarter. Don't bring only a headcount number; bring the service level that headcount will produce."), flow, ["dates"], null),
  ],
  checkpoint: [
    {
      id: "staffing-q1",
      prompt: tx("회사가 예산 때문에 다음 분기 인원을 다섯 명(예시) 줄이자고 합니다. 민석은 어떻게 할까요?", "The company wants to cut next quarter's headcount by five (example) for budget reasons. What does Minseok do?"),
      options: [
        option("a", tx("회사의 결정이므로 받아들이고 현장에서 맞춰 본다.", "Accept it as the company's decision and make it work on the floor."), tx("영향을 보여 주지 않으면 회사는 페널티 위험을 모른 채 결정하게 됩니다.", "Unless you show the impact, the company decides without knowing the penalty risk.")),
        option("b", tx("고객사와 약속한 인원이라며 줄일 수 없다고 답한다.", "Answer that it can't be cut because it was promised to the client."), tx("안 된다고만 하면 판단할 근거가 없습니다. 줄였을 때의 숫자를 보여 줘야 합니다.", "A flat no gives nothing to judge by. Show the numbers with the smaller team.")),
        option("c", tx("줄인 인원의 예상 서비스 레벨과 페널티를 보여 준다.", "Show the service level and penalty expected after the cut.")),
      ],
      answer: "c",
      explanation: tx("인원을 줄였을 때의 서비스 레벨과 페널티를 함께 보여 주고, 숫자를 본 뒤 결정하게 합니다.", "Show the service level and penalty with the smaller team, and let the decision follow the numbers."),
    },
    {
      id: "staffing-q2",
      prompt: tx("다음 분기에 필요한 인원이 계약 인원을 넘습니다. 어떻게 할까요?", "The headcount needed next quarter is above the contracted headcount. What does he do?"),
      options: [
        option("a", tx("먼저 뽑아 두고 분기 리뷰에서 고객사에 알린다.", "Hire first and tell the client at the quarterly review."), tx("합의 없이 늘린 인원은 청구하지 못할 수 있습니다. 뽑기 전에 합의합니다.", "People added without agreement may not be billable. Agree before hiring.")),
        option("b", tx("근거와 함께 고객사에 보내 문서로 합의한다.", "Send it to the client with the basis and agree in writing.")),
        option("c", tx("계약 인원에 맞춰 예측을 낮게 고쳐 둔다.", "Lower the forecast to fit the contracted headcount."), tx("예측을 고친다고 문의가 줄지는 않습니다. 필요한 인원을 그대로 보여 주고 협의합니다.", "Changing the forecast doesn't reduce contacts. Show the headcount needed as it is and discuss it.")),
      ],
      answer: "b",
      explanation: tx("계약 인원을 넘는 계획은 근거와 함께 고객사에 보내 문서로 합의한 뒤 진행합니다.", "A plan above the contracted headcount goes to the client with its basis and proceeds after written agreement."),
    },
  ],
  connection: { to: "sla", text: tx("인원이 맞아도 약속한 지표는 주마다 지켜봐야 합니다. 다음은 SLA 주간 점검과 위험 보고 절차입니다.", "Even with the right headcount, the promised metrics need watching every week. Next is the weekly SLA check and risk report.") },
};
