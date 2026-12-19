/* 英語科插圖庫：統一畫風（圓角、深色描邊、柔和陰影與亮面）。
   物件顏色固定（像真的東西），背景與文字用 CSS 變數，深色模式也好看。
   不使用 id（同一張圖會在頁面上重複出現）。 */
(function () {
  const O = '#3b3346';               // 描邊
  const svg = (w, h, body, label) =>
    `<svg viewBox='0 0 ${w} ${h}' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='${label || ''}' stroke-linejoin='round' stroke-linecap='round' font-family='inherit'>${body}</svg>`;
  const g = (x, y, body, extra = '') => `<g transform='translate(${x} ${y})${extra}'>${body}</g>`;
  const shadow = (cx, cy, rx, ry = 4) => `<ellipse cx='${cx}' cy='${cy}' rx='${rx}' ry='${ry}' fill='#000' opacity='.12'/>`;
  const tw = (t, fs = 14) => [...t.replace(/<[^>]+>/g, '')].reduce((s, c) => s + (/[\u3000-\u9fff\uff00-\uffef]/.test(c) ? fs : /[A-Z]/.test(c) ? fs * .66 : /[ilj.,'’ ]/.test(c) ? fs * .32 : fs * .56), 0);
  /* 文字 */
  const text = (x, y, t, o = {}) => `<text x='${x}' y='${y}' text-anchor='${o.a || 'middle'}' font-size='${o.fs || 14}' font-weight='${o.fw || 400}' fill='${o.c || 'var(--ink)'}'${o.ls ? ` letter-spacing='${o.ls}'` : ''}>${t}</text>`;
  /* 標籤膠囊 */
  const tag = (x, y, t, o = {}) => {
    const fs = o.fs || 14, w = Math.round(tw(t, fs) + 18), h = fs + 10;
    return `<g><rect x='${x - w / 2}' y='${y - h / 2}' width='${w}' height='${h}' rx='${h / 2}' fill='${o.bg || 'var(--il-tag)'}' stroke='${o.st || 'var(--il-tagline)'}' stroke-width='1.5'/>${text(x, y + fs * .36, t, {fs, fw: o.fw || 700, c: o.c})}</g>`;
  };
  /* 對話框 */
  const bubble = (x, y, w, h, t, o = {}) => {
    const fill = o.fill || 'var(--bluesoft)', st = o.st || 'var(--blue)';
    let tail = '';
    if (o.tail === 'left') tail = `<path d='M${x + 2} ${y + h * .45} L${x - 12} ${y + h * .62} L${x + 2} ${y + h * .72}' fill='${fill}' stroke='${st}' stroke-width='2'/><line x1='${x + 1.5}' y1='${y + h * .47}' x2='${x + 1.5}' y2='${y + h * .7}' stroke='${fill}' stroke-width='3'/>`;
    if (o.tail === 'right') tail = `<path d='M${x + w - 2} ${y + h * .45} L${x + w + 12} ${y + h * .62} L${x + w - 2} ${y + h * .72}' fill='${fill}' stroke='${st}' stroke-width='2'/><line x1='${x + w - 1.5}' y1='${y + h * .47}' x2='${x + w - 1.5}' y2='${y + h * .7}' stroke='${fill}' stroke-width='3'/>`;
    return `<g><rect x='${x}' y='${y}' width='${w}' height='${h}' rx='${Math.min(16, h / 2)}' fill='${fill}' stroke='${st}' stroke-width='2'/>${tail}${t ? text(o.tx != null ? o.tx : x + w / 2, y + h / 2 + (o.fs || 15) * .36, t, {fs: o.fs || 15, fw: o.fw || 700, a: o.a}) : ''}</g>`;
  };
  /* 小朋友頭像（原創、通用） */
  const kid = (cx, cy, kind = 'a', r = 22) => {
    const skin = '#ffd9bd', hair = kind === 'a' ? '#4a3426' : '#2d2a3a';
    const hairPath = kind === 'a'
      ? `<circle cx='${cx - r * .95}' cy='${cy - r * .05}' r='${r * .32}' fill='${hair}' stroke='${O}' stroke-width='1.5'/><circle cx='${cx + r * .95}' cy='${cy - r * .05}' r='${r * .32}' fill='${hair}' stroke='${O}' stroke-width='1.5'/>`
      : '';
    const top = kind === 'a'
      ? `<path d='M${cx - r} ${cy - r * .05} Q${cx - r} ${cy - r * 1.08} ${cx} ${cy - r * 1.05} Q${cx + r} ${cy - r * 1.08} ${cx + r} ${cy - r * .05} Q${cx + r * .4} ${cy - r * .62} ${cx - r * .1} ${cy - r * .5} Q${cx - r * .6} ${cy - r * .42} ${cx - r} ${cy - r * .05}Z' fill='${hair}' stroke='${O}' stroke-width='1.5'/>`
      : `<path d='M${cx - r * 1.02} ${cy - r * .1} Q${cx - r * 1.05} ${cy - r * 1.1} ${cx} ${cy - r * 1.08} Q${cx + r * 1.05} ${cy - r * 1.1} ${cx + r * 1.02} ${cy - r * .1} L${cx + r * .7} ${cy - r * .5} L${cx + r * .35} ${cy - r * .38} L${cx} ${cy - r * .55} L${cx - r * .4} ${cy - r * .4} L${cx - r * .75} ${cy - r * .52}Z' fill='${hair}' stroke='${O}' stroke-width='1.5'/>`;
    return `<g>${hairPath}<circle cx='${cx}' cy='${cy}' r='${r}' fill='${skin}' stroke='${O}' stroke-width='2'/>${top}`
      + `<circle cx='${cx - r * .36}' cy='${cy + r * .08}' r='${r * .1}' fill='${O}'/><circle cx='${cx + r * .36}' cy='${cy + r * .08}' r='${r * .1}' fill='${O}'/>`
      + `<circle cx='${cx - r * .58}' cy='${cy + r * .38}' r='${r * .14}' fill='#ff8fa3' opacity='.6'/><circle cx='${cx + r * .58}' cy='${cy + r * .38}' r='${r * .14}' fill='#ff8fa3' opacity='.6'/>`
      + `<path d='M${cx - r * .28} ${cy + r * .4} Q${cx} ${cy + r * .66} ${cx + r * .28} ${cy + r * .4}' fill='none' stroke='${O}' stroke-width='2'/></g>`;
  };
  const badge = (cx, cy, ok) => ok
    ? `<g><circle cx='${cx}' cy='${cy}' r='11' fill='#2e9b5a'/><path d='M${cx - 5} ${cy} l3.5 4 l6.5 -8' fill='none' stroke='#fff' stroke-width='2.6'/></g>`
    : `<g><circle cx='${cx}' cy='${cy}' r='11' fill='#d94a5c'/><path d='M${cx - 4.5} ${cy - 4.5} l9 9 M${cx + 4.5} ${cy - 4.5} l-9 9' stroke='#fff' stroke-width='2.6'/></g>`;

  /* ---------- 文具 ---------- */
  const pencil = (len = 90) => `<g>
    <rect x='0' y='0' width='13' height='12' rx='3' fill='#f59bb0' stroke='${O}' stroke-width='1.6'/>
    <rect x='11' y='0' width='9' height='12' fill='#c7ccd6' stroke='${O}' stroke-width='1.6'/><line x1='14' y1='0' x2='14' y2='12' stroke='${O}' stroke-width='1'/><line x1='17' y1='0' x2='17' y2='12' stroke='${O}' stroke-width='1'/>
    <polygon points='${len - 20},0 ${len},6 ${len - 20},12' fill='#f2d2a2' stroke='${O}' stroke-width='1.6'/>
    <polygon points='${len - 7},3.9 ${len},6 ${len - 7},8.1' fill='${O}'/>
    <rect x='20' y='0' width='${len - 40}' height='12' fill='#ffc62b' stroke='${O}' stroke-width='1.6'/>
    <rect x='21' y='1.5' width='${Math.max(0, len - 42)}' height='3' fill='#ffe17a'/><line x1='20' y1='8' x2='${len - 20}' y2='8' stroke='#e0a400' stroke-width='1'/></g>`;
  const pen = (len = 92) => `<g>
    <polygon points='0,6 10,2 10,10' fill='#c7ccd6' stroke='${O}' stroke-width='1.6'/><circle cx='1.5' cy='6' r='1.4' fill='${O}'/>
    <rect x='10' y='1' width='${len - 40}' height='10' rx='2' fill='#3f7de0' stroke='${O}' stroke-width='1.6'/>
    <rect x='12' y='2.5' width='${len - 44}' height='2.5' rx='1' fill='#8fb6f5'/>
    <rect x='${len - 32}' y='0' width='30' height='12' rx='4' fill='#1f4fa3' stroke='${O}' stroke-width='1.6'/>
    <path d='M${len - 26} 0 v-4 h20 v4' fill='none' stroke='${O}' stroke-width='1.6'/></g>`;
  const eraser = (w = 44, h = 24) => `<g>
    <rect x='0' y='0' width='${w}' height='${h}' rx='5' fill='#f7a8b8' stroke='${O}' stroke-width='1.8'/>
    <rect x='${w * .42}' y='0' width='${w * .58}' height='${h}' fill='#4f8fe8' stroke='${O}' stroke-width='1.8'/>
    <rect x='${w * .42 + 3}' y='${h * .38}' width='${w * .58 - 6}' height='${h * .24}' fill='#fff' opacity='.85'/>
    <rect x='3' y='3' width='${w * .3}' height='4' rx='2' fill='#fff' opacity='.5'/></g>`;
  const ruler = (len = 100, h = 16, marks = true) => {
    let t = `<rect x='0' y='0' width='${len}' height='${h}' rx='2' fill='#ffd96a' stroke='${O}' stroke-width='1.6'/><rect x='2' y='${h - 4}' width='${len - 4}' height='2' fill='#fff' opacity='.5'/>`;
    for (let i = 1; i < 10; i++) { const x = (len / 10) * i; t += `<line x1='${x}' y1='0' x2='${x}' y2='${i % 5 ? h * .32 : h * .55}' stroke='${O}' stroke-width='1.2'/>`; }
    return `<g>${t}</g>`;
  };
  const marker = (len = 86) => `<g>
    <polygon points='0,6 8,2 8,10' fill='#2e9b5a' stroke='${O}' stroke-width='1.6'/>
    <rect x='8' y='0' width='26' height='12' rx='3' fill='#1f7a45' stroke='${O}' stroke-width='1.6'/>
    <rect x='32' y='-1' width='${len - 32}' height='14' rx='4' fill='#3fbf73' stroke='${O}' stroke-width='1.6'/>
    <rect x='${32 + (len - 32) * .3}' y='-1' width='${(len - 32) * .4}' height='14' fill='#fff' stroke='${O}' stroke-width='1.2'/>
    <rect x='35' y='1.5' width='${len - 38}' height='2.5' rx='1' fill='#fff' opacity='.45'/></g>`;
  const bookStand = (w = 46, h = 58, c = '#e2574c') => `<g>
    <rect x='4' y='3' width='${w - 4}' height='${h - 3}' rx='3' fill='#fff8ec' stroke='${O}' stroke-width='1.6'/>
    <rect x='0' y='0' width='${w - 4}' height='${h - 2}' rx='3' fill='${c}' stroke='${O}' stroke-width='1.8'/>
    <rect x='0' y='0' width='8' height='${h - 2}' rx='3' fill='#000' opacity='.18'/>
    <rect x='14' y='${h * .22}' width='${w - 26}' height='${h * .2}' rx='2' fill='#fff' opacity='.9'/>
    <line x1='17' y1='${h * .32}' x2='${w - 15}' y2='${h * .32}' stroke='${c}' stroke-width='2'/></g>`;
  const bookFlat = (w = 56, h = 14, c = '#e2574c') => `<g>
    <rect x='0' y='0' width='${w}' height='${h}' rx='3' fill='${c}' stroke='${O}' stroke-width='1.8'/>
    <rect x='4' y='${h * .3}' width='${w - 4}' height='${h * .45}' fill='#fff8ec' stroke='${O}' stroke-width='1.2'/>
    <line x1='8' y1='${h * .5}' x2='${w - 2}' y2='${h * .5}' stroke='#d8cbb3' stroke-width='1'/>
    <rect x='0' y='0' width='6' height='${h}' rx='2' fill='#000' opacity='.15'/></g>`;

  /* ---------- 家具 ---------- */
  const desk = (w, legH) => `<g>
    <rect x='10' y='14' width='10' height='${legH}' fill='#a86d3c' stroke='${O}' stroke-width='1.8'/>
    <rect x='${w - 20}' y='14' width='10' height='${legH}' fill='#a86d3c' stroke='${O}' stroke-width='1.8'/>
    <rect x='16' y='12' width='${w - 32}' height='20' fill='#c98a4f' stroke='${O}' stroke-width='1.8'/>
    <rect x='${w / 2 - 14}' y='19' width='28' height='5' rx='2.5' fill='#7d4d26'/>
    <rect x='0' y='0' width='${w}' height='14' rx='3' fill='#e0a668' stroke='${O}' stroke-width='2'/>
    <rect x='4' y='3' width='${w - 8}' height='3' rx='1.5' fill='#fff' opacity='.35'/></g>`;
  /* 側面椅子，座面左緣在 x=0，座面頂端 y=0，椅背在右側 */
  const chair = (w, legH, backH) => `<g>
    <rect x='4' y='8' width='7' height='${legH - 8}' fill='#8a94a6' stroke='${O}' stroke-width='1.6'/>
    <rect x='${w - 12}' y='8' width='7' height='${legH - 8}' fill='#8a94a6' stroke='${O}' stroke-width='1.6'/>
    <rect x='${w - 12}' y='${-backH}' width='7' height='${backH + 4}' fill='#8a94a6' stroke='${O}' stroke-width='1.6'/>
    <rect x='${w - 18}' y='${-backH + 4}' width='18' height='${backH * .55}' rx='6' fill='#45b07a' stroke='${O}' stroke-width='1.8'/>
    <rect x='${w - 15}' y='${-backH + 8}' width='4' height='${backH * .55 - 10}' rx='2' fill='#fff' opacity='.35'/>
    <rect x='0' y='0' width='${w}' height='10' rx='4' fill='#45b07a' stroke='${O}' stroke-width='1.8'/>
    <rect x='4' y='2' width='${w - 24}' height='3' rx='1.5' fill='#fff' opacity='.35'/></g>`;
  /* 開口紙箱：回傳 [後半部, 前半部]，中間可以塞東西 */
  const boxParts = (w, h) => {
    const back = `<g><polygon points='0,0 ${w},0 ${w - 8},-10 8,-10' fill='#9c6a38' stroke='${O}' stroke-width='1.6'/>
      <polygon points='8,-10 -6,-22 0,0' fill='#e2b07a' stroke='${O}' stroke-width='1.6'/><polygon points='${w - 8},-10 ${w + 6},-22 ${w},0' fill='#e2b07a' stroke='${O}' stroke-width='1.6'/></g>`;
    const front = `<g><rect x='0' y='0' width='${w}' height='${h}' fill='#d99a5b' stroke='${O}' stroke-width='1.8'/>
      <rect x='${w / 2 - 6}' y='0' width='12' height='${h * .45}' fill='#f2cf9c' opacity='.9'/><rect x='3' y='3' width='${w - 6}' height='3' fill='#fff' opacity='.25'/></g>`;
    return [back, front];
  };
  const boxClosed = (w, h) => `<g><polygon points='0,0 ${w},0 ${w - 8},-10 8,-10' fill='#e2b07a' stroke='${O}' stroke-width='1.6'/><line x1='${w / 2}' y1='0' x2='${w / 2}' y2='-10' stroke='${O}' stroke-width='1.2'/>
      <rect x='0' y='0' width='${w}' height='${h}' fill='#d99a5b' stroke='${O}' stroke-width='1.8'/><rect x='${w / 2 - 6}' y='0' width='12' height='${h * .45}' fill='#f2cf9c'/></g>`;
  const ball = (cx, cy, r = 12) => `<g><circle cx='${cx}' cy='${cy}' r='${r}' fill='#e84a5f' stroke='${O}' stroke-width='1.8'/><path d='M${cx - r} ${cy} Q${cx} ${cy + r * .6} ${cx + r} ${cy}' fill='none' stroke='#fff' stroke-width='1.6' opacity='.8'/><circle cx='${cx - r * .38}' cy='${cy - r * .4}' r='${r * .22}' fill='#fff' opacity='.6'/></g>`;

  /* ---------- 時鐘 ---------- */
  const clock = (cx, cy, r, h, m) => {
    let t = `<circle cx='${cx}' cy='${cy + 3}' r='${r}' fill='#000' opacity='.12'/><circle cx='${cx}' cy='${cy}' r='${r}' fill='#ff9a62' stroke='${O}' stroke-width='2.2'/><circle cx='${cx}' cy='${cy}' r='${r - 6}' fill='#fffdf6' stroke='${O}' stroke-width='1.6'/>`;
    for (let i = 0; i < 60; i++) {
      const a = i * 6 * Math.PI / 180, big = i % 5 === 0, r1 = r - 8, r2 = r1 - (big ? 6 : 2.5);
      t += `<line x1='${(cx + r1 * Math.sin(a)).toFixed(1)}' y1='${(cy - r1 * Math.cos(a)).toFixed(1)}' x2='${(cx + r2 * Math.sin(a)).toFixed(1)}' y2='${(cy - r2 * Math.cos(a)).toFixed(1)}' stroke='${O}' stroke-width='${big ? 2 : 1}'/>`;
    }
    const fs = Math.max(10, Math.round(r * .2));
    for (let n = 1; n <= 12; n++) {
      const a = n * 30 * Math.PI / 180, rr = r - 17 - fs * .72;
      t += `<text x='${(cx + rr * Math.sin(a)).toFixed(1)}' y='${(cy - rr * Math.cos(a) + fs * .36).toFixed(1)}' text-anchor='middle' font-size='${fs}' font-weight='700' fill='${O}'>${n}</text>`;
    }
    const hand = (deg, len, wid, col) => { const a = deg * Math.PI / 180; return `<line x1='${cx - 6 * Math.sin(a)}' y1='${cy + 6 * Math.cos(a)}' x2='${(cx + len * Math.sin(a)).toFixed(1)}' y2='${(cy - len * Math.cos(a)).toFixed(1)}' stroke='${col}' stroke-width='${wid}'/>`; };
    t += hand(((h % 12) + m / 60) * 30, r * .48, 5.5, O) + hand(m * 6, r * .74, 3.5, '#2f6fd6');
    t += `<circle cx='${cx}' cy='${cy}' r='4.5' fill='#e84a5f' stroke='${O}' stroke-width='1.4'/>`;
    return `<g>${t}</g>`;
  };

  /* ---------- 天氣 ---------- */
  const sun = (cx, cy, r = 14) => { let t = ''; for (let i = 0; i < 8; i++) { const a = i * 45 * Math.PI / 180; t += `<line x1='${(cx + (r + 4) * Math.cos(a)).toFixed(1)}' y1='${(cy + (r + 4) * Math.sin(a)).toFixed(1)}' x2='${(cx + (r + 10) * Math.cos(a)).toFixed(1)}' y2='${(cy + (r + 10) * Math.sin(a)).toFixed(1)}' stroke='#f2a900' stroke-width='3'/>`; } return `<g>${t}<circle cx='${cx}' cy='${cy}' r='${r}' fill='#ffc83d' stroke='${O}' stroke-width='1.8'/><circle cx='${cx - r * .35}' cy='${cy - r * .35}' r='${r * .25}' fill='#fff' opacity='.5'/></g>`; };
  const cloud = (cx, cy, s = 1, c = '#e6ecf4') => `<path d='M${cx - 24 * s} ${cy + 10 * s} a${10 * s} ${10 * s} 0 0 1 ${2 * s} ${-19 * s} a${13 * s} ${13 * s} 0 0 1 ${24 * s} ${-6 * s} a${11 * s} ${11 * s} 0 0 1 ${20 * s} ${8 * s} a${8.5 * s} ${8.5 * s} 0 0 1 ${2 * s} ${17 * s} Z' fill='${c}' stroke='${O}' stroke-width='1.8'/>`;
  const rain = (cx, cy) => cloud(cx, cy - 6, 1, '#b8c4d4') + [-14, 0, 14].map(d => `<path d='M${cx + d} ${cy + 10} q-3 6 0 8 q3 -2 0 -8z' fill='#4f8fe8' stroke='${O}' stroke-width='1.2'/>`).join('');
  const wind = (cx, cy) => `<g fill='none' stroke='#6c9bd2' stroke-width='3'><path d='M${cx - 26} ${cy - 8} h30 a7 7 0 1 0 -7 -7'/><path d='M${cx - 26} ${cy + 2} h40 a7 7 0 1 1 -7 7'/><path d='M${cx - 20} ${cy + 12} h18'/></g><path d='M${cx + 16} ${cy - 18} q8 -2 10 6 q-8 3 -10 -6z' fill='#6cc58a' stroke='${O}' stroke-width='1.2'/>`;

  /* ---------- 食物與容器（六年級用） ---------- */
  const apple = (cx, cy, r = 20) => `<g><path d='M${cx} ${cy - r * .7} C${cx - r * .4} ${cy - r * 1.05} ${cx - r * 1.1} ${cy - r * .9} ${cx - r * 1.05} ${cy - r * .05} C${cx - r} ${cy + r * .8} ${cx - r * .4} ${cy + r * 1.05} ${cx} ${cy + r * .85} C${cx + r * .4} ${cy + r * 1.05} ${cx + r} ${cy + r * .8} ${cx + r * 1.05} ${cy - r * .05} C${cx + r * 1.1} ${cy - r * .9} ${cx + r * .4} ${cy - r * 1.05} ${cx} ${cy - r * .7}Z' fill='#e8434f' stroke='${O}' stroke-width='1.8'/>`
    + `<path d='M${cx} ${cy - r * .7} q1 -${r * .4} ${r * .2} -${r * .55}' fill='none' stroke='#6b4423' stroke-width='2.4'/><path d='M${cx + r * .15} ${cy - r * .95} q${r * .5} -${r * .35} ${r * .75} -${r * .05} q-${r * .45} ${r * .3} -${r * .75} ${r * .05}z' fill='#4caf50' stroke='${O}' stroke-width='1.2'/>`
    + `<ellipse cx='${cx - r * .5}' cy='${cy - r * .25}' rx='${r * .16}' ry='${r * .3}' fill='#fff' opacity='.5' transform='rotate(20 ${cx - r * .5} ${cy - r * .25})'/></g>`;
  const egg = (cx, cy, s = 1) => `<g><path d='M${cx} ${cy - 13 * s} C${cx + 10 * s} ${cy - 13 * s} ${cx + 11 * s} ${cy + 10 * s} ${cx} ${cy + 10 * s} C${cx - 11 * s} ${cy + 10 * s} ${cx - 10 * s} ${cy - 13 * s} ${cx} ${cy - 13 * s}Z' fill='#fff5e1' stroke='${O}' stroke-width='1.6'/><ellipse cx='${cx - 3 * s}' cy='${cy - 4 * s}' rx='${2 * s}' ry='${3.5 * s}' fill='#fff'/></g>`;
  const bottle = (x, y, c = '#a8d8ff', h = 64) => `<g><rect x='${x + 10}' y='${y}' width='14' height='9' rx='2' fill='#2f6fd6' stroke='${O}' stroke-width='1.6'/><path d='M${x + 12} ${y + 9} h10 v6 q12 6 12 18 v${h - 36} q0 6 -6 6 h-22 q-6 0 -6 -6 v${-(h - 36)} q0 -12 12 -18z' fill='${c}' stroke='${O}' stroke-width='1.8'/><rect x='${x + 2}' y='${y + h * .5}' width='30' height='${h * .22}' fill='#fff' opacity='.9'/><rect x='${x + 5}' y='${y + 26}' width='4' height='${h * .25}' rx='2' fill='#fff' opacity='.6'/></g>`;
  const glass = (x, y, c = '#ffb347') => `<g><path d='M${x} ${y} h36 l-4 52 q0 4 -4 4 h-20 q-4 0 -4 -4z' fill='#eef6ff' stroke='${O}' stroke-width='1.8'/><path d='M${x + 2.2} ${y + 14} h31.6 l-3 38 q0 3 -3 3 h-19.6 q-3 0 -3 -3z' fill='${c}'/><path d='M${x} ${y} h36 l-4 52 q0 4 -4 4 h-20 q-4 0 -4 -4z' fill='none' stroke='${O}' stroke-width='1.8'/><rect x='${x + 6}' y='${y + 6}' width='4' height='40' rx='2' fill='#fff' opacity='.6'/></g>`;
  const bowl = (cx, y, fill = '#fffdf6', bump = true) => `<g>${bump ? `<path d='M${cx - 30} ${y} q4 -16 16 -14 q6 -10 14 -6 q8 -6 14 4 q14 0 16 16z' fill='${fill}' stroke='${O}' stroke-width='1.6'/>` : ''}<path d='M${cx - 34} ${y} h68 q-2 30 -34 30 q-32 0 -34 -30z' fill='#5aa9e6' stroke='${O}' stroke-width='1.8'/><path d='M${cx - 30} ${y + 8} h60' stroke='#fff' stroke-width='2' opacity='.7'/><rect x='${cx - 12}' y='${y + 28}' width='24' height='5' rx='2' fill='#3d86c6' stroke='${O}' stroke-width='1.4'/></g>`;
  const cup = (x, y) => `<g><path d='M${x + 32} ${y + 8} q14 0 14 12 q0 12 -14 12' fill='none' stroke='${O}' stroke-width='4'/><path d='M${x + 32} ${y + 8} q14 0 14 12 q0 12 -14 12' fill='none' stroke='#f5f5f5' stroke-width='1.6'/><path d='M${x} ${y} h34 v26 q0 12 -12 12 h-10 q-12 0 -12 -12z' fill='#f5f5f5' stroke='${O}' stroke-width='1.8'/><rect x='${x + 2}' y='${y + 2}' width='30' height='6' fill='#b5651d' opacity='.85'/><rect x='${x - 6}' y='${y + 37}' width='46' height='5' rx='2.5' fill='#e8e8e8' stroke='${O}' stroke-width='1.4'/><path d='M${x + 10} ${y - 6} q-4 -6 0 -12 M${x + 20} ${y - 6} q-4 -6 0 -12' fill='none' stroke='var(--mute)' stroke-width='1.6'/></g>`;
  const carton = (x, y) => `<g><polygon points='${x},${y + 14} ${x + 14},${y} ${x + 28},${y} ${x + 42},${y + 14}' fill='#ffffff' stroke='${O}' stroke-width='1.6'/><rect x='${x}' y='${y + 14}' width='42' height='50' rx='2' fill='#ffffff' stroke='${O}' stroke-width='1.8'/><rect x='${x}' y='${y + 26}' width='42' height='18' fill='#4f8fe8'/><text x='${x + 21}' y='${y + 39}' text-anchor='middle' font-size='11' font-weight='700' fill='#fff'>MILK</text></g>`;
  const priceTag = (x, y, t) => `<g><path d='M${x} ${y + 12} l12 -12 h44 q4 0 4 4 v16 q0 4 -4 4 h-44z' fill='#ffd24d' stroke='${O}' stroke-width='1.6'/><circle cx='${x + 10}' cy='${y + 12}' r='2.5' fill='#fff' stroke='${O}'/>${text(x + 36, y + 17, t, {fs: 13, fw: 700, c: O})}</g>`;
  const coin = (cx, cy, r = 16) => `<g><circle cx='${cx}' cy='${cy}' r='${r}' fill='#ffc83d' stroke='${O}' stroke-width='1.8'/><circle cx='${cx}' cy='${cy}' r='${r - 5}' fill='none' stroke='#d79a00' stroke-width='1.5'/>${text(cx, cy + 4.5, '$', {fs: 13, fw: 900, c: '#a86d00'})}</g>`;
  const toyCar = (x, y) => `<g><path d='M${x} ${y + 18} v-8 q0 -4 4 -4 h8 l8 -9 h18 l8 9 h6 q4 0 4 4 v8z' fill='#e84a5f' stroke='${O}' stroke-width='1.8'/><path d='M${x + 16} ${y + 5} l6 -6 h7 v6z M${x + 33} ${y + 5} v-6 h6 l5 6z' fill='#cfe8ff' stroke='${O}' stroke-width='1.2'/><circle cx='${x + 12}' cy='${y + 19}' r='6' fill='${O}'/><circle cx='${x + 44}' cy='${y + 19}' r='6' fill='${O}'/><circle cx='${x + 12}' cy='${y + 19}' r='2' fill='#ccc'/><circle cx='${x + 44}' cy='${y + 19}' r='2' fill='#ccc'/></g>`;
  const cow = (cx, cy) => `<g><ellipse cx='${cx}' cy='${cy + 6}' rx='26' ry='16' fill='#fff' stroke='${O}' stroke-width='1.8'/><path d='M${cx - 10} ${cy - 8} q8 6 4 16 q-10 2 -12 -8z' fill='${O}'/><path d='M${cx + 8} ${cy + 6} q10 -4 12 6 q-6 8 -12 2z' fill='${O}'/>`
    + `<rect x='${cx - 18}' y='${cy + 16}' width='6' height='12' fill='#fff' stroke='${O}' stroke-width='1.4'/><rect x='${cx + 12}' y='${cy + 16}' width='6' height='12' fill='#fff' stroke='${O}' stroke-width='1.4'/>`
    + `<ellipse cx='${cx - 30}' cy='${cy - 4}' rx='12' ry='11' fill='#fff' stroke='${O}' stroke-width='1.8'/><ellipse cx='${cx - 34}' cy='${cy + 3}' rx='9' ry='6' fill='#ffb7c5' stroke='${O}' stroke-width='1.4'/><circle cx='${cx - 37}' cy='${cy + 3}' r='1.3' fill='${O}'/><circle cx='${cx - 31}' cy='${cy + 3}' r='1.3' fill='${O}'/><circle cx='${cx - 28}' cy='${cy - 7}' r='1.8' fill='${O}'/>`
    + `<path d='M${cx - 26} ${cy - 14} l3 -6 M${cx - 34} ${cy - 14} l-3 -6' stroke='#c9a46a' stroke-width='3'/></g>`;

  window.ART = {svg, g, text, tag, bubble, kid, badge, shadow, pencil, pen, eraser, ruler, marker, bookStand, bookFlat, desk, chair, boxParts, boxClosed, ball, clock, sun, cloud, rain, wind, apple, egg, bottle, glass, bowl, cup, carton, priceTag, coin, toyCar, cow, O, tw};
})();
