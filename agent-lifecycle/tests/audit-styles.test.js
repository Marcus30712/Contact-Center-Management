// Style guards from the whole-site check (2026-12-06): readable text on the
// pressed channel chip in dark mode, readable hints on locked items, and
// top-bar links big enough to tap. The browser check measures the real thing.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const css = (p) => readFileSync(new URL(`../../${p}`, import.meta.url), 'utf8');
const rule = (text, selector) => {
  const at = text.indexOf(`${selector} {`);
  assert.ok(at >= 0, `no rule ${selector}`);
  return text.slice(at, text.indexOf('}', at));
};

test('the pressed channel chip takes its text colour from the theme', () => {
  const r = rule(css('staffing-calculator/calculator.css'), '.ch-chip[aria-pressed="true"]');
  assert.ok(r.includes('color: var(--on-accent)'), r);
});

test('locked items are not faded as a whole, so their hint stays readable', () => {
  assert.ok(!rule(css('excel/excel.css'), '.ex-item.is-locked').includes('opacity'));
  assert.ok(!rule(css('practice/practice.css'), '.pr-shelf li.is-locked').includes('opacity'));
});

test('the top-bar links are at least 24px to tap', () => {
  const styles = css('agent-lifecycle/css/styles.css');
  assert.ok(rule(styles, '.kb-link').includes('min-width: 24px'));
  assert.ok(/\.brand \{[^}]*min-height: 24px/.test(styles));
});
