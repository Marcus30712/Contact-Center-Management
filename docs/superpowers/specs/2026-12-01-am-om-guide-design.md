# 부매니저·매니저 상황별 길잡이 — 설계와 문안

작성일: 2026-12-01 · 상태: 사용자 지시로 진행 (2026-12-01, 완성 후 검토) · 바탕: 상담사 상황별 길잡이(`2026-11-27-agent-guide-design.md`)

상담사·직무전문가 길잡이와 같은 화면을 그대로 쓰고 상황 표만 새로 만듭니다. 직급마다 상황 16개, 묶음 5개입니다. 링크 이름은 도착하는 레슨의 실제 제목을 그대로 씁니다. 이 문서의 표는 `/home/claude/cx-tools/gen_guides.py`가 데이터 파일과 함께 만들었고, 테스트(`am-om-guide.test.js`)가 둘이 같은지 봅니다.

## 부매니저 상황별 길잡이 (AM Situation Guide)

| 번호 | 묶음 (칩 / 제목) | 상황 | 먼저 볼 곳 | 이어서 볼 곳 |
|---|---|---|---|---|
| b1 | 새 자리 / 새 자리와 팀장들 | 이번 주부터 부매니저가 됐다 | 부매니저 첫걸음 레슨 1 · 첫 주: 팀장들을 이끄는 자리 | Codex 원페이저 ④ 부매니저의 하루 |
| b2 |  | 어제까지 동료였던 팀장이 이제 나에게 보고한다 | 부매니저 첫걸음 레슨 1 · 첫 주: 팀장들을 이끄는 자리 | 부매니저 첫걸음 레슨 2 · 여러 마켓 팀장 관리 |
| b3 |  | 매니저의 일과 내 일의 경계가 헷갈린다 | 부매니저 첫걸음 레슨 1 · 첫 주: 팀장들을 이끄는 자리 | 부매니저 첫걸음 레슨 7 · 매니저 부재 시 대행 |
| b4 | 팀장 관리 / 여러 마켓의 팀장 관리 | 한 마켓의 지표가 몇 주째 내려간다 | 부매니저 첫걸음 레슨 2 · 여러 마켓 팀장 관리 | 부매니저 SOP · 팀장 주간 성과 미팅 |
| b5 |  | 주간 미팅이 끝나도 아무도 움직이지 않는다 | 부매니저 SOP · 팀장 주간 성과 미팅 | 부매니저 첫걸음 레슨 2 · 여러 마켓 팀장 관리 |
| b6 |  | 신임 팀장이 보고를 자주 늦거나 빠뜨린다 | 부매니저 첫걸음 레슨 8 · 신임 팀장 멘토링과 다음 자리 준비 | 부매니저 SOP · 팀장 주간 성과 미팅 |
| b7 |  | 팀장이 휴가를 가는데 백업이 정해지지 않았다 | 부매니저 SOP · 팀장 휴가와 백업 지정 | 부매니저 SOP · 팀장 주간 성과 미팅 |
| b8 | 지침·에스컬레이션 / 지침 전달과 에스컬레이션 | 고객사의 새 지침을 모든 마켓에 전해야 한다 | 부매니저 SOP · 지침 전달과 확인 보고 | 부매니저 첫걸음 레슨 3 · 지침 전달과 확인 |
| b9 |  | 지침이 상담사까지 전해졌는지 알 수 없다 | 부매니저 첫걸음 레슨 3 · 지침 전달과 확인 | 부매니저 SOP · 지침 전달과 확인 보고 |
| b10 |  | 팀장의 에스컬레이션 보고를 고객사에 나가기 전에 점검해야 한다 | 부매니저 SOP · 에스컬레이션 보고 점검 | 부매니저 첫걸음 레슨 4 · 에스컬레이션 보고 점검 |
| b11 |  | 같은 문제가 여러 마켓에서 되풀이된다 | 부매니저 SOP · 리스크 관리 대장 | 부매니저 첫걸음 레슨 4 · 에스컬레이션 보고 점검 |
| b12 | 리뷰·고객사 / 비즈니스 리뷰와 고객사 요청 | 다음 주 비즈니스 리뷰 자료를 준비해야 한다 | 부매니저 SOP · 비즈니스 리뷰 자료 준비 | 부매니저 첫걸음 레슨 5 · 비즈니스 리뷰 자료와 숫자 준비 |
| b13 |  | 마켓마다 숫자의 기준이 달라 서로 맞지 않는다 | 부매니저 첫걸음 레슨 5 · 비즈니스 리뷰 자료와 숫자 준비 | 부매니저 SOP · 비즈니스 리뷰 자료 준비 |
| b14 |  | 고객사가 급하게 자료를 요청했다 | 부매니저 SOP · 고객사 요청 정보 취합 | 부매니저 첫걸음 레슨 6 · 고객사 요청 정보 취합 |
| b15 | 대행·다음 자리 / 매니저 대행과 다음 자리 | 매니저가 자리를 비워 내가 대행한다 | 부매니저 SOP · 매니저 대행 인수인계 | 부매니저 첫걸음 레슨 7 · 매니저 부재 시 대행 |
| b16 |  | 언젠가 매니저가 되고 싶다 | 부매니저 첫걸음 레슨 8 · 신임 팀장 멘토링과 다음 자리 준비 | 매니저 첫걸음 레슨 1 · 첫 주: 프로젝트 전체를 책임지는 자리 |

