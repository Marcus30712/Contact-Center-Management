# 미소의 엑셀 연습: 사건 파일과 보너스 문제 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 엑셀 연습에 부매니저용 사건 파일 1개(레벨 1~5, 1,000점)와 매니저용 보너스 2문제(250점)를 더한다. 상담사·직무전문가·팀장 화면은 그대로다.

**Architecture:** 문안 문서 두 개에서 `tools/excel_cases.py`가 `excel/cases.js`(문구·표·문제·오답 피드백)를 만든다. `excel/engine.js`의 채점은 표를 인자로 받고, 사건 점수와 기록을 다루는 함수가 더해진다. `excel/render.js`는 사건을 "설명 카드 + 문제 목록"으로 바꿔 지금의 레슨 화면 흐름(브리핑 → 문제 → 결과)을 그대로 쓴다. 보이는 범위는 `shared/role.js`가 정한다.

**Tech Stack:** 바닐라 ES 모듈, Python 3(생성 도구), `node --test` + jsdom (`cd agent-lifecycle && npm test`), Playwright(`agent-lifecycle/scripts/browser_check.py`).

**Spec:** `docs/superpowers/specs/2026-12-06-excel-case-file-design.md` · 문안: `2026-12-06-excel-case-file-copy-ko.md`, `2026-12-06-excel-case-file-copy.en.md`

## Global Constraints

- 문구·표·문제는 문안 문서가 원본이다. `excel/cases.js`는 손으로 고치지 않고 `python3 tools/excel_cases.py`로 다시 만든다. 테스트가 두 문서와 모든 칸을 대조한다.
- 점수: 레벨 1~5의 문제당 40 · 60 · 100 · 120 · 180점(레벨마다 2문제, 합 1,000), 보너스 문제당 125점(2문제, 합 250). 처음에 맞힌 문제만 점수를 받는다.
- 보이는 범위: 사건 파일은 `am`·`om`, 보너스는 `om`. `agent`·`sme`·`tl`·직급 없음의 엑셀 화면, 홈 '내 학습', '엑셀 완주' 배지, 오늘의 연습은 바뀌지 않는다.
- 열리는 조건: 심화 5개(`EXCEL_ADVANCED`의 모든 id)를 마침.
- 기존 기록 키 `excel-practice:v1`을 그대로 쓴다. 옛 기록(`cases` 없음)은 그대로 읽힌다.
- 새 함수 없음(계산기 20개 그대로), 타자 입력 없음, 타이머 없음.
- 수치에는 "예시"/"example"이 붙는다(표 제목, 브리핑의 목표).
- 영어 문장은 "TL", 제목·라벨은 "Team Leader". 사이트 글자는 왼쪽 정렬.
- 파일을 바꾼 뒤 `python3 tools/sw_list.py`. LOG는 110번, "커밋 전 보고"로 쓰고 푸시 때 "합침".
- 커밋·푸시는 사용자 승인(팝업) 뒤에만 한다.

## Review Focus

1. 옛 기록이나 망가진 `cases` 값(숫자 아님, 범위 밖, 모르는 id)을 읽어도 레슨 기록이 버려지지 않는가 → Task 3 시험.
2. 매니저로 보너스까지 푼 뒤 부매니저로 바꾸면 만점이 1,000으로 보이고, 부매니저로 다시 풀어도 보너스 최고 점수가 지워지지 않는가 → Task 3, Task 4 시험.
3. 팀장·직급 없음이거나 심화를 다 마치지 않은 사람이 주소 `#case-1`로 바로 들어오면 목록이 보이는가 → Task 4 시험.
4. 사건 문제를 채점한 뒤 언어를 바꾸면 사건 표(영어 "Team C", "Week 4") 기준으로 다시 채점되는가 → Task 4 시험.
5. 설정의 기록 백업·복원에서 사건 점수가 유지되고, [학습 초기화]에서 지워지는가 → Task 5 시험.

---

### Task 1: 직급별 보이는 범위

**Files:**
- Modify: `shared/role.js` (`showsAdvancedExcel` 아래)
- Test: `agent-lifecycle/tests/role.test.js`

