{
const BANK = window.BANK || {};
const ORDER = ['chinese','english','math','science','social'];
const NAMES = {chinese:'國文',math:'數學',science:'自然',social:'社會',english:'英語'};
const GRADES = {7:'七年級'};                                   // 日後加八、九年級：這裡多寫一項，年級切換鈕就會出現
const G0 = +Object.keys(GRADES)[0], MULTI = Object.keys(GRADES).length > 1;
const EXAMS = {1:'第一次段考', 2:'第二次段考', 3:'第三次段考'}, EXNOW = 3;   // EXNOW：目前模擬卷對應哪一次段考
const KEY = 'junior7-v1';
const L = 'ABCD';
const TYPE = {tf:'是非', single:'選擇', fill:'填充', calc:'計算', open:'非選'};
const app = document.getElementById('app');
let root = {}, state = {}, grade = G0;
let timerId = null;

const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(root)); } catch (e) {} };
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const typ = q => q.type || 'single';
const pts = q => q.points ?? 2;
const r1 = x => Math.round(x * 10) / 10;
const strip = h => String(h || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

/* ---------- 年級 ---------- */
function useGrade(g) {
  grade = GRADES[g] ? +g : G0;
  root.grade = grade;
  state = ((root.by ||= {})[grade] ||= {});
  document.documentElement.dataset.grade = grade;
  backfill();
  const sel = document.getElementById('gradeSel'); if (sel) sel.value = grade;
}
const hasGrade = g => ORDER.some(id => BANK[`g${g}-${id}`]);

/* ---------- exams per subject ---------- */
const subj = id => BANK[`g${grade}-${id}`];
function sets(id) {
  const s = subj(id); if (!s) return [];
  const base = {key:'1', title:s.paperTitle || '第三次段考模擬卷', scope:s.scope || '', questions:s.questions || [], passages:s.passages || {}};
  const more = (window.SETS || []).filter(x => x.subject === id && +x.grade === grade).sort((a, b) => a.key - b.key);
  if (more.length) base.title += '（第一份）';
  return [base, ...more];
}
/* 整份的模擬卷 */
function papers(id) {
  const s = subj(id); if (!s) return [];
  return sets(id).map(set => ({set, key:set.key === '1' ? id : `${id}~${set.key}`, title:set.title, minutes:set.minutes || s.minutes || 45, qs:set.questions || [], passages:set.passages || {}}));
}
/* 單元考：一個單元一份；勾好幾個單元就合成一份。key 例如 math@u6、math@u6+u7 */
const units = id => (window.UNITS || []).filter(u => u.subject === id && +u.grade === grade).sort((a, b) => a.exam - b.exam);
const unitName = u => `${u.no} ${u.title}`;
const unitCache = {};
function unitExam(id, keys) {
  const us = units(id).filter(u => keys.includes(u.key)); if (!us.length) return null;
  const key = `${id}@${us.map(u => u.key).join('+')}`, ck = grade + key;
  if (unitCache[ck]) return unitCache[ck];
  const one = us.length === 1, qs = [], refs = [], passages = {};
  us.forEach(u => {
    Object.entries(u.passages || {}).forEach(([k, p]) => passages[`${u.key}:${k}`] = p);
    u.questions.forEach((q, i) => {
      refs.push(`${id}@${u.key}:${i}`);
      qs.push({...q, ...(q.passage ? {passage:`${u.key}:${q.passage}`} : {}), ...(one ? {} : {noP:true, sec0:q.section, section:`${esc(unitName(u))}（${u.questions.length} 題）`})});
    });
  });
  const no = us.length > 3 ? `${us[0].no}等 ${us.length} 個單元` : us.map(u => u.no).join('、');
  return unitCache[ck] = {set:{key, scope:us.map(unitName).join('、')}, key, unit:us, short:`單元考・${no}`, title:one ? `單元考・${unitName(us[0])}` : `單元考・${no}`, minutes:us.reduce((a, u) => a + (u.minutes || 20), 0), qs, refs, passages};
}
/* 大題標題裡的作答說明，例如「改錯字：…請寫出正確的字」。合考和錯題本看不到大題標題，要另外顯示 */
const howText = s => { const t = String(s || '').replace(/^[一二三四五六七八九十]+、/, '').replace(/（[^（）]*分[^（）]*）$/, ''); return /^看注音|：/.test(t) && !/^是非題：對的/.test(t) ? t : ''; };
const howOf = (ex, i) => { const k = ex.unit?.length > 1 ? 'sec0' : 'section'; for (let j = i; j >= 0; j--) if (ex.qs[j][k]) return howText(ex.qs[j][k]); return ''; };
/* 模擬卷，加上寫過的單元考 */
function exams(id) {
  const mine = Object.keys(state).filter(k => k.startsWith(id + '@') && (state[k]?.end || state[k]?.done));
  return [...papers(id), ...mine.map(k => unitExam(id, k.split('@')[1].split('+'))).filter((e, i) => e && e.key === mine[i])];
}
const byKey = (id, k) => String(k).includes('@') ? unitExam(id, k.split('@')[1].split('+')) : papers(id).find(e => e.key === k);
const refOf = (ex, i) => ex.refs ? ex.refs[i] : ex.key + ':' + i;
const exState = k => (state[k] ||= {ans:{}, open:{}, oscore:{}, end:null, done:false, timed:true});
const totalOf = qs => r1(qs.reduce((a, q) => a + pts(q), 0));

/* ---------- 計分 ---------- */
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const longA = a => Math.max(...String(a).split('|').map(x => x.length)) > 14 ? ' long' : '';   // 要寫整句的空格給滿版寬
const norm = v => norm0(String(v ?? '').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/g, m => '^' + [...m].map(c => c === '⁻' ? '-' : SUP.indexOf(c)).join('')).replace(/[＋]/g, '+').replace(/[＝]/g, '=').replace(/[（]/g, '(').replace(/[）]/g, ')').replace(/[＾]/g, '^').replace(/[×✕✖＊]/g, '*').replace(/(\d)\s*[xX]\s*(?=10(\^|\D|$))/g, '$1*').replace(/[；]/g, ';').replace(/[：]/g, ':')).replace(/^\(([-\d./]+)\)$/, '$1').replace(/^\+(?=[\d])/, '').replace(/\^\(([-\d]+)\)/g, '^$1');
const norm0 = v => String(v ?? '').replace(/[０-９／]/g, c => c === '／' ? '/' : String.fromCharCode(c.charCodeAt(0) - 65248)).replace(/(\d)[\s　]+(\d+)\s*\/\s*(\d)/g, '$1又$2/$3').replace(/[\s　]/g, '').replace(/[０-９]/g, c => String.fromCharCode(c.charCodeAt(0) - 65248))
  .replace(/[，,](?=\d{3}(\D|$))/g, '').replace(/／/g, '/').replace(/．/g, '.').replace(/[－−–—]/g, '-').replace(/[‘’`´]/g, "'").replace(/[“”]/g, '"').replace(/[？]/g, '?').replace(/[！]/g, '!').replace(/[。.?!]+$/, '').toLowerCase()
  .replace(/^(-?\d+\.\d*?)0+$/, '$1').replace(/^(-?\d+)\.$/, '$1');
const okList = a => String(a).split('|').map(norm);
/* 填充題每一格：'ok' 對、'check' 不在參考答案但可能也對（造詞）、'no' 錯、'' 空白 */
function blankRes(q, j, v) {
  let x = norm(v); if (!x) return '';
  /* 學生多打了單位（例如「25 公分」）也算對 */
  const u = norm(q.unit || '').replace(/^\(|\)$/g, '');
  if (u && x.length > u.length && x.endsWith(u)) x = norm(x.slice(0, -u.length));
  if (okList(q.answer[j]).includes(x)) return 'ok';
  const eq = x.match(/^[a-z]=(.+)$/); if (eq && !/=/.test(q.answer[j]) && okList(q.answer[j]).includes(norm(eq[1]))) return 'ok';   // 學生寫「x＝3」也算對
  const must = q.mustHave && q.mustHave[j];
  if (must && x.includes(must) && x.length >= 2 && x.length <= 4 && /^[\u4e00-\u9fff]+$/.test(x)) return 'check';
  return 'no';
}
/* 整題每一格的結果；造詞題要寫不同的詞，重複的那一格不算分 */
function fillRes(q, vals) {
  const a = Array.isArray(vals) ? vals : [];
  return q.answer.map((_, j) => q.mustHave && norm(a[j]) && a.slice(0, j).some(v => norm(v).replace('拼命', '拚命') === norm(a[j]).replace('拼命', '拚命')) ? 'no' : blankRes(q, j, a[j]));
}
function answered(q, i, st) {
  const a = st.ans[i];
  switch (typ(q)) {
    case 'fill': case 'calc': return Array.isArray(a) && a.some(x => norm(x));
    case 'open': return !!(st.open[i] || '').trim();
    default: return a != null;
  }
}
/* 回傳本題得分；需要自評時回傳 null */
function scoreQ(q, i, st) {
  const a = st.ans[i], P = pts(q);
  switch (typ(q)) {
    case 'tf': return a == null ? 0 : ((a === 0) === !!q.answer ? P : 0);
    case 'fill': case 'calc': {
      if (!Array.isArray(a)) return 0;
      const res = fillRes(q, a);
      if (res.includes('check')) { if (st.oscore[i] == null) return null; return Math.min(P, +st.oscore[i]); }
      return r1(P * res.filter(r => r === 'ok').length / q.answer.length);
    }
    case 'open': return st.oscore[i] == null ? null : Math.min(P, +st.oscore[i]);
    default: return a === q.answer ? P : 0;
  }
}
function grade_(ex) {
  const st = exState(ex.key);
  let raw = 0, max = 0, pending = 0, right = 0; const per = {};
  ex.qs.forEach((q, i) => {
    const P = pts(q), sc = scoreQ(q, i, st), t = q.topic || '其他';
    max += P; per[t] ||= [0, 0]; per[t][1] += P;
    if (sc == null) { pending++; return; }
    raw += sc; per[t][0] += sc; if (sc >= P) right++;
  });
  return {raw:r1(raw), max:r1(max), v:r1(raw / (max || 1) * 100), pending, right, total:ex.qs.length, per};
}
const badge = sc => sc >= 100 ? '滿分王' : sc >= 90 ? '超棒' : sc >= 80 ? '很不錯' : sc >= 70 ? '再加把勁' : sc >= 60 ? '及格了，繼續努力' : '先看重點整理再挑戰';

/* ---------- activity ---------- */
const dkey = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const today = () => dkey(new Date());
function touch(kind, n = 1) {
  const d = today();
  const days = (root._days ||= []);
  if (!days.includes(d)) { days.push(d); if (days.length > 400) days.splice(0, days.length - 400); }
  const log = (state._log ||= {});
  (log[d] ||= {})[kind] = (log[d][kind] || 0) + n;
  const ks = Object.keys(log).sort(); while (ks.length > 14) delete log[ks.shift()];
  save();
}
const todayLog = () => (state._log || {})[today()] || {};
function streak() {
  const set = new Set(root._days || []);
  const d = new Date(); let n = 0;
  if (!set.has(dkey(d))) d.setDate(d.getDate() - 1);
  while (set.has(dkey(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

/* ---------- 成績紀錄與曲線 ---------- */
const avail = () => ORDER.filter(id => subj(id));
/* 交卷就記一筆；之後自己給分，會更新同一筆。重新作答會另外記新的一筆 */
function recordScore(id, ex, st) {
  const n = ex.qs.filter((q, i) => answered(q, i, st)).length;
  if (!st.done || !n) return;                                   // 整份空白不記
  const g = grade_(ex), list = (state._hist ||= []);
  let h = st.hid && list.find(x => x.h === st.hid);
  if (!h) {
    if (st.hid) return;                                         // 這筆已經被刪掉，不再加回來
    const t = st.t || Date.now();
    st.hid = Math.max(t, ...list.map(x => x.h + 1));
    list.push(h = {h:st.hid, t, id, k:ex.key});
  }
  Object.assign(h, {s:g.raw, m:g.max, p:g.pending, n, q:ex.qs.length, f:!st.timed});
}
/* 這個功能上線前就交卷的，也補記一筆 */
function backfill() { avail().forEach(id => exams(id).forEach(ex => { const st = state[ex.key]; if (st?.done && !st.hid) recordScore(id, ex, st); })); }
const histOf = id => (state._hist || []).filter(x => x.id === id).sort((a, b) => a.t - b.t || a.h - b.h).map((x, i) => ({...x, no:i + 1, v:r1(x.s / (x.m || 100) * 100)}));
const ARROW = {up:'<path d="M12 19V5 M6 11l6-6 6 6"/>', down:'<path d="M12 5v14 M6 13l6 6 6-6"/>', flat:'<path d="M5 12h14"/>'};
/* 進步還是退步：看最近 5 次的整體走向（最小平方法的斜率），只有 2 次就直接比。還沒給完分的不算 */
function trend(list) {
  const ok = list.filter(x => !x.p), last = ok[ok.length - 1], prev = ok[ok.length - 2];
  if (!last || list[list.length - 1].p) return {k:'none', t:'', d:null, msg:list.length ? '最近一次還有題目要自己給分，給完分才會比較進步還是退步。' : ''};
  if (!prev) return {k:'none', t:'', d:null, last, msg:'再考一次，就能看出進步還是退步。'};
  const w = ok.slice(-5), n = w.length, mx = (n - 1) / 2, my = w.reduce((s, x) => s + x.v, 0) / n;
  const slope = w.reduce((s, x, i) => s + (i - mx) * (x.v - my), 0) / w.reduce((s, x, i) => s + (i - mx) ** 2, 0);
  const d = r1(last.v - prev.v), lim = n === 2 ? 3 : 2, k = slope >= lim ? 'up' : slope <= -lim ? 'down' : 'flat';
  const step = d > 0 ? `比上一次多 ${d} 分` : d < 0 ? `比上一次少 ${-d} 分` : '和上一次同分';
  const scope = n === 2 ? '' : `看最近 ${n} 次，`;
  return {k, d, last, t:{up:'越來越好', down:'往下掉了', flat:'差不多'}[k],
    msg:`${step}。` + {up:`${scope}分數往上走，繼續保持！`, down:`${scope}分數往下走，先訂正錯題、再看重點整理。`, flat:`${scope}分數很穩定。`}[k]};
}
const setName = x => x.k.includes('@') ? byKey(x.id, x.k)?.short || '單元考' : `第${'一二三四五六七八九'[papers(x.id).findIndex(e => e.key === x.k)] || '？'}份卷`;
const tbadge = t => t.t ? `<span class="gtrend ${t.k}"><svg viewBox="0 0 24 24" aria-hidden="true">${ARROW[t.k]}</svg>${t.t}</span>` : '';
const md = t => { const d = new Date(t); return `${d.getMonth() + 1}/${d.getDate()}`; };
const CHARTMAX = 10;
function scoreChart(id, all) {
  const list = all.slice(-CHARTMAX), W = 340, H = 196, l = 34, rt = 22, tp = 22, b = 40, n = list.length;
  const X = i => n === 1 ? (l + W - rt) / 2 : l + 12 + i * (W - l - rt - 12) / (n - 1), Y = v => tp + (100 - v) * (H - tp - b) / 100;
  const P = list.map((x, i) => [X(i), Y(x.v)]), step = n > 1 ? P[1][0] - P[0][0] : W - l - rt;
  const lab = i => { const up = P[i][1] - 10 > 12; return `<text class="cv" x="${P[i][0]}" y="${up ? P[i][1] - 10 : P[i][1] + 20}" text-anchor="middle">${list[i].v}</text>`; };
  return `<div class="chart" data-s="${id}"><svg viewBox="0 0 ${W} ${H}" role="group" aria-label="${NAMES[id]}成績曲線，共 ${all.length} 次，最近一次 ${list[n - 1].v} 分">
    ${[0, 20, 40, 60, 80, 100].map(v => `<line class="gr" x1="${l}" x2="${W - rt + 10}" y1="${Y(v)}" y2="${Y(v)}"/><text class="ax" x="${l - 7}" y="${Y(v) + 4}" text-anchor="end">${v}</text>`).join('')}
    <line class="cross" y1="${tp}" y2="${H - b}" x1="0" x2="0"/>
    ${n > 1 ? `<polyline class="ln" points="${P.map(p => p.map(r1).join(',')).join(' ')}"/>` : ''}
    ${list.map((x, i) => `<circle class="pt ${x.p ? 'pend' : ''}" cx="${P[i][0]}" cy="${P[i][1]}" r="5"/>`).join('')}
    ${n > 1 ? lab(0) : ''}${lab(n - 1)}
    ${list.map((x, i) => `<text class="ax" x="${P[i][0]}" y="${H - b + 18}" text-anchor="middle">${x.no}</text>`).join('')}
    <text class="ax" x="${(l + W - rt) / 2}" y="${H - 4}" text-anchor="middle">第幾次考試</text>
    ${list.map((x, i) => `<rect class="hit" x="${P[i][0] - step / 2}" y="${tp - 10}" width="${step}" height="${H - tp - b + 34}" tabindex="0" role="img" data-x="${P[i][0] / W * 100}" data-y="${P[i][1] / H * 100}" data-v="${x.v} 分" data-d="第 ${x.no} 次・${esc(setName(x))}・${md(x.t)}${x.p ? '・還沒給完分' : ''}" aria-label="第 ${x.no} 次，${md(x.t)}，${x.v} 分${x.p ? '，還沒給完分' : ''}"/>`).join('')}
  </svg><div class="tip" hidden><b></b><span></span></div></div>`;
}
function bindCharts(el) {
  el.querySelectorAll('.chart').forEach(c => {
    const tip = c.querySelector('.tip'), cr = c.querySelector('.cross'), hits = [...c.querySelectorAll('.hit')], pts = c.querySelectorAll('.pt');
    const off = () => { tip.hidden = true; cr.classList.remove('on'); pts.forEach(p => p.classList.remove('on')); };
    hits.forEach((h, i) => {
      const on = () => {
        off(); tip.hidden = false; tip.querySelector('b').textContent = h.dataset.v; tip.querySelector('span').textContent = h.dataset.d;
        const x = +h.dataset.x, y = +h.dataset.y; tip.style.left = x + '%'; tip.style.top = y + '%';
        tip.style.transform = `translate(${x < 30 ? '-10%' : x > 70 ? '-90%' : '-50%'},${y < 45 ? '14px' : 'calc(-100% - 14px)'})`;
        cr.setAttribute('x1', pts[i].getAttribute('cx')); cr.setAttribute('x2', pts[i].getAttribute('cx')); cr.classList.add('on'); pts[i].classList.add('on');
      };
      h.addEventListener('pointerenter', on); h.addEventListener('focus', on); h.addEventListener('click', on); h.addEventListener('blur', off);
    });
    c.addEventListener('pointerleave', off);
  });
}
function scoresPage() {
  const ids = avail(), all = ids.flatMap(id => histOf(id)).sort((a, b) => b.t - a.t || b.h - a.h);
  const f = ids.includes(state._sf) ? state._sf : 'all', rows = all.filter(x => f === 'all' || x.id === f);
  const card = id => {
    const h = histOf(id), t = trend(h), last = h[h.length - 1];
    if (!last) return `<div class="dcard gcard none" data-s="${id}"><h3>${NAMES[id]}</h3><p class="mute">還沒有成績。寫完一份模擬卷或單元考並交卷，就會出現在這裡。</p><p><a class="btn ghost" href="#${id}-exam">去寫模擬考</a></p></div>`;
    return `<div class="dcard gcard" data-s="${id}"><div class="ghead"><h3>${NAMES[id]}</h3>${tbadge(t)}</div>
      <p class="gnow"><b>${last.v}</b> 分<span class="small mute">最近一次（${md(last.t)}）・最高 ${Math.max(...h.map(x => x.v))} 分・考過 ${h.length} 次</span></p>
      ${scoreChart(id, h)}${h.length > CHARTMAX ? `<p class="small mute">曲線畫最近 ${CHARTMAX} 次，全部成績在下面的表格。</p>` : ''}
      <p class="gmsg">${t.msg}${t.k === 'down' ? ` <a href="#wrong" data-wf="${id}">去訂正</a>・<a href="#${id}-notes">看重點</a>` : ''}</p></div>`;
  };
  const two = x => String(x).padStart(2, '0'), dt = t => { const d = new Date(t); return `${d.getFullYear()}/${d.getMonth() + 1}/${d.getDate()} ${two(d.getHours())}:${two(d.getMinutes())}`; };
  app.innerHTML = `<section class="band shead"><div class="wrap"><h1>成績曲線</h1>
    <p class="mute">${GRADES[grade]}每次模擬考交卷後，成績會自動記在這裡。線往上走是進步，往下走就要多複習。</p></div></section>
  <section class="band"><div class="wrap">${!ids.length ? `<p>${GRADES[grade]}的題目還在準備中，所以還沒有成績。</p>` : `
    <div class="ggrid">${ids.map(card).join('')}</div>
    <p class="small mute gnote">同一份考卷重寫時，可能因為記得答案而分數變高。每科有五份卷，換著寫，曲線會更準。單元考範圍小、題目少，分數和整份模擬卷不能直接比，請看考的是哪一份。${all.some(x => x.p) ? '空心的點代表還有題目沒給分，分數之後會變。' : ''}</p>
    <h2 style="margin-top:34px">每次的成績</h2>
    ${all.length ? `<div class="chips"><button type="button" class="chip ${f === 'all' ? 'on' : ''}" data-sf="all" aria-pressed="${f === 'all'}">全部 ${all.length}</button>${ids.filter(id => histOf(id).length).map(id => `<button type="button" class="chip ${f === id ? 'on' : ''}" data-s="${id}" data-sf="${id}" aria-pressed="${f === id}">${NAMES[id]} ${histOf(id).length}</button>`).join('')}</div>
    <div class="scroll"><table class="sched gtable"><thead><tr><th>日期</th><th>科目</th><th>次數</th><th>分數</th><th>和上次比</th><th>作答</th><th></th></tr></thead><tbody>
      ${rows.map(x => { const h = histOf(x.id).filter(y => !y.p && y.no < x.no).pop(), d = h && !x.p ? r1(x.v - h.v) : null;
        return `<tr><td>${dt(x.t)}</td><td><b>${NAMES[x.id]}</b><br><span class="small mute">${esc(setName(x))}</span></td><td>第 ${x.no} 次</td><td><b>${x.v}</b>${x.p ? `<br><span class="small mute">還有 ${x.p} 題沒給分</span>` : ''}</td><td>${d == null ? '－' : d > 0 ? `多 ${d} 分` : d < 0 ? `少 ${-d} 分` : '同分'}</td><td>${x.f ? '練習' : '限時'}・寫了 ${x.n}/${x.q} 題</td><td><button class="ghost gdel" data-del="${x.h}" aria-label="刪除${NAMES[x.id]}第 ${x.no} 次成績">刪除</button></td></tr>`; }).join('')}
    </tbody></table></div>` : '<p class="mute">還沒有成績。</p>'}`}
  </div></section>${foot()}`;
  bindCharts(app);
  app.querySelectorAll('[data-sf]').forEach(b => b.onclick = () => { state._sf = b.dataset.sf; save(); const y = scrollY; scoresPage(); scrollTo(0, y); });
  app.querySelectorAll('[data-wf]').forEach(b => b.addEventListener('click', () => { state._wf = b.dataset.wf; save(); }));
  app.querySelectorAll('[data-del]').forEach(b => b.onclick = () => ask('要刪除這一次的成績嗎？刪除後不能復原。', () => { state._hist = state._hist.filter(x => x.h !== +b.dataset.del); save(); const y = scrollY; scoresPage(); scrollTo(0, y); }));
}

/* ---------- 進度、弱點、錯題 ---------- */
function subjStats(id) {
  const list = papers(id);
  let done = 0, best = null, prog = false;
  list.forEach(ex => {
    const st = state[ex.key]; if (!st) return;
    if (st.done) { done++; const g = grade_(ex); if (best == null || g.raw > best) best = g.raw; }
    else if (st.end) prog = true;
  });
  return {total:list.length, done, best, prog};
}
function inProgress() {
  let best = null;
  avail().forEach(id => exams(id).forEach((ex, i) => {
    const st = state[ex.key];
    if (st && st.end && !st.done) { const t = st.t || 1; if (!best || t > best.t) best = {id, ex, i:ex.unit ? ex.key : i, st, t}; }
  }));
  return best;
}
function suggestNext() {
  let pick = null;
  avail().forEach(id => { const s = subjStats(id); const r = s.done / Math.max(1, s.total); if (!pick || r < pick.r) pick = {id, r}; });
  if (!pick) return null;
  const list = papers(pick.id);
  const i = Math.max(0, list.findIndex(ex => !state[ex.key]?.done));
  return {id:pick.id, i, ex:list[i]};
}
function weakTopics() {
  const agg = {};
  avail().forEach(id => exams(id).forEach(ex => {
    const st = state[ex.key]; if (!st?.done) return;
    ex.qs.forEach((q, i) => {
      const sc = scoreQ(q, i, st); if (sc == null) return;
      const t = q.topic || '其他', a = (agg[id + '|' + t] ||= {id, t, r:0, n:0});
      a.n += pts(q); a.r += sc;
    });
  }));
  return Object.values(agg).filter(a => a.n >= 6).map(a => ({...a, p:a.r / a.n})).filter(a => a.p < 0.85).sort((a, b) => a.p - b.p).slice(0, 3);
}
function wrongItems() {
  const out = new Map();                                        // 同一題在單元考考過好幾次，只看最近一次
  avail().forEach(id => exams(id).forEach(ex => {
    const st = state[ex.key]; if (!st?.done) return;
    ex.qs.forEach((q, i) => {
      if (typ(q) === 'open') return;
      const sc = scoreQ(q, i, st), k = refOf(ex, i), old = out.get(k);
      if (sc == null || old && old.t > (st.t || 0)) return;
      out.set(k, {id, ex, i, q, k, t:st.t || 0, ok:sc >= pts(q), fixed:!!state._fixed?.[k]});
    });
  }));
  return [...out.values()].filter(x => !x.ok);
}
function goExam(id, i) { (state._pick ||= {})[id] = i; save(); if (location.hash === `#${id}-exam`) route(); else location.hash = `#${id}-exam`; }
function bindGo(el) { el.querySelectorAll('[data-go]').forEach(a => a.onclick = e => { e.preventDefault(); const [id, i] = a.dataset.go.split(':'); goExam(id, /^\d+$/.test(i) ? +i : i); }); }

/* ---------- 「這題怪怪的」 ---------- */
const FLAGR = ['答案好像錯了', '題目看不懂或有錯字', '圖有問題', '其他'];
function flagHTML(fk) {
  const f = state._flags?.[fk];
  return `<div class="flag noprint" data-fk="${esc(fk)}"><button type="button" class="flagbtn ${f ? 'on' : ''}" aria-expanded="false">${f ? '已回報 ✓' : '這題怪怪的'}</button></div>`;
}
function flagForm(box) {
  const fk = box.dataset.fk, f = state._flags?.[fk] || {};
  box.insertAdjacentHTML('beforeend', `<div class="flagform">
    <p class="small" style="margin:0 0 8px">哪裡怪怪的？</p>
    <div class="chips">${FLAGR.map(r => `<a href="#" role="button" data-fr="${r}" class="${f.r === r ? 'on' : ''}">${r}</a>`).join('')}</div>
    <input class="flagnote" maxlength="120" placeholder="補一句說明（可以不寫），例如：我算出來是 25" value="${esc(f.n || '')}">
    <div class="row"><button type="button" class="flagsend" ${f.r ? '' : 'disabled'}>送出回報</button>${f.r ? '<button type="button" class="ghost flagdel">取消回報</button>' : ''}<button type="button" class="ghost flagclose">關閉</button></div>
    <p class="small mute" style="margin:6px 0 0">回報只存在這台裝置。到「設定」可以複製全部回報傳給老師或爸媽。</p></div>`);
}
function bindFlags() {
  document.addEventListener('click', e => {
    const box = e.target.closest('.flag'); if (!box) return;
    const fk = box.dataset.fk, form = box.querySelector('.flagform');
    const reset = () => { form?.remove(); box.outerHTML = flagHTML(fk); };
    if (e.target.closest('.flagbtn')) { if (form) form.remove(); else flagForm(box); box.querySelector('.flagbtn').setAttribute('aria-expanded', !form); return; }
    const r = e.target.closest('[data-fr]');
    if (r) { e.preventDefault(); form.querySelectorAll('[data-fr]').forEach(a => a.classList.toggle('on', a === r)); form.dataset.r = r.dataset.fr; form.querySelector('.flagsend').disabled = false; return; }
    if (e.target.closest('.flagsend')) { const old = state._flags?.[fk] || {}; (state._flags ||= {})[fk] = {r:form.dataset.r || old.r, n:form.querySelector('.flagnote').value.trim(), t:Date.now()}; save(); reset(); return; }
    if (e.target.closest('.flagdel')) { delete state._flags[fk]; save(); reset(); return; }
    if (e.target.closest('.flagclose')) { form.remove(); return; }
  });
}
function flagList() {
  const out = [];
  Object.keys(GRADES).forEach(g => {
    const st = root.by?.[g]; if (!st?._flags) return;
    Object.entries(st._flags).forEach(([fk, f]) => {
      const c = fk.lastIndexOf(':'), ek = fk.slice(0, c), i = +fk.slice(c + 1);
      const [id, sk] = ek.split(/[~@]/); const s = BANK[`g${g}-${id}`]; if (!s) return;
      const set = ek.includes('@') ? (u => u && {title:`單元考・${unitName(u)}`, questions:u.questions})((window.UNITS || []).find(x => x.subject === id && +x.grade === +g && x.key === sk)) : !sk ? {title:s.paperTitle || '第三次段考模擬卷', questions:s.questions} : (window.SETS || []).find(x => x.subject === id && +x.grade === +g && x.key === sk);
      const q = set?.questions?.[i]; if (!q) return;
      const txt = strip(q.stem);
      out.push({fk, f, line:`${GRADES[g]}・${NAMES[id]}・${set.title}・第 ${i + 1} 題`, stem:txt.length > 30 ? txt.slice(0, 30) + '…' : txt});
    });
  });
  return out.sort((a, b) => a.f.t - b.f.t);
}

/* ---------- 首頁 ---------- */
const DEFDATE = '2027-01-14';                                  // 學校公告：1/14（四）、1/15（五）、1/18（一）
function home() {
  const ed = root.examDate || DEFDATE;
  const [yy, mm, dd] = ed.split('-').map(Number);
  const target = new Date(yy, mm - 1, dd);
  const now = new Date(); now.setHours(0, 0, 0, 0);
  const days = Math.round((target - now) / 864e5);
  const name = (window.CHEER?.name?.() || '').trim();
  const wk = '日一二三四五六'[now.getDay()];
  const sk = streak();
  const gsw = !MULTI ? '' : `<div class="gsw" role="group" aria-label="切換年級">${Object.entries(GRADES).map(([g, t]) => `<button class="${+g === grade ? '' : 'ghost'}" data-grade="${g}" aria-pressed="${+g === grade}">${t}</button>`).join('')}</div>`;
  if (!hasGrade(grade)) {
    app.innerHTML = `<section class="band dash"><div class="wrap">
      <div class="hello"><p class="mute small">${now.getMonth() + 1} 月 ${now.getDate()} 日・星期${wk}</p><h1>${name ? esc(name) : '同學'}，你好！</h1>${gsw}</div>
      <div class="empty">${window.MASCOTS ? MASCOTS.duo('mempty', 'heart') : ''}<h2>${GRADES[grade]}的題目還在準備中</h2><p class="mute">目前有${Object.keys(GRADES).filter(hasGrade).map(g => GRADES[g]).join('和') || '其他年級'}的段考練習，可以先切換過去看看。</p></div>
    </div></section>${foot()}`;
    bindGrade(app); return;
  }
  const ip = inProgress();
  const nx = ip ? null : suggestNext();
  const cont = ip
    ? (() => { const n = ip.ex.qs.filter((q, i) => answered(q, i, ip.st)).length, tot = ip.ex.qs.length, over = ip.st.timed && ip.st.end > 0 && ip.st.end < Date.now();
        return `<a class="cont" data-s="${ip.id}" href="#${ip.id}-exam" data-go="${ip.id}:${ip.i}">
          <span class="cic"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></span>
          <span class="ctx"><small>繼續上次進度</small><b>${NAMES[ip.id]}・${esc(ip.ex.title)}，${over ? '時間到了，去看成績' : n ? `寫了 ${n} 題` : '剛開始'}</b>
          <span class="pbar"><i style="width:${n / tot * 100}%"></i></span></span>
          <span class="btn">${over ? '看成績' : '繼續寫'}</span></a>`; })()
    : `<a class="cont" data-s="${nx.id}" href="#${nx.id}-exam" data-go="${nx.id}:${nx.i}">
        <span class="cic"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></span>
        <span class="ctx"><small>建議下一份</small><b>${NAMES[nx.id]}・${esc(nx.ex.title)}</b><span class="small mute">${nx.ex.qs.length} 題・${nx.ex.minutes} 分鐘・100 分</span></span>
        <span class="btn">開始</span></a>`;
  const cards = ORDER.map(id => {
    if (!subj(id)) return `<span class="scard off" data-s="${id}"><b>${NAMES[id]}</b><small>準備中</small></span>`;
    const s = subjStats(id);
    const h = histOf(id), t = trend(h), last = h[h.length - 1];
    const status = last ? `最近 ${last.v} 分${t.t ? `・${t.t}` : ''}` : s.prog && !s.done ? '寫到一半' : s.done ? `最高 ${s.best} 分` : '還沒開始';
    return `<a class="scard" data-s="${id}" href="#${id}"><b>${NAMES[id]}</b><small>${status}</small><span class="pbar"><i style="width:${s.done / Math.max(1, s.total) * 100}%"></i></span></a>`;
  }).join('');
  const lg = todayLog();
  const weak = weakTopics();
  const readSubj = weak[0]?.id || (ip ? ip.id : nx.id);
  const wr = wrongItems().filter(x => !x.fixed).length;
  const tg = ip || nx;
  const tasks = [
    {ok:(lg.read || 0) >= 2, t:`讀 2 張${NAMES[readSubj]}重點卡`, href:`#${readSubj}-notes`, sub:`今天 ${Math.min(lg.read || 0, 2)} / 2`},
    {ok:(lg.exam || 0) >= 1, t:ip ? `把${NAMES[ip.id]}${ip.ex.unit ? '單元考' : '模擬卷'}寫完` : `寫完${NAMES[nx.id]}模擬卷`, go:`${tg.id}:${tg.i}`, sub:(lg.exam || 0) >= 1 ? '今天已交卷' : ''},
    wr ? {ok:(lg.redo || 0) >= 5, t:'訂正 5 題錯題', href:'#wrong', sub:`今天 ${Math.min(lg.redo || 0, 5)} / 5`}
       : {ok:(lg.read || 0) >= 4, t:'再多讀 2 張重點卡', href:`#${readSubj}-notes`, sub:''}
  ];
  const tick = ok => `<span class="tk ${ok ? 'ok' : ''}" aria-hidden="true">${ok ? '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>' : ''}</span>`;
  app.innerHTML = `
  <section class="band dash"><div class="wrap">
    <div class="dhead">
      <div class="hello">
        <p class="mute small">${now.getMonth() + 1} 月 ${now.getDate()} 日・星期${wk}</p>
        <h1>${name ? esc(name) : '同學'}，今天想練哪一科？</h1>
        <p class="mute">${sk ? `已經連續練習 ${sk} 天，好厲害！` : '今天開始第一天，寫一題就算數'}${name ? '' : `・<a href="#settings">設定名字</a>`}</p>
        ${gsw}
        ${cont}
      </div>
      <div class="cdown">
        ${window.MASCOTS ? MASCOTS.duo('mcd') : ''}
        <div><small>距離第三次段考</small><b>${Math.max(0, days)}<span>天</span></b><small>${root.examDate ? `${mm}/${dd}` : '1/14、1/15、1/18'}<br><a href="#settings">改日期</a></small></div>
      </div>
    </div>
    <h2 class="dh2">我的五科</h2>
    <div class="scards">${cards}</div>
    <p class="glink"><a href="#scores">看每次考試的成績曲線 →</a></p>
    ${avail().some(id => units(id).length) ? `<div class="ulinks"><b>只想考某幾課？整個上學期都能選：</b><span class="chips">${avail().filter(id => units(id).length).map(id => `<a href="#${id}-exam" data-s="${id}" data-go="${id}:unit">${NAMES[id]}</a>`).join('')}</span></div>` : ''}
    <div class="dgrid">
      <div class="dcard">
        <h3><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16 M9 3v4 M15 3v4"/></svg>今日任務</h3>
        <ul class="tasks">${tasks.map(x => `<li class="${x.ok ? 'ok' : ''}"><a href="${x.href || '#'}" ${x.go ? `data-go="${x.go}"` : ''}>${tick(x.ok)}<span>${esc(x.t)}${x.sub ? `<small>${x.sub}</small>` : ''}</span></a></li>`).join('')}</ul>
      </div>
      <div class="dcard">
        <h3><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 20V10 M12 20V4 M19 20v-7"/></svg>最需要加強</h3>
        ${weak.length ? weak.map(w => `<a class="wk" href="#${w.id}-notes" data-q="${esc(w.t)}">
            <span class="row" style="justify-content:space-between"><span>${NAMES[w.id]}・${esc(w.t)}</span><b class="${w.p < 0.5 ? 'bad' : 'mid'}">${Math.round(w.p * 100)}%</b></span>
            <span class="pbar ${w.p < 0.5 ? 'bad' : 'mid'}"><i style="width:${Math.max(w.p * 100, 3)}%"></i></span></a>`).join('')
          + `<p class="small" style="margin:8px 0 0"><a href="#${weak[0].id}-notes" data-q="${esc(weak[0].t)}">看「${esc(weak[0].t)}」的重點卡 →</a></p>`
          : `<p class="mute small" style="margin:0">交第一份卷之後，這裡會列出得分率最低的單元，點一下就能去看重點卡。</p>`}
      </div>
    </div>
  </div></section>${foot()}`;
  bindGo(app); bindGrade(app);
  app.querySelectorAll('[data-q]').forEach(a => a.addEventListener('click', () => { state._nq = a.dataset.q; save(); }));
}
const foot = () => `<footer>給瑞祥高中國中部七年級同學的段考練習（非學校官方網站）。所有題目都是依課程範圍原創，不是課本、習作或評量的原題；考試範圍以任課老師公告為準。作答紀錄只存在這台裝置的瀏覽器裡。</footer>`;
function bindGrade(el) {
  el.querySelectorAll('[data-grade]').forEach(b => b.onclick = () => { setGrade(+b.dataset.grade); });
}
function setGrade(g) {
  if (g === grade) return;
  useGrade(g); save();
  if (location.hash && location.hash !== '#home' && !/^#(wrong|scores|info|settings)/.test(location.hash)) location.hash = '#home'; else route();
}

/* ---------- 考試資訊 ---------- */
const BOOKS = {7: {chinese:'康軒版 第一冊', english:'康軒版 第一冊', math:'康軒版 第一冊', science:'康軒版 第一冊（生物）', social:'康軒版 第一冊'}};
/* 依學校 115 學年度課程計畫的「定期評量」範圍 */
const RANGE = {
  chinese:['第 1–3 課、語文天地一、自學一、成語', '第 4–6 課、語文天地二、自學二、成語', '第 7–10 課、自學三、成語'],
  english:['Get Ready、Lesson 1–2、Review 1', 'Lesson 3–4、Review 2', 'Lesson 5–6、Review 3'],
  math:['1-1 到 1-4', '2-1 到 2-3', '2-4 到 3-3'],
  science:['1-1 到 2-2', '2-3 到 3-3', '3-4 到 5-4'],
  social:['歷史、地理、公民 第 1–2 課', '歷史、地理、公民 第 3–4 課', '歷史、地理、公民 第 5–6 課']
};
function info() {
  app.innerHTML = `
  <section class="band shead"><div class="wrap">
    <h1>考試資訊</h1>
    <p class="mute">115 學年度上學期・${GRADES[grade]}。日期和範圍整理自學校公開的重要考試日期與課程計畫，老師可能微調，<b>請以任課老師公告為準</b>。</p>
  </div></section>
  <section class="band"><div class="wrap">
    <h2>段考日期</h2><ul class="rules"><li>第一次：2026/10/13–10/15</li><li>第二次：2026/11/25–11/27</li><li><b>第三次：2027/1/14（四）、1/15（五）、1/18（一）</b></li></ul>
    <h2 style="margin-top:28px">各科課本版本與範圍</h2>
    <div class="rgrid">${ORDER.map(id => `<div class="dcard rcard" data-s="${id}"><h3>${NAMES[id]}<span class="small mute">${BOOKS[grade]?.[id] || ''}</span></h3>${RANGE[id].map((t, k) => `<p class="${k === 2 ? 'now' : ''}"><b>${EXAMS[k + 1]}</b><span>${t}</span></p>`).join('')}</div>`).join('')}</div>
    <p class="small mute">每科五份模擬卷都考第三次段考範圍；第一、二次段考範圍請用「選單元考」。國文「成語」學校另有教材，本站的成語題是自選常用成語。</p>
    <h2 style="margin-top:32px">模擬卷怎麼算分</h2>
    <ul class="rules">
      <li>每份卷滿分 <b>100 分</b>，題目旁邊會寫幾分。</li>
      <li><b>選擇</b>：電腦自動改。<b>填充、計算</b>：在框框裡打答案，電腦對答案；次方打 <b>2^5</b>、分數打 <b>3/4</b>、負數打 <b>-3</b>；有好幾格的題目，對幾格給幾格的分數。</li>
      <li>計算題的<b>算式</b>可以寫在「算式」框裡，電腦不改算式，紙本考試時老師會看算式喔。</li>
      <li><b>非選題</b>：交卷後對照參考答案和評分標準，自己給分。</li>
      <li><b>英語聽力</b>：按「播放」聽題目，限時模式每題最多播 2 次；交卷後可以看聽力稿。</li>
    </ul>
    <p class="small mute">版本資料來自學校公布的 115 學年度教科書選用表。每題配分是參考一般國中段考設計的，和學校考卷不一定相同。本網站不是學校官方網站，題目全部原創。</p>
  </div></section>${foot()}`;
}

/* ---------- 錯題本 ---------- */
function wrongBook() {
  const f = state._wf || 'all', hideFixed = state._wh !== false;
  const all = wrongItems();
  const list = all.filter(x => (f === 'all' || x.id === f) && !(hideFixed && x.fixed));
  const left = all.filter(x => !x.fixed).length;
  const counts = id => all.filter(x => x.id === id && !x.fixed).length;
  app.innerHTML = `
  <section class="band shead wb"><div class="wrap">
    <h1>錯題本</h1>
    <p class="mute">交卷後沒拿到滿分的題目都會收進來（非選題除外）。再寫一次，答對就算訂正。${all.length ? `還有 <b>${left}</b> 題要訂正。` : ''}</p>
    <div class="chips" style="margin-top:14px"><a href="#wrong" data-f="all" class="${f === 'all' ? 'on' : ''}">全部 ${left}</a>${avail().map(id => `<a href="#wrong" data-f="${id}" data-s="${id}" class="${f === id ? 'on' : ''}">${NAMES[id]} ${counts(id)}</a>`).join('')}</div>
    <label class="row small" style="margin-top:10px;min-height:44px"><input type="checkbox" id="wh" ${hideFixed ? 'checked' : ''} style="width:22px;height:22px"> 藏起已訂正的題目</label>
  </div></section>
  <section class="band"><div class="wrap wlist">
    ${!all.length ? `<div class="empty">${window.MASCOTS ? MASCOTS.duo('mempty', 'fist') : ''}<h2>錯題本還是空的</h2><p class="mute">先交一份模擬卷或單元考，錯的題目會自動收進來，之後在這裡一題一題訂正。</p><a class="btn" href="#home">回首頁選一份卷</a></div>`
      : !list.length ? `<div class="empty">${window.MASCOTS ? MASCOTS.duo('mempty', 'heart') : ''}<h2>這裡都訂正完了</h2><p class="mute">換一科看看，或回首頁再挑一份卷。</p></div>`
      : list.map(x => {
        const p = x.q.passage && x.ex.passages[x.q.passage];
        const t = typ(x.q);
        const ctrl = t === 'single' ? `<div class="opts" style="margin-left:0">${x.q.options.map((o, k) => `<button class="opt" data-k="${k}"><span class="bub">${L[k]}</span><span>${o}</span></button>`).join('')}</div>`
          : t === 'tf' ? `<div class="opts tfo" style="margin-left:0">${['○ 對', '✕ 錯'].map((o, k) => `<button class="opt" data-k="${k}"><span>${o}</span></button>`).join('')}</div>`
          : `<div class="fills" style="margin-left:0">${x.q.answer.map((_, j) => `<label class="fill${longA(x.q.answer[j])}"><span>${esc((x.q.blanks || [])[j] || (x.q.answer.length > 1 ? `第 ${j + 1} 格` : '答'))}</span><input data-wb="${j}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"></label>`).join('')}${x.q.unit && x.q.answer.length < 2 ? `<span class="mute">${x.q.unit}</span>` : ''}<button class="wcheck">對答案</button></div>`;
        return `<article class="wq" data-s="${x.id}" data-k="${x.k}"${x.q.listen ? ' data-say="" data-listen="1"' : x.q.say != null ? ` data-say="${esc(x.q.say)}"` : ''}>
          <p class="wmeta"><span class="tag2">${NAMES[x.id]}</span>${esc(x.ex.title)}・第 ${x.i + 1} 題・${esc(x.q.topic || '')}${x.fixed ? '<span class="fixed">已訂正</span>' : ''}</p>
          ${p ? `<details class="passage"><summary>先看文章</summary><div>${p.title ? `<h4>${p.title}</h4>` : ''}${p.html || ''}</div></details>` : ''}
          ${howOf(x.ex, x.i) ? `<p class="small mute" style="margin:6px 0">${howOf(x.ex, x.i)}</p>` : ''}
          <div class="stem"><div><span class="qt t-${t}">${TYPE[t]}</span>${x.q.stem || ''}</div></div>
          ${x.q.listen ? '<div class="listen" style="margin-left:0"><button type="button" class="ghost playb" data-wplay="1">播放題目</button></div>' : ''}
          ${x.q.fig ? `<div class="fig" style="margin-left:0">${figHTML(x.q.fig)}</div>` : ''}
          <p class="small mute" style="margin:6px 0">當時寫：${yourText(x.q, x.i, state[x.ex.key])}</p>
          ${ctrl}
          <div class="explain" hidden style="margin-left:0"></div>
          ${flagHTML(x.k)}
        </article>`; }).join('')}
  </div></section>`;
  app.querySelectorAll('[data-f]').forEach(a => a.onclick = e => { e.preventDefault(); state._wf = a.dataset.f; save(); wrongBook(); });
  const wh = app.querySelector('#wh'); if (wh) wh.onchange = () => { state._wh = wh.checked; save(); wrongBook(); };
  const resolve = (card, x, ok, mine) => {
    card.dataset.answered = '1';
    const ex = card.querySelector('.explain'); ex.hidden = false;
    ex.innerHTML = `<b class="tag">${ok ? '答對了，訂正完成！' : `還不對喔，正解是 ${ansText(x.q)}`}</b>${x.q.listen ? scriptHTML(x.q) : ''}<div>${x.q.explain || ''}</div>`;
    if (ok && !x.fixed) { (state._fixed ||= {})[x.k] = true; touch('redo'); } else touch('try');
  };
  app.querySelectorAll('.wq').forEach(card => card.addEventListener('click', e => {
    const pl = e.target.closest('[data-wplay]'); if (pl) { playListen(all.find(y => y.k === card.dataset.k).q, null, 0, pl, true); return; }
    if (card.dataset.answered) return;
    const x = all.find(y => y.k === card.dataset.k);
    const b = e.target.closest('.opt');
    if (b) {
      const k = +b.dataset.k, t = typ(x.q);
      const right = t === 'tf' ? (x.q.answer ? 0 : 1) : x.q.answer, ok = k === right;
      card.querySelectorAll('.opt').forEach(o => { const kk = +o.dataset.k; o.classList.toggle('right', kk === right); o.classList.toggle('wrong', kk === k && !ok); o.tabIndex = -1; });
      resolve(card, x, ok); return;
    }
    if (e.target.closest('.wcheck')) {
      const vals = [...card.querySelectorAll('[data-wb]')].map(inp => inp.value);
      if (!vals.some(v => norm(v))) return;
      const res = fillRes(x.q, vals);
      card.querySelectorAll('[data-wb]').forEach((inp, j) => { inp.readOnly = true; inp.classList.add(res[j] === 'ok' ? 'right' : res[j] === 'check' ? 'check' : 'wrong'); });
      resolve(card, x, res.every(r => r === 'ok'));
      if (res.includes('check')) card.querySelector('.explain').insertAdjacentHTML('afterbegin', '<p class="small"><b>你寫的詞不在參考答案裡</b>，可能也是對的，請查字典或問老師。</p>');
    }
  }));
}

/* ---------- 設定 ---------- */
function settingsPage() {
  app.innerHTML = `<section class="band shead"><div class="wrap"><h1>設定</h1><p class="mute">名字、加油卡照片、作答紀錄都只存在這台裝置。</p></div></section>
    <section class="band"><div class="wrap grid2">
      ${!MULTI ? '' : `<div><h2>年級</h2><p class="mute">每個年級的作答紀錄分開存，切換不會不見。</p>
        <div class="gsw" role="group" aria-label="切換年級">${Object.entries(GRADES).map(([g, t]) => `<button class="${+g === grade ? '' : 'ghost'}" data-grade="${g}" aria-pressed="${+g === grade}">${t}</button>`).join('')}</div></div>`}
      <div><h2>段考日期</h2><p class="mute">首頁倒數用。預設是學校公告的第三次段考第一天（2027/1/14），也可以改成下一次要考的日期。</p>
        <div class="row"><input type="date" id="examDate" value="${esc(root.examDate || DEFDATE)}"><button class="ghost" id="dateReset">改回預設</button></div></div>
    </div></section>
    ${window.CHEER ? CHEER.settings() : ''}
    <section class="band" id="flags"><div class="wrap">
      <h2>我回報的題目</h2>
      ${(() => { const fl = flagList(); return fl.length ? `<p class="mute">覺得怪怪的題目都在這裡。複製後傳給老師或爸媽，確認後會修正網站。</p>
        <ol class="flaglist">${fl.map(x => `<li><b>${esc(x.line)}</b><span class="small mute">${esc(x.stem)}</span><span>原因：${esc(x.f.r)}${x.f.n ? `・${esc(x.f.n)}` : ''}</span></li>`).join('')}</ol>
        <div class="row"><button id="flagCopy">複製回報內容</button>${navigator.share ? '<button id="flagShare" class="ghost">分享</button>' : ''}<span class="small mute" id="flagMsg" role="status"></span></div>`
        : '<p class="mute">還沒有回報。寫題時如果覺得答案或題目怪怪的，按題目下面的「這題怪怪的」就會記在這裡。</p>'; })()}
    </div></section>
    <section class="band"><div class="wrap"><h2>作答紀錄</h2><p class="mute">所有成績、錯題、連續天數都存在這台裝置的瀏覽器裡，清除瀏覽器資料就會不見。</p></div></section>`;
  bindGrade(app);
  const di = app.querySelector('#examDate');
  di.onchange = () => { if (/^\d{4}-\d\d-\d\d$/.test(di.value)) { root.examDate = di.value; save(); } };
  app.querySelector('#dateReset').onclick = () => { delete root.examDate; save(); di.value = DEFDATE; };
  if (window.CHEER) CHEER.bind(app, () => { const y = scrollY; settingsPage(); scrollTo(0, y); });
  const text = () => '【段考練習站・題目回報】\n' + flagList().map((x, n) => `${n + 1}. ${x.line}\n   題目：${x.stem}\n   原因：${x.f.r}${x.f.n ? '\n   說明：' + x.f.n : ''}`).join('\n');
  const msg = t => { const m = app.querySelector('#flagMsg'); if (m) m.textContent = t; };
  const cp = app.querySelector('#flagCopy');
  if (cp) cp.onclick = async () => {
    try { await navigator.clipboard.writeText(text()); msg('已複製，可以貼給老師了'); }
    catch (e) { const ta = document.createElement('textarea'); ta.value = text(); document.body.append(ta); ta.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (_) {} ta.remove(); if (ok) msg('已複製，可以貼給老師了');
      else { msg('這個瀏覽器不能自動複製，請長按下面的文字，全選後複製'); if (!app.querySelector('#flagText')) cp.parentElement.insertAdjacentHTML('afterend', `<textarea id="flagText" readonly rows="8" style="width:100%;margin-top:10px">${esc(text())}</textarea>`); const t = app.querySelector('#flagText'); t.focus(); t.select(); } }
  };
  const sh = app.querySelector('#flagShare');
  if (sh) sh.onclick = () => navigator.share({title:'段考練習站題目回報', text:text()}).catch(() => {});
}

/* ---------- 科目頁 ---------- */
function subject(id, view) {
  document.body.dataset.s = id;
  const s = subj(id);
  if (!s) { app.innerHTML = `<section class="band"><div class="wrap"><h1>${GRADES[grade]}${NAMES[id]}</h1><p>這一科的題目還在準備中。</p><p><a class="btn" href="#home">回首頁</a></p></div></section>`; return; }
  const tabs = [['', '範圍'], ['notes', '重點'], ['exam', '考試'], ['print', '紙本']];
  app.innerHTML = `
  <section class="band shead"><div class="wrap">
    <h1>${MULTI ? GRADES[grade] + '・' : ''}${esc(s.name)}</h1>
    <p class="mute">${esc(s.book || '')}・${esc(s.paperTitle || '第三次段考模擬卷')}・${s.minutes} 分鐘・100 分</p>
    ${window.CHEER ? CHEER.banner() : ''}
    <nav class="tabs scroll">${tabs.map(([v, t]) => `<a href="#${id}${v ? '-' + v : ''}" class="${(view || '') === v ? 'on' : ''}">${t}</a>`).join('')}</nav>
  </div></section><div class="tabline"></div>
  <div id="view"></div>`;
  const box = document.getElementById('view');
  ({'': scopeView, notes, exam:examView, print:paper})[view || ''](s, box);
  if (id === 'english' && view !== 'print') app.querySelector('.shead .tabs')?.insertAdjacentHTML('beforebegin', '<p class="ehint noprint small"><b>可以聽發音：</b>點一下有藍色虛線的英文，就會念給你聽；每題也有「聽題目」按鈕，選項旁的小喇叭可以只聽那個選項。建議戴耳機。</p>');
}

function scopeView(s, box) {
  const qs = s.questions || [];
  const per = {}; qs.forEach(q => { const t = q.topic || '其他'; per[t] = (per[t] || 0) + pts(q); });
  const max = Math.max(...Object.values(per), 1);
  const tc = {}; qs.forEach(q => tc[typ(q)] = (tc[typ(q)] || 0) + pts(q));
  box.innerHTML = `<section class="band"><div class="wrap grid2">
    <div><h2>第三次段考考哪裡</h2>
      <p><b>${esc(s.book || '')}</b></p>
      <ul class="lessons">${(s.lessons || []).map(l => `<li><b>${esc(l.no)}</b>${esc(l.title)}${l.note ? `<span class="small mute">　${esc(l.note)}</span>` : ''}</li>`).join('')}</ul>
      <p class="small mute">範圍依學校 115 學年度課程計畫。正式範圍以老師公告為準，如果不一樣，就到「考試」裡的「選單元考」挑有考的單元練習。</p>
      ${[1, 2].filter(e => units(s.id).some(u => u.exam === e)).length ? `<p class="small">要複習前面？第一、二次段考的單元也可以在<a href="#${s.id}-exam" data-go="${s.id}:unit">選單元考</a>裡勾選。</p>` : ''}
      ${s.tips ? `<h3 style="margin-top:24px">讀書小撇步</h3><ul>${s.tips.map(t => `<li>${t}</li>`).join('')}</ul>` : ''}
    </div>
    <div><h2>模擬卷配分</h2><p class="mute small">每個單元大約占幾分（滿分 100）</p>
      <div class="bars">${Object.entries(per).map(([t, n]) => `<div class="bar"><span>${esc(t)}</span><span><i style="width:${n / max * 100}%"></i></span><span>${r1(n)}</span></div>`).join('')}</div>
      <h3 style="margin-top:24px">題型</h3>
      <div class="levels">${Object.entries(TYPE).filter(([k]) => tc[k]).map(([k, t]) => `<span>${t} <em>${r1(tc[k])} 分</em></span>`).join('')}</div>
      <p style="margin-top:24px"><a class="btn" href="#${s.id}-notes">看重點整理</a> <a class="btn ghost" href="#${s.id}-exam">直接模擬考</a></p>
    </div>
  </div></section>`;
  bindGo(box);
}

/* 一科全部的重點卡：第三次段考的在 s.notes，第一、二次的在單元檔的 note。rid 是「讀完了」的記號 */
const notesOf = s => [...(s.notes || []).map((n, i) => ({exam:EXNOW, rid:i, ...n})), ...units(s.id).filter(u => u.note).map(u => ({...u.note, topic:unitName(u), exam:u.exam, rid:u.key}))];
function notes(s, box) {
  const rk = `${s.id}`;
  const all = notesOf(s), hasE = [...new Set(all.map(n => n.exam))].length > 1;
  box.innerHTML = `<section class="band"><div class="wrap">
    <div class="row noprint" style="margin-bottom:18px"><input id="nq" placeholder="搜尋，例如：分數" style="flex:1;min-width:200px"><button id="rand">隨機抽一張</button></div>
    <p class="readbar noprint"><span>已讀 <b id="rc">0</b> / ${all.length} 張</span><span class="pbar"><i id="rb"></i></span></p>
    ${hasE ? `<div class="chips noprint nexam">${[3, 2, 1].map(e => `<button type="button" class="chip ${e === EXNOW ? 'on' : ''}" data-ne="${e}" aria-pressed="${e === EXNOW}">${EXAMS[e]} ${all.filter(n => n.exam === e).length}</button>`).join('')}</div>` : ''}
    <div class="notes" id="notes">${all.map((n, i) => `<article class="note" id="n${i}" data-e="${n.exam}" ${n.exam === EXNOW ? '' : 'hidden'} data-k="${esc(n.topic + (n.points || []).join(''))}">
      <h3>${n.topic}</h3>
      ${n.hook ? `<p class="hook">${n.hook}</p>` : ''}
      ${n.fig ? `<figure class="nfig">${n.fig}${n.figcap ? `<figcaption>${n.figcap}</figcaption>` : ''}</figure>` : ''}
      <ul>${(n.points || []).map(p => `<li>${p}</li>`).join('')}</ul>
      ${n.mnemonic ? `<div class="mn"><small>口訣</small>${n.mnemonic}</div>` : ''}
      ${n.trap ? `<div class="trap"><small>小心陷阱</small>${n.trap}</div>` : ''}
      ${n.joke ? `<div class="joke"><small>老師碎碎念</small>${n.joke}</div>` : ''}
      <label class="readme noprint"><input type="checkbox" data-read="${n.rid}" ${state._read?.[rk]?.[n.rid] ? 'checked' : ''}> 讀完了</label>
    </article>`).join('')}</div></div></section>`;
  const rd = () => { const r = state._read?.[rk] || {}, n = Object.values(r).filter(Boolean).length, t = all.length; box.querySelector('#rc').textContent = n; box.querySelector('#rb').style.width = n / Math.max(1, t) * 100 + '%'; };
  rd();
  box.addEventListener('change', e => { const i = e.target.dataset.read; if (i == null) return; const r = ((state._read ||= {})[rk] ||= {}); const was = !!r[i]; r[i] = e.target.checked; if (e.target.checked && !was) touch('read'); else save(); rd(); });
  const cards = [...box.querySelectorAll('.note')];
  box.querySelector('#nq').addEventListener('input', e => { const q = e.target.value.trim(); const hit = cards.filter(c => !q || c.dataset.k.includes(q)); cards.forEach(c => c.hidden = q && hit.length ? !hit.includes(c) : +c.dataset.e !== ne); });
  let ne = EXNOW;
  const showE = e => { ne = e; box.querySelector('#nq').value = ''; cards.forEach(c => c.hidden = +c.dataset.e !== e); box.querySelectorAll('[data-ne]').forEach(b => { const on = +b.dataset.ne === e; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); };
  box.querySelectorAll('[data-ne]').forEach(b => b.onclick = () => showE(+b.dataset.ne));
  if (state._nq) {
    const nq0 = state._nq, ch = [...new Set(state._nq.replace(/[與和及、，：・\s]/g, ''))]; delete state._nq; save();
    let best = null, top = 0;
    cards.forEach(c => { const t = c.querySelector('h3').textContent; const n = ch.filter(x => t.includes(x)).length + (t === nq0 ? 99 : 0); if (n > top) { top = n; best = c; } });
    if (best && top >= Math.min(2, ch.length)) showE(+best.dataset.e), setTimeout(() => { best.classList.add('flash'); best.scrollIntoView({block:'start'}); }, 60);
  }
  box.querySelector('#rand').addEventListener('click', () => {
    const vis = cards.filter(c => !c.hidden); if (!vis.length) return;
    const c = vis[Math.floor(Math.random() * vis.length)];
    cards.forEach(x => x.classList.remove('flash')); c.classList.add('flash');
    c.scrollIntoView({behavior:'smooth', block:'start'});
  });
}

/* ---------- 模擬考 ---------- */
function countTypes(qs) {
  const c = {}; qs.forEach(q => c[typ(q)] = (c[typ(q)] || 0) + 1);
  return Object.entries(TYPE).filter(([k]) => c[k]).map(([k, t]) => `${t} ${c[k]} 題`).join('、');
}
function examView(s, box) {
  const list = papers(s.id), hasU = units(s.id).length > 0;
  let pick = state._pick?.[s.id] ?? 0, ex = null;
  if (typeof pick === 'string') { ex = hasU && pick !== 'unit' ? byKey(s.id, pick) : null; if (!ex) pick = hasU ? 'unit' : 0; if (ex && !state[ex.key]?.end && !state[ex.key]?.done) { ex = null; pick = 'unit'; } }
  if (typeof pick === 'number') { pick = Math.min(pick, list.length - 1); ex = list[pick]; }
  const chooser = list.length > 1 || hasU ? `<div class="row noprint picks" style="margin-bottom:16px">${list.map((e, i) => `<button class="${i === pick ? '' : 'ghost'}" data-pick="${i}">模擬卷${'一二三四五六七八九'[i]}</button>`).join('')}${hasU ? `<button class="${typeof pick === 'string' ? '' : 'ghost'}" data-pick="unit">選單元考</button>` : ''}</div>` : '';
  if (!ex) { unitPicker(s, box, chooser); return; }
  const st = exState(ex.key);
  const has = t => ex.qs.some(q => typ(q) === t);
  if (!st.end && !st.done) {
    box.innerHTML = `<section class="band"><div class="wrap startbox">${chooser}
      <h2>${s.name}・${ex.title}</h2>
      ${ex.set.scope ? `<p class="mute">範圍：${esc(ex.set.scope)}</p>` : ''}
      ${ex.set.focus ? `<p><b>這份的重點：</b>${esc(ex.set.focus)}</p>` : ''}
      <p>${countTypes(ex.qs)}，共 ${ex.qs.length} 題，滿分 ${totalOf(ex.qs)} 分，時間 ${ex.minutes} 分鐘。</p>
      <ul class="rules">
        ${ex.qs.some(q => q.listen) ? '<li><b>聽力題</b>：按「播放」聽英文，限時模式每題最多播 2 次。建議戴耳機，先按一題試試聲音。</li>' : ''}
        ${has('tf') ? '<li><b>是非題</b>：對的按 ○，錯的按 ✕。</li>' : ''}
        ${has('single') ? '<li><b>選擇題</b>：點你覺得對的選項，再點別的可以改。</li>' : ''}
        ${has('fill') ? '<li><b>填充題</b>：在框框裡打答案。國字要寫正確的字，數字可以用半形或全形；次方打 2^5，分數打 3/4，負數打 -3。</li>' : ''}
        ${has('calc') ? '<li><b>計算題</b>：算式寫在「算式」框（電腦不改），答案打在「答」的框框裡。</li>' : ''}
        ${has('open') ? '<li><b>非選題</b>：寫完整的句子。交卷後看參考答案自己給分。</li>' : ''}
        <li>右邊（手機在最下面）是答案卡，可以看哪些還沒寫，點號碼就跳過去。</li>
        <li>限時模式時間到會自動交卷；練習模式不計時。交卷後每題都有詳解。</li>
      </ul>
      <div class="row"><button id="go">開始限時作答</button><button id="free" class="ghost">練習模式（不計時）</button></div>
    </div></section>`;
    bindPick(box, s);
    const start = timed => { beginExam(ex, timed); examView(s, box); };
    box.querySelector('#go').onclick = () => start(true);
    box.querySelector('#free').onclick = () => start(false);
    return;
  }
  const done = st.done;
  const g = done ? grade_(ex) : null;
  let html = '', lastP = null, lastS = null;
  ex.qs.forEach((q, i) => {
    if (q.section && q.section !== lastS) { html += `<h3 class="secthead">${q.section}</h3>${q.sectionNote ? `<p class="small mute sectnote">${q.sectionNote}</p>` : ''}`; lastS = q.section; }
    if (q.sec0 && howText(q.sec0)) html += `<p class="small mute sectnote"><b>${howText(q.sec0)}</b></p>`;
    if (q.passage && q.passage !== lastP && ex.passages[q.passage]) { const p = ex.passages[q.passage]; html += `<div class="passage"><h4>${p.title || '閱讀下面的文章，回答問題'}</h4>${p.html || ''}</div>`; }
    lastP = q.passage || null;
    html += qHTML(q, i, st, done, refOf(ex, i));
  });
  const sheetCls = (q, i) => {
    if (!done) return answered(q, i, st) ? 'done' : '';
    const sc = scoreQ(q, i, st);
    if (sc == null) return 'self';
    return sc >= pts(q) ? 'good' : sc > 0 ? 'part' : 'bad';
  };
  box.innerHTML = `${done ? '' : `<div class="exambar"><span class="timer" id="timer">${st.timed ? '' : '練習模式'}</span><span class="prog"><i id="prog"></i></span><span id="cnt" class="small mute"></span><button id="submit">交卷</button></div>`}
  <section class="band"><div class="wrap">${chooser}${done ? resultHTML(ex, g, s.id) : ''}
    <div class="examlayout"><div id="qs">${html}</div>
    <aside class="sheet" id="sheet"><div class="row sheethead"><h4>答案卡</h4><button class="ghost sheetclose" id="sheetClose" aria-label="關閉答案卡">關閉</button></div><div class="sheetgrid">${ex.qs.map((q, i) => `<button data-jump="${i}" class="${sheetCls(q, i)} t-${typ(q)}" aria-label="第 ${i + 1} 題（${TYPE[typ(q)]}）">${i + 1}</button>`).join('')}</div>
    <p class="small mute" style="margin:8px 0 0">${done ? '綠：全對　黃：部分對　紅：0 分　藍：要自己給分' : '點號碼可以跳到那一題'}</p>
    ${done ? `<button class="ghost" id="redo" style="width:100%;margin-top:8px">重新作答</button>` : ''}</aside></div>
  </div></section><button class="fab" id="sheetBtn">答案卡</button>`;
  bindPick(box, s); bindCharts(box);
  box.querySelector('#sheetBtn').onclick = () => box.querySelector('#sheet').classList.toggle('open');
  const update = () => {
    const n = ex.qs.filter((q, i) => answered(q, i, st)).length;
    const p = box.querySelector('#prog'); if (p) p.style.width = n / ex.qs.length * 100 + '%';
    const c = box.querySelector('#cnt'); if (c) c.textContent = `寫了 ${n}/${ex.qs.length}`;
  };
  const act = () => { st.t = Date.now(); if (!st.touched) { st.touched = 1; touch('ans'); } else save(); };
  const mark = i => { if (done) return; const b = box.querySelector(`[data-jump="${i}"]`); if (b) b.classList.toggle('done', answered(ex.qs[i], i, st)); update(); };
  update();
  const qs = box.querySelector('#qs');
  qs.addEventListener('click', e => {
    const pl = e.target.closest('[data-play]'); if (pl) { playListen(ex.qs[+pl.dataset.play], st, +pl.dataset.play, pl, done); return; }
    const b = e.target.closest('.opt');
    if (!b || done) return;
    const i = +b.dataset.q, k = +b.dataset.k;
    st.ans[i] = k;
    b.parentElement.querySelectorAll('.opt').forEach(o => { o.classList.toggle('sel', o === b); o.setAttribute('aria-pressed', o === b); });
    act(); mark(i);
  });
  qs.addEventListener('input', e => {
    const t = e.target;
    if (t.dataset.o != null) { st.open[t.dataset.o] = t.value; act(); if (typ(ex.qs[+t.dataset.o]) === 'open') mark(+t.dataset.o); }
    if (t.dataset.f != null) { const i = +t.dataset.f; (st.ans[i] = Array.isArray(st.ans[i]) ? st.ans[i] : [])[+t.dataset.b] = t.value; act(); mark(i); }
  });
  qs.addEventListener('change', e => {
    if (e.target.dataset.os != null) { st.oscore[e.target.dataset.os] = +e.target.value; recordScore(s.id, ex, st); save(); const y = scrollY; examView(s, box); scrollTo(0, y); }
  });
  box.querySelector('.sheet').addEventListener('click', e => {
    const j = e.target.closest('[data-jump]'); if (j) { box.querySelector('#sheet').classList.remove('open'); document.getElementById('q' + j.dataset.jump).scrollIntoView({behavior:'smooth'}); }
    if (e.target.id === 'sheetClose') box.querySelector('#sheet').classList.remove('open');
  });
  const finish = () => { hush(); st.done = true; st.t = Date.now(); clearInterval(timerId); recordScore(s.id, ex, st); touch('exam'); examView(s, box); scrollTo(0, 0);
    if (window.CHEER) { const g = grade_(ex); CHEER.pop(`${esc(s.name)}${ex.unit ? '　' : ''}${esc(ex.title)}：${g.v} 分${g.pending ? `（還有 ${g.pending} 題要自己給分）` : `，${badge(g.v)}！`}`); } };
  const sub = box.querySelector('#submit');
  if (sub) sub.onclick = () => {
    const left = ex.qs.filter((q, i) => !answered(q, i, st)).length;
    ask(left ? `還有 ${left} 題沒寫，確定要交卷嗎？` : '全部都寫完了，確定交卷？', finish);
  };
  const redo = box.querySelector('#redo');
  if (redo) redo.onclick = () => ask('要重新作答嗎？這次寫的答案會清掉，成績會留在成績曲線裡。', () => { state[ex.key] = {ans:{}, open:{}, oscore:{}, end:null, done:false, timed:true}; if (ex.unit) beginExam(ex, st.timed); save(); examView(s, box); });
  box.querySelectorAll('[data-wrongonly]').forEach(b => b.onclick = () => {
    const on = b.dataset.wrongonly === '1';
    box.querySelectorAll('#qs .q[data-ok="1"]').forEach(q => q.hidden = on);
    box.querySelectorAll('#qs .passage, #qs .secthead, #qs .sectnote').forEach(p => p.hidden = on);
  });
  clearInterval(timerId);
  if (!done && st.timed) {
    const tick = () => {
      const left = Math.max(0, st.end - Date.now());
      const t = document.getElementById('timer'); if (!t) { clearInterval(timerId); return; }
      t.textContent = `${String(Math.floor(left / 6e4)).padStart(2, '0')}:${String(Math.floor(left / 1e3) % 60).padStart(2, '0')}`;
      t.classList.toggle('low', left < 5 * 6e4);
      if (!left) finish();
    };
    tick(); timerId = setInterval(tick, 1000);
  }
}
function beginExam(ex, timed) {
  state[ex.key] = {t:Date.now(), touched:0, timed, end:timed ? Date.now() + ex.minutes * 6e4 : -1, ans:{}, open:{}, oscore:{}, done:false}; save();
}
/* 勾單元的清單；模擬考和紙本試卷共用 */
function unitBoxes(id, sel) {
  return `<div class="ubar"><button type="button" class="ghost" data-uall="1">全部勾選</button><button type="button" class="ghost" data-uall="0">全部取消</button></div>
  ${[...new Set(units(id).map(u => u.exam))].sort((a, b) => (b === EXNOW) - (a === EXNOW) || a - b).map(e => `<div class="uexam"><h3>${EXAMS[e]}範圍</h3><button type="button" class="ghost" data-uex="${e}">勾選這個範圍</button></div>
  <div class="ulist" role="group" aria-label="${EXAMS[e]}的單元">${units(id).filter(u => u.exam === e).map(u => { const h = histOf(id).filter(x => x.k === `${id}@${u.key}`).pop();
    return `<label class="uitem"><input type="checkbox" data-u="${u.key}" ${sel.includes(u.key) ? 'checked' : ''}><span><small>${esc(u.no)}</small><b>${esc(u.title)}</b><small class="mute">${u.questions.length} 題${h ? `・最近 ${h.v} 分` : ''}</small></span></label>`; }).join('')}</div>`).join('')}`;
}
function bindUnits(box, id, then) {
  const keep = () => { (state._usel ||= {})[id] = [...box.querySelectorAll('[data-u]:checked')].map(c => c.dataset.u); save(); then(); };
  box.querySelectorAll('[data-u]').forEach(c => c.onchange = keep);
  box.querySelectorAll('[data-uex]').forEach(b => b.onclick = () => { const ks = units(id).filter(u => u.exam === +b.dataset.uex).map(u => u.key), cs = [...box.querySelectorAll('[data-u]')].filter(c => ks.includes(c.dataset.u)), all = cs.every(c => c.checked); cs.forEach(c => c.checked = !all); keep(); });
  box.querySelectorAll('[data-uall]').forEach(b => b.onclick = () => { box.querySelectorAll('[data-u]').forEach(c => c.checked = b.dataset.uall === '1'); keep(); });
}
const unitSel = id => (state._usel?.[id] || []).filter(k => units(id).some(u => u.key === k));
function unitPicker(s, box, chooser) {
  box.innerHTML = `<section class="band"><div class="wrap startbox">${chooser}
    <h2>${s.name}・選單元考</h2>
    <p>想考哪裡就勾哪裡。勾一個單元，或勾好幾個單元一起考。</p>
    ${unitBoxes(s.id, unitSel(s.id))}
    <div id="usum" aria-live="polite"></div></div></section>`;
  bindPick(box, s);
  const draw = () => {
    const ex = unitExam(s.id, unitSel(s.id)), el = box.querySelector('#usum');
    if (!ex) { el.innerHTML = '<p class="mute">請先勾選至少一個單元。</p>'; return; }
    const st = state[ex.key], go = () => { (state._pick ||= {})[s.id] = ex.key; save(); examView(s, box); scrollTo(0, 0); };
    const half = st?.end && !st.done;
    el.innerHTML = `<p><b>選了 ${ex.unit.length} 個單元</b>：${countTypes(ex.qs)}，共 ${ex.qs.length} 題，時間 ${ex.minutes} 分鐘，${ex.unit.length > 1 ? '成績換算成滿分 100 分' : '滿分 100 分'}。</p>
      ${half ? '<p class="mute">這個範圍上次寫到一半，可以接著寫。</p>' : ''}
      <div class="row">${half ? '<button data-ug="on">繼續寫</button>' : `<button data-ug="1">開始限時作答</button><button class="ghost" data-ug="0">練習模式（不計時）</button>${st?.done ? '<button class="ghost" data-ug="on">看上次的結果</button>' : ''}`}</div>`;
    el.querySelectorAll('[data-ug]').forEach(b => b.onclick = () => { if (b.dataset.ug !== 'on') beginExam(ex, b.dataset.ug === '1'); go(); });
  };
  bindUnits(box, s.id, draw); draw();
}
function bindPick(box, s) {
  box.querySelectorAll('[data-pick]').forEach(b => b.onclick = () => { (state._pick ||= {})[s.id] = b.dataset.pick === 'unit' ? 'unit' : +b.dataset.pick; save(); clearInterval(timerId); examView(s, box); });
}

const ansText = q => {
  switch (typ(q)) {
    case 'tf': return q.answer ? '○' : '✕';
    case 'fill': case 'calc': return q.answer.map(a => String(a).split('|')[0]).join('；') + (q.unit ? ' ' + q.unit : '');
    case 'open': return '看參考答案';
    default: return `(${L[q.answer]})`;
  }
};
const yourText = (q, i, st) => {
  const a = st?.ans?.[i];
  switch (typ(q)) {
    case 'tf': return a == null ? '沒作答' : a === 0 ? '○' : '✕';
    case 'fill': case 'calc': return Array.isArray(a) && a.some(x => norm(x)) ? q.answer.map((_, j) => esc(a[j] || '空白')).join('；') : '沒作答';
    default: return a == null ? '沒作答' : `(${L[a]})`;
  }
};

/* 聽力題：用瀏覽器語音念。listen 每行一句，開頭 M:／W: 是男聲、女聲，Q: 是問題 */
const playText = (st, i, done) => `播放題目${!done && st.timed ? `（剩 ${Math.max(0, 2 - (st.plays?.[i] || 0))} 次）` : ''}`;
const scriptHTML = q => `<details class="script"><summary>看聽力稿</summary><div>${String(q.listen).split('\n').map(x => esc(x.trim())).filter(Boolean).join('<br>')}</div></details>`;
const hush = () => { try { speechSynthesis.cancel(); } catch (e) {} };
function playListen(q, st, i, btn, done) {
  let synth; try { synth = window.speechSynthesis; } catch (e) {}
  if (!synth) { btn.textContent = '這個瀏覽器不能播放語音，交卷後可以看聽力稿'; return; }
  const limit = st && !done && st.timed; st && (st.plays ||= {});
  if (limit && (st.plays[i] || 0) >= 2) return;
  synth.cancel();
  const vs = synth.getVoices().filter(v => /^en[-_]/i.test(v.lang)), pk = re => vs.find(v => /en[-_]US/i.test(v.lang) && re.test(v.name)) || vs.find(v => re.test(v.name));
  const f = enVoice || vs[0] || null, m = pk(/\b(alex|aaron|fred|david|guy|mark|tom|evan|reed|eddy|daniel)\b/i) || null;
  speaking = String(q.listen).split('\n').map(x => x.trim()).filter(Boolean).map(line => {
    const w = line.match(/^([MWQ])\s*[:：]\s*(.*)$/), u = new SpeechSynthesisUtterance((w ? w[2] : line).replace(/[’]/g, "'")), male = w?.[1] === 'M';
    u.lang = 'en-US'; u.rate = 0.82; const v = male ? m || f : f; if (v) u.voice = v; if (male && !m) u.pitch = 0.6; return u;
  });
  document.querySelectorAll('.playb.on').forEach(b => b.classList.remove('on')); btn.classList.add('on');
  speaking[speaking.length - 1].onend = () => btn.classList.remove('on');
  speaking.forEach(u => synth.speak(u));
  if (limit) { st.plays[i] = (st.plays[i] || 0) + 1; save(); btn.textContent = playText(st, i, done); if (st.plays[i] >= 2) btn.disabled = true; }
}
/* 題目的圖：沒寫寬度的話，電腦上最多放大 1.3 倍，不會撐滿整頁 */
const figHTML = f => String(f).replace(/<svg (?![^>]*\swidth=)(?=[^>]*viewBox=['"][\d.]+ [\d.]+ ([\d.]+))/g, (m, w) => `<svg style="width:${Math.round(w * 1.3)}px" `);
function qHTML(q, i, st, done, fk) {
  const t = typ(q), a = st.ans[i], P = pts(q);
  const sc = done ? scoreQ(q, i, st) : null;
  const tag = `<span class="qt t-${t}">${TYPE[t]}${q.noP ? '' : `・${P} 分`}</span>`;
  let body = '';
  if (t === 'single' || t === 'tf') {
    const opts = t === 'tf' ? ['○ 對', '✕ 錯'] : q.options;
    const right = t === 'tf' ? (q.answer ? 0 : 1) : q.answer;
    body = `<div class="opts ${t === 'tf' ? 'tfo' : ''} ${q.wide ? 'wide' : ''}" role="group">${opts.map((o, k) => {
      const cls = [a === k ? 'sel' : '', done && k === right ? 'right' : '', done && a === k && k !== right ? 'wrong' : ''].join(' ');
      return `<button class="opt ${cls}" data-q="${i}" data-k="${k}" aria-pressed="${a === k}" ${done ? 'tabindex="-1"' : ''}>${t === 'tf' ? '' : `<span class="bub">${L[k]}</span>`}<span>${o}</span></button>`;
    }).join('')}</div>`;
  } else if (t === 'fill' || t === 'calc') {
    const labels = q.blanks || q.answer.map((_, j) => q.answer.length > 1 ? `第 ${j + 1} 格` : '答');
    const res = done ? fillRes(q, a) : [];
    body = `${t === 'calc' ? `<div class="wrow"><span class="small mute">算式（電腦不改，可以不寫）</span></div><textarea class="work" id="work-${i}" data-o="${i}" ${done ? 'readonly' : ''} placeholder="把算式寫在這裡">${esc(st.open[i] || '')}</textarea>` : ''}
      <div class="fills">${q.answer.map((_, j) => `<label class="fill${longA(q.answer[j])}"><span>${esc(labels[j])}</span><input id="f-${i}-${j}" class="${done ? (res[j] === 'ok' ? 'right' : res[j] === 'check' ? 'check' : 'wrong') : ''}" data-f="${i}" data-b="${j}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" value="${esc(Array.isArray(a) ? a[j] || '' : '')}" ${done ? 'readonly' : ''}></label>`).join('')}${q.unit && q.answer.length < 2 ? `<span class="unit">${q.unit}</span>` : ''}</div>`;
  } else {
    body = `<div class="wrow"><span class="small mute">作答區</span></div>
      <textarea id="open-${i}" data-o="${i}" ${done ? 'readonly' : ''} placeholder="寫完整的句子">${esc(st.open[i] || '')}</textarea>`;
  }
  let exp = '';
  if (done) {
    const need = t === 'open' || ((t === 'fill' || t === 'calc') && Array.isArray(a) && fillRes(q, a).includes('check'));
    const steps = []; for (let v = 0; v <= P + 1e-9; v += (q.step || 1)) steps.push(r1(v));
    const sel = need ? `<p class="row selfscore">我給自己：<select data-os="${i}" id="os-${i}" aria-label="第 ${i + 1} 題自評分數"><option value="" ${sc == null ? 'selected' : ''} disabled>請選</option>${steps.map(v => `<option value="${v}" ${sc === v ? 'selected' : ''}>${v}</option>`).join('')}</select> / ${P} 分</p>` : '';
    if (t === 'open') {
      exp = `<div class="explain"><b class="tag">評分標準</b><ul>${(q.rubric || []).map(r => `<li>${r}</li>`).join('')}</ul><b class="tag">參考答案</b><div>${q.sample || ''}</div>${q.explain ? `<div style="margin-top:8px">${q.explain}</div>` : ''}${sel}</div>`;
    } else if (need) {
      exp = `<div class="explain"><b class="tag">要自己確認・參考答案 ${ansText(q)}</b><p class="small">你寫的詞不在參考答案裡，可能也是對的。請查字典或問老師，確定是正確的詞語，再自己給分。</p><div>${q.explain || ''}</div>${sel}</div>`;
    } else {
      const label = sc >= P ? '答對了' : !answered(q, i, st) ? '沒作答' : sc > 0 ? `部分對，得 ${sc} 分` : '0 分';
      exp = `<div class="explain"><b class="tag">${label}・你寫 ${yourText(q, i, st)}・正解 ${ansText(q)}</b>　<span class="small mute">${q.topic || ''}</span><div>${q.explain || ''}</div></div>`;
    }
  }
  if (done && q.listen) exp = exp.replace('<div class="explain">', `<div class="explain">${scriptHTML(q)}`);
  const ok = done && sc != null && sc >= P;
  return `<div class="q t-${t}" id="q${i}" data-ok="${ok ? 1 : 0}"${q.listen ? ' data-say="" data-listen="1"' : q.say != null ? ` data-say="${esc(q.say)}"` : ''}>
    <div class="stem"><span class="no">${i + 1}.</span><div>${tag}${q.stem || ''}</div></div>
    ${q.listen ? `<div class="listen noprint"><button type="button" class="ghost playb" data-play="${i}" ${!done && st.timed && (st.plays?.[i] || 0) >= 2 ? 'disabled' : ''}>${playText(st, i, done)}</button></div>` : ''}
    ${q.fig ? `<div class="fig">${figHTML(q.fig)}</div>` : ''}
    ${body}${exp}
    ${fk ? flagHTML(fk) : ''}
  </div>`;
}

function resultHTML(ex, g, id) {
  const h = histOf(id), t = trend(h);
  const per = Object.entries(g.per).map(([t, [r, n]]) => ({t, r:r1(r), n:r1(n), p:n ? r / n : 0})).sort((a, b) => a.p - b.p);
  const weak = per.filter(x => x.p < 0.7).slice(0, 3).map(x => x.t);
  return `<h2>成績單${ex.unit ? `<span class="rsub">${esc(ex.title)}</span>` : ''}</h2>
  <div class="score">
    <div><small>分數</small><b>${g.v}<span style="font-size:.45em"> / 100</span></b><small>${g.pending ? `還有 ${g.pending} 題要自己給分，給完分數會更新` : badge(g.v)}</small></div>
    <div><small>全對的題目</small><b>${g.right}</b><small>共 ${g.total} 題</small></div>
    <div><small>先複習這裡</small><p style="font-size:19px;font-weight:700;margin:.3em 0 0">${weak.length ? weak.join('、') : '每個部分都有七成以上，太棒了！'}</p></div>
  </div>
  ${h.length ? `<div class="gres noprint"><div class="ghead"><h3>${NAMES[id]}成績曲線</h3>${tbadge(t)}</div>${scoreChart(id, h)}<p class="gmsg">${t.msg} <a href="#scores">看全部成績</a></p></div>` : ''}
  ${ex.unit?.length > 1 ? `<h3>每個單元考幾分</h3><div class="bars" style="margin-bottom:24px">${ex.unit.map(u => { let r = 0, m = 0; ex.qs.forEach((q, i) => { if (!ex.refs[i].startsWith(`${id}@${u.key}:`)) return; m += pts(q); r += scoreQ(q, i, state[ex.key]) || 0; }); const v = r1(r / m * 100); return `<div class="bar"><span>${esc(unitName(u))}</span><span><i style="width:${Math.max(v, 2)}%;${v < 70 ? '' : 'background:var(--ok)'}"></i></span><span>${v} 分</span></div>`; }).join('')}</div>` : ''}
  <h3>${ex.unit ? '各個重點得分' : '各單元得分'}</h3>
  <div class="bars" style="margin-bottom:24px">${per.map(x => `<div class="bar"><span>${x.t}</span><span><i style="width:${Math.max(x.p * 100, 2)}%;${x.p < 0.7 ? '' : 'background:var(--ok)'}"></i></span><span>${x.r}/${x.n}</span></div>`).join('')}</div>
  <div class="row noprint" style="margin-bottom:10px"><button data-wrongonly="1">只看沒拿滿分的題目</button><button class="ghost" data-wrongonly="0">看全部詳解</button></div>`;
}

/* ---------- 紙本 ---------- */
function paper(s, box) {
  const all = papers(s.id), hasU = units(s.id).length > 0;
  const um = hasU && state._paper?.[s.id] === 'unit', si = um ? 'unit' : Math.min(+state._paper?.[s.id] || 0, all.length - 1);
  const ex = um ? unitExam(s.id, unitSel(s.id)) : all[si];
  let pchooser = all.length > 1 || hasU ? `<div class="row noprint picks" style="margin-bottom:16px">${all.map((x, i) => `<button class="${i === si ? '' : 'ghost'}" data-pp="${i}">模擬卷${'一二三四五六七八九'[i]}</button>`).join('')}${hasU ? `<button class="${um ? '' : 'ghost'}" data-pp="unit">選單元印</button>` : ''}</div>` : '';
  if (um) pchooser += `<div class="noprint" style="margin-bottom:18px">${unitBoxes(s.id, unitSel(s.id))}</div>`;
  const bindP = () => {
    if (um) bindUnits(box, s.id, () => { const y = scrollY; paper(s, box); scrollTo(0, y); });
    box.querySelectorAll('[data-pp]').forEach(b => b.onclick = () => { (state._paper ||= {})[s.id] = b.dataset.pp === 'unit' ? 'unit' : +b.dataset.pp; save(); paper(s, box); });
  };
  if (!ex) { box.innerHTML = `<section class="band"><div class="wrap paper">${pchooser}<p class="mute">請先勾選至少一個單元，就會出現試卷。</p></div></section>`; bindP(); return; }
  let body = `<div class="phead"><h2>${GRADES[grade]}${s.name}・${ex.title}</h2><p class="small">${esc(s.book || '')}・範圍：${esc(ex.set.scope || '')}・時間 ${ex.minutes} 分鐘・${ex.unit?.length > 1 ? `共 ${ex.qs.length} 題` : `滿分 ${totalOf(ex.qs)} 分`}</p>
    <p class="pname">班級：＿＿＿＿　座號：＿＿＿＿　姓名：＿＿＿＿＿＿＿＿　得分：＿＿＿＿</p></div>`;
  let lastP = null, lastS = null;
  ex.qs.forEach((q, i) => {
    const t = typ(q);
    if (q.section && q.section !== lastS) { body += `<h3 class="psect">${q.section}</h3>${q.sectionNote ? `<p class="small">${q.sectionNote}</p>` : ''}`; lastS = q.section; }
    if (q.sec0 && howText(q.sec0)) body += `<p class="small mute sectnote"><b>${howText(q.sec0)}</b></p>`;
    if (q.passage && q.passage !== lastP && ex.passages[q.passage]) { const p = ex.passages[q.passage]; body += `<div class="passage"><h4>${p.title || ''}</h4>${p.html || ''}</div>`; }
    lastP = q.passage || null;
    let b = '';
    if (t === 'single') b = `<div class="opts ${q.wide ? 'wide' : ''}">${q.options.map((o, k) => `<div class="opt"><span class="bub">${L[k]}</span><span>${o}</span></div>`).join('')}</div>`;
    else if (t === 'fill') b = `<div class="fills">${q.answer.map((_, j) => `<span class="pbox">${esc((q.blanks || [])[j] || (q.answer.length > 1 ? `(${j + 1})` : ''))}${longA(q.answer[j]) ? '＿'.repeat(24) : '＿＿＿＿＿＿'}</span>`).join('')}${q.unit && q.answer.length < 2 ? q.unit : ''}</div>`;
    else if (t === 'calc') b = `<div class="workbox"></div><div class="fills">${q.answer.map((_, j) => `<span class="pbox">${esc(((q.blanks || [])[j] || '答').replace(/([^＝=：])$/, '$1：'))}＿＿＿＿＿＿＿＿${q.answer.length < 2 ? q.unit || '' : ''}</span>`).join('')}</div>`;
    else if (t === 'open') b = '<div class="lines"><i></i><i></i><i></i><i></i></div>';
    const pre = t === 'tf' || t === 'single' ? '<span class="pparen">（　　）</span>' : '';
    body += `<div class="q pq t-${t}"${q.say != null ? ` data-say="${esc(q.say)}"` : ''}><div class="stem"><span class="no">${pre}${i + 1}.</span><div>${q.stem || ''}${q.noP ? '' : `<span class="small mute" style="white-space:nowrap">（${pts(q)} 分）</span>`}</div></div>${q.fig ? `<div class="fig">${figHTML(q.fig)}</div>` : ''}${b}</div>`;
  });
  const ans = `<div class="ans">${ex.qs.map((q, i) => typ(q) === 'open' ? `<p><b>${i + 1}.</b> 參考答案：${q.sample || ''}</p>` : `<p><b>${i + 1}. ${ansText(q)}</b> ${q.listen ? `<span class="small">【聽力稿】${esc(q.listen).replace(/\n/g, '　')}</span><br>` : ''}<span class="small">${q.explain || ''}</span></p>`).join('')}</div>`;
  box.innerHTML = `<section class="band"><div class="wrap paper">${pchooser}
    <div class="noprint row" style="margin-bottom:18px"><button id="pr">列印試卷</button><label class="row"><input type="checkbox" id="withAns" style="width:22px;height:22px"> 一起印答案與詳解</label></div>
    <p class="noprint small mute">選擇題的答案寫在題號前面的括號裡。${ex.qs.some(q => q.listen) ? '聽力題要請家人念：勾「一起印答案與詳解」，最後一頁有聽力稿。' : ''}如果按了沒反應，請用電腦瀏覽器開網站再列印。</p>
    ${body}
    <section id="ansbox" class="pagebreak" hidden><h2>答案與詳解</h2>${ans}</section>
  </div></section>`;
  const cb = box.querySelector('#withAns');
  cb.onchange = () => box.querySelector('#ansbox').hidden = !cb.checked;
  box.querySelector('#pr').onclick = () => { try { window.print(); } catch (e) {} };
  bindP();
}

/* ---------- modal ---------- */
function ask(text, yes) {
  const m = document.getElementById('modal');
  document.getElementById('modalText').textContent = text;
  m.hidden = false;
  document.getElementById('modalYes').onclick = () => { m.hidden = true; yes(); };
  document.getElementById('modalNo').onclick = () => { m.hidden = true; };
  document.getElementById('modalYes').focus();
}

/* ---------- router ---------- */
let lastSubj = null;
function route() {
  clearInterval(timerId); hush();
  const h = (location.hash || '#home').slice(1);
  const [id, view] = h.split('-');
  delete document.body.dataset.s;
  const navKey = ORDER.includes(id) ? id : h === 'home-cheer' ? 'settings' : ['wrong', 'scores', 'info', 'settings'].includes(id) ? id : 'home';
  document.querySelectorAll('#nav a, #tools a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + navKey));
  document.querySelectorAll('#nav a[data-s]').forEach(a => a.classList.toggle('dim', !subj(a.dataset.s)));
  if (ORDER.includes(id)) subject(id, ['notes', 'exam', 'print'].includes(view) ? view : '');
  else if (id === 'wrong') wrongBook();
  else if (id === 'scores') scoresPage();
  else if (id === 'info') info();
  else if (id === 'settings' || h === 'home-cheer') settingsPage();
  else home();
  scrollTo(0, 0);
  const now = ORDER.includes(id) && subj(id) ? id : null;
  if (now && now !== lastSubj && window.CHEER?.enter) CHEER.enter(NAMES[now]);
  lastSubj = now;
}

/* ---------- 英語發音：點英文就念出來 ---------- */
/* 從一段文字挑出可以念的英文句子（保留數字、逗號；中文、斜線、底線、換行會斷開） */
const EN_FRAG = /^(es|ies|oi|oy|ou|ow|ch|sh|sk|cil|ty|teen|er|(oi ?)+|\w+-\w+-\w+-?\w*)$/i;
function enRuns(s, lone) {
  const out = [], re = /[A-Za-z0-9$][A-Za-z0-9'’"“” ,;:.?!%$\-]*/g; let m;
  const push = (st, en) => {
    while (st < en && /[\s,;:.?!'’"“”\-]/.test(s[st])) st++;
    while (en > st && /[\s,;:'’"“”\-]/.test(s[en - 1])) en--;
    let t = s.slice(st, en);
    const num = t.match(/^([a-z]+(?:teen|ty))( \d+)$/i); if (num) { en -= num[2].length; t = num[1]; }   // fifty 50 → 只念一次
    const words = t.match(/[A-Za-z]+/g) || [];
    const ok = words.some(w => w.length > 1 && /[aeiouy]/i.test(w)) ? !EN_FRAG.test(t) : lone && /^(a|I)$/.test(t);
    if (ok) out.push({st, en, t});
  };
  while ((m = re.exec(s))) {
    const base = m.index, r = m[0]; let a = 0;
    for (let i = 0; i < r.length; i++) {
      const c = r[i], nx = r[i + 1];
      const sent = /[.?!]/.test(c) && (nx == null || /[\s"“”]/.test(nx)) && !/\b(Mr|Mrs|Ms|Dr)$/.test(r.slice(a, i));
      const colon = c === ':' && !(/\d/.test(r[i - 1] || '') && /\d/.test(nx || ''));
      if (sent || colon) { push(base + a, base + i + (sent ? 1 : 0)); a = i + 1; }
    }
    push(base + a, base + r.length);
  }
  return out;
}
let enVoice = null;
const pickVoice = () => {
  try {
    const vs = speechSynthesis.getVoices().filter(v => /^en[-_]/i.test(v.lang));
    enVoice = vs.find(v => /en[-_]US/i.test(v.lang) && /samantha|google us|zira|jenny|aria/i.test(v.name)) || vs.find(v => /en[-_]US/i.test(v.lang)) || vs[0] || null;
  } catch (e) {}
};
try { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; } catch (e) {}
let speaking = [];   // 留住參照，避免瀏覽器念到一半就回收
function speak(text, el) {
  let synth; try { synth = window.speechSynthesis; } catch (e) {}
  const parts = (Array.isArray(text) ? text : [text]).filter(Boolean);
  if (!synth || !parts.length) { if (el) el.title = '這個瀏覽器不能播放語音'; return; }
  synth.cancel();
  document.querySelectorAll('.say.on,.sayq.on,.osay.on').forEach(x => x.classList.remove('on'));
  if (el) el.classList.add('on');
  speaking = parts.map(t => {
    const u = new SpeechSynthesisUtterance(t.replace(/[’]/g, "'"));
    u.lang = 'en-US'; u.rate = 0.8; if (enVoice) u.voice = enVoice; return u;
  });
  if (el) speaking[speaking.length - 1].onend = () => el.classList.remove('on');
  speaking.forEach(u => synth.speak(u));
}
const SKIP = '.script,button,textarea,input,select,svg,script,style,.say,.sayq,.osay,.flag,.qt,.tag,.tag2,.no,.bub,.wmeta,.unit,.blank,[data-say]:not([data-say=""]) .stem';
/* 把元素裡的文字接起來，同時記住每個字在哪個節點；<u>、<b> 不會把單字切斷 */
function flatText(rootEl, skip = SKIP) {
  let s = ''; const map = [];
  const brk = () => { s += '\n'; map.push(null); };
  (function walk(n) {
    if (n.nodeType === 3) { for (let i = 0; i < n.length; i++) map.push([n, i]); s += n.data; return; }
    if (n.nodeType !== 1) return;
    if (n !== rootEl && n.matches(skip)) return brk();
    if (n.tagName === 'BR') return brk();
    const inl = getComputedStyle(n).display === 'inline';   // 分在不同格的字不會連成一句
    if (!inl) brk();
    [...n.childNodes].forEach(walk); if (!inl) brk();
  })(rootEl);
  return {s, map};
}
function sayify(rootEl) {
  if (!rootEl) return;
  const {s, map} = flatText(rootEl);
  enRuns(s).reverse().forEach(({st, en, t}) => {
    const a = map[st], b = map[en - 1]; if (!a || !b) return;
    const r = document.createRange(); r.setStart(a[0], a[1]); r.setEnd(b[0], b[1] + 1);
    const sp = document.createElement('span'); sp.className = 'say'; sp.tabIndex = 0; sp.setAttribute('role', 'button'); sp.title = '點一下聽發音'; sp.dataset.t = t;
    sp.append(r.extractContents()); r.insertNode(sp);
  });
  rootEl.querySelectorAll('u:empty,b:empty').forEach(x => x.remove());
  const qs = [...rootEl.querySelectorAll('.q,.wq')]; if (rootEl.matches('.q,.wq')) qs.push(rootEl);
  qs.forEach(q => {
    /* 選項旁的小喇叭：聽單一選項，不會選到答案 */
    const spell = q.dataset.say === '' && /拼/.test(q.querySelector('.stem')?.textContent || '');   // 選正確拼法的題目，選項不念（拼錯的字沒有標準讀音）
    if (!spell) q.querySelectorAll('button.opt').forEach(o => {
      if (o.querySelector('.osay') || !optText(o).length) return;
      const i = document.createElement('span'); i.className = 'osay noprint'; i.setAttribute('role', 'button'); i.setAttribute('aria-label', '聽這個選項'); i.title = '聽這個選項'; o.append(i);
    });
    if (q.querySelector(':scope > .sayq') || !readQuestion(q).length) return;
    const b = document.createElement('button'); b.type = 'button'; b.className = 'ghost sayq noprint'; b.textContent = q.dataset.say && !q.querySelector('.opts:not(.tfo)') ? (/[.?!]$/.test(q.dataset.say) ? '聽句子' : '聽單字') : '聽題目';
    q.querySelector('.stem')?.after(b);
  });
}
const READ_SKIP = 'svg,.qt,.no,.bub,.osay,.sayq,.blank,.small';
const optText = o => { const s = flatText(o, READ_SKIP).s; return /[\u4e00-\u9fff]/.test(s) ? [] : enRuns(s, true).map(r => r.t); };   // 中文選項不念
/* 「聽題目」要念的內容：拼字題念整個單字，其他題念題目再念選項 */
function readQuestion(q) {
  if (q.dataset.say != null) return q.dataset.say ? [q.dataset.say] : [];   // say: '' ＝ 中文題，不放按鈕
  const stem = q.querySelector('.stem'), parts = stem ? enRuns(flatText(stem, READ_SKIP).s, true).map(r => r.t) : [];
  q.querySelectorAll('.opts:not(.tfo) .opt').forEach((o, k) => { const t = optText(o); if (t.length) parts.push(L[k] + '.', ...t); });
  return parts;
}
document.addEventListener('click', e => {
  const s = e.target.closest('.say'); if (s) { e.preventDefault(); e.stopPropagation(); speak(s.dataset.t, s); return; }
  const o = e.target.closest('.osay'); if (o) { e.preventDefault(); e.stopPropagation(); speak(optText(o.closest('.opt')), o); return; }
  const b = e.target.closest('.sayq'); if (b) { e.stopPropagation(); speak(readQuestion(b.closest('.q,.wq')), b); }
}, true);
document.addEventListener('keydown', e => { const s = e.target.closest?.('.say'); if (s && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); speak(s.dataset.t, s); } });
let sayTimer = null;
new MutationObserver(() => {
  clearTimeout(sayTimer);
  sayTimer = setTimeout(() => {
    if (document.body.dataset.s === 'english') sayify(app);
    else app.querySelectorAll('.wq[data-s="english"]').forEach(sayify);
  }, 30);
}).observe(app, {childList:true, subtree:true});

const topEl = document.querySelector('.top');
const setTop = () => document.documentElement.style.setProperty('--toph', topEl.offsetHeight + 'px');
if (window.ResizeObserver) new ResizeObserver(setTop).observe(topEl); else setTop();

function start(data) {
  root = Object.keys(data || {}).length ? data : load();
  useGrade(root.grade || G0);
  window.claude?.hot?.snapshot?.(() => root);
  const sel = document.getElementById('gradeSel');
  if (sel) sel.onchange = () => setGrade(+sel.value);
  addEventListener('hashchange', route);
  bindFlags();
  route();
}
/* ---------- 自動更新：瀏覽器可能沿用暫存的舊首頁，發現新版就換成新版 ---------- */
const verOf = t => (String(t).match(/app\.js\?v=(\d+)/) || [])[1] || '';
const myVer = verOf([...document.scripts].map(x => x.src).join(' '));
let verAt = 0;
async function checkNew(first) {
  if (!myVer || !/^http/.test(location.protocol) || Date.now() - verAt < 60000) return;
  verAt = Date.now();
  try {
    const r = await fetch(location.pathname + location.search, {cache:'reload'});   // 順便把暫存的首頁換新
    const v = r.ok ? verOf(await r.text()) : '';
    if (!v || +v <= +myVer || document.querySelector('.newver')) return;
    let tried = null; try { tried = sessionStorage.getItem('junior7-ver'); sessionStorage.setItem('junior7-ver', v); } catch (e) { tried = v; }
    if (first && tried !== v) { location.reload(); return; }                        // 剛打開就換新版；同一版只自動試一次
    const b = document.createElement('div'); b.className = 'newver'; b.setAttribute('role', 'status');
    b.innerHTML = '<span>網站有新版本，作答紀錄會保留。</span><button type="button">更新</button>';
    b.querySelector('button').onclick = () => location.reload();
    document.body.prepend(b);
  } catch (e) {}
}
checkNew(true);
document.addEventListener('visibilitychange', () => { if (!document.hidden) checkNew(false); });

window.JUNIOR = {qHTML, notesOf, fillRes, figHTML, scoreQ, grade:grade_, exams, papers, units, unitExam, norm, blankRes, setGrade, enRuns, readQuestion, trend, histOf, get state() { return state; }};
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {});
}
