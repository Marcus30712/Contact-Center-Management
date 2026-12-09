import { tx, node, edge, step, option } from '../../agent-lifecycle/js/lessons/build.js';

// 프로젝트 라이프사이클, lesson 5. Copy: docs/superpowers/specs/2026-12-02-om-lifecycle-copy-ko.md.
// Four stages run down one column, like the SME courses.
const wide = (n) => ({ ...n, hw: 76 });

const procedure = ["request", "impact", "small", "stabilize"];
const flow = ["request", "impact", "small", "stabilize", "request-impact", "impact-small", "small-stabilize"];

export default {
  id: "expand",
  order: 5,
  title: tx("확장과 변경", "Expansion and Change"),
  short: tx("확장", "Expansion"),
  subtitle: tx("늘어나는 것도 줄어드는 것도, 작은 론칭으로 다룹니다.", "Growing or shrinking, treat each change as a small launch."),
  personaName: tx("민석", "Minseok"),
  procedure,
  diagram: {
    nodes: [
      wide(node("request", "요청 받기", 180, 36, "Take the request")),
      wide(node("impact", "영향 보기", 180, 92, "Read the impact")),
      wide(node("small", "작은 론칭", 180, 148, "Small launch")),
      wide(node("stabilize", "다시 안정화", 180, 204, "Stabilize again")),
    ],
    edges: [edge("request", "impact"), edge("impact", "small"), edge("small", "stabilize")],
  },
  steps: [
    step(tx("이 단계의 목적은 마켓, 채널, 인원, 운영 시간이 늘거나 줄 때 지금의 운영을 흔들지 않고 바꾸는 것입니다.", "This stage is about changing markets, channels, headcount or operating hours, up or down, without shaking today's operation."), flow, procedure, null),
    step(tx("운영 여덟 달(예시)째, 고객사가 채팅 채널과 새 언어 하나를 더하자고 합니다. 성과를 인정받은 것이지만, 지금 팀의 사람과 시간은 그대로입니다.", "Eight months (example) in, the client proposes adding a chat channel and one new language. It is recognition of the results, but the team's people and hours are what they were."), flow, [], null),
    step(tx("첫 단계는 요청 받기입니다. 무엇을, 언제부터, 얼마나 바꾸려는지와 그 이유를 고객사 담당자에게 문서로 받습니다. 줄이자는 요청도 같은 양식으로 받습니다.", "The first stage is taking the request. He gets in writing from the client contact what is to change, from when, by how much, and why. A request to reduce comes in on the same form."), flow, ["request"], null),
    step(tx("둘째 단계는 영향 보기입니다. 필요한 인원과 준비 기간, 비용과 청구, 지표의 목표가 어떻게 달라지는지 계산합니다. 지금 팀에서 사람을 빼면 기존 운영의 지표가 어떻게 되는지도 함께 봅니다.", "The second stage is reading the impact. He works out the people and lead time needed, the cost and billing, and how metric targets change. He also checks what happens to the existing operation's metrics if people are taken from today's team."), flow, ["impact"], null),
    step(tx("셋째 단계는 작은 론칭입니다. 계약 변경을 문서로 합의한 뒤, 킥오프와 준비, 초기 집중 관리를 작은 크기로 다시 합니다. 수진 부매니저는 새 채널을 맡을 팀장을 정하고 기존 팀의 빈자리를 채웁니다.", "The third stage is the small launch. After the contract change is agreed in writing, kickoff, preparation and hypercare are run again at small scale. Sujin names the TL for the new channel and fills the gaps in the existing team."), flow, ["small"], null),
    step(tx("넷째 단계는 다시 안정화입니다. 새로 연 부분은 끝내는 기준을 따로 두고 봅니다. 기존 운영의 지표는 그동안에도 원래 리듬으로 봅니다.", "The fourth stage is stabilizing again. The newly opened part has its own exit criteria. The existing operation's metrics keep their usual rhythm meanwhile."), flow, ["stabilize"], null),
    step(tx("줄어들 때는 사람의 일이 먼저입니다. 다른 마켓이나 프로젝트로 옮길 수 있는 자리를 인사팀과 먼저 찾고, 정해진 것은 팀에 일찍 알립니다.", "When things shrink, people come first. He looks with HR for seats in other markets or projects first, and tells the team early what has been decided."), flow, ["stabilize"], null),
    step(tx("미소의 한마디: 확장이 반가워서 잘하는 상담사를 새 채널로 다 옮겼더니, 원래 채널의 지표가 떨어졌어요. 새것을 열 때 가장 먼저 지킬 것은 지금 잘 돌아가는 것이에요.", "A word from Miso: Thrilled by an expansion, I moved all my best agents to the new channel, and the original channel's metrics dropped. When you open something new, the first thing to protect is what already runs well."), flow, ["stabilize"], null),
  ],
  checkpoint: [
    {
      id: "expand-q1",
      prompt: tx("고객사가 다음 달부터 채팅 채널을 더하자고 합니다. 민석이 가장 먼저 할 일은 무엇일까요?", "The client proposes adding a chat channel from next month. What does Minseok do first?"),
      options: [
        option("a", tx("경험 많은 상담사를 골라 채팅으로 먼저 옮긴다.", "Pick experienced agents and move them to chat first."), tx("합의와 계산 없이 사람을 빼면 기존 채널의 지표가 흔들리고 청구 근거도 없습니다.", "Taking people out with no agreement or sums shakes the existing channel and leaves nothing to bill against.")),
        option("b", tx("요청을 문서로 받고 인원과 비용의 영향을 계산한다.", "Get the request in writing, and work out people and cost.")),
        option("c", tx("성과를 인정받은 것이므로 그 자리에서 수락한다.", "Accept on the spot, as it recognizes the results."), tx("준비 기간과 인원을 모르고 수락하면 지키지 못할 날짜를 약속하게 됩니다.", "Accepting without knowing lead time and headcount promises a date that can't be kept.")),
      ],
      answer: "b",
      explanation: tx("확장은 요청을 문서로 받고, 영향을 계산해 계약 변경으로 합의한 뒤 시작합니다.", "An expansion starts after the request is in writing, the impact is worked out and a contract change is agreed."),
    },
    {
      id: "expand-q2",
      prompt: tx("새 채널을 여는 동안 기존 운영은 어떻게 볼까요?", "While the new channel opens, how is the existing operation watched?"),
      options: [
        option("a", tx("새 채널이 안정될 때까지 점검을 잠시 줄인다.", "Ease off the checks until the new channel settles."), tx("관심이 새 채널로 쏠릴 때 기존 운영이 흔들립니다. 원래 리듬을 지킵니다.", "The existing operation slips just when attention moves to the new channel. Keep the usual rhythm.")),
        option("b", tx("새 채널과 합쳐 하나의 지표로 본다.", "Merge it with the new channel into one set of metrics."), tx("합치면 어느 쪽에 문제가 있는지 보이지 않습니다. 따로 봅니다.", "Merged, you can't see which side has the problem. Read them separately.")),
        option("c", tx("원래 리듬으로 따로 보고, 빈자리를 먼저 채운다.", "Separately, on its usual rhythm, with the gaps filled first.")),
      ],
      answer: "c",
      explanation: tx("새로 연 부분과 기존 운영은 따로 보고, 사람을 옮긴 자리는 먼저 채웁니다.", "Read the new part and the existing operation separately, and fill the seats people moved from first."),
    },
  ],
  connection: { to: "renew", text: tx("계약 기간이 끝나 갑니다. 마지막은 재계약 또는 종료 단계입니다.", "The contract term is running out. The last stage is renewal or close.") },
};