영어:

| 한국어 | English |
|---|---|
| 부매니저 상황별 길잡이 | AM Situation Guide |
| 새 자리 | New role |
| 새 자리와 팀장들 | Your new role and the Team Leaders |
| 이번 주부터 부매니저가 됐다 | You became an assistant manager this week |
| 어제까지 동료였던 팀장이 이제 나에게 보고한다 | A Team Leader who was your peer until yesterday now reports to you |
| 매니저의 일과 내 일의 경계가 헷갈린다 | You can't tell where the manager's work ends and yours begins |
| 팀장 관리 | Team Leaders |
| 여러 마켓의 팀장 관리 | Managing Team Leaders across markets |
| 한 마켓의 지표가 몇 주째 내려간다 | One market's metrics have been slipping for weeks |
| 주간 미팅이 끝나도 아무도 움직이지 않는다 | The weekly meeting ends and nobody acts |
| 신임 팀장이 보고를 자주 늦거나 빠뜨린다 | A new Team Leader often reports late or leaves things out |
| 팀장이 휴가를 가는데 백업이 정해지지 않았다 | A Team Leader is going on leave and no backup is set |
| 지침·에스컬레이션 | Instructions and escalations |
| 지침 전달과 에스컬레이션 | Passing on instructions and escalations |
| 고객사의 새 지침을 모든 마켓에 전해야 한다 | You have to pass a new client instruction to every market |
| 지침이 상담사까지 전해졌는지 알 수 없다 | You can't tell whether an instruction reached the agents |
| 팀장의 에스컬레이션 보고를 고객사에 나가기 전에 점검해야 한다 | You have to check a Team Leader's escalation report before it goes to the client |
| 같은 문제가 여러 마켓에서 되풀이된다 | The same problem keeps coming back in several markets |
| 리뷰·고객사 | Reviews and the client |
| 비즈니스 리뷰와 고객사 요청 | Business reviews and client requests |
| 다음 주 비즈니스 리뷰 자료를 준비해야 한다 | You have to prepare next week's business review material |
| 마켓마다 숫자의 기준이 달라 서로 맞지 않는다 | Each market's numbers use a different basis and don't match |
| 고객사가 급하게 자료를 요청했다 | The client has asked for information in a hurry |
| 대행·다음 자리 | Cover and next role |
| 매니저 대행과 다음 자리 | Covering for the manager and your next role |
| 매니저가 자리를 비워 내가 대행한다 | The manager is away and you are covering |
| 언젠가 매니저가 되고 싶다 | You want to become a manager one day |

## 매니저 상황별 길잡이 (OM Situation Guide)

