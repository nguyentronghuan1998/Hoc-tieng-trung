// node tools/readings.mjs CVDICT.u8 out.json  (needs: npm i pinyin-pro)
import fs from 'fs'; import { createRequire } from 'module';
const require = createRequire(process.cwd() + '/'); const { pinyin } = require('pinyin-pro');
const words = new Set();
for (const l of fs.readFileSync(process.argv[2], 'utf8').split('\n')) { const m = l.match(/^\S+ (\S+) \[/); if (m && /^[㐀-鿿]{1,4}$/.test(m[1])) words.add(m[1]); }
const out = {}; for (const w of words) out[w] = pinyin(w, { type: 'array' }).join(' ');
fs.writeFileSync(process.argv[3], JSON.stringify(out)); console.log(words.size);
