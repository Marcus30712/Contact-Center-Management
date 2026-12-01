import { tx, node, edge, step, option } from '../../agent-lifecycle/js/lessons/build.js';

// 매니저 첫걸음, lesson 5. Copy: docs/superpowers/specs/2026-12-01-om-course-copy-ko.md.
// Four stages run down one column, like the SME courses.
const wide = (n) => ({ ...n, hw: 76 });

const procedure = ["story", "match", "present", "followup"];
const flow = ["story", "match", "present", "followup", "story-match", "match-present", "present-followup"];

export default {
  id: "review",
  order: 5,
  title: tx("비즈니스 리뷰 발표", "Presenting the Business Review"),
  short: tx("비즈니스 리뷰", "Business review"),
  subtitle: tx("숫자를 읽어 주는 자리가 아니라, 무엇을 할지 합의하는 자리로 만듭니다.", "Make it a meeting that agrees what to do, not one that reads out numbers."),
  personaName: tx("민석", "Minseok"),
  procedure,
  diagram: {
    nodes: [
      wide(node("story", "이야기 정하기", 180, 36, "Set the story")),
      wide(node("match", "자료 맞추기", 180, 92, "Match the numbers")),
      wide(node("present", "발표하기", 180, 148, "Present")),
      wide(node("followup", "후속 조치", 180, 204, "Follow up")),
    ],
    edges: [edge("story", "match"), edge("match", "present"), edge("present", "followup")],
  },
  steps: [
    step(tx("이 레슨의 목적은 주간·월간·분기 비즈니스 리뷰(WBR·MBR·QBR)를 직접 발표하고, 미팅 뒤까지 마무리하는 것입니다. 부매니저 때는 자료를 준비했고, 이제는 민석이 발표합니다.", "This lesson is about presenting the weekly, monthly and quarterly business reviews (WBR, MBR, QBR) yourself, and closing them out after the meeting. As an assistant manager he prepared the material, and now Minseok presents."), flow, procedure, null),
    step(tx("이번 달 월간 리뷰에는 좋은 소식과 나쁜 소식이 함께 있습니다. 한국 마켓은 품질 점수가 올랐고, 일본 마켓은 서비스 레벨이 목표에 못 미쳤습니다.", "This month's review has good news and bad news together. The Korean market's quality score went up, and the Japanese market's service level fell short of target."), flow, [], null),
    step(tx("첫 단계는 이야기 정하기입니다. 지난 기간에 무슨 일이 있었고, 왜 그랬고, 다음에 무엇을 할지를 세 줄로 먼저 적습니다. 고객사에 요청할 것이 있으면 무엇을 언제까지 바라는지도 정해 둡니다.", "The first stage is setting the story. He first writes three lines: what happened last period, why, and what comes next. If there is something to ask of the client, he also decides what he wants and by when."), flow, ["story"], null),
    step(tx("둘째 단계는 자료 맞추기입니다. 수진 부매니저가 준비한 자료의 숫자가 고객사가 가진 숫자와 같은지 미팅 전에 맞춥니다. 나쁜 숫자는 뒤로 숨기지 않고, 원인과 조치와 함께 앞에 둡니다.", "The second stage is matching the numbers. Before the meeting he checks that the numbers in the material Sujin prepared match the ones the client holds. Bad numbers are not tucked away at the back, but put up front with the cause and the action."), flow, ["match"], null),
    step(tx("셋째 단계는 발표하기입니다. 민석이 전체를 발표하고, 마켓 상세 질문은 그 자리의 유키 팀장과 태오 팀장이 답합니다. 그 자리에서 답할 수 없는 질문은 추측하지 않고, 확인해 답할 날을 말합니다.", "The third stage is presenting. Minseok presents the whole review, and Yuki and Taeo, who are in the room, answer detailed market questions. For a question nobody can answer there, he doesn't guess, and gives the date he will come back with an answer."), flow, ["present"], null),
    step(tx("넷째 단계는 후속 조치입니다. 미팅이 끝난 날 결정된 것, 담당, 기한을 적어 고객사와 나눕니다. 남은 질문은 확인한 뒤 이메일이나 채팅으로 답하고, 다음 리뷰의 첫 장에서 지난 과제의 결과를 봅니다.", "The fourth stage is following up. The day the meeting ends he writes down decisions, owners and dates and shares them with the client. Open questions are checked and answered by email or chat, and the next review opens with the results of the last actions."), flow, ["followup"], null),
    step(tx("주간 리뷰는 이번 주의 운영, 월간은 추세와 과제, 분기는 계약과 다음 분기 계획을 봅니다. 자리마다 듣는 사람과 보는 깊이가 다르므로 같은 자료를 돌려쓰지 않습니다.", "The weekly review looks at this week's operations, the monthly at trends and actions, and the quarterly at the contract and next quarter's plan. The audience and the depth differ each time, so the same material is not reused."), flow, ["followup"], null),
    step(tx("미소의 한마디: 첫 분기 리뷰에서 저는 서른 장을 읽기만 했어요. 미팅이 끝나고 고객사가 물었죠. \"그래서 저희가 뭘 하면 되나요?\" 그 답을 첫 장에 두세요.", "A word from Miso: At my first quarterly review I simply read out thirty slides. Afterwards the client asked, \"So what do you need us to do?\" Put that answer on the first slide."), flow, ["followup"], null),
  ],
  checkpoint: [
    {
      id: "review-q1",
      prompt: tx("월간 리뷰에서 일본 마켓의 서비스 레벨이 목표에 못 미쳤다는 숫자를 보여야 합니다. 어떻게 넣을까요?", "The monthly review has to show that the Japanese market's service level fell short of target. How does he include it?"),
      options: [
        option("a", tx("좋은 숫자를 먼저 길게 보이고, 못 미친 숫자는 부록에 둔다.", "Show the good numbers at length first, and put the shortfall in the appendix."), tx("고객사는 이미 그 숫자를 알고 있습니다. 숨기면 나머지 자료의 신뢰도 함께 떨어집니다.", "The client already knows that number. Hiding it lowers trust in the rest of the material too.")),
        option("b", tx("원인과 조치, 다음 달 예상과 함께 자료 앞쪽에 넣어 둔다.", "Put it near the front with cause, action and next month's projection.")),
        option("c", tx("유키 팀장이 직접 설명하도록 그 장의 발표를 넘긴다.", "Hand that slide over to Yuki to explain in person."), tx("결과의 책임은 매니저에게 있습니다. 마켓 팀장은 상세 질문에 답하고, 발표는 매니저가 합니다.", "The result is the manager's to answer for. Market TLs answer detailed questions, and the manager presents.")),
      ],
      answer: "b",
      explanation: tx("나쁜 숫자는 원인·조치·예상과 함께 먼저 보입니다.", "Show a bad number first, with the cause, the action and the projection."),
    },
    {
      id: "review-q2",
      prompt: tx("리뷰 도중 고객사 임원이 미국 마켓의 재문의 원인을 물었는데, 민석과 태오 팀장 모두 정확한 숫자를 모릅니다. 어떻게 할까요?", "During the review a client executive asks why repeat contacts rose in the US market, and neither Minseok nor Taeo knows the exact numbers. What does he do?"),
      options: [
        option("a", tx("흐름이 끊기지 않게 짐작한 원인을 먼저 말한다.", "Give his best guess at the cause first to keep the meeting moving."), tx("짐작으로 한 답이 틀리면 고객사가 그 답으로 결정을 내려 더 큰 문제가 됩니다.", "If a guessed answer is wrong, the client decides on it and the problem grows.")),
        option("b", tx("준비한 범위 밖의 질문이라 다음 리뷰에서 다루자고 한다.", "Say it is outside what was prepared and offer to cover it at the next review."), tx("다음 리뷰까지 미루면 너무 늦습니다. 확인할 날을 정해 미팅 뒤에 답합니다.", "Waiting for the next review is too late. Set a date to check and answer after the meeting.")),
        option("c", tx("확인해 답할 날을 말하고, 미팅 뒤 이메일로 답한다.", "Give a date for the answer, and send it by email afterwards.")),
      ],
      answer: "c",
      explanation: tx("그 자리에서 답할 수 없는 질문은 추측하지 않고, 확인 뒤 정한 날에 답합니다.", "For a question you can't answer in the room, don't guess. Check and answer on the date you gave."),
    },
  ],
  connection: { to: "crisis", text: tx("리뷰는 정해진 날에 열리지만, 위기는 날을 정하지 않고 옵니다. 그때 매니저가 하는 일을 봅니다.", "Reviews happen on set days, but a crisis doesn't pick a day. Next, what the manager does then.") },
};
