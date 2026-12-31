# REPOSITORY_MAP — Contact-Center-Management

> Claude → ChatGPT 개발환경 이전을 위한 인계 문서입니다. 작성일 2026-12-31.
> 조사 기준 커밋: `6e1c8b7e2659a79666d76dc9db9c424b42cb9aa0` (`main`, 2026-12-18T19:58:25Z). 이 커밋의 파일과 GitHub 기록, 그리고 이날 실제로 실행한 결과만 적었습니다.
> 확인하지 못한 것은 **미확인**, 실행하지 않은 것은 **NOT RUN**으로 적었습니다.

전체 파일 687개, 8.9MB (git에 올라 있는 파일 기준). 파일 하나하나의 목록은 같은 폴더의 **`FILE_INVENTORY.csv`**에 있습니다(경로 · 유형 · 크기 · 역할 · 관리 메모).

## 폴더별 요약

| 폴더 | 파일 수 | 크기 |
|---|---:|---:|
| `docs/` | 166 | 3.6MB |
| `agent-lifecycle/` | 134 | 1.2MB |
| `codex/` | 17 | 106KB |
| `sop-library/` | 16 | 111KB |
| `shared/` | 15 | 51KB |
| `staffing-calculator/` | 15 | 78KB |
| `agent-sop/` | 13 | 70KB |
| `agent/` | 13 | 70KB |
| `am-sop/` | 13 | 72KB |
| `am/` | 13 | 74KB |
| `assets/` | 13 | 150KB |
| `om-sop/` | 13 | 73KB |
| `om/` | 13 | 74KB |
| `sme-sop/` | 13 | 68KB |
| `(루트)` | 12 | 235KB |
| `excel/` | 12 | 441KB |
| `sme/` | 12 | 67KB |
| `tl/` | 12 | 59KB |
| `am-lifecycle/` | 11 | 53KB |
| `om-lifecycle/` | 11 | 53KB |
| `agent-career/` | 10 | 57KB |
| `home/` | 9 | 47KB |
| `recovery-lab/` | 9 | 49KB |
| `settings/` | 9 | 41KB |
| `sme-lifecycle/` | 9 | 52KB |
| `tl-support/` | 9 | 43KB |
| `tools/` | 9 | 54KB |
| `ai-handoff-lab/` | 8 | 42KB |
| `ai-proxy-lab/` | 8 | 45KB |
| `hard-call-lab/` | 8 | 63KB |
| `glossary/` | 7 | 41KB |
| `guide/` | 6 | 23KB |
| `practice/` | 6 | 39KB |
| `review/` | 6 | 80KB |
| `shorts/` | 6 | 18KB |
| `icons/` | 4 | 376KB |
| `privacy/` | 4 | 10KB |
| `agent-guide/` | 3 | 16KB |
| `am-guide/` | 3 | 19KB |
| `browse/` | 3 | 4KB |
| `om-guide/` | 3 | 18KB |
| `references/` | 3 | 25KB |
| `sme-guide/` | 3 | 16KB |
| `art/` | 2 | 1.1MB |
| `.claude/` | 1 | 1KB |
| `.github/` | 1 | 1KB |
| `scripts/` | 1 | 1KB |

## 파일 유형별 수

| 유형 | 파일 수 |
|---|---:|
| 자바스크립트 | 418 |
| 문서(Markdown) | 161 |
| HTML | 37 |
| CSS | 21 |
| 그림(PNG) | 16 |
| 그림(WebP) | 13 |
| 파이썬 | 7 |
| JSON 데이터 | 5 |
| 기타 | 2 |
| 자바스크립트(모듈) | 2 |
| 설정(YAML) | 1 |
| gitignore | 1 |
| nojekyll | 1 |
| 앱 매니페스트 | 1 |
| 셸 스크립트 | 1 |

## 역할별 묶음

