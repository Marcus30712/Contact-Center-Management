"""Checks the Staffing Lab and Recovery Lab maths against independent references.

    node tools/erlang_dump.mjs > /tmp/erlang-js.json
    python3 tools/verify_erlang.py /tmp/erlang-js.json [--sim]

References (pip install mpmath pyworkforce numpy):
  1. mpmath   - the textbook Erlang C formulas at 50-digit precision.
  2. pyworkforce ErlangC - the library the site's erlang.js was ported from.
  3. The Recovery Lab formulas re-derived from its design document, on top of (1).
  4. (--sim) A call-by-call queue simulation: first the plain M/M/c queue
     Erlang C describes, then the Recovery Lab's story played out agent by
     agent (only hard calls get the break; only that agent's next calls slow).

Prints a report and exits 1 if any check fails. Written 2026-12-05.
"""
import json
import math
import random
import sys
import heapq
from fractions import Fraction

import mpmath as mp
from pyworkforce.queuing import ErlangC

mp.mp.dps = 50
failures = []


def check(name, ok, detail=''):
    if not ok:
        failures.append(f'{name}: {detail}')


# ---------- 1. textbook Erlang C at high precision ----------
def pw_exact(c, a):
    a = mp.mpf(a)
    top = a ** c / mp.factorial(c) * (mp.mpf(c) / (c - a))
    bottom = mp.fsum(a ** k / mp.factorial(k) for k in range(c)) + top
    return top / bottom


def sl_exact(c, a, aht, t):
    return max(mp.mpf(0), 1 - pw_exact(c, a) * mp.e ** (-(c - mp.mpf(a)) * (mp.mpf(t) / aht)))


def asa_exact(c, a, aht):
    return pw_exact(c, a) * aht / (c - mp.mpf(a))


def section_erlang(data):
    worst = {'pw': 0, 'sl': 0, 'occ': 0, 'asa': 0, 'pyw_pw': 0, 'pyw_sl': 0, 'pyw_occ': 0}
    for r in data['erlang']:
        c, a, aht, t = r['positions'], r['intensity'], r['aht'], r['target']
        ref = {'pw': pw_exact(c, a), 'sl': sl_exact(c, a, aht, t), 'occ': mp.mpf(a) / c, 'asa': asa_exact(c, a, aht)}
        for k in ref:
            err = abs(float(ref[k]) - r[k])
            worst[k] = max(worst[k], err)
            check(f'erlang {k} c={c} a={a:.4f}', err < 1e-9, f'js={r[k]} ref={float(ref[k])}')
        # pyworkforce: transactions per 30 min that give this intensity
        e = ErlangC(transactions=a * 30 / aht, aht=aht, asa=t, interval=30)
        for k, val in (('pyw_pw', e.waiting_probability(c)), ('pyw_sl', e.service_level(c)), ('pyw_occ', e.achieved_occupancy(c))):
            err = abs(val - r[k[4:]])
            worst[k] = max(worst[k], err)
            check(f'pyworkforce {k} c={c} a={a:.4f}', err < 1e-9, f'js={r[k[4:]]} pyw={val}')
    return worst


def section_required(data):
    rows = []
    for r in data['required']:
        e = ErlangC(transactions=r['volume'], aht=r['aht'], asa=r['targetSec'] / 60, interval=30, shrinkage=r['shrinkage'])
        res = e.required_positions(service_level=0.8)
        # independent: smallest c > A with SL >= 0.8
        c = math.floor(r['intensity']) + 1
        while sl_exact(c, r['intensity'], r['aht'], r['targetSec'] / 60) < mp.mpf('0.8'):
            c += 1
        rows.append((r['volume'], r['aht'], r['targetSec'], r['shrinkage'], r['raw'], res['raw_positions'], c, r['positions'], res['positions']))
        check('required raw vs pyworkforce', r['raw'] == res['raw_positions'], str(rows[-1]))
        check('required raw vs exact', r['raw'] == c, str(rows[-1]))
        check('required rostered vs pyworkforce', r['positions'] == res['positions'], str(rows[-1]))
    return rows


