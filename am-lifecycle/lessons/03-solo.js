import { tx, node, edge, step, option } from '../../agent-lifecycle/js/lessons/build.js';

// 팀장 라이프사이클, lesson 3. Copy: docs/superpowers/specs/2026-12-02-am-lifecycle-copy-ko.md.
// Four stages run down one column, like the SME courses.
const wide = (n) => ({ ...n, hw: 76 });

const procedure = ["scope", "results", "signals", "widen"];
const flow = ["scope", "results", "signals", "widen", "scope-results", "results-signals", "signals-widen"];

export default {
  id: "solo",
  order: 3,
  title: tx("홀로 서기", "Standing Alone"),
  short: tx("홀로 서기", "Standing alone"),
  subtitle: tx("손을 떼는 때와 다시 들어가는 때를 미리 정합니다.", "Agree in advance when you step back and when you step in again."),
  personaName: tx("민석", "Minseok"),
  procedure,
  diagram: {
    nodes: [
      wide(node("scope", "맡길 범위 정하기", 180, 36, "Set the scope")),
      wide(node("results", "결과로 보기", 180, 92, "Read results")),
      wide(node("signals", "들어갈 신호 정하기", 180, 148, "Agree the signals")),
      wide(node("widen", "범위 넓히기", 180, 204, "Widen the scope")),
    ],
    edges: [edge("scope", "results"), edge("results", "signals"), edge("signals", "widen")],
  },
  steps: [
    step(tx("이 단계의 목적은 팀장이 혼자 팀을 이끌도록 맡기는 범위를 넓히고, 부매니저는 결과로 보는 것입니다.", "This stage is about widening what the TL runs alone, while the assistant manager reads the results."), flow, procedure, null),
    step(tx("태오는 이제 코칭과 보고를 혼자 합니다. 그런데 민석은 여전히 태오의 보고를 한 줄씩 고치고, 태오는 작은 일도 민석에게 먼저 묻습니다.", "Taeo now coaches and reports on his own. But Minseok still edits his reports line by line, and Taeo still asks him first about small things."), flow, [], null),
    step(tx("첫 단계는 맡길 범위 정하기입니다. 태오가 혼자 정하는 일, 정한 뒤 알리는 일, 먼저 묻는 일을 나눠 적습니다. 스케줄 조정은 혼자, 팀원 징계 요청은 먼저 묻는 식입니다(예시).", "The first stage is setting the scope. They write down what Taeo decides alone, what he decides and then reports, and what he asks first. Schedule changes are his alone, and a disciplinary request is asked first (Example)."), flow, ["scope"], null),
    step(tx("둘째 단계는 결과로 보기입니다. 과정은 태오에게 맡기고, 민석은 주간 지표와 조치의 결과를 봅니다. 보고의 문장을 고치는 대신 빠진 것이 있는지만 묻습니다.", "The second stage is reading results. The process is left to Taeo, and Minseok looks at the weekly metrics and the results of actions. Instead of rewriting a report's sentences, he only asks whether anything is missing."), flow, ["results"], null),
    step(tx("셋째 단계는 들어갈 신호 정하기입니다. 지표가 정한 기간(예시: 3주) 연속 내려가거나, 퇴사나 고객사 불만이 겹치면 민석이 다시 들어갑니다. 이 신호를 태오와 미리 정해 두면 들어가도 간섭이 아니라 약속이 됩니다.", "The third stage is agreeing the signals. If metrics fall for a set period in a row (Example: 3 weeks), or resignations and client complaints pile up, Minseok steps in again. Agreed in advance with Taeo, stepping in is a kept promise rather than interference."), flow, ["signals"], null),
    step(tx("태오가 물어 올 때 민석은 답을 주기 전에 \"어떻게 하려고 했어요?\"라고 먼저 묻습니다. 태오의 답이 맞으면 그대로 하게 합니다.", "When Taeo asks him something, Minseok asks what he was going to do before answering. If Taeo's answer is right, he lets him go ahead."), flow, ["signals"], null),
    step(tx("넷째 단계는 범위 넓히기입니다. 한 달(예시)마다 먼저 묻는 일 가운데 혼자 정해도 되는 일을 옮깁니다. 범위가 넓어지는 속도가 태오가 자란 속도입니다.", "The fourth stage is widening the scope. Every month (Example) something moves from \"ask first\" to \"decide alone.\" How fast the scope widens is how fast Taeo has grown."), flow, ["widen"], null),
    step(tx("미소의 한마디: 꼼꼼히 봐 주는 게 돕는 거라고 생각했어요. 알고 보니 그 팀장은 제 수정을 기다리느라 스스로 판단하지 않고 있었죠. 맡겼으면 결과로 보세요.", "A word from Miso: I thought checking everything closely was helping. It turned out that TL had stopped judging for themselves while waiting for my edits. Once you hand it over, read the results."), flow, ["widen"], null),
  ],
  checkpoint: [
    {
      id: "solo-q1",
      prompt: tx("태오가 스케줄 조정처럼 혼자 정하기로 한 일을 또 물어 옵니다. 민석은 어떻게 할까요?", "Taeo again asks about something he was to decide alone, like a schedule change. What does Minseok do?"),
      options: [
        option("a", tx("어떻게 하려 했는지 묻고 그대로 하게 한다.", "Ask what he was going to do, and let him go ahead.")),
        option("b", tx("빨리 끝나도록 민석이 답을 바로 알려 준다.", "Give him the answer right away to get it done quickly."), tx("답을 주면 다음에도 묻습니다. 스스로 판단해 보게 해야 범위가 넓어집니다.", "Give the answer and he'll ask again. The scope widens only when he judges for himself.")),
        option("c", tx("혼자 정하기로 한 일이라며 돌려보낸다.", "Send him back, as it was his to decide alone."), tx("돌려보내기만 하면 왜 망설였는지 알 수 없습니다. 생각을 먼저 들어 봅니다.", "Just sending him back doesn't show why he hesitated. Hear his thinking first.")),
      ],
      answer: "a",
      explanation: tx("답을 주기 전에 본인의 판단을 묻습니다. 맞으면 그대로 하게 해 자신감을 쌓습니다.", "Ask for his own judgment before answering. If it is right, let him go ahead and build confidence."),
    },
    {
      id: "solo-q2",
      prompt: tx("맡긴 뒤 민석이 다시 들어가는 때는 언제일까요?", "After handing over, when does Minseok step in again?"),
      options: [
        option("a", tx("보고서의 문장이 마음에 들지 않을 때.", "When he doesn't like the wording of a report."), tx("문장은 태오의 방식입니다. 빠진 내용이 없으면 고치지 않습니다.", "The wording is Taeo's way. If nothing is missing, it isn't edited.")),
        option("b", tx("미리 정한 신호가 나타났을 때.", "When a signal agreed in advance shows up.")),
        option("c", tx("지표가 하루 내려갔을 때.", "When a metric drops for one day."), tx("하루의 숫자는 흔들립니다. 정한 기간 이어지는지를 봅니다.", "One day's number wobbles. Look at whether it lasts the agreed period.")),
      ],
      answer: "b",
      explanation: tx("들어갈 신호를 미리 정해 두고, 그 신호가 나타나면 약속대로 들어갑니다.", "Agree the signals in advance, and step in as promised when one shows up."),
    },
  ],
  connection: { to: "performance", text: tx("맡긴 뒤에 신호가 나타나면 어떻게 할까요. 다음은 팀장의 성과 관리입니다.", "What happens when a signal shows up after the handover? Next is managing a TL's performance.") },
};
