import { tx, node, edge, step, option } from '../../agent-lifecycle/js/lessons/build.js';

// 매니저 첫걸음, lesson 1. Copy: docs/superpowers/specs/2026-12-01-om-course-copy-ko.md.
// Four stages run down one column, like the SME courses.
const wide = (n) => ({ ...n, hw: 76 });

const procedure = ["role", "handover", "client", "plan"];
const flow = ["role", "handover", "client", "plan", "role-handover", "handover-client", "client-plan"];

export default {
  id: "firstweek",
  order: 1,
  title: tx("첫 주: 프로젝트 전체를 책임지는 자리", "First Week: Owning the Whole Project"),
  short: tx("첫 주", "First week"),
  subtitle: tx("돕던 자리에서 결정하고 책임지는 자리로 옮깁니다.", "Move from the seat that helps to the seat that decides and answers for it."),
  personaName: tx("민석", "Minseok"),
  procedure,
  diagram: {
    nodes: [
      wide(node("role", "자리 알기", 180, 36, "Know the role")),
      wide(node("handover", "인수인계 받기", 180, 92, "Take the handover")),
      wide(node("client", "고객사 만나기", 180, 148, "Meet the client")),
      wide(node("plan", "첫 석 달 정하기", 180, 204, "Plan three months")),
    ],
    edges: [edge("role", "handover"), edge("handover", "client"), edge("client", "plan")],
  },
  steps: [
    step(tx("이 레슨의 목적은 매니저가 된 첫 주에 무엇이 달라지는지 알고, 첫 석 달에 볼 것을 정하는 것입니다. 이 강의는 민석의 처음 몇 달을 따라갑니다.", "This lesson is about what changes in your first week as a manager, and deciding what to look at in your first three months. The course follows Minseok through his first few months."), flow, procedure, null),
    step(tx("민석은 부매니저로 정은 매니저를 도왔고, 이번 주부터 이 프로젝트의 매니저가 되었습니다. 정은은 새 프로젝트로 옮기고, 한국 마켓의 수진 팀장이 부매니저로 승진해 민석의 자리를 이어받았습니다.", "Minseok supported Jeongeun as her assistant manager, and this week he became the manager of this project. Jeongeun is moving to a new project, and Sujin, the Korean market's TL, has been promoted to assistant manager in his place."), flow, [], null),
    step(tx("첫 단계는 자리 알기입니다. 부매니저는 숫자를 준비하고 매니저의 확인을 받았지만, 매니저는 그 숫자로 결정하고 고객사와 회사에 책임을 집니다. 손익, 인력 계획, 위기 관리, 계약과 SLA가 이제 민석의 일입니다.", "The first stage is knowing the role. An assistant manager prepares the numbers and gets the manager's sign-off, but a manager decides with those numbers and answers to the client and the company. P&L, staffing plans, crisis management, the contract and the SLA are now Minseok's."), flow, ["role"], null),
    step(tx("둘째 단계는 인수인계 받기입니다. 정은에게서 계약서와 SLA, 최근 손익 보고, 진행 중인 고객사 요청, 걸려 있는 위험을 문서로 받습니다. 말로만 들은 것은 받은 날 적어서 정은에게 다시 확인합니다.", "The second stage is taking the handover. From Jeongeun he gets, in writing, the contract and SLA, recent P&L reports, open client requests and known risks. Anything he only heard, he writes down the same day and confirms with Jeongeun."), flow, ["handover"], null),
    step(tx("셋째 단계는 고객사 만나기입니다. 첫 주 안에 고객사 담당자와 따로 만나, 지금 만족하는 것과 아쉬운 것을 먼저 듣습니다. 새 약속은 하지 않고, 들은 것을 정리해 다음 미팅에서 답하겠다고 말합니다.", "The third stage is meeting the client. Within the first week he meets the client contact one-on-one and first listens to what they are happy with and what falls short. He makes no new promises, and says he'll sort out what he heard and answer at the next meeting."), flow, ["client"], null),
    step(tx("넷째 단계는 첫 석 달 정하기입니다. 첫 달은 듣고 읽고, 둘째 달은 고칠 것을 한두 가지 고르고, 셋째 달에 결과를 보입니다(예시). 이 계획을 회사의 상사와 수진 부매니저에게 나눕니다.", "The fourth stage is planning three months. Month one is for listening and reading, month two for choosing one or two things to fix, and month three for showing results (Example). He shares this plan with his boss at the company and with Sujin."), flow, ["plan"], null),
    step(tx("부매니저 때 하던 일을 계속 붙들고 싶어집니다. 팀장 관리와 숫자 준비는 수진 부매니저에게 맡기고, 민석은 그 결과로 결정하는 데 시간을 씁니다.", "It's tempting to hold on to the assistant manager's work. He leaves managing the TLs and preparing the numbers to Sujin, and spends his time deciding with the results."), flow, ["plan"], null),
    step(tx("미소의 한마디: 저는 매니저가 된 첫 달에 뭔가 보여 주려고 여러 가지를 한꺼번에 바꿨어요. 먼저 듣고 계약서부터 읽었다면, 절반은 바꾸지 않았을 거예요.", "A word from Miso: In my first month as a manager I changed several things at once to prove myself. If I had listened first and read the contract, I wouldn't have changed half of them."), flow, ["plan"], null),
  ],
  checkpoint: [
    {
      id: "firstweek-q1",
      prompt: tx("매니저 첫 주, 고객사 담당자가 첫 만남에서 \"다음 달부터 주말 채팅 상담도 열 수 있나요?\"라고 묻습니다. 어떻게 할까요?", "In Minseok's first week as manager, the client contact asks at their first meeting, \"Can you open weekend chat support from next month?\" What does he do?"),
      options: [
        option("a", tx("첫인상을 생각해 그 자리에서 바로 가능하다고 답한다.", "With first impressions in mind, say on the spot that it can be done."), tx("인원과 비용, 계약 변경이 걸린 일을 확인 없이 약속하면 지키지 못할 수 있습니다.", "Promising something that touches headcount, cost and the contract without checking may be a promise you can't keep.")),
        option("b", tx("계약에 없는 일이라 어렵다고 바로 거절한다.", "Turn it down right away because it isn't in the contract."), tx("확인 없이 거절하면 고객사가 필요한 것을 놓치고, 서비스를 넓힐 기회도 잃습니다.", "Refusing without checking misses what the client needs, and a chance to widen the service.")),
        option("c", tx("이유를 듣고, 확인해 정한 날에 답하겠다고 말한다.", "Ask why they need it, check, and answer by a set date.")),
      ],
      answer: "c",
      explanation: tx("첫 만남에서는 듣고, 인원·비용·계약을 확인한 뒤 정한 날에 답합니다.", "At a first meeting, listen, then check headcount, cost and the contract and answer on a set date."),
    },
    {
      id: "firstweek-q2",
      prompt: tx("매니저가 되면서 민석의 일에서 가장 크게 달라지는 것은 무엇일까요?", "What changes most in Minseok's work when he becomes a manager?"),
      options: [
        option("a", tx("준비된 숫자로 결정하고 고객사와 회사에 책임을 진다.", "He decides with the prepared numbers and answers to the client and company.")),
        option("b", tx("마켓 팀장들의 주간 보고를 더 꼼꼼히 직접 고친다.", "He edits the market TLs' weekly reports more closely himself."), tx("팀장 관리와 보고 점검은 부매니저에게 맡기고, 매니저는 그 결과로 결정합니다.", "Managing TLs and checking reports is left to the AM. The manager decides with the results.")),
        option("c", tx("비즈니스 리뷰 자료의 숫자를 처음부터 직접 만든다.", "He builds the business review numbers himself from scratch."), tx("자료와 숫자 준비는 부매니저의 일입니다. 매니저는 확인하고 발표합니다.", "Preparing the material and numbers is the AM's job. The manager checks and presents them.")),
      ],
      answer: "a",
      explanation: tx("매니저는 손익·인력·계약·위기에 대해 결정하고, 고객사와 회사에 책임을 집니다.", "A manager decides on P&L, staffing, the contract and crises, and answers to the client and the company."),
    },
  ],
  connection: { to: "pnl", text: tx("책임지는 것 가운데 가장 낯선 것이 손익입니다. 손익 보고를 어떻게 읽는지 봅니다.", "Of everything he now owns, P&L is the least familiar. Next, how to read a P&L report.") },
};
