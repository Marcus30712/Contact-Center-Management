# PROJECT_OVERVIEW — Contact-Center-Management

> Claude → ChatGPT 개발환경 이전을 위한 인계 문서입니다. 작성일 2026-12-31.
> 조사 기준 커밋: `6e1c8b7e2659a79666d76dc9db9c424b42cb9aa0` (`main`, 2026-12-18T19:58:25Z). 이 커밋의 파일과 GitHub 기록, 그리고 이날 실제로 실행한 결과만 적었습니다.
> 확인하지 못한 것은 **미확인**, 실행하지 않은 것은 **NOT RUN**으로 적었습니다.

## CX 2회차 / CX Replay (옛 이름 Queuecraft)

고객센터 직원이 **다음 직급을 준비하는 학습 사이트**입니다. 처음 열 때 준비하는 직급(상담사 · 직무전문가(SME) · 팀장 · 부매니저 · 매니저)을 고르면 그 직급의 강의가 먼저 나옵니다. 한국어와 영어를 지원하고, 홈 화면에 추가하면 인터넷 없이도 열립니다. 안내 캐릭터는 김미소(Miso Kim)입니다.

> **이름에 대한 주의**: 저장소 이름은 「Contact-Center-Management」이지만 **고객·업무를 관리하는 업무 시스템이 아닙니다.** 로그인, 고객 데이터베이스, 권한 관리, 서버가 없습니다. 인계 요청서의 「업무 및 고객 관리 구조 · 사용자 및 권한 관리 · 서비스 아키텍처」 항목은 이 저장소에 해당하는 구현이 없어, 아래에서 「해당 없음」으로 적고 실제 있는 것으로 바꿔 설명합니다.

- 들어 있는 것(README의 카드 문구 기준): 강의와 SOP 따라 하기 112, 상황 90, 용어 51, 실험실 5(인력 산정 · 회복 시간 · AI 대리인 응대 · AI 인계 · 어려운 콜), 미소의 엑셀 연습, 오늘의 연습, 복습 퀴즈.
- 내용의 바탕은 소유자가 자신의 경력으로 쓴 「BPO Contact Center Operation Codex 2.0」입니다(References 화면에 출처 표기, PDF 자체는 서비스에서 뺌).

## 기본 정보

| 항목 | 내용 |
|---|---|
| 분류 | B. CX·업무 |
| 저장소 | https://github.com/Marcus30712/Contact-Center-Management (공개) |
| 서비스 주소 | https://marcus30712.github.io/Contact-Center-Management/ |
| 현재 판 | 판 번호 없음 — LOG.md 항목 번호로 관리(마지막 141번, 2026-12-18) |
| 기본 브랜치 | `main` |
| 조사 기준 커밋 | `6e1c8b7e2659a79666d76dc9db9c424b42cb9aa0` |
| 배포 방식 | 정적 HTML/JS, 빌드 없음. GitHub Pages가 `main` 루트를 그대로 배포합니다. |
| 라이선스(요약) | 코드 MIT + 내용 CC BY-NC-ND 4.0 (저작권 표기 Marcus Shim) |
| 파일 수 / 크기 | 687개 / 8.9MB |
| 브랜치 / PR | 브랜치 185개 · PR 184개(합쳐짐 184, 열림 0) |
| 이전 준비 상태 | **READY — 이전 및 후속 개발 준비 완료** — 단위 테스트 1,617개와 CI가 통과하고 열린 PR·이슈가 없으며, 작업 규칙이 `CLAUDE.md`에 정리돼 있습니다. 남은 것은 소유자의 내용 검토와 아래 이관 목록입니다. |

## 기술 스택

- 정적 HTML/CSS/자바스크립트(ES 모듈, 빌드 도구·프레임워크 없음)
- Node 22 + jsdom(단위 테스트, `agent-lifecycle/`에서 실행)
- Python 3 + Playwright(브라우저 점검, 선택)
- 서비스 워커(오프라인), localStorage(진도·설정)
- GitHub Actions(테스트), GitHub Pages

## 이 폴더의 문서

| 문서 | 내용 |
|---|---|
| `PROJECT_OVERVIEW.md` | 무엇인지, 어디에 있는지, 지금 어떤 상태인지 |
| `ARCHITECTURE.md` | 코드가 어떻게 짜여 있는지와 프로젝트 고유의 구조 |
| `REPOSITORY_MAP.md` | 폴더와 파일의 지도, 손대면 안 되는 생성물 |
| `FILE_INVENTORY.csv` | 전체 파일 목록(경로·유형·크기·역할·관리 메모) |
| `DEVELOPMENT_STATUS.md` | 끝난 일, 남은 일(이관 목록), GitHub 상태 |
| `TEST_REPORT.md` | 이번에 실제로 실행한 테스트와 결과 |
| `LICENSE_AND_ASSET_REPORT.md` | 라이선스와 에셋 출처 |
| `KNOWN_ISSUES.md` | 알려진 문제와 한계 |
| `NEXT_DEVELOPMENT_PLAN.md` | 다음에 할 일의 순서 |
| `HANDOVER_TO_CHATGPT.md` | ChatGPT가 가장 먼저 읽을 한 장 |

보안 점검 결과는 공개 저장소에 올리지 않고 소유자가 가진 통합 인계 묶음에만 두었습니다.
