// Until the content review is done the shorts page is reachable by address
// only: no other page file links to it (design §3.3).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../../', import.meta.url));
const SKIP = new Set(['.git', 'node_modules', 'docs', 'tools', 'tests', 'scripts', 'shorts', '.superpowers', '.worktrees', 'art']);
function files(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return SKIP.has(name) ? [] : files(path);
    return /\.(js|html)$/.test(name) ? [path] : [];
  });
}

test('no page outside shorts/ links to the shorts page', () => {
  const linking = files(ROOT)
    .map((path) => relative(ROOT, path))
    .filter((rel) => rel !== 'sw.js')
    // With or without the closing slash: "../shorts/", '../shorts', "/shorts?id=…".
    .filter((rel) => /["'`/]shorts["'`/?#]/.test(readFileSync(join(ROOT, rel), 'utf8')));
  assert.deepEqual(linking, []);
});

test('the page itself exists and takes the shared pieces', () => {
  const html = readFileSync(join(ROOT, 'shorts/index.html'), 'utf8');
  for (const piece of ['../shared/theme-boot.js', '../agent-lifecycle/css/styles.css', './shorts.css', '../manifest.webmanifest', '../shared/appbar.js', './app.js', 'id="lang"']) {
    assert.ok(html.includes(piece), piece);
  }
});
