// Wording for the references page, in both languages.
import { BRAND } from '../shared/brand.js';
export const PYWORKFORCE_URL = 'https://github.com/rodrigo-arenas/pyworkforce';

export const REFERENCES_TEXT = {
  title: { ko: '참고 자료', en: 'References' },
  intro: {
    ko: 'CX 2회차가 무엇을 바탕으로 만들어졌는지 밝힙니다.',
    en: 'What CX Replay is built on.',
  },
  back: BRAND,
  basisHeading: { ko: '바탕 자료', en: 'Foundation' },
  codex: {
    ko: 'BPO Contact Center Operation Codex 2.0 — BPO 고객센터 운영의 원칙, 관리 프로토콜, 성장 로드맵, 팀별 청사진, 표준 운영 절차(SOP)를 정리한 운영 지침서. 작성: Marcus Shim.',
    en: 'BPO Contact Center Operation Codex 2.0 — an operations guide covering the principles, management protocols, growth roadmap, team blueprints, and standard operating procedures (SOPs) of BPO contact center operations. Author: Marcus Shim.',
  },
  openHeading: { ko: '참고한 공개 자료', en: 'Open resources we draw on' },
  pyworkforce: {
    ko: 'pyworkforce — 인력 산정과 스케줄링을 위한 오픈소스 도구(MIT 라이선스). 인력 산정 실험실의 계산 방식을 여기서 참고했고 결과를 대조했습니다.',
    en: 'pyworkforce — an open-source toolkit for staffing and scheduling (MIT license). The Staffing Lab follows its approach, and its results are checked against it.',
  },
  pyworkforceLink: { ko: 'GitHub에서 보기', en: 'View on GitHub' },
  labLink: { ko: '인력 산정 실험실 열기', en: 'Open the Staffing Lab' },
  lawHeading: { ko: '참고한 법령', en: 'Laws we checked' },
  lawIntro: {
    ko: 'AI 대리인 응대 실험실의 절차는 대리인이 개인정보 권리(열람, 정정, 삭제, 처리정지)를 대신 요청할 때의 아래 기준을 참고했습니다.',
    en: 'The AI Proxy Lab\'s procedure draws on these rules for when someone else makes a personal data request (access, correction, deletion, restriction) for a person.',
  },
  lawLink: { ko: '원문 보기', en: 'Read the source' },
  lawNote: {
    ko: '2026년 12월 6일에 원문을 확인했습니다. 법은 개정될 수 있고, 금융과 통신처럼 별도 법령으로 더 엄격한 업종이 있습니다. 법률 자문이 아니므로 실제 적용 전에 회사 정책과 법무 검토를 따르세요.',
    en: 'Sources checked on December 6, 2026. Laws change, and some sectors such as finance and telecoms follow stricter rules of their own. This is not legal advice; follow company policy and legal review before applying it.',
  },
  proxyLabLink: { ko: 'AI 대리인 응대 실험실 열기', en: 'Open the AI Proxy Lab' },
  reportHeading: { ko: '참고한 보고서', en: 'Reports we checked' },
  reportIntro: {
    ko: 'AI 대리인 응대 실험실이 다루는 상황, 곧 고객 대신 AI 비서가 연락해 오는 일을 컨설팅과 리서치 회사가 어떻게 보는지 아래 보고서에서 확인했습니다.',
    en: 'The AI Proxy Lab is about AI assistants contacting a company for a customer. These reports show how consulting and research firms see that.',
  },
  reportLink: { ko: '원문 보기', en: 'Read the source' },
  handoffReportIntro: {
    ko: 'AI 인계 실험실이 다루는 상황, 곧 센터의 보이스봇이나 챗봇이 풀지 못한 문의를 상담사에게 넘기는 일은 아래 보고서에서 확인했습니다.',
    en: 'The AI Handoff Lab is about a center\'s voicebot or chatbot passing a contact it could not solve to an agent. We checked how these reports see that.',
  },
  handoffLabLink: { ko: 'AI 인계 실험실 열기', en: 'Open the AI Handoff Lab' },
  aiMixReportIntro: {
    ko: '인력 산정 실험실의 "AI와 함께" 탭은 AI가 문의 일부를 해결할 때 필요한 상담사 인원을 다룹니다. 아래 Gartner 보고서 두 건을 확인했고, McKinsey 보고서는 위에 있습니다.',
    en: 'The Staffing Lab\'s "With AI" tab is about the agents needed when AI resolves part of the contacts. We checked the two Gartner reports below; the McKinsey report is above.',
  },
  aiMixLink: { ko: '"AI와 함께" 탭 열기', en: 'Open the "With AI" tab' },
  hardCallReportIntro: {
    ko: '어려운 콜 실험실이 다루는 상황, 곧 AI가 쉬운 문의를 가져간 뒤 사람에게 남는 어려운 콜은 아래 자료에서 확인했습니다.',
    en: 'The Hard Call Lab is about the hard calls left for people once AI takes the easy questions. We checked how the sources below see that.',
  },
  hardCallLabLink: { ko: '어려운 콜 실험실 열기', en: 'Open the Hard Call Lab' },
  reportNote: {
    ko: '2026년 12월 6일과 7일에 원문을 확인했습니다. 전망과 설문은 발표한 회사의 관점이므로, 정확한 수치보다 방향으로 읽으세요. 보고서의 문장은 옮겨 적지 않고 요지만 정리했습니다.',
    en: 'Sources checked on December 6 and 7, 2026. Forecasts and surveys reflect the view of the firm that published them, so read them for direction rather than exact figures. The reports are summarized here, not quoted.',
  },
  noteHeading: { ko: '안내', en: 'Note' },
  countryNote: {
    ko: '법과 제도는 국가마다 다를 수 있습니다. CX 2회차의 내용은 일반적인 운영 원칙이며, 실제 적용 전에 해당 국가와 조직의 규정을 확인하세요.',
    en: 'Laws and regulations differ from country to country. CX Replay describes general operating principles; check the rules of your own country and organization before applying them.',
  },
  licenseNote: {
    ko: '코드는 MIT 라이선스로, 강의 내용과 문안, 김미소 그림은 CC BY-NC-ND 4.0으로 공개합니다.',
    en: 'The code is published under the MIT license; the lesson content, wording and Miso Kim images under CC BY-NC-ND 4.0.',
  },
  privacyLink: { ko: '개인정보처리방침', en: 'Privacy Policy' },
  misoCredit: {
    ko: '캐릭터 김미소 이미지: Marcus Shim이 Google Gemini로 생성. CC BY-NC-ND 4.0을 따릅니다.',
    en: 'Character images of Miso Kim: created by Marcus Shim with Google Gemini. They follow CC BY-NC-ND 4.0.',
  },
};

