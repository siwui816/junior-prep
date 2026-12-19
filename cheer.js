/* 我的加油卡：名字和照片只存在這台裝置（localStorage），不會上傳到網站。 */
(function () {
  const KEY = 'junior7-cheer';
  const MAXP = 20;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const get = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  const put = c => { try { localStorage.setItem(KEY, JSON.stringify(c)); return true; } catch (e) { return false; } };

  /* 原創插圖：比愛心的手，愛心往外飛 */
  const hand = cls => `<svg class="${cls}" viewBox="0 0 120 120" aria-hidden="true">
    <g class="flyhearts">
      <path class="h1" d="M60 30c-4-8-16-6-16 3 0 7 9 12 16 18 7-6 16-11 16-18 0-9-12-11-16-3z" style="fill:var(--red)"/>
      <path class="h2" d="M88 14c-2-4-8-3-8 1.5 0 3.5 4.5 6 8 9 3.5-3 8-5.5 8-9 0-4.5-6-5.5-8-1.5z" style="fill:var(--red)"/>
      <path class="h3" d="M30 12c-2-4-8-3-8 1.5 0 3.5 4.5 6 8 9 3.5-3 8-5.5 8-9 0-4.5-6-5.5-8-1.5z" style="fill:var(--red)"/>
    </g>
    <g style="stroke:var(--ink);stroke-width:3;stroke-linejoin:round;stroke-linecap:round">
      <rect x="38" y="74" width="44" height="38" rx="14" style="fill:var(--yellowsoft)"/>
      <path d="M44 84h30M44 94h30M44 104h28" style="fill:none;stroke-width:2"/>
      <path d="M50 76 L58 52 q3-6 8-3 l-4 27" style="fill:var(--yellowsoft)"/>
      <path d="M72 76 L62 56 q-2-6 3-7 q4 0 6 5 l8 22" style="fill:var(--yellowsoft)"/>
    </g>
  </svg>`;

  const photos = c => (c.photos || []).filter(Boolean);
  /* 每次隨機挑 n 張，盡量不跟上一次一樣 */
  let last = [];
  const pick = (c, n) => {
    const all = photos(c); if (all.length <= n) return all;
    let pool = all.filter(p => !last.includes(p)); if (pool.length < n) pool = all.slice();
    const out = [];
    while (out.length < n) out.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
    last = out; return out;
  };
  const title = c => `${esc((c.name || '').trim() || '同學')}加油`;

  /* 這次要用照片還是原創角色：auto＝有照片用照片；chars＝只用角色；mix＝輪流 */
  const useChars = (c, ps) => !ps.length || c.mode === 'chars' || (c.mode === 'mix' && Math.random() < .5);
  const duo = cls => window.MASCOTS ? MASCOTS.duo(cls) : '';

  /* 科目頁上方的加油橫幅 */
  function banner() {
    const c = get();
    if (c.off) return '';
    const ps = pick(c, 2);
    if (!ps.length && !(c.name || '').trim()) {
      return `<a class="cheer cheer-empty noprint" href="#settings">${duo('msm')}<span><b>做一張自己的加油卡</b><span class="small mute">放上喜歡的照片和名字，每次打開科目都幫你打氣</span></span></a>`;
    }
    const ch = useChars(c, ps);
    return `<div class="cheer noprint">
      ${ch ? duo('msm') : `<div class="cheerpics n${ps.length}">${ps.map(p => `<img src="${esc(p)}" referrerpolicy="no-referrer" alt="">`).join('')}</div>`}
      <div class="cheertext"><b>${title(c)}！</b><span class="small">今天也一起往前一步</span></div>
      ${ch ? '' : hand('cheerhand')}
    </div>`;
  }

  /* 交卷或完成寫作後跳出的加油卡 */
  /* 進科目前的加油卡：用藍黃配色，跟考完的紅色那張分開 */
  const ENTER = [
    ['今天的{s}交給你了！', '先讀重點，再上場'],
    ['{s}衝一波！', '一題一題來，不急'],
    ['你可以的！', '{s}，我們一起拆解它'],
    ['今天也來變強一點', '{s}出發！'],
    ['先深呼吸三秒', '{s}其實沒那麼可怕']
  ];
  let lastEnter = -1;
  function enter(subjectName) {
    const c = get();
    if (c.off || c.noEnter) return;
    let i; do { i = Math.floor(Math.random() * ENTER.length); } while (ENTER.length > 1 && i === lastEnter);
    lastEnter = i;
    const [a, b] = ENTER[i].map(t => t.replace('{s}', esc(subjectName)));
    pop(b, {kind: 'enter', head: a, btn: `開始讀${esc(subjectName)}`});
  }

  function pop(line, o = {}) {
    const c = get();
    if (c.off) return;
    document.querySelectorAll('.cheerpop').forEach(x => x.remove());
    const isEnter = o.kind === 'enter';
    const ps = pick(c, 2);
    const ch = useChars(c, ps);
    const el = document.createElement('div');
    el.className = 'modal cheerpop' + (isEnter ? ' enter' : '');
    el.innerHTML = `<div class="box" role="dialog" aria-modal="true" aria-label="加油卡">
      <div class="popstage">
        ${ch ? duo('mbig') : `<div class="cheerpics big n${ps.length}">${ps.map(p => `<img src="${esc(p)}" referrerpolicy="no-referrer" alt="">`).join('')}</div>`}
        <div class="popwords"><b>${title(c)}</b><span>${isEnter ? o.head : '繼續努力！'}</span></div>
        ${ch ? '' : hand('cheerhand pophand')}
        <div class="burst" aria-hidden="true">${Array.from({length: 12}, (_, i) => `<i style="--a:${i * 30}deg;--d:${(i % 3) * 0.12}s">♥</i>`).join('')}</div>
      </div>
      ${line ? `<p class="popline">${line}</p>` : ''}
      ${isEnter ? `<label class="row small mute" style="justify-content:center;min-height:36px"><input type="checkbox" class="noenter" style="width:18px;height:18px"> 進科目時先不要跳出</label>` : ''}
      ${!ps.length && !isEnter ? `<p class="small mute">也可以換成自己喜歡的照片：到<a href="#settings">設定裡的「我的加油卡」</a>放照片。</p>` : ''}
      <div class="row" style="justify-content:flex-end"><button class="popclose">${isEnter ? o.btn : '收到，繼續衝！'}</button></div>
    </div>`;
    const close = () => { const ne = el.querySelector('.noenter'); if (ne && ne.checked) { const c2 = get(); c2.noEnter = true; put(c2); } el.remove(); };
    el.addEventListener('click', e => { if (e.target === el || e.target.closest('.popclose') || e.target.closest('a')) close(); });
    document.addEventListener('keydown', function k(e) { if (e.key === 'Escape') { close(); document.removeEventListener('keydown', k); } });
    document.body.appendChild(el);
    el.querySelector('.popclose').focus();
  }

  /* 把照片縮成最長邊 560px，才放得進瀏覽器的儲存空間 */
  const shrink = file => new Promise((ok, bad) => {
    const img = new Image();
    img.onload = () => {
      const k = Math.min(1, 560 / Math.max(img.width, img.height));
      const cv = document.createElement('canvas');
      cv.width = Math.round(img.width * k); cv.height = Math.round(img.height * k);
      cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
      URL.revokeObjectURL(img.src);
      ok(cv.toDataURL('image/jpeg', 0.78));
    };
    img.onerror = bad;
    img.src = URL.createObjectURL(file);
  });

  /* 首頁的設定區 */
  function settings() {
    const c = get();
    const ps = photos(c);
    return `<section class="band cheerset noprint" id="cheerset"><div class="wrap grid2">
      <div>
        <h2>我的加油卡</h2>
        <p>寫上自己的名字，再從自己的手機或電腦放進喜歡的照片（最多 ${MAXP} 張，例如寵物、家人或自己畫的圖）。沒放照片也沒關係，原創加油角色「阿澄」和「莓莓」會幫你加油。進入每一科時、交卷後，都會跳出加油卡，每次隨機換一組照片。</p>
        <p class="small mute">名字和照片只存在這台手機或電腦的瀏覽器裡，不會上傳到網站，別人看不到。換一台裝置要重新設定。</p>
        <label class="small" for="cheerName">我的名字</label>
        <input id="cheerName" class="cheerin" maxlength="12" placeholder="例如：小安" value="${esc(c.name || '')}">

        <div class="row" style="justify-content:space-between;margin:18px 0 8px"><h3 style="margin:0">我的照片</h3><span class="small mute">${ps.length} / ${MAXP} 張</span></div>
        <div class="pastebar">
          <button id="cheerPasteBtn" type="button">貼上照片</button>
          <div id="cheerPaste" class="pastezone" contenteditable="true" role="textbox" aria-label="長按這裡選貼上" inputmode="none">按不動時：長按這裡選「貼上」</div>
        </div>
        <div class="cheergrid" id="cheerDrop">
          ${ps.map((p, i) => `<div class="thumb"><img src="${esc(p)}" referrerpolicy="no-referrer" alt="照片 ${i + 1}"><button class="x" data-del="${i}" aria-label="移除照片 ${i + 1}">×</button></div>`).join('')}
          ${ps.length < MAXP ? `<label class="addpic"><input type="file" accept="image/*" multiple id="cheerAdd" hidden><span>＋ 放照片<br><small>可一次選多張</small></span></label>` : ''}
        </div>
        ${ps.length ? `<button class="ghost small" id="cheerClear" style="margin-top:10px">全部移除</button>` : ''}
        <h3 style="margin:18px 0 6px">加油卡上出現誰</h3>
        <div class="cheermode" role="radiogroup" aria-label="加油卡上出現誰">
          ${[['auto', '有照片就用照片', '沒放照片時由阿澄和莓莓出場'], ['chars', '只用阿澄和莓莓', '原創加油角色，會換動作'], ['mix', '照片和角色輪流', '每次隨機其中一種']].map(([v, t, d]) => `<label class="mopt"><input type="radio" name="cheerMode" value="${v}" ${(c.mode || 'auto') === v ? 'checked' : ''}><span><b>${t}</b><small>${d}</small></span></label>`).join('')}
        </div>
        <label class="row small" style="min-height:40px;margin-top:8px"><input type="checkbox" id="cheerEnter" ${c.noEnter ? '' : 'checked'} style="width:20px;height:20px"> 進入每一科時跳出加油卡</label>
        <label class="row small" style="min-height:40px"><input type="checkbox" id="cheerOff" ${c.off ? 'checked' : ''} style="width:20px;height:20px"> 先不要顯示任何加油卡</label>
        <p class="small mute" id="cheerMsg" role="status"></p>
      </div>
      <div class="cheerprev"><div class="small mute" style="margin-bottom:8px">預覽（每次會換照片）</div><div id="cheerPrev">${banner() || '<p class="mute">（加油卡已關閉）</p>'}</div>
        <div class="row" style="gap:8px;margin-top:12px"><button class="ghost" id="cheerShuffle">換一組看看</button><button class="ghost" id="cheerTryEnter">試看看進科目的樣子</button><button class="ghost" id="cheerTry">試看看交卷後的樣子</button></div></div>
    </div></section>`;
  }

  function bind(root, rerender) {
    const msg = t => { const m = root.querySelector('#cheerMsg'); if (m) m.textContent = t; };
    const refresh = () => { const p = root.querySelector('#cheerPrev'); if (p) p.innerHTML = banner() || '<p class="mute">（加油卡已關閉）</p>'; };
    const name = root.querySelector('#cheerName');
    if (!name) return;
    name.addEventListener('input', () => { const c = get(); c.name = name.value; put(c); refresh(); });
    root.querySelectorAll('[name=cheerMode]').forEach(r => r.onchange = () => { const c = get(); c.mode = r.value; put(c); refresh(); });
    root.querySelector('#cheerEnter').onchange = e => { const c = get(); c.noEnter = !e.target.checked; put(c); };
    root.querySelector('#cheerOff').onchange = e => { const c = get(); c.off = e.target.checked; put(c); refresh(); };
    root.querySelector('#cheerShuffle').onclick = refresh;
    root.querySelector('#cheerTryEnter').onclick = () => enter('數學');
    root.querySelector('#cheerTry').onclick = () => pop('這是預覽：交卷後就會看到這張卡。');
    const addFiles = async (files, from) => {
      files = files.filter(f => f && /^image\//.test(f.type));
      if (!files.length) { msg(from === 'paste' ? '剪貼簿裡沒有照片：請先長按照片選「拷貝」或「複製圖片」。' : '沒有找到照片檔。'); return; }
      const c = get(); c.photos = photos(c);
      const room = MAXP - c.photos.length;
      if (room <= 0) { msg(`已經放滿 ${MAXP} 張，先移除幾張再放。`); return; }
      let ok = 0, bad = 0, full = false;
      for (const f of files.slice(0, room)) {
        msg(`處理照片中…（${ok + bad + 1} / ${Math.min(files.length, room)}）`);
        try {
          const url = await shrink(f);
          c.photos.push(url);
          if (!put(c)) { c.photos.pop(); full = true; break; }
          ok++;
        } catch (e) { bad++; }
      }
      rerender();
      const notes = [`放進 ${ok} 張照片。`];
      if (files.length > room) notes.push(`最多 ${MAXP} 張，多出的 ${files.length - room} 張沒有放進去。`);
      if (full) notes.push('瀏覽器的空間滿了，先移除幾張再放。');
      if (bad) notes.push(`${bad} 個檔案打不開，請用 JPG 或 PNG。`);
      const m = document.getElementById('cheerMsg'); if (m) m.textContent = notes.join('');
    };
    const add = root.querySelector('#cheerAdd');
    if (add) add.onchange = () => addFiles([...(add.files || [])]);

    /* 貼上：按鈕讀剪貼簿；讀不到時改用長按貼上的框 */
    const zone = root.querySelector('#cheerPaste');
    root.querySelector('#cheerPasteBtn').onclick = async () => {
      try {
        const items = await navigator.clipboard.read();
        const files = [];
        for (const it of items) { const t = it.types.find(x => x.startsWith('image/')); if (t) { const b = await it.getType(t); files.push(new File([b], 'paste', {type: t})); } }
        if (files.length) return addFiles(files, 'paste');
        msg('剪貼簿裡沒有照片：請先長按照片選「拷貝」或「複製圖片」。');
      } catch (e) {
        msg('這個瀏覽器不讓按鈕直接讀剪貼簿：請長按旁邊的框，選「貼上」。');
        zone.focus();
      }
    };
    zone.addEventListener('paste', e => {
      e.preventDefault();
      const files = [...(e.clipboardData?.files || [])];
      if (files.length) return addFiles(files, 'paste');
      msg('剪貼簿裡沒有照片：請先長按照片選「拷貝」或「複製圖片」。');
    });
    zone.addEventListener('beforeinput', e => { if (e.inputType !== 'insertFromPaste') e.preventDefault(); });

    /* 拖曳照片進來（電腦） */
    const drop = root.querySelector('#cheerDrop');
    drop.addEventListener('dragover', e => { e.preventDefault(); drop.classList.add('over'); });
    drop.addEventListener('dragleave', () => drop.classList.remove('over'));
    drop.addEventListener('drop', e => {
      e.preventDefault(); drop.classList.remove('over');
      const files = [...(e.dataTransfer?.files || [])];
      if (files.length) return addFiles(files);
      msg('沒有找到照片檔，請拖自己電腦裡的照片進來。');
    });

    root.querySelectorAll('[data-del]').forEach(b => b.onclick = () => {
      const c = get(); c.photos = photos(c); c.photos.splice(+b.dataset.del, 1); put(c); rerender();
    });
    const clr = root.querySelector('#cheerClear');
    /* 按兩次才刪：Claude 網頁會擋掉瀏覽器的確認視窗，所以不用 confirm() */
    if (clr) clr.onclick = () => {
      if (clr.dataset.armed) { const c = get(); c.photos = []; put(c); rerender(); return; }
      clr.dataset.armed = '1'; clr.textContent = '確定全部移除？再按一次';
      setTimeout(() => { if (clr.isConnected) { delete clr.dataset.armed; clr.textContent = '全部移除'; } }, 4000);
    };
  }

  const name = () => get().name || "";
  window.CHEER = {banner, pop, enter, settings, bind, name};
})();
