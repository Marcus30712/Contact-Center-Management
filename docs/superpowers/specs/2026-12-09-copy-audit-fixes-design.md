# 전수 조사 문구 고치기 (설계 + 계획)

날짜: 2026-12-09 (구현 뒤 달라진 점은 LOG 123) · LOG 항목: 123 · 브랜치: `copy-audit-fixes`

## 목적

사이트 전체 한글/영어 문장 7,430쌍을 읽고 찾은 문제를 고칩니다. 사용자가 팝업에서 A(뜻), B(한글 용어), C(영어 표기) 묶음과 D1(고객사), D2(AI 챗봇), D4(배지 이름)를 골랐습니다. D5(사건 파일 3의 "유나")는 그대로 둡니다.

## 하지 않는 것

- 레슨 구조, 문제 수, 계산, 화면 모양은 바꾸지 않습니다.
- Codex 문서의 제목 "BPO Contact Center Operation Codex 2.0"은 고유 이름이라 그대로 둡니다.
- 숨은 레슨, 문서(docs/) 폴더의 옛 문안은 고치지 않습니다.

## 다시 확인하고 뺀 것 (리포트와 달라진 점)

| 리포트 번호 | 뺀 이유 |
|---|---|
| A18 "영어 번역 준비 중" | 남은 문구가 아니라, 번역이 빠졌을 때 보여 주는 안전장치입니다. 그대로 둡니다. |
| B7 응대율 → 응답률 | 서로 다른 지표입니다(응대율 = 받은 콜 비율, 30초 안 응답률 = 서비스 레벨). 응대율은 그대로 두고 엑셀 쪽만 A5로 분명히 합니다. |
| B5 일부 | "QA(품질 보증) 평가"는 활동 이름이라 맞습니다. 직무를 가리키는 "품질 평가 담당"만 "품질전문가"로 바꿉니다. |
| B9 일부 | "슈링키지"는 용어집의 한글 표제어와 같아 그대로, "선배 상담사"는 직함이 아닌 자연스러운 말이라 그대로 둡니다. |
| C10 일부 | "supervisor"는 "상급자 바꿔 주세요"의 자연스러운 영어라 그대로 둡니다. |
| C5 일부 | "a compensation request/approval"은 맞는 영어입니다. 틀린 3곳만 고칩니다. |

## A. 뜻

| # | 파일 | 지금 | 바꿈 |
|---|---|---|---|
| A1 | review/data.js | EN "I didn't know shifts would change this often." … "Next week you sit in on hiring interviews." | "I didn't know the shifts would rotate this often." … "Next week you join a hiring interview panel." |
| A2 | hard-call-lab/text.js | EN "You said within 7 days!" | "I was told it's fine within 7 days!" |
| A3 | am-lifecycle/04 | KO "미룬 코칭은 태오와 코칭한다." / EN "…and coaches Taeo on the coaching." | KO "미룬 코칭은 태오를 코칭해 풀게 한다." / EN "Minseok fixes the placement of new hires and coaches Taeo on the coaching he put off." |
| A4 | sme-lifecycle/02 | "트레이너에게 실무 교육 관찰 기록을 받고" / "Get the OJT observation record from the trainer" | "트레이너와 함께 본 실무 교육 관찰 기록을 이어받고" / "Pick up the OJT observation record you went through with the trainer" (레슨 1에서 직무전문가가 쓴 기록) |
| A5 | excel/advanced.js | KO "응답률" 6곳 | "30초 안 응답률" |
| A6 | shared/tour-data.js, browse/index.html | "Codex 원페이저, 인력 산정 실험실, 용어집, 참고 자료" | "실험실 5개와 Codex 원페이저, 용어집, 참고 자료" / "five labs, the Codex One-Pagers, Glossary and References" |
| A7 | privacy/text.js | "고객센터 팀장을 위한 학습 자료" / "for contact center team leads" | "고객센터에서 일하는 사람을 위한 학습 자료" / "for people who work in contact centers" |
| A8 | om/08, om-guide ×2, review | EN "Developing Your AM and Team Leaders" | "AM and Team Leader Development and Succession" |
| A9 | codex/data/links.js | EN "Career development, moves and exits" | "Career Development and Offboarding" |
| A10 | glossary, agent-lifecycle/04, sop-library/09 ×2 | "최초 통화 해결률" | "첫 문의 해결률" |
| A11 | agent-career/01, 03 | "그 유예 기간 전부터가 준비 기간입니다" | **사용자 확인 필요 (아래 질문 1)** |
| A12 | sme-sop/07 | EN "Organize the customer voice agents can't act on…" | "Organize the customer feedback that agents can't act on, so the client can use it." |
| A13 | am/08 보기 | EN "Teach him with the template he used…" | "Teach Taeo with the templates Minseok used…" |
| A14 | excel/cases.js 사건 3 | 보너스 설명에서 같은 구절 반복 | 반복 구절 한 번으로 |
| A15 | practice/data.js | EN "{n} for today from lessons you've finished." | "{n} questions for today, from lessons you've finished." |
| A16 | settings/data.js | KO "업데이트가 안 보이면 눌러 주세요." | "업데이트가 안 보이면 '새로 받기'를 눌러 주세요." |
| A17 | om-sop/01 | KO "(예시: 5영업일)" | "(예시: 다섯째 영업일)" |