// The three sources the AI Proxy Lab's procedure was checked against.
export const REFERENCE_LAWS = [
  {
    url: 'https://www.law.go.kr/LSW/lsInfoP.do?lsId=011357',
    text: {
      ko: '한국: 개인정보 보호법 제38조, 시행령 제45조. 정보주체는 열람, 정정, 삭제, 처리정지 요구를 대리인에게 맡길 수 있고, 대리인은 개인정보 보호위원회가 고시한 위임장을 냅니다.',
      en: 'Korea: Personal Information Protection Act, Article 38, and Enforcement Decree, Article 45. A person may have a representative make access, correction, deletion and suspension requests, and the representative submits the power-of-attorney form set by the Personal Information Protection Commission.',
    },
  },
  {
    url: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj',
    text: {
      ko: 'EU: GDPR 제12조. 신원이 다른 수단으로 확인되면 구두로도 정보를 제공할 수 있고, 요청한 사람의 신원에 합리적 의심이 있으면 추가 정보를 요청할 수 있습니다.',
      en: 'EU: GDPR, Article 12. Information may be given orally once identity is proven by other means, and more information may be requested where there are reasonable doubts about who is asking.',
    },
  },
  {
    url: 'https://www.law.cornell.edu/regulations/california/11-CCR-7063',
    text: {
      ko: '미국 캘리포니아: CCPA 규정 11 CCR § 7063. 대리인이 열람, 정정, 삭제를 요청하면 기업은 서명된 허가의 증빙을 요구하거나 소비자에게 직접 확인할 수 있고, 위임장(Power of Attorney)을 필수로 요구할 수 없습니다.',
      en: 'California, USA: CCPA regulations, 11 CCR § 7063. When an authorized agent makes a request to know, correct or delete, a business may ask for proof of signed permission or confirm directly with the consumer, and may not require a power of attorney.',
    },
  },
];

