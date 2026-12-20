// 用法：node tools/check.js [資料檔…]（不給檔名就檢查全部）
const {loadFile, listAll} = require('./lib'), path = require('path');
const args = process.argv.slice(2), files = args.length ? args : listAll();
const L = 'ABCD', noSvg = x => String(x || '').replace(/<svg[\s\S]*?<\/svg>/g, ''), text = x => noSvg(x).replace(/<[^>]+>/g, '');
const plain = x => text(x).replace(/[\s，。、？！「」：；,.?!（）()]/g, '');
const body = q => plain(q.listen) + plain(q.stem) + (q.options || []).map(plain).sort().join('');
const grams = x => { const o = new Set(); for (let i = 0; i + 2 < x.length; i++) o.add(x.slice(i, i + 3)); return o; };
// 同科其他檔案（檢查重複、重點卡主題）
const all = []; for (const f of listAll()) { try { loadFile(f).forEach(s => all.push({f: path.basename(f), s})); } catch (e) {} }
let bad = 0;
for (const file of files) {
  let list; try { list = loadFile(file); } catch (e) { console.log(`${file} 語法錯誤：${e.message}`); bad++; continue; }
  if (!list.length) { console.log(`${file} 沒有內容`); bad++; }
  for (const s of list) {
    const err = [], warn = [], unit = s.kind === 'unit', qs = s.questions || [], uname = `${s.no} ${s.title}`;
    const need = {paper: ['grade','id','name','book','paperTitle','scope','lessons','minutes','tips','notes'], set: ['grade','subject','key','title','scope','minutes'], unit: ['grade','subject','key','exam','no','title','scope','minutes']}[s.kind];
    need.forEach(k => { if (s[k] == null) err.push(`缺少欄位 ${k}`); });
    if (s.kind === 'set' && s.notes) err.push('第二份以後的卷不放重點卡');
    const base = all.find(x => x.s.kind === 'paper' && x.s.subject === s.subject)?.s;
    const topics = new Set((s.kind === 'paper' ? s.notes : base?.notes || []).map(n => n.topic)); if (unit) topics.add(uname);
    const cards = [...(s.kind === 'paper' ? s.notes : []), ...(s.note ? [s.note] : [])];
    if (unit && s.exam !== 3 && !s.note) err.push('第一、二次段考的單元要有 note 重點卡');
    cards.forEach((n, i) => { if (!n.fig) err.push(`重點卡 ${i + 1} 沒有 fig`); ['hook','points','trap','joke'].forEach(k => { if (!n[k]) warn.push(`重點卡 ${i + 1} 沒有 ${k}`); }); });
    let total = 0, sec = null; const cnt = {}, pos = [0, 0, 0, 0], singles = [], secs = []; let longest = 0;
    qs.forEach((q, i) => {
      const n = `第 ${i + 1} 題`, t = q.type || 'single', st = text(q.stem); cnt[t] = (cnt[t] || 0) + 1;
      if (typeof q.points !== 'number') err.push(`${n}沒有 points`); else total += q.points;
      if (!q.stem) err.push(`${n}沒有 stem`);
      if (!q.topic) err.push(`${n}沒有 topic`); else if (topics.size && !topics.has(q.topic)) err.push(`${n} topic「${q.topic}」沒有對應的重點卡`);
      if (!['易','中','難'].includes(q.level)) warn.push(`${n} level 要是 易／中／難`);
      if (q.passage && !(s.passages || {})[q.passage]) err.push(`${n} passage ${q.passage} 不存在`);
      if (t !== 'open' && !q.explain) err.push(`${n}沒有 explain`);
      if (q.section) { sec = {t: q.section, sum: 0}; secs.push(sec); } if (sec) sec.sum += q.points; else if (i === 0) err.push('第 1 題沒有 section');
      if (t === 'single') {
        const want = q.listen ? [3, 4] : [4];
        if (!Array.isArray(q.options) || !want.includes(q.options.length)) err.push(`${n}要剛好 4 個選項（聽力可以 3 個）`);
        else {
          if (!(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length)) err.push(`${n} answer 超出範圍`);
          if (new Set(q.options).size !== q.options.length) err.push(`${n}有重複選項`);
          const len = q.options.map(o => text(o).length); if (len[q.answer] > 6 && len.every((v, k) => k === q.answer || v < len[q.answer] - 2)) longest++;
          if (/[畫劃]線/.test(st) && !q.options.every(o => /<u>[^<]+<\/u>/.test(o)) && !/<u>/.test(q.stem)) err.push(`${n}說畫線，但題目和選項都沒有畫線`);
        }
        pos[q.answer]++; singles.push([i + 1, q.answer]);
      } else if (t === 'fill' || t === 'calc') {
        if (!Array.isArray(q.answer) || !q.answer.length || q.answer.some(a => typeof a !== 'string' || !a)) err.push(`${n} answer 要是非空字串陣列`);
        else { if (q.blanks && q.blanks.length !== q.answer.length) err.push(`${n} blanks 數量不符`); if (q.unit && q.answer.length > 1) err.push(`${n}多格題不要放 unit`); if (q.answer.length > 1 && !q.blanks) warn.push(`${n}多格題最好寫 blanks`); }
      } else if (t === 'open') {
        if (!Array.isArray(q.rubric) || !q.rubric.length || !q.sample) err.push(`${n}要有 rubric 和 sample`);
        if (unit) err.push(`${n}：單元考不出非選題`);
        if ((q.step || 1) % 1 === 0 && /\d\.5 ?分/.test((q.rubric || []).join())) err.push(`${n}評分標準有 0.5 分，step 要設 0.5`);
      } else if (t === 'tf') { if (typeof q.answer !== 'boolean') err.push(`${n}是非 answer 要是 true/false`); } else err.push(`${n} type 不認得：${t}`);
      const pas = q.passage ? (s.passages || {})[q.passage]?.html || '' : '';
      if (/(^|[^加])上圖(?!片)/.test(st)) err.push(`${n}寫「上圖」，但圖在題目下面`);
      if (/(下圖|附圖)/.test(st) && !q.fig && !/<svg|<table/.test(pas + q.stem)) err.push(`${n}提到圖，但沒有圖`);
      if (/下表/.test(st) && !/<table/.test(q.stem + (q.fig || '') + pas)) err.push(`${n}提到表，但沒有表`);
      if (/承上題|第 ?\d+ ?題/.test(st)) err.push(`${n}題幹不可以寫「承上題」或題號（單元合考、錯題本會對不上）`);
      if (/今年|去年|明年|最近/.test(st)) warn.push(`${n}有會過期的說法`);
      if (/以上皆|以下皆/.test((q.options || []).join())) warn.push(`${n}避免「以上皆是／非」`);
      if (s.subject === 'english' && t === 'fill' && /_ _|_/.test(q.stem) && /拼字|字彙/.test(sec?.t || '') && q.say == null) err.push(`${n}拼字題沒有 say`);
      const a = grams(body(q));
      all.forEach(({f, s: o}) => { if (o.subject !== s.subject) return; (o.questions || []).forEach((r, j) => {
        if (o.kind === s.kind && o.key === s.key && j >= i) return;
        const c = grams(body(r)); if (a.size < 12 || c.size < 12) { if (body(q) === body(r)) warn.push(`${n}和 ${f} ${o.key} 第 ${j + 1} 題文字相同（有圖或短題，請確認不是重複）`); return; }
        let m = 0; a.forEach(x => c.has(x) && m++); const sim = m / Math.min(a.size, c.size); if (sim > 0.62) warn.push(`${n}和 ${f} ${o.key} 第 ${j + 1} 題 ${Math.round(sim * 100)}% 相似`);
      }); });
    });
    if (Math.abs(total - 100) > 1e-9) err.push(`配分加總 ${total}，不是 100`);
    for (let k = 2; k < singles.length; k++) if (singles[k][1] === singles[k - 1][1] && singles[k][1] === singles[k - 2][1]) err.push(`選擇題第 ${singles[k][0]} 題起算往前連續 3 題都是 (${L[singles[k][1]]})`);
    if (singles.length >= 12) { const four = singles.filter(([n]) => qs[n - 1].options.length === 4), c = [0, 0, 0, 0]; four.forEach(x => c[x[1]]++); if (four.length >= 12 && (Math.max(...c) > four.length * 0.36 || Math.min(...c) < four.length * 0.14)) err.push(`正解位置不平均 ${c.join('/')}`); }
    if (singles.length >= 8 && longest > singles.length * 0.4) warn.push(`有 ${longest}/${singles.length} 題的正解是最長的選項，會被猜到，請調整選項長度`);
    secs.forEach(x => { const m = x.t.match(/共 ?(\d+) ?分/); if (!m) warn.push(`「${x.t}」沒寫「共 N 分」`); else if (+m[1] !== x.sum) err.push(`「${x.t}」實際是 ${x.sum} 分`); });
    const js = JSON.stringify({q: qs, n: cards, p: s.passages}), clean = js.replace(/<svg[^>]*role=\\?'img\\?'.*?<\/svg>/g, '');
    const hex = clean.match(/(fill|stroke|color)\s*[:=]\s*['\\"]*#[0-9a-fA-F]{3,6}/g); if (hex) warn.push(`寫死色碼 ${hex.length} 處，例如 ${hex[0]}`);
    if (/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(clean.replace(/[○✕✓]/g, ''))) warn.push('有 emoji');
    const dup = text(clean).match(/[?!]。|，，|。。/g); if (dup) err.push(`標點重疊「${dup[0]}」`);
    const open = (js.match(/<svg/g) || []).length - (js.match(/<\/svg>/g) || []).length; if (open) err.push('svg 標籤沒有成對');
    console.log(`== ${path.basename(file)} ${s.label}：${qs.length} 題 ${total} 分 ${s.minutes} 分鐘 ${JSON.stringify(cnt)} 正解 ${pos.map((v, k) => L[k] + v).join(' ')}${cards.length ? ` 重點卡 ${cards.length}` : ''}`);
    warn.forEach(w => console.log('  警告：' + w)); err.forEach(e => console.log('  錯誤：' + e)); if (err.length) bad++;
  }
}
process.exit(bad ? 1 : 0);
