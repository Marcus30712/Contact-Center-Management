import { tx, node, edge, step, option } from '../../agent-lifecycle/js/lessons/build.js';

// 팀장 라이프사이클, lesson 1. Copy: docs/superpowers/specs/2026-12-02-am-lifecycle-copy-ko.md.
// Four stages run down one column, like the SME courses.
const wide = (n) => ({ ...n, hw: 76 });

const procedure = ["seat", "read", "try", "recommend"];
const flow = ["seat", "read", "try", "recommend", "seat-read", "read-try", "try-recommend"];

export default {
  id: "select",
  order: 1,
  title: tx("선발", "Selection"),
  short: tx("선발", "Selection"),
  subtitle: tx("일을 잘하는 사람이 아니라, 사람을 이끌 준비가 된 사람을 고릅니다.", "Pick the person who is ready to lead people, not the one who is best at the work."),
  personaName: tx("민석", "Minseok"),
  procedure,
  diagram: {
    nodes: [
      wide(node("seat", "자리 정하기", 180, 36, "Define the seat")),
      wide(node("read", "후보 보기", 180, 92, "Read the candidates")),
      wide(node("try", "맡겨 보기", 180, 148, "Try them out")),
      wide(node("recommend", "추천하기", 180, 204, "Recommend")),
    ],
    edges: [edge("seat", "read"), edge("read", "try"), edge("try", "recommend")],
  },
  steps: [
    step(tx("이 단계의 목적은 비는 팀장 자리에 누구를 올릴지 근거를 가지고 매니저에게 추천하는 것입니다. 이 강의는 태오가 팀장 후보일 때부터 다음 자리로 갈 때까지를 따라갑니다.", "This stage is about recommending to the manager, with evidence, who should fill an open TL seat. The course follows Taeo from candidate to his next role."), flow, procedure, null),
    step(tx("미국 마켓의 팀장이 다음 달 다른 프로젝트로 옮깁니다. 후보는 미국 마켓의 직무전문가 두 명이고, 그중 한 명이 태오입니다.", "The US market's TL is moving to another project next month. There are two candidates, both SMEs in the US market, and one of them is Taeo."), flow, [], null),
    step(tx("첫 단계는 자리 정하기입니다. 이 팀에 지금 필요한 팀장이 어떤 사람인지 먼저 적습니다. 신입이 많은 팀인지, 지표가 흔들리는 팀인지에 따라 봐야 할 것이 달라집니다.", "The first stage is defining the seat. He first writes down what kind of TL this team needs now. What to look for differs between a team full of new hires and a team whose metrics are shaky."), flow, ["seat"], null),
    step(tx("둘째 단계는 후보 보기입니다. 근태와 태도, 최근 6개월(예시)의 에스컬레이션과 징계 기록, 사람 관리 절차의 이해, 코칭 준비를 같은 표에 놓고 봅니다. 상담 실력과 품질 점수만으로 정하지 않습니다.", "The second stage is reading the candidates. He puts attendance and attitude, escalations and disciplinary records over the last six months (example), grasp of people-management procedures and readiness to coach in one table. Handling skill and quality scores alone don't decide it."), flow, ["read"], null),
    step(tx("셋째 단계는 맡겨 보기입니다. 지금 팀장이 휴가일 때 후보에게 팀장 백업을 맡기고, 그 기간의 팀 지표와 팀원들의 반응을 봅니다. 민석은 태오가 어려운 대화를 피하지 않는지 직접 지켜봅니다.", "The third stage is trying them out. When the current TL is on leave, a candidate covers as TL backup, and he looks at the team's metrics and the team's reaction over that time. Minseok watches for himself whether Taeo avoids hard conversations."), flow, ["try"], null),
    step(tx("넷째 단계는 추천하기입니다. 후보마다 근거와 걱정되는 점, 올렸을 때 도울 계획을 정리해 정은 매니저에게 추천합니다. 떨어진 후보에게는 무엇을 더 보여 주면 되는지 따로 말해 줍니다.", "The fourth stage is recommending. For each candidate he sets out the evidence, the concerns and the plan to support them if promoted, and recommends to Jeongeun. He tells the one not chosen, separately, what more to show."), flow, ["recommend"], null),
    step(tx("가장 오래된 사람이나 가장 친한 사람을 올리고 싶은 마음이 듭니다. 기준을 먼저 적어 두면 그 마음과 근거를 가를 수 있습니다.", "It is tempting to promote the longest-serving person or the one you are closest to. Writing the criteria down first lets you tell that pull from the evidence."), flow, ["recommend"], null),
    step(tx("미소의 한마디: 품질 점수가 가장 높던 직무전문가를 팀장으로 올린 적이 있어요. 본인도 팀도 힘들어했죠. 잘하는 것과 잘하게 돕는 것은 다른 일이에요.", "A word from Miso: I once promoted the SME with the highest quality score to TL. It was hard on them and on the team. Doing it well and helping others do it well are different jobs."), flow, ["recommend"], null),
  ],
  checkpoint: [
    {
      id: "select-q1",
      prompt: tx("후보 두 명 가운데 한 명은 품질 점수가 가장 높고, 태오는 점수는 조금 낮지만 팀장 백업 때 팀 지표가 유지됐습니다. 민석은 무엇을 더 볼까요?", "Of the two candidates, one has the highest quality score, and Taeo scores a little lower but kept the team's metrics steady as TL backup. What else does Minseok look at?"),
      options: [
        option("a", tx("점수가 높은 후보가 실력이 검증된 것이므로 더 보지 않는다.", "Nothing more, as the higher score has already proven that candidate's skill."), tx("상담 실력은 팀장 일의 일부입니다. 사람을 이끄는 준비는 따로 봐야 합니다.", "Handling skill is part of a TL's job. Readiness to lead people has to be looked at separately.")),
        option("b", tx("근태, 기록, 코칭 준비를 두 사람 모두 같은 표로 본다.", "Attendance, records and coaching readiness, in one table for both.")),
        option("c", tx("팀원들에게 누가 팀장이 되면 좋을지 투표를 받아 본다.", "A vote among the agents on who they would like as TL."), tx("인기는 기준이 아닙니다. 투표는 떨어진 후보와 팀의 관계도 어렵게 만듭니다.", "Popularity is not a criterion. A vote also makes things hard between the team and the one not chosen.")),
      ],
      answer: "b",
      explanation: tx("후보는 같은 기준으로 나란히 보고, 맡겨 본 결과를 근거로 삼습니다.", "Read candidates side by side on the same criteria, and use what happened when they were tried out as evidence."),
    },
    {
      id: "select-q2",
      prompt: tx("태오를 추천하기로 했습니다. 떨어진 후보에게는 어떻게 할까요?", "He has decided to recommend Taeo. What about the candidate who was not chosen?"),
      options: [
        option("a", tx("결과가 공지될 때 다른 팀원들과 함께 알게 둔다.", "Let them find out with the rest of the team when it is announced."), tx("공지로 처음 알면 이유를 모른 채 실망만 남고, 떠날 마음이 생깁니다.", "Learning it from an announcement leaves only disappointment without a reason, and thoughts of leaving.")),
        option("b", tx("다음에는 꼭 될 것이라고 약속해 준다.", "Promise that next time it will surely be them."), tx("지키지 못할 수 있는 약속은 다음에 더 큰 실망이 됩니다.", "A promise that may not be kept becomes a bigger disappointment next time.")),
        option("c", tx("따로 만나 더 보여 줄 것을 말해 준다.", "Meet them separately and say what more to show.")),
      ],
      answer: "c",
      explanation: tx("떨어진 후보도 다음 후보입니다. 무엇을 더 보여 주면 되는지 직접 말해 줍니다.", "The one not chosen is the next candidate too. Tell them in person what more they need to show."),
    },
  ],
  connection: { to: "ninety", text: tx("태오가 팀장이 되었습니다. 다음은 첫 석 달, 자리 잡도록 돕는 단계입니다.", "Taeo is now a TL. Next is the first three months, helping him settle in.") },
};