**Interfaces:**
- Produces: `showsExcelCases(role: string | null | undefined): boolean` — `am`, `om`만 true. `showsExcelBonus(role): boolean` — `om`만 true.

- [ ] **Step 1: 실패하는 시험** — `role.test.js`에 `'the Excel case file shows for assistant managers and managers only; the bonus for managers only'`: `['agent','sme','tl',null,undefined,'x']` 모두 `showsExcelCases` false, `am`·`om` true; `showsExcelBonus`는 `om`만 true.
- [ ] **Step 2: 실패 확인** — `cd agent-lifecycle && node --test tests/role.test.js` → FAIL (`showsExcelCases is not a function`류).
- [ ] **Step 3: 두 함수 구현.**
- [ ] **Step 4: 통과 확인** — 같은 명령 → PASS.

### Task 2: 사건 데이터 (문안 → `excel/cases.js`)

**Files:**
- Create: `tools/excel_cases.py`, `excel/cases.js`(생성물), `agent-lifecycle/tests/excel-cases.test.js`
- Read: `tools/excel_advanced.py`(`items`, `unquote`, `rewrites`를 불러 쓴다), 문안 두 파일

**Interfaces:**
- Produces (`excel/cases.js`):
  - `CASE_UI: { [key]: { ko, en } }` — 문안 "화면 문구" 표의 12개 키.
  - `CASE_SHEETS: { 'case-1': { ko: Sheet, en: Sheet } }` — `Sheet = { title, headers: string[7], cells: { A1…G13 }, rows: [2,…,13] }`. 숫자 칸은 number.
  - `EXCEL_CASES: [{ id: 'case-1', title: {ko,en}, briefing: {ko,en}[3], levels: [{ n: 1..5, title: {ko,en}, points, questions: Q[2] }], bonus: { title: {ko,en}, points: 125, questions: Q[2] } }]`
  - `Q`는 레슨 문제와 같은 모양(`choice`/`blank`/`build`/`cell`). `id`는 `'case-1/1-1'` … `'case-1/5-2'`, `'case-1/B-1'`, `'case-1/B-2'`. `build`는 `exact: true`와 `alternatives`(도구의 `rewrites`)를 갖는다. `result`는 사건 표로 계산한 값이다.
  - `CASE_FEEDBACK: { [questionId]: { [optionOrChipIndex]: {ko,en} } }`
- 문안의 제목 줄 형식: `## 사건 1 · 제목` / `## Case 1 · Title`, `### 표: 제목` / `### Table: Title`, `### 브리핑` / `### Briefing`, `### 레벨 N · 제목 (문제당 P점)` / `### Level N · Title (P points each)`, `### 보너스 · 제목 (문제당 125점, 매니저만)` / `### Bonus · Title (125 points each, managers only)`. 문제 종류: 칸 누르기/cell, 객관식/choice, 빈칸/blank, 수식 조립/build.

- [ ] **Step 1: 실패하는 시험** (`excel-cases.test.js`, 문안을 시험 안에서 직접 읽어 대조):
  - `'case wording, table and questions match both copy files'` — UI 12개 키, 표 제목·머리글·84칸, 브리핑 3개, 레벨 제목·점수, 문제의 모든 글자 칸(질문·보기·칩·수식·카드·헷갈림 카드·해설·오답 피드백)이 ko·en 문서와 같다.
  - `'points add up to 1,000 plus 250'` — 레벨 점수 `[40,60,100,120,180]`, 레벨마다 2문제, 보너스 125 × 2.
  - `'every answer computes on the case table'` — 빈칸(정답 칩)과 조립(정답 카드)을 `evaluate(…, CASE_SHEETS['case-1'][lang])`로 계산하면 ko·en 모두 문안의 "결과 값"과 같다: 6900, 3, 318, 미달/Missed, 3, 5700, 1898.
  - `'a wrong chip never gives the right value'` — 빈칸마다 오답 칩의 값(또는 오류)이 정답 값과 다르다.
  - `'case question ids do not collide with lesson ids'` — `EXCEL_LESSONS`·`EXCEL_ADVANCED`의 문제 id와 겹치지 않고, `CASE_FEEDBACK`의 키는 모두 사건의 객관식·빈칸 id다(오답 보기마다 한 줄).
  - `'case figures are marked as examples'` — 표 제목에 "예시"/"example", 브리핑 2번에 "예시"/"example".
