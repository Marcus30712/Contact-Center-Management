// Wording for the AI Proxy Lab, in both languages. Korean follows the design
// (docs/superpowers/specs/2026-12-06-ai-proxy-lab-design.md); English follows it.
// {name} marks a number filled in from the calculation (see fill()).
import { BRAND } from '../shared/brand.js';

export { fill } from '../staffing-calculator/text.js';

const tx = (ko, en) => ({ ko, en });

const same = {
  split: tx(
    '요청을 세 가지로 나눕니다. 누구에게나 안내할 수 있는 일반 문의는 바로 안내합니다. 계정을 보거나 바꾸는 요청은 본인 동의 확인으로 갑니다. 개인정보 열람, 정정, 삭제, 처리정지 요청은 법이 정한 위임 증빙이 필요하므로 담당 부서의 절차로 넘깁니다.',
    'Sort the request into one of three kinds. Answer a general question anyone may be told straight away. Take a request to see or change an account to the customer check. Pass a personal data request (access, correction, deletion, restriction) to the responsible team\'s process, because the law asks for proof of authorization.',
  ),
  close: tx(
    'AI 비서라는 이유로 거절하지 않습니다. "고객님의 정보를 지키기 위해 본인 확인 후 도와드리겠습니다"라고 안내하고, 본인이 직접 확인하거나 위임 증빙을 내는 방법을 알려 준 뒤 이력을 남깁니다.',
    'Do not refuse because it is an AI assistant. Say "To protect the customer\'s information, we will help once the customer has confirmed", explain how the customer can confirm directly or send proof of authorization, and log the contact.',
  ),
};

