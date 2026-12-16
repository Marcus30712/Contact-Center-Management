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

// The parts of the tool that need no browser, run as small Python snippets.
const TOOLS = fileURLToPath(new URL('../../tools/', import.meta.url));
const py = (code) => spawnSync('python3', ['-c', `import sys, json, pathlib, tempfile\nsys.path.insert(0, ${JSON.stringify(TOOLS)})\nimport shorts_film as s\n${code}`], { encoding: 'utf8' });
const FOUND = `found = {'courses': ['agent', 'tl'], 'cards': [{'id': 'agent:a', 'course': 'agent', 'prompt': 'A'}, {'id': 'agent:b', 'course': 'agent', 'prompt': 'B'}, {'id': 'tl:c', 'course': 'tl', 'prompt': 'C'}]}`;

test('the same question is never picked twice in one run', () => {
  const out = py(`${FOUND}\nargs = s.parse(['--id', 'agent:a', '--id', 'agent:a', '--course', 'agent', '--count', '5'])\ncards, notes = s.choose(args, found)\nprint(json.dumps(sorted(cards)))`);
  assert.equal(out.status, 0, out.stderr);
  assert.deepEqual(JSON.parse(out.stdout), ['agent:a', 'agent:b']);
});

test('a misspelled course is an error, also when only listing', () => {
  const out = py(`${FOUND}\nfor argv in (['--course', 'agnet'], ['--course', 'agnet', '--list']):\n    args = s.parse(argv)\n    cards, notes = s.choose(args, found)\n    print(s.exit_code(args, cards, [], notes), len(cards), any('no such course' in n for n in notes))`);
  assert.equal(out.status, 0, out.stderr);
  assert.deepEqual(out.stdout.trim().split('\n'), ['1 0 True', '1 0 True']);
});

test('exit code: 0 only when everything asked for was listed or filmed', () => {
  const out = py(`args = s.parse(['--course', 'agent'])\nlisting = s.parse(['--course', 'agent', '--list'])\nprint(s.exit_code(args, ['a', 'b'], ['x', 'y'], []), s.exit_code(args, ['a', 'b'], ['x'], []), s.exit_code(args, [], [], []), s.exit_code(args, ['a'], ['x'], ['note']), s.exit_code(listing, ['a'], [], []), s.exit_code(listing, [], [], []))`);
  assert.equal(out.status, 0, out.stderr);
  assert.equal(out.stdout.trim(), '0 1 1 1 0 1');
});

test('when the encoder dies, the run goes on: no half file, no stray process, a reason', () => {
  const out = py(`out = pathlib.Path(tempfile.mkdtemp())\nfinal = out / 'x.mp4'\nok, reason = s.encode((b'x' * 100000 for _ in range(300)), final, command=['python3', '-c', 'import sys; sys.exit(3)'])\nprint(ok, bool(reason), sorted(p.name for p in out.iterdir()))`);
  assert.equal(out.status, 0, out.stderr);
  assert.equal(out.stdout.trim(), 'False True []');
});

test('when a frame cannot be taken, the half file is removed and the reason is given', () => {
  const out = py(`out = pathlib.Path(tempfile.mkdtemp())\nfinal = out / 'x.mp4'\ndef frames():\n    yield b'x'\n    raise RuntimeError('page timed out')\nok, reason = s.encode(frames(), final, command=['python3', '-c', 'import sys, pathlib; pathlib.Path(sys.argv[1]).write_bytes(sys.stdin.buffer.read())', str(out / 'x.part.mp4')])\nprint(ok, reason, sorted(p.name for p in out.iterdir()))`);
  assert.equal(out.status, 0, out.stderr);
  assert.equal(out.stdout.trim(), 'False page timed out []');
});

test('a good run renames the finished file into place', () => {
  const out = py(`out = pathlib.Path(tempfile.mkdtemp())\nfinal = out / 'x.mp4'\nok, reason = s.encode(iter([b'ab', b'cd']), final, command=['python3', '-c', 'import sys, pathlib; pathlib.Path(sys.argv[1]).write_bytes(sys.stdin.buffer.read())', str(out / 'x.part.mp4')])\nprint(ok, reason, sorted(p.name for p in out.iterdir()), final.read_bytes().decode())`);
  assert.equal(out.status, 0, out.stderr);
  assert.equal(out.stdout.trim(), "True None ['x.mp4'] abcd");
});
