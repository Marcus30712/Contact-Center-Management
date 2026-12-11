import { test } from 'node:test';
import assert from 'node:assert/strict';
import { LANG_KEY, loadLang, saveLang, t } from '../js/engine/i18n.js';
import { UI } from '../js/i18n/ui.js';
import { fakeStorage, throwingStorage } from './helpers.js';

test('loadLang prefers a valid saved language', () => {
  assert.equal(loadLang(fakeStorage({ [LANG_KEY]: 'en' })), 'en');
});

test('loadLang starts in Korean unless a valid language is saved', () => {
  assert.equal(loadLang(fakeStorage()), 'ko');
  assert.equal(loadLang(fakeStorage({ [LANG_KEY]: 'fr' })), 'ko');
  assert.equal(loadLang(throwingStorage), 'ko');
  assert.equal(loadLang(null), 'ko');
});

test('saveLang stores the choice and never throws', () => {
  const s = fakeStorage();
  saveLang(s, 'en');
  assert.equal(loadLang(s), 'en');
  assert.doesNotThrow(() => saveLang(throwingStorage, 'en'));
  assert.doesNotThrow(() => saveLang(null, 'en'));
});

test('t returns the requested language', () => {
  assert.deepEqual(t({ ko: '가', en: 'A' }, 'en'), { text: 'A', fallback: false });
  assert.deepEqual(t({ ko: '가', en: 'A' }, 'ko'), { text: '가', fallback: false });
});

test('t falls back to Korean when English is missing', () => {
  assert.deepEqual(t({ ko: '가' }, 'en'), { text: '가', fallback: true });
  assert.deepEqual(t({ ko: '가', en: '' }, 'en'), { text: '가', fallback: true });
});

test('UI strings exist in both languages', () => {
  const keys = ['prev', 'next', 'home', 'stepCounter', 'checkpoint', 'nextLesson', 'done', 'translationComing', 'langKo', 'langEn'];
  for (const k of keys) {
    assert.ok(UI[k]?.ko?.trim(), `${k}.ko`);
    assert.ok(UI[k]?.en?.trim(), `${k}.en`);
  }
  assert.equal(UI.translationComing.en, 'Translation coming soon');
});

test('track UI strings exist in both languages', () => {
  assert.deepEqual(UI.trackGeneral, { ko: '일반 고객지원', en: 'General support' });
  assert.deepEqual(UI.trackTech, { ko: '기술지원', en: 'Tech support' });
  assert.deepEqual(UI.trackLabel, { ko: '직군', en: 'Team type' });
  assert.equal(UI.trackHint.ko, '팀의 직군을 고르면 그 직군에 맞는 내용이 더해집니다.');
  assert.equal(UI.trackHint.en, 'Pick your team type to add content for that kind of support.');
});

// 링크드인 등 밖에서 ?lang=en 링크로 들어오면 처음부터 영어 (CX 트렌드 오피스 링크드인 글 연결)
test('loadLang: ?lang=en in the address wins and is saved', () => {
  const s = fakeStorage({ [LANG_KEY]: 'ko' });
  assert.equal(loadLang(s, '?lang=en'), 'en');
  assert.equal(s.getItem(LANG_KEY), 'en');
  assert.equal(loadLang(fakeStorage(), '?x=1&lang=ko'), 'ko');
});

test('loadLang: a bad or missing lang parameter falls back to the saved choice', () => {
  assert.equal(loadLang(fakeStorage({ [LANG_KEY]: 'en' }), '?lang=fr'), 'en');
  assert.equal(loadLang(fakeStorage({ [LANG_KEY]: 'en' }), ''), 'en');
  assert.equal(loadLang(throwingStorage, '?lang=en'), 'en');
});
