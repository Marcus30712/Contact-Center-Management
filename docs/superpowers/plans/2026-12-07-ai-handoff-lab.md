# AI Handoff Lab Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add the "AI 인계 실험실 / AI Handoff Lab" page: an agent screen to practise taking over from a bot's handoff memo, and a team leader screen that shows what repeated explanations cost.

**Architecture:** A new folder `ai-handoff-lab/` that mirrors `ai-proxy-lab/` (entry script, `lab.js` that owns state and redraws, a DOM-free `model.js`, two renderers, `text.js`). It loads `ai-proxy-lab/proxy.css` for the shared `px-*` styles and adds `handoff.css` for the memo card only. No existing lab code changes.

**Tech Stack:** Vanilla ES modules, `h()` from `agent-lifecycle/js/render/dom.js`, `t()` from `agent-lifecycle/js/engine/i18n.js`, node:test + jsdom, Playwright browser check.

**Spec:** `docs/superpowers/specs/2026-12-07-ai-handoff-lab-design.md`

## Global Constraints

- Korean wording is exactly the spec's section 5. English says the same thing; a person is an "agent", the center's AI is "voicebot", "chatbot" or "the bot". No Hangul on the English screen, attributes included.
- Role words: 상담사, 팀장 / "Team Leader".
- Every number on screen is marked as an example ("예시"); nothing is saved to storage.
- Site text is left-aligned. No centred paragraphs.
- Tests first: each test is seen failing before the code exists. `cd agent-lifecycle && npm test` is the suite (1361 passing before this work).
- After file changes: `python3 tools/sw_list.py`. LOG entry 117 goes before `## 알려진 한계`.
- The AI Proxy Lab's files are not edited.

## Review Focus

1. A second press on an option, or a press after answering, must not change the score or the feedback (`handoff-agent.test.js`: "a second press does not count").
2. Sliders at their ends: `handoffShare` 0 or `repeatShare` 0 gives `none`; `repeatMin` 0 with a share above 0 gives `free` with 0 hours and unchanged staff (`handoff-model.test.js`: "the ends of the sliders").
3. Changing language or tab mid-practice keeps the channel and slider values, and the English screen has no Hangul in text or attributes (`handoff-lab.test.js`: "state survives" and "English screen").
4. Long option sentences on a 390px phone wrap inside the card without sideways scroll, in both themes (browser check block (aa)).
5. Screen readers hear each result, each new situation and the score once, and focus lands on "next" then on the first option (`handoff-agent.test.js`: "screen readers hear").

---

### Task 1: The numbers (`model.js`)

**Files:** Create `ai-handoff-lab/model.js` · Test `agent-lifecycle/tests/handoff-model.test.js`

