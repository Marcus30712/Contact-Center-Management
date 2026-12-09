import { tx, node, edge, step, option } from '../../agent-lifecycle/js/lessons/build.js';

// 매니저 첫걸음, lesson 7. Copy: docs/superpowers/specs/2026-12-01-om-course-copy-ko.md.
// Four stages run down one column, like the SME courses.
const wide = (n) => ({ ...n, hw: 76 });

const procedure = ["need", "dates", "meeting", "track"];
const flow = ["need", "dates", "meeting", "track", "need-dates", "dates-meeting", "meeting-track"];

export default {
  id: "departments",
  order: 7,
  title: tx("유관부서장과 협업", "Working with Other Department Heads"),
  short: tx("부서 협업", "Departments"),
  subtitle: tx("인재영입, 교육개발, 인력관리, 인사와 같은 숫자를 보고 움직입니다.", "Look at the same numbers as Talent Acquisition, Training & Development, WFM and HR, and move together."),
  personaName: tx("민석", "Minseok"),
  procedure,
  diagram: {
    nodes: [
      wide(node("need", "필요 알리기", 180, 36, "State the need")),
      wide(node("dates", "일정 맞추기", 180, 92, "Line up dates")),
      wide(node("meeting", "정기 미팅", 180, 148, "Meet regularly")),
      wide(node("track", "과제 추적", 180, 204, "Track actions")),
    ],
    edges: [edge("need", "dates"), edge("dates", "meeting"), edge("meeting", "track")],
  },
  steps: [
    step(tx("이 레슨의 목적은 운영을 받치는 다른 부서의 장들과 일하는 방법을 아는 것입니다. 인재영입팀, 교육개발팀(교육·품질), 인력관리팀(WFM), 인사팀이 그 부서입니다.", "This lesson is about working with the heads of the departments that support operations. They are Talent Acquisition, Training & Development (training and quality), Workforce Management (WFM) and HR."), flow, procedure, null),
    step(tx("다음 분기에 상담사 20명(예시)을 더 뽑기로 했습니다. 그런데 인재영입팀은 다른 프로젝트 채용으로 바쁘고, 교육개발팀은 그 달에 강의실이 차 있습니다.", "It has been decided to hire 20 more agents (example) next quarter. But Talent Acquisition is busy hiring for another project, and Training & Development's rooms are full that month."), flow, [], null),
    step(tx("첫 단계는 필요 알리기입니다. 몇 명이, 어떤 언어와 역량으로, 언제까지 필요한지와 그 이유를 문서로 알립니다. 급하다고만 말하면 다른 부서는 무엇을 미뤄야 하는지 정할 수 없습니다.", "The first stage is stating the need. He sets out in writing how many people, with which languages and skills, by when, and why. If you only say it is urgent, the other department can't decide what to push back."), flow, ["need"], null),
    step(tx("둘째 단계는 일정 맞추기입니다. 채용 공고부터 실전 배치까지를 부서마다 한 줄씩 그려 서로 물리는 곳을 찾습니다. 안 되는 곳은 차수를 나누거나 날짜를 옮기는 식으로 함께 답을 찾습니다.", "The second stage is lining up dates. He draws one line per department from the job posting to Go Live and finds where they clash. Where it doesn't fit, they find an answer together, such as splitting the intake or moving a date."), flow, ["dates"], null),
    step(tx("셋째 단계는 정기 미팅입니다. 부서장들과 주간이나 격주(예시)로 만나 채용 진행, 교육 수료율, 예측 정확도, 품질 추세를 같은 표로 봅니다. 문제가 생겼을 때만 찾는 사이가 되지 않게 합니다.", "The third stage is meeting regularly. He meets the department heads weekly or every two weeks (example) to look at hiring progress, training pass rates, forecast accuracy and quality trends in one table. They shouldn't be people he only looks for when something goes wrong."), flow, ["meeting"], null),
    step(tx("넷째 단계는 과제 추적입니다. 미팅에서 정한 과제는 담당과 기한을 한 시트에 적고 다음 미팅에서 먼저 확인합니다. 부서끼리 풀리지 않는 일은 근거를 정리해 회사의 상사에게 올립니다.", "The fourth stage is tracking actions. Actions agreed in the meeting go into one sheet with an owner and a date, and are checked first at the next meeting. What the departments can't settle between them, he takes to his boss at the company with the evidence."), flow, ["track"], null),
    step(tx("다른 부서는 민석의 지시를 받는 사람이 아니라 각자의 목표를 가진 동료입니다. 운영의 숫자가 그 부서의 목표와 어떻게 이어지는지 보여 줄 때 함께 움직입니다.", "Other departments don't take instructions from Minseok; they are colleagues with goals of their own. They move with him when he shows how the operation's numbers connect to their goals."), flow, ["track"], null),
    step(tx("미소의 한마디: 채용이 늦다고 인재영입팀을 탓했는데, 알고 보니 제가 필요한 날을 늦게 알려 줬더라고요. 부탁은 일찍, 숫자와 날짜로 하세요.", "A word from Miso: I blamed Talent Acquisition for slow hiring, and then found I had told them late when I needed people. Ask early, with numbers and dates."), flow, ["track"], null),
  ],
  checkpoint: [
    {
      id: "departments-q1",
      prompt: tx("다음 분기에 20명(예시)이 필요한데, 인재영입팀장이 그 일정으로는 어렵다고 합니다. 어떻게 할까요?", "He needs 20 people (example) next quarter, and the head of Talent Acquisition says that timeline won't work. What does he do?"),
      options: [
        option("a", tx("고객사와 한 약속이라고 말하고 일정대로 해 달라고 다시 요청한다.", "Say it was promised to the client and ask again for the same timeline."), tx("같은 요청을 되풀이해도 인재영입팀의 사정은 바뀌지 않습니다. 물리는 곳을 함께 찾아야 합니다.", "Repeating the request doesn't change Talent Acquisition's situation. You have to find the clash together.")),
        option("b", tx("회사의 상사에게 바로 올려 인재영입팀의 우선순위를 바꾸게 한다.", "Take it straight to his boss to have Talent Acquisition's priorities changed."), tx("부서끼리 먼저 답을 찾고, 그래도 풀리지 않을 때 근거와 함께 올립니다.", "Look for an answer between departments first, and escalate with evidence only if that fails.")),
        option("c", tx("일정을 나란히 놓고, 차수를 나누는 방법을 함께 찾는다.", "Lay the dates side by side and look at splitting the intake.")),
      ],
      answer: "c",
      explanation: tx("부서마다의 일정을 한자리에 놓고, 물리는 곳을 함께 풉니다.", "Put each department's dates in one place and work out the clash together."),
    },
    {
      id: "departments-q2",
      prompt: tx("다른 부서에 일을 요청할 때 가장 알맞은 방법은 무엇일까요?", "What is the best way to ask another department for work?"),
      options: [
        option("a", tx("인원, 조건, 날짜와 이유를 문서로 알린다.", "Give headcount, conditions, dates and the reason in writing.")),
        option("b", tx("급한 정도를 강조해 메신저로 먼저 알린다.", "Stress how urgent it is and send a chat message first."), tx("급하다는 말만으로는 무엇을 언제까지 해야 하는지, 무엇을 미뤄야 하는지 알 수 없습니다.", "\"Urgent\" alone doesn't say what is needed by when, or what should be pushed back.")),
        option("c", tx("정기 미팅 날까지 기다렸다가 한꺼번에 말한다.", "Wait for the regular meeting and raise everything at once."), tx("기다리는 동안 준비할 시간이 줄어듭니다. 알게 된 날 문서로 알리고 미팅에서 맞춥니다.", "Waiting cuts their time to prepare. Tell them in writing the day you know, and align at the meeting.")),
      ],
      answer: "a",
      explanation: tx("무엇이, 언제까지, 왜 필요한지를 숫자와 날짜로 일찍 알립니다.", "Say early what is needed, by when and why, in numbers and dates."),
    },
  ],
  connection: { to: "succession", text: tx("마지막은 사람입니다. 부매니저와 팀장을 기르고, 민석의 다음을 준비하는 일을 봅니다.", "Last comes people. Next, developing your AM and TLs, and preparing what comes after Minseok.") },
};
