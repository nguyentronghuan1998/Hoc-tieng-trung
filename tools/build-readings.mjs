// Dựng data/readings.json từ tools/readings-zh.txt: node tools/build-readings.mjs
// Pinyin lấy theo ngữ cảnh cả câu bằng pinyin-pro (lib/pinyin-pro.min.js); nghĩa và âm Hán Việt lấy theo thứ tự:
// dòng "@" trong bài, từ trong data/lessons.json, rồi data/dict-vi.txt.
import fs from 'fs'; import { createRequire } from 'module';
const require = createRequire(import.meta.url); const { pinyin } = require('../lib/pinyin-pro.min.js');
const R = new URL('..', import.meta.url).pathname;
const isHan = c => /[\u3400-\u9fff]/.test(c);
const base = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ü/g, 'v').toLowerCase().replace(/\s+/g, '');

const L = JSON.parse(fs.readFileSync(R + 'data/lessons.json', 'utf8'));
const LW = new Map();
for (const l of L.levels.flatMap(x => x.lessons).concat(L.topics || [])) for (const w of l.words) if (!LW.has(w.h)) LW.set(w.h, w);
const DICT = new Map();
for (const ln of fs.readFileSync(R + 'data/dict-vi.txt', 'utf8').split('\n')) { if (!ln) continue; const [h, p, v, hv] = ln.split('\t'); if (!DICT.has(h)) DICT.set(h, []); DICT.get(h).push({ p, v, hv }); }
const short = v => { const parts = String(v || '').split(/;\s*/).filter(Boolean); let out = parts[0] || ''; for (const x of parts.slice(1)) { if ((out + '; ' + x).length > 48) break; out += '; ' + x } return out };
const hvOf = (h, e) => { if (e && e.hv && !e.hv.includes('_')) return e.hv; const cs = [...h].map(c => { const d = (DICT.get(c) || []).find(x => x.hv && x.hv !== '_'); return d ? d.hv : null }); return cs.every(Boolean) ? cs.join(' ') : '' };

const src = fs.readFileSync(R + 'tools/readings-zh.txt', 'utf8').split('\n');
const out = []; let cur = null; const warn = [];
for (const raw of src) {
  const ln = raw.trim(); if (!ln || ln.startsWith('#')) continue;
  if (ln.startsWith('==')) { const [id, lv, t, vi] = ln.slice(2).split('|').map(x => x.trim()); cur = { id, lv: +lv, t, vi, s: [], ov: {} }; out.push(cur); continue; }
  if (ln.startsWith('@')) { const m = ln.slice(1).match(/^\s*(\S+)\s*=\s*([^|]+?)\s*(?:\|\s*(.+))?$/); cur.ov[m[1]] = { v: m[2], p: m[3] }; continue; }
  const [zh, vi] = ln.split('|').map(x => x.trim()); cur.s.push({ zh, vi });
}
for (const r of out) {
  r.s = r.s.map(({ zh, vi }) => {
    const toks = zh.split(/\s+/), han = toks.join('').split('').filter(isHan).join('');
    const py = pinyin(han, { type: 'array' }); let i = 0;
    const w = toks.map(h => {
      const n = [...h].filter(isHan).length; if (!n) return { h };
      const ctx = py.slice(i, i + n).join(' '), word = py.slice(i, i + n).map((x, k) => k && /^[aoeāáǎàōóǒòēéěè]/.test(x) ? "'" + x : x).join(''); i += n;
      const ov = r.ov[h], lw = LW.get(h), cand = DICT.get(h) || [], de = cand.find(x => base(x.p) === base(ctx)) || cand[0];
      const p = (ov && ov.p) || (lw && lw.p) || word;
      const v = (ov && ov.v) || (lw && lw.v) || (de && short(de.v)) || '';
      const hv = (lw && lw.hv) || hvOf(h, de);
      if (!v) warn.push(r.id + ': ' + h + ' chưa có nghĩa');
      if (lw && base(lw.p) !== base(ctx) && !(ov && ov.p)) warn.push(r.id + ': ' + h + ' bài học ghi ' + lw.p + ', pinyin-pro đọc ' + ctx);
      return { h, p, v, hv };
    });
    return { w, v: vi };
  });
  delete r.ov;
}
fs.writeFileSync(R + 'data/readings.json', JSON.stringify({ schema: 1, levels: [{ lv: 1, name: 'Cấp 1', desc: 'Câu ngắn, từ của HSK 1' }, { lv: 2, name: 'Cấp 2', desc: 'Đoạn dài hơn, thêm vài từ mới' }], readings: out }));
console.log(out.length + ' bài, ' + out.reduce((a, r) => a + r.s.length, 0) + ' câu');
for (const x of warn) console.log('LƯU Ý', x);
if (process.argv.includes('--show')) for (const r of out) { console.log('== ' + r.t); for (const s of r.s) console.log(s.w.filter(x => x.v !== undefined).map(x => x.h + '[' + x.p + '|' + x.v + '|' + x.hv + ']').join(' ')) }
