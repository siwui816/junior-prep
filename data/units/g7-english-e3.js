/* 英語第三次段考範圍單元考：e5 Lesson 5、e6 Lesson 6、er3 Review 3 */
(function () {
  const A = window.ART, {svg, text, tag, kid, ball, apple, glass, O} = A;
  const SKIN = '#ffd9bd', WOOD = '#c98a4f';
  const ln = (d, c, w) => `<path d='${d}' fill='none' stroke='${O}' stroke-width='${w + 3}'/><path d='${d}' fill='none' stroke='${c}' stroke-width='${w}'/>`;
  const floor = (w, h) => `<rect x='0' y='${h - 20}' width='${w}' height='20' fill='var(--il-floor)'/>`;
  const wall = (w, h) => `<rect x='0' y='0' width='${w}' height='${h}' rx='10' fill='var(--il-wall)'/>`;
  const closed = (cx, cy, r) => kid(cx, cy, 'b', r) + [-1, 1].map(s => `<circle cx='${cx + s * r * .36}' cy='${cy + r * .08}' r='${r * .17}' fill='${SKIN}'/><path d='M${cx + s * r * .36 - r * .18} ${cy + r * .06} q${r * .18} ${r * .16} ${r * .36} 0' fill='none' stroke='${O}' stroke-width='1.8'/>`).join('');
  const openBook = (cx, cy, s = 1) => `<g transform='translate(${cx} ${cy}) scale(${s})'><path d='M0 -8 q-10 -8 -22 -5 v22 q12 -3 22 5 q10 -8 22 -5 v-22 q-12 -3 -22 5z' fill='#e2574c' stroke='${O}' stroke-width='1.8'/><path d='M0 -6 q-9 -6 -19 -4 M0 -6 q9 -6 19 -4 M0 -8 v22' fill='none' stroke='#fff8ec' stroke-width='2.4'/></g>`;
  const sandwich = (cx, cy) => `<g><polygon points='${cx - 14},${cy + 9} ${cx + 14},${cy + 9} ${cx},${cy - 11}' fill='#f7d79a' stroke='${O}' stroke-width='1.6'/><path d='M${cx - 10} ${cy + 5} h20' stroke='#5fb04a' stroke-width='3'/><path d='M${cx - 7} ${cy} h14' stroke='#ef5350' stroke-width='2.5'/></g>`;
  const body = (cx, y, h, c) => `<path d='M${cx - 11} ${y} h22 l5 ${h} h-32z' fill='${c}' stroke='${O}' stroke-width='1.8'/>`;
  const hand = (x, y) => `<circle cx='${x}' cy='${y}' r='4' fill='${SKIN}' stroke='${O}' stroke-width='1.5'/>`;

  /* 床上：看書或睡覺 */
  const bed = asleep => svg(150, 110, wall(150, 110) + floor(150, 110)
    + `<rect x='8' y='38' width='9' height='62' rx='3' fill='${WOOD}' stroke='${O}' stroke-width='1.8'/><rect x='133' y='56' width='9' height='44' rx='3' fill='${WOOD}' stroke='${O}' stroke-width='1.8'/><rect x='16' y='74' width='118' height='18' fill='#fff8ec' stroke='${O}' stroke-width='1.8'/>`
    + (asleep
      ? `<rect x='18' y='58' width='36' height='17' rx='7' fill='#fff' stroke='${O}' stroke-width='1.6'/>${closed(38, 54, 15)}<path d='M56 60 q36 -10 76 4 v24 h-76z' fill='#7aa7e8' stroke='${O}' stroke-width='1.8'/>${text(72, 46, 'z', {fs: 19, fw: 700})}${text(87, 37, 'z', {fs: 20, fw: 700})}${text(104, 28, 'Z', {fs: 23, fw: 700})}`
      : `<rect x='18' y='44' width='20' height='31' rx='7' fill='#fff' stroke='${O}' stroke-width='1.6'/>${body(44, 50, 30, '#ffd24d')}${kid(44, 34, 'b', 16)}<path d='M52 70 q40 -8 80 -2 v20 h-80z' fill='#7aa7e8' stroke='${O}' stroke-width='1.8'/>${openBook(76, 56, .85)}${hand(57, 60)}`), '');
  /* 書桌前看書 */
  const deskRead = svg(150, 110, wall(150, 110) + floor(150, 110) + body(75, 46, 36, '#ffd24d') + kid(75, 30, 'b', 17) + openBook(75, 62, .95) + hand(54, 66) + hand(96, 66)
    + `<rect x='26' y='82' width='8' height='22' fill='#a86d3c' stroke='${O}' stroke-width='1.6'/><rect x='116' y='82' width='8' height='22' fill='#a86d3c' stroke='${O}' stroke-width='1.6'/><rect x='18' y='76' width='114' height='10' rx='3' fill='#e0a668' stroke='${O}' stroke-width='1.8'/>`, '');
  /* 鐘面：數字大、指針短，縮小時也不會壓到數字 */
  const face = (cx, cy, r, h, m) => {
    const pt = (deg, d) => [cx + d * Math.sin(deg * Math.PI / 180), cy - d * Math.cos(deg * Math.PI / 180)].map(v => v.toFixed(1)), fs = r * .27;
    const to = (deg, d, w, c) => { const [x, y] = pt(deg, d); return `<line x1='${cx}' y1='${cy}' x2='${x}' y2='${y}' stroke='${c}' stroke-width='${w}'/>`; };
    return `<circle cx='${cx}' cy='${cy}' r='${r}' fill='#fffdf6' stroke='${O}' stroke-width='3'/>`
      + Array.from({length: 12}, (_, i) => { const [x, y] = pt((i + 1) * 30, r * .81); return `<text x='${x}' y='${(+y + fs * .36).toFixed(1)}' text-anchor='middle' font-size='${fs.toFixed(1)}' font-weight='700' fill='${O}'>${i + 1}</text>`; }).join('')
      + to((h % 12 + m / 60) * 30, r * .36, r * .1, O) + to(m * 6, r * .62, r * .06, '#2f6fd6') + `<circle cx='${cx}' cy='${cy}' r='${r * .07}' fill='#e84a5f' stroke='${O}' stroke-width='1.4'/>`;
  };
  const clk = (h, m) => svg(120, 120, face(60, 60, 57, h, m), '');

  /* 兩個小朋友：唱歌、畫圖 */
  const singDraw = svg(300, 160, `<rect x='2' y='2' width='296' height='156' rx='12' fill='var(--il-wall)'/><path d='M2 128 h296 v18 q0 12 -12 12 h-272 q-12 0 -12 -12z' fill='var(--il-floor)'/>`
    + ln('M66 112 v26 M78 112 v26', SKIN, 5) + body(72, 70, 44, '#f48fb1') + ln('M83 78 L96 88 L92 66', SKIN, 5) + kid(72, 50, 'a', 20) + `<rect x='88' y='58' width='7' height='16' rx='2' fill='#555d6e' stroke='${O}' stroke-width='1.4'/><circle cx='91' cy='55' r='6' fill='#aab2c0' stroke='${O}' stroke-width='1.6'/><ellipse cx='72' cy='60.5' rx='5' ry='6' fill='#b3304a' stroke='${O}' stroke-width='1.6'/>`
    + [[112, 46], [128, 30]].map(([x, y]) => `<ellipse cx='${x}' cy='${y}' rx='5' ry='4' fill='var(--ink)'/><path d='M${x + 4.5} ${y} v-18 q8 3 7 10' fill='none' stroke='var(--ink)' stroke-width='2'/>`).join('')
    + body(205, 70, 40, '#6cc58a') + kid(205, 50, 'b', 20)
    + `<rect x='166' y='106' width='8' height='34' fill='#a86d3c' stroke='${O}' stroke-width='1.6'/><rect x='266' y='106' width='8' height='34' fill='#a86d3c' stroke='${O}' stroke-width='1.6'/><rect x='156' y='100' width='128' height='11' rx='3' fill='#e0a668' stroke='${O}' stroke-width='1.8'/>`
    + `<polygon points='196,99 204,78 254,78 252,99' fill='#fff' stroke='${O}' stroke-width='1.6'/><path d='M214 94 v-7 l7 -6 l7 6 v7z' fill='#ffc62b' stroke='${O}' stroke-width='1.3'/><circle cx='241' cy='86' r='3.5' fill='#e84a5f'/>`
    + ln('M196 80 L182 94 L202 90', SKIN, 5) + `<path d='M202 91 L213 84' stroke='${O}' stroke-width='6'/><path d='M202 91 L213 84' stroke='#4f8fe8' stroke-width='3'/>`
    + tag(38, 20, 'Amy') + tag(262, 20, 'Ben'), 'Amy 和 Ben');

  /* 遊樂場 */
  const frame = (x, n) => { const w = 18 + n * 26; return `<path d='M${x} 96 L${x + 8} 30 M${x + w} 96 L${x + w - 8} 30' stroke='#d94a5c' stroke-width='5'/><path d='M${x + 5} 30 H${x + w - 5}' stroke='var(--ink)' stroke-width='6'/>` + Array.from({length: n}, (_, i) => { const c = x + 22 + i * 26; return `<path d='M${c - 7} 32 V74 M${c + 7} 32 V74' stroke='var(--ink)' stroke-width='1.6'/><rect x='${c - 10}' y='73' width='20' height='6' rx='2' fill='#ffc62b' stroke='${O}' stroke-width='1.6'/>`; }).join(''); };
  const slide = x => `<path d='M${x} 96 V36 M${x + 13} 96 V36 M${x} 50 h13 M${x} 64 h13 M${x} 78 h13' stroke='var(--ink)' stroke-width='3'/><path d='M${x + 12} 38 Q${x + 26} 82 ${x + 52} 92' fill='none' stroke='${O}' stroke-width='10'/><path d='M${x + 12} 38 Q${x + 26} 82 ${x + 52} 92' fill='none' stroke='#4f8fe8' stroke-width='6'/>`;
  const seesaw = x => `<polygon points='${x + 28},76 ${x + 18},96 ${x + 38},96' fill='#45b07a' stroke='${O}' stroke-width='1.8'/><path d='M${x} 88 L${x + 56} 62' stroke='${O}' stroke-width='9'/><path d='M${x} 88 L${x + 56} 62' stroke='#ffc62b' stroke-width='5'/><path d='M${x + 8} 83 v-11 M${x + 48} 64 v-11' stroke='${O}' stroke-width='3'/>`;
  const park = b => svg(150, 110, wall(150, 110) + `<rect x='0' y='90' width='150' height='20' fill='#8ccf87'/>` + b, '');

  /* 籃子 */
  const basket = b => svg(150, 110, wall(150, 110) + floor(150, 110) + b + `<path d='M34 56 h82 l-9 42 h-64z' fill='#d99a5b' stroke='${O}' stroke-width='2'/><path d='M38 69 h74 M41 83 h68 M55 57 l5 40 M75 57 v40 M95 57 l-5 40' stroke='#9c6a38' stroke-width='2'/><rect x='30' y='51' width='90' height='9' rx='4' fill='#e2b07a' stroke='${O}' stroke-width='1.8'/>`, '');
  const bk = (x, y, c, h = 34) => `<rect x='${x}' y='${y}' width='14' height='${h}' rx='2' fill='${c}' stroke='${O}' stroke-width='1.8'/><path d='M${x + 3} ${y + 8} h8' stroke='#fff' stroke-width='2.4'/>`;
  const books2 = bk(42, 24, '#e2574c') + bk(57, 20, '#4f8fe8', 38);

  /* 學校地圖 */
  const box = (x, y, w, h, t, f, s) => `<rect x='${x}' y='${y}' width='${w}' height='${h}' rx='8' fill='var(--${f}soft)' stroke='var(--${f})' stroke-width='2'/>${text(x + w / 2, y + h / 2 + 5, t, {fs: 14, fw: 700})}`;
  const map = svg(320, 190, `<path d='M124 162 H14 Q4 162 4 152 V14 Q4 4 14 4 H306 Q316 4 316 14 V152 Q316 162 306 162 H196' fill='none' stroke='var(--mute)' stroke-width='2'/>`
    + box(14, 16, 88, 58, 'library', 'blue') + box(116, 16, 88, 58, 'garden', 'green') + box(218, 16, 88, 58, 'gym', 'red')
    + box(14, 92, 88, 52, 'restroom', 'blue') + box(116, 92, 190, 52, 'playground', 'yellow')
    + `<path d='M124 152 v20 M196 152 v20' stroke='var(--ink)' stroke-width='5'/>` + text(160, 168, 'gate', {fs: 14, fw: 700}), '學校平面圖');
  /* 架子 */
  const shelf = svg(280, 150, `<rect x='2' y='2' width='276' height='146' rx='12' fill='var(--il-wall)'/>` + bk(42, 59, '#e2574c', 44) + bk(58, 65, '#4f8fe8', 38) + bk(74, 57, '#45b07a', 46) + ball(130, 87, 16) + ball(168, 87, 16) + apple(222, 85, 17)
    + `<rect x='24' y='103' width='232' height='11' rx='3' fill='#e0a668' stroke='${O}' stroke-width='2'/><path d='M48 115 v18 l18 -18z M232 115 v18 l-18 -18z' fill='#a86d3c' stroke='${O}' stroke-width='1.8'/>`, '架子上的東西');

  /* 盪鞦韆／坐椅子的男孩 */
  const onSwing = what => svg(150, 110, wall(150, 110) + `<rect x='0' y='90' width='150' height='20' fill='#8ccf87'/><path d='M22 98 L34 8 M128 98 L116 8' stroke='#d94a5c' stroke-width='5'/><path d='M30 8 H120' stroke='var(--ink)' stroke-width='6'/><path d='M50 10 V78 M100 10 V78' stroke='var(--ink)' stroke-width='2'/>`
    + ln('M68 78 L66 97 M82 78 L84 97', SKIN, 5) + body(75, 48, 30, '#6cc58a') + `<rect x='45' y='76' width='60' height='7' rx='2' fill='#ffc62b' stroke='${O}' stroke-width='1.6'/>` + kid(75, 33, 'b', 16)
    + (what === 'book' ? openBook(75, 63, .8) + hand(57, 66) + hand(93, 66) : ln('M86 54 L98 62 L95 50', SKIN, 4) + sandwich(95, 42)), '');
  const onBench = svg(150, 110, wall(150, 110) + `<rect x='0' y='90' width='150' height='20' fill='#8ccf87'/><rect x='24' y='48' width='102' height='10' rx='3' fill='#e0a668' stroke='${O}' stroke-width='1.8'/><path d='M34 58 v40 M116 58 v40' stroke='var(--ink)' stroke-width='5'/>`
    + ln('M68 78 L66 97 M82 78 L84 97', SKIN, 5) + body(75, 48, 30, '#6cc58a') + `<rect x='20' y='76' width='110' height='9' rx='3' fill='#e0a668' stroke='${O}' stroke-width='1.8'/>` + kid(75, 33, 'b', 16) + ln('M86 54 L98 62 L95 50', SKIN, 4) + sandwich(95, 42), '');
  /* 派對卡片 */
  const card = (d, t) => svg(150, 110, `<rect x='5' y='5' width='140' height='100' rx='12' fill='var(--yellowsoft)' stroke='var(--yellow)' stroke-width='2.5'/>` + text(75, 32, 'Music Party', {fs: 19, fw: 700}) + `<path d='M20 42 h110' stroke='var(--yellow)' stroke-width='2'/>` + text(75, 66, d, {fs: 17, fw: 700}) + text(75, 91, t, {fs: 17, fw: 700}), '');
  /* 餐桌 */
  const table = svg(300, 170, `<rect x='2' y='2' width='296' height='166' rx='12' fill='var(--il-wall)'/>` + body(62, 74, 42, '#4f8fe8') + kid(62, 52, 'b', 21) + ln('M74 82 L92 90 L88 68', SKIN, 5) + sandwich(87, 60)
    + glass(116, 56, '#8ec9f5') + glass(162, 56, '#8ec9f5') + apple(220, 99, 14) + apple(252, 99, 14) + apple(236, 75, 14)
    + `<rect x='30' y='124' width='10' height='36' fill='#a86d3c' stroke='${O}' stroke-width='1.8'/><rect x='260' y='124' width='10' height='36' fill='#a86d3c' stroke='${O}' stroke-width='1.8'/><rect x='14' y='113' width='272' height='13' rx='4' fill='#e0a668' stroke='${O}' stroke-width='2'/>` + tag(34, 20, 'Ben'), 'Ben 在餐桌旁');

  const b = `<span class='blank'>　</span>`;
  const unit = (key, no, title, scope, passages, questions) => ({grade: 7, subject: 'english', key, exam: 3, no, title, scope, minutes: 20, passages, questions: questions.map(q => ({points: 5, topic: `${no} ${title}`, ...q}))});
  const S1 = '一、聽力（每題 5 分，共 20 分）', S2 = '二、字彙與文法選擇（每題 5 分，共 45 分）', S4 = '四、拼字與填充（每題 5 分，共 15 分）';
  const PIC = '聽句子，選出正確的圖。', QA = '聽問句，選出最適當的回答。', DIA = '聽對話和問題，選出正確的答案。';
  const SPELL = '依句意拼出完整的單字：<br>';

  (window.UNITS = window.UNITS || []).push(
    unit('e5', 'Lesson 5', 'What Are You Doing?', '現在進行式的肯定句、否定句與問答，問時間、問星期，時間與星期的單字', {
      p5: {title: 'A Group Chat（群組聊天）', html: `<p><b>Saturday, 2:30 p.m.</b></p><p><b>Amy:</b> Hi, everyone! Mia\'s birthday party is at six o\'clock tonight. I\'m at home with my mom. We\'re making a cake.</p><p><b>Ben:</b> I\'m in the city with my sister. We\'re looking for a birthday card.</p><p><b>Leo:</b> I\'m on the bus. I\'m looking at some photos of Mia. They\'re so cute!</p><p><b>Amy:</b> Great! What are you doing, Kate?</p><p><b>Kate:</b> Sorry, I\'m doing my homework at home.</p><p><b>Amy:</b> You can do your homework tomorrow. The party is at my house. Please come at five and help us.</p><p><b>Kate:</b> OK! See you at five.</p>`}
    }, [
      {section: S1, level: '易', stem: PIC, listen: "W: My brother isn't sleeping. He's reading in bed.", options: [bed(true), bed(false), deskRead], answer: 1, explain: '「isn\'t sleeping」表示不是在睡覺，「reading in bed」是在床上看書，所以選坐在床上看書的圖。只聽到 sleeping 就選睡覺，會漏掉 isn\'t。'},
      {level: '中', stem: PIC, listen: "M: Hurry up, Amy! It's eight fifteen.", options: [clk(8, 50), clk(7, 15), clk(8, 15)], answer: 2, explain: 'eight fifteen 是 8:15。fifteen（15）重音在後面，尾音有 n；fifty（50）重音在前面，8:50 要說 eight fifty。'},
      {level: '易', stem: QA, listen: 'W: What day is it today?', options: ['It\'s eleven o\'clock.', 'It\'s Tuesday.', 'Yes, it is.'], answer: 1, explain: 'What day 問星期幾，要回答 It\'s Tuesday. 回答幾點鐘的是 What time；疑問詞開頭的問句也不能用 Yes 或 No 回答。'},
      {level: '中', stem: DIA, listen: "M: Hi, Amy. Are you watching TV?\nW: No, I'm not. I'm making a birthday card for my mom.\nM: Is her birthday today?\nW: No. It's on Sunday.\nQ: What is Amy doing?", options: ['She\'s making a card.', 'She\'s watching TV.', 'She\'s eating a cake.'], answer: 0, explain: 'Amy 說「I\'m making a birthday card」，正在做生日卡片。看電視是男生猜的，Amy 回答 No, I\'m not.；對話沒有提到吃蛋糕。'},

      {section: S2, level: '易', stem: '看下圖，選出正確的句子。', fig: singDraw, options: ['Amy is drawing, and Ben is singing.', 'Amy is singing, and Ben is drawing.', 'Amy and Ben are singing.', 'Amy and Ben are drawing.'], wide: true, answer: 1, explain: '圖中 Amy 拿著麥克風唱歌，用 is singing；Ben 在桌前畫圖，用 is drawing。兩個人做的事不同，所以不能說他們都在唱歌或都在畫圖。'},
      {level: '易', stem: `Shh! The baby ${b} in the bedroom.`, options: ['sleep', 'is sleep', 'is sleeping', 'are sleeping'], answer: 2, explain: '正在做的事用「be 動詞＋動詞 ing」。The baby 是一個人，be 動詞用 is，所以是 is sleeping。is 後面不能直接接原形 sleep。'},
      {level: '易', stem: `A: ${b} your parents making dinner?<br>B: Yes. They\'re in the kitchen.`, options: ['Is', 'Are', 'Can', 'Do'], answer: 1, explain: '動詞是 making，表示現在進行式問句，要把 be 動詞放句首；your parents 是兩個人，用 Are。Can 後面要接原形 make。'},
      {level: '中', stem: `A: Are you and Ken studying?<br>B: ${b} We\'re playing a game.`, options: ['No, I\'m not.', 'No, he isn\'t.', 'No, they aren\'t.', 'No, we aren\'t.'], answer: 3, explain: '問的是 you and Ken（你和 Ken），回答的人包含自己，要說 we，所以是 No, we aren\'t.，後面的 We\'re 也是線索。I 只有自己，they 不包含自己。'},
      {level: '易', stem: `A: ${b} is the music class?<br>B: It\'s at ten thirty.`, options: ['What time', 'What day', 'Where', 'Who'], answer: 0, explain: '回答 at ten thirty（十點半）是時間，所以用 What time 問。What day 問星期幾，Where 問地點，Who 問人。'},
      {level: '中', stem: `The meeting is ${b} Thursday ${b} 3:00 p.m.`, options: ['on; at', 'at; on', 'in; at', 'on; in'], answer: 0, explain: '星期前面用 on，幾點前面用 at，所以是 on Thursday at 3:00 p.m.。'},
      {level: '中', stem: '看下圖的時鐘。What time is it?', fig: svg(220, 150, face(110, 75, 70, 4, 40), '時鐘'), options: ['It\'s eight twenty.', 'It\'s five forty.', 'It\'s four forty o\'clock.', 'It\'s four forty.'], answer: 3, explain: '短針過了 4、還沒到 5，長針指著 8，是 4:40，讀作 four forty。o\'clock 只能用在整點；把長短針看反就會誤選 eight twenty。'},
      {level: '中', stem: `It\'s a warm day, and the sun is ${b}. Let\'s go to the park.`, options: ['joining', 'preparing', 'shining', 'saying'], answer: 2, explain: '太陽「照耀」用 shine，去 e 加 ing 變成 shining。join 是參加、prepare 是準備、say 是說，都和太陽的意思不合。'},
      {level: '難', stem: '下列哪一個句子的文法和拼字都正確？', options: ['Is Kevin play the piano now?', 'Amy and I am cleaning the room.', 'My sister is writeing a letter.', 'What are the students doing?'], wide: true, answer: 3, explain: '「What are the students doing?」的 be 動詞和 doing 都正確。其他三句要改成：Is Kevin playing…（保留 ing）、Amy and I are…（兩個人用 are）、is writing（write 去 e 加 ing）。'},

      {section: '三、閱讀測驗（每題 5 分，共 20 分）', level: '易', passage: 'p5', stem: 'What is Ben doing?', options: ['He\'s making a cake.', 'He\'s looking for a card.', 'He\'s looking at photos.', 'He\'s doing his homework.'], answer: 1, explain: 'Ben 說他和姊妹在市區，「We\'re looking for a birthday card.」正在找生日卡片。look for 是尋找，look at 是看；看照片的是 Leo。'},
      {level: '中', passage: 'p5', stem: 'What time can Kate go to Amy\'s house?', options: ['At 2:30 p.m.', 'At 5:00 a.m.', 'At 5:00 p.m.', 'At 6:00 p.m.'], answer: 2, explain: 'Amy 請 Kate 五點來幫忙，Kate 說「See you at five.」。大家在下午 2:30 聊天，派對在晚上六點，所以五點是下午，要用 p.m.。六點是派對開始的時間。'},
      {level: '中', passage: 'p5', stem: 'Which is true?（哪一句是對的？）', options: ['Amy\'s mom is making a cake with Amy.', 'Leo is taking photos at home.', 'Ben is in the city with Kate.', 'The party is at Mia\'s house.'], wide: true, answer: 0, explain: 'Amy 說她和媽媽在家，「We\'re making a cake.」。Leo 在公車上看照片；Ben 和姊妹在市區，Kate 在家；Amy 說派對在「my house」，是 Amy 家。'},
      {level: '難', passage: 'p5', stem: `依 Amy 的建議選出正確的答案。<br>Kate can do her homework on ${b}.`, options: ['Friday', 'Sunday', 'Saturday', 'Monday'], answer: 1, explain: '聊天這天是 Saturday（星期六），Amy 說功課可以 tomorrow（明天）再做，星期六的明天是 Sunday（星期日）。'},

      {section: S4, type: 'fill', level: '難', stem: SPELL + 'Today is Tuesday. Tomorrow is W _ _ _ _ _ _ _ y.', answer: ['Wednesday'], say: 'Wednesday', explain: '星期二的明天是星期三 Wednesday。中間的 d 不發音，拼字時最容易漏掉；星期的第一個字母要大寫。'},
      {type: 'fill', level: '易', stem: SPELL + 'It\'s 12:00 p.m. It\'s n _ _ n. Let\'s eat lunch.', answer: ['noon'], say: 'noon', explain: '中午十二點是 noon，中間有兩個 o。12:00 p.m. 是中午，不是半夜。'},
      {type: 'fill', level: '中', stem: '把括號裡的動詞改成正確的形式，填一個字：<br>Look! The dogs are ______ ( run ) in the park.', answer: ['running'], say: '', explain: 'Look! 和 are 表示正在發生，動詞要加 ing。run 要重複字尾 n 再加 ing，寫成 running。'}
    ]),

    unit('e6', 'Lesson 6', 'Are There Any Shelves Outside the Door?', 'There is／are 的肯定句、否定句與問答，some 和 any，學校設施與位置的單字', {
      p6: {title: 'Sunday in the Park', html: `<p>It\'s Sunday morning. I\'m in a park with my family. The park isn\'t large, and there <b>(1)</b>${b} any slides in it. But look at my little brother! He\'s on a swing, and he <b>(2)</b>${b} a song. My sister and I are hungry, so we\'re <b>(3)</b>${b} sandwiches under a big tree. There isn\'t a restroom in the park. <b>(4)</b>${b}, the library is next to the park, and we can use the restroom there.</p>`}
    }, [
      {section: S1, level: '易', stem: PIC, listen: 'M: There are two swings and a slide in the park.', options: [park(frame(6, 2) + slide(90)), park(frame(16, 1) + slide(84)), park(frame(6, 2) + seesaw(86))], answer: 0, explain: 'two swings 是兩座鞦韆，a slide 是一座溜滑梯。一張圖只有一座鞦韆；另一張圖的是 seesaw（蹺蹺板），不是 slide。'},
      {level: '中', stem: PIC, listen: "W: There isn't a ball in the basket. There are some books in it.", options: [basket(books2 + ball(94, 41, 15)), basket(books2 + bk(80, 24, '#45b07a')), basket(ball(75, 40, 16))], answer: 1, explain: '「There isn\'t a ball」表示籃子裡沒有球，「There are some books」表示有一些書，所以選只有書的籃子。'},
      {level: '易', stem: QA, listen: 'M: Excuse me. Is there a restroom near here?', options: ['No, they aren\'t.', 'Yes, there is. It\'s next to the gym.', 'Yes, I can. It\'s very large.'], answer: 1, explain: 'Is there…? 問有沒有，要用 Yes, there is. 或 No, there isn\'t. 回答。they aren\'t 用來回答 Are they 的問句，I can 用來回答 Can you 的問句。'},
      {level: '中', stem: DIA, listen: "W: Excuse me. Where can I find the library?\nM: It's in the white building behind the garden.\nW: Is the gym in the same building?\nM: No, it isn't. The gym is near the school gate.\nQ: Where is the gym?", options: ['Behind the garden.', 'In the white building.', 'Near the school gate.'], answer: 2, explain: '男生說「The gym is near the school gate.」，體育館在學校大門附近。花園後面的白色建築物裡是圖書館。'},

      {section: S2, level: '易', stem: `看下圖的學校平面圖，選出正確的答案。<br>There is a ${b} between the library and the gym.`, fig: map, options: ['playground', 'restroom', 'gate', 'garden'], answer: 3, explain: 'between A and B 是在 A 和 B 中間。圖中 library 和 gym 的中間是 garden（花園）。'},
      {level: '中', stem: '看下圖，哪一個句子的文法和內容都正確？', fig: shelf, options: ['There is three books on the shelf.', 'There are two balls on the shelf.', 'There are three apples on the shelf.', 'There aren\'t any books on the shelf.'], wide: true, answer: 1, explain: '架子上有三本書、兩顆球、一顆蘋果，所以「兩顆球」正確。three books 是複數，要用 There are，不能用 is；蘋果只有一顆，而且架子上有書。'},
      {level: '易', stem: `There ${b} two gates in my school.`, options: ['is', 'have', 'are', 'has'], answer: 2, explain: '說某處有東西用 There is／are。two gates 是複數，用 are。中文說「有」，但 There 後面不能接 have 或 has。'},
      {level: '中', stem: `There ${b} some water in the glass.`, options: ['is', 'are', 'have', 'am'], answer: 0, explain: 'water 不能直接數，當作單數，所以用 There is。看到 some 就選 are 是常見的錯，要看後面的名詞能不能數。'},
      {level: '易', stem: `A: ${b} any students in the classroom?<br>B: Yes, there are.`, options: ['Are there', 'Is there', 'There are', 'Are they'], answer: 0, explain: '回答是 Yes, there are.，students 是複數，問句把 Are 放到 there 前面，寫成 Are there any students…，所以選 Are there。There are 是直述句的順序。'},
      {level: '中', stem: `A: Is there a pet store（寵物店）near your house?<br>B: ${b} There is only a bookstore.`, options: ['Yes, there is.', 'No, it isn\'t.', 'No, there aren\'t.', 'No, there isn\'t.'], answer: 3, explain: '問句是 Is there…?，後面說只有書店，所以沒有寵物店，回答 No, there isn\'t.。單數問句用 isn\'t，不用 aren\'t；it isn\'t 用來回答 Is it 的問句。'},
      {level: '易', stem: `It\'s rainy today. Let\'s play basketball in the ${b}.`, options: ['garden', 'shelf', 'gym', 'slide'], answer: 2, explain: '下雨天可以在 gym（體育館）裡打籃球。garden 是花園，在室外；shelf 是架子，slide 是溜滑梯，都不能在裡面打球。'},
      {level: '中', stem: `This is Jenny. She\'s new here. Let\'s ${b} her ${b} the school.`, options: ['put; on', 'show; around', 'look; for', 'wake; up'], answer: 1, explain: 'show＋人＋around＋地點，意思是「帶某人參觀某地」。Jenny 是新來的，所以帶她參觀學校。look for 是尋找，wake up 是叫醒。'},
      {level: '難', stem: `A: There aren\'t ${b} chairs in the room. ${b} can we sit?<br>B: You can sit on the bed.`, options: ['any; Where', 'some; Where', 'any; What', 'a; Who'], answer: 0, explain: '否定句 There aren\'t 搭配 any，表示一張椅子也沒有。回答 on the bed 是地點，所以用 Where 問。some 通常用在肯定句。'},

      {section: '三、克漏字（每題 5 分，共 20 分）', level: '中', passage: 'p6', stem: '文章中的空格 (1) 應該填入哪一個？', options: ['isn\'t', 'are', 'can\'t', 'aren\'t'], answer: 3, explain: 'slides 是複數，後面有 any，前面又說公園不大，所以是否定句 there aren\'t any slides。are 是肯定，通常搭配 some。'},
      {level: '中', passage: 'p6', stem: '文章中的空格 (2) 應該填入哪一個？', options: ['sing', 'singing', 'is singing', 'are singing'], answer: 2, explain: '作者要大家看弟弟正在做什麼，用現在進行式；he 搭配 is，所以是 is singing。只寫 singing 少了 be 動詞。'},
      {level: '易', passage: 'p6', stem: '文章中的空格 (3) 應該填入哪一個？', options: ['wearing', 'eating', 'reading', 'drawing'], answer: 1, explain: '前面說「My sister and I are hungry」，肚子餓了，所以在樹下吃三明治 eating sandwiches。wear 是穿戴，read 是閱讀，draw 是畫。'},
      {level: '難', passage: 'p6', stem: '文章中的空格 (4) 應該填入哪一個？', options: ['However', 'Again', 'Please', 'Too'], answer: 0, explain: '前一句說公園沒有廁所，後一句說可以用隔壁圖書館的廁所，意思轉折，用 However（然而）。Again 是再一次，Too 表示「也」時不放在句首。'},

      {section: S4, type: 'fill', level: '難', stem: SPELL + 'Amy is up, and Ben is down. They\'re playing on a s _ _ _ _ w in the park.', answer: ['seesaw'], say: 'seesaw', explain: '公園裡一個人在上、一個人在下的設施是蹺蹺板 seesaw，共六個字母。可以用 see＋saw 來記。swing（鞦韆）的字尾是 g，不合。'},
      {type: 'fill', level: '中', stem: SPELL + 'My classmates are nice and f _ _ _ _ _ _ y. They can help you.', answer: ['friendly'], say: 'friendly', explain: 'friendly 是「友善的」，由 friend 加 ly 組成。雖然字尾是 ly，它是形容詞，可以放在 are 後面。注意 friend 的 i 在 e 前面。'},
      {type: 'fill', level: '易', stem: '把括號裡的名詞改成正確的形式，填一個字：<br>There are four ______ ( child ) on the playground.', answer: ['children'], say: '', explain: 'There are four 後面要接複數名詞。child 的複數是不規則變化 children，不能寫成 childs。'}
    ]),

    unit('er3', 'Review 3', 'Lesson 5–6 總複習', '混合 Lesson 5 和 Lesson 6：現在進行式、時間與星期、There is／are 問答', {
      pr: {title: 'School Open Day（學校開放日）', html: `<p>This Saturday, 9:00 a.m.–3:00 p.m.</p><table><tr><th>Time</th><th>Event（活動）</th><th>Place</th></tr><tr><td>10:00–11:00</td><td>Story Time</td><td>library</td></tr><tr><td>10:00–11:30</td><td>Dance Show（表演）</td><td>gym</td></tr><tr><td>11:00–12:00</td><td>Art Class</td><td>Room 102</td></tr><tr><td>2:00–3:00</td><td>Basketball Game</td><td>gym</td></tr></table><p>Hello, everyone! I\'m Jay. It\'s ten thirty on Saturday morning, and I\'m at our school\'s Open Day. There are three food tables near the gate. My classmate Ella is making sandwiches there. In the library, some children are listening to stories. In the gym, some students are dancing. My dad is there, too. He\'s taking photos of the show.</p>`}
    }, [
      {section: S1, level: '易', stem: PIC, listen: "W: There's a boy on the swing. He's eating a sandwich.", options: [onSwing('book'), onBench, onSwing('food')], answer: 2, explain: '要同時符合兩個條件：on the swing（坐在鞦韆上）和 eating a sandwich（正在吃三明治）。一張圖是在鞦韆上看書，另一張是坐在長椅上吃。'},
      {level: '中', stem: PIC, listen: 'M: The music party is on Friday at six thirty.', options: [card('Thursday', '6:30 p.m.'), card('Friday', '6:30 p.m.'), card('Friday', '5:30 p.m.')], answer: 1, explain: 'on Friday 是星期五，at six thirty 是六點半。星期和時間都要對，Thursday 是星期四，5:30 要說 five thirty。'},
      {level: '中', stem: QA, listen: "W: Where's Ken? Is he still sleeping?", options: ['No, he isn\'t. He\'s in the garden.', 'No, there isn\'t. It\'s a garden.', 'Yes, it is. It\'s noon.'], answer: 0, explain: '問的是他是不是還在睡（Is he still sleeping），回答要用 he：No, he isn\'t.，再說他在花園，剛好回答 Where。there isn\'t 用來回答 Is there 的問句，it is 的主詞不對。'},
      {level: '中', stem: DIA, listen: "W: Hurry up, Ben! The meeting is at four.\nM: What time is it now?\nW: It's three fifty.\nM: Don't worry. The library is near here.\nQ: What time is the meeting?", options: ['At 3:15.', 'At 3:50.', 'At 4:00.'], answer: 2, explain: '女生一開始就說「The meeting is at four.」，會議是四點。三點五十分是現在的時間，問題問的是會議的時間。'},

      {section: S2, level: '中', stem: '看下表。Amy is in the three groups. It\'s Wednesday, 4:30 p.m. now. What is Amy doing?', fig: `<table><tr><th>Day</th><th>Group</th><th>Time</th></tr><tr><td>Monday</td><td>Basketball</td><td>4:00–5:00 p.m.</td></tr><tr><td>Wednesday</td><td>Art</td><td>4:00–5:00 p.m.</td></tr><tr><td>Friday</td><td>Music</td><td>4:00–5:00 p.m.</td></tr></table>`, options: ['She\'s drawing a picture.', 'She\'s playing basketball.', 'She\'s singing a song.', 'She\'s cooking dinner.'], answer: 0, explain: '表中 Wednesday 下午四點到五點是 Art（美術），所以 4:30 時 Amy 正在畫圖。籃球在星期一，音樂在星期五，表中沒有煮飯的活動。'},
      {level: '易', stem: '看下圖，選出正確的句子。', fig: table, options: ['There aren\'t any apples on the table.', 'There is only one glass on the table.', 'Ben is drawing at the table.', 'There are three apples on the table.'], wide: true, answer: 3, explain: '桌上有三顆蘋果，用 There are three apples。杯子有兩個，不是一個；Ben 正在吃三明治，不是在畫圖。'},
      {level: '易', stem: `A: What ${b} in the garden?<br>B: They\'re looking for their cat.`, options: ['is she doing', 'are there doing', 'are they doing', 'can they do'], answer: 2, explain: '回答 They\'re looking for… 是現在進行式，主詞是 they，所以問句是 What are they doing，選 are they doing。there 用來說「有」，不能當作做動作的人。'},
      {level: '中', stem: `There ${b} some boys in the pool. They ${b}.`, options: ['is; are swimming', 'are; are swimming', 'are; swimming', 'have; is swimming'], answer: 1, explain: 'some boys 是複數，用 There are；They 正在游泳，用 are swimming。只寫 swimming 少了 be 動詞，There 後面也不能接 have。'},
      {level: '易', stem: `A: What day is the class party?<br>B: ${b}`, options: ['It\'s at seven o\'clock.', 'It\'s on Saturday.', 'Yes, it\'s today.', 'It\'s in the classroom.'], answer: 1, explain: 'What day is＋活動？問活動在星期幾，回答 It\'s on＋星期。at seven o\'clock 回答時間，in the classroom 回答地點，疑問詞問句不用 Yes 回答。'},
      {level: '易', stem: `Don\'t ${b}. I can help you with your math homework.`, options: ['rise', 'shine', 'wear', 'worry'], answer: 3, explain: '後面說「我可以幫你」，所以前面是 Don\'t worry.（別擔心）。rise 是上升，shine 是照耀，wear 是穿戴，意思都不通。'},
      {level: '中', stem: `Leo is new here. He\'s ${b} the restroom, but he can\'t find it.`, options: ['looking for', 'waking up', 'talking to', 'sitting down'], answer: 0, explain: '後面說 can\'t find it（找不到），所以他正在「尋找」廁所，用 looking for。wake up 是醒來或叫醒，talk to 是對……說話，sit down 是坐下。'},
      {level: '中', stem: `A: What time is it now?<br>B: It\'s ${b}.`, options: ['at twelve', 'on noon', 'twelve o\'clock', 'twelve ten o\'clock'], answer: 2, explain: '回答現在幾點用 It\'s＋時間，不加 at 或 on。twelve o\'clock 是整點，正確；十二點十分要說 twelve ten，後面不加 o\'clock。'},
      {level: '難', stem: '下列哪一個句子的文法正確？', options: ['Is there any trees near the gate?', 'My classmates are clean the room.', 'There is a lot of children in the gym.', 'There aren\'t any classes on Sunday.'], wide: true, answer: 3, explain: '「There aren\'t any classes on Sunday.」的 aren\'t、複數 classes 和 on 都正確。其他三句要改成：Are there any trees…、are cleaning、There are a lot of children…（children 是複數）。'},

      {section: '三、閱讀測驗（每題 5 分，共 20 分）', level: '易', passage: 'pr', stem: 'What are some children doing in the library?', options: ['They\'re dancing.', 'They\'re taking photos.', 'They\'re listening to stories.', 'They\'re making sandwiches.'], answer: 2, explain: '文章說「In the library, some children are listening to stories.」，表中圖書館的活動也是 Story Time。跳舞和拍照都在體育館，做三明治的是 Ella。'},
      {level: '中', passage: 'pr', stem: 'Where is Jay\'s dad?', options: ['In the gym.', 'Near the gate.', 'In the library.', 'In Room 102.'], answer: 0, explain: '文章先說體育館裡有學生在跳舞，接著說「My dad is there, too.」，there 指的就是 the gym。在大門附近的是 Ella。'},
      {level: '難', passage: 'pr', stem: 'Which is true?（哪一句是對的？）', options: ['Jay is playing basketball now.', 'The Open Day is on Sunday.', 'There is only one food table near the gate.', 'Ella is Jay\'s classmate.'], wide: true, answer: 3, explain: 'Jay 說「My classmate Ella」，所以 Ella 是他的同學。開放日在星期六；食物攤有三桌；籃球賽下午兩點才開始，現在是早上十點半。'},
      {level: '難', passage: 'pr', stem: 'Mia can only be at the Open Day from（從）1:00 p.m. to 3:00 p.m. What can she do there?', options: ['Join the art class.', 'Watch the basketball game.', 'Listen to stories.', 'Watch the dance show.'], answer: 1, explain: '下午一點到三點之間的活動只有 2:00–3:00 的 Basketball Game。故事時間、舞蹈表演和美術課都在中午十二點以前結束。'},

      {section: S4, type: 'fill', level: '易', stem: SPELL + 'There are seven days in a w _ _ k.', answer: ['week'], say: 'week', explain: '一週有七天，「週」是 week，中間是兩個 e。weak（虛弱的）發音相同，但意思不對。'},
      {type: 'fill', level: '中', stem: SPELL + 'It\'s time for dinner. The children are h _ _ _ _ y. Let\'s make some noodles.', answer: ['hungry'], say: 'hungry', explain: '到了晚餐時間，孩子們「餓了」是 hungry，共六個字母。注意是 u 不是 a，angry 是生氣的。'},
      {type: 'fill', level: '中', stem: '把括號裡的動詞改成正確的形式，填一個字：<br>Look! Ben is ______ ( put ) his toys in the box.', answer: ['putting'], say: '', explain: 'Look! 和 is 表示正在做，動詞要加 ing。put 要重複字尾 t 再加 ing，寫成 putting。'}
    ])
  );
})();
