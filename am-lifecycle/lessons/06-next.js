import { tx, node, edge, step, option } from '../../agent-lifecycle/js/lessons/build.js';

// 팀장 라이프사이클, lesson 6. Copy: docs/superpowers/specs/2026-12-02-am-lifecycle-copy-ko.md.
// Four stages run down one column, like the SME courses.
const wide = (n) => ({ ...n, hw: 76 });

const procedure = ["paths", "recommend", "successor", "handover"];
const flow = ["paths", "recommend", "successor", "handover", "paths-recommend", "recommend-successor", "successor-handover"];

export default {
  id: "next",
  order: 6,
  title: tx("다음 자리", "The Next Role"),
  short: tx("다음 자리", "Next role"),
  subtitle: tx("보내는 준비가 곧 다음 팀장을 뽑는 준비입니다.", "Getting ready to send someone on is getting ready to pick the next Team Leader."),
  personaName: tx("민석", "Minseok"),
  procedure,
  diagram: {
    nodes: [
      wide(node("paths", "길 가르기", 180, 36, "Sort the paths")),
      wide(node("recommend", "추천하기", 180, 92, "Recommend")),
      wide(node("successor", "후임 준비", 180, 148, "Ready a successor")),
      wide(node("handover", "인수인계", 180, 204, "Hand over")),
    ],
    edges: [edge("paths", "recommend"), edge("recommend", "successor"), edge("successor", "handover")],
  },
  steps: [
    step(tx("이 단계의 목적은 팀장이 부매니저 후보가 되거나 다른 자리로 갈 때, 추천하고 후임을 준비하고 인수인계를 마치는 것입니다.", "This stage is about recommending, readying a successor and finishing the handover when a TL becomes an AM candidate or moves to another seat."), flow, procedure, null),
    step(tx("다른 프로젝트에서 부매니저 자리가 났고, 정은 매니저가 태오를 후보로 생각합니다. 태오의 팀에는 직무전문가 두 명이 있습니다.", "An assistant manager seat has opened on another project, and Jeongeun has Taeo in mind. Taeo's team has two SMEs."), flow, [], null),
    step(tx("첫 단계는 길 가르기입니다. 팀장의 다음 자리는 부매니저 승진, 다른 프로젝트나 부서로의 이동, 퇴사 가운데 하나입니다. 어느 길이든 민석이 할 일은 같습니다: 사람을 잘 보내고, 팀이 이어지게 하는 것입니다.", "The first stage is sorting the paths. A TL's next seat is one of three: promotion to assistant manager, a move to another project or department, or leaving. On any path Minseok's job is the same: send the person on well and keep the team going."), flow, ["paths"], null),
    step(tx("둘째 단계는 추천하기입니다. 성장 단계에서 남긴 기록으로 태오가 한 일과 결과, 아직 배울 것을 정은 매니저에게 정리해 줍니다. 좋은 점만 적은 추천은 받는 쪽에 도움이 되지 않습니다.", "The second stage is recommending. From the record kept in the growth stage, he sets out for Jeongeun what Taeo did, the results, and what he still has to learn. A recommendation with only good points doesn't help the receiving side."), flow, ["recommend"], null),
    step(tx("셋째 단계는 후임 준비입니다. 태오와 함께 팀의 직무전문가 가운데 다음 팀장 후보를 봅니다. 여기서 이 강의의 첫 단계인 선발이 다시 시작됩니다.", "The third stage is readying a successor. With Taeo he looks at who among the team's SMEs could be the next TL. Here the first stage of this course, selection, starts again."), flow, ["successor"], null),
    step(tx("넷째 단계는 인수인계입니다. 팀원마다의 코칭 기록과 진행 중인 일, 고객사와 걸려 있는 일을 문서로 넘기게 하고, 후임과 겹치는 기간(예시: 2주)을 둡니다.", "The fourth stage is the handover. He has Taeo hand over in writing each agent's coaching record, work in progress and open matters with the client, and sets an overlap with the successor (Example: 2 weeks)."), flow, ["handover"], null),
    step(tx("퇴사로 떠나는 경우에도 같은 순서로 합니다. 떠나는 이유를 듣고 기록해, 다음 팀장을 도울 때 씁니다.", "The same order applies when someone is leaving the company. He hears the reason and records it, to use when helping the next TL."), flow, ["handover"], null),
    step(tx("미소의 한마디: 좋은 팀장을 다른 프로젝트에 보내기 아까워서 붙잡은 적이 있어요. 반년 뒤 그 사람은 회사를 떠났죠. 잘 보내 주는 부매니저 밑으로 사람이 모여요.", "A word from Miso: I once held on to a good TL because I couldn't bear to lose them to another project. Six months later they left the company. People gather under an assistant manager who sends them on well."), flow, ["handover"], null),
  ],
  checkpoint: [
    {
      id: "next-q1",
      prompt: tx("정은 매니저가 태오를 다른 프로젝트의 부매니저 후보로 생각한다며 의견을 묻습니다. 민석은 어떻게 답할까요?", "Jeongeun says she has Taeo in mind as an AM candidate on another project and asks for Minseok's view. How does he answer?"),
      options: [
        option("a", tx("미국 마켓이 흔들릴 수 있어 아직 이르다고 답한다.", "Say it is too early, as the US market could be shaken."), tx("내 팀의 사정으로 사람의 성장을 막으면 결국 그 사람을 잃습니다.", "Blocking someone's growth for your own team's sake ends in losing that person.")),
        option("b", tx("한 일과 결과, 아직 배울 것을 기록으로 정리해 준다.", "Set out what he did, the results and what he still has to learn.")),
        option("c", tx("기회를 주고 싶어 좋은 점만 골라 추천한다.", "Pick out only the good points, wanting to give him the chance."), tx("좋은 점만 적으면 받는 쪽이 도울 준비를 못 하고, 다음 추천의 신뢰도 잃습니다.", "With only good points the receiving side can't prepare to support him, and the next recommendation loses trust.")),
      ],
      answer: "b",
      explanation: tx("추천은 기록을 근거로, 잘한 것과 더 배울 것을 함께 전합니다.", "A recommendation rests on the record, and gives what went well together with what is still to learn."),
    },
    {
      id: "next-q2",
      prompt: tx("태오의 이동이 정해졌습니다. 팀을 위해 가장 먼저 할 일은 무엇일까요?", "Taeo's move is settled. What comes first for the team?"),
      options: [
        option("a", tx("태오와 함께 팀 안의 다음 팀장 후보를 본다.", "Look with Taeo at who in the team could be the next TL.")),
        option("b", tx("이동 날까지 팀원들에게 알리지 않는다.", "Keep it from the agents until the day he moves."), tx("갑자기 알면 팀이 불안해집니다. 후임 계획과 함께 정한 때에 알립니다.", "A sudden announcement unsettles the team. Tell them at a set time, with the succession plan.")),
        option("c", tx("후임이 정해질 때까지 민석이 팀을 직접 맡는다.", "Run the team himself until a successor is chosen."), tx("준비 없이 비우고 대신 맡으면 인수인계가 끊깁니다. 후임과 겹치는 기간을 둡니다.", "Leaving a gap and covering it yourself breaks the handover. Plan an overlap with the successor.")),
      ],
      answer: "a",
      explanation: tx("보내는 준비는 후임을 고르는 일에서 시작합니다. 선발 단계로 다시 이어집니다.", "Sending someone on starts with choosing the successor. It leads back to the selection stage."),
    },
  ],
  connection: { to: "home", text: tx("팀장 라이프사이클을 마쳤습니다. 한 사람을 보내면 다음 사람의 선발이 시작됩니다. 필요한 단계를 다시 펼쳐 보세요.", "You have finished the Team Leader Lifecycle. Sending one person on starts the selection of the next. Open the stage you need again.") },
};
