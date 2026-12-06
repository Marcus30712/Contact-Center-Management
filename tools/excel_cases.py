"""Write excel/cases.js from the approved case-file copy files.

Run from the repository root after changing either copy file:
    python3 tools/excel_cases.py
agent-lifecycle/tests/excel-cases.test.js checks the result against both files.
"""
import json
import re
import subprocess
from pathlib import Path

from excel_advanced import items, rewrites, unquote

ROOT = Path(__file__).resolve().parent.parent
SPECS = ROOT / 'docs' / 'superpowers' / 'specs'
LANGS = {
    'ko': dict(file='2026-12-06-excel-case-file-copy-ko.md', ui='## 화면 문구', audience='대상: 매니저', case=r'^## 사건 (\d+) · (.+)$', table=r'^### 표: (.+)$', briefing='### 브리핑',
               level=r'^### 레벨 (\d) · (.+) \(문제당 (\d+)점\)$', bonus=r'^### 보너스 · (.+) \(문제당 (\d+)점, 매니저만\)$',
               types={'칸 누르기': 'cell', '객관식': 'choice', '빈칸': 'blank', '수식 조립': 'build'},
               keys={'질문': 'prompt', '보기': 'options', '정답': 'answer', '해설': 'explanation', '수식': 'template', '칩': 'chips',
                     '결과 값': 'result', '카드(정답 순서)': 'cards', '헷갈림 카드': 'decoys', '오답': 'wrong'}),
    'en': dict(file='2026-12-06-excel-case-file-copy.en.md', ui='## Screen wording', audience='Audience: managers', case=r'^## Case (\d+) · (.+)$', table=r'^### Table: (.+)$', briefing='### Briefing',
               level=r'^### Level (\d) · (.+) \((\d+) points each\)$', bonus=r'^### Bonus · (.+) \((\d+) points each, managers only\)$',
               types={'cell': 'cell', 'choice': 'choice', 'blank': 'blank', 'build': 'build'},
               keys={'Question': 'prompt', 'Options': 'options', 'Answer': 'answer', 'Explanation': 'explanation', 'Formula': 'template',
                     'Chips': 'chips', 'Result': 'result', 'Cards (answer order)': 'cards', 'Decoy cards': 'decoys', 'Wrong': 'wrong'}),
}
COLS = 'ABCDEFG'


def row_cells(line):
    return [c.strip() for c in line.split('|')[1:-1]]


def parse(lang):
    t = LANGS[lang]
    ui, cases = {}, []
    section = case = group = q = None
    for line in (SPECS / t['file']).read_text(encoding='utf8').split('\n'):
        if line == t['ui']:
            section = 'ui'
        elif m := re.match(t['case'], line):
            # roles: who sees the case. A line under the title ("대상: 매니저") keeps it to managers.
            case = dict(n=m[1], title=m[2], roles=['am', 'om'], sheet=dict(title='', headers=[], cells={}, rows=[]), briefing=[], levels=[], bonus=None)
            cases.append(case)
            section = 'case'
        elif section == 'case' and line == t['audience']:
            case['roles'] = ['om']
        elif m := re.match(t['table'], line):
            case['sheet']['title'] = m[1]
            section = 'table'
        elif line == t['briefing']:
            section = 'briefing'
        elif m := re.match(t['level'], line):
            group = dict(n=int(m[1]), title=m[2], points=int(m[3]), questions=[])
            case['levels'].append(group)
            section = 'q'
        elif m := re.match(t['bonus'], line):
            group = dict(title=m[1], points=int(m[2]), questions=[])
            case['bonus'] = group
            section = 'q'
        elif m := re.match(r'^#### (\S+) · (.+)$', line):
            q = dict(id=m[1], type=t['types'][m[2]], wrong=[])
            group['questions'].append(q)
        elif section == 'ui' and re.match(r'^\| (?!키 |Key |---)', line):
            k, v = row_cells(line)
            ui[k] = v
        elif section == 'table' and re.match(r'^\| \d+ \|', line):
            r, *vals = row_cells(line)
            for col, v in zip(COLS, vals):
                case['sheet']['cells'][f'{col}{r}'] = int(v) if r != '1' and re.fullmatch(r'\d+', v) else v
            if r == '1':
                case['sheet']['headers'] = vals
            else:
                case['sheet']['rows'].append(int(r))
        elif section == 'briefing' and re.match(r'^\d+\. ', line):
            case['briefing'].append(re.sub(r'^\d+\. ', '', line))
        elif section == 'q' and q is not None and line.startswith('- '):
            i = line.index(': ')
            key = t['keys'][line[2:i]]
            if key == 'wrong':
                q['wrong'].append(line[i + 2:].split(' → '))
            else:
                q[key] = line[i + 2:]
    return ui, cases


def product_swaps(cards):
    """A formula that is one product at the top level (A * B) is the same written B * A."""
    depth, at = 0, None
    for i, c in enumerate(cards):
        if c.endswith('('):
            depth += 1
        elif c == ')':
            depth -= 1
        elif depth == 0 and c in ('*', '+', '-', '/', ',', '&', '=', '<>', '<', '>', '<=', '>='):
            if c != '*' or at is not None:
                return []
            at = i
    return [] if at is None else [cards[at + 1:] + ['*'] + cards[:at]]


def pair_swaps(cards):
    """MAX(a, b) and MIN(a, b) are the same formula with their two arguments swapped."""
    if not cards or cards[0] not in ('MAX(', 'MIN(') or cards[-1] != ')':
        return []
    depth, commas = 0, []
    for i, c in enumerate(cards[1:-1], start=1):
        if c.endswith('('):
            depth += 1
        elif c == ')':
            depth -= 1
            if depth < 0:  # the opening call closed early: the formula is more than this one call
                return []
        elif c == ',' and depth == 0:
            commas.append(i)
    if len(commas) != 1:
        return []
    k = commas[0]
    return [[cards[0]] + cards[k + 1:-1] + [','] + cards[1:k] + [')']]