- [ ] **Step 2: 실패 확인** — `cd agent-lifecycle && node --test tests/excel-cases.test.js` → FAIL (`Cannot find module …/excel/cases.js`).
- [ ] **Step 3: `tools/excel_cases.py` 작성** — 두 문서를 읽어 위 모양으로 `excel/cases.js`를 쓴다. 결과 값은 `excel_advanced.py`의 `run_value`처럼 node로 계산하되 사건 표를 넘긴다. 머리 주석에 "Generated by tools/excel_cases.py … do not edit"를 적는다.
- [ ] **Step 4: 생성** — `python3 tools/excel_cases.py` → `wrote excel/cases.js: 1 case, 12 questions`.
- [ ] **Step 5: 통과 확인** — 같은 시험 → PASS.

### Task 3: 채점과 기록 (`excel/engine.js`)

**Files:**
- Modify: `excel/engine.js`, `excel/feedback.js`(`EXCEL_FEEDBACK`에 `...CASE_FEEDBACK` 더하기)
- Test: `agent-lifecycle/tests/excel-case-engine.test.js`(새 파일), `excel-engine.test.js`·`excel-feedback.test.js`(기존, 그대로 통과)

**Interfaces:**
- Consumes: Task 2의 `EXCEL_CASES`, `CASE_SHEETS`, `CASE_FEEDBACK`.
- Produces:
  - `grade(q, answer, lang, sheet = SHEETS[lang])` — `blank`·`build`가 `sheet`로 계산한다. 인자를 생략하면 지금과 같다.
  - `caseQuestions(c, { bonus: boolean }) → [{ q, level: 1..5 | 'bonus', points }]` — 레벨 순서, `bonus`가 true일 때만 끝에 보너스 2문제.
  - `caseScore(c, firstTry: { [qid]: boolean }) → { levels: number[5], regular: number, bonus: number }`
  - `isCaseOpen(progress) → boolean` — `EXCEL_ADVANCED`의 모든 id가 `completed`에 있을 때.
  - `finishCase(progress, id, { regular, bonus }) → progress` — `cases[id] = { best: max(이전, regular), bonusBest: max(이전, bonus ?? 0) }`. `bonus`가 `undefined`(부매니저)면 `bonusBest`는 이전 값 그대로.
  - `loadProgress(storage) → { completed, scores, cases }` — `cases[id]`는 `EXCEL_CASES`에 있는 id이고 `best`가 0~1000 정수, `bonusBest`가 0~250 정수일 때만 남긴다(`bonusBest` 없으면 0). 그 밖의 값은 그 항목만 버린다. `finishLesson`은 `cases`를 보존한다.

- [ ] **Step 1: 실패하는 시험** (`excel-case-engine.test.js`):
  - `'every case question grades right with its answer and wrong with a decoy'` — 12문제 × ko·en: 정답은 `correct: true`; 객관식·빈칸은 다른 보기 모두 false; 조립은 정답 카드 하나를 헷갈림 카드로 바꾸면 false; 칸 누르기는 다른 칸이면 false. `grade(q, a, lang, CASE_SHEETS['case-1'][lang])` 사용.
  - `'a build that only reorders its conditions still counts'` — 3-1에서 두 SUMIFS의 조건쌍 순서가 같은 뜻인 `alternatives` 하나가 true.
  - `'case questions come level by level, with the bonus only when asked'` — 길이 10 / 12, 점수 순서 `[40,40,60,60,100,100,120,120,180,180]`(+`125,125`).
  - `'the score counts first-try answers by level'` — 전부 true → `{ levels:[80,120,200,240,360], regular:1000, bonus:250 }`; 3-1과 B-2만 false → regular 900, bonus 125.
  - `'the case opens once all five advanced lessons are finished'`.
  - `'finishing keeps the best score, and a run without the bonus keeps the bonus best'` (Review Focus 2).
  - `'old or damaged records still load'` (Review Focus 1) — `cases` 없음 → `{}`; `cases: 'x'`, `{ 'case-1': { best: 5000 } }`, `{ 'case-9': {…} }`, `{ 'case-1': { best: 400.5 } }`에서 `completed`·`scores`는 그대로이고 그 항목만 빠진다.
  - `'finishing a lesson keeps case scores'`.
