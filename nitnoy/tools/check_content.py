#!/usr/bin/env python3
"""Checks nitnoy/src/content.js: tile alignment, unique ids, consistent
romanisation, Thai spelling and tone marks (needs `pip install pythainlp`)."""
import json, subprocess, sys, os, re, unicodedata
from collections import defaultdict

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, '..', 'src', 'content.js')
data = json.loads(subprocess.check_output(
    ['node', '-e', "const fs=require('fs');const m={exports:{}};"
     f"new Function('module',fs.readFileSync({json.dumps(SRC)},'utf8'))(m);console.log(JSON.stringify(m.exports))"]))
TOPICS, EXTRA = data['TOPICS'], data['EXTRA_GLOSS']

errors, warns = [], []
ids, tok2ro, singles = {}, defaultdict(set), {}
pairs = []  # (where, th, ro)
n_items = 0
for t in TOPICS:
    for li, l in enumerate(t['lessons']):
        where = f"{t['id']}-{li+1}"
        if len(l['items']) > 6: errors.append(f'{where}: {len(l["items"])} items (max 6)')
        for it in l['items']:
            n_items += 1
            th, ro, en, fr = it[0], it[1], it[2], it[3]
            if not fr: errors.append(f'{where}: no French for {th}')
            iid = th.replace(' ', '')
            if iid in ids: errors.append(f'duplicate id {th}: {ids[iid]} and {where}')
            ids[iid] = where
            pairs.append((where, th, ro))
            if ' ' not in th: singles[th] = ro
    for k, ln in enumerate(t['talk']['lines']):
        pairs.append((f"{t['id']}-talk{k+1}", ln['th'], ln['ro'].replace(',', '')))

for where, th, ro in pairs:
    a, b = th.split(' '), ro.split(' ')
    if len(a) != len(b):
        errors.append(f'{where}: token mismatch {len(a)} vs {len(b)}: {th} | {ro}')
        continue
    for x, y in zip(a, b): tok2ro[x].add(y)
for th, (ro, _) in EXTRA.items(): tok2ro[th].add(ro)

for tok, ros in sorted(tok2ro.items()):
    if len(ros) > 1: errors.append(f'inconsistent romanisation {tok}: {sorted(ros)}')

missing = sorted(t for t in tok2ro if t not in singles and t not in EXTRA)
if missing: errors.append('no gloss for tokens: ' + ' '.join(missing))

# ---- Thai spelling and tones ----
try:
    from pythainlp.corpus import thai_words
    from pythainlp.tokenize import word_tokenize, syllable_tokenize
    from pythainlp.util import tone_detector
    words = set(thai_words())
    # tone warnings below were reviewed by hand: the rule engine is wrong on these (irregular or loan words)
    REVIEWED = set('กาแฟ กุญแจ ก็ ก็ได้ ขอ ขอโทษ คนต่างชาติ คอนโด ค่ะ ตังค์ ตำรวจ พอ ภาษาอังกฤษ รถ รถติด รถแดง รหัส ลด วันศุกร์ วันอังคาร วันอาทิตย์ หมวกกันน็อค อัน อันนี้ อันไหน อาทิตย์ อินเทอร์เน็ต เจอ เช็คบิล เล็ก เว็บไซต์ โอเค'.split())
    LOAN_OK = {'เควิน','แกร็บ','เซเว่น','ไลน์','ชิลๆ','ไวไฟ'}
    MARK = {'̀':'l', '̂':'f', '́':'h', '̌':'r'}
    skipped = []
    def ro_tones(ro):
        out = []
        for syl in ro.split('-'):
            d = unicodedata.normalize('NFD', syl)
            tone = 'm'
            for ch in d:
                if ch in MARK: tone = MARK[ch]
            out.append(tone)
        return out
    for tok, ros in sorted(tok2ro.items()):
        base = tok.replace('ๆ', '')
        if tok in LOAN_OK: continue
        if base not in words:
            parts = word_tokenize(base, engine='newmm')
            bad = [p for p in parts if p not in words]
            if bad: warns.append(f'spelling? {tok} -> {parts}')
        ro = sorted(ros)[0]
        if ro[0].isupper(): continue
        try:
            syls = syllable_tokenize(base)
        except Exception as e:
            continue
        want = ro_tones(ro)
        if tok.endswith('ๆ'): want = want[:len(want)//2]
        if len(syls) != len(want):
            skipped.append(f'{tok} {ro} {syls}'); continue
        got = []
        for s in syls:
            try: got.append(tone_detector(s))
            except Exception: got.append('?')
        diff = [(s, g, w) for s, g, w in zip(syls, got, want) if g and g != '?' and g != w]
        if diff and tok not in REVIEWED: warns.append(f'tone? {tok} {ro}: ' + ', '.join(f'{s} rule={g} written={w}' for s, g, w in diff))
    if '-v' in sys.argv: print('not tone-checked (syllable count differs):\n  ' + '\n  '.join(skipped))
except ImportError:
    warns.append('pythainlp not installed: spelling and tone checks skipped')

print(f'{len(TOPICS)} topics, {sum(len(t["lessons"]) for t in TOPICS)} lessons, {n_items} items, '
      f'{sum(len(t["talk"]["lines"]) for t in TOPICS)} talk lines, {len(tok2ro)} distinct tokens')
for w in warns: print('WARN ', w)
for e in errors: print('ERROR', e)
print(f'{len(errors)} errors, {len(warns)} warnings')
sys.exit(1 if errors else 0)