## B. 한글 용어

| # | 범위 | 바꿈 |
|---|---|---|
| B1 | 인력 산정 실험실 "추가근무" 10, 팀장 SOP "추가 근무" 1, 엑셀 사건 "연장 근무" 3 | "초과 근무" |
| B2 | 회복 시간 실험실 "얼랑 C" 6 | "얼랭 C" |
| B3 | 회복 시간 실험실 "고난도 콜", 홈 카드·페이지 설명·라이프사이클 5의 "힘든 콜" | "어려운 콜" |
| B4 | 회복 실험실 "착석 인원", 인력 산정 "동시 자리 인원" | "자리에 있는 인원" |
| B5 | 용어집 QA 풀이, 라이프사이클 6 "QA(품질 평가 담당)" | "품질전문가" |
| B6 | 매니저 강의·SOP·복습·팀장 SOP의 "채용팀" → "인재영입팀", "교육팀" → "교육개발팀" (19곳) | Codex 이름. "품질팀"은 **질문 2** |
| B8 | Codex "운영 매니저" 2 | "매니저" |
| B9 | "실무체험" 1, "그 다음" 1 | "실무 체험", "그다음" |
| D1 | Codex 14, 용어집 2의 "클라이언트" | "고객사" |
| D2 | 어려운 콜 실험실 "챗GPT / ChatGPT" 3문장 | "AI 챗봇 / an AI chatbot" |
| D4 | 배지 5개 "○○ 과정 완주 / course complete" | "○○ 복습 퀴즈 통과 / review quiz passed" |

## C. 영어 표기

| # | 범위 | 바꿈 |
|---|---|---|
| C1 | "Operation Manager / operation manager" 27 (Codex 제목 제외) | "Operations Manager / operations manager" |
| C2 | 레슨·퀴즈 문장 안 "assistant manager" | "AM" (페이지 설명, 용어집 뜻풀이, 제목은 풀어 쓴 그대로) |
| C3 | 화면에 보이는 "team lead(s)" 3 (Codex 2, 개인정보 1) | "Team Leaders" / A7 |
| C4 | 문장 중간 "(Example)" | "(example)" (문장·라벨 맨 앞은 그대로) |
| C5 | "a large compensation" 2, "give a compensation" 1 | "a large amount of compensation", "give compensation" |
| C6 | 기본 교육: "classroom training" 2, "Initial Training" 2 | "basic training" (용어집 표제어와 같게. 리포트의 "initial training"보다 고칠 곳이 적습니다) |
| C7 | "hyper-care" 2 | "hypercare" |
| C8 | 매니저 SOP "The first stage is…" 32 | "step" (다른 SOP 4개와 같게) |
| C9 | 처리정지 "restriction" 2 | "suspension" |
| C10 | "One-to-one coaching question" | "One-on-one coaching question" |
| C11 | "practised", "practises" | "practiced", "practices" |
| C12 | 부매니저 SOP 퀴즈 "What do you do?" 6 | "What does Minseok do?" |
| C13 | "Swearing starts with a warning." / "follow the performance improvement plan (PIP)" / "Emergency Leave" / 팀장 일반을 가리키는 "him" | "For swearing, start with a warning." / "move to a performance improvement plan (PIP)" / "emergency leave" / "them" |
| C14 | 홈 용어집 카드 EN, 상담사 라이프사이클 페이지 설명 | "Look up operations terms such as AHT, Shrinkage and SME in Korean and English." / 영어 설명 한 문장 추가 |
| 기타 | agent-career/04 "the assistant manager and the operation manager" · 용어집 소개 "the course and the operations guide" · om-guide "An operation manager's day" | "the AM and the Operations Manager" · "the courses and guides" · "An Operations Manager's day" |

## 시험 (TDD)

새 시험 파일 `agent-lifecycle/tests/copy-audit.test.js`. 사이트의 화면 문구 파일을 모두 읽어 아래를 확인합니다. 고치기 전에 먼저 실패하는 것을 봅니다.

1. 쓰지 않기로 한 말이 없음: 추가근무, 추가 근무, 연장 근무, 얼랑, 고난도 콜, 힘든 콜, 착석 인원, 동시 자리 인원, 클라이언트, 챗GPT, ChatGPT, 운영 매니저, 최초 통화 해결률, 채용팀, 교육팀, 실무체험, "Operation Manager"(Codex 제목 제외), hyper-care, practis, One-to-one, "a large compensation", "team leads".
2. 문장 중간에 "(Example)"이 없음.
3. 레슨·퀴즈 문장에 "assistant manager"가 없음.
4. 매니저 SOP에 "stage is"가 없음.
5. A 묶음 문장마다 새 문구가 들어 있음.
6. 배지 5개 이름.

기존 시험 가운데 옛 문구를 박아 둔 것은 새 문구에 맞춥니다. 끝에 전체 시험(`npm test`)과 브라우저 점검, 새 눈의 검토자 1명.

## 작업 순서

1. 시험 파일 작성 → 실패 확인
2. A 묶음 → 3. B 묶음(+D1, D2, D4) → 4. C 묶음 → 5. 문안 문서·LOG 123·README 갱신 → 6. 전체 시험, 브라우저 점검, 검토 → 7. 보고 후 커밋 승인 요청
