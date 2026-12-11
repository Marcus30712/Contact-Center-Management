import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { TERMS } from '../../glossary/terms.js';
import { EXCEL_ADVANCED } from '../../excel/advanced.js';

// English is the default (README.md is what GitHub shows first); Korean is README.ko.md (2026-12-11).
const README = readFileSync(new URL('../../README.ko.md', import.meta.url), 'utf8');

test('the README counts the glossary terms there are', () => {
  assert.ok(README.includes(`운영 용어 ${TERMS.length}개`), `expected 운영 용어 ${TERMS.length}개`);
});

test('the README names the advanced Excel lessons', () => {
  const row = README.split('\n').find((l) => l.includes('(excel/)'));
  assert.ok(row.includes(`심화 ${EXCEL_ADVANCED.length}개`), row);
});

test('the README counts the guide situations there are', async () => {
  const { GROUPS } = await import('../../guide/data.js');
  const n = GROUPS.reduce((sum, g) => sum + g.situations.length, 0);
  assert.ok(README.includes(`상황 ${n}개`), `expected 상황 ${n}개`);
});

// ---------- 2026-11-23: an English README alongside the Korean one ----------
const readEn = () => readFileSync(new URL('../../README.md', import.meta.url), 'utf8');

test('the two READMEs link to each other', () => {
  assert.ok(README.includes('[English](README.md)'), 'Korean README links to English');
  assert.ok(readEn().includes('[한국어](README.ko.md)'), 'English README links to Korean');
  assert.ok(readEn().split('\n')[2].startsWith('**English** · '), 'the language in use comes first');
  assert.ok(README.split('\n')[2].endsWith(' · **한국어**'));
});

test('the README GitHub shows first is the English one, and there is no README.en.md', async () => {
  const { existsSync } = await import('node:fs');
  assert.ok(!/[가-힣]{2,}[^)\]]*[.]$/m.test(readEn().split('\n').slice(4).join('\n')), 'no Korean sentences');
  assert.ok(!existsSync(new URL('../../README.en.md', import.meta.url)));
});

test('the English README carries the same counts as the app', async () => {
  const en = readEn();
  const { GROUPS } = await import('../../guide/data.js');
  const n = GROUPS.reduce((sum, g) => sum + g.situations.length, 0);
  assert.ok(en.includes(`${TERMS.length} operations terms`), `expected ${TERMS.length} operations terms`);
  assert.ok(en.includes(`one of ${n} situations`), `expected one of ${n} situations`);
  const row = en.split('\n').find((l) => l.includes('(excel/)'));
  assert.ok(row.includes(`${EXCEL_ADVANCED.length} advanced lessons`), row);
});

test('both READMEs list the same folders', () => {
  const folders = (text) => [...text.matchAll(/\]\(([a-z-]+\/)\)/g)].map((m) => m[1]);
  assert.deepEqual(folders(readEn()), folders(README));
});

// 2026-12-06: the Excel row names the case file for assistant managers and managers.
test('both READMEs name the Excel case file', async () => {
  const { EXCEL_CASES } = await import('../../excel/cases.js');
  const ko = README.split('\n').find((l) => l.includes('(excel/)'));
  assert.ok(ko.includes(`사건 파일 ${EXCEL_CASES.length}개`), ko);
  assert.ok(ko.includes('보너스 문제'), ko);
  const en = readEn().split('\n').find((l) => l.includes('(excel/)'));
  assert.ok(en.includes(`${EXCEL_CASES.length} case file`), en);
  assert.ok(en.includes('bonus questions'), en);
});

// ---------- 2026-12-06: whole-site check ----------
test('both READMEs have a row for every Browse card', async () => {
  const { BROWSE } = await import('../../home/data.js');
  for (const c of BROWSE) {
    const folder = c.href.replace('./', '');
    assert.ok(README.includes(`(${folder})`), `Korean README lacks ${folder}`);
    assert.ok(readEn().includes(`(${folder})`), `English README lacks ${folder}`);
  }
});

test('the Korean README names roles in Korean, as the site does', () => {
  const hits = README.match(/\b(?:TL|SME|AM|OM)(?=[가-힣:,·]| [가-힣])|·(?:TL|SME|AM|OM)\b|\b(?:TL|SME) SOP 라이브러리/g) ?? [];
  assert.deepEqual(hits, []);
});

test('the English README says Team Leader, not Team Lead', () => {
  assert.deepEqual(readEn().match(/.{0,20}Team Lead(?!er).{0,10}/g) ?? [], []);
});

test('the content licence lists the newer wording files', () => {
  const lic = readFileSync(new URL('../../LICENSE-CONTENT', import.meta.url), 'utf8');
  for (const f of ['review/data.js', 'recovery-lab/text.js', 'ai-proxy-lab/text.js', 'ai-handoff-lab/text.js', 'hard-call-lab/text.js', 'staffing-calculator/ai-mix-text.js', 'excel/feedback.js', 'excel/role-copy.js']) {
    assert.ok(lic.includes(f), `LICENSE-CONTENT lacks ${f}`);
    assert.ok(readFileSync(new URL(`../../${f}`, import.meta.url), 'utf8').length > 0, f);
  }
});

test('the install description calls the center what the pages call it', () => {
  const m = JSON.parse(readFileSync(new URL('../../manifest.webmanifest', import.meta.url), 'utf8'));
  assert.ok(m.description.startsWith('고객센터'), m.description);
});

test('both READMEs mention the Staffing Lab\'s AI tab', () => {
  const ko = README.split('\n').find((l) => l.startsWith('| 인력 산정 실험실'));
  const en = readEn().split('\n').find((l) => l.startsWith('| Staffing Lab'));
  assert.match(ko, /"AI와 함께" 탭/);
  assert.match(en, /"With AI" tab/);
});
