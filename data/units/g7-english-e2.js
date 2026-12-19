/* 英語第二次段考範圍單元考：e3 Lesson 3、e4 Lesson 4、er2 Review 2 */
(function () {
  const A = window.ART, {svg, g, text, tag, kid, ball, apple, desk, chair, boxClosed, bookFlat, O} = A;
  const SKIN = '#ffd9bd';
  const ln = (d, c, w) => `<path d='${d}' fill='none' stroke='${O}' stroke-width='${w + 3}'/><path d='${d}' fill='none' stroke='${c}' stroke-width='${w}'/>`;
  const bg = `<rect x='0' y='0' width='150' height='110' rx='10' fill='var(--il-wall)'/><path d='M0 88 h150 v12 q0 10 -10 10 h-130 q-10 0 -10 -10z' fill='var(--il-floor)'/>`;
  const pic = b => svg(150, 110, bg + b, '');
  const bx = (x, y, w = 40, h = 32) => g(x, y, boxClosed(w, h));

  /* 球和箱子 */
  const ballBetween = pic(bx(8, 64, 42) + bx(100, 64, 42) + ball(75, 82, 15));
  const ballBeside = pic(bx(8, 64, 42) + bx(54, 64, 42) + ball(120, 82, 15));
  const ballOn = pic(bx(8, 64, 42) + bx(100, 64, 42) + ball(121, 42, 13));
  /* 書、書桌、椅子 */
  const books = (x, y) => g(x, y, bookFlat(32, 9, '#e2574c')) + g(x + 3, y - 9, bookFlat(28, 9, '#4f8fe8'));
  const room = (x, y) => pic(g(4, 46, desk(86, 38)) + g(102, 64, chair(40, 34, 36)) + books(x, y));
  /* 兩個箱子與蘋果 */
  const appleBall = [pic(bx(54, 62, 46, 36) + ball(77, 38, 14) + apple(120, 86, 11) + apple(24, 86, 11)), pic(bx(54, 62, 46, 36) + apple(66, 42, 10) + apple(88, 42, 10) + ball(122, 84, 14)), pic(bx(54, 62, 46, 36) + ball(24, 84, 14) + apple(118, 86, 11) + apple(140, 86, 8))];

  /* 小朋友做動作 */
  const body = (x, c) => `<path d='M${x - 11} 52 h22 l6 34 h-34z' fill='${c}' stroke='${O}' stroke-width='1.8'/>`;
  const sing = pic(ln('M68 86 V102 M82 86 V102', SKIN, 5) + body(75, '#6cc58a') + ln('M85 60 L97 70 L93 48', SKIN, 5) + kid(75, 34, 'b', 18) + `<rect x='89' y='40' width='6' height='14' rx='2' fill='#555d6e' stroke='${O}' stroke-width='1.4'/><circle cx='92' cy='37' r='5.5' fill='#aab2c0' stroke='${O}' stroke-width='1.6'/><ellipse cx='75' cy='43' rx='4.5' ry='5.5' fill='#b3304a' stroke='${O}' stroke-width='1.6'/>`
    + [[112, 34], [128, 20]].map(([x, y]) => `<ellipse cx='${x}' cy='${y}' rx='4.5' ry='3.5' fill='var(--ink)'/><path d='M${x + 4} ${y} v-14 q7 3 6 8' fill='none' stroke='var(--ink)' stroke-width='2'/>`).join(''));
  const draw = pic(body(75, '#6cc58a') + kid(75, 34, 'b', 18) + `<rect x='26' y='82' width='8' height='22' fill='#a86d3c' stroke='${O}' stroke-width='1.6'/><rect x='116' y='82' width='8' height='22' fill='#a86d3c' stroke='${O}' stroke-width='1.6'/><rect x='18' y='77' width='114' height='10' rx='3' fill='#e0a668' stroke='${O}' stroke-width='1.8'/><polygon points='68,76 75,57 120,57 118,76' fill='#fff' stroke='${O}' stroke-width='1.6'/><path d='M86 72 v-6 l6 -5 l6 5 v6z' fill='#ffc62b' stroke='${O}' stroke-width='1.2'/><circle cx='109' cy='65' r='3' fill='#e84a5f'/>` + ln('M66 60 L54 72 L72 69', SKIN, 5) + `<path d='M72 70 L83 63' stroke='${O}' stroke-width='5.5'/><path d='M72 70 L83 63' stroke='#4f8fe8' stroke-width='2.8'/>`);
  const hoop = pic(ln('M54 86 V102 M68 86 V102', SKIN, 5) + body(61, '#6cc58a') + ln('M71 58 L82 48 L84 36 M51 58 L42 70', SKIN, 5) + kid(58, 34, 'b', 18) + `<circle cx='88' cy='25' r='12' fill='#f28c38' stroke='${O}' stroke-width='1.8'/><path d='M76 25 h24 M88 13 v24 M80 16 q7 9 0 18 M96 16 q-7 9 0 18' fill='none' stroke='${O}' stroke-width='1.3'/><path d='M140 102 V22' stroke='var(--mute)' stroke-width='5'/><rect x='131' y='10' width='7' height='34' rx='2' fill='#fff' stroke='${O}' stroke-width='1.8'/><path d='M131 37 h-22' stroke='#d94a5c' stroke-width='4'/><path d='M111 39 l4 17 h10 l4 -17 M118 39 l3 17 M124 39 l-4 17' fill='none' stroke='var(--ink)' stroke-width='1.3'/>`);

  /* 禁止標誌 */
  const no = b => svg(150, 110, `<rect x='0' y='0' width='150' height='110' rx='10' fill='var(--il-wall)'/><circle cx='75' cy='55' r='46' fill='#fff' stroke='#d94a5c' stroke-width='7'/>${b}<path d='M43 23 L107 87' stroke='#d94a5c' stroke-width='6'/>`, '');
  const camera = `<rect x='48' y='42' width='54' height='36' rx='6' fill='#5b6475' stroke='${O}' stroke-width='2'/><rect x='62' y='34' width='20' height='10' rx='3' fill='#5b6475' stroke='${O}' stroke-width='2'/><circle cx='75' cy='60' r='12' fill='#cfe3fb' stroke='${O}' stroke-width='2'/><circle cx='75' cy='60' r='5' fill='#3f6fc4'/><circle cx='95' cy='49' r='3' fill='#ffd24d'/>`;
  const food = `<path d='M46 58 q0 -20 21 -20 q21 0 21 20z' fill='#f0b25a' stroke='${O}' stroke-width='2'/><path d='M45 60 h44' stroke='#5fb04a' stroke-width='5'/><rect x='46' y='63' width='42' height='6' fill='#7a4a2a' stroke='${O}' stroke-width='1.5'/><rect x='46' y='69' width='42' height='8' rx='4' fill='#f0b25a' stroke='${O}' stroke-width='2'/><path d='M94 46 h17 l-3 31 h-11z' fill='#8ec9f5' stroke='${O}' stroke-width='2'/><path d='M102 46 l4 -13' stroke='${O}' stroke-width='2.5'/>`;
  const bike = `<circle cx='54' cy='66' r='13' fill='none' stroke='${O}' stroke-width='3'/><circle cx='97' cy='66' r='13' fill='none' stroke='${O}' stroke-width='3'/><path d='M54 66 L65 46 H89 L76 66 H54 M65 46 L76 66 M97 66 L87 38 h9 M60 44 h10' fill='none' stroke='#3f6fc4' stroke-width='3.5'/>`;

  /* 一家三口站位：大人高、小孩矮 */
  const stand = (x, kind, big, c) => big
    ? `<path d='M${x - 12} 46 h24 l6 52 h-36z' fill='${c}' stroke='${O}' stroke-width='1.8'/>${kid(x, 28, kind, 18)}` : `<path d='M${x - 9} 74 h18 l4 24 h-26z' fill='${c}' stroke='${O}' stroke-width='1.8'/>${kid(x, 62, kind, 14)}`;
  const trio = (a, b, c) => pic([a, b, c].map((t, i) => { const x = [28, 75, 122][i]; return t === 'M' ? stand(x, 'a', true, '#c9a0e0') : t === 'D' ? stand(x, 'b', true, '#7aa7e8') : t === 'girl' ? stand(x, 'a', false, '#f48fb1') : stand(x, 'b', false, '#6cc58a'); }).join(''));

  /* 題目大圖 */
  const deskFig = svg(300, 170, `<rect x='2' y='2' width='296' height='166' rx='12' fill='var(--il-wall)'/><path d='M2 140 h296 v16 q0 12 -12 12 h-272 q-12 0 -12 -12z' fill='var(--il-floor)'/>` + g(20, 72, desk(150, 66)) + apple(62, 56, 15) + ball(95, 135, 16) + bx(204, 106, 64, 46), '書桌、蘋果、球和箱子');
  const tick = (x, y, ok) => ok ? `<circle cx='${x}' cy='${y}' r='12' fill='var(--greensoft)' stroke='var(--green)' stroke-width='2'/><path d='M${x - 6} ${y} l4 5 l8 -10' fill='none' stroke='var(--green)' stroke-width='3'/>` : `<circle cx='${x}' cy='${y}' r='12' fill='var(--redsoft)' stroke='var(--red)' stroke-width='2'/><path d='M${x - 5} ${y - 5} l10 10 M${x + 5} ${y - 5} l-10 10' stroke='var(--red)' stroke-width='3'/>`;
  const canTable = svg(300, 170, `<rect x='4' y='4' width='292' height='162' rx='12' fill='var(--paper)' stroke='var(--mute)' stroke-width='2'/><path d='M4 46 h292 M4 106 h292 M76 4 v162 M149 4 v162 M222 4 v162' stroke='var(--line)' stroke-width='2'/>` + text(112, 31, 'swim', {fs: 16, fw: 700}) + text(185, 31, 'sing', {fs: 16, fw: 700}) + text(259, 31, 'cook', {fs: 16, fw: 700}) + text(40, 81, 'Amy', {fs: 16, fw: 700}) + text(40, 141, 'Ben', {fs: 16, fw: 700})
    + tick(112, 76, true) + tick(185, 76, false) + tick(259, 76, true) + tick(112, 136, false) + tick(185, 136, false) + tick(259, 136, true), 'Amy 和 Ben 會不會做這些事');
  const rules = svg(280, 206, `<path d='M60 180 v22 M220 180 v22' stroke='#a86d3c' stroke-width='10'/><rect x='6' y='6' width='268' height='176' rx='12' fill='var(--paper)' stroke='var(--green)' stroke-width='3'/><path d='M22 42 h236' stroke='var(--line)' stroke-width='2'/>` + text(140, 32, 'Park Rules（規定）', {fs: 16, fw: 700})
    + [['swim', false], ['cook', false], ['take photos', true], ['walk your dog', false]].map(([t, ok], i) => tick(44, 62 + i * 32, ok) + text(72, 67 + i * 32, t, {fs: 16, a: 'start'})).join(''), '公園規定牌');

  /* 重點卡圖 */
  const panel = (x, y, w, h, c) => `<rect x='${x}' y='${y}' width='${w}' height='${h}' rx='12' fill='var(--${c}soft)' stroke='var(--${c})' stroke-width='2'/>`;
  const posCell = [['in', (x, y) => ball(x, y - 8, 13) + `<path d='M${x - 22} ${y - 8} h44 v30 h-44z' fill='#d99a5b' stroke='${O}' stroke-width='1.8'/>`], ['on', (x, y) => bx(x - 20, y, 40, 22) + ball(x, y - 20, 11)], ['under', (x, y) => g(x - 34, y - 14, desk(68, 24)) + ball(x, y + 13, 8)],
    ['behind', (x, y) => ball(x + 14, y - 14, 13) + bx(x - 22, y - 6, 40, 28)], ['next to', (x, y) => bx(x - 34, y - 6, 36, 28) + ball(x + 18, y + 10, 12)], ['between', (x, y) => bx(x - 46, y, 28, 22) + bx(x + 18, y, 28, 22) + ball(x, y + 11, 10)]];
  const n3 = svg(340, 220, posCell.map(([t, f], i) => { const x = 4 + (i % 3) * 113, y = 4 + Math.floor(i / 3) * 108; return panel(x, y, 106, 102, ['blue', 'green', 'yellow', 'red', 'blue', 'green'][i]) + f(x + 53, y + 46) + text(x + 53, y + 92, t, {fs: 16, fw: 700}); }).join(''), '位置介系詞');
  const slot = (x, y, w, t, c) => `<rect x='${x}' y='${y}' width='${w}' height='38' rx='10' fill='var(--${c}soft)' stroke='var(--${c})' stroke-width='2'/>${text(x + w / 2, y + 25, t, {fs: 16, fw: 700})}`;
  const n4 = svg(340, 206, [['直述句', [['Tom', 'blue', 86], ['can', 'red', 86], ['dance.', 'green', 86]]], ['問句', [['Can', 'red', 86], ['Tom', 'blue', 86], ['dance?', 'green', 86]]], ['What', [['What', 'yellow', 64], ['can', 'red', 58], ['Tom', 'blue', 62], ['do?', 'green', 58]]]].map(([n, ss], i) => { const y = 8 + i * 68; let x = 64; return text(30, y + 24, n, {fs: 14, fw: 700}) + ss.map(([t, c, w]) => { const r = slot(x, y, w, t, c); x += w + 7; return r; }).join(''); }).join('')
    + `<path d='M4 57 h332 M4 125 h332' stroke='var(--line)' stroke-width='2'/>` + text(200, 200, '不管是誰，can 後面都用原形', {fs: 14, fw: 700, c: 'var(--red)'}), 'can 的句型');
  const nr = svg(340, 212, [['要做', '動詞原形', 'Sit down.', 'green'], ['要⋯⋯（形容詞）', 'Be＋形容詞', 'Be quiet.', 'blue'], ['不要', 'Don\'t＋原形', 'Don\'t be late.', 'red'], ['一起', 'Let\'s＋原形', 'Let\'s go.', 'yellow']].map(([a, b, c, k], i) => { const y = 5 + i * 52; return panel(4, y, 332, 46, k) + text(16, y + 29, a.replace('（形容詞）', ''), {fs: 15, fw: 700, a: 'start'}) + text(140, y + 29, b, {fs: 15, fw: 700, c: 'var(--red)'}) + text(324, y + 29, c, {fs: 15, fw: 700, a: 'end'}); }).join(''), '祈使句四種說法');

  const b = `<span class='blank'>　</span>`;
  const unit = (key, no, title, scope, note, passages, questions) => ({grade: 7, subject: 'english', key, exam: 2, no, title, scope, minutes: 20, note, passages, questions: questions.map(q => ({points: 5, topic: `${no} ${title}`, ...q}))});
  const S1 = '一、聽力（每題 5 分，共 20 分）', S2 = '二、字彙與文法選擇（每題 5 分，共 45 分）', S3 = '三、閱讀測驗（每題 5 分，共 20 分）', S4 = '四、拼字與填充（每題 5 分，共 15 分）';
  const PIC = '聽句子，選出正確的圖。', QA = '聽句子，選出最適當的回答。', DIA = '聽對話和問題，選出正確的答案。';
  const SPELL = '依句意拼出完整的單字：<br>';

  (window.UNITS = window.UNITS || []).push(
    unit('e3', 'Lesson 3', 'Let\'s Get Some Ideas from RoomGPT', 'Where 問答、位置介系詞、祈使句（Be、Don\'t、Let\'s）、受格代名詞，房間的單字', {
      hook: '全家最神祕的地方是你的房間：東西明明在裡面，卻只有媽媽找得到。',
      fig: n3, figcap: '球在哪裡？以箱子或桌子為準來看。',
      points: ['Where is＋一個？Where are＋兩個以上？回答用 It\'s 或 They\'re 加位置。', 'next to、beside 是「在旁邊」，near 是「在附近」，in front of 是「在前面」。', '在兩者中間：between A <b>and</b> B。', '祈使句用動詞原形開頭：Sit down.；遇到形容詞先放 Be：Be nice.', '不要做用 Don\'t，一起做用 Let\'s，後面都接動詞原形。'],
      mnemonic: 'in 裡 on 上 under 下，behind 在後 between 夾；Don\'t 和 Let\'s 帶原形，碰到形容詞 be 先行。',
      trap: '「不要難過」是 Don\'t <b>be</b> sad.，因為 sad 是形容詞。還有 behind 後面不加 of，但 in front 後面一定要 of。',
      joke: '「我的作業在哪裡？」老師也很想知道，而且已經問了三天。'
    }, {
      p3: {title: 'My New Bedroom', html: `<p>Hi, I\'m Amy. This is my new bedroom. It isn\'t big, but it\'s very quiet. My bed is <b>(1)</b>${b} the window and the desk. My books are on the desk, and my bag is under it. <b>(2)</b>${b} is Momo, my cat? Is she on the chair? No. Is she in the box? No. Look at the blanket（毛毯）on my bed. She\'s under <b>(3)</b>${b}! Now my little brother is in front of the door. "Come in, Ben, but please <b>(4)</b>${b} on my bed. It\'s new!"</p>`}
    }, [
      {section: S1, level: '易', stem: PIC, listen: 'M: The ball is between the two boxes.', options: [ballBetween, ballBeside, ballOn], answer: 0, explain: 'between 是「在兩個東西中間」，球左右各有一個箱子。球在旁邊是 next to，球在箱子上面是 on the box。'},
      {level: '中', stem: PIC, listen: "W: The books aren't on the desk. They're under the chair.", options: [room(28, 37), room(30, 89), room(102, 89)], answer: 2, explain: 'aren\'t on the desk 表示不在書桌上，under the chair 是在椅子下面。只聽到 desk 就選書桌，會漏掉 aren\'t。'},
      {level: '易', stem: QA, listen: 'M: Where are your parents?', options: ['He\'s in the living room.', 'They\'re in the kitchen.', 'They\'re very nice.'], answer: 1, explain: 'Where 問在哪裡，parents 是複數，回答 They\'re in the kitchen.。He\'s 只說一個人；very nice 沒有說出地點。'},
      {level: '中', stem: DIA, listen: "W: Ben, your smartphone isn't in the living room.\nM: Is it in my bedroom?\nW: No. Look! It's on the table in the dining room.\nQ: Where is Ben's smartphone?", options: ['In his bedroom.', 'In the living room.', 'In the dining room.'], answer: 2, explain: '女生最後說「It\'s on the table in the dining room.」，手機在飯廳的桌上。客廳和臥室都已經被否定了。'},

      {section: S2, level: '易', stem: '看下圖，選出正確的句子。', fig: deskFig, options: ['The ball is on the desk.', 'The apple is under the desk.', 'The ball is in the box.', 'The box is next to the desk.'], wide: true, answer: 3, explain: '箱子在書桌旁邊，用 next to。球在書桌下面（under），蘋果在書桌上面（on），兩個位置不要看反。'},
      {level: '易', stem: `A: ${b} my shoes?<br>B: They\'re under the bed.`, options: ['Where is', 'Where are', 'What are', 'Who are'], answer: 1, explain: '回答是位置，所以用 Where；my shoes 是複數，be 動詞用 are。'},
      {level: '易', stem: `Please ${b} quiet. Grandma is in the bedroom.`, options: ['be', 'is', 'are', 'do'], answer: 0, explain: '祈使句用動詞原形開頭。quiet 是形容詞，前面要加 be 動詞的原形 be。'},
      {level: '中', stem: `${b} late again, Ken. The class is at eight.`, options: ['Not be', 'Don\'t', 'Isn\'t', 'Don\'t be'], answer: 3, explain: '「不要……」用 Don\'t＋動詞原形。late 是形容詞，要先加 be，所以是 Don\'t be late。只寫 Don\'t 少了 be。'},
      {level: '易', stem: `A: Let\'s ${b} to the park.<br>B: Good idea!`, options: ['going', 'to go', 'go', 'goes'], answer: 2, explain: 'Let\'s 後面直接接動詞原形 go，表示「我們一起去……吧」，不加 to，也不加 ing。'},
      {level: '中', stem: `My house is between the school ${b} the park.`, options: ['and', 'or', 'with', 'to'], answer: 0, explain: '「在 A 和 B 中間」固定用 between A and B，不能把 and 換成 with 或 to。'},
      {level: '中', stem: `My father is a cook. At home, he\'s always（總是）in the ${b}. Dinner is ready（準備好了）!`, options: ['bedroom', 'kitchen', 'classroom', 'bed'], answer: 1, explain: '爸爸是廚師，在家煮晚餐的地方是 kitchen（廚房）。bedroom 是臥室；classroom 在學校，不在家裡。'},
      {level: '易', stem: `This smartphone is NT$45,000. It\'s very ${b}.`, options: ['quiet', 'young', 'expensive', 'warm'], answer: 2, explain: '一支手機要四萬五千元，很「貴」，用 expensive。quiet 是安靜的，warm 是溫暖的，young 是年輕的，都和價錢無關。'},
      {level: '難', stem: '下列哪一個句子的文法正確？', options: ['Please wait for me in front of the house.', 'Where your pencils are?', 'Let\'s are good friends.', 'The dog is next the door.'], wide: true, answer: 0, explain: '祈使句 Please wait for me 和 in front of 都正確。其他三句要改成：Where are your pencils（be 動詞放前面）、Let\'s be good friends.（接原形 be）、next to the door（要有 to）。'},

      {section: '三、克漏字（每題 5 分，共 20 分）', level: '易', passage: 'p3', stem: '文章中的空格 (1) 應該填入哪一個？', options: ['in', 'on', 'between', 'next'], answer: 2, explain: '後面是「the window and the desk」，兩個東西用 and 連接，所以用 between，床在窗戶和書桌中間。next 後面要有 to。'},
      {level: '中', passage: 'p3', stem: '文章中的空格 (2) 應該填入哪一個？', options: ['What', 'Who', 'How', 'Where'], answer: 3, explain: '後面接著問「在椅子上嗎？在箱子裡嗎？」，是在找貓，所以用 Where 問貓在哪裡。'},
      {level: '難', passage: 'p3', stem: '文章中的空格 (3) 應該填入哪一個？', options: ['her', 'it', 'she', 'they'], answer: 1, explain: '貓在毛毯下面，the blanket 是一個東西，用 it 代替。her 指貓自己，意思不通；介系詞 under 後面要用受格，不能用 she 或 they。'},
      {level: '中', passage: 'p3', stem: '文章中的空格 (4) 應該填入哪一個？', options: ['don\'t jump', 'not jump', 'jumping', 'isn\'t jump'], answer: 0, explain: 'Amy 的床是新的，請弟弟不要在上面跳。請人不要做某件事用 don\'t＋動詞原形，所以是 please don\'t jump。'},

      {section: S4, type: 'fill', level: '易', stem: SPELL + 'This is a p _ _ _ o of my family. My mom is next to me.', answer: ['photo'], say: 'photo', explain: '全家人的「照片」是 photo，共五個字母，ph 發 f 的音。'},
      {type: 'fill', level: '中', stem: SPELL + 'Please wash your hands in the b _ _ _ _ _ _ m.', answer: ['bathroom'], say: 'bathroom', explain: '洗手的地方是 bathroom（浴室、廁所），由 bath＋room 組成，共八個字母。bedroom 只有七個字母，意思是臥室。'},
      {type: 'fill', level: '難', stem: '依中文提示填一個字：<br>The cat is ______ the door.（貓在門的後面。）', answer: ['behind'], say: '', explain: '「在……後面」是 behind，後面直接接名詞，不加 of。相反的「在……前面」是 in front of。'}
    ]),

    unit('e4', 'Lesson 4', 'I Can Listen to Their Songs Again and Again', '助動詞 can 的肯定句、否定句、Yes／No 問答、What／Where＋can，行人安全與音樂的單字', {
      hook: 'can 是英文裡最好相處的字：不管後面是誰，它都不變臉。要是每位同學都這樣就好了。',
      fig: n4, figcap: '問句只要把 can 搬到人的前面，動詞一直是原形。',
      points: ['can 表示「會、能、可以」，後面接動詞原形，主詞是誰都不變。', '否定用 can\'t 或 cannot：He can\'t swim.', '問句把 can 放前面：Can he cook? 回答 Yes, he can.／No, he can\'t.', 'What can you do?（你會做什麼？）Where can we swim?（我們可以在哪裡游泳？）', 'Can I…? 可以請求允許，Can you…? 可以請人幫忙。'],
      mnemonic: 'can 後原形不加 s，問句 can 往前移；用 can 問就用 can 答，can\'t 就是不可以。',
      trap: '主詞是 he 或 she 時，也是 He <b>can play</b>，不是 cans play，也不是 can plays。',
      joke: '問你會不會背單字，答 Yes, I can.；問你背了沒，空氣突然很安靜。'
    }, {
      p4: {title: 'Our Class Show（表演）', html: `<p>Hi, I\'m Ben. Our class show is in Room 305. What can we do in the show?</p><p>Amy can sing very well, and her voice is beautiful, but she can\'t dance. Leo can play the guitar（吉他）, and he can sing, too. Kate can\'t sing or dance, but she can draw. She can make some big pictures for the show. I can\'t play the guitar, but I can take photos of my friends.</p><p>Can you come to our show? You can sit in our classroom and listen to some special songs. You can take photos, too. But please don\'t talk on your phone, and don\'t be late!</p>`}
    }, [
      {section: S1, level: '易', stem: PIC, listen: "W: My brother can't draw, but he can sing very well.", options: [draw, sing, hoop], answer: 1, explain: 'can\'t draw 是不會畫畫，can sing 是會唱歌，所以選拿麥克風唱歌的圖。but 後面的內容是重點。'},
      {level: '易', stem: PIC, listen: "M: You can't take photos here.", options: [no(food), no(bike), no(camera)], answer: 2, explain: 'can\'t take photos 是不可以拍照，選畫著相機的禁止標誌。另外兩張是禁止飲食和禁止騎腳踏車。'},
      {level: '易', stem: QA, listen: 'W: Can your sister play the piano?', options: ['Yes, she can.', 'Yes, she is.', 'No, I can\'t.'], answer: 0, explain: '用 Can 問，就用 can 回答；your sister 用 she 代替，所以是 Yes, she can.。No, I can\'t. 的主詞說成自己了。'},
      {level: '中', stem: DIA, listen: "M: Where can we get some new songs?\nW: We can download them here.\nM: Can I use your smartphone?\nW: Sorry, you can't. But you can use my computer.\nQ: What can the boy use?", options: ['The girl\'s smartphone.', 'The girl\'s computer.', 'His bike.'], answer: 1, explain: '女生說「you can use my computer」，所以男生可以用她的電腦。借手機被拒絕了（Sorry, you can\'t.）。'},

      {section: S2, level: '易', stem: '下圖是 Amy 和 Ben 會做與不會做的事，選出正確的句子。', fig: canTable, options: ['Amy can swim, but Ben can\'t.', 'Ben can sing, but Amy can\'t.', 'Amy and Ben can sing.', 'Ben can\'t cook.'], wide: true, answer: 0, explain: 'swim 那一欄 Amy 打勾、Ben 打叉，所以 Amy 會游泳，Ben 不會。兩個人都不會唱歌，也都會煮飯。'},
      {level: '易', stem: `My cousin ${b} very well.`, options: ['cans sing', 'can sings', 'can singing', 'can sing'], answer: 3, explain: 'can 不加 s，後面的動詞用原形，所以是 can sing。主詞是 my cousin 一個人時也一樣。'},
      {level: '中', stem: `A: ${b} can I download the song?<br>B: On this website（網站）.`, options: ['Who', 'What', 'Where', 'How old'], answer: 2, explain: '回答「在這個網站上」是位置，所以用 Where 問。What 問什麼東西，Who 問誰。'},
      {level: '中', stem: `A: What can you do?<br>B: ${b}`, options: ['Yes, I can.', 'I can draw animals.', 'I\'m a student.', 'No, you can\'t.'], answer: 1, explain: 'What can you do? 問會做什麼，要說出會做的事。What 問句不能只回答 Yes 或 No；I\'m a student. 是說身分。'},
      {level: '中', stem: `A: Can you and your sister cook?<br>B: No, ${b}.`, options: ['we can\'t', 'she can\'t', 'I\'m not', 'they can\'t'], answer: 0, explain: 'you and your sister 包含回答的人，用 we 回答；用 Can 問就用 can\'t 答，所以是 No, we can\'t.。'},
      {level: '易', stem: `${b}! The light is red, and the cars are fast. Don\'t cross the road.`, options: ['Guess what', 'Sit down', 'Watch out', 'Good morning'], answer: 2, explain: '紅燈、車子又快，要提醒別人「小心」，用 Watch out。Guess what? 是「你猜怎麼著」，用在分享消息。'},
      {level: '易', stem: `Please be quiet. You\'re very ${b}, and I can\'t sleep.`, options: ['special', 'early', 'real', 'noisy'], answer: 3, explain: '請對方安靜，又說睡不著，表示對方很「吵」，用 noisy。special 是特別的，early 是早的。'},
      {level: '易', stem: `Don\'t walk on the road. Walk on the ${b}.`, options: ['song', 'sidewalk', 'voice', 'user'], answer: 1, explain: '走路不要走在車道上，要走在 sidewalk（人行道）上。song 是歌曲，voice 是聲音，user 是使用者。'},
      {level: '難', stem: '下列哪一個句子的文法正確？', options: ['Can he plays basketball?', 'What you can see?', 'My parents cans cook.', 'Where can we sit down?'], wide: true, answer: 3, explain: '「Where can we sit down?」的順序是疑問詞＋can＋人＋動詞原形，正確。其他三句要改成：Can he play…、What can you see、My parents can cook.。'},

      {section: S3, level: '易', passage: 'p4', stem: 'What can Kate do for the show?', options: ['Sing.', 'Make pictures.', 'Dance.', 'Play the guitar.'], answer: 1, explain: '文章說 Kate 不會唱歌也不會跳舞，但「She can make some big pictures for the show.」，她可以畫大圖。彈吉他的是 Leo。'},
      {level: '中', passage: 'p4', stem: 'Who can sing?', options: ['Amy and Leo.', 'Amy and Kate.', 'Leo and Kate.', 'Kate and Ben.'], answer: 0, explain: 'Amy「can sing very well」，Leo 會彈吉他，「he can sing, too」。Kate 不會唱歌，文章沒有說 Ben 會唱歌。'},
      {level: '中', passage: 'p4', stem: 'What can\'t people do at the show?', options: ['Sit in the classroom.', 'Listen to songs.', 'Take photos.', 'Talk on the phone.'], answer: 3, explain: '最後一句說「please don\'t talk on your phone」，不可以講電話。坐在教室、聽歌和拍照，文章都說 You can。'},
      {level: '難', passage: 'p4', stem: 'Which is true?（哪一句是對的？）', options: ['Ben can play the guitar.', 'Amy can dance very well.', 'The show is in a classroom.', 'People can be late for the show.'], wide: true, answer: 2, explain: '文章說表演在 Room 305，又說「You can sit in our classroom」，所以在教室裡。Ben 不會彈吉他，Amy 不會跳舞，文章也請大家不要遲到。'},

      {section: S4, type: 'fill', level: '難', stem: SPELL + 'Don\'t sit on the g _ _ _ _ d. Here\'s a chair for you.', answer: ['ground'], say: 'ground', explain: '有椅子可以坐，不要坐在「地上」，地面是 ground，共六個字母，中間是 ou。'},
      {type: 'fill', level: '中', stem: SPELL + 'Don\'t sit on the desk, Ken. Please s _ _ _ d up.', answer: ['stand'], say: 'stand', explain: '叫 Ken 不要坐在書桌上，要他「站起來」，是 stand up；相反的「坐下」是 sit down。祈使句用動詞原形，不加 s。'},
      {type: 'fill', level: '中', stem: '把句子改成否定句，填一個字：<br>My dad can drive. → My dad ______ drive.', answer: ["can't|can’t|cannot"], say: '', explain: 'can 的否定是 can\'t，也可以寫成 cannot，後面的動詞 drive 維持原形。'}
    ]),

    unit('er2', 'Review 2', 'Lesson 3–4 總複習', '混合 Lesson 3 和 Lesson 4：Where 問答、位置介系詞、祈使句、受格代名詞、can 的問答', {
      hook: '老師一天說最多的英文：Sit down.、Be quiet.、Don\'t be late.。恭喜，你已經聽力滿分了。',
      fig: nr, figcap: '四種祈使句，後面都是動詞原形。',
      points: ['祈使句前面沒有主詞 you，直接用動詞原形開頭。', 'can、Don\'t、Let\'s 後面的動詞都用原形。', '介系詞或動詞後面的人用受格：me、you、him、her、it、us、them。', '疑問詞＋be 動詞或 can＋主詞：Where <b>is it</b>? What <b>can I</b> do?', 'A: Can you help me? B: Sure. 是請人幫忙；Can I open the door? 是問可不可以。'],
      mnemonic: '我 me 他 him 她是 her，我們 us 他們 them；介系詞後用受格，順序別顛倒。',
      trap: '請大家聽「他們」說，是 listen to <b>them</b>，不是 listen to they。listen 後面還要有 to。',
      joke: 'Let\'s clean the classroom! 說這句話的人，通常會第一個消失。'
    }, {
      p5: {title: 'A Note from Mom', html: `<p>Ben and Amy,</p><p>Dad and I are at Uncle Jack\'s house now. Please read this note（紙條）.</p><p>1. Your lunch is in the kitchen. The noodles are on the table. The fruit is in the box next to the milk.</p><p>2. Amy, your math homework is on your desk. Ben can help you with it.</p><p>3. Ben, don\'t play the guitar（吉他）in the house. Grandma is in her bedroom, and she can\'t sleep with the noise. You can play it in the park.</p><p>4. You can watch TV, but don\'t sit in front of it. Sit on the sofa.</p><p>5. It\'s very cold, and you can\'t swim today.</p><p>Love,<br>Mom</p>`}
    }, [
      {section: S1, level: '中', stem: PIC, listen: 'W: The ball is on the box. The apples are next to the box.', options: [appleBall[1], appleBall[2], appleBall[0]], answer: 2, explain: '球要在箱子上面（on），蘋果要在箱子旁邊（next to）。兩個條件都要符合；第一張剛好相反，第二張的球也在旁邊。'},
      {level: '易', stem: PIC, listen: 'M: The girl is between her parents.', options: [trio('girl', 'M', 'D'), trio('M', 'girl', 'D'), trio('M', 'boy', 'D')], answer: 1, explain: 'between her parents 是「在爸媽中間」，而且是 girl（女孩）。第一張女孩站在最旁邊，第三張中間是男孩。'},
      {level: '易', stem: QA, listen: 'W: Where can I wash my hands?', options: ['In the bathroom.', 'Yes, you can.', 'They\'re my hands.'], answer: 0, explain: 'Where 問地點，回答 In the bathroom.。Where 問句不能用 Yes 回答。'},
      {level: '中', stem: DIA, listen: "W: Can you help me, Leo? My hat isn't in my room.\nM: Is it on the sofa?\nW: No.\nM: Look behind the kitchen door.\nW: Oh, it's here. Thank you!\nQ: Where is the hat?", options: ['On the sofa.', 'Behind the door.', 'In the girl\'s room.'], answer: 1, explain: 'Leo 請她看廚房的門後面，她說「Oh, it\'s here.」，所以帽子在門後面。沙發和房間都已經說 No 或 isn\'t。'},

      {section: S2, level: '易', stem: '看下圖的公園規定。What can people do in the park?', fig: rules, options: ['Swim.', 'Cook lunch.', 'Take photos.', 'Walk their dogs.'], answer: 2, explain: '只有 take photos 打勾，所以可以拍照。游泳、煮東西和遛狗都打叉，表示不可以。'},
      {level: '易', stem: `A: ${b} I sit here?<br>B: Sorry, you can\'t. This is my sister\'s chair.`, options: ['Can', 'Am', 'Let\'s', 'Don\'t'], answer: 0, explain: '回答是 you can\'t，所以用 Can I…? 問「我可以……嗎」。用 can 問，就用 can 或 can\'t 答。'},
      {level: '中', stem: `A: Where ${b} my glasses（眼鏡）?<br>B: ${b} in your bag.`, options: ['is; It\'s', 'is; They\'re', 'are; It\'s', 'are; They\'re'], answer: 3, explain: 'glasses 是複數，問句用 are，回答用 They\'re。眼鏡雖然只有一副，英文仍當作複數。'},
      {level: '中', stem: `The boys are very noisy. Please talk to ${b}.`, options: ['they', 'them', 'him', 'their'], answer: 1, explain: 'to 後面要用受格；The boys 是很多個男孩，用 them。him 只指一個男生；their 是「他們的」，後面要接名詞。'},
      {level: '中', stem: `${b} careful（小心的）! The ground is wet（溼的）.`, options: ['Are', 'Don\'t', 'Let\'s', 'Be'], answer: 3, explain: 'careful 是形容詞，請人「要小心」用 Be careful。Don\'t 和 Let\'s 後面都要接動詞原形，不能直接接形容詞。'},
      {level: '中', stem: `Ken can ${b} a bike, and his little sister ${b}, too.`, options: ['ride; can', 'rides; can', 'ride; cans', 'riding; is'], answer: 0, explain: 'can 後面接動詞原形 ride；妹妹「也會」，用 can 代替 can ride a bike，can 不加 s。'},
      {level: '易', stem: `This math problem is very ${b}. I can\'t do it.`, options: ['soft', 'late', 'hard', 'quiet'], answer: 2, explain: '數學題不會做，表示很「難」，用 hard。hard 也有「硬的」的意思；soft 是柔軟的，late 是遲到的。'},
      {level: '易', stem: `A: Guess what? I can play the guitar（吉他）now.<br>B: ${b}`, options: ['I\'m sorry.', 'Yes, you are.', 'It\'s on the bed.', 'Really? That\'s great!'], answer: 3, explain: '對方分享好消息，回答「真的嗎？太棒了！」最適當。I\'m sorry. 用在道歉，It\'s on the bed. 是回答東西的位置。'},
      {level: '難', stem: '下列哪一個句子的文法正確？', options: ['Don\'t noisy in the classroom.', 'What can we make in the kitchen?', 'Let\'s listens to a song.', 'Please help I with my homework.'], wide: true, answer: 1, explain: '「What can we make in the kitchen?」的順序正確。其他三句要改成：Don\'t be noisy…（形容詞前加 be）、Let\'s listen…（接原形）、Please help me…（動詞後用受格）。'},

      {section: S3, level: '易', passage: 'p5', stem: 'Where is the fruit?', options: ['Under the table.', 'On the sofa.', 'In a box.', 'On Amy\'s desk.'], answer: 2, explain: '紙條說「The fruit is in the box next to the milk.」，水果在牛奶旁邊的箱子裡。在 Amy 書桌上的是數學功課。'},
      {level: '易', passage: 'p5', stem: 'Who can help Amy with her homework?', options: ['Ben.', 'Dad.', 'Mom.', 'Grandma.'], answer: 0, explain: '第 2 點說「Ben can help you with it.」，it 指數學功課。爸媽都不在家，奶奶在臥室裡。'},
      {level: '中', passage: 'p5', stem: 'Where can Ben play the guitar?', options: ['In the living room.', 'In the park.', 'In his bedroom.', 'In the kitchen.'], answer: 1, explain: '媽媽說不要在家裡彈（don\'t play the guitar in the house），「You can play it in the park.」。客廳、臥室和廚房都在家裡。'},
      {level: '難', passage: 'p5', stem: 'Which is true?（哪一句是對的？）', options: ['Mom is in the kitchen now.', 'Ben and Amy can swim today.', 'Ben and Amy can\'t watch TV.', 'Grandma is in the house now.'], wide: true, answer: 3, explain: '紙條說「Grandma is in her bedroom」，所以奶奶在家。媽媽在 Jack 叔叔家；天氣冷不能游泳；可以看電視，只是不要坐在電視正前方。'},

      {section: S4, type: 'fill', level: '難', stem: SPELL + 'Excuse me, Ms. Lin. Can I ask you a q _ _ _ _ _ _ n?', answer: ['question'], say: 'question', explain: '「問問題」是 ask a question，question 共八個字母，q 後面一定接 u。'},
      {type: 'fill', level: '中', stem: SPELL + 'It\'s 5:00 in the morning. It\'s too e _ _ _ y for school.', answer: ['early'], say: 'early', explain: '早上五點上學「太早了」，用 early，共五個字母。相反詞是 late。'},
      {type: 'fill', level: '中', stem: '依中文提示填一個字（四個字母）：<br>My school is ______ the park.（我的學校在公園附近。）', answer: ['near'], say: '', explain: '「在……附近」是 near，後面直接接地點，不加 to。next to 是「緊鄰在旁邊」，而且是兩個字。'}
    ])
  );
})();
