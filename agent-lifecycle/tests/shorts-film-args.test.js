// The filming tool never films without being told which course or question:
// content is still under review, so an unreviewed course must not slip in
// (design §5). These run the tool's argument handling only; nothing is filmed.
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const TOOL = fileURLToPath(new URL('../../tools/shorts_film.py', import.meta.url));
const run = (...args) => spawnSync('python3', [TOOL, ...args], { encoding: 'utf8' });

test('with no course and no id the tool stops and says what to give', () => {
  const out = run();
  assert.equal(out.status, 2);
  assert.match(out.stderr, /--course/);
  assert.match(out.stderr, /--id/);
});

test('a count or a language alone is not enough', () => {
  for (const args of [['--count', '5', '--lang', 'en'], ['--list']]) {
    const out = run(...args);
    assert.equal(out.status, 2);
    assert.match(out.stderr, /error: .*--course/);
  }
});

test('--help lists every option', () => {
  const out = run('--help');
  assert.equal(out.status, 0);
  for (const flag of ['--course', '--id', '--count', '--lang', '--seed', '--out', '--list']) assert.ok(out.stdout.includes(flag), flag);
});

test('an unknown language or a count below one is refused', () => {
  for (const args of [['--course', 'agent', '--lang', 'jp'], ['--course', 'agent', '--count', '0']]) {
    const out = run(...args);
    assert.equal(out.status, 2);
    assert.match(out.stderr, /error: /);
  }
});
