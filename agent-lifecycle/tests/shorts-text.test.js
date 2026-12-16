// The words on the shorts page match the design table (§7) to the letter.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { SHORTS_TEXT } from '../../shorts/text.js';

const doc = readFileSync(new URL('../../docs/superpowers/specs/2026-12-17-shorts-design.md', import.meta.url), 'utf8');
const section = doc.slice(doc.indexOf('## 7.'), doc.indexOf('## 8.'));
const rows = section.split('\n').filter((l) => /^\| [a-zA-Z]+ \|/.test(l)).map((l) => l.split('|').slice(1, 4).map((c) => c.trim()));

test('every row of the design table is on the page, word for word', () => {
  assert.equal(rows.length, 9);
  assert.deepEqual(Object.keys(SHORTS_TEXT).sort(), rows.map((r) => r[0]).sort());
  for (const [key, ko, en] of rows) {
    assert.equal(SHORTS_TEXT[key].ko, ko, key);
    assert.equal(SHORTS_TEXT[key].en, en === '(없음)' ? '' : en, key);
  }
});

test('English has no Korean', () => {
  for (const [key, pair] of Object.entries(SHORTS_TEXT)) assert.ok(!/[가-힣]/.test(pair.en), key);
});