| 번호 | 묶음 (칩 / 제목) | 상황 | 먼저 볼 곳 | 이어서 볼 곳 |
|---|---|---|---|---|
| o1 | 새 자리 / 새 자리와 인수인계 | 이번 주부터 매니저가 됐다 | 매니저 첫걸음 레슨 1 · 첫 주: 프로젝트 전체를 책임지는 자리 | Codex 원페이저 ④ 매니저의 하루 |
| o2 |  | 전임 매니저에게서 프로젝트를 넘겨받는다 | 매니저 첫걸음 레슨 1 · 첫 주: 프로젝트 전체를 책임지는 자리 | 매니저 첫걸음 레슨 4 · 계약·SLA·페널티 |
| o3 |  | 부매니저 때 하던 일을 놓지 못하겠다 | 매니저 첫걸음 레슨 1 · 첫 주: 프로젝트 전체를 책임지는 자리 | 매니저 첫걸음 레슨 8 · 부매니저·팀장 육성과 승계 |
| o4 | 손익·인력 / 손익과 인력 계획 | 지난달 이익이 계획보다 낮게 나왔다 | 매니저 첫걸음 레슨 2 · 손익(P&L) 읽기 | 매니저 SOP · 월간 손익 점검 |
| o5 |  | 초과 근무 비용이 달마다 늘어난다 | 매니저 SOP · 월간 손익 점검 | 매니저 첫걸음 레슨 2 · 손익(P&L) 읽기 |
| o6 |  | 다음 분기에 문의가 늘 것 같다 | 매니저 첫걸음 레슨 3 · 인력 계획과 예산 | 매니저 SOP · 분기 인력·예산 계획 |
| o7 |  | 회사가 예산 때문에 인원을 줄이자고 한다 | 매니저 SOP · 분기 인력·예산 계획 | 인력 산정 실험실 |
| o8 | 계약·SLA / 계약과 SLA | 이번 달 SLA를 놓칠 것 같다 | 매니저 첫걸음 레슨 4 · 계약·SLA·페널티 | 매니저 SOP · SLA 주간 점검과 위험 보고 |
| o9 |  | 고객사가 계약에 없는 일을 요청한다 | 매니저 SOP · 계약 변경 요청 | 매니저 첫걸음 레슨 4 · 계약·SLA·페널티 |
| o10 |  | 고객사 시스템 장애로 응대를 못 했다 | 매니저 SOP · SLA 주간 점검과 위험 보고 | 매니저 첫걸음 레슨 4 · 계약·SLA·페널티 |
| o11 | 리뷰·위기 / 비즈니스 리뷰와 위기 | 비즈니스 리뷰를 처음 직접 발표한다 | 매니저 첫걸음 레슨 5 · 비즈니스 리뷰 발표 | 매니저 SOP · 비즈니스 리뷰 운영 |
| o12 |  | 리뷰에서 나쁜 숫자를 보여야 한다 | 매니저 SOP · 비즈니스 리뷰 운영 | 매니저 첫걸음 레슨 5 · 비즈니스 리뷰 발표 |
| o13 |  | 문의가 갑자기 몰리는데 원인을 모른다 | 매니저 첫걸음 레슨 6 · 위기 관리와 고객사 보고 | 매니저 SOP · 위기 대응 지휘와 고객사 보고 |
| o14 |  | 위기가 끝나 고객사에 결과를 보고해야 한다 | 매니저 SOP · 위기 대응 지휘와 고객사 보고 | 매니저 첫걸음 레슨 6 · 위기 관리와 고객사 보고 |
| o15 | 부서·사람 / 다른 부서와 사람 기르기 | 채용과 교육 일정이 운영과 맞지 않는다 | 매니저 첫걸음 레슨 7 · 유관부서장과 협업 | 매니저 SOP · 유관부서 정기 미팅 |
| o16 |  | 결정이 모두 나에게 몰린다 | 매니저 첫걸음 레슨 8 · 부매니저·팀장 육성과 승계 | 매니저 SOP · 리더 1:1과 승계 점검 |

영어:

| 한국어 | English |
|---|---|
| 매니저 상황별 길잡이 | OM Situation Guide |
| 새 자리 | New role |
| 새 자리와 인수인계 | Your new role and the handover |
| 이번 주부터 매니저가 됐다 | You became a manager this week |
| 전임 매니저에게서 프로젝트를 넘겨받는다 | You are taking over the project from the previous manager |
| 부매니저 때 하던 일을 놓지 못하겠다 | You can't let go of the work you did as an assistant manager |
| 손익·인력 | P&L and staffing |
| 손익과 인력 계획 | P&L and staffing plans |
| 지난달 이익이 계획보다 낮게 나왔다 | Last month's profit came in below plan |
| 초과 근무 비용이 달마다 늘어난다 | Overtime cost grows every month |
| 다음 분기에 문의가 늘 것 같다 | Contacts look set to rise next quarter |
| 회사가 예산 때문에 인원을 줄이자고 한다 | The company wants to cut headcount for budget reasons |
| 계약·SLA | Contract and SLA |
| 계약과 SLA | The contract and the SLA |
| 이번 달 SLA를 놓칠 것 같다 | You look likely to miss this month's SLA |
| 고객사가 계약에 없는 일을 요청한다 | The client asks for something that isn't in the contract |
| 고객사 시스템 장애로 응대를 못 했다 | A client system outage stopped you handling contacts |
| 리뷰·위기 | Reviews and crises |
| 비즈니스 리뷰와 위기 | Business reviews and crises |
| 비즈니스 리뷰를 처음 직접 발표한다 | You are presenting a business review yourself for the first time |
| 리뷰에서 나쁜 숫자를 보여야 한다 | You have to show a bad number in the review |
| 문의가 갑자기 몰리는데 원인을 모른다 | Contacts are surging and you don't know why |
| 위기가 끝나 고객사에 결과를 보고해야 한다 | The crisis is over and you owe the client a final report |
| 부서·사람 | Departments and people |
| 다른 부서와 사람 기르기 | Other departments and developing people |
| 채용과 교육 일정이 운영과 맞지 않는다 | Hiring and training dates don't fit what operations needs |
| 결정이 모두 나에게 몰린다 | Every decision lands on you |
