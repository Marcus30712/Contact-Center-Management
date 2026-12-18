# CX 2회차 / CX Replay (Contact-Center-Management)

고객센터 직원을 위한 학습 사이트. 정적 HTML/JS, 빌드 없음. GitHub Pages가 `main` 루트를 그대로 배포합니다.
사이트: https://marcus30712.github.io/Contact-Center-Management/

## 테스트

- 전체: `cd agent-lifecycle && npm ci && npm test` (루트 package.json에는 test 스크립트가 없음. CI는 Node 22)
- 브라우저 점검: `python3 agent-lifecycle/scripts/browser_check.py` (Python과 Playwright 필요. 단위 시험이 못 보는 화면 폭·언어 전환·레슨 한 바퀴를 봄, CI에는 없음)
- CI: `.github/workflows/test.yml`이 PR과 `main`에서 전체 시험을 돌립니다(알림만, 합치기는 막지 않음). Claude가 파일을 바꾸면 끝내기 전에 `scripts/check.sh`(Stop 훅)가 시험을 돌립니다.

## 꼭 지킬 것

- 페이지 파일(.html/.js/.css/이미지)을 바꾸면 `python3 tools/sw_list.py`로 `sw.js`를 다시 만듭니다. 안 하면 `sw.test.js`가 실패합니다.
- 변경마다 `LOG.md`에 번호 붙은 항목을 추가합니다. 자리는 마지막 번호 항목 바로 다음, "## 알려진 한계" 위입니다 (파일 맨 끝은 "알려진 한계"와 "작업 규칙").
- `main`에 직접 올리지 않고 브랜치 → PR로 올립니다. 승인 단어: "커밋" = 작업 브랜치에 커밋, "푸시" = 푸시 + PR + main 합치기(사이트 반영).
- 문안은 한국어를 먼저 확정하고 영어로 번역합니다. 한국어 화면에서는 직급을 한국어로 씁니다 (직무전문가, 팀장, 부매니저, 매니저).
- 신입 단계 용어: 기본 교육 → 실무 교육 (OJT) → 실무 체험 (Nesting) → 수료 → 실전 배치 (Go Live).
- 출처 없는 수치에는 "예시" 표시. COPC 내용은 넣지 않습니다. 법·제도는 나라마다 다를 수 있다고 밝힙니다.
- 라이선스: 코드 MIT, 내용 CC BY-NC-ND 4.0 (`LICENSE-CONTENT`). 새 화면이 생기면 함께 고칩니다.
- 10초 쇼츠 화면은 내용 검토가 끝날 때까지 메뉴에서 숨겨 둡니다 (`shorts-hidden.test.js`가 지킴).

## 참고

- 설계·계획 문서: `docs/superpowers/specs/`, `docs/superpowers/plans/`
- 짝 레포: Marcus30712/CX-Trend-Office (트렌드 봇 오피스). 오피스 아이디어 중 일부가 이 사이트의 실험실이 됐습니다.
