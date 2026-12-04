# 회복 시간 실험실 — 구현 계획

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 찾아보기에서 들어가는 "회복 시간 실험실"을 만든다. 상담사 회복 타이머(시연)와, 회복을 줄 때·안 줄 때의 운영 숫자를 얼랑 C로 비교하는 대시보드 두 탭이다.

**Architecture:** 인력 산정 실험실의 구조를 그대로 따른다(`recovery-lab/`: index.html, recovery.js 진입, lab.js 탭, model.js 계산, render-*.js 화면, text.js 문안, CSS). 서비스 레벨은 `staffing-calculator/model.js`의 `compute()`를 시나리오마다 다시 부른다. 타이머는 시계를 주입받아 시험할 수 있게 한다.

**Tech Stack:** vanilla ES modules, `agent-lifecycle/`의 `node --test` + jsdom, 기존 `h`/`t`/언어 전환 도우미.

**Spec:** `docs/superpowers/specs/2026-12-05-recovery-lab-design.md`

## Global Constraints

- 문안은 한국어를 먼저 쓴다. `text.js`의 `en`은 비워 두고(`t()`가 한국어로 대신 보여 줌), 사용자가 한국어를 확인한 뒤 따로 채운다.
- 용어: 평균 처리 시간, 슈링키지(라벨은 인력 산정 실험실과 같은 "계획된 Shrinkage"/"계획되지 않은 Shrinkage"), 기본 교육 → 실무 교육 → 실무 체험, 팀장.
- 모든 가정 값에 "예시 가정"을 표시한다. 결론 문장은 계산 결과로 고른다.
- 서비스 레벨은 소수 한 자리(`(sl*100).toFixed(1)`)로, 차이는 `%p`로 쓴다.
- 커밋과 푸시는 팝업 승인 뒤에만 한다. `main`에는 PR로 올린다.

## Review Focus

1. 과부하(착석 ≤ 트래픽)일 때 화면이 숫자 대신 "과부하"를 보여 주고, 결론 문장도 깨지지 않아야 한다. Task 1과 Task 3 시험으로 확인한다.
2. 고난도 비율 0%나 회복 0분이면 세 칸 모두 기본값과 같아야 한다(나눗셈이나 NaN이 없어야 함). Task 1 시험으로 확인한다.
3. 회복 시간 슬라이더를 바꾸면 상담사 타이머 길이도 바뀐다. 다만 타이머가 도는 중에는 그 타이머를 바꾸지 않는다. Task 4 시험으로 확인한다.
4. 타이머가 0이 되거나 "준비됐어요"를 누른 뒤에도 interval이 남지 않아야 한다(탭을 바꿔도 마찬가지). Task 4와 Task 5 시험으로 확인한다.
5. 언어를 바꾸거나 탭을 오가도 슬라이더 값과 오늘 고난도 콜 수가 유지된다. Task 5 시험으로 확인한다.

---

### Task 1: 계산 (`recovery-lab/model.js`)

**Files:** 새로 만들 곳: `recovery-lab/model.js` · 시험: `agent-lifecycle/tests/recovery-model.test.js`

**Interfaces:**
- Consumes: `compute(values)` from `staffing-calculator/model.js` (fields volume, aht, rostered, planned, unplanned, target → `{ seated, overloaded, serviceLevel, ... }`)
- Produces:
  - `RECOVERY_INPUTS`: 14개 항목 `{ id, group: 'base'|'recovery'|'impact', min, max, step, initial, unit }`. id 순서: volume, aht, rostered, planned, unplanned, target, hardShare, recoveryMin, affectedCalls, ahtIncrease, repeatRate, absenceUp, extraLeavers, retrainWeeks
  - `recoveryInitial() → values`
  - `scenarios(values) → { recovery, short, long, retrain: { leavers, weeksEach, total }, verdict: { kind: 'recovery'|'none'|'overload', diff } }`. `recovery`·`short`·`long`에는 각각 `{ volume, aht, unplanned, seated, overloaded, slPercent: string|null }`가 들어간다

