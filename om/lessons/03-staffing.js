import { tx, node, edge, step, option } from '../../agent-lifecycle/js/lessons/build.js';

// 매니저 첫걸음, lesson 3. Copy: docs/superpowers/specs/2026-12-01-om-course-copy-ko.md.
// Four stages run down one column, like the SME courses.
const wide = (n) => ({ ...n, hw: 76 });

const procedure = ["forecast", "size", "hiring", "budget"];
const flow = ["forecast", "size", "hiring", "budget", "forecast-size", "size-hiring", "hiring-budget"];

export default {
  id: "staffing",
  order: 3,
  title: tx("인력 계획과 예산", "Staffing Plan and Budget"),
  short: tx("인력 계획", "Staffing plan"),
  subtitle: tx("다음 분기의 문의량에서 필요한 인원과 예산을 거꾸로 셉니다.", "Count back from next quarter's volume to the people and budget you need."),
  personaName: tx("민석", "Minseok"),
  procedure,
  diagram: {
    nodes: [
      wide(node("forecast", "문의량 예측", 180, 36, "Forecast volume")),
      wide(node("size", "필요 인원 산정", 180, 92, "Size the team")),
      wide(node("hiring", "채용·교육 일정", 180, 148, "Hiring and training")),
      wide(node("budget", "예산 확정", 180, 204, "Confirm budget")),
    ],
    edges: [edge("forecast", "size"), edge("size", "hiring"), edge("hiring", "budget")],
  },
  steps: [
    step(tx("이 레슨의 목적은 다음 분기에 필요한 인원을 정하고, 채용과 교육 일정, 예산으로 잇는 것입니다. 민석은 인력관리팀(WFM)과 함께 다음 분기 계획을 봅니다.", "This lesson is about deciding how many people you need next quarter and turning that into a hiring and training schedule and a budget. Minseok goes through next quarter's plan with Workforce Management (WFM)."), flow, procedure, null),
    step(tx("고객사가 다음 분기에 새 제품을 낸다고 알려 왔습니다. 문의가 늘 것은 분명한데, 얼마나 늘지는 아무도 정확히 모릅니다.", "The client says it is releasing a new product next quarter. Contacts will clearly rise, but nobody knows exactly by how much."), flow, [], null),
    step(tx("첫 단계는 문의량 예측입니다. 인력관리팀이 지난 문의량과 고객사의 판매 예상으로 예측을 만듭니다. 민석은 고객사에 예측의 바탕이 되는 숫자를 문서로 받아 두고, 낮은 경우와 높은 경우를 함께 봅니다.", "The first stage is forecasting volume. WFM builds a forecast from past volume and the client's sales outlook. Minseok gets the numbers behind the forecast from the client in writing, and looks at a low case and a high case together."), flow, ["forecast"], null),
    step(tx("둘째 단계는 필요 인원 산정입니다. 문의량, 평균 처리 시간, 목표 서비스 레벨에서 필요한 인원이 나오고, 여기에 Shrinkage와 퇴사 예상을 더합니다. 숫자가 움직이는 모습은 인력 산정 실험실에서 직접 볼 수 있습니다.", "The second stage is sizing the team. Volume, average handle time and the service level target give the people needed, and Shrinkage and expected attrition are added on top. You can watch these numbers move in the Staffing Lab."), flow, ["size"], null),
    step(tx("셋째 단계는 채용·교육 일정입니다. 뽑고 가르쳐 실전 배치까지 6~8주(예시)가 걸리므로, 필요한 날에서 거꾸로 세어 채용을 시작할 날을 정합니다. 수진 부매니저는 마켓마다 교육을 받을 수 있는 인원과 버디를 확인합니다.", "The third stage is hiring and training. Hiring, training and Go Live take 6 to 8 weeks (Example), so he counts back from the day people are needed to the day hiring must start. Sujin checks how many trainees and buddies each market can take."), flow, ["hiring"], null),
    step(tx("넷째 단계는 예산 확정입니다. 인원 계획을 인건비, 채용·교육 비용, 자리와 장비로 바꿔 회사의 승인을 받습니다. 계약보다 인원이 늘어야 하면 고객사와 먼저 협의합니다.", "The fourth stage is confirming the budget. He turns the staffing plan into people cost, hiring and training cost, seats and equipment, and gets the company's approval. If headcount has to go above the contract, he agrees it with the client first."), flow, ["budget"], null),
    step(tx("예측은 틀립니다. 그래서 매달 실제 문의량과 견주어 계획을 고치고, 달라진 것은 고객사와 회사에 바로 알립니다.", "Forecasts are wrong. So every month he compares the plan with actual volume, adjusts it, and tells the client and the company right away what has changed."), flow, ["budget"], null),
    step(tx("미소의 한마디: 문의가 늘고 나서 채용을 시작했더니, 신입이 자리에 앉을 때쯤엔 성수기가 끝나 있었어요. 인력 계획은 필요한 날에서 거꾸로 세는 일이에요.", "A word from Miso: I once started hiring after contacts had already risen, and by the time the new hires were at their desks the peak was over. Staffing is counted back from the day you need people."), flow, ["budget"], null),
  ],
  checkpoint: [
    {
      id: "staffing-q1",
      prompt: tx("고객사가 두 달 뒤(예시) 새 제품 출시로 문의가 늘 것이라고 말로만 알려 왔습니다. 어떻게 할까요?", "The client has only said out loud that contacts will rise with a product release in two months (Example). What does he do?"),
      options: [
        option("a", tx("출시 뒤 실제 문의량을 지켜본 다음에 채용을 시작한다.", "Watch actual volume after the release, then start hiring."), tx("채용과 교육에 여러 주가 걸려, 문의가 늘어난 뒤에 시작하면 늦습니다.", "Hiring and training take weeks, so starting after volume has risen is too late.")),
        option("b", tx("예상 숫자를 문서로 받아 필요한 인원을 다시 세어 본다.", "Get the expected numbers in writing and size the team again.")),
        option("c", tx("넉넉하게 대비하려고 지금 인원의 절반을 바로 더 뽑는다.", "Hire half again as many people now to be on the safe side."), tx("근거 없이 뽑으면 비용이 계획을 넘고, 고객사와 협의하지 않은 인원은 청구하지 못할 수 있습니다.", "Hiring without grounds takes cost over plan, and people not agreed with the client may not be billable.")),
      ],
      answer: "b",
      explanation: tx("예측의 바탕을 문서로 받고, 필요한 날에서 거꾸로 세어 채용과 교육을 시작합니다.", "Get the basis of the forecast in writing, and count back from the day people are needed to start hiring and training."),
    },
    {
      id: "staffing-q2",
      prompt: tx("필요한 인원을 셀 때 문의량과 평균 처리 시간 말고 꼭 더해야 하는 것은 무엇일까요?", "When sizing the team, what must be added besides volume and average handle time?"),
      options: [
        option("a", tx("Shrinkage와 퇴사 예상.", "Shrinkage and expected attrition.")),
        option("b", tx("지난 분기 마켓별 품질 점수의 추세.", "Last quarter's quality score trend by market."), tx("품질 점수는 인원 수를 정하는 숫자가 아닙니다. 상담할 수 없는 시간과 빠질 인원을 더해야 합니다.", "A quality score doesn't set headcount. You add the time agents can't take contacts and the people who will leave.")),
        option("c", tx("팀장 한 명당 한 달 코칭 횟수.", "Coaching sessions per TL in a month."), tx("코칭 시간은 Shrinkage 안에 계획된 시간으로 이미 들어갑니다.", "Coaching time is already inside Shrinkage as planned time.")),
      ],
      answer: "a",
      explanation: tx("상담할 수 없는 시간(Shrinkage)과 그사이 퇴사할 인원을 더해야 실제로 필요한 인원이 나옵니다.", "Adding the time agents can't take contacts (Shrinkage) and the people who will leave gives the headcount you really need."),
    },
  ],
  connection: { to: "contract", text: tx("인원을 늘리려면 고객사와 협의해야 했습니다. 그 바탕인 계약과 SLA를 봅니다.", "Raising headcount meant agreeing it with the client. Next, what that rests on: the contract and the SLA.") },
};
