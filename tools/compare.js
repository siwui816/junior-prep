// 比對獨立作答：node tools/compare.js <資料檔> <答案.json>
// 答案.json 格式：{"1": {"1":"B","2":["3/4"],"3":true}, "m3-1": {...}}（外層是考卷 key，內層是題號；非選題不用寫）
const {loadFile, matcher} = require('./lib'), fs = require('fs');
const [file, af] = process.argv.slice(2), A = JSON.parse(fs.readFileSync(af, 'utf8')), {fillRes} = matcher();
let ok = 0, n = 0, bad = 0;
for (const s of loadFile(file)) {
  const a = A[s.key]; if (!a) continue;
  s.questions.forEach((q, i) => {
    const t = q.type || 'single'; if (t === 'open') return;
    n++; const x = a[i + 1]; let hit, exp;
    if (t === 'single') { hit = x === 'ABCD'[q.answer]; exp = 'ABCD'[q.answer]; }
    else if (t === 'tf') { hit = x === q.answer; exp = q.answer; }
    else { const v = Array.isArray(x) ? x : [x]; hit = fillRes(q, v).every(r => r === 'ok'); exp = q.answer.join(' ；'); }
    if (hit) ok++; else { bad++; console.log(`不一致 ${s.key} 第 ${i + 1} 題：你的答案 ${JSON.stringify(x)}；檔案 ${exp}`); }
  });
}
console.log(`比對 ${n} 題，一致 ${ok}，不一致 ${bad}`);
