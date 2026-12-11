import { test } from 'node:test';
import assert from 'node:assert/strict';
import { REFERENCES_TEXT, PYWORKFORCE_URL } from '../../references/text.js';
import * as TEXT from '../../references/text.js';
import { readFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const all = (lang) => Object.values(REFERENCES_TEXT).map((v) => v[lang]).join('\n');

test('every reference string exists in both languages', () => {
  for (const [key, v] of Object.entries(REFERENCES_TEXT)) {
    assert.ok(v.ko?.trim(), `${key}.ko`);
    assert.ok(v.en?.trim(), `${key}.en`);
  }
});

test('the Codex line is the approved wording and names the author', () => {
  assert.equal(REFERENCES_TEXT.codex.ko,
    'BPO Contact Center Operation Codex 2.0 — BPO 고객센터 운영의 원칙, 관리 프로토콜, 성장 로드맵, 팀별 청사진, 표준 운영 절차(SOP)를 정리한 운영 지침서. 작성: Marcus Shim.');
  assert.ok(REFERENCES_TEXT.codex.en.includes('Marcus Shim'));
});

test('pyworkforce is credited with its licence and link', () => {
  assert.ok(REFERENCES_TEXT.pyworkforce.ko.includes('pyworkforce') && REFERENCES_TEXT.pyworkforce.ko.includes('MIT'));
  assert.ok(REFERENCES_TEXT.pyworkforce.en.includes('pyworkforce') && REFERENCES_TEXT.pyworkforce.en.includes('MIT license'));
  assert.ok(!/licence|organisation/.test(all('en')));
  assert.equal(PYWORKFORCE_URL, 'https://github.com/rodrigo-arenas/pyworkforce');
});

test('the country note is present and no specific law is named', () => {
  assert.ok(REFERENCES_TEXT.countryNote.ko.includes('국가마다'));
  assert.ok(REFERENCES_TEXT.countryNote.en.includes('country'));
  for (const lang of ['ko', 'en']) assert.ok(!/산업안전보건법|PDPA|제\d+조/.test(all(lang)));
});

test('no excluded standards and no contact details', () => {
  for (const lang of ['ko', 'en']) {
    const text = all(lang);
    for (const banned of ['ISO', 'COPC', 'HDI', 'ICMI', '@']) assert.ok(!text.includes(banned), banned);
    assert.ok(!/\+?\d[\d\s-]{8,}\d/.test(text));
  }
});

test('pyworkforce is tied to the staffing lab', () => {
  assert.equal(REFERENCES_TEXT.pyworkforce.ko,
    'pyworkforce — 인력 산정과 스케줄링을 위한 오픈소스 도구(MIT 라이선스). 인력 산정 실험실의 계산 방식을 여기서 참고했고 결과를 대조했습니다.');
  assert.ok(REFERENCES_TEXT.pyworkforce.en.includes('Staffing Lab'));
  assert.equal(REFERENCES_TEXT.labLink.ko, '인력 산정 실험실 열기');
  assert.equal(REFERENCES_TEXT.labLink.en, 'Open the Staffing Lab');
});

test('the Miso image credit is the approved wording and is drawn under the note', async () => {
  assert.equal(REFERENCES_TEXT.misoCredit.ko, '캐릭터 김미소 이미지: Marcus Shim이 Google Gemini로 생성. CC BY-NC-ND 4.0을 따릅니다.');
  assert.ok(REFERENCES_TEXT.misoCredit.en.includes('Google Gemini') && REFERENCES_TEXT.misoCredit.en.includes('Marcus Shim'));
  const src = (await import('node:fs')).readFileSync(new URL('../../references/references.js', import.meta.url), 'utf8');
  assert.ok(src.includes('T.misoCredit'));
});

test('the Learning-SQL note is gone (the owner made that repository)', async () => {
  const { readFileSync } = await import('node:fs');
  assert.equal(REFERENCES_TEXT.learningSqlNote, undefined);
  for (const p of ['references/references.js', 'README.md', 'README.ko.md']) {
    assert.ok(!readFileSync(new URL(`../../${p}`, import.meta.url), 'utf8').includes('Learning-SQL'), p);
  }
});

test('the Codex is described but no PDF is published anywhere in the service', () => {
  assert.equal(TEXT.CODEX_PDF, undefined);
  assert.equal(REFERENCES_TEXT.codexLink, undefined);
  assert.ok(!/pdf/i.test(readFileSync(new URL('../../references/references.js', import.meta.url), 'utf8')));
  assert.ok(!existsSync(new URL('../../references/BPO_Contact_Center_Operation_Codex_2.0.pdf', import.meta.url)));
  const root = new URL('../../', import.meta.url).pathname;
  const tracked = execFileSync('git', ['ls-files'], { cwd: root, encoding: 'utf8' }).split('\n');
  assert.deepEqual(tracked.filter((f) => /\.pdf$/i.test(f)), []);
});

test('the privacy laws the AI Proxy Lab leans on are listed with links and a checked date', () => {
  const R = REFERENCES_TEXT;
  assert.equal(R.lawHeading.ko, '참고한 법령');
  const laws = TEXT.REFERENCE_LAWS;
  assert.equal(laws.length, 3);
  for (const law of laws) {
    assert.ok(law.text.ko && law.text.en);
    assert.match(law.url, /^https:\/\//);
  }
  assert.match(laws[0].text.ko, /개인정보 보호법 제38조/);
  assert.match(laws[1].text.ko, /GDPR 제12조/);
  assert.match(laws[2].text.ko, /§ 7063/);
  assert.match(R.lawNote.ko, /2026년 12월 6일/);
  const js = readFileSync(new URL('../../references/references.js', import.meta.url), 'utf8');
  assert.match(js, /REFERENCE_LAWS\.map/);
  assert.match(js, /ai-proxy-lab/);
});

// 2026-12-06: the reports the AI Proxy Lab's market evidence comes from.
test('the reports behind the AI Proxy Lab are listed with links and a checked date', () => {
  const R = REFERENCES_TEXT;
  assert.equal(R.reportHeading.ko, '참고한 보고서');
  const reports = TEXT.REFERENCE_REPORTS;
  assert.deepEqual(reports.map((r) => r.firm), ['Gartner', 'Deloitte Digital', 'Capgemini', 'Accenture']);
  for (const r of reports) {
    assert.ok(r.text.ko && r.text.en);
    assert.ok(!/[가-힣]/.test(r.text.en), r.text.en);
    assert.match(r.url, /^https:\/\/(www\.)?(gartner|deloittedigital|capgemini|accenture)\.com\//);
    assert.ok(r.text.ko.startsWith(r.firm) && r.text.en.startsWith(r.firm), r.firm);
  }
  assert.match(R.reportNote.ko, /2026년 12월 6일/);
  assert.match(R.reportNote.ko, /발표한 회사의 관점/);
  const js = readFileSync(new URL('../../references/references.js', import.meta.url), 'utf8');
  assert.match(js, /REFERENCE_REPORTS\.map/);
  assert.match(js, /id: 'reports'/);
  assert.match(js, /'data-report': true/);
  assert.ok(js.indexOf("id: 'laws'") < js.indexOf("id: 'reports'"), 'reports come after the laws');
});

// 2026-12-07: the reports behind the AI Handoff Lab's market evidence.
test('the reports behind the AI Handoff Lab are listed in the same section, with links', () => {
  const R = REFERENCES_TEXT;
  const reports = TEXT.REFERENCE_HANDOFF_REPORTS;
  assert.deepEqual(reports.map((r) => r.firm), ['Gartner', 'Capgemini', 'McKinsey']);
  for (const r of reports) {
    assert.ok(r.text.ko && r.text.en);
    assert.ok(!/[가-힣]/.test(r.text.en), r.text.en);
    assert.match(r.url, /^https:\/\/(www\.)?(gartner|capgemini|mckinsey)\.com\//);
    assert.ok(r.text.ko.startsWith(r.firm) && r.text.en.startsWith(r.firm), r.firm);
  }
  assert.match(reports[0].text.ko, /2026년 8월 4일/);
  assert.match(reports[0].text.ko, /87%/);
  assert.match(reports[2].text.ko, /440명/);
  assert.match(R.handoffReportIntro.ko, /^AI 인계 실험실/);
  assert.ok(!/[가-힣]/.test(R.handoffReportIntro.en));
  assert.equal(R.handoffLabLink.ko, 'AI 인계 실험실 열기');
  assert.match(R.reportNote.ko, /2026년 12월 6일과 7일/);
  const js = readFileSync(new URL('../../references/references.js', import.meta.url), 'utf8');
  assert.match(js, /REFERENCE_HANDOFF_REPORTS\.map/);
  assert.match(js, /'data-handoff-lab-link': true, href: '\.\.\/ai-handoff-lab\/'/);
  const reportsAt = js.indexOf("id: 'reports'");
  assert.ok(js.indexOf('REFERENCE_REPORTS.map') > reportsAt && js.indexOf('REFERENCE_HANDOFF_REPORTS.map') > js.indexOf('REFERENCE_REPORTS.map'), 'handoff reports follow the proxy reports inside #reports');
});

// 2026-12-07: the reports behind the Staffing Lab's "AI와 함께" tab.
test('the reports behind the AI tab are listed in the same section, with links', () => {
  const R = REFERENCES_TEXT;
  const reports = TEXT.REFERENCE_AI_MIX_REPORTS;
  assert.deepEqual(reports.map((r) => r.firm), ['Gartner', 'Gartner']);
  for (const r of reports) {
    assert.match(r.url, /^https:\/\/www\.gartner\.com\/en\/newsroom\/press-releases\/2026-0[13]-/);
    assert.ok(r.text.ko.startsWith('Gartner (') && r.text.en.startsWith('Gartner ('));
    assert.ok(!/[가-힣]/.test(r.text.en));
  }
  assert.match(reports[0].text.ko, /321명.*20%/);
  assert.match(reports[1].text.ko, /3달러/);
  assert.match(R.aiMixReportIntro.ko, /^인력 산정 실험실의 "AI와 함께" 탭/);
  assert.match(R.aiMixReportIntro.ko, /McKinsey/);
  assert.equal(R.aiMixLink.ko, '"AI와 함께" 탭 열기');
  const js = readFileSync(new URL('../../references/references.js', import.meta.url), 'utf8');
  assert.match(js, /REFERENCE_AI_MIX_REPORTS\.map/);
  assert.match(js, /'data-ai-mix-link': true, href: '\.\.\/staffing-calculator\/#ai'/);
  assert.ok(js.indexOf('REFERENCE_AI_MIX_REPORTS.map') > js.indexOf('REFERENCE_HANDOFF_REPORTS.map'));
  assert.ok(js.indexOf('REFERENCE_AI_MIX_REPORTS.map') < js.indexOf('T.reportNote'), 'the checked-date note stays last');
});

test('the McKinsey summary in References carries the 60% point the AI tab cites', () => {
  const m = TEXT.REFERENCE_HANDOFF_REPORTS.find((r) => r.firm === 'McKinsey');
  assert.match(m.text.ko, /최대 60%/);
  assert.match(m.text.en, /up to 60% of addressable/);
  assert.match(TEXT.REFERENCE_AI_MIX_REPORTS[1].text.ko, /B2C/);
});
