/* 把一份考卷的每一題在真正的網站畫面上截圖，並自動檢查版面。
   用法：node tools/shot.js <科目> <考卷> [選項]
     考卷：1、2（模擬卷）、單元 key（例如 m24）、notes（重點卡，第三次）、notes1、notes2
     --size=375|1280   --dark   --fresh（還沒交卷的樣子，預設是交卷後有詳解）   --print（紙本 PDF）   --fig（只看有圖的題目）
     --out=資料夾（預設 scratchpad）   --check（只做自動檢查，不存圖）
   自動檢查：超出畫面寬度、SVG 的字超出邊界、字和字重疊、字壓在線上、字太小、undefined。 */
const {spawn} = require('child_process'), fs = require('fs'), os = require('os'), path = require('path'), http = require('http');
const ROOT = path.join(__dirname, '..'), args = process.argv.slice(2), opt = Object.fromEntries(args.filter(a => a.startsWith('--')).map(a => { const [k, v] = a.slice(2).split('='); return [k, v ?? true]; }));
const [subj, which] = args.filter(a => !a.startsWith('--'));
if (!which) { console.log(fs.readFileSync(__filename, 'utf8').split('*/')[0]); process.exit(1); }
const size = +(opt.size || 375), cols = size > 600 ? 1 : 4, colH = size > 600 ? 1500 : 1450, out = opt.out || '/private/tmp/claude-501/s/489440870670/scratchpad/shots';
const mime = {'.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css'};
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return; } r.writeHead(200, {'content-type': (mime[path.extname(f)] || 'application/octet-stream') + '; charset=utf-8'}); fs.createReadStream(f).pipe(r); });
const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'jshot-')), sleep = ms => new Promise(r => setTimeout(r, ms));
let chrome;
process.stdout.on('error', () => quit(0));   // 輸出接 head 時也要把 Chrome 關掉
const quit = c => { try { chrome?.kill('SIGKILL'); } catch (e) {} srv.close(); setTimeout(() => { fs.rmSync(prof, {recursive: true, force: true}); process.exit(c); }, 300); };
/* 在每個 iframe 裡：準備狀態、回傳每個區塊高度 */
function prep(subj, which, fresh, fig) {
  const J = window.JUNIOR, isNote = /^notes/.test(which), st = J.state;
  if (!isNote) {
    const ex = /^\d$/.test(which) ? J.papers(subj)[+which - 1] : J.unitExam(subj, [which]); if (!ex) return 'NOEXAM';
    const ans = {}, oscore = {};
    if (!fresh) ex.qs.forEach((q, i) => { const t = q.type || 'single'; if (t === 'single') ans[i] = i % 3 === 0 ? (q.answer + 1) % q.options.length : q.answer; else if (t === 'fill' || t === 'calc') ans[i] = q.answer.map(a => i % 3 === 0 ? '7' : String(a).split('|')[0]); else if (t === 'tf') ans[i] = q.answer ? 0 : 1; else oscore[i] = 3; });
    st[ex.key] = {ans, open: {}, oscore, end: -1, done: !fresh, timed: false, t: Date.now(), hid: 1};
    (st._pick ||= {})[subj] = /^\d$/.test(which) ? +which - 1 : ex.key;
  }
  return 'ok';
}
function pack(sel, from, to) { const els = [...document.querySelectorAll(sel)]; els.forEach((e, i) => { if (i < from || i >= to) e.style.setProperty('display', 'none', 'important'); }); }
function lint(fig) {
  const R = [], T = s => (s || '').replace(/\s+/g, ' ').trim().slice(0, 22);
  const where = el => { const q = el.closest('.q,.note,.passage'); return q ? (q.id?.startsWith('q') ? `第 ${+q.id.slice(1) + 1} 題` : q.matches('.note') ? `卡「${T(q.querySelector('h3')?.textContent)}」` : '文章') : ''; };
  const W = document.documentElement.clientWidth; if (document.documentElement.scrollWidth > W + 1) R.push(`整頁寬度超出 ${document.documentElement.scrollWidth}>${W}`);
  document.querySelectorAll('#qs .q *,#qs .passage *,.note *').forEach(e => { if (e.closest('svg') || e.closest('.scroll')) return; const r = e.getBoundingClientRect(); if (r.width && r.right > W - 6) R.push(`${where(e)} 超出右邊 ${Math.round(r.right)}：${T(e.textContent)}`); });
  if (/undefined|NaN|\[object/.test(document.querySelector('#view')?.innerText || '')) R.push('畫面有 undefined／NaN');
  document.querySelectorAll('#qs .fig svg,#qs .passage svg,#qs .opt svg,#qs .stem svg,.note svg').forEach(svg => {
    const V = svg.getBoundingClientRect(); if (!V.width) return; const w = where(svg), ts = [...svg.querySelectorAll('text')].filter(t => t.textContent.trim()).map(t => ({t, r: t.getBoundingClientRect(), s: T(t.textContent)}));
    const k = V.width / (svg.viewBox.baseVal.width || V.width);
    ts.forEach(({t, r, s}, i) => {
      const fs = parseFloat(getComputedStyle(t).fontSize) * k; if (fs < 11) R.push(`${w} 圖的字太小 ${fs.toFixed(1)}px「${s}」`);
      if (r.left < V.left - 2 || r.right > V.right + 2 || r.top < V.top - 2 || r.bottom > V.bottom + 2) R.push(`${w} 圖的字超出邊界「${s}」`);
      const f = getComputedStyle(t).fill; if (f === 'rgb(0, 0, 0)') R.push(`${w} 圖的字沒設顏色（深色模式看不見）「${s}」`);
      ts.slice(i + 1).forEach(o => { const ox = Math.min(r.right, o.r.right) - Math.max(r.left, o.r.left), oy = Math.min(r.bottom, o.r.bottom) - Math.max(r.top, o.r.top); if (ox > 2 && oy > Math.min(r.height, o.r.height) * .3) R.push(`${w} 圖的字重疊「${s}」「${o.s}」`); });
    });
    svg.querySelectorAll('line,polyline,path,polygon,rect,circle,ellipse').forEach(g => {
      if (g.closest('defs,marker')) return; const cs = getComputedStyle(g); if (cs.stroke === 'none' || +cs.strokeOpacity === 0 || +cs.opacity < .35) return;
      let len; try { len = g.getTotalLength(); } catch (e) { return; } if (!len) return; const m = g.getScreenCTM(), n = Math.min(400, Math.max(20, Math.round(len * k / 2))), hit = new Set();
      for (let i = 0; i <= n; i++) { const p = g.getPointAtLength(len * i / n).matrixTransform(m); ts.forEach((o, j) => { if (hit.has(j)) return; const sh = g.compareDocumentPosition(o.t) & 4; const dx = 1.5, dy = o.r.height * .27; if (p.x > o.r.left + dx && p.x < o.r.right - dx && p.y > o.r.top + dy && p.y < o.r.bottom - dy) hit.add(j); }); }
      hit.forEach(j => R.push(`${w} 線壓到字「${ts[j].s}」（${g.tagName}）`));
    });
  });
  return [...new Set(R)];
}
(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); const base = `http://localhost:${srv.address().port}`;
  chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${prof}`, '--no-first-run', '--disable-extensions', '--hide-scrollbars', '--mute-audio', 'about:blank'], {stdio: ['ignore', 'ignore', 'pipe']});
  const port = await new Promise((res, rej) => { let b = ''; chrome.stderr.on('data', d => { b += d; const m = b.match(/ws:\/\/127\.0\.0\.1:(\d+)/); if (m) res(m[1]); }); setTimeout(() => rej(new Error('Chrome 沒有啟動')), 20000); });
  const tgt = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(t => t.type === 'page'), ws = new WebSocket(tgt.webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
  let id = 0; const wait = {}; ws.onmessage = e => { const m = JSON.parse(e.data); if (wait[m.id]) { m.error ? wait[m.id][1](new Error(m.error.message)) : wait[m.id][0](m.result); delete wait[m.id]; } };
  const cdp = (method, params = {}) => new Promise((a, b) => { wait[++id] = [a, b]; ws.send(JSON.stringify({id, method, params})); });
  const js = async x => { const r = await cdp('Runtime.evaluate', {expression: x, awaitPromise: true, returnByValue: true}); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || 'js error'); return r.result.value; };
  await cdp('Emulation.setEmulatedMedia', {features: [{name: 'prefers-color-scheme', value: opt.dark ? 'dark' : 'light'}]});
  const isNote = which.startsWith('notes'), hash = `#${subj}-${opt.print ? 'print' : isNote ? 'notes' : 'exam'}`, vw = opt.print ? 900 : cols * (size + 8) + 8;
  await cdp('Emulation.setDeviceMetricsOverride', {width: vw, height: 1600, deviceScaleFactor: 1, mobile: false});
  const go = async u => { await cdp('Page.navigate', {url: u}); for (let i = 0; i < 100; i++) { await sleep(100); if (await js('document.readyState==="complete"').catch(() => 0)) break; } };
  fs.mkdirSync(out, {recursive: true}); const tag = `${subj}-${which}-${size}${opt.dark ? '-dark' : ''}${opt.fresh ? '-fresh' : ''}`;
  if (opt.print) {
    await go(`${base}/index.html#home`); await js(`(()=>{const s=JUNIOR.state;(s._paper||={})['${subj}']=${/^\d$/.test(which) ? +which - 1 : "'unit'"};(s._usel||={})['${subj}']=['${which}'];location.hash='${hash}'})()`); await sleep(500); await js(`document.querySelector('#popclose,.popclose')?.click();document.querySelector('.cheerpop')?.remove();document.querySelector('#withAns').click()`); await js('document.fonts.ready.then(()=>1)');
    const p = await cdp('Page.printToPDF', {paperWidth: 8.27, paperHeight: 11.69, marginTop: .4, marginBottom: .4, marginLeft: .45, marginRight: .45}); const f = path.join(out, `${subj}-${which}-print.pdf`); fs.writeFileSync(f, Buffer.from(p.data, 'base64')); console.log(f); quit(0); return;
  }
  const inner = `(async(w)=>{const W=w.contentWindow,D=W.document;return W})`;
  await go(`${base}/tools/sheet.html`);
  await js(`window.mk=async(n,w,h)=>{const r=document.getElementById('r');r.innerHTML='';window.F=[];for(let i=0;i<n;i++){const f=document.createElement('iframe');f.width=w;f.height=h;f.src='/index.html?'+i+'${hash}';r.append(f);await new Promise(a=>f.onload=a);F.push(f);const W=f.contentWindow;for(let k=0;k<50&&!W.JUNIOR;k++)await new Promise(a=>setTimeout(a,50));
    const p=W.eval('('+${JSON.stringify(prep.toString())}+')')('${subj}','${which}',${!!opt.fresh});if(p!=='ok')throw new Error(p);W.document.querySelectorAll('.popclose').forEach(b=>b.click());W.dispatchEvent(new W.HashChangeEvent('hashchange'));await new Promise(a=>setTimeout(a,120));
    W.document.querySelectorAll('.popclose').forEach(b=>b.click());W.document.body.lastElementChild?.matches?.('.modal:not(#modal)')&&W.document.body.lastElementChild.remove();
    ${isNote ? `W.document.querySelector('[data-ne="${which.slice(5) || 3}"]')?.click();` : ''}
    W.eval("document.head.insertAdjacentHTML('beforeend','<style>.top,.shead,.tabline,.exambar,.sheet,.fab,.gres,.flag,.startbox,footer,.readbar,.nexam,.newver,.modal,.readme{display:none!important}.band{padding-block:6px!important}.examlayout{display:block!important}#qs~*{display:none}.wrap>*:not(.examlayout):not(.notes){display:none!important}</style>')");await W.document.fonts.ready}return 1}`);
  await js(`mk(1,${size},1500)`);
  await sleep(400);
  const sel = isNote ? '.note:not([hidden])' : '#qs>*';
  const bad = await js(`F[0].contentWindow.eval('('+${JSON.stringify(lint.toString())}+')()')`);
  console.log(`== ${tag} 自動檢查：${bad.length ? '' : '沒有問題'}`); bad.forEach(b => console.log('  ' + b));
  if (opt.check) { quit(0); return; }
  let hs = await js(`[...F[0].contentDocument.querySelectorAll('${sel}')].map(e=>{const r=e.getBoundingClientRect(),c=F[0].contentWindow.getComputedStyle(e);return [r.height+parseFloat(c.marginTop)+parseFloat(c.marginBottom)+(${isNote}?18:0),!!e.querySelector('svg')||/passage/.test(e.className)]})`);
  const groups = []; let a = 0, h = 0; hs.forEach(([x, f], i) => { if (h + x > colH && i > a) { groups.push([a, i]); a = i; h = 0; } h += x; }); groups.push([a, hs.length]);
  const gs = opt.fig ? groups.filter(([p, q]) => hs.slice(p, q).some(x => x[1])) : groups;
  for (let p = 0; p * cols < gs.length; p++) {
    const g = gs.slice(p * cols, p * cols + cols); await js(`mk(${g.length},${size},${colH + 60})`);
    await js(`(()=>{const P=${JSON.stringify(g)};P.forEach(([a,b],i)=>F[i].contentWindow.eval('('+${JSON.stringify(pack.toString())}+')')('${sel}',a,b))})()`); await sleep(350);
    const s = await cdp('Page.captureScreenshot', {format: 'jpeg', quality: 72, clip: {x: 0, y: 0, width: g.length * (size + 8) + 8, height: colH + 76, scale: 1}}); const f = path.join(out, `${tag}-${p + 1}.jpg`); fs.writeFileSync(f, Buffer.from(s.data, 'base64')); console.log(f);
  }
  quit(0);
})().catch(e => { console.error('失敗：' + e.message); quit(1); });