- [ ] **Step 2: 실패 확인** — `node --test tests/excel-case-engine.test.js` → FAIL.
- [ ] **Step 3: 구현** — 위 인터페이스대로. `grade` 안의 `SHEETS[lang]` 세 곳과 `run`이 `sheet`를 받는다.
- [ ] **Step 4: 통과 확인** — `node --test tests/excel-case-engine.test.js tests/excel-engine.test.js tests/excel-feedback.test.js tests/excel-advanced.test.js` → PASS.

### Task 4: 화면 (`excel/render.js`, `excel/app.js`, `excel/excel.css`)

**Files:**
- Modify: `excel/render.js`, `excel/app.js`, `excel/excel.css`
- Test: `agent-lifecycle/tests/excel-case-render.test.js`(새 파일), `excel-render.test.js`(기존, 그대로 통과)

**Interfaces:**
- Consumes: Task 1의 두 함수, Task 2의 데이터, Task 3의 함수.
- Produces: `renderExcel(root, lang, storage, route, view, { advanced, role, cases: boolean, bonus: boolean })`. `app.js`는 `cases: showsExcelCases(role)`, `bonus: showsExcelBonus(role)`를 넘긴다. 주소는 `#case-1`.
- 화면 표시(시험이 쓰는 속성):
  - 목록: 심화 구역 아래 `section[data-cases]`(제목 `caseHeading`, 설명 `caseNote`), 항목 `li[data-case="case-1"]`. 열렸으면 `#case-1` 링크, 잠겼으면 `caseLocked` 글자. 푼 적이 있으면 `[data-case-best]`에 `caseBest`(부매니저는 `best`, 매니저는 `best + bonusBest`).
  - 브리핑: 브리핑 카드 3개(`[data-explain-card]`), `scoreRule` 한 줄, 사건 표, [사건 열기] 대신 기존 `[data-start]` 버튼에 `caseStart` 글자.
  - 문제: 머리에 `[data-level]`("레벨 3 / 5" 또는 "보너스")와 `[data-score-now]`. 첫 보너스 문제 위에 `[data-bonus-intro]`. 표는 사건 표 12줄. 나머지(보기·칩·카드·칸 누르기·피드백·다시 풀기)는 레슨과 같다.
  - 결과: `[data-case-result]`에 `caseResult`(만점은 부매니저 1000, 매니저 1250), 레벨별 `[data-level-score="1"]`…`"5"`, 매니저는 `[data-level-score="bonus"]`, `caseDone` 한 줄, 목록으로 가는 링크.

- [ ] **Step 1: 실패하는 시험** (`excel-case-render.test.js`):
  - `'team leaders and people without a role see no case section'` — `cases` 없이 그리면 `[data-cases]` 없음; 목록의 나머지 글자는 `cases: true`일 때와 같다(사건 구역 제외).
  - `'the case is locked until the advanced lessons are finished'` — 잠김 글자 = `caseLocked`, 링크 없음; 심화 5개 완료 뒤 링크 `#case-1`.
  - `'opening #case-1 without the right role or before it opens shows the list'` (Review Focus 3).
  - `'the briefing shows the three cards, the scoring rule and the 12-row table'` — `td[data-cell="G13"]` 있음, 표 제목 = 문안.
  - `'an assistant manager works ten questions and sees 1,000 as the full score'` — 모두 정답으로 풀면 `[data-case-result]`에 1000 / 1000, 레벨 점수 80·120·200·240·360, 보너스 줄 없음, 기록 `cases['case-1'].best === 1000`.
  - `'a manager gets the bonus intro and two more questions, out of 1,250'`.
  - `'a first miss scores nothing for that question even after a retry'` — 3-1을 틀리고 다시 풀어 맞히면 합계 900.
  - `'the level label and running score follow the questions'` — 5번째 문제에서 "레벨 3 / 5", `scoreNow` 200.
  - `'switching to assistant manager after a manager run shows the best out of 1,000'` (Review Focus 2).
  - `'a graded case answer is regraded on the case table after a language switch'` (Review Focus 4) — 2-1을 ko로 맞힌 뒤 en으로 다시 그리면 여전히 정답 표시, 결과 6900.
  - `'wrong picks in a case show their own feedback line'` — 1-2의 오답 보기에 문안의 오답 문장.
  - `'a manager who leaves during the bonus still has the case finished'` — 레벨 5의 마지막 문제를 넘긴 순간 `cases['case-1'].best`가 저장돼 있다(보너스를 풀지 않아도 완료).
