#!/usr/bin/env python3
"""Build data/dict-vi.txt (Chinese -> pinyin, Vietnamese meaning, Hán Việt), used by
the "Tạo bài từ ảnh" feature to look up words found in a photo.
Sources (both free licences, credited in README):
  - CVDICT (CC BY-SA 4.0) https://github.com/ph0ngp/CVDICT  -> CVDICT.u8
  - hanviet-pinyin-words (MIT) npm package -> src/hanvietData.js
Usage: python3 tools/build-dict.py CVDICT.u8 hanvietData.js readings.json
readings.json = {word: pinyin-pro reading} (made by tools/readings.mjs) to pick the common reading.
Output line format (a word can have up to 3 lines, one per reading, likeliest first): simplified \t pinyin(tone marks) \t meaning \t hanviet"""
import json, os, re, sys
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
cv, hvjs = sys.argv[1], sys.argv[2]
READ = json.load(open(sys.argv[3], encoding='utf-8')) if len(sys.argv) > 3 else {}
raw = open(hvjs, encoding='utf-8').read()
HV = json.loads(raw[raw.index('{'):raw.rindex('}') + 1])
HAN = re.compile(r'^[㐀-鿿]+$')
MARK = {'a': 'āáǎà', 'e': 'ēéěè', 'i': 'īíǐì', 'o': 'ōóǒò', 'u': 'ūúǔù', 'ü': 'ǖǘǚǜ'}

def mark(syl):
    s = syl.lower().replace('u:', 'ü').replace('v', 'ü')
    m = re.match(r'^([a-zü]+)([1-5])$', s)
    if not m: return s
    base, t = m.group(1), int(m.group(2))
    if t == 5: return base
    if 'a' in base: i = base.index('a')
    elif 'e' in base: i = base.index('e')
    elif 'ou' in base: i = base.index('o')
    elif not any(c in 'aeiouü' for c in base): return base
    else:
        i = max(j for j, c in enumerate(base) if c in 'aeiouü')
    return base[:i] + MARK[base[i]][t - 1] + base[i + 1:]

def hanviet(trad, sylls):
    out = []
    for ch, py in zip(trad, sylls):
        d = HV.get(ch); hv = None
        if d:
            if list(d) == ['*']: hv = d['*']
            else:
                hv = d.get(py.lower())
                if not hv and py.endswith('5'):
                    hv = next((d[py[:-1].lower() + t] for t in '1234' if d.get(py[:-1].lower() + t)), None)
        out.append(hv[0] if hv else '_')
    return ' '.join(out)

BAD = re.compile(r'^(biến thể|dạng cổ|dạng (phồn thể|khác)|xem |cũng (viết|được viết)|tên gọi khác|viết tắt của|họ [A-ZĐ]|họ$)', re.I)
best = {}
for line in open(cv, encoding='utf-8'):
    if line.startswith('#'): continue
    m = re.match(r'^(\S+) (\S+) \[([^\]]*)\] /(.*)/\s*$', line)
    if not m: continue
    trad, simp, py, defs = m.groups()
    if not HAN.match(simp) or len(simp) > 4: continue
    sylls = py.split()
    if len(sylls) != len(simp): continue
    proper = any(c.isupper() for c in py)  # names/places: only short ones kept, ranked lower
    if proper and len(simp) > 2: continue
    defs = re.sub(r'[\u3400-\u9fff]+(\|[\u3400-\u9fff]+)?\[[a-zA-Z0-9: ]+\]', '', defs)  # drop cross refs like 個|个[ge4]
    senses = [s.strip(' ,;') for s in defs.split('/') if s.strip(' ,;') and not s.strip().startswith('LT:')]
    if not senses: continue
    good = [s for s in senses if not BAD.match(s)]
    pym = ' '.join(mark(s) for s in sylls)
    score = (len(good) > 0) * 4 + (not proper) * 2 + (READ.get(simp) == pym) * 8
    mean = '; '.join((good or senses)[:2])
    if len(mean) > 70: mean = mean[:68].rsplit(' ', 1)[0] + '…'
    rec = (score, simp, pym, mean, hanviet(trad, sylls))
    k = (simp, pym)
    if k not in best or score > best[k][0]:
        best[k] = rec
    elif score == best[k][0] and len(best[k][3]) < 40:
        # same reading, another entry: add its first sense
        o = best[k]; extra = rec[3].split('; ')[0]
        if extra not in o[3]: best[k] = (o[0], o[1], o[2], o[3] + '; ' + extra, o[4])
# keep up to 3 readings per word, most likely first
byw = {}
for r in best.values(): byw.setdefault(r[1], []).append(r)
recs = []
for w in sorted(byw):
    rs = sorted(byw[w], key=lambda r: -r[0])
    recs += [r for r in rs[:3] if r is rs[0] or r[0] >= 6]
lines = ['\t'.join(r[1:]).replace('\n', ' ') for r in recs]
p = os.path.join(root, 'data/dict-vi.txt')
open(p, 'w', encoding='utf-8').write('\n'.join(lines) + '\n')
print(len(lines), 'entries,', os.path.getsize(p) // 1024, 'KB')
