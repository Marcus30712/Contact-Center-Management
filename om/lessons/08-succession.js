import { tx, node, edge, step, option } from '../../agent-lifecycle/js/lessons/build.js';

// 매니저 첫걸음, lesson 8. Copy: docs/superpowers/specs/2026-12-01-om-course-copy-ko.md.
// Four stages run down one column, like the SME courses.
const wide = (n) => ({ ...n, hw: 76 });

const procedure = ["oneonone", "delegate", "grow", "plan"];
const flow = ["oneonone", "delegate", "grow", "plan", "oneonone-delegate", "delegate-grow", "grow-plan"];

export default {
  id: "succession",
  order: 8,
  title: tx("부매니저·팀장 육성과 승계", "Developing Your AM and Team Leaders"),
  short: tx("육성과 승계", "Development"),
  subtitle: tx("내가 없어도 돌아가는 프로젝트를 만듭니다.", "Build a project that runs without you."),
  personaName: tx("민석", "Minseok"),
  procedure,
  diagram: {
    nodes: [
      wide(node("oneonone", "1:1 정하기", 180, 36, "Set 1:1s")),
      wide(node("delegate", "일 맡기기", 180, 92, "Hand over work")),
      wide(node("grow", "후보 기르기", 180, 148, "Grow successors")),
      wide(node("plan", "승계 계획", 180, 204, "Succession plan")),
    ],
    edges: [edge("oneonone", "delegate"), edge("delegate", "grow"), edge("grow", "plan")],
  },
  steps: [
    step(tx("이 레슨의 목적은 부매니저와 팀장을 기르고, 자리마다 다음 사람을 준비해 두는 것입니다. 매니저의 성과는 혼자 한 일이 아니라 사람들이 해낸 일로 남습니다.", "This lesson is about developing your assistant manager and TLs, and having the next person ready for each seat. A manager's results last through what their people achieve, not what the manager did alone."), flow, procedure, null),
    step(tx("민석이 매니저가 된 지 석 달, 프로젝트는 돌아가지만 결정이 모두 민석에게 몰립니다. 휴가를 하루 내도 전화가 옵니다.", "Three months into Minseok's time as manager, the project runs, but every decision lands on him. Even on a single day off, his phone rings."), flow, [], null),
    step(tx("첫 단계는 1:1 정하기입니다. 수진 부매니저와는 매주, 마켓 팀장들과는 달마다(예시) 1:1을 엽니다. 이번 주 숫자가 아니라 그 사람이 배우고 싶은 것과 막힌 것을 이야기합니다.", "The first stage is setting 1:1s. He holds a 1:1 with Sujin every week and with the market TLs every month (Example). They talk about what the person wants to learn and where they are stuck, not this week's numbers."), flow, ["oneonone"], null),
    step(tx("둘째 단계는 일 맡기기입니다. 정은이 민석에게 그랬듯, 민석도 수진 부매니저에게 매니저의 일을 조금씩 맡깁니다. 맡길 일과 대신 결정해도 되는 권한을 먼저 정하고, 결과는 1:1에서 함께 봅니다.", "The second stage is handing over work. As Jeongeun did for him, Minseok hands Sujin the manager's work a little at a time. They first agree the work and the decisions she may make in his place, and look at the results together in the 1:1."), flow, ["delegate"], null),
    step(tx("셋째 단계는 후보 기르기입니다. 태오 팀장처럼 다음 부매니저가 될 만한 사람에게는 다른 마켓의 일이나 리뷰 자료 준비를 맡겨 봅니다. 승진을 약속하지는 않고, 무엇을 더 보여 줘야 하는지 분명히 말해 줍니다.", "The third stage is growing successors. Someone like Taeo, who could be the next assistant manager, is given work in another market or review material to prepare. Minseok doesn't promise a promotion, and says clearly what more Taeo needs to show."), flow, ["grow"], null),
    step(tx("넷째 단계는 승계 계획입니다. 매니저, 부매니저, 팀장 자리마다 지금 맡을 수 있는 사람과 한두 해 안에 맡을 수 있는 사람을 적어 둡니다. 비어 있는 칸이 민석이 지금 사람을 길러야 할 곳입니다.", "The fourth stage is the succession plan. For the manager, assistant manager and TL seats, he writes down who could take each one now and who could within a year or two. The empty boxes are where Minseok needs to develop people now."), flow, ["plan"], null),
    step(tx("민석도 다음 자리를 준비합니다. 정은과 가끔 만나 더 큰 프로젝트나 여러 프로젝트를 맡는 일을 묻고, 지금 배운 것을 기록해 둡니다.", "Minseok prepares for his own next role too. He meets Jeongeun now and then to ask about running a bigger project or several at once, and keeps a record of what he is learning."), flow, ["plan"], null),
    step(tx("미소의 한마디: 제가 없으면 안 돌아가는 프로젝트가 자랑인 줄 알았어요. 제가 다음 자리로 못 가는 이유가 바로 그거였는데요. 내 자리를 맡을 사람을 기르는 게 매니저의 마지막 숙제예요.", "A word from Miso: I used to be proud that the project couldn't run without me. That was exactly why I couldn't move on. Growing the person who can take your seat is a manager's last piece of homework."), flow, ["plan"], null),
  ],
  checkpoint: [
    {
      id: "succession-q1",
      prompt: tx("민석이 휴가를 가면 결정이 멈춥니다. 수진 부매니저에게 일을 맡기려면 무엇부터 할까요?", "When Minseok is on leave, decisions stop. To hand work to Sujin, what comes first?"),
      options: [
        option("a", tx("휴가 전날 급한 일의 목록을 메일로 넘긴다.", "Email her a list of urgent items the day before his leave."), tx("목록만 넘기면 어디까지 결정해도 되는지 몰라, 결국 민석에게 다시 묻게 됩니다.", "With only a list she doesn't know how far she may decide, and ends up asking Minseok again.")),
        option("b", tx("맡길 일과 대신 결정할 권한을 함께 정한다.", "Agree the work and the decisions she may make for him.")),
        option("c", tx("실수하지 않게 결정은 모두 민석에게 확인받게 한다.", "Have every decision confirmed with Minseok to avoid mistakes."), tx("모든 결정을 확인받게 하면 맡긴 것이 아닙니다. 권한을 정해 주고 결과를 함께 봅니다.", "If every decision needs confirming, nothing has been handed over. Set the authority and look at the results together.")),
      ],
      answer: "b",
      explanation: tx("맡길 일과 권한을 미리 정하고, 결과는 1:1에서 함께 봅니다.", "Agree the work and the authority in advance, and look at the results together in the 1:1."),
    },
    {
      id: "succession-q2",
      prompt: tx("태오 팀장이 \"다음 부매니저는 제가 될 수 있을까요?\"라고 묻습니다. 어떻게 답할까요?", "Taeo asks, \"Could I be the next assistant manager?\" How does Minseok answer?"),
      options: [
        option("a", tx("동기를 높이려고 다음 자리는 태오의 것이라고 말해 준다.", "Tell Taeo the next seat is his, to lift his motivation."), tx("지키지 못할 수도 있는 약속은 나중에 더 큰 실망과 퇴사로 돌아옵니다.", "A promise that may not be kept comes back later as deeper disappointment and a resignation.")),
        option("b", tx("아직 이르다고 말하고 지금 맡은 팀에 집중하게 한다.", "Say it is too early and have him focus on his current team."), tx("무엇이 부족한지 듣지 못하면 준비할 수 없고, 성장할 길이 없다고 느끼게 됩니다.", "Without hearing what is missing he can't prepare, and feels there is no way to grow.")),
        option("c", tx("더 보여 줄 것을 말해 주고, 해 볼 만한 일을 맡긴다.", "Say what more to show, and give him work to try.")),
      ],
      answer: "c",
      explanation: tx("승진을 약속하지 않되, 무엇을 보여 줘야 하는지 말해 주고 경험할 기회를 줍니다.", "Don't promise a promotion, but say what needs to be shown and give the chance to try it."),
    },
  ],
  connection: { to: "home", text: tx("매니저 첫걸음을 마쳤습니다. 막히는 순간이 오면 목록으로 돌아와 그 레슨을 다시 펼쳐 보세요.", "You have finished OM First Steps. When you get stuck, come back to the list and open that lesson again.") },
};