- [ ] **Step 2: 실패 확인** — `node --test tests/excel-case-render.test.js` → FAIL.
- [ ] **Step 3: 구현** — 레벨 5의 마지막 문제를 넘길 때 `finishCase(…, { regular })`로 저장하고, 보너스를 마치면 `{ regular, bonus }`로 다시 저장한다. `renderExcel` 안에서 사건을 `{ id, title, cards: briefing, questions, summary: [] }` 모양으로 바꿔 기존 흐름에 태우고, 표·채점·머리글·결과 화면만 사건용으로 가른다. 레슨 경로의 동작은 바꾸지 않는다.
- [ ] **Step 4: 통과 확인** — `node --test tests/excel-case-render.test.js tests/excel-render.test.js` → PASS.

### Task 5: 둘레 (백업, 그대로여야 하는 곳, 문서)

**Files:**
- Modify: `settings/engine.js`(필요할 때만), `agent-lifecycle/scripts/browser_check.py`, `README.md`, `README.en.md`, `LOG.md`, `sw.js`(도구로)
- Test: `agent-lifecycle/tests/settings.test.js`, `practice-engine.test.js`, `home.test.js`, `readme.test.js`

- [ ] **Step 1: 실패하는(또는 지금 동작을 붙잡는) 시험**
  - `settings.test.js`: `'a backup keeps case scores and a learning reset clears them'` (Review Focus 5).
  - `practice-engine.test.js`: `'today's practice never draws a case question'` — 사건을 마친 기록으로도 하루 문제에 `case-1/` id가 없다.
  - `home.test.js`: `'the Excel line on the home screen still counts the 11 basic lessons'` — 사건 기록이 있어도 같다.
  - `readme.test.js`: 엑셀 줄에 "사건 파일"/"case file"이 있다.
- [ ] **Step 2: 실패 확인 → 필요한 곳만 고치기 → 통과 확인.** 이미 통과하는 시험은 "지금 동작을 붙잡는 시험"으로 LOG에 적는다.
- [ ] **Step 3: README 두 개** — 엑셀 줄 끝에 "부매니저·매니저에게는 표 하나를 끝까지 푸는 사건 파일 1개(매니저는 보너스 문제)" / 영어 같은 뜻.
- [ ] **Step 4: 브라우저 점검 추가** — 390px에서 (x1) 팀장은 사건 구역 없음, (x2) 부매니저는 사건 구역이 보이고 심화를 마치면 열림, (x3) 사건 문제 화면에서 표가 가로로 넘치지 않고 내용이 아래 메뉴 위에서 끝남, (x4) 매니저는 보너스까지 풀고 1,250점 만점 결과가 보임. 화면 사진 `excel-case-390.png`.
- [ ] **Step 5: 전체 확인** — `python3 tools/sw_list.py`; `cd agent-lifecycle && npm test` → 실패 0; `python3 agent-lifecycle/scripts/browser_check.py` → `ALL CHECKS PASSED`.
- [ ] **Step 6: LOG 110** "미소의 엑셀 연습: 사건 파일(부매니저)과 보너스 문제(매니저)" — 커밋 전 보고.
- [ ] **Step 7: 사용자에게 화면 사진과 함께 보고하고, 팝업으로 커밋·푸시 승인을 받는다.**