- [ ] **Step 1: 실패하는 시험**
  - 입력 범위·기본값이 설계 표와 같다. 각 기본값이 step 격자 위에 있다
  - 기본값 → `recovery.aht` 3.2, `short.aht` 3.135, `short.volume` 103, `long.unplanned` 13. slPercent는 `'82.0'`, `'81.0'`, `'67.0'`
  - `verdict` = `{ kind: 'recovery', diff: '15.0' }`. `retrain` = `{ leavers: 2, weeksEach: 8, total: 16 }`
  - `hardShare: 0` → 세 칸의 slPercent가 모두 `'88.8'`이다(기본 compute와 같음)
  - `affectedCalls: 0, absenceUp: 0` → 안 줄 때가 더 높아 `verdict.kind === 'none'`
  - `volume: 300` → 과부하 칸은 `slPercent: null, overloaded: true`. 회복 칸이 과부하면 `verdict.kind === 'overload'`
- [ ] **Step 2: 실패 확인** — `cd agent-lifecycle && node --test tests/recovery-model.test.js`
- [ ] **Step 3: 구현** — 식은 설계 문서 그대로 쓴다. `long.unplanned`은 `unplanned + absenceUp`이다(정수). 과부하면 slPercent를 null로 둔다
- [ ] **Step 4: 통과 확인** — `npm test` 전체 fail 0
- [ ] **Step 5: 커밋** (브랜치 `recovery-lab`)

### Task 2: 문안 (`recovery-lab/text.js`)

**Files:** 새로 만들 곳: `recovery-lab/text.js` · 시험: `agent-lifecycle/tests/recovery-text.test.js`

**Interfaces:**
- Produces: `RECOVERY_TEXT`(모든 값 `{ ko, en: '' }`)
  - title, intro, exampleNote, tabAgent, tabDashboard, tabsLabel
  - group.{base,recovery,impact}, label.{14 id}, hint.{14 id}, unit
  - column.{recovery,short,long}, metric.{sl,aht,volume,unplanned,seated}, overload
  - verdict.{recovery,none,overload}(`{diff}` 채움), retrainLine(`{total}{leavers}{weeksEach}`), assumptions
  - 상담사 화면: onCall, endCall, hardCall, waiting, recovering, breathe, ready, fastDemo, todayHard(`{n}`), alert(`{n}`), reset
  - `fill(text, vars)`는 staffing `fill`을 재사용한다

- [ ] **Step 1: 실패하는 시험**
  - 모든 항목에 `ko`가 있고 비어 있지 않다. `en`은 문자열이다
  - 14개 id 모두 label·hint가 있다
  - 금지어가 없다: `AHT`(라벨은 "평균 처리 시간 (AHT)" 허용), `OJT`, `네스팅`, `고라이브`
  - `verdict.recovery.ko`에 `{diff}`가 있다
- [ ] **Step 2~4** (실패 확인 → 문안 작성 → `npm test` fail 0) · [ ] **Step 5: 커밋**

### Task 3: 운영 대시보드 화면 (`recovery-lab/render-dashboard.js`)

**Files:** 새로 만들 곳: `recovery-lab/render-dashboard.js` · 시험: `agent-lifecycle/tests/recovery-dashboard.test.js`

**Interfaces:**
- Consumes: Task 1, Task 2
- Produces: `renderDashboard(root, values, lang, { onInput }) → { update(values) }`. 화면은 한 번만 그리고, update는 숫자만 바꾼다(슬라이더 포커스 유지)
  - 슬라이더 `input[type=range][data-input=<id>]`
  - 세 칸 `[data-column=recovery|short|long]`, 각 칸 `[data-metric=sl]` 등
  - 결론 `[data-verdict]`, 교육 줄 `[data-retrain]`, 묶음마다 `[data-example]`

- [ ] **Step 1: 실패하는 시험** (jsdom)
  - 슬라이더 14개가 묶음 3개에 있다. 묶음마다 "예시 가정"이 있다
  - 기본값에서 세 칸의 sl이 `82.0%`, `81.0%`, `67.0%`이다
  - 결론에 `15.0%p`가 있고, 교육 줄에 `16주`가 있다
  - `hardShare` 슬라이더를 0으로 하고 input 이벤트를 보내면 onInput이 불린다. update 뒤 세 칸이 같은 값이 된다
  - 과부하 값이면 칸에 과부하 문구가 나오고, 결론은 `verdict.overload`다
  - 평균 처리 시간·Shrinkage 용어집 링크가 `../glossary/#…`로 걸린다
- [ ] **Step 2~4** · [ ] **Step 5: 커밋**

### Task 4: 상담사 화면 (`recovery-lab/render-agent.js`)

**Files:** 새로 만들 곳: `recovery-lab/render-agent.js` · 시험: `agent-lifecycle/tests/recovery-agent.test.js`

