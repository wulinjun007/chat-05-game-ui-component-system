import { pseudoLocalizeString as localize } from 'pseudo-localization';
import fs from 'node:fs';
const CJK = /[\u4e00-\u9fff]/;
const src = ['领取','Claim','Claim reward','Owned','Limited time 02:15:09','Not enough gems','Daily quest completed'];
const rows = src.map(s => { const p = localize(s); const b = localize(s, { strategy: 'bidi' }); return { s, p, grow: +(p.length/s.length).toFixed(2), bidi: b }; });
const latin = rows.filter(r=>!CJK.test(r.s));
const res = { tool:'pseudo-localization', rows, maxGrow: Math.max(...rows.map(r=>r.grow)), cjkUnchanged: rows.filter(r=>CJK.test(r.s)&&r.p===r.s).map(r=>r.s), finding:'中文源文案不会被伪本地化，长度测试必须以英文/德文源串或自定义膨胀系数进行', pass: latin.every(r=>r.p!==r.s) };
fs.writeFileSync('t3_result.json', JSON.stringify(res,null,2)); console.log(JSON.stringify(res));
