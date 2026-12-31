# TEST_REPORT — Contact-Center-Management

> Claude → ChatGPT 개발환경 이전을 위한 인계 문서입니다. 작성일 2026-12-31.
> 조사 기준 커밋: `6e1c8b7e2659a79666d76dc9db9c424b42cb9aa0` (`main`, 2026-12-18T19:58:25Z). 이 커밋의 파일과 GitHub 기록, 그리고 이날 실제로 실행한 결과만 적었습니다.
> 확인하지 못한 것은 **미확인**, 실행하지 않은 것은 **NOT RUN**으로 적었습니다.

- **PASS**: 실제 실행 후 통과 · **FAIL**: 실제 실행 후 실패 · **BLOCKED**: 환경이나 의존성 문제로 실행 불가 · **NOT RUN**: 아직 실행하지 않음
- 아래 「이번 실행」 표는 모두 **2026-12-31에 실제로 실행한 결과**입니다. 저장소 문서(LOG.md 등)에 적힌 과거의 테스트 기록은 「문서상 기록」 절에 따로 두었습니다.

## 실행 환경

Ubuntu 24.04.5 (리눅스 클라우드 작업 공간, CPU 2코어 · 메모리 7GB) · Node v22.24.0 · Python 3.13.18 · npm 10.9.9 · Playwright 1.63.0 + Chromium(Chrome for Testing 159) · WebKit 없음 · 실제 휴대폰 없음

대상: 커밋 `6e1c8b7e2659a79666d76dc9db9c424b42cb9aa0` (조사용 사본, 수정 없음)

## 이번 실행

| 종류 | 테스트 | 실행 명령 | 결과 | 내용 |
|---|---|---|---|---|
| 설치 | 의존성 설치 | `cd agent-lifecycle && npm ci` | **PASS** |  |
| 단위 | 사이트 전체 단위 테스트 | `cd agent-lifecycle && npm test` | **PASS** | tests 1617 · pass 1617 · fail 0 |
| 브라우저 | 화면 폭·언어 전환·레슨 한 바퀴 | `python3 agent-lifecycle/scripts/browser_check.py` | **PASS** | 「ALL CHECKS PASSED」 |
| 의존성 | 취약점 점검 | `cd agent-lifecycle && npm audit` | **FAIL** | high 3건(jsdom, parse5, ws). 테스트용 꾸러미이며 사이트에는 실리지 않음. 해결하지 않음(이관) |
| 브라우저 | Safari·Firefox | - | **NOT RUN** | 저장소의 「알려진 한계」에도 미점검으로 기록 |
| 기기 | 실제 휴대폰(아이폰·안드로이드) 확인 | - | **NOT RUN** | 이 환경에 실제 기기가 없음. 소유자가 직접 확인 |

합계: PASS 3 · FAIL 1 · NOT RUN 2

## 실패와 오류

- 취약점 점검: high 3건(jsdom, parse5, ws). 테스트용 꾸러미이며 사이트에는 실리지 않음. 해결하지 않음(이관)

## 실행하지 못한 것과 후속 실행 방법

- Safari·Firefox (NOT RUN): 저장소의 「알려진 한계」에도 미점검으로 기록
- 실제 휴대폰(아이폰·안드로이드) 확인 (NOT RUN): 이 환경에 실제 기기가 없음. 소유자가 직접 확인

## CI(GitHub Actions) 최종 결과

| 작업 | 브랜치 | 계기 | 결과 | 커밋 | 시각(UTC) |
|---|---|---|---|---|---|
| test | main | push | success | 6e1c8b7 | 2026-12-18T19:58:28Z |
| pages build and deployment | main | dynamic | success | 6e1c8b7 | 2026-12-18T19:58:27Z |
| test | claude/project-thread-qw7h96 | pull_request | success | 4f7a955 | 2026-12-18T19:57:26Z |

CI는 `agent-lifecycle`에서 `npm ci && npm test`를 돌립니다. 브라우저 점검은 CI에 없습니다.

## 문서상 기록 (이번에 다시 확인하지 않은 과거 기록)

- LOG.md의 항목마다 테스트 수가 적혀 있습니다. 이번 실행의 1,617개와 비교할 과거 수치는 따로 확인하지 않았습니다.
