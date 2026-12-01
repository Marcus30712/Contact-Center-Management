import { tx, node, edge, step, option } from '../../agent-lifecycle/js/lessons/build.js';

// 프로젝트 라이프사이클, lesson 2. Copy: docs/superpowers/specs/2026-12-02-om-lifecycle-copy-ko.md.
// Four stages run down one column, like the SME courses.
const wide = (n) => ({ ...n, hw: 76 });

const procedure = ["countback", "weekly", "readiness", "decide"];
const flow = ["countback", "weekly", "readiness", "decide", "countback-weekly", "weekly-readiness", "readiness-decide"];

export default {
  id: "prepare",
  order: 2,
  title: tx("론칭 준비", "Launch Preparation"),
  short: tx("론칭 준비", "Preparation"),
  subtitle: tx("론칭 날에서 거꾸로 세고, 준비된 것만 준비됐다고 말합니다.", "Count back from launch day, and call ready only what is ready."),
  personaName: tx("민석", "Minseok"),
  procedure,
  diagram: {
    nodes: [
      wide(node("countback", "거꾸로 세기", 180, 36, "Count back")),
      wide(node("weekly", "매주 점검", 180, 92, "Check weekly")),
      wide(node("readiness", "준비 상태 판단", 180, 148, "Judge readiness")),
      wide(node("decide", "고객사와 결정", 180, 204, "Decide together")),
    ],
    edges: [edge("countback", "weekly"), edge("weekly", "readiness"), edge("readiness", "decide")],
  },
  steps: [
    step(tx("이 단계의 목적은 사람, 교육, 시스템, 절차가 론칭 날에 맞게 준비되도록 이끌고, 준비 상태를 고객사에 사실대로 알리는 것입니다.", "This stage is about leading people, training, systems and procedures to be ready on launch day, and telling the client the true state of readiness."), flow, procedure, null),
    step(tx("론칭까지 여섯 주(예시)가 남았습니다. 상담사 30명(예시)을 뽑아 가르쳐야 하고, 고객사 시스템 권한은 아직 오지 않았습니다.", "Launch is six weeks away (Example). Thirty agents (Example) have to be hired and trained, and client system access has not arrived yet."), flow, [], null),
    step(tx("첫 단계는 거꾸로 세기입니다. 론칭 날에서 실무 체험, 실무 교육, 기본 교육, 채용의 순서로 거꾸로 세어 부서마다 끝낼 날을 정합니다. 수진 부매니저는 팀장과 직무전문가를 먼저 정해 교육에 함께 들어가게 합니다.", "The first stage is counting back. From launch day he counts back through Nesting, OJT, basic training and hiring, and sets each department's finish date. Sujin names the TLs and SMEs first so they sit in on training."), flow, ["countback"], null),
    step(tx("둘째 단계는 매주 점검입니다. 채용, 교육, 시스템, 절차 문서, 스케줄을 한 표에 놓고 매주 부서장들과 봅니다. 늦어진 줄에는 따라잡을 방법과 날짜를 적습니다.", "The second stage is checking weekly. Hiring, training, systems, procedure documents and schedules go in one table, reviewed every week with the department heads. A line that is late gets a way to catch up and a date."), flow, ["weekly"], null),
    step(tx("셋째 단계는 준비 상태 판단입니다. 론칭 2주 전(예시)에 정한 기준으로 준비 상태를 봅니다. 교육을 마친 인원, 시스템 시험 결과, 절차 문서, 첫 주 스케줄이 기준입니다.", "The third stage is judging readiness. Two weeks before launch (Example), readiness is read against set criteria. The criteria are the number who finished training, system test results, procedure documents and the first week's schedule."), flow, ["readiness"], null),
    step(tx("넷째 단계는 고객사와 결정입니다. 기준에 못 미치는 것이 있으면 숨기지 않고, 일부 채널부터 여는 방법이나 날짜를 옮기는 방법을 근거와 함께 고객사에 냅니다. 결정은 고객사와 함께 내립니다.", "The fourth stage is deciding together. If something falls short, he doesn't hide it, and gives the client options with evidence, such as opening some channels first or moving the date. The decision is made with the client."), flow, ["decide"], null),
    step(tx("준비가 덜 된 채 날짜만 지키면 첫 주에 품질이 무너지고, 그 인상은 오래갑니다. 날짜보다 준비 상태가 약속입니다.", "Keeping the date while unready breaks quality in the first week, and that impression lasts. The promise is readiness, more than the date."), flow, ["decide"], null),
    step(tx("미소의 한마디: 날짜를 못 옮긴다는 말이 무서워서 교육을 사흘 줄였어요. 첫 달 내내 그 사흘을 갚았죠. 준비가 안 됐으면 안 됐다고 일찍 말하세요.", "A word from Miso: Afraid to hear the date couldn't move, I cut three days from training. I paid those three days back all through the first month. If you aren't ready, say so early."), flow, ["decide"], null),
  ],
  checkpoint: [
    {
      id: "prepare-q1",
      prompt: tx("론칭 2주 전(예시), 교육을 마칠 인원이 계획의 70%(예시)로 보입니다. 민석은 어떻게 할까요?", "Two weeks before launch (Example), only 70% (Example) of the plan looks set to finish training. What does Minseok do?"),
      options: [
        option("a", tx("교육 기간을 줄여 전원을 론칭 날에 맞춘다.", "Shorten training so everyone makes launch day."), tx("준비되지 않은 상담사를 세우면 첫 주의 품질이 무너지고 퇴사가 늘어납니다.", "Putting unready agents on the floor breaks first-week quality and raises attrition.")),
        option("b", tx("론칭 날 상황을 보고 그때 고객사에 알린다.", "See how launch day goes and tell the client then."), tx("론칭 날 알게 되면 고객사는 대비할 수 없습니다. 미리 방법을 내고 함께 정합니다.", "Told on launch day, the client can't prepare. Give options ahead and decide together.")),
        option("c", tx("근거와 대안을 내고 고객사와 함께 정한다.", "Give evidence and options, and decide with the client.")),
      ],
      answer: "c",
      explanation: tx("기준에 못 미치면 일찍 알리고, 단계적으로 여는 방법 같은 대안을 내어 고객사와 정합니다.", "If readiness falls short, say so early and decide with the client on options such as a phased opening."),
    },
    {
      id: "prepare-q2",
      prompt: tx("론칭 일정을 짤 때 가장 먼저 놓는 것은 무엇일까요?", "What goes into the launch timeline first?"),
      options: [
        option("a", tx("론칭 날에서 거꾸로 센 교육 시작일.", "The training start, counted back from launch day.")),
        option("b", tx("채용 공고를 올릴 수 있는 가장 빠른 날.", "The earliest day the job posting can go up."), tx("앞에서부터 세면 론칭 날에 맞는지 마지막에야 알게 됩니다.", "Counting from the front, you learn only at the end whether launch day is met.")),
        option("c", tx("부서마다 편한 날을 받아 이어 붙인 일정.", "Each department's preferred dates, joined end to end."), tx("부서의 편한 날을 이으면 론칭 날을 넘깁니다. 끝에서부터 세어 맞춥니다.", "Joining preferred dates runs past launch day. Count from the end and fit to it.")),
      ],
      answer: "a",
      explanation: tx("론칭 날에서 실무 체험, 교육, 채용의 순서로 거꾸로 세어 부서마다 끝낼 날을 정합니다.", "Count back from launch day through Nesting, training and hiring, and set each department's finish date."),
    },
  ],
  connection: { to: "launch", text: tx("준비가 끝났습니다. 다음은 론칭 날과 처음 몇 주의 초기 집중 관리입니다.", "Preparation is done. Next is launch day and the first weeks of hypercare.") },
};