def run_values(jobs):
    """jobs: [(formula, sheet)] → the calculator's value for each (None if it fails)."""
    # The jobs go in on standard input: with several cases they are too long for a command line.
    js = ("import('./excel/formula.js').then((f) => { const jobs = JSON.parse(require('node:fs').readFileSync(0, 'utf8'));"
          "console.log(JSON.stringify(jobs.map(([formula, sheet]) => { const r = f.evaluate(formula, sheet); return r.ok ? r.value : null; }))); })")
    out = subprocess.run(['node', '-e', js], input=json.dumps(jobs), cwd=ROOT, capture_output=True, text=True, check=True).stdout
    return json.loads(out)


def main():
    (ui_ko, ko), (ui_en, en) = parse('ko'), parse('en')
    bi = lambda a, b: {'ko': a, 'en': b}
    sheets, out_cases, feedback, jobs, slots = {}, [], {}, [], []
    for ck, ce in zip(ko, en):
        cid = f"case-{ck['n']}"
        sheets[cid] = bi(ck['sheet'], ce['sheet'])

        def question(qk, qe):
            q = dict(id=f"{cid}/{qk['id']}", type=qk['type'], prompt=bi(qk['prompt'], qe['prompt']), explanation=bi(qk['explanation'], qe['explanation']))
            if q['type'] == 'cell':
                q['answer'] = qk['answer']
            if q['type'] in ('choice', 'blank'):
                field = 'options' if q['type'] == 'choice' else 'chips'
                a, b = items(qk[field]), items(qe[field])
                if q['type'] == 'blank':
                    q['template'] = bi(unquote(qk['template']), unquote(qe['template']))
                q[field] = [bi(x, y) for x, y in zip(a, b)]
                q['answer'] = a.index(unquote(qk['answer']))
                fb = {}
                for (pick, text_ko), (_, text_en) in zip(qk['wrong'], qe['wrong']):
                    fb[a.index(pick)] = bi(text_ko, text_en)
                feedback[q['id']] = fb
            if q['type'] == 'build':
                q['cards'] = bi(items(qk['cards']), items(qe['cards']))
                q['decoys'] = bi(items(qk['decoys']), items(qe['decoys']))
                q['result'] = {}
                # Case builds grade by exact card order, plus these true rewrites (as the advanced lessons do)
                # a top-level product written the other way round, and MAX/MIN with their two arguments swapped.
                q['exact'] = True
                q['alternatives'] = bi(*[rewrites(q['cards'][lang]) + product_swaps(q['cards'][lang]) + pair_swaps(q['cards'][lang]) for lang in ('ko', 'en')])
                formulas = {lang: '=' + ' '.join(q['cards'][lang]) for lang in ('ko', 'en')}
            elif q['type'] == 'blank':
                q['result'] = {}
                formulas = {lang: q['template'][lang].replace('___', q['chips'][q['answer']][lang]) for lang in ('ko', 'en')}
            else:
                formulas = {}
            for lang, formula in formulas.items():
                jobs.append((formula, sheets[cid][lang]))
                slots.append((q, lang))
            return q

        out_cases.append(dict(
            id=cid, title=bi(ck['title'], ce['title']), roles=ck['roles'],
            briefing=[bi(a, b) for a, b in zip(ck['briefing'], ce['briefing'])],
            levels=[dict(n=lk['n'], title=bi(lk['title'], le['title']), points=lk['points'],
                         questions=[question(a, b) for a, b in zip(lk['questions'], le['questions'])])
                    for lk, le in zip(ck['levels'], ce['levels'])],
            bonus=dict(title=bi(ck['bonus']['title'], ce['bonus']['title']), points=ck['bonus']['points'],
                       questions=[question(a, b) for a, b in zip(ck['bonus']['questions'], ce['bonus']['questions'])]),
        ))
    # The stored result is what the calculator gives on the case table.
    for (q, lang), value in zip(slots, run_values(jobs)):
        if value is None:
            raise SystemExit(f"{q['id']} ({lang}) does not compute")
        q['result'][lang] = value
    dump = lambda v: json.dumps(v, ensure_ascii=False, indent=2)
    src = ('// Miso\'s Excel practice, case files: one story and one table worked through five levels,\n'
           '// with bonus questions for managers. Generated by tools/excel_cases.py from\n'
           '// docs/superpowers/specs/2026-12-06-excel-case-file-copy-ko.md (approved 2026-12-06) and its\n'
           '// English (.en.md); do not edit by hand. Tests check every field against both files.\n\n'
           f'export const CASE_UI = {dump({k: bi(ui_ko[k], ui_en[k]) for k in ui_ko})};\n\n'
           '// Each case has its own example table. rows: the data rows, in order.\n'
           f'export const CASE_SHEETS = {dump(sheets)};\n\n'
           f'export const EXCEL_CASES = {dump(out_cases)};\n\n'
           '// Why a wrong pick falls short, keyed by option or chip index (before on-screen shuffling).\n'
           f'export const CASE_FEEDBACK = {dump(feedback)};\n')
    (ROOT / 'excel' / 'cases.js').write_text(src, encoding='utf8')
    n = sum(len(level['questions']) for c in out_cases for level in c['levels']) + sum(len(c['bonus']['questions']) for c in out_cases)
    print(f"wrote excel/cases.js: {len(out_cases)} case, {n} questions")


if __name__ == '__main__':
    main()