**Interfaces:**
- Consumes: `initialChannels()`, `computeChannel(kind, values, common)` from `staffing-calculator/channels.js`.
- Produces: `HANDOFF_CHANNELS = ['phone', 'chat']`; `HANDOFF_INPUTS` (ids `handoffShare`, `repeatShare`, `repeatMin` with the spec's min/max/step/initial and `unit` `percent`/`min`); `handoffInitial(): Record<id, number>`; `handoffImpact(values): { rows: { phone, chat: { repeated, ahtBefore, ahtAfter, neededBefore, neededAfter, extra } }, total: { repeated, extra, hours }, kind: 'none' | 'free' | 'cost' }`.

- [ ] Test: the initial values (30, 60, 1) give phone 288 / 5 → 5.18 / 39 → 39, chat 144 / 12 → 12.18 / 24 → 24, total 432, 7.2 hours, `free`.
- [ ] Test: (40, 80, 1.5) gives phone 512 and 39 → 41, chat 256 and 24 → 24, total 768, 19.2 hours, `cost`, extra 2; (60, 100, 3) gives 39 → 50 and 24 → 26.
- [ ] Test "the ends of the sliders": (0, 60, 1) and (30, 0, 1) give `none` with 0 repeated; (30, 60, 0) gives `free`, 432 repeated, 0 hours, extra 0.
- [ ] Test: email is not in the rows.
- [ ] Run: fails with "Cannot find module". Implement. Run: passes.

### Task 2: The wording (`text.js`)

**Files:** Create `ai-handoff-lab/text.js` · Test `agent-lifecycle/tests/handoff-text.test.js`

**Interfaces:**
- Produces: `HANDOFF_TEXT` with `title, intro, back, tabsLabel, tabAgent, tabManager, channelLabel, channel{phone,chat}, channelNote{phone,chat}, stepsHeading, steps[4]{title, phone, chat}, memoNote, practiceHeading, practiceIntro, memoLabel, exampleTag, memoField{customer, issue, done, left, firstPhone, firstChat}, practice{phone[3], chat[3]}, progress, right, wrong, next, finish, score, again, verdict{cost,free,none}, tableHeading, tableNote, col{channel,repeated,aht,needed}, totalRow, cell{count,aht,people,extra}, inputsHeading, label{…}, hint{…}, unit{percent,min}, centerNote, limitsSummary, limits[4], evidenceSummary, evidence[3], evidenceNote, evidenceLink`; every leaf is `{ ko, en }`. `fill(text, values)` replaces `{name}` slots.
- A practice item is `{ memo: { customer, issue, done, left, first? }, options: [{ id: 'a' | 'b' | 'c', say, note, right?: true }] }`, options in screen order.

- [ ] Test: every leaf has Korean and English; no English leaf contains Hangul.
- [ ] Test: four steps, each with `phone` and `chat`; step titles equal the spec's.
- [ ] Test: three situations a channel; each has four memo fields (the third also `first`), three options and exactly one right; the right option sits in a different place in each situation of a channel (phone 2, 1, 3; chat 1, 2, 3).
- [ ] Test: in both languages the right option is never the single longest of its three.
- [ ] Test: the Korean of every right option and of the three verdicts equals the spec's sentences (assert the exact strings).
- [ ] Test: three evidence lines starting "Gartner (", "Capgemini (", "McKinsey ("; the Gartner line has 87% and 3,566, the McKinsey line 440.
- [ ] Run: fails. Write the wording from spec section 5. Run: passes.

### Task 3: Agent screen (`render-agent.js`, `handoff.css`)

**Files:** Create `ai-handoff-lab/render-agent.js`, `ai-handoff-lab/handoff.css` · Test `agent-lifecycle/tests/handoff-agent.test.js`

**Interfaces:**
- Consumes: `HANDOFF_TEXT`, `fill`, `HANDOFF_CHANNELS`.
- Produces: `renderAgent(root, { channel }, lang, { onChannel })`. Markup hooks: `[data-channel]` buttons with `aria-pressed`, `[data-channel-note]`, `ol[data-steps]`, `[data-memo-note]`, `section[data-practice]`, `[data-progress]`, `dl[data-memo]` (one `dt`/`dd` pair per field), `button[data-option="a|b|c"]`, `[data-feedback]` with `data-result="right|wrong"`, `[data-live][role=status]`, `button[data-action="next"]`, `[data-score]`, `button[data-action="again"]`. After an answer the pressed option carries `data-picked="right|wrong"` and, when wrong, the right option carries `data-right`.

- [ ] Test: phone is pressed, four steps show the phone wording; pressing chat only calls `onChannel('chat')`; pressing the pressed channel does nothing.
- [ ] Test: the first memo shows 김하늘 and four fields; the third situation's memo has five.
- [ ] Test: a right answer says "맞습니다." plus that option's note, locks all three options and moves focus to "next".
- [ ] Test: a wrong answer says "아쉽습니다." plus the pressed option's note and marks the right option with `data-right`; "a second press does not count".
- [ ] Test: after three answers the score reads "3개 중 N개를 맞혔습니다." and "다시 하기" returns to situation 1 with focus on the first option.
- [ ] Test "screen readers hear": the live region is empty at first, then holds the result, then "상황 2 / 3. " plus the memo's issue, then the score.
- [ ] Test: English wording has no Hangul anywhere in the screen, attributes included.
- [ ] Run: fails. Implement (memo card styles in `handoff.css`: a bordered `dl` with the field names in muted text; options are full-width left-aligned buttons that wrap). Run: passes.

### Task 4: Team leader screen (`render-manager.js`)

**Files:** Create `ai-handoff-lab/render-manager.js` · Test `agent-lifecycle/tests/handoff-manager.test.js`

**Interfaces:**
- Consumes: `HANDOFF_INPUTS`, `HANDOFF_CHANNELS`, `handoffImpact`, `HANDOFF_TEXT`, `fill`.
- Produces: `renderManager(root, values, lang, { onInput, statusDelay }) → { update(values) }`. Hooks: `[data-verdict]` with `data-verdict-kind`, `[data-status][role=status]`, `table[data-impact]` with `tr[data-row="phone|chat|total"]` and `td[data-cell="repeated|aht|needed"]`, `input[data-input]`, `[data-value]`, `[data-center-note]`, `details[data-limits]`. Pattern: `ai-proxy-lab/render-manager.js`.

- [ ] Test: at the initial values the verdict is the `free` sentence with 432 and 7.2; the phone row reads "288건", "5분 → 5.18분", "39명 → 39명"; the total reads "432건" and "63명 → 63명".
- [ ] Test: `update({ handoffShare: 40, repeatShare: 80, repeatMin: 1.5 })` gives the `cost` sentence with 768, 19.2 and 2, and the total "63명 → 65명 (+2명)"; `update` with `handoffShare: 0` gives the `none` sentence.
- [ ] Test: an input event calls `onInput(id, number)`; `update` keeps the same slider element (focus is not lost); the status region is filled only after `statusDelay`.
- [ ] Test: sliders carry `aria-valuetext` with the unit; four "left out" lines are folded.
- [ ] Run: fails. Implement. Run: passes.

### Task 5: The page (`lab.js`, `handoff.js`, `index.html`)

**Files:** Create `ai-handoff-lab/lab.js`, `ai-handoff-lab/handoff.js`, `ai-handoff-lab/index.html` · Test `agent-lifecycle/tests/handoff-lab.test.js`

**Interfaces:**
- Produces: `mountHandoffLab(app, langRoot, storage, loc) → { draw }`, same contract as `mountProxyLab`. Hash `#manager` shows the team leader screen, anything else the agent screen. `document.title` is "상담사 화면 · AI 인계 실험실" / "팀장 화면 · AI 인계 실험실". `details[data-evidence]` sits between the header and the tabs with `a[data-evidence-link]` to `../references/#reports`.
- `index.html` copies `ai-proxy-lab/index.html` (theme boot, app bar, manifest) with the new title, description, `../ai-proxy-lab/proxy.css`, `handoff.css` and `handoff.js`.

- [ ] Test: agent screen by default, team leader screen on `#manager`, titles as above, `aria-current` on the tab.
- [ ] Test "state survives": channel, slider values and an opened evidence box survive tab and language changes; changing the channel restarts the practice.
- [ ] Test "English screen": after switching to English no Hangul remains in the page text or attributes on either tab.
- [ ] Test: the evidence box is folded at first, lists three reports and links to `../references/#reports`.
- [ ] Test: `index.html` loads `handoff.js`, both style sheets and has a title and description.
- [ ] Run: fails. Implement. Run: passes.

### Task 6: Wiring into the site

**Files:** Modify `home/data.js` (BROWSE card after the AI Proxy Lab), `browse/render.js` and `docs/superpowers/specs/2026-11-25-role-home-copy.md` (intro sentence), `references/text.js` and `references/references.js` (`REFERENCE_HANDOFF_REPORTS`, an intro line, `a[data-handoff-lab-link]`, note date), `README.md`, `README.en.md`, `LICENSE-CONTENT`, `agent-lifecycle/scripts/browser_check.py` (block (aa)), `sw.js` (tool), `LOG.md` · Tests: extend `browse.test.js`, `references.test.js`, `readme.test.js`, `proxy-lab.test.js` ("the home screen lists the lab…" stays true and a new assertion puts the handoff card right after it)

- [ ] Test: BROWSE has the handoff card straight after the proxy card, with the spec's title and description; the browse intro names it.
- [ ] Test: `REFERENCE_HANDOFF_REPORTS` lists Gartner, Capgemini, McKinsey with https links on their own sites; the page script maps them inside `#reports`; the note says "2026년 12월 6일과 7일".
- [ ] Test: both READMEs have a row for `ai-handoff-lab/`; `LICENSE-CONTENT` names `ai-handoff-lab/text.js`.
- [ ] Run: fails. Implement. Run `python3 tools/sw_list.py`. Run the full suite: passes.
- [ ] Browser check block (aa), 390px, both languages: both screens fit; the practice can be finished by pressing options and "next"; moving a slider changes the verdict kind; the evidence link lands on `#reports`; no Hangul on the English screens; option text and the memo card reach 4.5:1 in light and dark. Run the whole browser check: "ALL CHECKS PASSED".
- [ ] LOG entry 117 ("커밋 전 보고"), report in Korean, ask by pop-up before commit and push.

## Self-review

- Spec coverage: screens 3.1 to 3.3 → Tasks 3 to 5; calculation 4 → Task 1; wording 5.1 to 5.5 → Tasks 2 and 6; other places 6 → Task 6; checks 7 → every task plus block (aa).
- Names agree across tasks: `HANDOFF_TEXT`, `HANDOFF_INPUTS`, `HANDOFF_CHANNELS`, `handoffImpact`, `renderAgent`, `renderManager`, `mountHandoffLab`.
- Each Review Focus line names its test.
