# Staffing Lab "AI와 함께" Tab Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a third tab `#ai` to the Staffing Lab that shows how many agents are needed when AI resolves part of the contacts, and why the cut is smaller than the AI share.

**Architecture:** Three new files in `staffing-calculator/` (DOM-free `ai-mix.js`, `ai-mix-text.js`, `ai-mix-render.js`) and a third branch in `lab.js` that renders the tab from the same `withShared()` channel state the channel comparison uses. The two existing tabs' files are not changed except `lab.js` (tab list and routing) and `calculator.css` (only if a style is missing).

**Tech Stack:** Vanilla ES modules, `h()`, `t()`, node:test + jsdom, Playwright browser check.

**Spec:** `docs/superpowers/specs/2026-12-07-staffing-ai-mix-design.md`

## Global Constraints

- Korean wording is exactly the spec's section 5; English says the same. No Hangul on the English screen, attributes included. "agent" is a person.
- Every number is an example ("예시 가정"); nothing new is saved to storage.
- Site text left-aligned. Tests first; suite is `cd agent-lifecycle && npm test` (1408 before this work).
- After file changes `python3 tools/sw_list.py`; LOG entry 118 before `## 알려진 한계`.

## Review Focus

1. A channel switched off in the channel comparison must disappear from the AI tab's table and totals (`staffing-ai-mix.test.js`: "switched-off channels").
2. `aiShare` 0 and `easyLength` 0 or 100 give `none`, `same`, `even` with no NaN or division by zero (`staffing-ai-mix.test.js`: "the ends of the sliders").
3. Values changed on the channel tab (volume, Shrinkage on the practice tab) reach the AI tab without a reload (`staffing-ai-lab.test.js`: "follows the channel comparison").
4. Language and tab changes keep the two AI sliders and the evidence box state (`staffing-ai-lab.test.js`: "state survives").
5. The existing tabs keep their behaviour: their tests stay green and the tab nav has three links with `#practice`, `#channels`, `#ai` (`staffing-ai-lab.test.js`: "three tabs").

---

### Task 1: Numbers (`ai-mix.js`)

**Interfaces:** Consumes `CHANNELS`, `computeChannel(kind, v, common)` from `channels.js`. Produces `AI_MIX_INPUTS` (`aiShare` 0–60 step 5 initial 30 unit `percent`; `easyLength` 0–100 step 10 initial 60 unit `percent`), `aiMixInitial()`, `aiMix(state, values) → { rows: { [kind]: { volumeBefore, volumeAfter, ahtBefore, ahtAfter, neededBefore, neededAfter } }, total: { before, after, cut, pct }, kind: 'none'|'same'|'even'|'cut' }` (rows only for `state.on[kind]`).

- [ ] Test the spec's table of check values with `initialChannels()` as state; "switched-off channels"; "the ends of the sliders". Run: fails. Implement. Run: passes.

### Task 2: Wording (`ai-mix-text.js`)

**Interfaces:** Produces `AI_MIX_TEXT` with `tab, intro, verdict{cut,even,same,none}, tableHeading, tableNote, col{channel,volume,aht,needed}, totalRow, cell{count,aht,people,cut}, inputsHeading, exampleTag, label{aiShare,easyLength}, hint{…}, unit{percent}, limitsSummary, limits[4], evidenceSummary, evidence[3], evidenceNote, evidenceLink`; leaves `{ko, en}`.

- [ ] Test: every leaf both languages, no Hangul in English; Korean equals the spec's section 5 lines (compare against the spec file); evidence lines start "Gartner (", "Gartner (", "McKinsey (" with 321, 3달러/$3, 60%. Run: fails. Write. Run: passes.

### Task 3: Tab screen (`ai-mix-render.js`)

**Interfaces:** `renderAiMix(root, state, values, lang, { onInput, onEvidence, evidenceOpen, statusDelay }) → { update(state, values) }`. Hooks: `[data-ai-intro]`, `details[data-evidence]` (`a[data-evidence-link]` → `../references/#reports`), `[data-verdict]` with `data-verdict-kind`, `[data-status][role=status]`, `table[data-ai-mix]` with `tr[data-row]` and `td[data-cell="volume|aht|needed"]` (each with `data-label`), `input[data-ai-input]`, `[data-ai-value]`, `details[data-limits]`.

- [ ] Test: start values give the `cut` sentence "…72명에서 63명으로 12.5% 줄어듭니다…", phone row "1600건 → 1120건", "5분 → 5.86분", "39명 → 33명", total "72명 → 63명 (−9명, −12.5%)"; update to (30,100) gives `even`, (30,0) `same`, (0,60) `none`; a slider keeps focus across update; status filled only after the delay; English has no Hangul. Run: fails. Implement following `ai-handoff-lab/render-manager.js`. Run: passes.

### Task 4: Page (`lab.js`)

- [ ] Test "three tabs": nav links `#practice`, `#channels`, `#ai`; `#ai` renders the tab, title "AI와 함께 · 인력 산정 실험실". "follows the channel comparison": change phone volume on `#channels`, then `#ai` shows the new volume; switch chat off, then the AI table has no chat row. "state survives": AI slider values and an opened evidence box survive tab and language changes. Run: fails. Implement. Run the whole suite: passes (existing staffing tests unchanged).

### Task 5: Site wiring and checks

- [ ] Tests: `references` lists `REFERENCE_AI_MIX_REPORTS` (two Gartner, https on gartner.com) inside `#reports` with an intro line and a link to `../staffing-calculator/#ai`; both READMEs mention the tab (`#ai` / "AI와 함께"); `LICENSE-CONTENT` names `staffing-calculator/ai-mix-text.js`. Run: fails. Implement, `python3 tools/sw_list.py`, full suite passes.
- [ ] Browser check block (ab), 390px, both languages: tab fits; slider change turns the verdict kind; switching chat off on `#channels` removes it on `#ai`; English has no Hangul; contrast ≥ 4.5 in both themes for the verdict, table and hints. Whole browser check: "ALL CHECKS PASSED".
- [ ] One fresh whole-branch review, fix Critical/Important with a failing test first, LOG 118, report in Korean, pop-up before commit and push.

## Self-review

Spec 3 → Task 1; spec 4 → Tasks 3–4; spec 5 → Tasks 2 and 5; spec 6 → Task 5; spec 7 → every task. Names agree: `AI_MIX_INPUTS`, `aiMix`, `AI_MIX_TEXT`, `renderAiMix`. Each Review Focus item names its test.
