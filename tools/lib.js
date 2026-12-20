// 共用：讀資料檔、取出網站的比對答案程式
const fs = require('fs'), vm = require('vm'), path = require('path');
const ROOT = path.join(__dirname, '..'), rd = f => fs.readFileSync(path.resolve(ROOT, f), 'utf8');
function loadFile(file) {
  const ctx = {window: {}}; vm.createContext(ctx);
  vm.runInContext(rd('art/en-art.js'), ctx, {filename: 'art/en-art.js'});
  vm.runInContext(fs.readFileSync(path.resolve(file), 'utf8'), ctx, {filename: file});
  const w = ctx.window, out = [];
  Object.entries(w.BANK || {}).forEach(([k, s]) => out.push({kind: 'paper', subject: s.id, label: `${s.name} 第一份`, key: '1', ...s}));
  (w.SETS || []).forEach(s => out.push({kind: 'set', label: `${s.subject} 第${'一二三四五六七八九'[s.key - 1]}份`, ...s}));
  (w.UNITS || []).forEach(s => out.push({kind: 'unit', label: `${s.subject} ${s.key} ${s.no} ${s.title}`, ...s}));
  return out;
}
// 直接用 app.js 的程式比對填充題，才會和網站一樣
function matcher() {
  const s = rd('app.js'), a = s.indexOf("const SUP = "), b = s.indexOf('function answered(');
  return new Function(s.slice(a, b) + '\nreturn {norm, fillRes};')();
}
const listAll = () => ['data', 'data/sets', 'data/units'].flatMap(d => fs.readdirSync(path.join(ROOT, d)).filter(f => f.endsWith('.js')).map(f => path.join(ROOT, d, f)));
module.exports = {loadFile, matcher, listAll, ROOT};
