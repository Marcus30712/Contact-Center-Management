# DEVELOPMENT_STATUS — Contact-Center-Management

> Claude → ChatGPT 개발환경 이전을 위한 인계 문서입니다. 작성일 2026-12-31.
> 조사 기준 커밋: `6e1c8b7e2659a79666d76dc9db9c424b42cb9aa0` (`main`, 2026-12-18T19:58:25Z). 이 커밋의 파일과 GitHub 기록, 그리고 이날 실제로 실행한 결과만 적었습니다.
> 확인하지 못한 것은 **미확인**, 실행하지 않은 것은 **NOT RUN**으로 적었습니다.

**이전 준비 상태: READY — 이전 및 후속 개발 준비 완료**

단위 테스트 1,617개와 CI가 통과하고 열린 PR·이슈가 없으며, 작업 규칙이 `CLAUDE.md`에 정리돼 있습니다. 남은 것은 소유자의 내용 검토와 아래 이관 목록입니다.

## 1. 이미 끝난 일

- 직급 5개의 강의·SOP·상황 안내·복습 퀴즈
- 실험실 5개, 미소의 엑셀 연습(직급별 난이도), 오늘의 연습
- 한국어/영어, 홈 화면 앱, 오프라인
- CI와 Claude 안전 설정(LOG 140), CLAUDE.md(LOG 139·141)
- PR 184개 모두 합쳐짐, 열린 PR·이슈 없음

## 2. 이번 인계 작업에서 한 일

- 저장소 전수 조사, 테스트 실행, 보안·라이선스 점검, 이 폴더의 인계 문서 작성.
- **기능 코드와 기존 문서는 고치지 않았습니다.** 진행 중이던 기능을 새로 완성하지 않고, 남은 일은 아래 이관 목록에 그대로 적었습니다(소유자 선택: 「전체 진행, 커밋 전에만 멈춤」 — 미완성 기능은 새로 만들지 않고 기록).

## 3. 남은 일 (이관 목록)

출처는 저장소의 LOG.md·README·CLAUDE.md와 이번 조사입니다. 「완료」로 볼 수 없는 것은 모두 여기에 두었습니다.

### 1. 전체 내용 검토

| 항목 | 내용 |
|---|---|
| 작업명 | 전체 내용 검토 |
| 현재 상태 | 소유자가 직접 검토 중(LOG·CLAUDE.md 기준) |
| 남은 작업 | 직급별 문안 검토와 그에 따른 수정 |
| 문제점 | 검토 결과가 저장소에 기록돼 있지 않음 |
| 우선순위 | 높음 |
| 다음 작업 | 소유자의 수정 목록을 받아 한국어 먼저 고치고 영어로 번역 |

### 2. 10초 쇼츠

| 항목 | 내용 |
|---|---|
| 작업명 | 10초 쇼츠 |
| 현재 상태 | 기능은 만들어 두고 메뉴에서 숨김(`shorts/`, `shorts-hidden.test.js`가 지킴) |
| 남은 작업 | 내용 검토가 끝나면 메뉴에 노출, mp4 만들기(`tools/shorts_film.py`) |
| 문제점 | 내용 검토가 선행 조건 |
| 우선순위 | 중간 |
| 다음 작업 | 검토 완료 뒤 숨김 해제 설계 |

### 3. 직급별 오답노트

| 항목 | 내용 |
|---|---|
| 작업명 | 직급별 오답노트 |
| 현재 상태 | 계획만 있음(코드 없음) |
| 남은 작업 | 오답노트 기능, 개인정보 처리방침 문구 갱신 |
| 문제점 | 설계 문서 없음 |
| 우선순위 | 낮음 |
| 다음 작업 | 설계서부터 |

### 4. LOG.md 141번 상태 표기

| 항목 | 내용 |
|---|---|
| 작업명 | LOG.md 141번 상태 표기 |
| 현재 상태 | 「상태: 브랜치」로 남아 있으나 PR #184는 main에 합쳐짐 |
| 남은 작업 | 표기를 「합침」으로 고치기 |
| 문제점 | 없음 |
| 우선순위 | 낮음 |
| 다음 작업 | 다음 변경 때 함께 고침 |