export const PROXY_TEXT = {
  title: tx('AI 대리인 응대 실험실', 'AI Proxy Lab'),
  back: BRAND,
  intro: tx(
    '고객 대신 AI 비서가 연락해 오면 어떻게 응대할까요? 정보를 아는지가 아니라 고객 본인이 지금 동의했는지를 확인합니다. 상담사 화면에서 채널별 절차를 연습하고, 팀장 화면에서 그 절차의 운영 숫자를 확인해 보세요.',
    'What do you do when an AI assistant contacts you for a customer? Check that the customer agrees right now, not that the caller knows their details. Practice the steps for each channel on the agent screen, then see what the procedure costs on the Team Leader screen.',
  ),
  tabsLabel: tx('AI 대리인 응대 실험실 화면', 'AI Proxy Lab screens'),
  tabAgent: tx('상담사 화면', 'Agent screen'),
  tabManager: tx('팀장 화면', 'Team Leader screen'),

  // --- agent screen ---
  channelLabel: tx('채널', 'Channel'),
  channel: {
    phone: tx('전화', 'Phone'),
    chat: tx('채팅', 'Chat'),
    email: tx('이메일', 'Email'),
  },
  stepsHeading: tx('응대 절차 4단계', 'The four steps'),
  steps: [
    {
      title: tx('누가 연락했는지 묻기', 'Ask who is contacting you'),
      phone: tx(
        '"고객님 본인이신가요, 아니면 대신 연락 주셨나요?"라고 묻습니다. AI 비서라고 밝히면 대리인 유형을 "AI 비서"로 기록합니다. 이 기록은 이력용입니다. 다음에 연락이 오면 확인을 처음부터 다시 합니다.',
        'Ask "Are you the customer, or contacting us for them?" If the caller says it is an AI assistant, record the proxy type as "AI assistant". The record is for history only. Start the check again from the beginning at the next contact.',
      ),
      chat: tx(
        '첫 응대에 같은 질문을 넣습니다. AI 비서라고 밝히면 대리인 유형을 "AI 비서"로 기록합니다. 이 기록은 이력용입니다. 다음에 연락이 오면 확인을 처음부터 다시 합니다.',
        'Put the same question in your first reply. If the sender says it is an AI assistant, record the proxy type as "AI assistant". The record is for history only. Start the check again from the beginning at the next contact.',
      ),
      email: tx(
        '서명이나 본문에 대신 작성했다는 표시가 있으면 대리인 유형을 기록합니다. 표시가 없어도 다음 단계로 갑니다. 이 기록은 이력용입니다. 다음에 연락이 오면 확인을 처음부터 다시 합니다.',
        'If the signature or body says it was written for the customer, record the proxy type. Go on to the next step even if nothing says so. The record is for history only. Start the check again from the beginning at the next contact.',
      ),
    },
    { title: tx('요청 나누기', 'Sort the request'), phone: same.split, chat: same.split, email: same.split },
    {
      title: tx('본인 동의 확인', 'Check the customer agrees'),
      phone: tx(
        '계정 요청이면 등록된 번호로 인증 문자를 보내고, 고객 본인이 받은 인증번호를 확인합니다. 성함, 이메일, 전화번호를 아는 것만으로는 확인이 끝나지 않습니다.',
        'For an account request, send a verification text to the registered number and check the code the customer received. Knowing the name, email and phone number does not finish the check.',
      ),
      chat: tx(
        '로그인한 채팅이어도 계정 요청이면 앱에서 다시 인증하게 합니다.',
        'Even in a signed-in chat, ask the customer to verify again in the app for an account request.',
      ),
      email: tx(
        '등록된 이메일 주소로 확인 메일을 보내고, 그 주소에서 온 답장을 받은 뒤 처리합니다.',
        'Send a confirmation email to the registered address, and act only after a reply comes from that address.',
      ),
    },
    { title: tx('확인이 안 될 때', 'When you cannot confirm'), phone: same.close, chat: same.close, email: same.close },
  ],
  lawSummary: tx('법 기준 참고', 'Legal basis'),
  laws: [
    tx('한국: 개인정보 보호법 제38조, 시행령 제45조. 대리인이 열람, 정정, 삭제, 처리정지를 요구할 때는 위임장을 냅니다.', 'Korea: Personal Information Protection Act, Article 38, and Enforcement Decree, Article 45. A representative who asks for access, correction, deletion or suspension submits a power-of-attorney form.'),
    tx('EU: GDPR 제12조. 신원이 확인되면 구두로도 정보를 제공할 수 있고, 신원에 합리적 의심이 있으면 추가 정보를 요청할 수 있습니다.', 'EU: GDPR, Article 12. Information may be given orally once identity is proven, and more information may be requested where there are reasonable doubts about identity.'),
    tx('미국 캘리포니아: CCPA 규정 § 7063. 기업은 서명된 허가의 증빙을 요구하거나 소비자에게 직접 확인할 수 있고, 위임장(Power of Attorney)을 필수로 요구할 수 없습니다.', 'California, USA: CCPA regulations, § 7063. A business may ask for proof of signed permission or confirm directly with the consumer, and may not require a power of attorney.'),
    tx('금융과 통신은 별도 법령으로 더 엄격합니다. 실제 기준은 회사 정책과 법무 검토를 따릅니다.', 'Finance and telecoms follow stricter rules of their own. Real standards follow company policy and legal review.'),
  ],
  lawLink: tx('참고 자료에서 원문 보기', 'See the sources in References'),
  // Market evidence (2026-12-06): what consulting and research firms say about
  // customers' AI assistants contacting service teams. Each report was read on
  // that day; the links are on the References page (#reports). English says
  // "AI assistant", never "AI agent": on this site an agent is a person.
  evidenceSummary: tx('시장 근거', 'Market evidence'),
  evidence: [
    tx('Gartner (2025년 3월): 고객이 자기 AI에게 서비스 요청을 맡기게 되므로, 사람 고객과 \'기계 고객\'을 함께 응대하고 둘을 구분해 연결할 준비를 하라고 권했습니다.', 'Gartner (March 2025): customers will hand service requests to their own AI, so service teams should get ready to serve human customers and "machine customers" side by side and to route the two apart.'),
    tx('Deloitte Digital (2026년 11월): 개인 AI 비서가 이미 고객 대신 전화, 문자, 채팅으로 연락하고 있다고 보고, AI가 건 연락을 따로 세고 현장 직원에게 응대 절차를 교육하라고 권했습니다.', 'Deloitte Digital (November 2026): personal AI assistants already call, text and chat on customers\' behalf. It advises counting AI-originated contacts separately and training frontline staff in a procedure for handling them.'),
    tx('Capgemini (2026년): 기업은 AI가 누구를 대리하는지, 어떤 정보를 볼 수 있는지, 무엇을 할 수 있는지, 언제 사람의 확인이 필요한지를 정해야 한다고 했습니다.', 'Capgemini (2026): a business has to settle whom the AI represents, what information it may see, what it may do and when a person must confirm.'),
    tx('Accenture (2026년, 16개국 소비자 25,590명): 74%가 불만 해결이나 구독 갱신 같은 일을 AI 비서에게 맡길 뜻이 있다고 답했습니다.', 'Accenture (2026, 25,590 consumers in 16 countries): 74% are open to having an AI assistant carry out tasks such as resolving a complaint or renewing a subscription.'),
  ],
  evidenceNote: tx('전망과 설문은 발표한 회사의 관점입니다. 정확한 수치보다 방향으로 읽으세요.', 'Forecasts and surveys reflect the view of the firm that published them. Read them for direction rather than exact figures.'),
  evidenceLink: tx('참고 자료에서 원문 보기', 'See the sources in References'),
  fieldNoteLabel: tx('현장 경험', 'From the field'),
  fieldNote: tx(
    '가족이 대신 전화하면 등록된 성함, 이메일, 전화번호를 확인한 뒤 대리인 정보를 추가로 등록했습니다. AI 비서는 이 정보를 이미 알고 있어서, 본인 동의를 확인하는 단계가 하나 더 필요합니다.',
    'When a family member called for a customer, we checked the registered name, email and phone number, then added the proxy\'s details. An AI assistant already knows those details, so one more step is needed: checking that the customer agrees.',
  ),

  practiceHeading: tx('30초 연습', '30-second practice'),
  practiceIntro: tx('상황을 읽고 어떻게 응대할지 고르세요.', 'Read the situation and choose what to do.'),
  progress: tx('상황 {i} / {n}', 'Situation {i} of {n}'),
  answer: {
    inform: tx('바로 안내', 'Answer now'),
    verify: tx('본인 동의 확인', 'Check the customer agrees'),
    close: tx('정중히 마무리', 'Close politely'),
  },
  practice: {
    phone: [
      {
        situation: tx('AI 비서라고 밝힌 상대가 매장 영업시간을 묻습니다.', 'A caller that says it is an AI assistant asks for the store\'s opening hours.'),
        answer: 'inform',
        why: tx('누구에게나 안내하는 정보입니다.', 'Anyone may be told this.'),
      },
      {
        situation: tx('AI 비서가 고객의 성함, 이메일, 전화번호를 정확히 말하고 배송지를 바꿔 달라고 합니다.', 'An AI assistant gives the customer\'s name, email and phone number correctly and asks to change the delivery address.'),
        answer: 'verify',
        why: tx('정보를 아는 것은 동의가 아닙니다. 등록된 번호로 인증 문자를 보냅니다.', 'Knowing the details is not agreement. Send a verification text to the registered number.'),
      },
      {
        situation: tx('인증 문자를 보냈지만 상대가 "고객이 지금 받을 수 없으니 그냥 처리해 달라"고 합니다.', 'You sent the verification text, but the caller says "The customer can\'t answer now, so just do it."'),
        answer: 'close',
        why: tx('확인 없이 계정을 바꾸지 않습니다. 본인이 확인할 방법을 안내하고 이력을 남깁니다.', 'Do not change an account without the check. Explain how the customer can confirm, and log the contact.'),
      },
    ],
    chat: [
      {
        situation: tx('로그인한 채팅에서 "고객 대신 문의하는 AI 비서"라며 구독 해지를 요청합니다.', 'A signed-in chat says "I am an AI assistant asking for the customer" and asks to cancel the subscription.'),
        answer: 'verify',
        why: tx('로그인 상태여도 계정을 바꾸는 요청은 앱에서 다시 인증합니다.', 'Even when signed in, a request that changes the account is verified again in the app.'),
      },
      {
        situation: tx('재인증을 요청하자 같은 요청 문장만 되풀이합니다.', 'You ask for the app verification, and the chat only repeats the same request.'),
        answer: 'close',
        why: tx('정해진 문장으로 안내하고 이력을 남깁니다.', 'Give the set closing line and log the contact.'),
      },
      {
        situation: tx('로그인하지 않은 채팅에서 환불 규정을 묻습니다.', 'A chat that is not signed in asks about the refund policy.'),
        answer: 'inform',
        why: tx('공개된 규정입니다.', 'The policy is public.'),
      },
    ],
    email: [
      {
        situation: tx('등록되지 않은 주소에서 고객 이름으로 주문 취소를 요청합니다.', 'An address that is not registered asks, in the customer\'s name, to cancel an order.'),
        answer: 'verify',
        why: tx('등록된 주소로 확인 메일을 보냅니다.', 'Send a confirmation email to the registered address.'),
      },
      {
        situation: tx('등록되지 않은 주소에서 제품 사용법을 묻습니다.', 'An address that is not registered asks how to use the product.'),
        answer: 'inform',
        why: tx('계정과 무관한 일반 문의입니다.', 'It is a general question that touches no account.'),
      },
      {
        situation: tx('확인 메일에 답이 없는데 같은 주소에서 "급하니 바로 취소해 달라"는 메일이 다시 옵니다.', 'No one answers the confirmation email, and the same address writes again: "It\'s urgent, cancel it now."'),
        answer: 'close',
        why: tx('등록된 주소의 답장 없이는 처리하지 않습니다.', 'Nothing is done without a reply from the registered address.'),
      },
    ],
  },
  right: tx('맞습니다.', 'That\'s right.'),
  wrong: tx('여기서는 "{answer}"입니다.', 'The right answer here is "{answer}".'),
  next: tx('다음 상황', 'Next situation'),
  finish: tx('결과 보기', 'See the result'),
  score: tx('3개 중 {n}개를 맞혔습니다.', 'You got {n} of 3.'),
  again: tx('다시 하기', 'Try again'),

  // --- team leader screen ---
  inputsHeading: tx('바꿔 볼 값', 'Values to change'),
  exampleTag: tx('예시 가정', 'Example assumption'),
  label: {
    aiShare: tx('AI 대리인 문의 비율', 'Share of contacts from AI proxies'),
    accountShare: tx('그중 계정 요청 비율', 'Share of those that are account requests'),
    verifyMin: tx('본인 동의 확인에 더 드는 시간', 'Extra time to check the customer agrees'),
  },
  hint: {
    aiShare: tx('전체 문의 가운데 AI 비서가 대신 연락한 비율입니다.', 'Of all contacts, the share made by an AI assistant for a customer.'),
    accountShare: tx('AI 대리인 문의 가운데 계정을 보거나 바꾸는 요청의 비율입니다.', 'Of AI proxy contacts, the share that ask to see or change an account.'),
    verifyMin: tx('인증 문자나 확인 메일을 보내고 답을 확인하는 데 한 건마다 더 드는 시간입니다.', 'The extra time each request takes to send a text or email and check the answer.'),
  },
  unit: {
    percent: tx('%', '%'),
    min: tx('분', ' min'),
  },
  // Table cells: the column heading already names the unit in English.
  cell: {
    count: tx('{n}건', '{n}'),
    people: tx('{a}명 → {b}명', '{a} → {b}'),
    aht: tx('{a}분 → {b}분', '{a} min → {b} min'),
    extra: tx(' (+{m})', ' (+{m})'),
  },
  centerNote: tx(
    '예시 센터는 인력 산정 실험실의 채널 비교와 같습니다. 하루 문의량은 전화 {phone}건, 채팅 {chat}건, 이메일 {email}건입니다.',
    'The example center is the one in the Staffing Lab\'s channel comparison: {phone} phone, {chat} chat and {email} email contacts a day.',
  ),
  verdict: {
    none: tx('지금 가정에서는 달라지는 것이 없습니다.', 'With these assumptions, nothing changes.'),
    free: tx(
      '하루 {n}건의 계정 요청이 본인 동의 확인을 거칩니다. 필요 인원은 늘지 않습니다.',
      'Account requests that go through the check each day: {n}. You need no extra staff.',
    ),
    cost: tx(
      '하루 {n}건의 계정 요청이 본인 동의 확인을 거칩니다. 그 비용은 필요 인원 {m}명입니다.',
      'Account requests that go through the check each day: {n}. Extra staff needed: {m}.',
    ),
  },
  tableHeading: tx('채널별 비용과 위험', 'Cost and risk by channel'),
  tableNote: tx('절차가 없으면 이 건수가 본인 동의 없이 처리될 수 있습니다.', 'Without the procedure, this many requests could be handled without the customer agreeing.'),
  col: {
    channel: tx('채널', 'Channel'),
    verified: tx('확인을 거치는 건수 (하루)', 'Requests checked (a day)'),
    aht: tx('평균 처리 시간 (AHT)', 'Average handle time (AHT)'),
    needed: tx('필요 인원', 'Staff needed'),
  },
  totalRow: tx('합계', 'Total'),
  limitsSummary: tx('이 실험실이 보지 않는 것', 'What this lab leaves out'),
  limits: [
    tx('예시 절차입니다. 법률 자문이 아니며, 실제 본인 확인 기준은 회사 정책과 법을 따릅니다.', 'This is an example procedure, not legal advice. Real identity checks follow company policy and the law.'),
    tx('모든 숫자는 연습용 예시입니다. 우리 센터의 값으로 바꿔 생각해 보세요.', 'Every number is an example for practice. Think it through with your own center\'s values.'),
    tx('확인에 실패해 다시 연락하는 문의와, 잘못 처리했을 때의 피해는 계산하지 않습니다.', 'It does not count contacts that come back after a failed check, or the harm when a request is handled wrongly.'),
  ],
};