# ---------- 2. Staffing Lab screen numbers ----------
def staffing_expect(v):
    keep = 100 - v['planned'] - v['unplanned']
    seated = (v['rostered'] * keep) // 100
    a = v['volume'] / 60 * v['aht']
    t = v['target'] / 60
    if seated <= a:
        return seated, None
    return seated, sl_exact(seated, a, v['aht'], t)


def section_staffing(data):
    worst = 0
    for row in data['staffing']:
        v, r = row['v'], row['r']
        seated, sl = staffing_expect(v)
        check('staffing seated', seated == r['seated'], str(v))
        check('staffing overload', (sl is None) == r['overloaded'], str(v))
        if sl is not None:
            err = abs(float(sl) - r['serviceLevel'])
            worst = max(worst, err)
            check('staffing SL', err < 1e-9, f'{v} js={r["serviceLevel"]} ref={float(sl)}')
    return worst


# ---------- 3. Recovery Lab, re-derived from its design document ----------
def column(v, volume, aht, unplanned):
    keep = 100 - v['planned'] - unplanned
    seated = (v['rostered'] * keep) // 100
    a = mp.mpf(volume) / 60 * mp.mpf(aht)
    if seated <= a:
        return {'seated': seated, 'overloaded': True, 'sl': None}
    return {'seated': seated, 'overloaded': False, 'sl': sl_exact(seated, a, mp.mpf(aht), mp.mpf(v['target']) / 60)}


def pct1(sl):
    # one decimal, half away from zero on the exact value (toFixed on a double can differ by one
    # unit only when the exact value sits within ~1e-12 of a .x5 boundary)
    return '%.1f' % (int(mp.floor(sl * 1000 + mp.mpf('0.5'))) / 10) if sl is not None else None


def recovery_expect(v):
    h = mp.mpf(v['hardShare']) / 100
    touched = h * v['affectedCalls']
    rec = column(v, v['volume'], mp.mpf(v['aht']) + h * mp.mpf(v['recoveryMin']), v['unplanned'])
    s_vol = mp.mpf(v['volume']) * (1 + touched * mp.mpf(v['repeatRate']) / 100)
    s_aht = mp.mpf(v['aht']) * (1 + touched * mp.mpf(v['ahtIncrease']) / 100)
    short = column(v, s_vol, s_aht, v['unplanned'])
    absence = 0 if v['hardShare'] == 0 else v['absenceUp']
    long = column(v, s_vol, s_aht, v['unplanned'] + absence)
    giving = long if v['recoveryMin'] == 0 else rec
    return giving, short, long


def section_recovery(data):
    mismatches, boundary = 0, 0
    for row in data['recovery']:
        v, s = row['v'], row['s']
        exp = recovery_expect(v)
        for name, col in zip(('recovery', 'short', 'long'), exp):
            js = s[name]
            check(f'recovery {name} seated', js['seated'] == col['seated'], str(v))
            check(f'recovery {name} overload', js['overloaded'] == col['overloaded'], str(v))
            if col['sl'] is not None and js['slPercent'] is not None:
                want = pct1(col['sl'])
                if js['slPercent'] != want:
                    # count as a rounding boundary only when the exact value is within 1e-9 of x.x5
                    frac = (col['sl'] * 1000) % 1
                    if abs(frac - mp.mpf('0.5')) < mp.mpf('1e-9'):
                        boundary += 1
                    else:
                        mismatches += 1
                        check(f'recovery {name} SL', False, f'{v} js={js["slPercent"]} ref={want}')
        # verdict
        g, _, l = exp
        if g['overloaded'] and l['overloaded']:
            kind = 'overload'
        elif g['overloaded']:
            kind = 'noneOverload'
        elif l['overloaded']:
            kind = 'recovery'
        else:
            d = float(pct1(g['sl'])) - float(pct1(l['sl']))
            kind = 'tie' if abs(d) < 0.05 else ('recovery' if d > 0 else 'none')
        check('recovery verdict', s['verdict']['kind'] == kind, f'{v} js={s["verdict"]} ref={kind}')
        # break-even and retraining
        limit = Fraction(str(v['aht'])) * v['affectedCalls'] * Fraction(v['ahtIncrease'] + v['repeatRate'], 100)
        r = Fraction(str(v['recoveryMin']))
        be = 'noHard' if v['hardShare'] == 0 else ('equal' if r == limit else ('win' if r < limit else 'lose'))
        check('recovery break-even', s['breakeven']['kind'] == be and abs(s['breakeven']['limit'] - float(limit)) < 1e-9, f'{v} js={s["breakeven"]} ref={be} {float(limit)}')
        leavers = 0 if v['hardShare'] == 0 else v['extraLeavers']
        check('recovery retraining', s['retrain']['total'] == leavers * v['retrainWeeks'], str(v))
    return mismatches, boundary


