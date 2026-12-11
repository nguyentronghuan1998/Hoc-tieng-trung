#!/usr/bin/env python3
"""Rebuild data/strokes.json with stroke data for every Han character used in data/lessons.json.
Usage: python3 tools/build-strokes.py <path-to-node_modules/hanzi-writer-data>
(get it with: npm i hanzi-writer-data@2)"""
import json, os, re, sys
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = sys.argv[1]
d = json.load(open(os.path.join(root, 'data/lessons.json'), encoding='utf-8'))
text = json.dumps(d, ensure_ascii=False)
chars = sorted(set(re.findall(r'[一-鿿]', text)))
out, missing = {}, []
for c in chars:
    p = os.path.join(src, c + '.json')
    if os.path.exists(p):
        out[c] = json.load(open(p, encoding='utf-8'))
    else:
        missing.append(c)
json.dump(out, open(os.path.join(root, 'data/strokes.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(f'{len(out)} chars written; missing: {"".join(missing) or "none"}')