**Interfaces:**
- Produces: `renderAgent(root, state, lang, { clock, reducedMotion, onChange }) → { destroy() }`
  - `state = { hardToday, fast, recoveryMin }`. 상태가 바뀌면 `onChange(nextState)`를 부른다
  - `clock = { now(): ms, every(fn, ms): handle, stop(handle) }`. 시험에서는 가짜 시계를 쓴다
  - 버튼: `[data-action=end|hard|ready|reset]`, 스위치 `[data-fast]`, 남은 시간 `[data-remaining]`, 배너 `[data-alert]`, 고난도 수 `[data-hard-today]`

- [ ] **Step 1: 실패하는 시험** (jsdom, 가짜 시계)
  - 처음은 "통화 중"이다. "통화 종료" 뒤에도 통화 중 카드(다음 콜)가 나오고 고난도 수는 그대로다
  - "힘든 콜이었어요" → 고난도 수 1, 회복 화면, 남은 시간 `2:00`. 시계를 60초 진행하면 `1:00`, 120초면 통화 중으로 돌아가고 interval이 멈춘다(stop이 불림)
  - `fast: true` → 남은 시간 `0:10`
  - "준비됐어요" → 바로 통화 중으로 돌아가고 interval이 멈춘다
  - 3번째 고난도 → `[data-alert]`에 "3건"이 보인다. 2번째까지는 안 보인다
  - "처음부터" → 고난도 0, 배너 숨김
  - 회복 중에 `recoveryMin`이 바뀌어도(새 state로 다시 그리기 전까지) 도는 타이머는 그대로다. 다음 회복에서 새 값을 쓴다(Review Focus 3)
  - `destroy()`는 도는 interval을 멈춘다
  - `reducedMotion: true`면 원형 애니메이션 요소가 없고, 숫자는 있다
- [ ] **Step 2~4** · [ ] **Step 5: 커밋**

### Task 5: 페이지 연결, 찾아보기 카드, 서비스 워커

**Files:** 새로 만들 곳: `recovery-lab/index.html`, `recovery-lab/recovery.js`, `recovery-lab/lab.js`, `recovery-lab/recovery.css` · 고칠 곳: `home/data.js`(BROWSE에서 인력 산정 실험실 바로 뒤에 카드), `agent-lifecycle/tests/brand.test.js`·`appbar.test.js`(페이지 목록에 `recovery-lab/` 추가, 기존 시험이 요구하면), `sw.js`(`python3 tools/sw_list.py`) · 시험: `agent-lifecycle/tests/recovery-lab.test.js`

**Interfaces:**
- Consumes: Task 3, Task 4
- Produces: `mountRecoveryLab(app, langRoot, storage, loc, { clock, reducedMotion }) → { draw({focusTab}) }`. 주소 `#dashboard`면 대시보드, 그 밖에는 상담사 화면. 값과 상담사 상태는 mount 안에서 유지한다

- [ ] **Step 1: 실패하는 시험**
  - 기본 주소는 상담사 탭이고, `#dashboard`는 대시보드 탭이다. 탭 링크에 `aria-current`가 있다
  - 대시보드에서 recoveryMin을 3으로 바꾸고 상담사 탭으로 가서 "힘든 콜"을 누르면 `3:00`이 된다(값 공유)
  - 고난도 2건 → 대시보드 → 상담사로 오면 2건이 유지된다(Review Focus 5). 언어를 바꿔도 유지된다
  - 회복 중에 탭을 바꾸면 이전 화면의 interval이 멈춘다(Review Focus 4)
  - BROWSE에 `./recovery-lab/` 카드가 인력 산정 실험실 바로 뒤에 있다. 제목 "회복 시간 실험실"
  - `index.html`은 인력 산정 실험실과 같은 머리말(theme-boot, manifest, appbar)을 쓴다
- [ ] **Step 2~4** (`npm test` fail 0, `python3 tools/sw_list.py --check` 통과)
- [ ] **Step 5: 화면 점검** — Playwright로 휴대폰 크기 두 탭을 찍어 눈으로 확인한다(라이트·다크)
- [ ] **Step 6: 커밋**

### Task 6: 마무리

- [ ] LOG.md에 항목을 더한다(무엇을, 왜, 예시 가정이라는 점, 영어는 한국어 확인 뒤)
- [ ] 새 리뷰어(opus)가 브랜치 전체를 리뷰한다 → Critical·Important를 고친다(RED→GREEN)
- [ ] `npm test` 전체와 sw 확인 출력을 본다
- [ ] 푸시 승인 팝업 → 푸시(PR → main)