# ---------- 4. call-by-call simulation ----------
def simulate(c, lam, aht, target, minutes, rng, hard=0.0, recovery=0.0, fatigue_calls=0, slow=0.0, repeat=0.0, warmup=600):
    """FIFO queue, c agents, Poisson arrivals (rate lam per minute), exponential handle time.
    A hard call (probability `hard`) is followed by `recovery` minutes off the queue for that
    agent; if recovery is 0 and fatigue_calls > 0, that agent's next fatigue_calls calls take
    (1 + slow) times longer, and each such call brings a repeat contact with probability `repeat`.
    Returns (share answered within target, average wait, calls counted)."""
    events = []  # (time, kind, data)
    t = 0.0
    nxt = rng.expovariate(lam)
    heapq.heappush(events, (nxt, 0, None))  # 0 = arrival
    free = list(range(c))
    fatigue = [0] * c
    queue = []
    answered = within = 0
    wait_sum = 0.0
    while events:
        t, kind, data = heapq.heappop(events)
        if t > minutes:
            break
        if kind == 0:  # a new contact
            if data is None:
                heapq.heappush(events, (t + rng.expovariate(lam), 0, None))
            queue.append(t)
        elif kind == 1:  # an agent finishes a call
            agent, was_hard, was_tired = data
            if was_tired and rng.random() < repeat:
                heapq.heappush(events, (t + rng.uniform(5, 60), 0, 'repeat'))
            if was_hard and recovery > 0:
                heapq.heappush(events, (t + recovery, 2, agent))
                continue
            if was_hard and fatigue_calls:
                fatigue[agent] = fatigue_calls
            free.append(agent)
        else:  # recovery over
            free.append(data)
        while free and queue:
            arrived = queue.pop(0)
            agent = free.pop(0)  # longest idle first
            wait = t - arrived
            if arrived > warmup:
                answered += 1
                wait_sum += wait
                within += wait <= target
            tired = fatigue[agent] > 0
            if tired:
                fatigue[agent] -= 1
            service = rng.expovariate(1 / aht) * (1 + slow if tired else 1)
            heapq.heappush(events, (t + service, 1, (agent, rng.random() < hard, tired)))
    return within / answered, wait_sum / answered, answered


def mean_ci(values):
    n = len(values)
    m = sum(values) / n
    sd = (sum((x - m) ** 2 for x in values) / (n - 1)) ** 0.5
    return m, 1.96 * sd / n ** 0.5


def section_sim(reps=40, minutes=60 * 24 * 28):
    rng = random.Random(20261205)
    out = []
    # (a) plain M/M/c, the Staffing Lab's example: 100 contacts / 30 min, 3 min, 14 seated, 20 s
    for c, vol, aht in ((14, 100, 3.0), (14, 100, 3.2), (14, 103, 3.135), (13, 103, 3.135)):
        sls, asas = [], []
        for _ in range(reps):
            sl, asa, _ = simulate(c, vol / 30, aht, 20 / 60, minutes, rng)
            sls.append(sl); asas.append(asa)
        (m, ci), (wm, wci) = mean_ci(sls), mean_ci(asas)
        exact = float(sl_exact(c, vol / 30 * aht, aht, 20 / 60))
        exact_asa = float(asa_exact(c, vol / 30 * aht, aht))
        ok = abs(m - exact) <= max(ci, 0.002) * 1.5
        check(f'sim M/M/c c={c} vol={vol} aht={aht}', ok, f'sim {m:.4f}±{ci:.4f} formula {exact:.4f}')
        out.append(('M/M/c', c, vol, aht, m, ci, exact, wm * 60, wci * 60, exact_asa * 60))
    # (b) the Recovery Lab's story, agent by agent (example values)
    story = {}
    for name, c, kw in (('recovery', 14, dict(hard=0.1, recovery=2.0)),
                        ('short', 14, dict(hard=0.1, fatigue_calls=3, slow=0.15, repeat=0.10)),
                        ('long', 13, dict(hard=0.1, fatigue_calls=3, slow=0.15, repeat=0.10))):
        sls = [simulate(c, 100 / 30, 3.0, 20 / 60, minutes, rng, **kw)[0] for _ in range(reps)]
        story[name] = mean_ci(sls)
    return out, story


