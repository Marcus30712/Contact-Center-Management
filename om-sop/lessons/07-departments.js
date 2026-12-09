import { tx, node, edge, step, option } from '../../agent-lifecycle/js/lessons/build.js';

// 매니저 SOP 라이브러리, lesson 7. Copy: docs/superpowers/specs/2026-12-01-om-sop-copy-ko.md.
// Four stages run down one column, like the SME courses.
const wide = (n) => ({ ...n, hw: 76 });

const procedure = ["agenda", "table", "actions", "follow"];
const flow = ["agenda", "table", "actions", "follow", "agenda-table", "table-actions", "actions-follow"];

export default {
  id: "departments",
  order: 7,
  title: tx("유관부서 정기 미팅", "Regular Department Meeting"),
  short: tx("부서 미팅", "Dept. meeting"),
  subtitle: tx("같은 표를 보고, 과제를 한 시트로 끝까지 따라갑니다.", "Look at one table, and follow the actions on one sheet to the end."),
  roles: tx("매니저 ↔ 인재영입·교육개발·인력관리·인사 부서장", "Manager ↔ Heads of TA, T&D, WFM and HR"),
  personaName: tx("민석", "Minseok"),
  procedure,
  diagram: {
    nodes: [
      wide(node("agenda", "의제 보내기", 180, 36, "Send the agenda")),
      wide(node("table", "같은 표 보기", 180, 92, "Read one table")),
      wide(node("actions", "과제 정하기", 180, 148, "Set actions")),
      wide(node("follow", "과제 따라가기", 180, 204, "Follow actions")),
    ],
    edges: [edge("agenda", "table"), edge("table", "actions"), edge("actions", "follow")],
  },
  steps: [
    step(tx("이 절차의 목적은 인재영입팀, 교육개발팀(교육·품질), 인력관리팀, 인사팀의 부서장과 정기적으로 만나 같은 숫자를 보고 과제를 끝까지 따라가는 것입니다.", "This procedure exists to meet the heads of Talent Acquisition, Training & Development (training and quality), WFM and HR regularly, look at the same numbers and follow actions to the end."), flow, procedure, null),
    step(tx("첫 단계는 의제 보내기입니다. 민석은 미팅 이틀 전(예시)에 의제와 숫자를 보냅니다. 다음 분기 인원 계획, 고객사의 새 요청처럼 다른 부서가 준비해야 하는 일은 알게 된 날 먼저 알립니다.", "The first step is sending the agenda. Two days before the meeting (example), Minseok sends the agenda and the numbers. Anything other departments must prepare for, like next quarter's staffing plan or a new client request, is shared the day he learns of it."), flow, ["agenda"], null),
    step(tx("둘째 단계는 같은 표 보기입니다. 채용 진행, 교육 수료율, 예측 정확도, 품질 추세, 퇴사율을 한 표에 놓고 봅니다. 부서마다 자기 숫자를 설명하고, 서로 물리는 곳을 찾습니다.", "The second step is reading one table. Hiring progress, training pass rates, forecast accuracy, quality trends and attrition are put in one table. Each department explains its numbers, and together they find where they clash."), flow, ["table"], null),
    step(tx("셋째 단계는 과제 정하기입니다. 문제마다 할 일, 담당 부서, 기한을 정해 과제 시트에 적습니다. 두 부서에 걸친 과제는 주 담당을 하나로 정합니다.", "The third step is setting actions. Each problem gets a task, an owning department and a date on the action sheet. An action that spans two departments has one lead owner."), flow, ["actions"], null),
    step(tx("교육 수료율이 떨어졌는데 인재영입팀은 교육 탓, 교육개발팀은 채용 탓을 한다면, 민석은 탈락한 사람들의 채용 평가와 교육 평가를 나란히 놓고 보자고 합니다. 탓이 아니라 숫자에서 시작합니다.", "If training pass rates fall and Talent Acquisition blames Training & Development while Training & Development blames hiring, Minseok suggests putting the hiring scores and training scores of those who failed side by side. He starts from the numbers, not from blame."), flow, ["actions"], null),
    step(tx("넷째 단계는 과제 따라가기입니다. 다음 미팅은 과제 시트의 지난 과제부터 확인합니다. 두 번 넘게 미뤄진 과제는 막힌 이유를 적고, 부서끼리 풀 수 없으면 근거와 함께 회사에 올립니다.", "The fourth step is following actions. The next meeting starts with last time's actions on the sheet. An action put off more than twice has the blocker written down, and if departments can't settle it, it goes to the company with the evidence."), flow, ["follow"], null),
    step(tx("미팅 기록은 그날 참석자 모두에게 보내고, 운영에 영향을 주는 결정은 수진 부매니저와 마켓 팀장에게도 알립니다.", "The meeting notes go to everyone who attended that day, and decisions that affect operations also go to Sujin and the market TLs."), flow, ["follow"], null),
    step(tx("미소의 한마디: 부서장 미팅을 문제가 생길 때만 열었더니 매번 싸우는 자리가 됐어요. 아무 일 없을 때도 같은 표를 같이 보는 게 가장 좋은 협업이었어요.", "A word from Miso: When I held department meetings only when there was a problem, every one became a fight. Looking at the same table together when nothing was wrong turned out to be the best teamwork."), flow, ["follow"], null),
  ],
  checkpoint: [
    {
      id: "departments-q1",
      prompt: tx("교육 수료율이 떨어진 일을 두고 인재영입팀과 교육개발팀이 서로를 탓합니다. 민석은 어떻게 할까요?", "Talent Acquisition and Training & Development blame each other for a drop in training pass rates. What does Minseok do?"),
      options: [
        option("a", tx("수료율은 교육의 지표이므로 교육개발팀에 개선을 요구한다.", "Pass rate is a training metric, so ask Training & Development to improve it."), tx("한쪽 탓으로 정하면 진짜 원인을 놓치고, 다음 협업이 더 어려워집니다.", "Putting it on one side misses the real cause and makes the next joint effort harder.")),
        option("b", tx("두 부서가 따로 원인을 찾아 다음 미팅에 가져오게 한다.", "Have each department find the cause separately and bring it next time."), tx("따로 찾으면 각자에게 유리한 답만 가져옵니다. 같은 자료를 함께 봐야 합니다.", "Working apart, each brings the answer that suits it. They need to look at the same data together.")),
        option("c", tx("탈락한 사람들의 채용 평가와 교육 평가를 나란히 본다.", "Put the failed trainees' hiring and training scores side by side.")),
      ],
      answer: "c",
      explanation: tx("탓이 아니라 숫자에서 시작합니다. 같은 사람들의 채용 평가와 교육 평가를 함께 봅니다.", "Start from the numbers, not blame. Look at the same people's hiring scores and training scores together."),
    },
    {
      id: "departments-q2",
      prompt: tx("두 부서에 걸친 과제가 두 번 넘게 미뤄졌습니다. 어떻게 할까요?", "An action that spans two departments has been put off more than twice. What does he do?"),
      options: [
        option("a", tx("막힌 이유를 적고, 안 풀리면 근거와 함께 올린다.", "Write down the blocker, and escalate with evidence if it stays stuck.")),
        option("b", tx("급한 운영을 위해 민석의 팀이 대신 처리한다.", "For the sake of urgent operations, have Minseok's own team do it instead."), tx("대신 처리하면 같은 문제가 다음에도 돌아오고, 그 부서의 과제로 남지 않습니다.", "Doing it for them brings the same problem back next time, and it never becomes that department's action.")),
        option("c", tx("과제 시트에서 지우고 새 과제로 다시 적는다.", "Delete it from the action sheet and write it again as a new action."), tx("지우면 미뤄진 기록이 사라져 왜 막혔는지 알 수 없게 됩니다.", "Deleting it erases the record of the delays, so nobody can tell why it was stuck.")),
      ],
      answer: "a",
      explanation: tx("미뤄진 과제는 막힌 이유를 적고, 부서끼리 풀 수 없을 때 근거와 함께 회사에 올립니다.", "For a delayed action, write down the blocker, and escalate to the company with evidence when departments can't settle it."),
    },
  ],
  connection: { to: "succession", text: tx("마지막은 사람을 기르는 절차입니다. 다음은 리더 1:1과 승계 점검입니다.", "Last is the procedure for developing people. Next is leader 1:1s and the succession check.") },
};
