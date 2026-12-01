import { tx, node, edge, step, option } from '../../agent-lifecycle/js/lessons/build.js';

// 팀장 라이프사이클, lesson 4. Copy: docs/superpowers/specs/2026-12-02-am-lifecycle-copy-ko.md.
// Four stages run down one column, like the SME courses.
const wide = (n) => ({ ...n, hw: 76 });

const procedure = ["facts", "causes", "coach", "plan"];
const flow = ["facts", "causes", "coach", "plan", "facts-causes", "causes-coach", "coach-plan"];

export default {
  id: "performance",
  order: 4,
  title: tx("성과 관리", "Performance Management"),
  short: tx("성과 관리", "Performance"),
  subtitle: tx("팀의 숫자가 아니라 팀장의 행동에서 원인을 찾습니다.", "Look for the cause in the Team Leader's actions, not in the team's numbers."),
  personaName: tx("민석", "Minseok"),
  procedure,
  diagram: {
    nodes: [
      wide(node("facts", "사실 모으기", 180, 36, "Gather facts")),
      wide(node("causes", "원인 가르기", 180, 92, "Sort the causes")),
      wide(node("coach", "코칭하기", 180, 148, "Coach")),
      wide(node("plan", "계획과 보고", 180, 204, "Plan and report")),
    ],
    edges: [edge("facts", "causes"), edge("causes", "coach"), edge("coach", "plan")],
  },
  steps: [
    step(tx("이 단계의 목적은 팀장의 팀 지표나 사람 관리가 흔들릴 때, 팀장을 코칭하고 필요하면 개선 계획과 매니저 보고로 잇는 것입니다.", "This stage is about coaching a TL whose team metrics or people management are slipping, and moving to an improvement plan and a report to the manager when needed."), flow, procedure, null),
    step(tx("미국 마켓의 품질 점수가 3주(예시) 연속 내려갔고, 그사이 팀원 두 명이 퇴사 의사를 밝혔습니다. 미리 정한 신호가 나타났습니다.", "The US market's quality score has fallen three weeks in a row (Example), and two agents have said they want to leave. An agreed signal has shown up."), flow, [], null),
    step(tx("첫 단계는 사실 모으기입니다. 지표, 태오의 코칭 기록, 퇴사 면담 내용, 직무전문가의 의견을 모읍니다. 태오에게는 민석이 다시 들어간다는 것과 그 이유를 먼저 말합니다.", "The first stage is gathering facts. He gathers the metrics, Taeo's coaching records, the exit conversations and the SME's view. He first tells Taeo that he is stepping in again, and why."), flow, ["facts"], null),
    step(tx("둘째 단계는 원인 가르기입니다. 신입이 한꺼번에 들어온 것처럼 팀장이 어쩔 수 없는 원인과, 코칭을 미룬 것처럼 팀장의 행동에서 온 원인을 나눕니다. 앞의 것은 민석이 풀고, 뒤의 것은 코칭합니다.", "The second stage is sorting the causes. He separates causes the TL couldn't help, like new hires arriving all at once, from causes in the TL's own actions, like coaching that was put off. Minseok solves the first kind and coaches the second."), flow, ["causes"], null),
    step(tx("셋째 단계는 코칭하기입니다. 태오의 코칭 한 건을 같이 듣거나 기록을 같이 보며, 잘한 것 하나와 바꿀 것 하나를 정합니다. 팀장이 상담사를 코칭하는 순서 그대로, 민석이 팀장을 코칭합니다.", "The third stage is coaching. They listen to one of Taeo's coaching sessions together, or read the record, and settle one thing done well and one thing to change. Minseok coaches the TL in the same order a TL coaches an agent."), flow, ["coach"], null),
    step(tx("넷째 단계는 계획과 보고입니다. 코칭으로 나아지지 않으면 목표, 기간, 지원을 적은 개선 계획을 태오와 함께 세웁니다. 이때는 정은 매니저에게 상황과 계획을 보고합니다.", "The fourth stage is the plan and the report. If coaching doesn't bring improvement, he and Taeo build an improvement plan with a goal, a period and support. At that point he reports the situation and the plan to Jeongeun."), flow, ["plan"], null),
    step(tx("팀장의 성과 문제를 팀원 앞에서 다루지 않습니다. 팀장의 권위가 무너지면 계획이 성공해도 팀을 이끌 수 없습니다.", "A TL's performance is not dealt with in front of the team. If the TL's authority collapses, the team can't be led even when the plan succeeds."), flow, ["plan"], null),
    step(tx("미소의 한마디: 팀 숫자가 나쁘면 팀장을 불러 숫자만 다그쳤어요. 그 팀장은 그대로 팀원을 다그쳤고요. 제가 팀장을 대하는 방식이 팀장이 팀원을 대하는 방식이 돼요.", "A word from Miso: When a team's numbers were bad, I called the TL in and pressed on the numbers. That TL pressed the agents the same way. How I treat a TL becomes how the TL treats the team."), flow, ["plan"], null),
  ],
  checkpoint: [
    {
      id: "performance-q1",
      prompt: tx("품질 점수가 3주(예시) 연속 내려갔습니다. 민석이 가장 먼저 할 일은 무엇일까요?", "The quality score has fallen three weeks in a row (Example). What does Minseok do first?"),
      options: [
        option("a", tx("주간 미팅에서 다른 팀장들 앞에서 원인을 묻는다.", "Ask for the cause at the weekly meeting, in front of the other TLs."), tx("여럿 앞에서는 방어하게 됩니다. 따로 만나 사실부터 함께 봅니다.", "In front of others people get defensive. Meet separately and look at the facts together first.")),
        option("b", tx("들어가는 이유를 말하고 기록과 지표를 함께 모은다.", "Say why he is stepping in, and gather records and metrics together.")),
        option("c", tx("바로 개선 계획을 세우고 매니저에게 보고한다.", "Set up an improvement plan right away and report to the manager."), tx("원인을 모른 채 세운 계획은 맞지 않습니다. 사실과 코칭이 먼저입니다.", "A plan made without knowing the cause won't fit. Facts and coaching come first.")),
      ],
      answer: "b",
      explanation: tx("약속한 신호가 나타났다고 말하고, 사실을 모아 원인부터 가릅니다.", "Say the agreed signal has shown up, gather the facts, and sort the causes first."),
    },
    {
      id: "performance-q2",
      prompt: tx("원인을 보니 신입 다섯 명(예시)이 한꺼번에 들어왔고, 태오는 바빠서 코칭을 미뤘습니다. 어떻게 나눠 풀까요?", "The causes turn out to be five new hires (Example) arriving at once, and Taeo putting coaching off because he was busy. How are they split?"),
      options: [
        option("a", tx("둘 다 태오가 풀어야 할 일로 계획에 넣는다.", "Put both in the plan as things for Taeo to solve."), tx("신입이 몰린 것은 팀장이 정한 일이 아닙니다. 부매니저가 풀어 줘야 합니다.", "The rush of new hires wasn't the TL's decision. The assistant manager has to solve that.")),
        option("b", tx("신입이 몰린 탓이므로 태오에게는 따로 말하지 않는다.", "Blame the rush of new hires and say nothing more to Taeo."), tx("코칭을 미룬 것은 태오의 행동입니다. 말하지 않으면 같은 일이 되풀이됩니다.", "Putting coaching off was Taeo's action. If it isn't said, the same thing happens again.")),
        option("c", tx("신입 배치는 민석이 풀고, 미룬 코칭은 태오와 코칭한다.", "Minseok solves the placement of new hires, and coaches Taeo on the coaching.")),
      ],
      answer: "c",
      explanation: tx("팀장이 어쩔 수 없는 원인은 부매니저가 풀고, 팀장의 행동에서 온 원인은 코칭합니다.", "The assistant manager solves what the TL couldn't help, and coaches what came from the TL's actions."),
    },
  ],
  connection: { to: "growth", text: tx("태오의 팀이 다시 자리를 잡았습니다. 다음은 선임 팀장으로 키우는 성장 단계입니다.", "Taeo's team has found its feet again. Next is growth, developing him into a senior TL.") },
};