// The four reports behind the AI Proxy Lab's market evidence (2026-12-06).
// English says "AI assistant", never "AI agent": on this site an agent is a person.
export const REFERENCE_REPORTS = [
  {
    firm: 'Gartner',
    url: 'https://www.gartner.com/en/newsroom/press-releases/2025-03-05-gartner-predicts-agentic-ai-will-autonomously-resolve-80-percent-of-common-customer-service-issues-without-human-intervention-by-20290',
    text: {
      ko: 'Gartner (2025년 3월 5일 보도자료): 고객이 자기 AI에게 서비스 요청을 맡기게 되면서 서비스 조직은 사람 고객과 늘어나는 \'기계 고객\'을 함께 응대하게 된다고 봤습니다. AI가 만드는 문의량에 대비하고, 사람과 AI의 연락을 구분해 연결하며, 개인정보와 보안, 에스컬레이션을 다루는 AI 응대 방침을 정하라고 권했습니다.',
      en: 'Gartner (press release, March 5, 2025): as customers hand service requests to their own AI, service teams will serve human customers alongside a growing number of "machine customers". It advises planning for AI-driven volume, routing human and AI contacts apart, and setting AI interaction policies that cover data privacy, security and escalation.',
    },
  },
  {
    firm: 'Deloitte Digital',
    url: 'https://www.deloittedigital.com/us/en/insights/perspective/personal-ai-agents-customer-service.html',
    text: {
      ko: 'Deloitte Digital (2026년 11월 4일): 개인 AI 비서가 이미 고객 대신 불만을 접수하고 청구서에 이의를 제기하며 전화, 문자, 채팅으로 연락하고 있다고 봤습니다. AI가 건 연락을 사람의 연락과 따로 재고, 그런 연락을 어떻게 받을지 규칙으로 정하며, 현장 직원에게 분명한 응대 절차를 교육하고, AI가 어느 고객을 대리하고 무엇을 할 수 있는지 확인하는 장치를 두라고 권했습니다.',
      en: 'Deloitte Digital (November 4, 2026): personal AI assistants already file complaints, dispute bills and call, text and chat on customers\' behalf. It advises measuring AI-originated contacts apart from human ones, deciding by rule how such contacts are received, training frontline staff in a clear procedure, and adding a way to verify which customer an AI represents and what it may do.',
    },
  },
  {
    firm: 'Capgemini',
    url: 'https://www.capgemini.com/wp-content/uploads/2026/12/The-customer-is-getting-an-agent-whitepaper.pdf',
    text: {
      ko: 'Capgemini (2026년 백서): 고객이 목표를 자기 AI에게 맡기는 흐름을 다뤘습니다. 기업은 AI가 누구를 대리하는지, 어떤 정보를 볼 수 있는지, 어떤 일을 할 수 있는지, 언제 사람의 확인이 필요한지를 정하고, AI가 한 일을 기록으로 남겨야 한다고 했습니다. 고객센터는 판단과 공감이 필요한 예외를 맡는다고 봤습니다.',
      en: 'Capgemini (white paper, 2026): on customers handing their goals to their own AI. A business has to settle whom the AI represents, what information it may see, what it may do and when a person must confirm, and keep a record of what the AI did. The contact center takes the exceptions that need judgment and empathy.',
    },
  },
  {
    firm: 'Accenture',
    url: 'https://www.accenture.com/gb-en/insights/consulting/talk-my-ai-agent',
    text: {
      ko: 'Accenture (Consumer Pulse Research 2026): 16개국 소비자 25,590명을 2026년 1월에 조사했습니다. 74%가 불만 해결, 구독 갱신, 재주문 같은 일을 AI 비서가 대신 처리하는 데 열려 있다고 답했고, 보험, 통신, 공과금처럼 되풀이되는 서비스에서 맡기려는 뜻이 가장 높았습니다.',
      en: 'Accenture (Consumer Pulse Research 2026): a survey of 25,590 consumers in 16 countries in January 2026. 74% are open to an AI assistant carrying out tasks such as resolving complaints, renewing subscriptions and reordering, and openness is highest for recurring services such as insurance, telecoms and utilities.',
    },
  },
];

