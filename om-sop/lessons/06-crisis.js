import { tx, node, edge, step, option } from '../../agent-lifecycle/js/lessons/build.js';

// 매니저 SOP 라이브러리, lesson 6. Copy: docs/superpowers/specs/2026-12-01-om-sop-copy-ko.md.
// Four stages run down one column, like the SME courses.
const wide = (n) => ({ ...n, hw: 76 });

const procedure = ["declare", "first", "regular", "final"];
const flow = ["declare", "first", "regular", "final", "declare-first", "first-regular", "regular-final"];

export default {
  id: "crisis",
  order: 6,
  title: tx("위기 대응 지휘와 고객사 보고", "Leading a Crisis Response and Client Reporting"),
  short: tx("위기 대응", "Crisis response"),
  subtitle: tx("정해진 시간 안에 알리고, 정한 간격으로 계속 알립니다.", "Report within the set time, and keep reporting at the set interval."),
  roles: tx("팀장·부매니저 → 매니저 → 고객사·회사", "TL and AM → Manager → Client and company"),
  personaName: tx("민석", "Minseok"),
  procedure,
  diagram: {
    nodes: [
      wide(node("declare", "위기 선언", 180, 36, "Declare it")),
      wide(node("first", "첫 보고", 180, 92, "First report")),
      wide(node("regular", "정기 보고", 180, 148, "Regular reports")),
      wide(node("final", "결과 보고", 180, 204, "Final report")),
    ],
    edges: [edge("declare", "first"), edge("first", "regular"), edge("regular", "final")],
  },
  steps: [
    step(tx("이 절차의 목적은 위기가 생겼을 때 매니저가 정해진 시간 안에 고객사와 회사에 알리고, 대응을 지휘해 결과 보고까지 마치는 것입니다. 현장의 대응은 팀장 SOP의 대규모 이슈 대응에서 이어집니다.", "This procedure exists so that in a crisis the manager tells the client and the company within a set time, leads the response and finishes with a final report. The response on the floor continues from large-scale issue response in the TL SOP."), flow, procedure, null),
    step(tx("첫 단계는 위기 선언입니다. 수진 부매니저나 마켓 팀장의 보고를 받으면, 민석은 정한 기준(예시: 대기 시간이 평소의 세 배)에 해당하는지 보고 위기를 선언합니다. 대응 채팅방을 열고 누가 무엇을 맡는지 적습니다.", "The first stage is declaring it. On a report from Sujin or a market TL, Minseok checks it against the set threshold (Example: wait time three times the usual) and declares a crisis. He opens a response chat room and writes down who owns what."), flow, ["declare"], null),
    step(tx("둘째 단계는 첫 보고입니다. 선언한 뒤 30분(예시) 안에 고객사 담당자와 회사에 상황, 영향, 조치, 다음 보고 시각을 보냅니다. 원인을 모르면 모른다고 적습니다.", "The second stage is the first report. Within 30 minutes of declaring (Example), he sends the client contact and the company the situation, the impact, the action and the time of the next report. If the cause is unknown, he writes that it is unknown."), flow, ["first"], null),
    step(tx("셋째 단계는 정기 보고입니다. 한 시간(예시)마다, 또는 상황이 바뀔 때마다 같은 양식으로 보냅니다. 초과 근무, 인원 재배치, 임시 안내처럼 비용이나 고객 안내가 걸린 결정은 민석이 내리고 기록합니다.", "The third stage is regular reports. Every hour (Example), or whenever things change, he sends an update in the same format. Decisions involving cost or what customers are told, such as overtime, moving people and a temporary script, are made and recorded by Minseok."), flow, ["regular"], null),
    step(tx("태오 팀장이 미국 마켓만 다른 임시 안내를 쓰고 있다면, 민석은 교육팀·품질팀과 정한 문구 하나로 바꾸게 합니다. 마켓 사정으로 달라야 하는 부분은 이유를 적고 승인합니다.", "If Taeo is using a different temporary script in the US market alone, Minseok has him switch to the one wording agreed with Training and Quality. Where a market really must differ, he writes down the reason and approves it."), flow, ["regular"], null),
    step(tx("넷째 단계는 결과 보고입니다. 상황이 끝나면 닷새(예시) 안에 원인, 대응 과정, 결과, 재발 방지 대책을 보고서로 내고, SLA 예외 협의의 근거를 붙입니다.", "The fourth stage is the final report. Within five days of the end (Example), he submits a report on the cause, the response, the result and the steps to prevent it, with the evidence for SLA exclusion talks attached."), flow, ["final"], null),
    step(tx("보고서를 낸 뒤 모든 팀과 돌아보는 자리를 열고, 고칠 점을 SOP에 반영할 담당과 기한을 정합니다.", "After the report he holds a look-back with every team, and sets an owner and a date for writing the fixes into the SOP."), flow, ["final"], null),
    step(tx("미소의 한마디: 다음 보고 시각을 약속하는 한 줄이 고객사를 가장 안심시켰어요. 새 소식이 없어도 약속한 시각에는 보내세요.", "A word from Miso: One line promising the time of the next report reassured the client more than anything. Even with nothing new, send it at the promised time."), flow, ["final"], null),
  ],
  checkpoint: [
    {
      id: "crisis-q1",
      prompt: tx("약속한 다음 보고 시각이 되었는데 새로 알아낸 것이 없습니다. 어떻게 할까요?", "The promised time for the next report has come, and nothing new has been found. What does he do?"),
      options: [
        option("a", tx("새 소식이 생길 때까지 보고를 미룬다.", "Hold the report until there is news."), tx("약속한 시각에 소식이 없으면 고객사는 대응이 멈춘 줄 압니다.", "With no word at the promised time, the client assumes the response has stopped.")),
        option("b", tx("변화 없음을 알리고 다음 시각을 정한다.", "Report no change, and set the next time.")),
        option("c", tx("확인되지 않은 원인이라도 적어서 보낸다.", "Send a cause that hasn't been confirmed yet."), tx("추측한 원인이 틀리면 고객사가 잘못된 정보로 움직입니다. 모르면 모른다고 적습니다.", "If a guessed cause is wrong, the client acts on bad information. If you don't know, say so.")),
      ],
      answer: "b",
      explanation: tx("새 소식이 없어도 약속한 시각에 보고하고, 다음 보고 시각을 다시 정합니다.", "Even with nothing new, report at the promised time and set the next report time again."),
    },
    {
      id: "crisis-q2",
      prompt: tx("위기 중에 초과 근무를 열지 정해야 합니다. 누가 결정하고 어떻게 남길까요?", "In the middle of a crisis, someone has to decide whether to open overtime. Who decides, and how is it recorded?"),
      options: [
        option("a", tx("마켓 팀장이 각자 정하고 끝난 뒤 합쳐서 알린다.", "Each market TL decides, and they report together afterwards."), tx("비용이 걸린 결정을 마켓마다 따로 하면 전체 비용과 고객사 협의의 근거가 흩어집니다.", "If each market decides on cost separately, the total cost and the basis for client talks are scattered.")),
        option("b", tx("회사의 승인이 올 때까지 결정을 기다린다.", "Wait for the company's approval before deciding."), tx("위기에서는 기다리는 동안 피해가 커집니다. 미리 정한 권한 안에서 매니저가 결정합니다.", "In a crisis the damage grows while you wait. The manager decides within authority agreed in advance.")),
        option("c", tx("민석이 결정하고 시각과 이유를 기록에 남긴다.", "Minseok decides and records the time and the reason.")),
      ],
      answer: "c",
      explanation: tx("비용과 고객 안내가 걸린 결정은 매니저가 내리고, 시각과 이유를 기록에 남깁니다.", "Decisions involving cost and what customers are told are the manager's, recorded with time and reason."),
    },
  ],
  connection: { to: "departments", text: tx("위기에서 손발이 맞으려면 평소에 자주 만나야 합니다. 다음은 유관부서 정기 미팅 절차입니다.", "To move together in a crisis, you have to meet often in ordinary times. Next is the regular department meeting.") },
};
