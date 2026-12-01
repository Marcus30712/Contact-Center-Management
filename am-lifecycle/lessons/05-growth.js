import { tx, node, edge, step, option } from '../../agent-lifecycle/js/lessons/build.js';

// 팀장 라이프사이클, lesson 5. Copy: docs/superpowers/specs/2026-12-02-am-lifecycle-copy-ko.md.
// Four stages run down one column, like the SME courses.
const wide = (n) => ({ ...n, hw: 76 });

const procedure = ["wish", "beyond", "lookback", "record"];
const flow = ["wish", "beyond", "lookback", "record", "wish-beyond", "beyond-lookback", "lookback-record"];

export default {
  id: "growth",
  order: 5,
  title: tx("성장", "Growth"),
  short: tx("성장", "Growth"),
  subtitle: tx("자기 팀 밖의 일을 조금씩 맡겨, 더 넓게 보게 합니다.", "Hand over work outside the team a little at a time, so the view gets wider."),
  personaName: tx("민석", "Minseok"),
  procedure,
  diagram: {
    nodes: [
      wide(node("wish", "바람 듣기", 180, 36, "Hear the wish")),
      wide(node("beyond", "팀 밖의 일 맡기기", 180, 92, "Work beyond the team")),
      wide(node("lookback", "돌아보기", 180, 148, "Look back")),
      wide(node("record", "기록 남기기", 180, 204, "Keep a record")),
    ],
    edges: [edge("wish", "beyond"), edge("beyond", "lookback"), edge("lookback", "record")],
  },
  steps: [
    step(tx("이 단계의 목적은 자리를 잡은 팀장에게 자기 팀 밖의 일을 맡겨 선임 팀장으로 키우는 것입니다.", "This stage is about developing a settled TL into a senior TL by handing over work outside his own team."), flow, procedure, null),
    step(tx("태오가 팀장이 된 지 1년(예시)이 넘었습니다. 팀은 안정적이고, 태오는 1:1에서 \"요즘은 매주가 비슷합니다\"라고 말합니다.", "Taeo has been a TL for over a year (Example). The team is steady, and in a one-on-one he says, \"Every week feels the same these days.\""), flow, [], null),
    step(tx("첫 단계는 바람 듣기입니다. 태오가 다음에 무엇을 해 보고 싶은지 묻습니다. 부매니저를 바라는지, 교육이나 품질 쪽을 바라는지, 지금 자리에 만족하는지에 따라 맡길 일이 달라집니다.", "The first stage is hearing the wish. Minseok asks what Taeo would like to try next. The work to hand over differs depending on whether he wants to be an assistant manager, move toward training or quality, or is happy where he is."), flow, ["wish"], null),
    step(tx("둘째 단계는 팀 밖의 일 맡기기입니다. 다른 마켓 팀장의 휴가 백업, 신임 팀장의 짝, 비즈니스 리뷰 자료의 한 부분처럼 팀 밖을 보게 하는 일을 하나씩 맡깁니다. 한 번에 하나만 맡겨 자기 팀이 흔들리지 않게 합니다.", "The second stage is work beyond the team. He hands over, one at a time, work that looks outside the team: leave cover for another market's TL, pairing with a new TL, or one part of the business review material. One at a time keeps his own team steady."), flow, ["beyond"], null),
    step(tx("셋째 단계는 돌아보기입니다. 맡긴 일이 끝나면 무엇을 배웠고 무엇이 어려웠는지 함께 봅니다. 수진 팀장처럼 먼저 해 본 선임에게서 듣는 자리도 만들어 줍니다.", "The third stage is looking back. When a piece of work ends they look at what he learned and what was hard. Minseok also sets up time to hear from a senior who did it first, like Sujin."), flow, ["lookback"], null),
    step(tx("넷째 단계는 기록 남기기입니다. 맡긴 일과 결과를 적어 둡니다. 이 기록이 다음 자리를 추천할 때 근거가 되고, 태오 본인에게는 자기 이력이 됩니다.", "The fourth stage is keeping a record. He writes down the work handed over and the results. That record is the evidence when recommending the next role, and for Taeo it is his own history."), flow, ["record"], null),
    step(tx("일을 더 맡기는 것이 보상 없는 추가 업무가 되지 않게 합니다. 왜 이 일을 맡기는지 말하고, 줄여 줄 수 있는 일은 줄여 줍니다.", "More work must not become extra work without reward. He says why this work is being handed over, and takes away what can be taken away."), flow, ["record"], null),
    step(tx("미소의 한마디: 가장 잘하던 팀장이 조용히 다른 회사로 갔어요. 떠나면서 \"여기서는 더 배울 게 안 보였어요\"라고 했죠. 잘하는 사람일수록 다음을 먼저 물어보세요.", "A word from Miso: My best TL quietly left for another company. On the way out they said, \"I couldn't see anything more to learn here.\" The better someone is, the sooner you should ask what comes next."), flow, ["record"], null),
  ],
  checkpoint: [
    {
      id: "growth-q1",
      prompt: tx("팀이 안정된 태오가 \"요즘은 매주가 비슷합니다\"라고 말합니다. 민석은 어떻게 할까요?", "Taeo, whose team is steady, says, \"Every week feels the same these days.\" What does Minseok do?"),
      options: [
        option("a", tx("안정된 것은 좋은 일이라며 지금처럼 하자고 한다.", "Say steady is good and suggest carrying on as now."), tx("배울 것이 없다는 신호를 넘기면, 잘하는 사람부터 조용히 떠납니다.", "Miss the sign that there is nothing left to learn, and the good ones leave quietly first.")),
        option("b", tx("바로 부매니저 후보로 올리겠다고 약속한다.", "Promise to put him forward as an AM candidate right away."), tx("본인이 무엇을 바라는지 듣기 전이고, 지키지 못할 수 있는 약속입니다.", "He hasn't yet heard what Taeo wants, and it is a promise that may not be kept.")),
        option("c", tx("다음에 해 보고 싶은 일을 묻고, 팀 밖의 일을 하나 맡긴다.", "Ask what he'd like to try next, and hand over one piece of work beyond the team.")),
      ],
      answer: "c",
      explanation: tx("바람을 먼저 듣고, 그 방향으로 팀 밖의 일을 하나씩 맡깁니다.", "Hear the wish first, then hand over work beyond the team in that direction, one piece at a time."),
    },
    {
      id: "growth-q2",
      prompt: tx("태오에게 신임 팀장의 짝을 맡기려 합니다. 어떻게 맡기는 것이 좋을까요?", "He wants Taeo to pair with a new TL. What is the best way to hand it over?"),
      options: [
        option("a", tx("맡기는 이유를 말하고, 다른 일은 줄여 준다.", "Say why, and take other work away.")),
        option("b", tx("리뷰 자료와 휴가 백업도 함께 맡겨 빨리 키운다.", "Add review material and leave cover too, to develop him faster."), tx("한꺼번에 맡기면 자기 팀이 흔들립니다. 한 번에 하나씩 맡깁니다.", "Everything at once shakes his own team. Hand over one thing at a time.")),
        option("c", tx("선임이라면 당연한 일이므로 따로 설명하지 않는다.", "Give no explanation, as it is what a senior is expected to do."), tx("이유를 모르면 성장의 기회가 아니라 추가 업무로 느낍니다.", "Without the reason it feels like extra work, not a chance to grow.")),
      ],
      answer: "a",
      explanation: tx("왜 맡기는지 말하고, 한 번에 하나씩, 부담은 덜어 주며 맡깁니다.", "Say why, hand over one thing at a time, and lighten the load as you do."),
    },
  ],
  connection: { to: "next", text: tx("태오에게 다음 자리가 다가옵니다. 마지막은 다음 자리로 보내는 단계입니다.", "A next role is coming up for Taeo. The last stage is sending him on to it.") },
};
