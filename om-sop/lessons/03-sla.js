import { tx, node, edge, step, option } from '../../agent-lifecycle/js/lessons/build.js';

// 매니저 SOP 라이브러리, lesson 3. Copy: docs/superpowers/specs/2026-12-01-om-sop-copy-ko.md.
// Four stages run down one column, like the SME courses.
const wide = (n) => ({ ...n, hw: 76 });

const procedure = ["projection", "flag", "tell", "record"];
const flow = ["projection", "flag", "tell", "record", "projection-flag", "flag-tell", "tell-record"];

export default {
  id: "sla",
  order: 3,
  title: tx("SLA 주간 점검과 위험 보고", "Weekly SLA Check and Risk Report"),
  short: tx("SLA 점검", "SLA check"),
  subtitle: tx("주마다 월말 예상을 보고, 위험은 고객사에 먼저 알립니다.", "Look at the month-end projection every week, and tell the client about risks first."),
  roles: tx("부매니저 → 매니저 → 고객사", "AM → Manager → Client"),
  personaName: tx("민석", "Minseok"),
  procedure,
  diagram: {
    nodes: [
      wide(node("projection", "예상치 받기", 180, 36, "Get projections")),
      wide(node("flag", "위험 가리기", 180, 92, "Flag the risks")),
      wide(node("tell", "고객사 알리기", 180, 148, "Tell the client")),
      wide(node("record", "기록 남기기", 180, 204, "Keep the record")),
    ],
    edges: [edge("projection", "flag"), edge("flag", "tell"), edge("tell", "record")],
  },
  steps: [
    step(tx("이 절차의 목적은 계약에 적힌 SLA 지표를 주마다 점검해, 놓칠 위험을 일찍 찾고 고객사에 먼저 알리는 것입니다.", "This procedure exists to check the SLA metrics in the contract every week, find the risk of a miss early and tell the client first."), flow, procedure, null),
    step(tx("첫 단계는 예상치 받기입니다. 민석은 매주 월요일(예시) 수진 부매니저에게서 지표마다 이번 달 누적과 월말 예상치를 받습니다. 계약에 적힌 재는 방법과 같은 방법으로 낸 숫자여야 합니다.", "The first stage is getting projections. Every Monday (Example) Minseok gets from Sujin each metric's month-to-date figure and month-end projection. The numbers must be worked out the same way the contract measures them."), flow, ["projection"], null),
    step(tx("둘째 단계는 위험 가리기입니다. 월말 예상이 목표에 못 미치거나 여유가 정한 기준(예시: 2%p)보다 작은 지표를 위험으로 표시합니다. 위험마다 원인과 지금 하는 조치를 마켓 팀장에게서 받습니다.", "The second stage is flagging the risks. A metric is flagged when its month-end projection is below target or the margin is under a set threshold (Example: 2 points). For each risk he gets the cause and the current action from the market TL."), flow, ["flag"], null),
    step(tx("셋째 단계는 고객사 알리기입니다. 위험으로 표시된 지표는 그 주 안에 고객사 담당자에게 원인, 조치, 월말 예상을 알립니다. 주간 리뷰가 있으면 그 자리에서, 없으면 이메일로 보냅니다.", "The third stage is telling the client. A flagged metric is reported to the client contact within the week, with the cause, the action and the month-end projection. It goes in the weekly review if there is one, and by email if not."), flow, ["tell"], null),
    step(tx("유키 팀장이 \"다음 주면 회복됩니다\"라고 하면, 민석은 무엇이 달라져서 회복되는지와 회복되지 않을 때의 계획을 묻습니다. 고객사에는 회복 예상과 함께 그 조건을 적어 보냅니다.", "If Yuki says, \"It'll recover next week,\" Minseok asks what will change to make it recover, and what the plan is if it doesn't. He sends the client the expected recovery together with that condition."), flow, ["tell"], null),
    step(tx("넷째 단계는 기록 남기기입니다. 알린 날짜, 내용, 고객사의 답을 SLA 기록에 적습니다. 고객사 시스템 장애나 예측을 넘은 문의량처럼 예외 조건에 해당하는 일은 날짜와 숫자를 그날 남깁니다.", "The fourth stage is keeping the record. He writes the date, what was reported and the client's reply in the SLA log. For anything under an exclusion, such as a client system outage or volume above forecast, the date and numbers are recorded that day."), flow, ["record"], null),
    step(tx("월말에는 결과를 계약대로 계산해 고객사와 맞춥니다. 놓친 지표는 원인과 다시 지킬 계획을 붙이고, 페널티와 예외 협의는 이 기록을 근거로 합니다.", "At month end the result is calculated as the contract says and matched with the client. A missed metric has its cause and recovery plan attached, and penalty and exclusion talks rest on this log."), flow, ["record"], null),
    step(tx("미소의 한마디: 예외 조건에 해당하는 장애였는데, 그날 숫자를 남기지 않아 월말에 증명하지 못했어요. 기록은 일이 생긴 날 남기세요.", "A word from Miso: An outage fell under an exclusion, but I hadn't recorded the numbers that day and couldn't prove it at month end. Record it the day it happens."), flow, ["record"], null),
  ],
  checkpoint: [
    {
      id: "sla-q1",
      prompt: tx("유키 팀장이 서비스 레벨 위험에 대해 \"다음 주면 회복됩니다\"라고 보고합니다. 민석은 어떻게 할까요?", "About a service level risk, Yuki reports, \"It'll recover next week.\" What does Minseok do?"),
      options: [
        option("a", tx("연차가 쌓인 팀장의 판단을 믿고 고객사에는 알리지 않는다.", "Trust an experienced TL's call and don't tell the client."), tx("회복되지 않으면 고객사는 월말에 처음 듣게 됩니다. 위험은 그 주 안에 알립니다.", "If it doesn't recover, the client hears it first at month end. A risk is reported within the week.")),
        option("b", tx("회복되는 조건을 묻고, 그 조건과 함께 고객사에 알린다.", "Ask what makes it recover, and tell the client with that condition.")),
        option("c", tx("회복을 확실히 하려고 일본 마켓 운영을 민석이 직접 맡는다.", "Run the Japanese market himself to make sure it recovers."), tx("매니저가 마켓 운영을 대신하면 다른 결정이 멈춥니다. 조건과 계획을 묻고 팀장이 하게 합니다.", "If the manager runs a market, other decisions stop. Ask for the condition and the plan, and let the TL do it.")),
      ],
      answer: "b",
      explanation: tx("무엇이 달라져 회복되는지 확인하고, 회복 예상과 그 조건을 고객사에 함께 알립니다.", "Check what will change to bring recovery, and tell the client the expected recovery with its condition."),
    },
    {
      id: "sla-q2",
      prompt: tx("고객사 시스템 장애로 두 시간(예시) 동안 응대를 못 했습니다. 이 일은 언제 기록할까요?", "A client system outage stopped contact handling for two hours (Example). When is it recorded?"),
      options: [
        option("a", tx("월말 결과를 계산할 때 한꺼번에 정리한다.", "All together when the month-end result is calculated."), tx("월말에는 정확한 시각과 숫자를 되찾기 어려워 예외를 증명하지 못할 수 있습니다.", "At month end exact times and numbers are hard to recover, and the exclusion may not be provable.")),
        option("b", tx("고객사가 먼저 물어 오면 그때 찾아서 낸다.", "When the client asks about it, by looking it up then."), tx("요청을 기다리면 근거가 흩어집니다. 예외는 우리가 먼저 근거를 남겨야 합니다.", "Waiting to be asked scatters the evidence. For an exclusion, we record the evidence first.")),
        option("c", tx("장애가 난 그날 날짜와 숫자를 적어 둔다.", "The day of the outage, with the date and numbers.")),
      ],
      answer: "c",
      explanation: tx("예외 조건에 해당하는 일은 생긴 날 날짜와 숫자를 SLA 기록에 남깁니다.", "Anything under an exclusion is recorded in the SLA log with date and numbers the day it happens."),
    },
  ],
  connection: { to: "review", text: tx("이 숫자들을 고객사와 정기적으로 함께 보는 자리가 있습니다. 다음은 비즈니스 리뷰 운영 절차입니다.", "There is a regular meeting where these numbers are looked at with the client. Next is running the business review.") },
};
