// Wording for the AI Handoff Lab, in both languages. Korean follows the design
// (docs/superpowers/specs/2026-12-07-ai-handoff-lab-design.md, section 5) and a
// test compares the two; English says the same thing. In English a person is
// an "agent" and the center's AI is "the voicebot", "the chatbot" or "the bot".
// {name} marks a number filled in from the calculation (see fill()).
import { BRAND } from '../shared/brand.js';

export { fill } from '../staffing-calculator/text.js';

const tx = (ko, en) => ({ ko, en });

const same = {
  ask: tx(
    `메모에 있는 것은 다시 묻지 않습니다. 처리에 필요한데 메모에 없는 것만 묻습니다. 본인 확인이 필요한 일인데 메모에 확인 기록이 없으면 회사 기준대로 확인합니다.`,
    `Do not ask again for what the memo already has. Ask only for what the task needs and the memo lacks. If the task needs an identity check and the memo shows none, check as your company requires.`,
  ),
  differ: tx(
    `메모는 AI가 정리한 것이라 틀릴 수 있습니다. 고객의 말이 메모와 다르면 고객의 말을 따르고, 무엇이 달랐는지 이력에 남깁니다. 그 기록이 봇을 고치는 자료가 됩니다.`,
    `The memo was written by AI, so it can be wrong. If the customer says something different, follow the customer and log what differed. That log is what the bot gets fixed with.`,
  ),
};

// One practice option: what the agent says first, and why it is right or wrong.
const option = (id, say, note, right = false) => (right ? { id, say, note, right: true } : { id, say, note });

const note = {
  restartPhone: tx(`고객은 봇에게 한 말을 처음부터 다시 해야 합니다.`, `The customer has to repeat everything they told the bot.`),
  restartChat: tx(`고객은 챗봇에게 쓴 내용을 다시 써야 합니다.`, `The customer has to type again what they wrote to the chatbot.`),
  askedAgain: tx(`주문은 봇이 이미 조회했습니다. 메모에 있는 것은 다시 묻지 않습니다.`, `The bot already looked up the order. Do not ask again for what the memo has.`),
  oneDifference: tx(`다른 점 하나만 확인하면 됩니다. 처음부터 다시 묻지 않습니다.`, `Only the one difference needs checking. Do not ask for everything again.`),
  followed: tx(`고객의 말을 따라 바로잡았습니다. 달랐던 점은 이력에 남깁니다.`, `You followed the customer and put it right. Log what differed.`),
};

