// 2026-12-05: keep the two labs simple for team leaders.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { setupDom } from './dom.js';
import { requiredPositions, serviceLevel } from '../../staffing-calculator/erlang.js';
import { LIMITS_TEXT } from '../../staffing-calculator/text.js';
import { renderCalculator as renderStaffing } from '../../staffing-calculator/render.js';
import { initialValues } from '../../staffing-calculator/model.js';
import { renderDashboard } from '../../recovery-lab/render-dashboard.js';
import { RECOVERY_INPUTS, recoveryInitial } from '../../recovery-lab/model.js';

test('required positions is the true minimum (the pyworkforce start could skip it by one)', () => {
  // traffic 1.6176, 1-minute handle time, 4.5-minute target: 2 seats already reach 87%
  assert.ok(serviceLevel(2, 1.6176, 1, 4.5) >= 0.8);
  assert.equal(requiredPositions(1.6176, 1, 4.5).raw, 2);
  assert.equal(requiredPositions(0.5, 1, 110 / 60).raw, 1);
  // over a grid: one seat fewer never reaches the goal
  for (let a = 0.3; a < 40; a += 0.37) for (const [aht, t] of [[1, 2], [3, 1 / 3], [12, 5]]) {
    const { raw } = requiredPositions(a, aht, t);
    assert.ok(raw > a && serviceLevel(raw, a, aht, t) >= 0.8);
    if (raw - 1 > a) assert.ok(serviceLevel(raw - 1, a, aht, t) < 0.8, `a=${a}`);
  }
});

test('limits note: three plain lines in both languages', () => {
  assert.equal(LIMITS_TEXT.items.length, 3);
  for (const x of [LIMITS_TEXT.summary, ...LIMITS_TEXT.items]) {
    assert.ok(x.ko.trim() && x.en.trim());
    assert.ok(!/[가-힣]/.test(x.en));
  }
  assert.match(LIMITS_TEXT.summary.ko, /이 실험실이 보지 않는 것/);
});

const limits = (root) => root.querySelector('details[data-limits]');

test('both labs show the limits note, closed, with no new sliders', () => {
  const a = setupDom();
  renderStaffing(a.root, initialValues(), 'ko', { onInput() {} });
  assert.equal(limits(a.root).open, false);
  assert.equal(limits(a.root).querySelectorAll('li').length, 3);
  assert.equal(a.root.querySelectorAll('input[type=range]').length, 6);
  const b = setupDom();
  renderDashboard(b.root, recoveryInitial(), 'ko', { onInput() {} });
  assert.equal(limits(b.root).querySelectorAll('li').length, 3);
  assert.equal(b.root.querySelectorAll('input[type=range]').length, 14);
});

test('Recovery Lab: four sliders first, the other ten folded away', () => {
  assert.deepEqual(RECOVERY_INPUTS.filter((i) => i.core).map((i) => i.id), ['rostered', 'hardShare', 'recoveryMin', 'absenceUp']);
  const { root } = setupDom();
  renderDashboard(root, recoveryInitial(), 'ko', { onInput() {} });
  const core = root.querySelector('[data-group="core"]');
  assert.deepEqual([...core.querySelectorAll('[data-input]')].map((e) => e.getAttribute('data-input')), ['rostered', 'hardShare', 'recoveryMin', 'absenceUp']);
  assert.match(core.querySelector('[data-example]').textContent, /예시 가정/);
  const more = root.querySelector('details[data-more]');
  assert.equal(more.open, false);
  assert.match(more.querySelector('summary').textContent, /가정 더 바꿔 보기 \(10개\)/);
  assert.equal(more.querySelectorAll('[data-input]').length, 10);
  assert.deepEqual([...more.querySelectorAll('[data-group]')].map((g) => g.getAttribute('data-group')), ['base', 'impact']);
  const en = setupDom();
  renderDashboard(en.root, recoveryInitial(), 'en', { onInput() {} });
  assert.ok(!/[가-힣]/.test(en.root.querySelector('.rl-inputs').textContent));
});

test('volume is per hour in both labs, with the same results as before (2026-12-05)', async () => {
  const { INTERVAL_MINUTES, INPUTS, compute } = await import('../../staffing-calculator/model.js');
  const { scenarios } = await import('../../recovery-lab/model.js');
  const { STAFFING_TEXT } = await import('../../staffing-calculator/text.js');
  const { RECOVERY_TEXT } = await import('../../recovery-lab/text.js');
  assert.equal(INTERVAL_MINUTES, 60);
  const vol = (list) => { const i = list.find((x) => x.id === 'volume'); return [i.min, i.max, i.step, i.initial]; };
  assert.deepEqual(vol(INPUTS), [20, 600, 10, 200]);
  assert.deepEqual(vol(RECOVERY_INPUTS), [20, 600, 10, 200]);
  const r = compute(initialValues());
  assert.equal(r.serviceLevelPercent, 89);
  assert.equal(r.required.seated, 14);
  const s = scenarios(recoveryInitial());
  assert.deepEqual([s.recovery.slPercent, s.short.slPercent, s.long.slPercent], ['82.0', '81.0', '67.0']);
  assert.equal(s.short.volume, 206);
  assert.match(STAFFING_TEXT.hint.volume.ko, /1시간 동안/);
  assert.match(RECOVERY_TEXT.metric.volume.ko, /1시간 문의량/);
  assert.match(LIMITS_TEXT.items[2].ko, /15~30분 단위/);
  const all = JSON.stringify([STAFFING_TEXT.hint, STAFFING_TEXT.tabPractice, RECOVERY_TEXT.hint, RECOVERY_TEXT.metric, RECOVERY_TEXT.assumptions]);
  assert.ok(!/30분|30 min|30-minute/.test(all));
});

test('ACW is explained without a new slider (2026-12-06)', async () => {
  const { STAFFING_TEXT } = await import('../../staffing-calculator/text.js');
  const { RECOVERY_TEXT } = await import('../../recovery-lab/text.js');
  for (const T of [STAFFING_TEXT, RECOVERY_TEXT]) {
    assert.match(T.hint.aht.ko, /통화, 보류, 후처리\(ACW\) 시간을 합친 값/);
    assert.match(T.hint.aht.en, /talk, hold and after-call work \(ACW\)/);
  }
  assert.match(STAFFING_TEXT.try3.ko, /신입이 많은 팀.*후처리.*1분 늘려/s);
  assert.match(STAFFING_TEXT.try3.en, /after-call work.*1 minute/s);
  assert.match(RECOVERY_TEXT.hint.recoveryMin.ko, /후처리 시간\(ACW\)처럼/);
  assert.match(RECOVERY_TEXT.hint.recoveryMin.en, /after-call work \(ACW\)/);
  const a = setupDom();
  renderStaffing(a.root, initialValues(), 'ko', { onInput() {} });
  assert.equal(a.root.querySelectorAll('input[type=range]').length, 6);
});
