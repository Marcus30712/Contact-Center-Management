# 매니저 전용 엑셀 사건 파일 5~7 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 매니저에게만 보이는 사건 파일 세 개(월 손익표, 계약 SLA와 벌금, 여섯 달 인력 계획)를 더한다.

**Architecture:** 문안의 사건 제목 아래 `대상: 매니저` / `Audience: managers` 한 줄을 생성 도구가 읽어 사건에 `roles`를 넣는다. 화면은 "이 직급이 보는 사건"만 골라 목록·주소·다음 사건 안내에 쓴다. 채점과 저장은 그대로다.

**Tech Stack:** 바닐라 ES 모듈, Python 3(생성 도구), `node --test` + jsdom, Playwright 브라우저 점검.

**Spec:** `docs/superpowers/specs/2026-12-06-excel-case-file-design.md`의 "매니저 전용 사건 5~7" · 문안: `2026-12-06-excel-case-file-copy-ko.md`, `.en.md`

## Global Constraints

- 문안이 원본이다. `excel/cases.js`는 `python3 tools/excel_cases.py`로만 만든다.
- 사건마다 레벨 5개 × 2문제(40·60·100·120·180점) + 보너스 2문제(125점). 표는 A~G 7열, 4~12줄.
- 부매니저에게는 사건 1~4만 보인다(목록, 주소, 안내 문구, [사건 열기] 버튼 모두). 팀장 이하는 그대로다.
- 한국어·영어 모든 객관식에서 정답이 혼자 가장 긴 보기가 아니다. 빈칸의 오답 칩은 정답과 다른 값을 낸다. 수치에는 "예시"/"example".
- 영어 문장은 "TL", 라벨은 "Team Leader". 화면 글자는 왼쪽 정렬.
- 파일을 바꾼 뒤 `python3 tools/sw_list.py`. LOG 113, "커밋 전 보고". 커밋·푸시는 팝업 승인 뒤.

## Review Focus

1. 부매니저가 주소 `#case-5`로 바로 들어오거나, 매니저로 사건 5를 풀다가 직급이 부매니저로 바뀌면 목록이 보이는가 → Task 2 시험.
2. 부매니저의 "다음 사건" 안내가 전용 사건을 가리키지 않고, 사건 1~4를 다 풀면 사라지는가 → Task 2 시험.
3. 매니저로 사건 5~7을 푼 기록이 있는 사람이 부매니저로 바꿔도 기록이 지워지지 않고, 다시 매니저가 되면 보이는가 → Task 2 시험.
4. 문안의 계산과 현장 기준(손익, 면책 재계산, 채용 리드타임)이 맞는가 → Task 1 시험(결과 값)과 최종 검토.
5. 같은 뜻의 다른 순서(곱셈 앞뒤, MAX의 두 인자)가 오답 처리되지 않는가 → Task 1 시험.

---

### Task 1: 문안과 데이터

**Files:** Modify `docs/superpowers/specs/2026-12-06-excel-case-file-copy.en.md`, `tools/excel_cases.py`, `excel/cases.js`(생성물), `agent-lifecycle/tests/excel-cases.test.js`, `agent-lifecycle/tests/excel-case-engine.test.js`

**Interfaces:** `EXCEL_CASES[i].roles: string[]` — `['am', 'om']` 또는 `['om']`. `CASE_UI.caseManagerOnly`. 사건 id는 `case-1`…`case-7`.

- [ ] **Step 1: 실패하는 시험** — `excel-cases.test.js`: `'there are seven cases; the last three are for managers only'`(id, 제목, `roles`), 문안의 `대상: 매니저`/`Audience: managers` 줄과 `roles` 대조, UI 키 16개, 줄 수 4~12. `excel-case-engine.test.js`: 모든 사건 채점(7개), `'the two arguments of MAX may come in either order'`(사건 7의 3-1).
- [ ] **Step 2: 실패 확인.**
- [ ] **Step 3: 영어 문안 쓰기**, 생성 도구에 `대상` 줄 읽기와 MAX·MIN 두 인자 바꾸기 더하기.
- [ ] **Step 4: 생성** → `wrote excel/cases.js: 7 case, 84 questions`. **Step 5: 통과 확인.**

### Task 2: 직급별로 보이는 사건

**Files:** Modify `excel/engine.js`, `excel/render.js`, `excel/excel.css`, `agent-lifecycle/tests/excel-case-engine.test.js`, `agent-lifecycle/tests/excel-case-render.test.js`

**Interfaces:**
- `casesForRole(role: string | null | undefined): Case[]` (`excel/engine.js`) — `roles`에 그 직급이 있는 사건, 문안 순서대로. 모르는 직급은 `[]`.
- `renderExcel`은 `opts.cases`가 true일 때 `casesForRole(opts.role)`만 목록·주소·안내에 쓴다. 전용 사건 항목에는 `[data-manager-only]` 꼬리표(`caseManagerOnly`).

- [ ] **Step 1: 실패하는 시험**
  - engine: `'each role gets its own cases'` — am 4개, om 7개, tl·agent·sme·없음 0개.
  - render: `'an assistant manager sees four cases and a manager seven, with a tag on the manager-only ones'`
  - render: `'an assistant manager who opens a manager-only case gets the list'` (Review Focus 1, 주소와 풀던 중 직급 전환 둘 다)
  - render: `'an assistant manager is never pointed at a manager-only case'` (Review Focus 2)
  - render: `'manager-only records survive a spell as assistant manager'` (Review Focus 3)
  - 기존 시험 가운데 "모든 사건"을 도는 것은 직급이 보는 사건으로 돌게 고친다.
- [ ] **Step 2: 실패 확인 → 구현 → 통과 확인.** `node --test tests/excel-case-engine.test.js tests/excel-case-render.test.js tests/excel-render.test.js`

### Task 3: 둘레

**Files:** Modify `README.md`, `README.en.md`, `agent-lifecycle/scripts/browser_check.py`, `LOG.md`, `sw.js`(도구로)

- [ ] **Step 1:** README 두 줄("사건 파일 7개, 그중 3개는 매니저 전용") — 시험이 개수를 확인하므로 먼저 실패를 본다.
- [ ] **Step 2:** 브라우저 점검: 부매니저는 사건 4개만, 매니저는 7개와 꼬리표 3개, 390px에서 매니저가 사건 5~7을 끝까지 풀어 1,250점. 화면 사진 `excel-case-5-390.png`…`7`.
- [ ] **Step 3:** `python3 tools/sw_list.py`; `npm test` 실패 0; 브라우저 점검 `ALL CHECKS PASSED`.
- [ ] **Step 4:** LOG 113, 별도 검토 1회, 화면 사진과 함께 보고, 팝업으로 커밋·푸시 승인.
