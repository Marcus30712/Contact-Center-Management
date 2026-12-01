import { tx, node, edge, step, option } from '../../agent-lifecycle/js/lessons/build.js';

// 팀장 라이프사이클, lesson 2. Copy: docs/superpowers/specs/2026-12-02-am-lifecycle-copy-ko.md.
// Four stages run down one column, like the SME courses.
const wide = (n) => ({ ...n, hw: 76 });

const procedure = ["expect", "firsts", "weekly", "lookback"];
const flow = ["expect", "firsts", "weekly", "lookback", "expect-firsts", "firsts-weekly", "weekly-lookback"];

export default {
  id: "ninety",
  order: 2,
  title: tx("첫 석 달", "The First Three Months"),
  short: tx("첫 석 달", "First 3 months"),
  subtitle: tx("대신 해 주지 않고, 처음 하는 일을 옆에서 같이 봅니다.", "Don't do it for them. Stand beside each first attempt."),
  personaName: tx("민석", "Minseok"),
  procedure,
  diagram: {
    nodes: [
      wide(node("expect", "기대 맞추기", 180, 36, "Set expectations")),
      wide(node("firsts", "처음을 같이 보기", 180, 92, "Share the firsts")),
      wide(node("weekly", "매주 만나기", 180, 148, "Meet weekly")),
      wide(node("lookback", "석 달 돌아보기", 180, 204, "Look back")),
    ],
    edges: [edge("expect", "firsts"), edge("firsts", "weekly"), edge("weekly", "lookback")],
  },
  steps: [
    step(tx("이 단계의 목적은 어제까지 직무전문가였던 사람이 팀장으로 자리 잡도록 첫 석 달(예시)을 돕는 것입니다.", "This stage is about helping someone who was an SME until yesterday settle in as a TL over the first three months (Example)."), flow, procedure, null),
    step(tx("태오는 이번 주부터 미국 마켓 팀장입니다. 답을 알려 주던 사람에서, 팀원이 스스로 답을 찾게 돕고 평가까지 하는 사람이 되었습니다.", "Taeo is the US market's TL from this week. He used to give the answers, and now he helps agents find their own and evaluates them too."), flow, [], null),
    step(tx("첫 단계는 기대 맞추기입니다. 첫 주에 민석과 태오는 석 달 동안 익힐 것과 그때까지 민석이 함께 볼 것을 적습니다. 1:1 코칭, 주간 보고, 근태 관리, 에스컬레이션 보고가 들어갑니다.", "The first stage is setting expectations. In the first week Minseok and Taeo write down what to learn in three months and what Minseok will look at with him until then. One-on-one coaching, the weekly report, attendance and escalation reports are on the list."), flow, ["expect"], null),
    step(tx("둘째 단계는 처음을 같이 보기입니다. 첫 1:1 코칭과 첫 주간 보고, 첫 어려운 면담은 하기 전에 계획을 같이 보고, 한 뒤에 무엇이 잘됐는지 돌아봅니다. 민석이 대신 하지는 않습니다.", "The second stage is sharing the firsts. Before the first one-on-one, the first weekly report and the first hard conversation, they look at the plan together, and afterwards at what went well. Minseok doesn't do them for him."), flow, ["firsts"], null),
    step(tx("셋째 단계는 매주 만나기입니다. 주간 멘토링에서 이번 주에 막힌 일 하나를 골라 이야기합니다. 예전 동료였던 팀원과의 관계처럼 숫자에 안 보이는 일을 먼저 묻습니다.", "The third stage is meeting weekly. In weekly mentoring they pick one thing he got stuck on that week. Minseok asks first about what numbers don't show, like relations with agents who used to be his peers."), flow, ["weekly"], null),
    step(tx("수진 팀장처럼 같은 길을 먼저 지나온 선임 팀장을 짝으로 붙여 줍니다. 부매니저에게 묻기 어려운 것을 물을 사람이 생깁니다.", "He pairs Taeo with a senior TL who has walked the same road, like Sujin. That gives him someone to ask what is hard to ask an assistant manager."), flow, ["weekly"], null),
    step(tx("넷째 단계는 석 달 돌아보기입니다. 처음 적은 목록을 다시 펴 혼자 할 수 있게 된 것과 아직 같이 볼 것을 나눕니다. 이 결과로 다음 단계에서 맡길 범위를 정합니다.", "The fourth stage is looking back. They open the first list again and split it into what he can now do alone and what they still look at together. That result sets how much to hand over in the next stage."), flow, ["lookback"], null),
    step(tx("미소의 한마디: 신임 팀장이 실수할까 봐 첫 코칭을 제가 대신 했어요. 그 팀장은 석 달 뒤에도 코칭을 무서워했죠. 처음은 서툴러도 본인이 해야 해요.", "A word from Miso: Afraid a new TL would slip, I did the first coaching session for them. Three months later that TL was still afraid of coaching. The first time has to be theirs, however clumsy."), flow, ["lookback"], null),
  ],
  checkpoint: [
    {
      id: "ninety-q1",
      prompt: tx("태오가 첫 1:1 코칭을 앞두고 \"실수할까 봐 걱정입니다\"라고 합니다. 민석은 어떻게 할까요?", "Before his first one-on-one coaching session, Taeo says, \"I'm worried I'll get it wrong.\" What does Minseok do?"),
      options: [
        option("a", tx("이번 한 번만 민석이 코칭하고 태오는 옆에서 보게 한다.", "Coach this one time himself while Taeo watches."), tx("대신 하면 팀원은 민석을 팀장으로 보게 되고, 태오의 처음은 또 미뤄집니다.", "If he steps in, the agent sees Minseok as the TL, and Taeo's first time is put off again.")),
        option("b", tx("누구나 처음은 그렇다고 격려하고 결과를 기다린다.", "Reassure him that everyone starts that way and wait for the result."), tx("격려만으로는 무엇을 어떻게 준비할지 알 수 없습니다. 계획을 같이 봅니다.", "Reassurance alone doesn't say what to prepare or how. Look at the plan together.")),
        option("c", tx("코칭 계획을 미리 같이 보고, 끝난 뒤 함께 돌아본다.", "Go through the coaching plan first, and look back together after.")),
      ],
      answer: "c",
      explanation: tx("처음 하는 일은 전에 계획을 같이 보고 뒤에 돌아봅니다. 하는 것은 본인입니다.", "For a first attempt, look at the plan together before and look back after. The one who does it is the TL."),
    },
    {
      id: "ninety-q2",
      prompt: tx("주간 멘토링에서 무엇부터 묻는 것이 좋을까요?", "What is the best thing to ask first in weekly mentoring?"),
      options: [
        option("a", tx("이번 주에 막힌 일 하나.", "One thing he got stuck on this week.")),
        option("b", tx("지난주 팀 지표의 순위.", "Where the team's metrics ranked last week."), tx("지표는 주간 미팅에서 봅니다. 멘토링은 숫자에 안 보이는 일을 묻는 시간입니다.", "Metrics belong in the weekly meeting. Mentoring is for what the numbers don't show.")),
        option("c", tx("다른 팀장과 비교한 평가.", "How he compares with the other TLs."), tx("비교는 방어하게 만듭니다. 그 사람이 막힌 일에서 시작합니다.", "Comparison makes people defensive. Start from where that person is stuck.")),
      ],
      answer: "a",
      explanation: tx("멘토링은 막힌 일 하나에서 시작합니다. 숫자 점검과 섞지 않습니다.", "Mentoring starts from one stuck point. Don't mix it with the numbers check."),
    },
  ],
  connection: { to: "solo", text: tx("석 달이 지났습니다. 다음은 맡기는 범위를 넓히는 홀로 서기 단계입니다.", "Three months have passed. Next is standing alone, the stage of handing over more.") },
};
