# HANDOVER_TO_CHATGPT — Contact-Center-Management

> Claude → ChatGPT 개발환경 이전을 위한 인계 문서입니다. 작성일 2026-12-31.
> 조사 기준 커밋: `6e1c8b7e2659a79666d76dc9db9c424b42cb9aa0` (`main`, 2026-12-18T19:58:25Z). 이 커밋의 파일과 GitHub 기록, 그리고 이날 실제로 실행한 결과만 적었습니다.
> 확인하지 못한 것은 **미확인**, 실행하지 않은 것은 **NOT RUN**으로 적었습니다.

## 30초 요약

- **무엇**: CX 2회차 / CX Replay (옛 이름 Queuecraft) — 고객센터 직원이 다음 직급을 준비하는 학습 사이트(업무 시스템이 아님)
- **어디**: https://github.com/Marcus30712/Contact-Center-Management · https://marcus30712.github.io/Contact-Center-Management/
- **지금**: 판 번호 없음 — LOG.md 항목 번호로 관리(마지막 141번, 2026-12-18). 열린 PR·이슈 없음. 기준 커밋 `6e1c8b7`.
- **상태**: READY — 이전 및 후속 개발 준비 완료
- **가장 급한 것**: 소유자 내용 검토 반영

## 먼저 읽을 것 (이 순서로)

1. 이 문서
2. `CLAUDE.md`
3. `README.ko.md`(화면 목록 표)
4. `LOG.md`의 끝부분(마지막 항목들 · 「알려진 한계」 · 「작업 규칙」)
5. `LICENSE-CONTENT`(무엇이 「내용」인지)

## 일을 시작하는 순서

1. `CLAUDE.md`를 읽는다(짧고 정확함)
2. `cd agent-lifecycle && npm ci && npm test`
3. 페이지 파일을 바꾸면 `python3 tools/sw_list.py`
4. 변경마다 `LOG.md`에 번호 항목 추가(「알려진 한계」 위)
5. 문안은 한국어 먼저, 그다음 영어

## 꼭 지킬 것

- `main`에 직접 올리지 않고 브랜치 → PR
- 출처 없는 수치에는 「예시」 표시, COPC 내용은 넣지 않음
- 한국어 화면에서는 직급을 한국어로(직무전문가·팀장·부매니저·매니저)
- 쇼츠 화면은 검토가 끝날 때까지 숨김
- 새 화면이 생기면 `LICENSE-CONTENT` 목록도 함께

## 자주 쓰는 명령

```bash
cd agent-lifecycle && npm ci && npm test      # 사이트 전체 단위 테스트(루트가 아니라 여기서)
python3 agent-lifecycle/scripts/browser_check.py  # 브라우저 점검(Playwright 필요)
python3 tools/sw_list.py                       # 페이지 파일을 바꾼 뒤 sw.js 다시 만들기
```

## 소유자와 일하는 방법

- 소유자는 프로그래머가 아닙니다. **한국어, 일상적인 말**로 설명하고, 기술 용어는 처음 나올 때 풀어 씁니다.
- 승인 단어는 둘입니다. **「커밋」** = 작업 브랜치에 저장까지. **「푸시」** = GitHub에 올리고 PR을 열어 `main`에 합쳐 사이트에 반영하는 것까지 한 번에. PR은 기록으로 남깁니다.
- 커밋, 푸시, 합치기, 배포, 삭제, 되돌릴 수 없는 일은 **하기 전에 묻습니다.** 승인 한 번은 한 가지 일에만 해당합니다.
- 브랜치 삭제, 커밋 히스토리 다시 쓰기, 강제 푸시는 하지 않습니다.
- 확인하지 않은 것을 「됐다」고 말하지 않습니다. 실행한 테스트와 문서에 적힌 기록을 구분해서 말합니다.

## 아직 확인되지 않은 것

- 캐릭터 그림(김미소 등): 확인(문서 기준). 그림 자체의 제작 출처는 저장소에 없음 → 미확인
- Safari·Firefox: NOT RUN
- 실제 휴대폰(아이폰·안드로이드) 확인: NOT RUN

## 이 저장소 밖의 자료

8개 저장소를 함께 다루는 통합 문서(`MASTER_PROJECT_PLAN.md`, `CHATGPT_PROJECT_GUIDE.md`, `DEVELOPMENT_WORKFLOW.md`, `CROSS_PROJECT_DEPENDENCIES.md`, `GLOBAL_SECURITY_POLICY.md`, `GLOBAL_LICENSE_POLICY.md`, `CHATGPT_HANDOVER_CHECKLIST.md`, `CHATGPT_HANDOVER_SUMMARY.md`)는 소유자가 따로 가지고 있는 **통합 인계 묶음**에 있습니다.
