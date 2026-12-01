import { tx, node, edge, step, option } from '../../agent-lifecycle/js/lessons/build.js';

// 매니저 SOP 라이브러리, lesson 8. Copy: docs/superpowers/specs/2026-12-01-om-sop-copy-ko.md.
// Four stages run down one column, like the SME courses.
const wide = (n) => ({ ...n, hw: 76 });

const procedure = ["prepare", "hold", "notes", "chart"];
const flow = ["prepare", "hold", "notes", "chart", "prepare-hold", "hold-notes", "notes-chart"];

export default {
  id: "succession",
  order: 8,
  title: tx("리더 1:1과 승계 점검", "Leader 1:1s and Succession Check"),
  short: tx("승계 점검", "Succession"),
  subtitle: tx("정해진 주기로 만나고, 자리마다 다음 사람을 적어 둡니다.", "Meet on a set rhythm, and write down the next person for each seat."),
  roles: tx("매니저 → 부매니저·팀장", "Manager → AM and TLs"),
  personaName: tx("민석", "Minseok"),
  procedure,
  diagram: {
    nodes: [
      wide(node("prepare", "1:1 준비", 180, 36, "Prepare")),
      wide(node("hold", "1:1 진행", 180, 92, "Hold the 1:1")),
      wide(node("notes", "기록과 과제", 180, 148, "Notes and actions")),
      wide(node("chart", "승계표 고치기", 180, 204, "Update the chart")),
    ],
    edges: [edge("prepare", "hold"), edge("hold", "notes"), edge("notes", "chart")],
  },
  steps: [
    step(tx("이 절차의 목적은 부매니저, 팀장과 정해진 주기로 1:1을 하고, 분기마다 자리별 승계표를 고치는 것입니다.", "This procedure exists to hold 1:1s with the assistant manager and TLs on a set rhythm, and update the succession chart for each seat every quarter."), flow, procedure, null),
    step(tx("첫 단계는 1:1 준비입니다. 민석은 수진 부매니저와 매주, 마켓 팀장과 달마다(예시) 1:1 일정을 미리 잡아 둡니다. 지난 기록의 과제와 그 사람이 미리 보낸 이야깃거리를 읽고 들어갑니다.", "The first stage is preparing. Minseok books 1:1s ahead, weekly with Sujin and monthly with the market TLs (Example). He reads the actions in the last notes and the topics the person sent in advance before going in."), flow, ["prepare"], null),
    step(tx("둘째 단계는 1:1 진행입니다. 상대가 먼저 말하게 하고, 막힌 일, 배우고 싶은 것, 다음에 맡아 보고 싶은 일을 묻습니다. 숫자 점검은 주간 미팅에서 하고 이 자리에서는 하지 않습니다.", "The second stage is holding the 1:1. He lets the other person speak first and asks where they are stuck, what they want to learn and what they would like to take on next. Numbers are checked in the weekly meeting, not here."), flow, ["hold"], null),
    step(tx("셋째 단계는 기록과 과제입니다. 합의한 것과 서로의 과제를 그날 적어 둘이 함께 볼 수 있는 곳에 둡니다. 맡길 일에는 대신 결정해도 되는 권한을 함께 적습니다.", "The third stage is notes and actions. What was agreed and each side's actions are written that day and kept where both can see them. Work that is handed over is written with the decisions the person may make in his place."), flow, ["notes"], null),
    step(tx("태오 팀장이 다른 마켓의 일을 해 보고 싶다고 하면, 민석은 다음 달 리뷰 자료 준비를 수진 부매니저와 함께 맡겨 봅니다. 승진을 약속하지 않고, 이 일에서 무엇을 볼지 미리 말해 줍니다.", "If Taeo says he would like to try work in another market, Minseok has him prepare next month's review material with Sujin. He promises no promotion, and says in advance what he will be looking for in this work."), flow, ["notes"], null),
    step(tx("넷째 단계는 승계표 고치기입니다. 분기마다 매니저, 부매니저, 팀장 자리에 지금 맡을 수 있는 사람과 한두 해 안에 맡을 수 있는 사람을 다시 적습니다. 빈칸에는 누구를 어떻게 기를지 계획을 적어 회사의 상사와 나눕니다.", "The fourth stage is updating the chart. Every quarter he writes again, for the manager, assistant manager and TL seats, who could take each now and who could within a year or two. For an empty box he writes a plan for whom to develop and how, and shares it with his boss at the company."), flow, ["chart"], null),
    step(tx("승계표는 본인에게 그대로 보여 주는 문서가 아닙니다. 다만 각자에게 무엇을 더 보여 줘야 하는지는 1:1에서 분명히 말해 줍니다.", "The succession chart is not shown to people as it stands. But what each person still needs to show is said clearly in the 1:1."), flow, ["chart"], null),
    step(tx("미소의 한마디: 바쁜 주에는 1:1부터 미뤘어요. 그러다 가장 믿던 팀장의 퇴사 소식을 사직서로 처음 들었죠. 1:1은 가장 먼저 지켜야 하는 일정이에요.", "A word from Miso: In busy weeks the 1:1 was the first thing I moved. Then I first learned my most trusted TL was leaving from the resignation letter. The 1:1 is the first appointment to keep."), flow, ["chart"], null),
  ],
  checkpoint: [
    {
      id: "succession-q1",
      prompt: tx("이번 주는 분기 리뷰 준비로 바쁩니다. 수진 부매니저와의 1:1은 어떻게 할까요?", "This week is busy with quarterly review preparation. What about the 1:1 with Sujin?"),
      options: [
        option("a", tx("리뷰가 끝난 뒤로 미루고 급한 일은 채팅으로 묻는다.", "Move it to after the review and ask urgent things by chat."), tx("미루기 시작하면 계속 밀리고, 막힌 일과 떠날 마음을 가장 늦게 알게 됩니다.", "Once it moves, it keeps moving, and you are the last to learn where someone is stuck or thinking of leaving.")),
        option("b", tx("짧게 줄이더라도 정한 날에 그대로 한다.", "Hold it on the set day, even if it is shorter.")),
        option("c", tx("리뷰 자료 점검 시간으로 바꿔서 쓴다.", "Use the slot to go through the review material instead."), tx("숫자와 자료 점검은 다른 자리에서 합니다. 1:1은 그 사람의 이야기를 듣는 시간입니다.", "Numbers and material are checked elsewhere. The 1:1 is time to hear that person.")),
      ],
      answer: "b",
      explanation: tx("1:1은 가장 먼저 지키는 일정입니다. 바쁘면 줄이더라도 건너뛰지 않습니다.", "The 1:1 is the first appointment to keep. If busy, shorten it, but don't skip it."),
    },
    {
      id: "succession-q2",
      prompt: tx("승계표를 고치다 보니 부매니저 자리에 한두 해 안에 맡을 사람이 없습니다. 어떻게 할까요?", "Updating the succession chart shows nobody who could take the assistant manager seat within a year or two. What does he do?"),
      options: [
        option("a", tx("자리가 빌 때 외부에서 뽑기로 하고 비워 둔다.", "Leave it empty and plan to hire from outside when the seat opens."), tx("외부 채용은 시간이 걸리고 프로젝트를 익히는 데 또 몇 달이 듭니다. 미리 기르는 것이 먼저입니다.", "Hiring from outside takes time, and learning the project takes months more. Developing people comes first.")),
        option("b", tx("누구를 어떻게 기를지 계획을 적어 회사와 나눈다.", "Write a plan for whom to develop and how, and share it upward.")),
        option("c", tx("가장 연차가 높은 팀장의 이름을 일단 적어 둔다.", "Write in the name of the longest-serving TL for now."), tx("연차만으로 채우면 준비되지 않은 사람을 올리게 됩니다. 빈칸은 빈칸으로 두고 계획을 세웁니다.", "Filling it by tenure alone promotes someone who isn't ready. Leave the box empty and make a plan.")),
      ],
      answer: "b",
      explanation: tx("빈칸은 지금 사람을 길러야 할 곳입니다. 누구를 어떻게 기를지 계획을 적어 회사와 나눕니다.", "An empty box is where to develop people now. Write a plan for whom and how, and share it with the company."),
    },
  ],
  connection: { to: "home", text: tx("매니저 SOP 라이브러리를 마쳤습니다. 절차는 센터와 계약에 맞게 고쳐 쓰고, 고친 날을 함께 적어 두세요.", "You have finished the OM SOP Library. Adapt each procedure to your center and contract, and note the date you changed it.") },
};