### 5. 개발용 의존성 취약점

| 항목 | 내용 |
|---|---|
| 작업명 | 개발용 의존성 취약점 |
| 현재 상태 | `npm audit` high 3건(jsdom·parse5·ws) |
| 남은 작업 | jsdom 판 올리기 |
| 문제점 | jsdom 큰 판 올림이라 테스트 1,617개 재확인 필요. 배포물에는 들어가지 않음 |
| 우선순위 | 낮음 |
| 다음 작업 | `npm audit fix` 계열을 브랜치에서 시험 |

### 6. Safari·Firefox 점검

| 항목 | 내용 |
|---|---|
| 작업명 | Safari·Firefox 점검 |
| 현재 상태 | 하지 않음(Chrome만) |
| 남은 작업 | 두 브라우저에서 화면 확인 |
| 문제점 | 환경 필요 |
| 우선순위 | 낮음 |
| 다음 작업 | 기기 또는 Playwright WebKit/Firefox |

## 4. GitHub 상태

| 항목 | 내용 |
|---|---|
| 기본 브랜치 | `main` |
| 최신 커밋(조사 기준) | `6e1c8b7e2659a79666d76dc9db9c424b42cb9aa0` — 2026-12-18T19:58:25Z — Merge pull request #184 from Marcus30712/claude/project-thread-qw7h96 |
| 브랜치 수 | 185개 (`main` + 작업 브랜치 184개). 작업 브랜치는 지우지 않고 그대로 두었습니다. |
| 최종 작업 브랜치 | 진행 중인(합쳐지지 않은) 작업 브랜치는 없습니다. 마지막으로 합쳐진 작업 브랜치는 `claude/project-thread-qw7h96`(PR #184, 2026-12-18).  |
| PR | 전체 184개, 합쳐짐 184개, 열림 0개 |
| 열린 이슈 | 0개 |
| main 브랜치 보호 | 없음 |
| GitHub와 조사용 사본의 동기화 | 일치 — 조사용 사본의 HEAD와 GitHub `main`이 같은 커밋(`6e1c8b7`) |
| 커밋하지 않은 변경 | 조사 시점에는 없음. 이 폴더의 인계 문서는 소유자 승인 뒤 별도 커밋으로 올립니다. |

### 최근 커밋

| 커밋 | 날짜(UTC) | 내용 |
|---|---|---|
| `6e1c8b7` | 2026-12-18T19:58:25Z | Merge pull request #184 from Marcus30712/claude/project-thread-qw7h96 |
| `4f7a955` | 2026-12-18T19:49:49Z | docs: refresh CLAUDE.md (LOG placement, test setup, hidden features, gotchas) |
| `25f1b72` | 2026-12-18T19:19:22Z | Merge pull request #183 from Marcus30712/claude/project-thread-dphpre |
| `712e195` | 2026-12-18T19:17:51Z | ci: run the full test suite on PRs and main; Claude safety settings |
| `ebe27c5` | 2026-12-18T09:04:47Z | Merge pull request #182 from Marcus30712/claude-md |
| `0ea1959` | 2026-12-18T09:04:27Z | docs: add short CLAUDE.md for new sessions |
| `1e3d8bd` | 2026-12-16T20:57:16Z | Merge pull request #181 from Marcus30712/shorts-feature |
| `f38d6b6` | 2026-12-16T20:55:42Z | docs: LOG 138, 10-second shorts |

### GitHub Actions 최근 실행

| 작업 | 브랜치 | 계기 | 결과 | 커밋 | 시각(UTC) |
|---|---|---|---|---|---|
| test | main | push | success | 6e1c8b7 | 2026-12-18T19:58:28Z |
| pages build and deployment | main | dynamic | success | 6e1c8b7 | 2026-12-18T19:58:27Z |
| test | claude/project-thread-qw7h96 | pull_request | success | 4f7a955 | 2026-12-18T19:57:26Z |
| test | main | push | success | 25f1b72 | 2026-12-18T19:19:25Z |
| pages build and deployment | main | dynamic | success | 25f1b72 | 2026-12-18T19:19:24Z |
