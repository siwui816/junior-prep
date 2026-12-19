// 印出沒有答案的題目，給獨立作答用：node tools/blind.js <資料檔> [單元 key]
const {loadFile} = require('./lib');
const [file, key] = process.argv.slice(2);
for (const s of loadFile(file)) {
  if (key && s.key !== key) continue;
  console.log(`\n######## ${s.label}（key ${s.key}）範圍：${s.scope}`);
  let last = null;
  s.questions.forEach((q, i) => {
    if (q.section) console.log(`\n== ${q.section}`);
    if (q.passage && q.passage !== last) { const p = (s.passages || {})[q.passage] || {}; console.log(`\n[文章] ${p.title || ''}\n${p.html || ''}`); }
    last = q.passage || null;
    console.log(`\n${i + 1}. [${q.type || 'single'}] ${q.stem}`);
    if (q.listen) console.log(`   [聽力稿] ${q.listen.replace(/\n/g, ' / ')}`);
    if (q.fig) console.log(`   [圖] ${q.fig}`);
    if (q.options) q.options.forEach((o, k) => console.log(`   (${'ABCD'[k]}) ${o}`));
    if (Array.isArray(q.answer)) console.log(`   [作答 ${q.answer.length} 格] ${(q.blanks || []).join('、')} ${q.unit ? '單位：' + q.unit : ''}`);
  });
}
