#!/usr/bin/env python3
"""Ghi kho chủ đề tiếng Trung (tools/topics-zh.txt) vào data/lessons.json, mục "topics".
Kiểm tra pinyin bằng lib/pinyin-pro (cần node), điền âm Hán Việt từ data/dict-vi.txt.
Chạy: python3 tools/build-topics.py   rồi   python3 tools/build-strokes.py <node_modules/hanzi-writer-data>"""
import json, os, re, subprocess, sys, unicodedata
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
P = lambda *a: os.path.join(root, *a)

topics = []
for ln in open(P('tools/topics-zh.txt'), encoding='utf-8'):
    ln = ln.strip()
    if not ln or ln.startswith('# '):
        continue
    if ln.startswith('## '):
        i, t, d = [x.strip() for x in ln[3:].split('|')]
        topics.append({'id': i, 'title': t, 'desc': d, 'words': [], 'sentences': []})
        continue
    k, rest = ln[0], ln[2:]
    h, p, v = [x.strip() for x in rest.split('|')]
    (topics[-1]['words'] if k == 'w' else topics[-1]['sentences']).append({'h': h, 'p': p, 'v': v})

# Hán Việt
# Âm của chữ đơn lấy từ bài HSK trước (đã soát tay), rồi mới đến từ điển
_d0 = json.load(open(P('data/lessons.json'), encoding='utf-8'))
ONE = {w['h']: w['hv'] for lv in _d0['levels'] for l in lv['lessons'] for w in l['words'] if len(w['h']) == 1 and w.get('hv')}
ONE.update({'喝': 'hát'})
_T = {'á':'óa','à':'òa','ả':'ỏa','ã':'õa','ạ':'ọa','ý':'úy','ỳ':'ùy','ỷ':'ủy','ỹ':'ũy','ỵ':'ụy'}
OLD = {('o' if v.endswith('a') else 'u') + k: v for k, v in _T.items()}
HV_FIX = {'去爬山': 'khứ bà sơn'}  # sửa tay khi từ điển chọn sai âm
hv = {}
for ln in open(P('data/dict-vi.txt'), encoding='utf-8'):
    a = ln.rstrip('\n').split('\t')
    if len(a) >= 4 and a[3] != '_' and a[0] not in hv:
        hv[a[0]] = a[3]
for t in topics:
    for w in t['words']:
        cs = [c for c in w['h'] if re.match(r'[一-鿿]', c)]
        r = hv.get(w['h']) or ' '.join(ONE.get(c) or hv.get(c, '?').split(',')[0].split(';')[0].strip() for c in cs)
        w['hv'] = re.sub(r'(?<![qQ])([ou])([áàảãạýỳỷỹỵ])(?=\s|$)', lambda m: OLD.get(m.group(0), m.group(0)), unicodedata.normalize('NFC', r))
        w['hv'] = HV_FIX.get(w['h'], w['hv'])

# (âm Hán Việt kiểu cũ oá/uý -> kiểu app đang dùng óa/úy, chỉ ở cuối âm tiết)
# Kiểm tra pinyin
items = [x for t in topics for x in t['words'] + t['sentences']]
out = subprocess.run(['node', P('tools/check-pinyin.mjs')], input=json.dumps([[x['h'], x['p']] for x in items]),
                     capture_output=True, text=True, cwd=root)
print(out.stdout, out.stderr, end='')
if out.returncode:
    sys.exit('Sửa pinyin trong tools/topics-zh.txt rồi chạy lại.')

d = json.load(open(P('data/lessons.json'), encoding='utf-8'))
ids = [l['id'] for lv in d['levels'] for l in lv['lessons']] + [t['id'] for t in topics]
assert len(ids) == len(set(ids)), 'trùng id'
d['topics'] = topics
json.dump(d, open(P('data/lessons.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
print(len(topics), 'chủ đề,', sum(len(t['words']) for t in topics), 'từ')