| 역할 | 파일 수 | 크기 | 있는 곳 | 관리 메모 |
|---|---:|---:|---|---|
| 직군별 강의·SOP·안내 화면 | 177 | 955KB | `agent-career/`, `agent-guide/`, `agent-sop/`, `agent/`, `am-guide/` 등 | - |
| 설계·계획·README 그림 | 166 | 3.6MB | `docs/` | - |
| 사이트 전체 단위 테스트 | 105 | 908KB | `agent-lifecycle/` | npm test는 이 폴더에서 실행 |
| 공통 화면(홈·찾아보기·설정·용어·출처 등) | 74 | 406KB | `browse/`, `codex/`, `glossary/`, `guide/`, `home/` 등 | - |
| 실험실(직접 해 보는 도구) | 48 | 277KB | `ai-handoff-lab/`, `ai-proxy-lab/`, `hard-call-lab/`, `recovery-lab/`, `staffing-calculator/` | - |
| 연습·복습·쇼츠 화면 | 30 | 577KB | `excel/`, `practice/`, `review/`, `shorts/` | - |
| 상담사 라이프사이클 강의(첫 강의, 테스트 모음이 여기 있음) | 28 | 183KB | `agent-lifecycle/` | - |
| 그림·아이콘 | 19 | 1.6MB | `art/`, `assets/`, `icons/` | - |
| 모든 화면이 함께 쓰는 코드(직군·언어·저장·앱 틀) | 15 | 51KB | `shared/` | - |
| 개발 보조 도구(sw.js 목록 생성 등) | 9 | 54KB | `tools/` | - |
| 라이선스 원문 | 2 | 3KB | `LICENSE`, `LICENSE-CONTENT` | 임의로 바꾸지 않음 |
| 저장소 소개 | 2 | 26KB | `README.ko.md`, `README.md` | - |
| Claude Code 안전 설정(권한·훅) | 1 | 1KB | `.claude/` | ChatGPT 환경에서는 적용되지 않음. 같은 규칙을 작업 지침으로 옮길 것 |
| GitHub Actions 자동 검사 설정 | 1 | 1KB | `.github/` | 바꾸면 PR 검사 범위가 달라짐 |
| Git 제외 목록 | 1 | 0KB | `.gitignore` | - |
| GitHub Pages가 파일을 그대로 내보내게 하는 표시 | 1 | 0KB | `.nojekyll` | 지우지 않음 |
| AI 작업 지침(테스트·배포·지킬 것) | 1 | 2KB | `CLAUDE.md` | ChatGPT가 먼저 읽을 문서. 이름은 그대로 두고 내용 유지 |
| 작업 기록(판·변경마다) | 1 | 185KB | `LOG.md` | 변경마다 항목 추가 |
| 브라우저 점검 스크립트 | 1 | 177KB | `agent-lifecycle/` | - |
| 사이트 첫 화면(직군별 홈으로 보냄) | 1 | 3KB | `index.html` | 바꾸면 tools/sw_list.py 실행 |
| 홈 화면 앱 정보 | 1 | 1KB | `manifest.webmanifest` | - |
| Node 설정(테스트 명령·의존성) | 1 | 0KB | `package.json` | - |
| Claude 종료 훅용 검사 스크립트 | 1 | 1KB | `scripts/` | - |
| 서비스 워커(오프라인 파일 목록 포함) | 1 | 14KB | `sw.js` | tools/sw_list.py가 만듦 |

## 직접 고치면 안 되거나 도구로 다시 만드는 것

(같은 종류는 대표 파일 하나만 적었습니다.)

| 대표 파일 | 무엇 | 메모 |
|---|---|---|
| `sw.js` | 서비스 워커(오프라인 파일 목록 포함) | tools/sw_list.py가 만듦 |

## 큰 파일 12개

| 파일 | 크기 | 역할 |
|---|---:|---|
| `art/miso/expressions-source.png` | 811KB | 그림·아이콘 |
| `art/miso/profile-source.png` | 326KB | 그림·아이콘 |
| `excel/cases.js` | 202KB | 연습·복습·쇼츠 화면 |
| `LOG.md` | 185KB | 작업 기록(판·변경마다) |
| `icons/icon-512.png` | 178KB | 그림·아이콘 |
| `agent-lifecycle/scripts/browser_check.py` | 177KB | 브라우저 점검 스크립트 |
| `docs/superpowers/reviews/2026-11-28-cast-transform-review.md` | 169KB | 설계·계획·README 그림 |
| `docs/superpowers/reviews/2026-11-26-answer-length-proposal.md` | 164KB | 설계·계획·README 그림 |
| `docs/img/card-en-04.png` | 134KB | 설계·계획·README 그림 |
| `docs/img/card-ko-04.png` | 126KB | 설계·계획·README 그림 |
| `icons/icon-maskable-512.png` | 123KB | 그림·아이콘 |
| `docs/img/card-en-01.png` | 122KB | 설계·계획·README 그림 |
