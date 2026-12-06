# AI 대리인 응대 실험실 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** CX 2회차에 "AI 대리인 응대 실험실"을 더한다. 상담사 화면(채널별 4단계 절차와 30초 연습)과 팀장 화면(슬라이더 3개, 비용과 위험 숫자).

**Architecture:** 새 폴더 `ai-proxy-lab/`를 회복 시간 실험실과 같은 구성으로 만든다. 계산은 DOM 없는 `model.js`가 `staffing-calculator/channels.js`의 `computeChannel`을 불러 쓴다. `lab.js`가 탭, 언어, 상태를 잡고 화면 두 개를 그린다.

**Tech Stack:** 바닐라 ES 모듈, `node --test` + jsdom (`cd agent-lifecycle && npm test`).

**Spec:** `docs/superpowers/specs/2026-12-06-ai-proxy-lab-design.md`

## Global Constraints

- 문구는 `tx(ko, en)`로 두 언어를 함께 쓴다. 한국어는 설계 문서의 표를 그대로 옮긴다.
- 용어: 팀장 / Team Leader, 평균 처리 시간 (AHT), 필요 인원.
- 전부 대문자 라벨, 가운뎃점 나열, 화살표 붙인 버튼 글자는 쓰지 않는다. 결과 표의 "전 → 후"만 예외다.
- 파일을 바꾼 뒤 커밋 전에 `git add -A && python3 tools/sw_list.py && git add sw.js`.
- 용어집과 카드뉴스는 건드리지 않는다.

## Review Focus

1. 비율이 0일 때(aiShare 0, accountShare 0, verifyMin 0) 결론과 표가 계산을 따르는가 → Task 1, Task 4 시험.
2. 채널을 바꾸거나 언어를 바꾸면 연습이 어긋난 상태로 남지 않는가 → Task 3, Task 5 시험.
3. 답을 고른 뒤 같은 문항에서 다시 눌러 점수가 두 번 오르지 않는가 → Task 3 시험.
4. 탭과 언어를 바꿔도 슬라이더 값과 채널이 유지되는가 → Task 5 시험.
5. 한국어와 영어 문구 키가 빠짐없이 채워졌는가 → Task 2 시험.

---

### Task 1: 계산 모델

**Files:** Create `ai-proxy-lab/model.js` · Test `agent-lifecycle/tests/proxy-model.test.js`

**Interfaces — Produces:**
- `PROXY_INPUTS`: `[{id:'aiShare',min:0,max:50,step:1,initial:10,unit:'percent'}, {id:'accountShare',min:0,max:100,step:5,initial:40,unit:'percent'}, {id:'verifyMin',min:0,max:5,step:0.5,initial:1.5,unit:'min'}]`
- `proxyInitial() -> {aiShare, accountShare, verifyMin}`
- `proxyImpact(values) -> { rows: {phone|chat|email: {verified, ahtBefore, ahtAfter, neededBefore, neededAfter, extra}}, total: {verified, extra}, kind: 'none'|'free'|'cost' }`
  - 센터 값은 `initialChannels()`. `verified = Math.round(dailyVolume × p × s)`, `ahtAfter = aht + p × s × verifyMin`, `needed*`는 `computeChannel(kind, v, common).needed`.
  - `kind`: total.verified 0 → `none`; extra 0 → `free`; 그 밖 → `cost`.

- [ ] 시험 작성: 처음 값에서 verified 64 / 32 / 12, 합 108, extra 0, kind `free`; aiShare 0 → `none`, 모든 extra 0; accountShare 0 → `none`; verifyMin 0 → verified 108, extra 0, `free`; aiShare 50·accountShare 100·verifyMin 5 → `cost`, total.extra > 0, 전화 ahtAfter 7.5; neededBefore가 `computeChannel` 값(39, 24, 9)과 같음.
- [ ] 실행해 실패 확인: `cd agent-lifecycle && node --test tests/proxy-model.test.js` → 모듈 없음.
- [ ] `model.js` 구현.
- [ ] 다시 실행해 통과 확인.

### Task 2: 문구

**Files:** Create `ai-proxy-lab/text.js` · Test `agent-lifecycle/tests/proxy-text.test.js`

**Interfaces — Produces:** `PROXY_TEXT` (`fill`은 `staffing-calculator/text.js`에서 다시 내보낸다)
- `title`, `back`(BRAND), `intro`, `tabsLabel`, `tabAgent`('상담사 화면'), `tabManager`('팀장 화면')
- `channelLabel`, `channel.{phone,chat,email}`
- `stepsHeading`, `steps`: 4개 `{ title, phone, chat, email }` (설계 문서 표)
- `fieldNoteLabel`('현장 경험'), `fieldNote`
- `practiceHeading`, `practiceIntro`, `answer.{inform,verify,close}`, `practice.{phone,chat,email}`: 각 3개 `{ situation, answer: 'inform'|'verify'|'close', why }`
- `right`, `wrong`('{answer}' 자리 포함), `next`, `score`('{n}'), `again`, `progress`('{i}', '{n}')
- `label.*`, `hint.*`, `unit.{percent,min,count,people}`, `inputsHeading`, `centerNote`
- `verdict.{none,free,cost}`('{n}', '{m}'), `tableHeading`, `tableNote`, `col.{channel,verified,aht,needed}`, `totalRow`
- `limitsSummary`, `limits`: 3개