export const HANDOFF_TEXT = {
  title: tx('AI 인계 실험실', 'AI Handoff Lab'),
  back: BRAND,
  intro: tx(
    `보이스봇이나 챗봇이 풀지 못한 문의가 넘어오면 어떻게 이어받을까요? 고객이 같은 말을 되풀이하지 않게 하는 것이 목표입니다. 상담사 화면에서 메모를 읽고 이어받는 연습을 하고, 팀장 화면에서 다시 설명하는 시간이 운영 숫자에 주는 영향을 확인해 보세요.`,
    `How do you take over when a voicebot or chatbot passes on a contact it could not solve? The aim is that the customer never has to say the same thing twice. Practice taking over from the memo on the agent screen, then see what repeated explanations do to the operating numbers on the Team Leader screen.`,
  ),
  tabsLabel: tx('AI 인계 실험실 화면', 'AI Handoff Lab screens'),
  tabAgent: tx('상담사 화면', 'Agent screen'),
  tabManager: tx('팀장 화면', 'Team Leader screen'),

  // --- agent screen ---
  channelLabel: tx('채널', 'Channel'),
  channel: {
    phone: tx('전화', 'Phone'),
    chat: tx('채팅', 'Chat'),
  },
  channelNote: {
    phone: tx('보이스봇에서 넘어온 통화입니다.', 'A call handed over by the voicebot.'),
    chat: tx('챗봇에서 넘어온 채팅입니다.', 'A chat handed over by the chatbot.'),
  },
  stepsHeading: tx('이어받기 절차 4단계', 'The four steps of taking over'),
  steps: [
    {
      title: tx('메모 먼저 읽기', 'Read the memo first'),
      phone: tx(
        `연결되기 전 몇 초 동안 인계 메모에서 문의와 남은 일을 읽습니다. 다 읽지 못했으면 인사한 뒤 "접수된 내용을 잠시 확인하겠습니다"라고 말하고 읽습니다.`,
        `In the few seconds before the call connects, read the request and what is left to do in the handoff memo. If you could not finish, greet the customer, say "Let me check what we have on record for a moment", and read it.`,
      ),
      chat: tx(
        `첫 답을 쓰기 전에 인계 메모와 챗봇 대화의 마지막 몇 줄을 읽습니다.`,
        `Before you write your first reply, read the handoff memo and the last few lines of the chatbot conversation.`,
      ),
    },
    {
      title: tx('이름과 건을 말해 이어받기', 'Take over by name and request'),
      phone: tx(
        `"김하늘 고객님, 배송지 변경 건으로 연결되셨네요"처럼 이름과 건을 먼저 말합니다. 고객은 처음부터 다시 설명하지 않아도 된다는 것을 압니다.`,
        `Say the name and the request first, as in "Hello Haneul Kim, I see this is about changing your delivery address". The customer then knows there is no need to start again.`,
      ),
      chat: tx(
        `첫 답에 이름과 건을 씁니다. "정민아 고객님, 결제 오류 건 이어서 도와드리겠습니다."`,
        `Put the name and the request in your first reply: "Hello Mina Jung, I will carry on with your payment error."`,
      ),
    },
    { title: tx('빠진 것만 묻기', 'Ask only for what is missing'), phone: same.ask, chat: same.ask },
    { title: tx('메모와 다르면 고객 말을 따르고 기록하기', 'If the memo is wrong, follow the customer and log it'), phone: same.differ, chat: same.differ },
  ],
  memoNote: tx(
    `인계 메모의 칸은 예시입니다. 실제 화면은 회사의 시스템마다 다릅니다.`,
    `The fields of the handoff memo are an example. Real screens differ from one company's system to another.`,
  ),

  practiceHeading: tx('30초 연습', '30-second practice'),
  practiceIntro: tx('인계 메모를 읽고 첫 마디를 고르세요.', 'Read the handoff memo and choose your first words.'),
  memoLabel: tx('인계 메모', 'Handoff memo'),
  memoTag: tx('예시', 'Example'),
  optionsLabel: tx('첫 마디', 'First words'),
  memoField: {
    customer: tx('고객', 'Customer'),
    issue: tx('문의', 'Request'),
    done: tx('봇이 한 일', 'Done by the bot'),
    left: tx('남은 일', 'Left to do'),
    firstPhone: tx('고객의 첫 마디', `Customer's first words`),
    firstChat: tx('고객의 첫 메시지', `Customer's first message`),
  },
  progress: tx('상황 {i} / {n}', 'Situation {i} of {n}'),
  practice: {
    phone: [
      {
        memo: {
          customer: tx('김하늘', 'Haneul Kim'),
          issue: tx('배송지 변경', 'Change of delivery address'),
          done: tx('본인 확인, 주문 조회', 'Identity check, order lookup'),
          left: tx('새 주소 받기', 'Get the new address'),
        },
        options: [
          option('a', tx(
            `안녕하세요, 고객센터입니다. 어떤 일로 연락 주셨는지 말씀해 주시겠어요?`,
            `Hello, this is customer service. Could you tell me what you are calling about today?`,
          ), note.restartPhone),
          option('b', tx(
            `김하늘 고객님, 배송지 변경 건으로 연결되셨네요. 새 주소만 말씀해 주시겠어요?`,
            `Hello Haneul Kim, I see this is about changing your delivery address. May I just have the new address?`,
          ), tx(`이름과 건을 말해 이어받고, 남은 일만 물었습니다.`, `You took over by name and request, and asked only for what is left.`), true),
          option('c', tx(
            `김하늘 고객님, 배송지 변경은 처리해 드렸습니다. 더 도와드릴 일이 있으실까요?`,
            `Hello Haneul Kim, your delivery address has been changed. Is there anything else I can help you with today?`,
          ), tx(`새 주소를 아직 받지 않았습니다. 남은 일을 건너뛰면 안 됩니다.`, `You have not been given the new address yet. Do not skip what is left to do.`)),
        ],
      },
      {
        memo: {
          customer: tx('박준영', 'Junyoung Park'),
          issue: tx('환불 요청', 'Refund request'),
          done: tx('주문 조회', 'Order lookup'),
          left: tx('환불 접수', 'File the refund'),
        },
        options: [
          option('a', tx(
            `박준영 고객님, 환불 요청 건으로 연결되셨네요. 본인 확인 후 환불 사유만 여쭙겠습니다.`,
            `Hello Junyoung Park, I see this is about a refund. Once I have confirmed your identity, I only need the reason.`,
          ), tx(`메모에 없는 본인 확인과 환불 사유만 채웠습니다.`, `You filled in only what the memo lacks: the identity check and the reason for the refund.`), true),
          option('b', tx(
            `박준영 고객님, 확인을 위해 주문 번호와 주문하신 상품, 주문 날짜부터 다시 말씀해 주시겠어요?`,
            `Hello Junyoung Park, to check, could you tell me again your order number, the item you ordered and the order date?`,
          ), note.askedAgain),
          option('c', tx(
            `박준영 고객님, 환불 요청 건이네요. 지금 바로 환불 접수해 드리겠습니다.`,
            `Hello Junyoung Park, I see this is about a refund. I will file the refund for you right away.`,
          ), tx(`메모에 본인 확인 기록과 환불 사유가 없습니다. 확인 없이 처리하면 안 됩니다.`, `The memo shows no identity check and no reason for the refund. Do not process it unchecked.`)),
        ],
      },
      {
        memo: {
          customer: tx('이서연', 'Seoyeon Lee'),
          issue: tx('예약 취소', 'Booking cancellation'),
          done: tx('본인 확인, 예약 조회', 'Identity check, booking lookup'),
          left: tx('취소 접수', 'File the cancellation'),
          first: tx(`"취소가 아니라 날짜를 바꾸고 싶다고 했는데요."`, `"I said I want to change the date, not cancel."`),
        },
        options: [
          option('a', tx(
            `메모에는 예약 취소로 접수되어 있어서, 우선 취소로 진행해 드린 뒤 다시 안내드리겠습니다.`,
            `The memo says this is a cancellation, so I will cancel the booking first and then come back to you.`,
          ), tx(`메모는 AI가 정리한 것이라 틀릴 수 있습니다. 고객의 말을 따릅니다.`, `The memo was written by AI, so it can be wrong. Follow what the customer says.`)),
          option('b', tx(
            `죄송하지만 확인이 필요해서요, 번거로우시겠지만 처음부터 다시 한번 말씀해 주시겠어요?`,
            `I am sorry, I need to check. I know it is a nuisance, but could you tell me everything again from the start?`,
          ), note.oneDifference),
          option('c', tx(
            `죄송합니다, 제가 전달받은 내용과 달랐네요. 날짜 변경으로 다시 확인하겠습니다.`,
            `I am sorry, that is not what was passed on to me. Let me look at this again as a date change.`,
          ), note.followed, true),
        ],
      },
    ],
    chat: [
      {
        memo: {
          customer: tx('정민아', 'Mina Jung'),
          issue: tx('결제 오류', 'Payment error'),
          done: tx('본인 확인, 결제 내역 조회(카드 승인 실패 1건)', 'Identity check, payment history lookup (one declined card payment)'),
          left: tx('다른 결제 수단 안내', 'Suggest another way to pay'),
        },
        options: [
          option('a', tx(
            `정민아 고객님, 결제 오류 건 이어서 도와드리겠습니다. 다른 결제 수단으로 시도해 보시겠어요?`,
            `Hello Mina Jung, I will carry on with your payment error. Would you like to try another way to pay?`,
          ), tx(`이름과 건을 써서 이어받고, 남은 일로 바로 갔습니다.`, `You took over by name and request, and went straight to what is left.`), true),
          option('b', tx(
            `정민아 고객님, 결제가 정상적으로 완료되었습니다. 이용해 주셔서 감사합니다. 좋은 하루 보내세요.`,
            `Hello Mina Jung, your payment has gone through. Thank you for shopping with us, and have a good day.`,
          ), tx(`결제는 아직 되지 않았습니다. 남은 일을 건너뛰면 안 됩니다.`, `The payment has not gone through yet. Do not skip what is left to do.`)),
          option('c', tx(
            `안녕하세요, 고객센터입니다. 어떤 문제로 문의 주셨는지 자세히 알려 주시겠어요?`,
            `Hello, this is customer service. Could you tell me in detail what the problem is?`,
          ), note.restartChat),
        ],
      },
      {
        memo: {
          customer: tx('최도윤', 'Doyun Choi'),
          issue: tx('사이즈 교환 요청', 'Size exchange request'),
          done: tx('본인 확인, 주문 조회', 'Identity check, order lookup'),
          left: tx('교환 접수', 'File the exchange'),
        },
        options: [
          option('a', tx(
            `최도윤 고객님, 확인을 위해 주문하신 상품과 주문 번호를 다시 한번 알려 주시겠어요?`,
            `Hello Doyun Choi, to check, could you tell me once more the item you ordered and your order number?`,
          ), note.askedAgain),
          option('b', tx(
            `최도윤 고객님, 교환 요청 건 이어서 도와드리겠습니다. 어떤 사이즈로 바꿔 드릴까요?`,
            `Hello Doyun Choi, I will carry on with your exchange request. Which size would you like instead?`,
          ), tx(`메모에 없는 것 하나만 물었습니다.`, `You asked only for the one thing the memo lacks.`), true),
          option('c', tx(
            `최도윤 고객님, 교환 접수해 드렸습니다. 같은 사이즈로 다시 보내 드리겠습니다.`,
            `Hello Doyun Choi, I have filed the exchange. We will send you the same size again.`,
          ), tx(`바꿀 사이즈가 메모에 없습니다. 묻지 않고 정하면 안 됩니다.`, `The memo does not say which size to change to. Do not decide without asking.`)),
        ],
      },
      {
        memo: {
          customer: tx('한지우', 'Jiwoo Han'),
          issue: tx('쿠폰 적용 오류', 'Coupon not applied'),
          done: tx('본인 확인, 쿠폰 조회', 'Identity check, coupon lookup'),
          left: tx('쿠폰 다시 적용', 'Apply the coupon again'),
          first: tx(`"쿠폰 문제가 아니라 포인트가 사라졌다고 썼는데요."`, `"I wrote that my points disappeared, not that the coupon failed."`),
        },
        options: [
          option('a', tx(
            `죄송하지만 확인이 필요해서요, 번거로우시겠지만 처음부터 다시 한번 설명해 주시겠어요?`,
            `I am sorry, I need to check. I know it is a nuisance, but could you explain everything again from the start?`,
          ), note.oneDifference),
          option('b', tx(
            `한지우 고객님, 쿠폰을 다시 적용해 드렸습니다. 결제 화면에서 확인해 보시겠어요?`,
            `Hello Jiwoo Han, I have applied the coupon again for you. Could you check it on the payment screen, please?`,
          ), tx(`메모만 믿고 처리했습니다. 고객의 말이 메모와 다르면 고객의 말을 따릅니다.`, `You acted on the memo alone. When the customer says something different, follow the customer.`)),
          option('c', tx(
            `죄송합니다, 제가 전달받은 내용과 달랐네요. 포인트 건으로 다시 확인하겠습니다.`,
            `I am sorry, that is not what was passed on to me. Let me look at this again as a points issue.`,
          ), note.followed, true),
        ],
      },
    ],
  },
  right: tx('맞습니다.', `That's right.`),
  wrong: tx('아쉽습니다.', 'Not quite.'),
  next: tx('다음 상황', 'Next situation'),
  finish: tx('결과 보기', 'See the result'),
  score: tx('3개 중 {n}개를 맞혔습니다.', 'You got {n} of 3.'),
  again: tx('다시 하기', 'Try again'),

  // --- team leader screen ---
  verdict: {
    cost: tx(
      `하루 {n}건에서 고객이 같은 말을 다시 합니다. 상담 시간으로 하루 {h}시간이고, 그 때문에 상담사 {m}명이 더 필요합니다.`,
      `In {n} contacts a day the customer says the same thing again. That is {h} hours of handling time a day. Extra staff needed: {m}.`,
    ),
    free: tx(
      `하루 {n}건에서 고객이 같은 말을 다시 합니다. 상담 시간으로 하루 {h}시간입니다. 지금 인원으로 감당되지만, 고객의 불편은 이 숫자에 잡히지 않습니다.`,
      `In {n} contacts a day the customer says the same thing again. That is {h} hours of handling time a day. The team you have can absorb it, but the customer's trouble does not show in this number.`,
    ),
    none: tx(
      `다시 설명하는 고객이 없습니다. 넘어온 문의를 모두 메모로 이어받고 있습니다.`,
      `No customer has to explain again. Every handed-over contact is taken over from the memo.`,
    ),
  },
  tableHeading: tx('다시 설명하는 시간이 드는 곳', 'Where the repeated explanations cost time'),
  tableNote: tx(
    `평균 처리 시간과 필요 인원은 "이어받을 때 → 다시 물을 때" 순서입니다.`,
    `Average handle time and staff needed read "taking over → asking again".`,
  ),
  col: {
    channel: tx('채널', 'Channel'),
    repeated: tx('다시 설명하는 건수', 'Contacts explained again'),
    aht: tx('평균 처리 시간 (AHT)', 'Average handle time (AHT)'),
    needed: tx('필요 인원', 'Staff needed'),
  },
  totalRow: tx('합계', 'Total'),
  cell: {
    count: tx('{n}건', '{n}'),
    aht: tx('{a}분 → {b}분', '{a} min → {b} min'),
    people: tx('{a}명 → {b}명', '{a} → {b}'),
    extra: tx(' (+{m})', ' (+{m})'),
  },
  inputsHeading: tx('바꿔 볼 값', 'Values to change'),
  exampleTag: tx('예시 가정', 'Example assumption'),
  label: {
    handoffShare: tx('봇에서 넘어오는 문의', 'Contacts handed over by the bot'),
    repeatShare: tx('다시 설명하는 고객', 'Customers who explain again'),
    repeatMin: tx('다시 설명하는 시간', 'Time spent explaining again'),
  },
  hint: {
    handoffShare: tx(
      `상담사가 받는 문의 가운데 보이스봇이나 챗봇에서 넘어온 비율입니다.`,
      `Of the contacts agents handle, the share handed over by the voicebot or chatbot.`,
    ),
    repeatShare: tx(
      `넘어온 고객 가운데 같은 내용을 상담사에게 다시 말하는 비율입니다. 메모를 읽고 이어받으면 줄어듭니다.`,
      `Of the customers handed over, the share who tell the agent the same thing again. It falls when agents take over from the memo.`,
    ),
    repeatMin: tx(
      `한 건에서 고객이 다시 설명하고 상담사가 다시 묻는 데 드는 시간입니다.`,
      `The time in one contact that the customer spends explaining again and the agent spends asking again.`,
    ),
  },
  unit: {
    percent: tx('%', '%'),
    min: tx('분', ' min'),
  },
  centerNote: tx(
    `전화 하루 {phone}건, 채팅 하루 {chat}건인 인력 산정 실험실의 예시 센터로 계산합니다.`,
    `Worked out for the Staffing Lab's example center: {phone} calls and {chat} chats a day.`,
  ),
  limitsSummary: tx('이 실험실이 보지 않는 것', 'What this lab leaves out'),
  limits: [
    tx(`봇이 스스로 해결한 문의로 줄어드는 인원은 계산하지 않습니다.`, `It does not count the staff saved by contacts the bot solves on its own.`),
    tx(`다시 설명한 고객의 불만과 재문의는 숫자에 넣지 않았습니다.`, `Complaints and repeat contacts from customers who had to explain again are not in the numbers.`),
    tx(`이메일은 뺐습니다. 인계가 바로 일어나는 전화와 채팅만 봅니다.`, `Email is left out. The lab looks only at phone and chat, where the handoff happens on the spot.`),
    tx(`인계 메모의 품질은 시스템마다 다릅니다. 모든 값은 예시입니다.`, `The quality of a handoff memo differs from system to system. Every value is an example.`),
  ],

  // --- market evidence (read on 2026-12-07; summaries, not quotations) ---
  evidenceSummary: tx('시장 근거', 'Market evidence'),
  evidence: [
    tx(
      `Gartner (2026년 8월, 고객 3,566명): 87%가 생성형 AI를 쓰는 회사라도 사람 상담사에게 갈 수 있어야 한다고 답했습니다. AI는 정보를 모으고 의도를 파악하는 데 쓰고, 사람으로 가는 길을 분명히 두라고 권했습니다.`,
      `Gartner (August 2026, 3,566 customers): 87% say a company that uses generative AI for service must still offer a way to reach a human agent. It advises using AI to gather information and understand intent, and keeping a clear path to a person.`,
    ),
    tx(
      `Capgemini (2026년): 사람에게 넘길 때는 맥락을 함께 넘겨 고객이 다시 설명하지 않게 하라고 했습니다.`,
      `Capgemini (2026): when handing over to a person, pass the context along so that the customer does not have to explain again.`,
    ),
    tx(
      `McKinsey (2026년 2월, 고객센터 리더와 임원 440명): 사람은 복잡하고 중요한 상담에 집중하게 된다고 봤고, 응답자의 70% 가까이가 공감과 신뢰에는 늘 사람이 필요하다고 답했습니다.`,
      `McKinsey (February 2026, 440 customer care leaders and executives): it expects people to focus on complex, high-stakes contacts, and nearly 70% of respondents agree that empathy and trust will always need a person.`,
    ),
  ],
  evidenceNote: tx(
    `전망과 설문은 발표한 회사의 관점입니다. 정확한 수치보다 방향으로 읽으세요.`,
    `Forecasts and surveys reflect the view of the firm that published them. Read them for direction rather than exact figures.`,
  ),
  evidenceLink: tx('참고 자료에서 원문 보기', 'See the sources in References'),
};
