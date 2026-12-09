import { tx, node, edge, step, option } from '../../agent-lifecycle/js/lessons/build.js';

// 프로젝트 라이프사이클, lesson 1. Copy: docs/superpowers/specs/2026-12-02-om-lifecycle-copy-ko.md.
// Four stages run down one column, like the SME courses.
const wide = (n) => ({ ...n, hw: 76 });

const procedure = ["contract", "gaps", "meeting", "record"];
const flow = ["contract", "gaps", "meeting", "record", "contract-gaps", "gaps-meeting", "meeting-record"];

export default {
  id: "kickoff",
  order: 1,
  title: tx("인수와 킥오프", "Takeover and Kickoff"),
  short: tx("킥오프", "Kickoff"),
  subtitle: tx("계약에 적힌 약속을 읽고, 고객사와 같은 그림을 그립니다.", "Read what the contract promises, and draw the same picture as the client."),
  personaName: tx("민석", "Minseok"),
  procedure,
  diagram: {
    nodes: [
      wide(node("contract", "계약 읽기", 180, 36, "Read the contract")),
      wide(node("gaps", "빈 곳 찾기", 180, 92, "Find the gaps")),
      wide(node("meeting", "킥오프 미팅", 180, 148, "Kickoff meeting")),
      wide(node("record", "합의 남기기", 180, 204, "Record it")),
    ],
    edges: [edge("contract", "gaps"), edge("gaps", "meeting"), edge("meeting", "record")],
  },
  steps: [
    step(tx("이 단계의 목적은 영업에서 넘어온 새 프로젝트의 약속을 정확히 알고, 킥오프에서 고객사와 일하는 방식을 정하는 것입니다. 이 강의는 프로젝트 하나를 계약부터 재계약까지 따라갑니다.", "This stage is about knowing exactly what was promised on a new project handed over from sales, and agreeing at kickoff how you will work with the client. The course follows one project from contract to renewal."), flow, procedure, null),
    step(tx("회사가 새 고객사와 계약을 맺었고, 민석이 이 프로젝트의 매니저로 정해졌습니다. 론칭은 여덟 주 뒤(예시)입니다.", "The company has signed a new client, and Minseok has been named the project's manager. Launch is eight weeks away (example)."), flow, [], null),
    step(tx("첫 단계는 계약 읽기입니다. 서비스 범위, 운영 시간, 채널과 언어, 인원, 지표의 목표와 재는 방법, 페널티, 론칭 날짜를 직접 읽습니다. 영업 담당에게는 계약에 적히지 않은 약속이 있었는지 묻습니다.", "The first stage is reading the contract. He reads for himself the scope of service, operating hours, channels and languages, headcount, each metric's target and how it is measured, penalties and the launch date. He asks the salesperson whether anything was promised that isn't in the contract."), flow, ["contract"], null),
    step(tx("둘째 단계는 빈 곳 찾기입니다. 문의량 예측의 근거, 시스템 접근 권한, 교육 자료, 에스컬레이션을 받을 고객사 창구처럼 계약에 없지만 론칭에 꼭 필요한 것을 목록으로 만듭니다.", "The second stage is finding the gaps. He lists what the contract doesn't cover but launch needs: the basis of the volume forecast, system access, training material and the client contact who will take escalations."), flow, ["gaps"], null),
    step(tx("셋째 단계는 킥오프 미팅입니다. 고객사 담당자와 일정, 양쪽의 담당, 보고 주기와 양식, 연락 창구, 결정이 필요할 때의 길을 정합니다. 빈 곳 목록은 이 자리에서 누가 언제까지 줄지 정합니다.", "The third stage is the kickoff meeting. With the client contact he agrees the timeline, owners on both sides, the reporting rhythm and format, contact points and the path when a decision is needed. For each item on the gap list, they agree who provides it and by when."), flow, ["meeting"], null),
    step(tx("넷째 단계는 합의 남기기입니다. 킥오프에서 정한 것을 그날 문서로 보내 고객사의 확인을 받습니다. 이 문서가 론칭 준비의 기준이 됩니다.", "The fourth stage is recording it. What was agreed at kickoff goes out in writing that day for the client to confirm. That document is the baseline for launch preparation."), flow, ["record"], null),
    step(tx("영업이 말로 한 약속이 계약과 다르면 론칭 전에 바로잡습니다. 운영을 시작한 뒤에는 고치기가 훨씬 어렵습니다.", "If something sales promised out loud differs from the contract, it is put right before launch. Once operations start, it is much harder to fix."), flow, ["record"], null),
    step(tx("미소의 한마디: 킥오프를 인사하는 자리로만 생각했다가, 론칭 일주일 전에 시스템 권한이 없다는 걸 알았어요. 킥오프는 빠진 것을 찾는 자리예요.", "A word from Miso: I treated kickoff as a meet-and-greet, and a week before launch found we had no system access. Kickoff is where you find what is missing."), flow, ["record"], null),
  ],
  checkpoint: [
    {
      id: "kickoff-q1",
      prompt: tx("영업 담당이 \"고객사에 주말 운영도 될 거라고 말해 뒀어요\"라고 합니다. 계약에는 평일만 적혀 있습니다. 민석은 어떻게 할까요?", "The salesperson says, \"I told the client weekends would be fine too.\" The contract only covers weekdays. What does Minseok do?"),
      options: [
        option("a", tx("이미 한 말이므로 주말 인원을 조용히 준비한다.", "It has been said, so quietly staff for weekends."), tx("계약에 없는 운영은 청구할 수 없고, 인원과 비용 계획이 처음부터 어긋납니다.", "Work outside the contract can't be billed, and the headcount and cost plan is off from the start.")),
        option("b", tx("론칭 전에 고객사와 범위를 문서로 바로잡는다.", "Put the scope right with the client in writing before launch.")),
        option("c", tx("계약대로 평일만 준비하고 따로 말하지 않는다.", "Prepare weekdays as contracted and say nothing more."), tx("고객사는 주말 운영을 기대하고 있습니다. 론칭 날 알게 되면 신뢰를 잃습니다.", "The client expects weekend cover. Finding out on launch day costs trust.")),
      ],
      answer: "b",
      explanation: tx("말로 한 약속과 계약이 다르면 론칭 전에 고객사와 문서로 맞춥니다.", "When a spoken promise differs from the contract, match it with the client in writing before launch."),
    },
    {
      id: "kickoff-q2",
      prompt: tx("킥오프 미팅에서 꼭 정해야 하는 것은 무엇일까요?", "What must be agreed at the kickoff meeting?"),
      options: [
        option("a", tx("첫 분기 비즈니스 리뷰의 발표 순서.", "The running order of the first quarterly business review."), tx("리뷰 순서는 나중에 정해도 됩니다. 지금은 론칭에 필요한 것부터 정합니다.", "The review order can wait. Agree what launch needs first.")),
        option("b", tx("상담사 한 명 한 명의 근무 스케줄.", "Each agent's individual shift schedule."), tx("스케줄은 인원이 정해진 뒤 인력관리팀과 짭니다. 킥오프의 일이 아닙니다.", "Schedules are built with WFM once headcount is set. That isn't kickoff work.")),
        option("c", tx("양쪽의 담당과 보고 방식, 빈 곳의 기한.", "Owners on both sides, reporting, and dates for the gaps.")),
      ],
      answer: "c",
      explanation: tx("킥오프에서는 담당, 보고 주기, 연락 창구와 빠진 것을 누가 언제까지 줄지 정합니다.", "At kickoff, agree owners, the reporting rhythm, contact points and who provides each missing item by when."),
    },
  ],
  connection: { to: "prepare", text: tx("약속과 빈 곳을 알았습니다. 다음은 론칭 날까지 준비를 맞추는 단계입니다.", "The promises and the gaps are known. Next is getting everything ready by launch day.") },
};
