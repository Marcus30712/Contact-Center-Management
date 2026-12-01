import { tx, node, edge, step, option } from '../../agent-lifecycle/js/lessons/build.js';

// 매니저 SOP 라이브러리, lesson 1. Copy: docs/superpowers/specs/2026-12-01-om-sop-copy-ko.md.
// Four stages run down one column, like the SME courses.
const wide = (n) => ({ ...n, hw: 76 });

const procedure = ["get", "gaps", "actions", "report"];
const flow = ["get", "gaps", "actions", "report", "get-gaps", "gaps-actions", "actions-report"];

export default {
  id: "pnl",
  order: 1,
  title: tx("월간 손익 점검", "Monthly P&L Check"),
  short: tx("손익 점검", "P&L check"),
  subtitle: tx("매달 같은 순서로 계획과 실제를 맞추고, 손볼 곳과 담당을 남깁니다.", "Match plan and actual in the same order every month, and leave fixes with owners."),
  roles: tx("재무 담당 → 매니저 → 회사", "Finance → Manager → Company"),
  personaName: tx("민석", "Minseok"),
  procedure,
  diagram: {
    nodes: [
      wide(node("get", "보고 받기", 180, 36, "Get the report")),
      wide(node("gaps", "차이 보기", 180, 92, "Read the gaps")),
      wide(node("actions", "조치 정하기", 180, 148, "Set actions")),
      wide(node("report", "회사 보고", 180, 204, "Report upward")),
    ],
    edges: [edge("get", "gaps"), edge("gaps", "actions"), edge("actions", "report")],
  },
  steps: [
    step(tx("이 절차의 목적은 매달 프로젝트의 손익을 계획과 맞춰 보고, 달라진 곳의 원인과 조치를 회사에 보고하는 것입니다.", "This procedure exists to compare the project's P&L with the plan every month, and report the cause of each gap and the action to the company."), flow, procedure, null),
    step(tx("첫 단계는 보고 받기입니다. 민석은 매달 정한 날(예시: 5영업일)까지 재무 담당에게서 지난달 손익 보고를 받습니다. 매출, 인건비, 초과 근무, 채용·교육 비용, 페널티가 계획과 나란히 들어갑니다.", "The first stage is getting the report. By a set day each month (Example: business day 5), Minseok gets last month's P&L report from Finance. Revenue, people cost, overtime, hiring and training cost and penalties sit next to the plan."), flow, ["get"], null),
    step(tx("둘째 단계는 차이 보기입니다. 계획과 실제의 차이가 정한 기준(예시: 5%)을 넘는 줄을 표시합니다. 그 줄마다 퇴사율, 초과 근무 시간, 청구에서 빠진 시간 같은 운영 숫자를 옆에 놓고 원인을 적습니다.", "The second stage is reading the gaps. He marks every line where plan and actual differ by more than a set threshold (Example: 5%). Next to each he puts operating numbers such as attrition, overtime hours and unbilled hours, and writes the cause."), flow, ["gaps"], null),
    step(tx("셋째 단계는 조치 정하기입니다. 원인마다 할 일, 담당, 기한을 정합니다. 운영에서 나온 원인은 수진 부매니저와, 채용이나 교육에서 나온 원인은 그 부서장과 정합니다.", "The third stage is setting actions. Each cause gets a task, an owner and a date. Causes from operations are settled with Sujin, and causes from hiring or training with that department head."), flow, ["actions"], null),
    step(tx("지난달 초과 근무 비용이 계획을 넘었다면, \"초과 근무를 줄인다\"가 아니라 어느 마켓의 어느 시간대인지부터 봅니다. 민석은 일본 마켓의 저녁 시간대 인원을 다음 달 스케줄에서 고치기로 인력관리팀과 정합니다.", "If overtime cost ran over plan last month, he doesn't write \"reduce overtime\" but first finds which market and which hours. Minseok agrees with WFM to fix the Japanese market's evening staffing in next month's schedule."), flow, ["actions"], null),
    step(tx("넷째 단계는 회사 보고입니다. 차이, 원인, 조치, 다음 달 예상을 한 장으로 정리해 회사의 상사에게 보고합니다. 고객사 청구와 관련된 것은 근거 자료를 함께 붙입니다.", "The fourth stage is reporting upward. He puts the gaps, causes, actions and next month's projection on one page for his boss at the company. Anything tied to client billing has the evidence attached."), flow, ["report"], null),
    step(tx("다음 달 점검은 지난달 조치의 결과를 확인하는 것으로 시작합니다. 석 달 이상 이어지는 차이는 계획이 틀린 것일 수 있으므로 계획을 고쳐 달라고 요청합니다.", "Next month's check starts with the results of last month's actions. A gap that lasts three months or more may mean the plan is wrong, so he asks for the plan to be revised."), flow, ["report"], null),
    step(tx("미소의 한마디: 손익 보고를 받기만 하고 넘긴 달이 있었어요. 분기 말에 그 차이가 세 배가 되어 돌아왔죠. 작은 차이일 때 원인을 적어 두세요.", "A word from Miso: One month I took the P&L report and just passed it on. By quarter end the gap had tripled. Write down the cause while the gap is small."), flow, ["report"], null),
  ],
  checkpoint: [
    {
      id: "pnl-q1",
      prompt: tx("지난달 초과 근무 비용이 계획보다 크게 나왔습니다. 민석은 어떻게 할까요?", "Last month's overtime cost came in well over plan. What does Minseok do?"),
      options: [
        option("a", tx("모든 마켓에 다음 달 초과 근무 금지를 알린다.", "Tell every market that overtime is banned next month."), tx("원인이 있는 곳을 모르고 모두 막으면 필요한 시간대의 응대까지 무너집니다.", "Blocking all of it without knowing where the cause sits breaks coverage in the hours that need it.")),
        option("b", tx("마켓과 시간대를 나눠 보고, 담당과 기한을 정한다.", "Break it down by market and hours, then set owner and date.")),
        option("c", tx("한 달 더 지켜보고 같은 결과면 그때 원인을 찾는다.", "Watch one more month and look for the cause if it repeats."), tx("한 달을 미루면 같은 비용이 한 번 더 나갑니다. 작은 차이일 때 원인을 찾습니다.", "Waiting a month pays the same cost again. Find the cause while the gap is small.")),
      ],
      answer: "b",
      explanation: tx("차이가 난 줄을 운영 숫자와 나란히 놓고, 조치마다 담당과 기한을 정합니다.", "Put the line with the gap next to the operating numbers, and give each action an owner and a date."),
    },
    {
      id: "pnl-q2",
      prompt: tx("월간 손익 점검은 무엇으로 시작하는 것이 좋을까요?", "What should the monthly P&L check start with?"),
      options: [
        option("a", tx("지난달에 정한 조치의 결과를 먼저 확인한다.", "Check the results of the actions set last month.")),
        option("b", tx("이번 달 이익 금액부터 회사에 알린다.", "Tell the company this month's profit figure first."), tx("금액만 알리면 왜 달라졌는지, 지난 조치가 통했는지 알 수 없습니다.", "A figure alone doesn't say why it moved or whether last month's action worked.")),
        option("c", tx("가장 큰 비용 항목부터 줄일 방법을 찾는다.", "Look for ways to cut the biggest cost line first."), tx("큰 항목이 곧 달라진 항목은 아닙니다. 계획과의 차이와 지난 조치부터 봅니다.", "The biggest line isn't always the one that moved. Start with the gap to plan and last month's actions.")),
      ],
      answer: "a",
      explanation: tx("지난달 조치가 통했는지부터 확인해야 조치가 끝까지 이어집니다.", "Checking first whether last month's actions worked keeps actions going to the end."),
    },
  ],
  connection: { to: "staffing", text: tx("손익에서 가장 큰 줄은 사람입니다. 다음은 분기마다 하는 인력·예산 계획 절차입니다.", "The biggest line in the P&L is people. Next is the quarterly staffing and budget plan.") },
};
