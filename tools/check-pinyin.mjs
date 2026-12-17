// Đọc [[chữ, pinyin], ...] từ stdin, so số âm tiết và âm (bỏ dấu) với pinyin-pro. Thoát 1 nếu có lỗi.
import fs from 'fs'; import { createRequire } from 'module';
const require = createRequire(import.meta.url); const { pinyin } = require('../lib/pinyin-pro.min.js');
const V = 'aeiouüvāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ';
const SYL = new RegExp('(zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])?([' + V + ']+)(ng(?![' + V + '])|n(?![' + V + '])|r(?![' + V + ']))?', 'gi');
const base = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ü/g, 'v').toLowerCase();
let bad = 0;
for (const [h, p] of JSON.parse(fs.readFileSync(0, 'utf8'))) {
  const cs = [...h].filter(c => /[一-鿿]/.test(c)), mine = (p.match(SYL) || []).map(base);
  const ref = pinyin(cs.join(''), { type: 'array', toneType: 'none' }).map(base);
  if (mine.length !== cs.length) { console.log('SỐ ÂM TIẾT', h, p, mine.join(' ')); bad++; continue; }
  mine.forEach((m, i) => { if (m !== ref[i]) console.log('khác', h, cs[i], m, '(pinyin-pro:', ref[i] + ')'); });
}
process.exit(bad ? 1 : 0);
