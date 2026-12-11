// Wording for the Hard Call Lab, in both languages. Korean follows the design
// (docs/superpowers/specs/2026-12-07-hard-call-lab-design.md, section 5) and a
// test compares the two; English says the same thing. Every situation, name and
// company rule is an example. {name} marks a value filled in by fill().
import { BRAND } from '../shared/brand.js';

export { fill } from '../staffing-calculator/text.js';

const tx = (ko, en) => ({ ko, en });

// One option in a turn: what the agent says, its grade (best +1 / ok 0 / bad -1
// to the customer's mood), the customer's reply and a one-line note.
const opt = (id, grade, say, reply, note) => ({ id, grade, say, reply, note });

export const HARDCALL_TEXT = {
  title: tx('어려운 콜 실험실', 'Hard Call Lab'),
  back: BRAND,
  intro: tx(
    '쉬운 문의는 챗봇과 AI가 먼저 가져갑니다. 사람에게 넘어오는 콜은 더 어렵고, 고객은 이미 지쳐 있습니다. 첫 콜 전에 어려운 콜 네 가지를 모의 상담으로 겪어 보세요. 고른 말에 따라 고객의 반응이 바뀝니다.',
    'Chatbots and AI take the easy questions first. The calls that reach a person are harder, and the customer is already worn out. Before your first call, go through four hard calls as practice conversations. How the customer reacts depends on what you choose to say.',
  ),
  tabsLabel: tx('어려운 콜 실험실 화면', 'Hard Call Lab screens'),
  tabAgent: tx('상담사 화면', 'Agent screen'),
  tabManager: tx('팀장 화면', 'Team Leader screen'),

  // --- agent screen ---
  chooseHeading: tx('연습할 상황을 고르세요.', 'Choose a situation to practice.'),
  startMood: tx('시작: {mood}', 'Starts: {mood}'),
  endTag: { good: tx('해결', 'Resolved'), mid: tx('아쉬움', 'Could be better'), bad: tx('악화', 'Got worse') },
  ruleHeading: tx('예시 회사 기준', 'Example company rule'),
  moodLabel: tx('고객 감정', 'Customer mood'),
  moods: [tx('매우 화남', 'Very angry'), tx('화남', 'Angry'), tx('불편함', 'Uneasy'), tx('누그러짐', 'Calming down'), tx('진정됨', 'Calm')],
  skill: { open: tx('첫 반응', 'First reaction'), check: tx('확인', 'Checking'), solve: tx('해결·판단', 'Solving and deciding'), close: tx('마무리', 'Closing') },
  turnHead: tx('{i}/4 {skill}', '{i} of 4: {skill}'),
  optionsLabel: tx('상담사가 할 말', 'What the agent says'),
  customer: tx('고객', 'Customer'),
  agent: tx('상담사', 'Agent'),
  good: tx('좋아요', 'Good'),
  review: tx('다시 보기', 'Look again'),
  better: tx('이렇게 말할 수도 있어요', 'You could also say'),
  next: tx('다음', 'Next'),
  finish: tx('결과 보기', 'See the result'),
  again: tx('다시 하기', 'Try again'),
  other: tx('다른 상황 고르기', 'Choose another situation'),
  ending: {
    good: tx('고객이 누그러진 채 상담을 마쳤습니다.', 'The customer ended the call calmer.'),
    mid: tx('처리는 됐지만 고객은 아직 불편해합니다. 같은 일로 다시 연락할 수 있습니다.', 'It was handled, but the customer is still uneasy and may contact you again about the same thing.'),
    bad: tx('고객이 화난 채 상담을 마쳤습니다. 재문의나 민원으로 이어질 위험이 큽니다.', 'The customer ended the call angry. There is a high risk of a repeat contact or a complaint.'),
  },
  wellHeading: tx('잘한 점', 'What went well'),
  againHeading: tx('다시 볼 점', 'What to look at again'),
  wellNone: tx('이번에는 없었어요. 다시 해 보세요.', 'Nothing this time. Try again.'),
  againNone: tx('네 턴 모두 좋았어요.', 'All four turns went well.'),
  moodNow: tx('고객 감정: {mood}', 'Customer mood: {mood}'),
  floor: tx('고객은 이미 가장 화난 상태라 감정이 더 내려가지 않았어요.', 'The customer is already as angry as can be, so the mood could not drop further.'),

  // --- Team Leader screen ---
  empty: tx('상담사 화면에서 상황을 하나 이상 끝내면 여기에 결과가 보입니다.', 'Finish at least one situation on the agent screen and the results show here.'),
  toAgent: tx('상담사 화면으로', 'Go to the agent screen'),
  readiness: {
    ready: tx('첫 콜 준비가 됐습니다. 끝낸 턴의 {p}%에서 가장 좋은 응대를 골랐습니다.', 'Ready for the first call. The best reply was chosen in {p}% of the finished turns.'),
    almost: tx('거의 준비됐습니다. 끝낸 턴의 {p}%에서 가장 좋은 응대를 골랐습니다. 아래 "다시 볼 것"을 함께 보세요.', 'Almost ready. The best reply was chosen in {p}% of the finished turns. Go through "Look at again" below together.'),
    practice: tx('연습이 더 필요합니다. 끝낸 턴의 {p}%에서 가장 좋은 응대를 골랐습니다. 첫 콜 전에 한 번 더 해 보세요.', 'More practice needed. The best reply was chosen in {p}% of the finished turns. Try once more before the first call.'),
  },
  doneCount: tx('네 상황 중 {n}개를 끝냈습니다.', '{n} of the four situations finished.'),
  doneMore: tx(' 남은 상황도 해 보세요.', ' Try the others too.'),
  scenarioTable: tx('상황별 결과', 'Results by situation'),
  scenarioCol: { scenario: tx('상황', 'Situation'), end: tx('결과', 'Result'), mood: tx('고객 감정', 'Customer mood'), best: tx('좋은 선택', 'Best choices') },
  moodCell: tx('{a} → {b}', '{a} → {b}'),
  bestCell: tx('{n}/{m}', '{n} of {m}'),
  skillTable: tx('할 일별 결과', 'Results by task'),
  skillCol: { skill: tx('할 일', 'Task'), best: tx('좋은 선택', 'Best choices') },
  reviewHeading: tx('첫 콜 전에 다시 볼 것', 'Look at again before the first call'),
  reviewLine: tx('{scenario}: {note}', '{scenario}: {note}'),
  coachHeading: tx('1:1 코칭 질문', 'One-on-one coaching question'),
  coach: {
    open: tx('고객이 화가 나 있을 때, 처리보다 먼저 꺼낼 첫 문장은 무엇인가요?', 'When the customer is angry, what is your first sentence, before handling anything?'),
    check: tx('기록에 이미 있는 것과, 지금 꼭 물어야 하는 것을 어떻게 구분하나요?', 'How do you tell what the record already has from what you really must ask now?'),
    solve: tx('내가 정할 수 없는 일을 고객이 요구하면 어떻게 말하나요?', 'When the customer asks for something you cannot decide, what do you say?'),
    close: tx('통화를 끝낼 때 고객이 "다음에 무슨 일이 생기는지" 알고 있나요?', 'When the call ends, does the customer know what happens next?'),
  },
  coachAll: tx('오늘 고른 말 가운데 실제 콜에서 가장 쓰기 어려울 것 같은 말은 무엇이고, 왜 그런가요?', 'Of the lines you chose today, which would be hardest to use on a real call, and why?'),
  saveNote: tx('이 결과는 이 화면에만 있고 저장되지 않습니다.', 'These results stay on this screen only and are not saved.'),
  limitsSummary: tx('이 실험실이 보지 않는 것', 'What this lab leaves out'),
  limits: [
    tx('상황과 회사 기준은 모두 예시입니다. 실제 기준은 회사마다 다릅니다.', 'Every situation and company rule is an example. Real rules differ from company to company.'),
    tx('말투와 목소리, 기다리는 시간은 다루지 않습니다. 고른 말만 봅니다.', 'Tone of voice and waiting time are not covered. Only the words chosen count.'),
    tx('전화 상황만 다룹니다.', 'Only phone calls are covered.'),
    tx('결과는 저장되지 않습니다. 새로고침하면 사라집니다.', 'Results are not saved. They disappear when the page reloads.'),
  ],

  // --- market evidence (sources checked 2026-12-07) ---
  evidenceSummary: tx('시장 근거', 'Market evidence'),
  evidence: [
    tx(
      'CX Dive (2026년 5월): 자동화로 단순 문의가 빠지면서 상담사가 복잡하고 감정 소모가 큰 건을 연달아 맡게 됐다고 전했습니다. 가트너 조사에서 직원의 60%는 더 복잡한 업무를 원하지 않았습니다.',
      'CX Dive (May 2026): as automation takes the simple questions, agents handle complex, emotionally draining contacts one after another. In a Gartner survey, 60% of employees did not want more complex work.',
    ),
    tx(
      'Verint (2026년 4월, CX Today 보도): 상담사의 31%가 6개월 안에 그만둘 가능성이 높다고 답했습니다.',
      'Verint (April 2026, reported by CX Today): 31% of agents said they are likely to leave within six months.',
    ),
    tx(
      'Gartner (2026년 9월, 고객 3,566명): 챗봇에서 나쁜 경험을 한 뒤 다시 써 보겠다는 고객은 27%였습니다.',
      'Gartner (September 2026, 3,566 customers): only 27% of customers would try a chatbot again after a bad experience.',
    ),
  ],
  evidenceNote: tx(
    '전망과 설문은 발표한 회사의 관점입니다. 정확한 수치보다 방향으로 읽으세요.',
    'Forecasts and surveys reflect the view of the firm that published them. Read them for direction rather than exact figures.',
  ),
  evidenceLink: tx('참고 자료에서 원문 보기', 'See the sources in References'),

  // --- the four situations ---
  scenarios: [
  {
    id: "chatbot", start: 1,
    title: tx("챗봇에서 지친 고객", "Worn out by the chatbot"),
    card: tx("인터넷이 끊겨 챗봇과 20분을 씨름한 고객이 연결됐습니다.", "Their internet is down, and they spent 20 minutes going round with the chatbot before reaching you."),
    rule: tx("챗봇 대화 기록과 본인 확인 결과는 상담사 화면에 넘어옵니다. 회선 점검은 상담사가 할 수 있습니다.", "The chatbot conversation and the identity check come through to the agent's screen. The agent can test the line."),
    turns: [
    { prompt: tx("챗봇이랑 20분을 씨름했어요. 껐다 켜라는 말만 세 번 들었고요. 또 처음부터 말해야 해요?", "I've been fighting the chatbot for 20 minutes. It told me to turn it off and on three times. Do I have to start over again?"), options: [
      opt("a", "bad", tx("인터넷이 안 되신다는 말씀이시죠? 먼저 공유기 전원을 껐다가 다시 켜 보시겠어요?", "Your internet isn't working, is that right? Could you start by turning the router off and back on for me?"), tx("그거 세 번 했다니까요!", "I did that three times!"), tx("고객이 이미 해 본 일을 또 시켰습니다. 기록부터 봅니다.", "You asked for what the customer already did. Read the record first.")),
      opt("b", "best", tx("챗봇에서 오래 고생하셨죠, 죄송합니다. 해 보신 내용은 제가 보고 있어서, 처음부터 말씀하지 않으셔도 됩니다.", "I'm sorry, that chatbot really put you through it. I can see what you tried with it, so you don't need to start over."), tx("…그래요? 그럼 좀 낫네요.", "…Really? Well, that's better."), tx("사과하고, 다시 말하지 않아도 된다는 것부터 알렸습니다.", "You apologized and said first that they don't need to repeat themselves.")),
      opt("c", "ok", tx("불편을 드려 정말 죄송합니다. 제가 확인해 드릴 테니 어떤 문제가 있으신지 처음부터 차근차근 말씀해 주시겠어요?", "I'm so sorry for the trouble. So I can check it for you, could you tell me what the problem is, step by step, from the beginning?"), tx("인터넷이 안 된다고요. 챗봇한테 다 말했는데.", "The internet is down. I told the chatbot all of this."), tx("사과는 좋았지만, 고객에게 다시 설명하게 했습니다.", "The apology was good, but you made them explain again.")),
    ] },
    { prompt: tx("기록: 본인 확인 완료, 공유기 재시작 3회, 해결 안 됨.", "Record: identity checked, router restarted 3 times, not fixed."), options: [
      opt("a", "ok", tx("확인을 위해 공유기 앞쪽 불빛이 어떤 색인지 한 번만 봐 주시겠어요?", "To check, could you take one quick look at what color the light on the front of the router is?"), tx("빨간 불이요. 이것도 챗봇이 물어봤어요.", "Red. The chatbot asked that too."), tx("필요한 질문일 수 있지만, 기록에 있는 것은 다시 묻지 않습니다.", "It may be a fair question, but don't ask for what the record already has.")),
      opt("b", "bad", tx("혹시 다른 기기에서는 되시나요? 휴대폰 와이파이도 한번 확인해 보시겠어요?", "Does it work on any other device? Could you also check the Wi-Fi on your phone for me?"), tx("다 안 돼요. 그래서 전화한 거잖아요.", "Nothing works. That's why I'm calling."), tx("기초 점검을 처음부터 다시 했습니다. 고객은 같은 길을 또 돈다고 느낍니다.", "You restarted the basic checks. The customer feels they're going round the same loop.")),
      opt("c", "best", tx("재시작은 세 번 해 보셨네요. 회선 상태는 제 쪽에서 바로 확인해 보겠습니다.", "You've restarted it three times already. I'll test the line from my side right now instead."), tx("네, 확인해 주세요.", "Okay, please check."), tx("기록에 있는 것은 넘기고, 고객이 할 수 없는 확인을 상담사가 했습니다.", "You skipped what the record had and did the check the customer can't do.")),
    ] },
    { prompt: tx("점검 결과: 동네 회선 장비 문제로 기사 방문이 필요합니다. 가장 빠른 방문은 내일 오전 9시에서 12시 사이이고, 기사가 출발할 때 문자가 갑니다.", "Test result: a local line fault, so a technician has to visit. The earliest visit is tomorrow between 9 a.m. and 12 noon, and a text goes out when the technician sets off."), options: [
      opt("a", "best", tx("회선 장비 문제라 기사님 방문이 필요합니다. 가장 빠른 때가 내일 오전인데, 그때로 잡아 드릴까요?", "It's a fault on the line, so a technician needs to come out. The earliest is tomorrow morning. Shall I book that?"), tx("내일 오전이면… 네, 그걸로 해 주세요.", "Tomorrow morning… okay, book that."), tx("원인과 가장 빠른 해결책을 분명하게 말했습니다.", "You said clearly what is wrong and the fastest fix.")),
      opt("b", "ok", tx("기사 방문이 필요합니다. 가능한 시간대를 문자로 보내 드릴 테니 그중에 원하시는 때를 골라 주세요.", "A technician visit is needed. I'll text you the available time slots, and you can choose whichever one suits you best."), tx("또 뭘 골라야 해요? 그냥 빨리 와 주세요.", "I have to choose something now? Just send someone soon."), tx("해결책은 맞지만, 지친 고객에게 할 일을 또 넘겼습니다.", "The fix is right, but you handed a tired customer another task.")),
      opt("c", "bad", tx("죄송하지만 기사 방문은 예약이 밀려 있어서, 언제 될지는 정확히 말씀드리기 어렵습니다.", "I'm sorry, technician visits are backed up, so I can't tell you exactly when it will be."), tx("그럼 언제까지 기다리라는 거예요?", "So how long am I supposed to wait?"), tx("확인된 가장 빠른 일정을 두고 막연하게 답했습니다.", "You had the earliest date and still gave a vague answer.")),
    ] },
    { prompt: tx("예약을 잡았습니다. 통화를 마칠 차례입니다.", "The visit is booked. Time to end the call."), options: [
      opt("a", "bad", tx("접수되었습니다. 더 궁금하신 점은 챗봇을 이용하시면 언제든 빠르게 안내받으실 수 있습니다.", "It's booked. For anything else, the chatbot can help you quickly, any time you need it."), tx("챗봇이요? 그 얘기는 하지 마세요.", "The chatbot? Don't mention the chatbot."), tx("챗봇에서 지친 고객을 다시 챗봇으로 보냈습니다.", "You sent a customer worn out by the chatbot back to the chatbot.")),
      opt("b", "ok", tx("방문 예약이 접수되었습니다. 오늘 이용에 큰 불편을 드려 다시 한번 죄송합니다.", "The visit is booked. Once again, I'm very sorry for all the trouble you've had today."), tx("네.", "Okay."), tx("맞는 마무리지만, 방문 시간과 다음 연락이 빠졌습니다.", "A fair close, but the visit time and the next contact are missing.")),
      opt("c", "best", tx("내일 오전 9시에서 12시 사이로 잡았습니다. 기사님이 출발할 때 문자로 알려 드립니다.", "It's booked for tomorrow, 9 a.m. to 12 noon. We'll text you when the technician sets off."), tx("알겠어요. 고마워요.", "Got it. Thank you."), tx("언제 무슨 일이 생기는지 말하고, 지킬 수 있는 것만 약속했습니다.", "You said what happens when, and promised only what you can keep.")),
    ] },
    ],
  },
  {
    id: "ai-promise", start: 2,
    title: tx("AI가 약속했다는 고객", "Says an AI promised them"),
    card: tx("외부 AI에게 들은 환불 기준을 들고 온 고객입니다.", "They come with a refund rule they got from an outside AI."),
    rule: tx("이어폰은 위생 상품이라 개봉하면 단순 변심 환불이 안 됩니다. 불량이면 개봉했어도 환불이나 교환이 됩니다. 불량 환불은 회수한 다음 날 검사해 3영업일 안에 됩니다.", "Earphones are a hygiene product, so once opened they cannot be refunded for a change of mind. If faulty, they can be refunded or exchanged even when opened. The item is tested the day after it is collected, and a faulty refund is made within 3 working days."),
    turns: [
    { prompt: tx("AI 챗봇한테 물어보니까 개봉해도 7일 안이면 무조건 환불된다던데요. 바로 해 주세요.", "An AI chatbot says anything opened can be refunded within 7 days, no questions asked. Refund it now."), options: [
      opt("a", "ok", tx("네, 환불 요청이시군요. 바로 주문 내역부터 확인해 보고 환불이 되는지 말씀드리겠습니다.", "Right, you'd like a refund. Let me look up the order details first and then tell you whether a refund is possible."), tx("7일 안 됐어요. 빨리 해 주세요.", "It hasn't been 7 days. Hurry up."), tx("무난하지만, 고객이 들고 온 정보를 넘겨 버려 뒤에 부딪힐 수 있습니다.", "Fine, but you skipped past what they brought, and it can clash later.")),
      opt("b", "bad", tx("고객님, 그 AI 챗봇은 저희와 상관없는 서비스라 그 답변은 틀린 정보입니다.", "That AI chatbot isn't connected to us, so that answer is simply wrong information."), tx("틀렸다고요? 제가 거짓말한다는 거예요?", "Wrong? So you're saying I'm lying?"), tx("고객이 알아 온 내용을 바로 틀렸다고 해서 방어하게 만들었습니다.", "Calling what they found wrong right away puts them on the defensive.")),
      opt("c", "best", tx("미리 알아보고 연락 주셨군요. 주문하신 상품 기준으로 정확하게 확인해 드릴게요.", "You looked into it before calling. I'll check exactly what applies to the item you ordered."), tx("네, 확인해 주세요.", "Okay, please check."), tx("알아 온 수고를 인정하고, 회사 기준으로 확인하겠다고 했습니다.", "You credited their effort and said you'd check against the company's rule.")),
    ] },
    { prompt: tx("주문: 5일 전 무선 이어폰, 개봉함.", "Order: wireless earphones, 5 days ago, opened."), options: [
      opt("a", "bad", tx("개봉하신 이어폰은 위생 상품이라서 환불이 안 됩니다.", "Opened earphones are a hygiene product, so they can't be refunded."), tx("7일 안이면 된다면서요!", "I was told it's fine within 7 days!"), tx("확인 없이 결론부터 말했습니다. 불량이면 환불 대상일 수 있었습니다.", "You gave the answer before checking. If faulty, they could be refunded.")),
      opt("b", "best", tx("혹시 제품에 문제가 있으셨나요, 아니면 써 보시고 마음에 안 드신 건가요?", "Was something wrong with the product, or did you try them and not like them?"), tx("음질이 이상하긴 해요. 한쪽 소리가 작아요.", "The sound is odd, actually. One side is quiet."), tx("결과를 가르는 사실(불량인지)을 먼저 확인했습니다.", "You checked first the fact that decides the outcome: is it faulty?")),
      opt("c", "ok", tx("환불 기준을 확인해 볼게요. 혹시 이어폰을 며칠 정도 써 보셨는지 말씀해 주시겠어요?", "To check the refund rule, could you tell me roughly how many days you have been using the earphones?"), tx("이틀 정도요. 그게 왜요?", "About two days. Why does that matter?"), tx("물을 수 있는 질문이지만, 불량인지 묻지 않으면 고객에게 맞는 길을 놓칩니다.", "A fair question, but without asking about a fault you miss their best path.")),
    ] },
    { prompt: tx("고객이 한쪽 소리가 작다고 했습니다.", "The customer says one side is quiet."), options: [
      opt("a", "bad", tx("AI가 알려 준 정보는 저희 기준이 아니라서 책임질 수 없습니다. 환불은 어렵습니다.", "What an AI told you isn't our rule, so we can't be held to it. A refund isn't possible."), tx("불량이라고 방금 말했잖아요.", "I just told you they're faulty."), tx("불량이라는 말을 듣고도 AI 얘기로 거절했습니다.", "They said faulty, and you still turned them down because of the AI.")),
      opt("b", "ok", tx("불량인지는 제품을 받아서 검사해 봐야 정확히 알 수 있습니다. 그래서 먼저 회수 신청부터 바로 해 드릴게요.", "We can only know for sure whether they're faulty after we've tested them, so first I'll book a pickup to collect them right away."), tx("검사요? 그럼 환불은 언제 돼요?", "Testing? Then when do I get my refund?"), tx("절차는 맞지만, 결과가 어떻게 될지 알려 주지 않아 불안이 남습니다.", "The process is right, but not saying what happens next leaves them anxious.")),
      opt("c", "best", tx("한쪽 소리가 작다면 불량으로 접수할 수 있고, 불량은 개봉했어도 환불이나 교환이 됩니다. 어느 쪽이 좋으세요?", "If one side is quiet, I can log it as faulty, and faulty items can be refunded or exchanged even opened. Which would you like?"), tx("아, 그럼 환불로 해 주세요.", "Oh, then a refund, please."), tx("회사 기준 안에서 고객에게 맞는 길을 찾아 고르게 했습니다.", "You found their path inside the rule and let them choose.")),
    ] },
    { prompt: tx("불량 회수와 환불을 접수했습니다. 회수 기사는 내일 갑니다.", "The faulty return and the refund are booked. The courier collects tomorrow."), options: [
      opt("a", "best", tx("내일 회수 기사님이 가고, 불량이 확인되면 3영업일 안에 환불됩니다. 기준은 문자로도 보내 드릴게요.", "A courier collects them tomorrow. If the fault is confirmed, you're refunded in 3 working days. I'll text the rule too."), tx("알겠어요. 감사합니다.", "Got it. Thank you."), tx("기간과 다음 단계를 말하고, 다음에 헷갈리지 않게 기준을 남겼습니다.", "You gave the timing and next step, and left the rule so it's clear next time.")),
      opt("b", "ok", tx("회수 신청이 완료됐습니다. 다른 문의가 있으시면 언제든지 고객센터로 연락 주세요.", "The pickup is booked. If you have any other questions, please contact customer service any time."), tx("네.", "Okay."), tx("기간과 다음 연락이 빠졌습니다.", "The timing and the next contact are missing.")),
      opt("c", "bad", tx("접수됐습니다. 그리고 다음부터는 AI 챗봇 말고 저희 고객센터에 먼저 물어봐 주시면 훨씬 정확합니다.", "It's booked. And next time, please ask our customer service first instead of an AI chatbot; you'll get a much more accurate answer."), tx("…알겠어요.", "…Fine."), tx("끝에 고객을 가르치려 했습니다. 기준을 알려 주는 것과 다릅니다.", "You ended by lecturing the customer. That isn't the same as telling them the rule.")),
    ] },
    ],
  },
  {
    id: "exception", start: 1,
    title: tx("정책 예외 요청", "Asks for an exception"),
    card: tx("환불 불가 호텔 예약을 가족 입원으로 취소해야 하는 고객입니다.", "They need to cancel a non-refundable hotel booking because a family member is in hospital."),
    rule: tx("환불 불가 상품도 입원 같은 사정이면 호텔에 예외를 요청할 수 있고, 입원 확인서 같은 서류가 필요합니다. 결정은 호텔이 합니다.", "Even a non-refundable booking can go to the hotel as an exception request for reasons like a hospital stay, with a document such as a hospital letter. The hotel decides."),
    turns: [
    { prompt: tx("어머니가 입원하셔서 여행을 못 가요. 환불 불가인 건 알아요. 그래도 이런 상황인데 정말 안 되나요?", "My mother's been admitted to hospital, so I can't travel. I know it's non-refundable. But in a situation like this, is there really nothing?"), options: [
      opt("a", "best", tx("많이 걱정되시겠습니다. 경황이 없으실 텐데 연락 주셔서 감사합니다. 예약부터 같이 보겠습니다.", "That must be very worrying. Thank you for calling at such a hard time. Let's look at the booking together."), tx("네… 부탁드려요.", "Yes… please."), tx("사정에 먼저 공감하고, 함께 보겠다고 했습니다.", "You responded to their situation first and said you'd look together.")),
      opt("b", "bad", tx("고객님, 이 상품은 결제하실 때 환불 불가로 안내된 상품입니다.", "This booking was shown as non-refundable when you paid for it."), tx("알아요. 그래서 사정을 말씀드리는 거잖아요.", "I know. That's why I'm telling you what happened."), tx("고객이 이미 안다고 한 규칙부터 다시 말했습니다.", "You repeated the rule they had just said they knew.")),
      opt("c", "ok", tx("그러셨군요. 제가 바로 확인해 볼 테니 예약하실 때 받으신 예약 번호를 먼저 알려 주시겠어요?", "I see. I'll look into it for you right away, so could you first give me the booking number you received when you booked?"), tx("여기요. 정말 방법이 없을까요?", "Here. Is there really no way?"), tx("처리는 시작했지만, 고객의 사정을 그냥 넘겼습니다.", "You started the task, but passed over what they told you.")),
    ] },
    { prompt: tx("예약: 사흘 뒤 숙박, 환불 불가 상품.", "Booking: a stay in three days, non-refundable."), options: [
      opt("a", "ok", tx("예외가 가능한지 지금 확인해 보겠습니다. 시간이 조금 걸릴 수 있으니 잠시만 기다려 주세요.", "I'll check right now whether an exception is possible. It may take a little while, so please hold for a moment."), tx("얼마나 걸려요?", "How long will it take?"), tx("무엇을 확인하는지 말하지 않아, 고객은 왜 기다리는지 모릅니다.", "You didn't say what you're checking, so they don't know why they're waiting.")),
      opt("b", "bad", tx("환불 불가 상품은 사정과 상관없이 환불이 되지 않습니다.", "Non-refundable bookings can't be refunded, whatever the reason."), tx("어머니가 입원하셨다니까요…", "I told you my mother is in hospital…"), tx("회사 기준에 있는 예외 요청 길을 보지 않고 막았습니다.", "You shut the door without looking at the exception path the rule allows.")),
      opt("c", "best", tx("이런 사정이면 호텔에 예외를 요청해 볼 수 있습니다. 입원 확인서를 보내 주실 수 있을까요?", "For this, we can ask the hotel for an exception. Could you send us a letter from the hospital?"), tx("네, 병원에서 받을 수 있어요.", "Yes, I can get one from the hospital."), tx("기준 안에서 쓸 수 있는 길을 찾고, 필요한 서류를 분명히 말했습니다.", "You found the path inside the rule and said exactly which document is needed.")),
    ] },
    { prompt: tx("고객이 서류를 보낼 수 있다고 했습니다.", "The customer says they can send the document."), options: [
      opt("a", "bad", tx("고객님, 서류만 보내 주시면 환불은 될 겁니다. 이런 사정이면 보통 다 되니까 너무 걱정하지 마세요.", "Just send the document and the refund should go through. With reasons like this it usually does, so please don't worry too much."), tx("정말이죠? 안 되면 그때는 정말 화낼 거예요.", "Really? If it doesn't, I'll be really angry."), tx("호텔이 정하는 일을 약속했습니다. 거절되면 고객은 두 번 실망합니다.", "You promised what the hotel decides. If it says no, they're let down twice.")),
      opt("b", "best", tx("받는 대로 호텔에 요청하겠습니다. 결정은 호텔이 해서 확답은 못 드리지만, 결과는 바로 알려 드릴게요.", "I'll ask the hotel once it arrives. The hotel decides, so I can't promise, but I'll tell you the result at once."), tx("확답은 안 되는군요… 그래도 해 주세요.", "No promise, then… but please do it."), tx("정할 수 없는 것은 약속하지 않고, 할 수 있는 일을 분명히 했습니다.", "You didn't promise what you can't decide, and said clearly what you can do.")),
      opt("c", "ok", tx("호텔 답변은 보통 며칠 걸리니까 조금 여유 있게 기다려 주시면 됩니다.", "Hotels usually take a few days to reply, so please allow a little time for that."), tx("며칠이요? 여행이 사흘 뒤인데요.", "A few days? I'm meant to travel in three days."), tx("기한이 급한데 언제 알려 줄지 약속하지 않았습니다.", "The deadline is close, and you didn't say when you'd get back to them.")),
    ] },
    { prompt: tx("예외 요청을 접수했습니다.", "The exception request is logged."), options: [
      opt("a", "best", tx("서류 올릴 링크를 문자로 보냈습니다. 내일 오후 6시까지 진행 상황을 연락드릴게요. 어머님 쾌유를 빕니다.", "I've texted a link to upload the letter. I'll update you by 6 p.m. tomorrow. I hope your mother gets well soon."), tx("감사합니다. 기다릴게요.", "Thank you. I'll wait."), tx("할 일, 연락 시점, 마음을 함께 남겼습니다.", "You left the task, the time you'll call back, and some care.")),
      opt("b", "bad", tx("서류는 고객센터 이메일로 보내 주세요. 받으면 순서대로 확인해서 처리하겠습니다.", "Please email the document to customer service. Once it arrives, we'll check and handle it in turn."), tx("이메일 주소가 뭔데요? 누가 처리해요?", "What's the address? Who handles it?"), tx("고객이 무엇을 어디로 보내야 하는지 분명하지 않습니다.", "It isn't clear what they should send, or where.")),
      opt("c", "ok", tx("예외 요청을 접수해 두었습니다. 서류를 보내 주시면 확인하는 대로 바로 호텔에 요청해서 진행해 드리겠습니다.", "I've logged the exception request. Once you send the document, we'll ask the hotel and go ahead with it straight away."), tx("네…", "Okay…"), tx("필요한 내용은 있지만, 언제 연락이 오는지 빠졌습니다.", "What's needed is there, but not when they'll hear back.")),
    ] },
    ],
  },
  {
    id: "escalate", start: 0,
    title: tx("상급자 바꿔 달라는 고객", "Wants a supervisor"),
    card: tx("배송 지연으로 세 번째 연락한 고객이 처음부터 상급자를 찾습니다.", "Calling for the third time about a late delivery, they ask for a supervisor from the start."),
    rule: tx("같은 건으로 세 번 이상 연락했고 약속한 연락이 지켜지지 않았으면 팀장에게 넘길 수 있습니다. 넘길 때는 지금까지의 내용을 정리해 넘깁니다.", "If a customer has contacted us three or more times about the same matter and a promised call back did not happen, the agent can hand it to the Team Leader, with a summary of everything so far."),
    turns: [
    { prompt: tx("벌써 세 번째 전화예요. 매번 확인해 보겠다는 말만 하고. 그냥 상급자 바꿔 주세요.", "This is my third call. Every time it's 'we'll look into it'. Just put me through to a supervisor."), options: [
      opt("a", "ok", tx("네, 알겠습니다. 지금 바로 상급자에게 연결해 드리겠습니다. 연결될 때까지 잠시만 기다려 주시겠어요?", "Of course, I understand. I'll put you through to a supervisor right away. Please hold for a moment until you're connected."), tx("얼마나 기다려요?", "How long will I wait?"), tx("요청은 들어줬지만, 무슨 일인지 확인하지 않고 넘기려 했습니다.", "You did what they asked, but tried to pass it on without checking what happened.")),
      opt("b", "bad", tx("죄송하지만 상급자 연결은 어렵습니다. 대신 제가 도와드리겠습니다.", "I'm sorry, I can't put you through to a supervisor. I'll help you myself instead."), tx("도와준다는 말 세 번 들었어요.", "I've heard 'I'll help' three times."), tx("이전 연락을 보지 않고 요청부터 막았습니다.", "You blocked the request without looking at the earlier contacts.")),
      opt("c", "best", tx("세 번이나 연락하시게 해서 정말 죄송합니다. 지난 기록을 보고 상급자 연결이 필요한지 바로 판단하겠습니다.", "I'm so sorry you've had to call three times. Let me read the past notes and decide right away if a supervisor is needed."), tx("…빨리 봐 주세요.", "…Look quickly, then."), tx("반복 연락을 인정하고, 요청을 무시하지도 그냥 넘기지도 않았습니다.", "You owned the repeat contacts, and neither ignored the request nor just passed it on.")),
    ] },
    { prompt: tx("기록: 지난 두 번 모두 \"판매자에게 확인 후 연락\"으로 끝났고 연락은 가지 않았습니다. 상품은 판매자 창고에서 출고가 막혀 있습니다.", "Record: both earlier calls ended with 'will check with the seller and call back', and no call was made. The item is stuck at the seller's warehouse."), options: [
      opt("a", "ok", tx("주문 상태를 다시 확인해 보니, 지금도 판매자 창고에서 아직 출고 전으로 나와 있습니다.", "I've checked the order status again, and it still shows as not yet shipped from the seller's warehouse."), tx("그걸 세 번째 듣는 거예요.", "That's the third time I've heard that."), tx("사실은 맞지만, 약속이 지켜지지 않은 점을 짚지 않았습니다.", "True, but you didn't mention the call backs that never happened.")),
      opt("b", "best", tx("기록을 보니 두 번 모두 연락드리겠다고 하고 못 드렸네요. 그 점 정말 죄송합니다.", "The notes show we promised to call you twice and didn't. I'm truly sorry about that."), tx("그러니까요. 이번엔 어떻게 할 건데요?", "Exactly. So what are you doing this time?"), tx("회사 쪽 잘못을 숨기지 않고 구체적으로 인정했습니다.", "You named the company's failure plainly instead of hiding it.")),
      opt("c", "bad", tx("판매자 쪽 사정이라서 저희도 어쩔 수 없었던 것 같습니다.", "It's on the seller's side, so it seems there was nothing we could do either."), tx("그건 내 알 바 아니에요.", "That's not my problem."), tx("책임을 판매자에게 돌렸습니다. 고객에게 회사는 하나입니다.", "You blamed the seller. To the customer, the company is one.")),
    ] },
    { prompt: tx("출고 문제는 판매자 담당 부서가 풀어야 합니다.", "The shipping problem has to be solved by the team that handles sellers."), options: [
      opt("a", "best", tx("이번 건은 팀장님께 바로 넘기겠습니다. 지금까지 내용을 정리해 넘기니 다시 설명하지 않으셔도 됩니다.", "I'm handing this to my Team Leader now. I'll pass on a summary of everything, so you won't have to explain again."), tx("그래요, 그렇게 해 주세요.", "Fine, do that."), tx("기준에 맞게 넘기고, 고객이 다시 설명하지 않게 했습니다.", "You handed it on by the rule, and the customer won't have to repeat it.")),
      opt("b", "ok", tx("판매자에게 한 번 더 확인해서 오늘 안에는 꼭 연락드리겠습니다. 이번에는 정말 놓치지 않겠습니다.", "I'll check with the seller once more and make sure to call you back later today. This time I really won't miss it."), tx("그 말을 또 믿으라고요?", "You want me to believe that again?"), tx("지난 두 번과 같은 약속입니다. 이번에는 다른 방법이 필요합니다.", "That is the same promise as the last two times. This time needs something else.")),
      opt("c", "bad", tx("출고는 판매자가 하는 일이라 저도, 상급자도 해 드릴 수 있는 게 없습니다.", "Shipping is up to the seller, so there's nothing I or a supervisor can do for you."), tx("그럼 주문 취소할게요. 민원도 넣을 거예요.", "Then I'll cancel the order. And I'm filing a complaint."), tx("넘길 수 있는 건인데 길을 막았습니다.", "It could be handed on, and you blocked the way.")),
    ] },
    { prompt: tx("팀장에게 넘겼습니다. 팀장이 오늘 오후 3시 전에 직접 전화하기로 했습니다.", "It has been handed to the Team Leader, who will call the customer directly before 3 p.m. today."), options: [
      opt("a", "bad", tx("이관되었습니다. 앞으로는 팀장님과 직접 이야기하시면 됩니다.", "It's been escalated. From now on you can simply speak to the Team Leader directly."), tx("그럼 당신은 끝이네요.", "So you're done with me."), tx("고객을 넘기고 손을 뗀 느낌을 줬습니다.", "You handed the customer on and seemed to walk away.")),
      opt("b", "best", tx("팀장님이 오늘 오후 3시 전에 전화드립니다. 연락이 없으면 다시 전화 주세요. 이관 기록이 있어 바로 이어집니다.", "My Team Leader will call before 3 p.m. today. If no one calls, ring us back; the handover note means it carries straight on."), tx("알겠어요. 이번엔 꼭이요.", "Okay. Make sure this time."), tx("누가 언제 연락하는지 말하고, 연락이 안 될 때의 길도 남겼습니다.", "You said who calls and when, and left a way back if the call doesn't come.")),
      opt("c", "ok", tx("팀장님께 지금까지의 내용을 빠짐없이 모두 전달했습니다. 곧 연락이 갈 테니 조금만 더 기다려 주시겠어요? 감사합니다.", "I've passed every detail of this on to my Team Leader. Someone will be in touch soon, so please wait just a little longer. Thank you."), tx("곧이 언제예요?", "Soon meaning when?"), tx("\"곧\"은 약속이 아닙니다. 시간을 말합니다.", "'Soon' isn't a promise. Give a time.")),
    ] },
    ],
  },
  ],
};
