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