// The three reports behind the AI Handoff Lab's market evidence (2026-12-07).
// English says "agent" for a person and "voicebot", "chatbot" or "AI" for the machine.
export const REFERENCE_HANDOFF_REPORTS = [
  {
    firm: 'Gartner',
    url: 'https://www.gartner.com/en/newsroom/press-releases/2026-08-04-gartner-survey-finds-87-percent-of-customers-say-companies-using-genai-for-customer-service-must-provide-access-to-a-human-agent0',
    text: {
      ko: 'Gartner (2026년 8월 4일 보도자료): 고객 3,566명을 조사했습니다. 87%가 생성형 AI를 쓰는 회사라도 사람 상담사에게 갈 수 있어야 한다고 답했습니다. AI를 모든 문의의 필수 첫 단계로 두지 말고, 정보를 모으고 의도를 파악하는 데 쓰며, 사람으로 가는 길을 분명히 두라고 권했습니다.',
      en: 'Gartner (press release, August 4, 2026): a survey of 3,566 customers. 87% say a company that uses generative AI for service must still offer a way to reach a human agent. It advises against making AI a mandatory first step for every issue, and for using it to gather information and understand intent while keeping a clear path to a person.',
    },
  },
  {
    firm: 'Capgemini',
    url: 'https://www.capgemini.com/wp-content/uploads/2026/12/The-customer-is-getting-an-agent-whitepaper.pdf',
    text: {
      ko: 'Capgemini (2026년 백서): 사람에게 넘길 때는 맥락을 함께 넘겨 고객이 다시 설명하지 않게 하라고 했습니다. 사람이 끼어든 건마다 왜 사람이 필요했는지 묻고 앞 단계의 원인을 고치라고도 했습니다.',
      en: 'Capgemini (white paper, 2026): when handing over to a person, pass the context along so that the customer does not have to explain again. It also says to treat each case a person had to step into as a signal: ask why a person was needed and fix the cause upstream.',
    },
  },
  {
    firm: 'McKinsey',
    url: 'https://www.mckinsey.com/capabilities/operations/our-insights/building-trust-how-customer-care-leaders-pull-ahead-with-ai',
    text: {
      ko: 'McKinsey (2026년 2월 23일): 고객센터 리더와 임원 440명을 조사했습니다. 사람과 AI가 함께 일하는 환경에서 사람은 복잡하고 중요한 상담에 집중하게 된다고 봤고, 응답자의 70% 가까이가 공감과 신뢰에는 늘 사람이 필요하다고 답했습니다. AI가 처리 대상이 되는 문의의 최대 60%를 맡을 수 있다는 전망도 실었습니다.',
      en: 'McKinsey (February 23, 2026): a survey of 440 customer care leaders and executives. In a setting where people and AI work together, it expects people to focus on complex, high-stakes contacts, and nearly 70% of respondents agree that empathy and trust will always need a person. It also projects that AI could unlock up to 60% of addressable care volume.',
    },
  },
];