def write_fixture(data, path):
    # Reference values at 50 digits for every 7th Erlang case, for the node test
    # agent-lifecycle/tests/erlang-reference.test.js (so npm test keeps checking).
    rows = []
    for r in data['erlang'][::7]:
        c, a, aht, t = r['positions'], r['intensity'], r['aht'], r['target']
        rows.append({'positions': c, 'intensity': a, 'aht': aht, 'target': t,
                     'pw': mp.nstr(pw_exact(c, a), 20), 'sl': mp.nstr(sl_exact(c, a, aht, t), 20),
                     'asa': mp.nstr(asa_exact(c, a, aht), 20)})
    json.dump({'source': 'tools/verify_erlang.py (mpmath, 50 digits)', 'cases': rows}, open(path, 'w'), indent=1)
    print(f'wrote {len(rows)} reference cases to {path}')


def main():
    data = json.load(open(sys.argv[1]))
    if '--write-fixture' in sys.argv:
        write_fixture(data, sys.argv[sys.argv.index('--write-fixture') + 1])
    print('# Erlang C verification')
    w = section_erlang(data)
    print(f'\n## 1. erlang.js vs mpmath (50 digits) and pyworkforce — {len(data["erlang"])} cases')
    for k, v in w.items():
        print(f'- largest difference, {k}: {v:.3e}')
    rows = section_required(data)
    print('\n## 2. required positions (80% target)')
    print('| volume | AHT | target s | shrinkage | js raw | pyworkforce raw | exact raw | js rostered | pyworkforce rostered |')
    print('|---|---|---|---|---|---|---|---|---|')
    for r in rows:
        print('| ' + ' | '.join(str(x) for x in r) + ' |')
    ws = section_staffing(data)
    print(f'\n## 3. Staffing Lab screen, {len(data["staffing"])} random slider settings — largest SL difference {ws:.3e}')
    mism, boundary = section_recovery(data)
    print(f'\n## 4. Recovery Lab, {len(data["recovery"])} random slider settings — SL one-decimal mismatches {mism}, rounding-boundary cases {boundary}; verdict, break-even, retraining checked')
    if '--sim' in sys.argv:
        out, story = section_sim()
        print('\n## 5. simulation (40 runs × 4 weeks each)')
        print('| model | seated | contacts/30 min | AHT | simulated SL | ±95% | formula SL | simulated ASA s | ±95% | formula ASA s |')
        print('|---|---|---|---|---|---|---|---|---|---|')
        for r in out:
            print(f'| {r[0]} | {r[1]} | {r[2]} | {r[3]} | {r[4]*100:.2f}% | {r[5]*100:.2f} | {r[6]*100:.2f}% | {r[7]:.1f} | {r[8]:.1f} | {r[9]:.1f} |')
        print('\nRecovery Lab story played out agent by agent (example values):')
        for k, (m, ci) in story.items():
            print(f'- {k}: simulated SL {m*100:.1f}% (±{ci*100:.1f})')
    print('\n## result')
    if failures:
        print(f'FAILED: {len(failures)}')
        for f in failures[:30]:
            print('-', f)
        sys.exit(1)
    print('all checks passed')


if __name__ == '__main__':
    main()