- [ ] 시험 작성: 모든 잎이 `{ko, en}`이고 비어 있지 않음; steps 4개; 채널마다 practice 3개이고 답이 inform, verify, close 순서; 한국어 문구에 가운뎃점(·)이 없음; verdict.cost 한국어가 "하루 {n}건의 계정 요청이 본인 동의 확인을 거칩니다. 그 비용은 필요 인원 {m}명입니다."
- [ ] 실패 확인 → 구현 → 통과 확인.

### Task 3: 상담사 화면

**Files:** Create `ai-proxy-lab/render-agent.js` · Test `agent-lifecycle/tests/proxy-agent.test.js`

**Interfaces:**
- Consumes: `PROXY_TEXT`.
- Produces: `renderAgent(root, { channel }, lang, { onChannel(kind) })`. 채널 버튼 `[data-channel]`(`aria-pressed`), 절차 `ol[data-steps] > li`(4개), `[data-field-note]`, 연습 `[data-practice]` 안에 `[data-situation]`, `[data-progress]`, 답 버튼 `[data-answer="inform|verify|close"]`, 결과 `[data-feedback]`(role status), `[data-action="next"]`, 끝에 `[data-score]`와 `[data-action="again"]`.
  - 채널 버튼을 누르면 `onChannel`만 부른다(다시 그리기는 lab이 한다).
  - 답을 고르면 버튼 셋이 `disabled`가 되고 피드백이 나오며 초점은 "다음"으로 간다.

- [ ] 시험 작성: 전화가 눌린 상태로 그려지고 ③ 문구에 "인증 문자"; channel 'email'로 그리면 ③에 "확인 메일"; 답을 맞히면 피드백이 `right`로 시작하고 틀리면 정답 이름이 들어감; 답 뒤 버튼 비활성, 초점이 next; 세 문항 뒤 `[data-score]`가 "3개 중 2개"(하나 틀렸을 때); again 누르면 1번 문항으로; 채널 버튼 클릭 시 onChannel('chat') 호출; lang 'en'에서 제목이 영어.
- [ ] 실패 확인 → 구현 → 통과 확인.

### Task 4: 팀장 화면

**Files:** Create `ai-proxy-lab/render-manager.js` · Test `agent-lifecycle/tests/proxy-manager.test.js`

**Interfaces:**
- Consumes: `PROXY_INPUTS`, `proxyImpact`, `PROXY_TEXT`, `fill`.
- Produces: `renderManager(root, values, lang, { onInput(id, value), statusDelay = 600 }) -> { update(values) }`. 슬라이더 `[data-input]`, 값 `[data-value]`, 결론 `[data-verdict]`(`data-verdict-kind`), `[data-status]`(role status, 늦게 읽음), 표 `table[data-impact]`의 `tr[data-row="phone|chat|email|total"]`와 칸 `[data-cell="verified|aht|needed"]`, `details[data-limits]`.

- [ ] 시험 작성: 처음 값에서 결론 kind `free`와 "108건"; 전화 줄 verified "64건", needed "39명 → 39명"; `update`에 aiShare 0 → kind `none`; 최대값 → kind `cost`이고 합계 줄 needed에 "+"; 슬라이더 input 이벤트가 onInput(id, 숫자) 호출; `details[data-limits]`에 항목 3개; 영어에서 결론이 영어.
- [ ] 실패 확인 → 구현 → 통과 확인.

### Task 5: 페이지, 홈 카드, 문서

**Files:** Create `ai-proxy-lab/{index.html, proxy.js, lab.js, proxy.css}` · Modify `home/data.js`, `README.md`, `README.en.md`, `LOG.md`, `sw.js`, `agent-lifecycle/tests/{home,sw}.test.js` · Test `agent-lifecycle/tests/proxy-lab.test.js`

**Interfaces:**
- Consumes: Task 1~4.
- Produces: `mountProxyLab(app, langRoot, storage, loc) -> { draw({focusTab}) }`. `#manager`면 팀장 화면, 그 밖은 상담사 화면. 상태 `{ channel: 'phone', values: proxyInitial() }`.

- [ ] 시험 작성: 기본은 상담사 탭, `#manager`에서 `[data-verdict]`; h1 "AI 대리인 응대 실험실"; 채널을 chat으로 바꾼 뒤 탭을 오가도 chat 유지; 슬라이더를 바꾸고 탭을 오가도 값 유지; 언어를 en으로 바꿔도 채널 유지; BROWSE 순서가 `['./codex/', './staffing-calculator/', './recovery-lab/', './ai-proxy-lab/', './glossary/', './references/']`; `index.html`이 `./proxy.js`와 `./proxy.css`를 불러옴.
- [ ] 실패 확인 → 구현(`home.test.js`, `sw.test.js`의 고정 목록과 페이지 수도 맞춘다) → `python3 tools/sw_list.py`.
- [ ] 전체 시험: `cd agent-lifecycle && npm test` → 실패 0.
- [ ] 화면 확인: Playwright로 상담사 화면과 팀장 화면을 한국어와 영어, 좁은 화면과 넓은 화면으로 찍어 본다.
- [ ] README 두 개에 실험실 한 줄, LOG.md 107.