// The three sources behind the Hard Call Lab's market evidence (2026-12-07).
export const REFERENCE_HARDCALL_REPORTS = [
  {
    firm: 'CX Dive',
    url: 'https://www.customerexperiencedive.com/news/agents-are-overloaded-ai-often-makes-it-worse-experts-say/819123/',
    text: {
      ko: 'CX Dive (2026년 5월 기사): 기업이 단순 문의를 자동화하면서 상담사는 더 복잡하고 감정 소모가 큰 일을 맡게 됐다고 전했습니다. 판단과 사람의 손길이 필요한 예외 건이 늘었고, 가트너 조사에서 직원의 60%는 더 복잡한 업무를 원하지 않았습니다.',
      en: 'CX Dive (article, May 2026): as companies automate simpler inquiries, agents are handling more complex, emotionally charged work, more often edge cases that need judgment or a human touch. A Gartner survey it cites found that 60% of employees do not want more complex tasks.',
    },
  },
  {
    firm: 'Verint',
    url: 'https://www.verint.com/press-room/2026-press-releases/nearly-one-third-of-contact-center-agents-plan-to-quit-as-agent-experience-falls-short/',
    text: {
      ko: 'Verint (The State of Agent Experience 2026, 2026년 4월): 상담사 1,000명을 조사했습니다. 31%가 6개월 안에 지금 일을 그만둘 가능성이 높다고 답했고, 61%는 AI 때문에 더 복잡하고 기술적인 일을 맡게 될 것으로 봤습니다.',
      en: 'Verint (The State of Agent Experience 2026, April 2026): a survey of 1,000 contact center agents. 31% say they are likely to leave their current role within six months, and 61% expect AI to leave them with more complex and technical work.',
    },
  },
  {
    firm: 'Gartner',
    url: 'https://www.gartner.com/en/newsroom/press-releases/2026-09-02-gartner-finds-only-27-percent-of-customers-would-try-a-chatbot-again-after-a-negative-experience',
    text: {
      ko: 'Gartner (2026년 9월 2일): 2026년 2~3월에 고객 3,566명을 조사했습니다. 챗봇에서 나쁜 경험을 한 뒤 다시 써 보겠다는 고객은 27%였습니다. 챗봇이 확실히 풀지 못하면 사람으로 가는 길을 보여 주고, 이미 모은 정보와 맥락을 함께 넘기라고 권했습니다.',
      en: 'Gartner (September 2, 2026): a survey of 3,566 customers in February and March 2026. Only 27% would try a chatbot again after a negative experience. It advises that when a chatbot cannot resolve an issue with confidence, it should show a path to a person and pass along the information and context already collected.',
    },
  },
];

// The two Gartner reports behind the Staffing Lab's "With AI" tab (2026-12-07).
export const REFERENCE_AI_MIX_REPORTS = [
  {
    firm: 'Gartner',
    url: 'https://www.gartner.com/en/newsroom/press-releases/2026-03-31-gartner-predicts-over-50-percent-of-customer-service-organizations-will-double-their-technology-spend-by-2028',
    text: {
      ko: 'Gartner (2026년 3월 31일 보도자료): 고객서비스 리더 321명을 조사했습니다. AI 때문에 상담 인력을 줄였다는 조직은 20%였고, 2028년까지 절반이 넘는 조직이 기술 지출을 두 배로 늘리지만 그만큼 인력이 줄지는 않을 것으로 봤습니다. 자동화만으로 인력을 대체하려 하지 말고 인원을 급히 줄이지 말라고 권했습니다.',
      en: 'Gartner (press release, March 31, 2026): a survey of 321 customer service leaders. 20% of organizations said they had reduced agent headcount because of AI, and it expects over half to double technology spend by 2028 without an equal reduction in staff. It advises not relying on automation alone to replace the workforce and not cutting staff quickly.',
    },
  },
  {
    firm: 'Gartner',
    url: 'https://www.gartner.com/en/newsroom/press-releases/2026-01-26-gartner-predicts-genai-cost-per-resolution-for-customer-service-will-exceed-offshore-human-agent-costs-by-2030',
    text: {
      ko: 'Gartner (2026년 1월 26일 보도자료): 2030년이면 생성형 AI가 문의 한 건을 해결하는 비용이 3달러를 넘어 소비자 대상(B2C) 해외 상담사 상당수보다 비싸질 것으로 내다봤습니다. 데이터센터 비용 상승, AI 회사들의 수익 중심 전환, 더 복잡한 쓰임새를 이유로 들었습니다.',
      en: 'Gartner (press release, January 26, 2026): by 2030 it expects generative AI to cost more than $3 per resolved contact, more than many B2C offshore human agents. It gives rising data center costs, AI vendors turning to profit, and more complex uses as the reasons.',
    },
  },
];
