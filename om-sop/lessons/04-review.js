import { tx, node, edge, step, option } from '../../agent-lifecycle/js/lessons/build.js';

// 매니저 SOP 라이브러리, lesson 4. Copy: docs/superpowers/specs/2026-12-01-om-sop-copy-ko.md.
// Four stages run down one column, like the SME courses.
const wide = (n) => ({ ...n, hw: 76 });

const procedure = ["check", "share", "present", "followup"];
const flow = ["check", "share", "present", "followup", "check-share", "share-present", "present-followup"];

export default {
  id: "review",
  order: 4,
  title: tx("비즈니스 리뷰 운영", "Running the Business Review"),
  short: tx("리뷰 운영", "Review"),
  subtitle: tx("자료 확인부터 후속 조치까지, 리뷰마다 같은 순서로 합니다.", "From checking the material to follow-up, in the same order for every review."),
  roles: tx("부매니저 → 매니저 → 고객사", "AM → Manager → Client"),
  personaName: tx("민석", "Minseok"),
  procedure,
  diagram: {
    nodes: [
      wide(node("check", "자료 확인", 180, 36, "Check the material")),
      wide(node("share", "사전 공유", 180, 92, "Share ahead")),
      wide(node("present", "발표와 기록", 180, 148, "Present and note")),
      wide(node("followup", "후속 조치", 180, 204, "Follow up")),
    ],
    edges: [edge("check", "share"), edge("share", "present"), edge("present", "followup")],
  },
  steps: [
    step(tx("이 절차의 목적은 주간·월간·분기 비즈니스 리뷰를 같은 순서로 준비하고 발표하고 마무리하는 것입니다. 자료 준비는 부매니저 SOP에서 이어집니다.", "This procedure exists to prepare, present and close out the weekly, monthly and quarterly business reviews in the same order. Preparing the material continues from the AM SOP."), flow, procedure, null),
    step(tx("첫 단계는 자료 확인입니다. 민석은 리뷰 이틀 전(예시)까지 수진 부매니저에게서 자료를 받습니다. 숫자가 고객사 숫자와 같은지, 지난 과제의 결과가 첫 장에 있는지, 나쁜 숫자에 원인과 조치가 붙어 있는지 봅니다.", "The first stage is checking the material. Two days before the review (Example), Minseok gets the material from Sujin. He checks that the numbers match the client's, that the results of past actions are on the first slide, and that bad numbers carry a cause and an action."), flow, ["check"], null),
    step(tx("둘째 단계는 사전 공유입니다. 리뷰 하루 전(예시)에 자료와 의제를 고객사 담당자에게 보냅니다. 놀랄 만한 소식은 리뷰 자리에서 처음 듣지 않게 미리 알립니다.", "The second stage is sharing ahead. One day before the review (Example), he sends the material and the agenda to the client contact. Surprising news is told in advance so the review is not where they first hear it."), flow, ["share"], null),
    step(tx("셋째 단계는 발표와 기록입니다. 민석이 발표하고 마켓 상세 질문은 마켓 팀장이 답합니다. 수진 부매니저는 결정된 것, 과제, 그 자리에서 답하지 못한 질문을 적습니다.", "The third stage is presenting and noting. Minseok presents, and market TLs answer detailed market questions. Sujin writes down decisions, actions and questions nobody could answer in the room."), flow, ["present"], null),
    step(tx("고객사가 일본 마켓의 채팅 만족도를 묻는데 유키 팀장도 숫자를 모른다면, 민석은 추측하지 않고 답할 날을 말합니다. 수진 부매니저는 그 질문을 담당과 기한과 함께 적어 둡니다.", "If the client asks about chat satisfaction in the Japanese market and Yuki doesn't know the number either, Minseok doesn't guess and gives a date for the answer. Sujin notes the question with an owner and a date."), flow, ["present"], null),
    step(tx("넷째 단계는 후속 조치입니다. 리뷰가 끝난 날 결정, 과제, 담당, 기한을 고객사에 보냅니다. 남은 질문은 약속한 날까지 이메일이나 채팅으로 답합니다.", "The fourth stage is following up. The day the review ends, he sends the client the decisions, actions, owners and dates. Open questions are answered by email or chat by the promised date."), flow, ["followup"], null),
    step(tx("과제 목록은 한곳에서 관리하고, 다음 리뷰의 첫 장으로 씁니다. 분기 리뷰에는 지난 분기 과제의 완료율과 계약에 영향을 주는 변경을 함께 넣습니다.", "The action list is kept in one place and becomes the first slide of the next review. The quarterly review also includes last quarter's completion rate and any change that affects the contract."), flow, ["followup"], null),
    step(tx("미소의 한마디: 리뷰에서 처음 나쁜 소식을 꺼냈더니 한 시간 내내 그 얘기만 했어요. 전날 미리 알렸다면 그 시간에 해결책을 이야기했을 거예요.", "A word from Miso: I once raised bad news for the first time in the review, and we spent the whole hour on it. Had I told them the day before, we would have spent that hour on the fix."), flow, ["followup"], null),
  ],
  checkpoint: [
    {
      id: "review-q1",
      prompt: tx("이번 월간 리뷰에 고객사가 놀랄 만한 나쁜 숫자가 있습니다. 언제 알릴까요?", "This monthly review holds a bad number that will surprise the client. When does he tell them?"),
      options: [
        option("a", tx("리뷰 자리에서 자료와 함께 처음 보여 준다.", "Show it for the first time in the review, with the material."), tx("리뷰에서 처음 들으면 그 숫자에 시간을 다 쓰고, 해결책을 이야기하지 못합니다.", "Hearing it first in the review uses up the time on that number, with none left for the fix.")),
        option("b", tx("리뷰 전에 원인, 조치와 함께 미리 알린다.", "Before the review, with the cause and the action.")),
        option("c", tx("다음 달에 회복된 숫자와 함께 묶어서 알린다.", "Next month, bundled with the recovered number."), tx("한 달을 미루면 고객사가 다른 길로 먼저 알게 되고 신뢰를 잃습니다.", "Waiting a month lets the client find out another way, and costs trust.")),
      ],
      answer: "b",
      explanation: tx("놀랄 만한 소식은 리뷰 전에 미리 알려, 리뷰에서는 해결책을 이야기합니다.", "Tell surprising news before the review, so the review can be about the fix."),
    },
    {
      id: "review-q2",
      prompt: tx("리뷰가 끝났습니다. 그날 안에 해야 할 일은 무엇일까요?", "The review is over. What must be done the same day?"),
      options: [
        option("a", tx("다음 리뷰 자료의 양식을 미리 만들어 둔다.", "Build the template for the next review's material in advance."), tx("양식보다 먼저, 오늘 정한 것을 고객사와 같은 내용으로 맞춰 두어야 합니다.", "Before a template, what was agreed today has to be matched with the client in the same words.")),
        option("b", tx("팀장들과 발표가 어땠는지 돌아보는 시간을 갖는다.", "Take time with the TLs to look back on how the presentation went."), tx("돌아보기도 좋지만, 결정과 과제를 그날 보내지 않으면 서로 다르게 기억합니다.", "Looking back is good, but if decisions and actions aren't sent that day, each side remembers them differently.")),
        option("c", tx("결정, 과제, 담당, 기한을 고객사에 보낸다.", "Send the client the decisions, actions, owners and dates.")),
      ],
      answer: "c",
      explanation: tx("리뷰가 끝난 날 결정과 과제를 담당·기한과 함께 고객사에 보냅니다.", "The day the review ends, send the client the decisions and actions with owners and dates."),
    },
  ],
  connection: { to: "change", text: tx("리뷰에서 범위나 인원을 바꾸자는 이야기가 나오기도 합니다. 다음은 계약 변경 요청 절차입니다.", "A review sometimes raises a change in scope or headcount. Next is the contract change request.") },
};
