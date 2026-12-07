# 어려운 콜 실험실 Implementation Plan

> For agentic workers: executed inline (Native), one fresh reviewer at the end.

**Goal:** `hard-call-lab/` — 어려운 콜 4종을 4턴 대화로 겪는 상담사 화면과, 끝낸 연습을 요약하는 팀장 화면.

**Architecture:** AI 인계 실험실과 같은 틀(lab.js가 상태와 탭, render-agent/render-manager가 그리기, model.js는 DOM 없는 계산, text.js는 두 언어 문안). 연습 기록은 lab.js의 메모리 상태에만 있고 탭·언어를 바꿔도 남는다.

**Tech Stack:** vanilla ES modules, jsdom + node:test (`agent-lifecycle`에서 `npm test`), `tools/sw_list.py`.

**Spec:** `docs/superpowers/specs/2026-12-07-hard-call-lab-design.md`

## Global Constraints

- 모든 문안은 `tx(ko, en)`; 한국어는 설계 5장과 글자까지 같다(시험이 설계 표와 비교). 영어에 한글 없음.
- 상황 4, 턴 4, 보기 3; 턴마다 best·ok·bad 하나씩. best가 혼자 가장 길지 않다.
- 감정 0~4, 턴마다 자름. 끝 구간 ≥3 good, 2 mid, ≤1 bad. 준비도 ≥75% ready, ≥50% almost.
- 지금 있는 실험실 코드는 고치지 않는다.

## Review Focus

1. 같은 상황을 다시 하면 팀장 화면은 마지막 결과만 — `hardcall-manager.test.js` "repeat keeps the last".
2. 진행 중에 탭을 바꿨다 돌아와도 진행이 이어진다 — `hardcall-lab.test.js` "keeps progress across tabs".
3. 언어를 바꿔도 고른 보기와 대답이 새 언어로 다시 그려진다 — `hardcall-lab.test.js` "language redraw".
4. 감정이 0에서 bad, 4에서 best일 때 넘치지 않는다 — `hardcall-model.test.js` "clamps".
5. 다시 볼 것 목록 최대 8개 — `hardcall-manager.test.js` "caps the list".

### Task 1: model + text
- Files: `hard-call-lab/model.js`, `hard-call-lab/text.js`; tests `hardcall-model.test.js`, `hardcall-text.test.js`.
- Produces: `MOODS=5`, `SKILLS=['open','check','solve','close']`, `GRADE_STEP={best:1,ok:0,bad:-1}`, `playMood(start, grades) -> number[]`, `endingOf(mood) -> 'good'|'mid'|'bad'`, `scoreRun(scenario, picks) -> {moods, end, best, grades}`, `summarize(runs, scenarios) -> {readiness, percent, byScenario, bySkill, review, coachSkill}`; `HARDCALL_TEXT` with `scenarios[4]` (`id, start, title, card, rule, turns[4]{prompt, options[3]{id,say,grade,reply,note}}`).
- Tests: 설계 4장 확인 값; 문안이 설계 표와 같음; 턴마다 등급 하나씩; best 길이 규칙.

### Task 2: agent screen
- `render-agent.js`: `renderAgent(root, state, lang, {onPick, onStart, onFinish, onBack})` — 상태(state.current, state.picks, state.runs)는 lab이 들고, 화면은 그 상태를 그린다.
- Test `hardcall-agent.test.js`: 상황 카드 4개, 턴 흐름, 잠김, 감정 막대 aria, 가장 좋은 보기 함께 보이기, 결과, 다시 하기, live region, 초점.

### Task 3: manager screen
- `render-manager.js`: `renderManager(root, runs, lang, {onGoAgent})`.
- Test `hardcall-manager.test.js`: 비었을 때, 준비도, 두 표, 목록 최대 8, 코칭 질문, 마지막 결과.

### Task 4: page
- `lab.js` `mountHardCallLab(app, langRoot, storage, loc)`, `hardcall.js`, `index.html`, `hardcall.css`.
- Test `hardcall-lab.test.js`: 탭, 제목, 시장 근거 유지, 진행 유지, 언어 다시 그리기.

### Task 5: site wiring
- `home/data.js` 카드와 소개, `references/` 보고서 묶음, README 두 개, `LICENSE-CONTENT`, `LOG.md`, `sw.js`(tools/sw_list.py).
- 전체 `npm test`, 390px 브라우저 점검, 새 검토자.
