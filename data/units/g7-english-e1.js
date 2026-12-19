/* 英語第一次段考範圍單元考：e1 Lesson 1（含 Get Ready）、e2 Lesson 2、er1 Review 1 */
(function () {
  const A = window.ART, {svg, text, tag, kid, O} = A;
  const SKIN = '#ffd9bd';
  const wall = `<rect x='0' y='0' width='150' height='110' rx='10' fill='var(--il-wall)'/>`, grass = `<path d='M0 90 h150 v10 q0 10 -10 10 h-130 q-10 0 -10 -10z' fill='#8ccf87'/>`;

  /* 職業人物（頭在 cx, cy） */
  const person = (cx, cy, job, kind = 'b') => {
    const bodyC = {farmer: '#5b86d6', cook: '#ffffff', doctor: '#ffffff'}[job];
    const b = `<path d='M${cx - 14} ${cy + 17} h28 q10 2 11 14 v22 h-50 v-22 q1 -12 11 -14z' fill='${bodyC}' stroke='${O}' stroke-width='1.8'/>`;
    const extra = job === 'farmer' ? `<path d='M${cx - 10} ${cy + 18} v14 h20 v-14' fill='none' stroke='#ffd24d' stroke-width='4'/><ellipse cx='${cx}' cy='${cy - 11}' rx='32' ry='6' fill='#f2cf7e' stroke='${O}' stroke-width='1.8'/><path d='M${cx - 17} ${cy - 12} q2 -19 17 -19 q15 0 17 19z' fill='#f2cf7e' stroke='${O}' stroke-width='1.8'/><path d='M${cx - 17} ${cy - 14} h34' stroke='#d94a5c' stroke-width='4'/>`
      : job === 'cook' ? `<path d='M${cx - 8} ${cy + 18} l8 9 l8 -9z' fill='#e84a5f' stroke='${O}' stroke-width='1.5'/><circle cx='${cx - 4}' cy='${cy + 36}' r='1.8' fill='${O}'/><circle cx='${cx + 6}' cy='${cy + 36}' r='1.8' fill='${O}'/><path d='M${cx - 15} ${cy - 10} v-9 q-11 -3 -8 -11 q4 -8 12 -5 q3 -7 11 -7 q8 0 11 7 q9 -2 12 5 q2 9 -8 11 v9z' fill='#fff' stroke='${O}' stroke-width='1.8'/><path d='M${cx - 15} ${cy - 16} h30' stroke='${O}' stroke-width='1.5'/>`
      : `<path d='M${cx} ${cy + 24} v29' stroke='${O}' stroke-width='1.5'/><path d='M${cx - 9} ${cy + 18} v10 q0 9 9 9 q9 0 9 -9 v-10' fill='none' stroke='#3f6fc4' stroke-width='3'/><circle cx='${cx}' cy='${cy + 39}' r='5' fill='#c7ccd6' stroke='${O}' stroke-width='1.6'/>`;
    return b + kid(cx, cy, kind, 17) + extra;
  };
  const one = job => svg(150, 110, wall + person(75, 52, job), '');
  const pair = (m, f) => svg(150, 110, wall + person(40, 52, m, 'b') + person(110, 52, f, 'a'), '');
  const shirt = n => svg(150, 110, wall + `<path d='M52 16 L24 30 L33 52 L45 46 V98 H105 V46 L117 52 L126 30 L98 16 Q75 32 52 16z' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='3'/>` + text(75, 76, n, {fs: 34, fw: 700}), '');

  /* 動物（頭在 0,0；高約 90） */
  const animal = (kind, x, y, s = 1) => {
    const c = {rabbit: '#ffffff', bear: '#a9754a', mouse: '#b9c0cc', monkey: '#a0683c'}[kind], st = `stroke='${O}' stroke-width='2'`;
    const ears = {
      rabbit: [-8, 8].map(d => `<ellipse cx='${d}' cy='-27' rx='6' ry='16' fill='${c}' ${st}/><ellipse cx='${d}' cy='-26' rx='2.5' ry='10' fill='#ffb7c5'/>`).join(''),
      bear: [-13, 13].map(d => `<circle cx='${d}' cy='-14' r='7' fill='${c}' ${st}/>`).join(''),
      mouse: [-17, 17].map(d => `<circle cx='${d}' cy='-13' r='11' fill='${c}' ${st}/><circle cx='${d}' cy='-13' r='6' fill='#ffb7c5'/>`).join(''),
      monkey: [-19, 19].map(d => `<circle cx='${d}' cy='0' r='7' fill='#f0c79a' ${st}/>`).join('')}[kind];
    const tail = {rabbit: '', bear: '', mouse: `<path d='M14 42 q20 6 18 -14' fill='none' stroke='${O}' stroke-width='3'/>`, monkey: `<path d='M14 40 q22 2 16 -18 q-4 -8 -9 -2' fill='none' stroke='${O}' stroke-width='4'/>`}[kind];
    const face = kind === 'monkey' ? `<path d='M0 -9 q-16 -5 -14 9 q2 14 14 14 q12 0 14 -14 q2 -14 -14 -9z' fill='#f0c79a'/>` : kind === 'bear' ? `<ellipse cx='0' cy='6' rx='9' ry='7' fill='#f0d3b0'/>` : '';
    const wh = kind === 'mouse' ? `<path d='M-8 6 l-14 -3 M-8 8 l-14 3 M8 6 l14 -3 M8 8 l14 3' stroke='${O}' stroke-width='1.3'/>` : '';
    return `<g transform='translate(${x} ${y}) scale(${s})'>${tail}<ellipse cx='0' cy='31' rx='17' ry='18' fill='${c}' ${st}/>${ears}<circle cx='0' cy='0' r='18' fill='${c}' ${st}/>${face}${wh}<circle cx='-6' cy='-2' r='2.2' fill='${O}'/><circle cx='6' cy='-2' r='2.2' fill='${O}'/><ellipse cx='0' cy='4' rx='3' ry='2.2' fill='${kind === 'rabbit' || kind === 'mouse' ? '#ff8fa3' : O}'/><path d='M-4 9 q4 4 8 0' fill='none' stroke='${O}' stroke-width='1.6'/></g>`;
  };
  const row = (kind, n) => svg(150, 110, wall + grass + (n === 1 ? animal(kind, 75, 54, .95) : [28, 75, 122].map(x => animal(kind, x, 64, .6)).join('')), '');
  /* 近的大、遠的小（遠山上） */
  const boy = (x, y, s) => `<g transform='translate(${x} ${y}) scale(${s})'><path d='M-10 18 h20 l4 34 h-28z' fill='#ffd24d' stroke='${O}' stroke-width='2'/><path d='M8 25 L25 27' stroke='${O}' stroke-width='8'/><path d='M8 25 L25 27' stroke='${SKIN}' stroke-width='5'/>${kid(0, 0, 'b', 19)}</g>`;
  const nearFar = (near, far) => svg(150, 110, wall + `<path d='M84 92 Q122 34 150 56 V100 H84z' fill='#b5dfae' stroke='#6fb56a' stroke-width='1.5'/>` + grass + animal(far, 124, 34, .42) + boy(24, 48, .85) + animal(near, 70, 60, .8), '');
  const bigSmall = (big, small) => svg(150, 110, wall + grass + animal(big, 48, 52, 1.05) + animal(small, 118, 78, .5), '');

  /* 家族樹 */
  const nm = (x, y, t, c) => `<rect x='${x - 31}' y='${y - 15}' width='62' height='30' rx='10' fill='var(--${c}soft)' stroke='var(--${c})' stroke-width='2'/>${text(x, y + 5, t, {fs: 15, fw: 700})}`;
  const tree = svg(320, 200, `<path d='M160 45 V66 M112 66 H208 M112 66 V86 M208 66 V86 M78 116 V156 M242 116 V156' fill='none' stroke='var(--mute)' stroke-width='2.5'/>` + nm(160, 30, 'May', 'red')
    + nm(44, 101, 'Lisa', 'red') + nm(112, 101, 'Tom', 'blue') + nm(208, 101, 'Kate', 'red') + nm(276, 101, 'Sam', 'blue') + nm(78, 171, 'Ben', 'blue') + nm(242, 171, 'Amy', 'red')
    + `<path d='M75 101 h6 M239 101 h6' stroke='var(--ink)' stroke-width='3'/><path d='M78 116 V101 M242 116 V101' stroke='var(--mute)' stroke-width='2.5'/>`, '家族樹');
  const zoo = svg(300, 170, `<rect x='2' y='2' width='296' height='166' rx='12' fill='var(--il-wall)'/><path d='M180 140 Q240 46 298 82 V140z' fill='#b5dfae' stroke='#6fb56a' stroke-width='1.5'/><path d='M2 138 h296 v18 q0 12 -12 12 h-272 q-12 0 -12 -12z' fill='#8ccf87'/>` + animal('monkey', 246, 48, .5) + boy(40, 84, 1.1) + animal('rabbit', 100, 104, .85) + animal('rabbit', 148, 104, .85) + tag(40, 24, 'Ben'), 'Ben 和動物');
  const idcard = svg(300, 170, `<rect x='4' y='4' width='292' height='162' rx='14' fill='var(--paper)' stroke='var(--blue)' stroke-width='2.5'/><rect x='16' y='18' width='84' height='100' rx='10' fill='var(--bluesoft)'/><path d='M36 118 q2 -34 22 -34 q20 0 22 34z' fill='#6cc58a' stroke='${O}' stroke-width='1.8'/>` + kid(58, 62, 'b', 23) + text(58, 144, 'Nick', {fs: 18, fw: 700})
    + [['Age（年齡）', '12'], ['School', 'Junior High'], ['Pets', 'two rabbits']].map(([k, v], i) => text(114, 34 + i * 46, k, {fs: 13, a: 'start', c: 'var(--mute)'}) + text(114, 54 + i * 46, v, {fs: 17, fw: 700, a: 'start'})).join(''), 'Nick 的資料卡');

  /* 重點卡圖 */
  const box = (x, y, w, h, c) => `<rect x='${x}' y='${y}' width='${w}' height='${h}' rx='12' fill='var(--${c}soft)' stroke='var(--${c})' stroke-width='2'/>`;
  const n1 = svg(340, 176, [['I', 'am', 'blue'], ['you', 'are', 'yellow'], ['he / she / it', 'is', 'green']].map(([a, b, c], i) => { const x = 8 + i * 111; return box(x, 8, 102, 92, c) + text(x + 51, 38, a, {fs: 16, fw: 700}) + `<path d='M${x + 51} 47 v10 m-5 -5 l5 6 l5 -6' fill='none' stroke='var(--ink)' stroke-width='2'/>` + text(x + 51, 86, b, {fs: 24, fw: 700, c: 'var(--red)'}); }).join('')
    + box(8, 112, 324, 56, 'red') + text(170, 135, 'He is a cook.', {fs: 16, fw: 700}) + text(170, 158, '問句：Is he a cook?', {fs: 16, fw: 700}), 'be 動詞配對');
  const n2 = svg(340, 226, text(128, 22, '近', {fs: 16, fw: 700}) + text(260, 22, '遠', {fs: 16, fw: 700}) + text(30, 84, '一個', {fs: 15, fw: 700}) + text(30, 180, '兩個', {fs: 15, fw: 700}) + text(30, 200, '以上', {fs: 15, fw: 700})
    + box(64, 32, 128, 90, 'blue') + box(200, 32, 128, 90, 'blue') + box(64, 130, 128, 90, 'green') + box(200, 130, 128, 90, 'green')
    + animal('rabbit', 128, 64, .56) + animal('rabbit', 264, 70, .34) + animal('rabbit', 106, 162, .56) + animal('rabbit', 150, 162, .56) + animal('rabbit', 248, 168, .34) + animal('rabbit', 280, 168, .34)
    + text(128, 113, 'this is', {fs: 16, fw: 700}) + text(264, 113, 'that is', {fs: 16, fw: 700}) + text(128, 211, 'these are', {fs: 16, fw: 700}) + text(264, 211, 'those are', {fs: 16, fw: 700}), '指示詞：近遠與數量');
  const n3 = svg(340, 216, [['一般', '加 s', 'dog → dogs', 'blue'], ['s, x, ch, sh', '加 es', 'fox → foxes', 'green'], ['子音＋y', '改 ies', 'baby → babies', 'yellow'], ['不規則', '直接背', 'mouse → mice', 'red']].map(([a, b, c, k], i) => { const y = 6 + i * 52; return box(4, y, 332, 46, k) + text(16, y + 29, a, {fs: 15, fw: 700, a: 'start'}) + text(148, y + 29, b, {fs: 15, fw: 700, c: 'var(--red)'}) + text(324, y + 29, c, {fs: 15, fw: 700, a: 'end'}); }).join(''), '名詞複數四種變化');

  const b = `<span class='blank'>　</span>`;
  const unit = (key, no, title, scope, note, passages, questions) => ({grade: 7, subject: 'english', key, exam: 1, no, title, scope, minutes: 20, note, passages, questions: questions.map(q => ({points: 5, topic: `${no} ${title}`, ...q}))});
  const S1 = '一、聽力（每題 5 分，共 20 分）', S2 = '二、字彙與文法選擇（每題 5 分，共 45 分）', S3 = '三、閱讀測驗（每題 5 分，共 20 分）', S4 = '四、拼字與填充（每題 5 分，共 15 分）';
  const PIC = '聽句子，選出正確的圖。', QA = '聽問句，選出最適當的回答。', DIA = '聽對話和問題，選出正確的答案。';
  const SPELL = '依句意拼出完整的單字：<br>';

  (window.UNITS = window.UNITS || []).push(
    unit('e1', 'Lesson 1', 'Who\'s That Young Man?', '含 Get Ready：問姓名與年齡、數字、be 動詞單數問答、形容詞、Who 問答，家人與職業的單字', {
      hook: '親戚聚餐時，最可怕的不是被問成績，是突然冒出一位「你小時候我抱過你」的人。先學會 Who is that? 再微笑。',
      fig: n1, figcap: '先看主詞是誰，再選 be 動詞；問句就把 be 動詞搬到最前面。',
      points: ['be 動詞：I 配 am，you 配 are，he、she、it 配 is。', '問句把 be 動詞放前面：<b>Is he</b> a doctor? 回答 Yes, he is.／No, he isn\'t.', 'Who 問「是誰」，How old 問「幾歲」，What\'s your name? 問名字。', 'he、she 是「他、她」；his、her 是「他的、她的」，後面要接名詞：his name。', '形容詞放在 be 動詞後面，或放在名詞前面：She is young.／a young woman。'],
      mnemonic: '我 am 你 are，is 跟著他她它；問句要發問，be 動詞往前跨。',
      trap: '「我妹妹很可愛」要寫 My sister <b>is</b> cute.，中文沒有「是」，英文不能漏掉 is。肯定短答 Yes, he is. 也不能縮成 Yes, he\'s.',
      joke: '老師每次看到 He name is Ken，都想幫 Ken 把他的 his 找回來。'
    }, {
      p1: {title: 'A Photo on Amy\'s Phone', html: `<p><b>Ben:</b> Amy, who is that woman in the photo（照片）?</p><p><b>Amy:</b> She\'s my aunt, Lily. She\'s a PE teacher.</p><p><b>Ben:</b> Is that tall man a teacher, too?</p><p><b>Amy:</b> No, he isn\'t. He\'s her husband, Jack. He\'s forty years old, and he\'s a cook. His beef soup is really good!</p><p><b>Ben:</b> And who is that cute boy? Is he your brother?</p><p><b>Amy:</b> No. He\'s my aunt\'s son, Nick. He\'s six years old. My brother isn\'t in this photo.</p><p><b>Ben:</b> Is the small dog your pet?</p><p><b>Amy:</b> No, it\'s Nick\'s dog. Its name is Coco.</p>`}
    }, [
      {section: S1, level: '易', stem: PIC, listen: "W: That man is my uncle. He's a farmer.", options: [one('cook'), one('farmer'), one('doctor')], answer: 1, explain: 'farmer 是農夫，選戴草帽、穿吊帶褲的圖。戴高帽的是 cook（廚師），掛聽診器的是 doctor（醫生）。'},
      {level: '中', stem: PIC, listen: 'M: My name is Leo, and my number is thirteen.', options: [shirt('30'), shirt('15'), shirt('13')], answer: 2, explain: 'thirteen 是 13，重音在後面，尾音有 n；thirty 是 30，重音在前面；15 是 fifteen。'},
      {level: '易', stem: QA, listen: "M: Who's that woman?", options: ['She\'s my aunt.', 'Yes, she is.', 'She\'s forty years old.'], answer: 0, explain: 'Who 問那位女士是誰，回答她是我阿姨。Who 開頭的問句不用 Yes 回答；幾歲要用 How old 問。'},
      {level: '中', stem: DIA, listen: "M: Is that young man your brother, Amy?\nW: No, he isn't. He's my cousin, Andy.\nM: Is he a teacher?\nW: No. He's a nurse.\nQ: Who is Andy?", options: ['He\'s Amy\'s brother.', 'He\'s Amy\'s teacher.', 'He\'s Amy\'s cousin.'], answer: 2, explain: 'Amy 說「He\'s my cousin, Andy.」，所以 Andy 是她的表（堂）兄弟。男生猜的 brother 和 teacher，Amy 都回答 No。'},

      {section: S2, level: '中', stem: `看下圖的家族樹：May 是 Tom 和 Kate 的媽媽。<br>Kate is Ben\'s ${b}.`, fig: tree, options: ['daughter', 'cousin', 'mother', 'aunt'], answer: 3, explain: 'Ben 的爸爸是 Tom，Kate 是 Tom 的姊妹，所以 Kate 是 Ben 的姑姑 aunt。Ben 的媽媽是 Lisa；Kate 的女兒 Amy 才是 Ben 的 cousin。'},
      {level: '易', stem: `A: Is your mother a doctor?<br>B: ${b} She\'s a nurse.`, options: ['No, she isn\'t.', 'Yes, she is.', 'No, he isn\'t.', 'No, it isn\'t.'], answer: 0, explain: '後面說她是護理師，所以不是醫生，用 No 回答。your mother 用 she 代替，所以是 No, she isn\'t.。'},
      {level: '易', stem: `My name is Ken, and I ${b} thirteen years old.`, options: ['is', 'am', 'are', 'be'], answer: 1, explain: '主詞是 I，be 動詞用 am。前半句用 is，是因為主詞是 My name，不要看到 is 就跟著選。'},
      {level: '易', stem: `That girl is my sister. ${b} name is Kate.`, options: ['She', 'He', 'Her', 'His'], answer: 2, explain: '「她的名字」用 Her name。She 是「她」，不能直接放在 name 前面；His 是「他的」，用在男生。'},
      {level: '易', stem: `A: ${b} is that handsome man?<br>B: He\'s my uncle.`, options: ['Who', 'What', 'How', 'How old'], answer: 0, explain: '回答「他是我叔叔」，說明這個人是誰，所以用 Who 問。How old 問幾歲，What 問東西是什麼。'},
      {level: '中', stem: `A: How old is your son, Mr. Lin?<br>B: ${b}`, options: ['He\'s fine.', 'He\'s a cook.', 'Yes, he\'s seven.', 'He\'s seven years old.'], answer: 3, explain: 'How old 問幾歲，回答 He\'s seven years old.。疑問詞開頭的問句不能用 Yes 回答；He\'s fine. 是回答身體好不好。'},
      {level: '中', stem: `Mr. Wu is Mrs. Wu\'s husband. Mrs. Wu is his ${b}.`, options: ['aunt', 'wife', 'son', 'daughter'], answer: 1, explain: 'husband 是丈夫，所以吳太太是吳先生的 wife（妻子）。son 是兒子，daughter 是女兒，aunt 是阿姨或姑姑。'},
      {level: '中', stem: `My number is eleven. Her number is eleven, ${b}.`, options: ['too', 'very', 'really', 'nice'], answer: 0, explain: '兩個人的號碼都是 11，「也」用 too，放在句尾，前面加逗號。very 是「很」，後面要接形容詞。'},
      {level: '難', stem: '下列哪一個句子的文法正確？', options: ['My cousin very tall.', 'Is your uncle is a farmer?', 'That is a beautiful classroom.', 'Who\'s is that woman?'], wide: true, answer: 2, explain: '「That is a beautiful classroom.」的 is、a 和形容詞位置都正確。其他三句要改成：My cousin is very tall.、Is your uncle a farmer（只留一個 is）、Who is that woman（Who\'s 已經包含 is）。'},

      {section: S3, level: '易', passage: 'p1', stem: 'What is Lily?（Lily 的工作是什麼？）', options: ['A cook.', 'A teacher.', 'A doctor.', 'A farmer.'], answer: 1, explain: 'Amy 說「She\'s a PE teacher.」，Lily 是體育老師。cook 是 Lily 的丈夫 Jack 的工作。'},
      {level: '中', passage: 'p1', stem: 'Who is Jack?', options: ['Amy\'s father.', 'Amy\'s brother.', 'Ben\'s uncle.', 'Lily\'s husband.'], answer: 3, explain: 'Amy 介紹完阿姨 Lily，接著說「He\'s her husband, Jack.」，her 指 Lily。他是 Amy 的姨丈（姑丈），不是 Ben 的。'},
      {level: '中', passage: 'p1', stem: 'Which is true?（哪一句是對的？）', options: ['Nick is sixteen years old.', 'Jack is fourteen years old.', 'The dog\'s name is Coco.', 'Amy\'s brother is in the photo.'], wide: true, answer: 2, explain: '最後一句說狗的名字是 Coco。Nick 是六歲（six），Jack 是四十歲（forty），Amy 說她的兄弟不在照片裡。'},
      {level: '難', passage: 'p1', stem: `Nick is Amy\'s ${b}.`, options: ['cousin', 'brother', 'uncle', 'son'], answer: 0, explain: '文中說 Nick 是「my aunt\'s son」，阿姨（姑姑）的兒子就是自己的表兄弟 cousin。son 是 Nick 和 Lily 的關係，不是和 Amy 的關係。'},

      {section: S4, type: 'fill', level: '易', stem: SPELL + 'Five and seven is t _ _ _ _ e.', answer: ['twelve'], say: 'twelve', explain: '5＋7＝12，寫成 twelve，共六個字母，字尾是 lve。'},
      {type: 'fill', level: '中', stem: SPELL + 'My father, my mother, my sister, and I are a happy f _ _ _ _ y.', answer: ['family'], say: 'family', explain: '爸爸、媽媽、妹妹和我是快樂的一家人，用 family，共六個字母。中間是 i，不要漏掉。'},
      {type: 'fill', level: '難', stem: '把括號裡的字改成正確的形式，填一個字：<br>That man is Mr. Lin. ______ ( he ) daughter is a doctor.', answer: ['His'], say: '', explain: '「他的女兒」要用 his daughter。he 是「他」，後面不能直接接名詞；放在句首時寫成 His。'}
    ]),

    unit('e2', 'Lesson 2', 'What Are These?', 'this／that／these／those、名詞複數、What 問答、we／they、複數名詞的所有格，動物的單字', {
      hook: '走進動物園，指著一群羊大喊 This is sheep!，羊聽了都想排隊來教你文法。',
      fig: n2, figcap: '先看「幾個」，再看「離說話的人近不近」。',
      points: ['近的用 this（一個）、these（兩個以上）；遠的用 that、those。', 'this、that 配 is；these、those 配 are。', '問一個：What is this? 答 It\'s a fox. 問很多：What are these? 答 They\'re foxes.', '名詞複數：dogs、foxes、families；不規則要背：woman → women，child → children，sheep → sheep。', '複數所有格：字尾有 s 只加撇號（the girls\' bags），沒有 s 加 \'s（children\'s books）。'],
      mnemonic: '近 this 遠 that，一個配 is；these 和 those，一群配 are。',
      trap: '問 What are these? 時，回答要用 <b>They\'re</b>，不是 These are 也不是 It\'s。we、you、they 一定配 are。',
      joke: '兩隻羊還是 sheep，三隻也是 sheep。牠們不加 s，因為懶得改名牌。'
    }, {
      p2: {title: 'Our Pictures', html: `<p>Hello! We\'re Ben and Amy. We\'re brother and sister. These are our four pictures.</p><p><b>Picture 1:</b> This is a lion. His name is King. He\'s nine years old. He\'s old, but he\'s very handsome.</p><p><b>Picture 2:</b> These two animals are zebras. Are they the same? No! Their stripes（條紋）are different.</p><p><b>Picture 3:</b> What\'s this? Is it a rat or a mouse? It\'s a mouse. It\'s only six centimeters（公分）long.</p><p><b>Picture 4:</b> Are these rabbits? No! They\'re our cousins, Leo and Lucy. Their hats are rabbit hats. They\'re so cute!</p>`}
    }, [
      {section: S1, level: '易', stem: PIC, listen: "M: These are my pets. They're rabbits.", options: [row('rabbit', 1), row('mouse', 3), row('rabbit', 3)], answer: 2, explain: 'These are 和 rabbits 都表示兩隻以上，所以選三隻兔子。只有一隻要說 This is；大圓耳朵、有鬍鬚的是 mice（老鼠）。'},
      {level: '中', stem: PIC, listen: 'W: This is a bear, and that is a monkey.', options: [nearFar('bear', 'monkey'), nearFar('monkey', 'bear'), nearFar('bear', 'rabbit')], answer: 0, explain: 'this 指近的，that 指遠的，所以男孩旁邊是熊，遠方山上是猴子。把 this 和 that 聽反，就會選到猴子在旁邊的圖。'},
      {level: '易', stem: QA, listen: 'W: What are those?', options: ['It\'s an elephant.', 'They\'re elephants.', 'Yes, they are.'], answer: 1, explain: 'What are those? 問那些是什麼，用 They\'re＋複數名詞回答。It\'s 只能說一個；What 問句不用 Yes 回答。'},
      {level: '中', stem: DIA, listen: "M: Are these your pictures, Kate?\nW: No, they aren't. They're my brothers' pictures.\nM: What's this? Is it a horse or a sheep?\nW: No. It's a goat.\nQ: What animal is in the picture?", options: ['A horse.', 'A sheep.', 'A goat.'], answer: 2, explain: '男生猜是馬或綿羊，Kate 回答 No，並說「It\'s a goat.」，所以圖裡是山羊。'},

      {section: S2, level: '中', stem: `看下圖，選出 Ben 說的話。<br>Ben: ${b} are rabbits, and ${b} is a monkey.`, fig: zoo, options: ['This; these', 'These; that', 'Those; this', 'That; those'], answer: 1, explain: '兩隻兔子就在 Ben 旁邊，近的複數用 These；一隻猴子在遠方，遠的單數用 that。空格後面的 are 和 is 也能幫忙判斷數量。'},
      {level: '易', stem: `These three ${b} are really small.`, options: ['mouse', 'mouses', 'mices', 'mice'], answer: 3, explain: 'three 後面要用複數。mouse 的複數是不規則變化 mice，不加 s。'},
      {level: '易', stem: `A: What ${b} those?<br>B: They\'re ${b}.`, options: ['are; horses', 'is; horses', 'are; a horse', 'is; a horse'], answer: 0, explain: 'those 是複數，be 動詞用 are；They\'re 後面也要接複數名詞 horses，不能接 a horse。'},
      {level: '中', stem: `My cousin and I are thirteen years old. ${b} are in the same class.`, options: ['They', 'You', 'We', 'She'], answer: 2, explain: 'My cousin and I 包含「我」，代名詞用 We（我們）。They 不包含說話的人。'},
      {level: '難', stem: `My two brothers are in this room. It\'s the ${b} room.`, options: ['boy', 'boy\'s', 'boys\'', 'boys\'s'], answer: 2, explain: '房間是「兩個男孩的」。boys 是字尾有 s 的複數，所有格只加撇號，寫成 boys\'。boy\'s 只表示一個男孩的。'},
      {level: '易', stem: `A: Are these your books?<br>B: ${b} They\'re Amy\'s books.`, options: ['Yes, they are.', 'No, they aren\'t.', 'No, it isn\'t.', 'No, these aren\'t.'], answer: 1, explain: '後面說是 Amy 的書，所以用 No 回答。these books 在回答時改用 they，寫成 No, they aren\'t.。'},
      {level: '中', stem: `An elephant is big, ${b} a mouse is small.`, options: ['or', 'very', 'too', 'but'], answer: 3, explain: '大象大、老鼠小，前後意思相反，用 but（但是）連接。or 是「或者」，用在兩個選一個。'},
      {level: '易', stem: `Look at this animal. It\'s very big, and its nose is very long. It\'s ${b}.`, options: ['an elephant', 'a rabbit', 'a snake', 'a monkey'], answer: 0, explain: '又大、鼻子又很長的動物是 elephant（大象）。rabbit 是兔子，耳朵長；snake 是蛇，身體長；monkey 是猴子，都不符合「鼻子很長」。'},
      {level: '難', stem: '下列哪一個句子的文法和拼字都正確？', options: ['That are my books.', 'Those foxs are smart.', 'What is these animals?', 'They are very nice people.'], wide: true, answer: 3, explain: 'people 是複數，They are very nice people. 正確。其他三句要改成：Those are my books.、Those foxes are smart.（字尾 x 加 es）、What are these animals（複數配 are）。'},

      {section: S3, level: '易', passage: 'p2', stem: 'How old is the lion?', options: ['Nine years old.', 'Six years old.', 'Four years old.', 'Two years old.'], answer: 0, explain: 'Picture 1 說獅子 King「He\'s nine years old.」。six 是老鼠的長度，four 是圖片的張數，two 是斑馬的隻數。'},
      {level: '中', passage: 'p2', stem: 'What animal is in Picture 3?', options: ['A rat.', 'A zebra.', 'A mouse.', 'A rabbit.'], answer: 2, explain: '文章先問是 rat 還是 mouse，接著回答「It\'s a mouse.」。rat 只是問句裡的猜測。'},
      {level: '中', passage: 'p2', stem: 'Who are Leo and Lucy?', options: ['They\'re Ben\'s aunt and uncle.', 'They\'re Amy\'s cousins.', 'They\'re Ben\'s pets.', 'They\'re Amy\'s teachers.'], answer: 1, explain: 'Ben 和 Amy 說「They\'re our cousins, Leo and Lucy.」，所以他們是 Ben 和 Amy 的表（堂）兄弟姊妹。'},
      {level: '難', passage: 'p2', stem: 'Which is true?（哪一句是對的？）', options: ['King is a young lion.', 'Leo and Lucy are rabbits.', 'The mouse is sixteen centimeters long.', 'The two zebras are not the same.'], wide: true, answer: 3, explain: '文章說兩隻斑馬的條紋不同，所以不一樣。King 是老獅子；Leo 和 Lucy 只是戴兔子帽的人；老鼠長六公分（six），不是十六公分。'},

      {section: S4, type: 'fill', level: '易', stem: SPELL + 'It\'s a big cat. It\'s orange and black. It\'s a t _ _ _ r.', answer: ['tiger'], say: 'tiger', explain: '橘色和黑色的大型貓科動物是 tiger（老虎），共五個字母。'},
      {type: 'fill', level: '中', stem: SPELL + 'My father and my mother are doctors. My p _ _ _ _ _ s are doctors.', answer: ['parents'], say: 'parents', explain: '爸爸和媽媽合起來是 parents（父母），兩個人所以字尾有 s。parent 只指其中一位。'},
      {type: 'fill', level: '中', stem: '把括號裡的名詞改成正確的形式，填一個字：<br>Those two ______ ( baby ) are very cute.', answer: ['babies'], say: '', explain: 'two 後面要用複數。baby 的字尾是子音 b 加 y，要把 y 改成 i 再加 es，寫成 babies。'}
    ]),

    unit('er1', 'Review 1', 'Lesson 1–2 總複習', '混合 Lesson 1 和 Lesson 2：be 動詞、Who／What／How old 問答、指示詞、名詞複數、所有格', {
      hook: '一個是 fox，兩個是 foxes；一個是 sheep，兩個還是 sheep。英文名詞的個性，比班上同學還多。',
      fig: n3, figcap: '看字尾決定怎麼變；不規則的就跟它交個朋友，背起來。',
      points: ['主詞是一個（不是 I 或 you）配 is，兩個以上配 are。', '問人用 Who，問東西用 What，問年齡用 How old。', 'A and I 換成 we；A and B（沒有我）換成 they。', '所有格後面接名詞：my、your、his、her、its、our、their。', '形容詞前後的順序：a＋形容詞＋名詞，例如 a cute dog。'],
      mnemonic: 's, x, ch, sh 加 es；子音加 y 變 ies；老鼠 mice、綿羊 sheep、孩子 children。',
      trap: 'woman 的複數 women 已經是「很多個」，不能再加 s；「女士們的」寫 women<b>\'s</b>，不是 womens\'。',
      joke: '老師不怕你寫錯，只怕你把 mouses 寫得理直氣壯，還畫了兩隻。'
    }, {
      p3: {title: 'Pet Day（寵物日；age：年齡）', html: `<table><tr><th>Student</th><th>Pet</th><th>Name</th><th>Age</th></tr><tr><td>Amy</td><td>rabbit</td><td>Snow</td><td>2</td></tr><tr><td>Ben</td><td>two mice</td><td>Dot, Dash</td><td>1</td></tr><tr><td>Kate</td><td>dog</td><td>Lucky</td><td>12</td></tr><tr><td>Leo</td><td>snake</td><td>Ziggy</td><td>5</td></tr></table><p>It\'s Pet Day in our class. These are our pets. Amy\'s rabbit is white. Ben\'s pets are very small. Kate\'s dog is old, but it\'s really smart. Leo\'s pet is long, but it isn\'t a bad animal.</p><p>Our teacher, Mr. Wu, isn\'t in the table. His pets are not in our classroom. They\'re too big! They\'re two horses. They\'re on his parents\' farm（農場）.</p>`}
    }, [
      {section: S1, level: '中', stem: PIC, listen: 'M: These are my parents. My father is a cook, and my mother is a doctor.', options: [pair('doctor', 'cook'), pair('cook', 'doctor'), pair('farmer', 'doctor')], answer: 1, explain: '爸爸是 cook（廚師，戴高帽），媽媽是 doctor（醫生，掛聽診器）。要把人和職業配對好，反過來就錯了。'},
      {level: '易', stem: PIC, listen: 'W: The big animal is a bear, and the small animal is a rabbit.', options: [bigSmall('bear', 'rabbit'), bigSmall('rabbit', 'bear'), bigSmall('bear', 'mouse')], answer: 0, explain: '大的是 bear（熊），小的是 rabbit（兔子，耳朵長長的）。第二張大小相反，第三張小的是老鼠。'},
      {level: '中', stem: QA, listen: 'M: Are you and Leo in the same class?', options: ['No, they aren\'t.', 'Yes, I am.', 'Yes, we are.'], answer: 2, explain: '問的是 you and Leo（你和 Leo），回答的人包含自己，要用 we：Yes, we are.。'},
      {level: '中', stem: DIA, listen: "W: Excuse me. Is this your bag?\nM: No, it isn't. My bag is blue.\nW: Is it that boy's bag?\nM: No. It's my sister's bag.\nQ: Is it that boy's bag?", options: ['Yes, it is.', 'No. It\'s the man\'s sister\'s bag.', 'No. It\'s the man\'s bag.'], answer: 1, explain: '男士最後說「It\'s my sister\'s bag.」，是他姊妹的包包。他自己的包包是藍色的，不是這一個。'},

      {section: S2, level: '易', stem: '看下圖的資料卡，選出正確的句子。', fig: idcard, options: ['Nick is twelve years old.', 'Nick is twenty years old.', 'His pets are mice.', 'He\'s a senior high school student.'], wide: true, answer: 0, explain: '12 是 twelve，20 是 twenty。卡片上的寵物是兩隻兔子，學校是國中 Junior High，senior high school 是高中。'},
      {level: '易', stem: `My aunt and uncle are cooks. ${b} are very nice.`, options: ['He', 'She', 'They', 'We'], answer: 2, explain: 'My aunt and uncle 是兩個人，又不包含「我」，代名詞用 They。看到 My 就選 We 是常見的錯。'},
      {level: '中', stem: `A: Is ${b} your pen?<br>B: No, it isn\'t. ${b} are my pens.`, options: ['this; That', 'these; This', 'those; Those', 'that; Those'], answer: 3, explain: 'Is 和 your pen 都是單數，第一格用 this 或 that；are my pens 是複數，第二格用 These 或 Those。同時符合的只有 that; Those。'},
      {level: '中', stem: `The ${b} pictures are beautiful.`, options: ['childs\'', 'children\'s', 'childrens\'', 'children'], answer: 1, explain: 'child 的複數是 children，字尾沒有 s，所有格加 \'s，寫成 children\'s。只寫 children 沒有「的」的意思。'},
      {level: '中', stem: `A: ${b} is that old man?<br>B: He\'s Amy\'s grandfather.<br>A: ${b} is he?<br>B: He\'s eighty.`, options: ['What; Who', 'Who; What', 'How old; Who', 'Who; How old'], answer: 3, explain: '第一個回答說明他是誰，用 Who；第二個回答 eighty（八十歲），用 How old。'},
      {level: '易', stem: `My uncle is a ${b}. His sheep and goats are his good friends.`, options: ['cook', 'nurse', 'farmer', 'student'], answer: 2, explain: '養綿羊和山羊的人最可能是 farmer（農夫）。cook 是廚師，nurse 是護理師，student 是學生。'},
      {level: '中', stem: `This fox is orange, but that fox is white. Their colors are ${b}.`, options: ['young', 'different', 'energetic', 'smart'], answer: 1, explain: '一隻橘色、一隻白色，顏色「不同」用 different。energetic 是有活力的，不能用來說顏色。'},
      {level: '中', stem: `Is your brother ${b}?`, options: ['a tall boy', 'tall boy', 'a tall', 'very a tall boy'], answer: 0, explain: '順序是 a＋形容詞＋名詞：a tall boy。有名詞 boy 就要有 a；只說高不高時用 tall，前面不加 a。'},
      {level: '難', stem: '下列哪一個句子的文法正確？', options: ['Is your parents doctors?', 'This is a my cousin.', 'Those women are my aunts.', 'We are in same the class.'], wide: true, answer: 2, explain: 'women 是 woman 的複數，Those women are my aunts. 正確。其他三句要改成：Are your parents doctors、This is my cousin.（a 和 my 不一起用）、in the same class。'},

      {section: S3, level: '易', passage: 'p3', stem: 'What is Leo\'s pet?', options: ['A dog.', 'A rabbit.', 'A horse.', 'A snake.'], answer: 3, explain: '表中 Leo 的寵物是 snake（蛇），文章也說牠「long」（長長的）。狗是 Kate 的，兔子是 Amy 的。'},
      {level: '易', passage: 'p3', stem: 'How old is Lucky?', options: ['Two years old.', 'Twelve years old.', 'Twenty years old.', 'Five years old.'], answer: 1, explain: '表中 Lucky 的年齡是 12，寫成 twelve。twenty 是 20，two 是 2。'},
      {level: '中', passage: 'p3', stem: 'What are Dot and Dash?', options: ['They\'re Ben\'s mice.', 'They\'re Mr. Wu\'s horses.', 'They\'re two students.', 'They\'re Amy\'s rabbits.'], answer: 0, explain: '表中 Ben 的寵物是 two mice，名字是 Dot 和 Dash。Wu 老師的馬沒有寫出名字，Amy 只有一隻兔子 Snow。'},
      {level: '難', passage: 'p3', stem: 'Which is true?（哪一句是對的？）', options: ['Kate\'s dog is very young.', 'Mr. Wu\'s pets are in the classroom.', 'Mr. Wu\'s pets are big animals.', 'Amy\'s pet is five years old.'], wide: true, answer: 2, explain: '文章說 Wu 老師的寵物「too big」，是兩匹馬，所以是大動物；牠們在農場，不在教室。Kate 的狗很老；Amy 的兔子兩歲，五歲的是 Leo 的蛇。'},

      {section: S4, type: 'fill', level: '中', stem: SPELL + 'Mrs. Lin is Mr. Lin\'s wife. Mr. Lin is her h _ _ _ _ _ d.', answer: ['husband'], say: 'husband', explain: '林先生是林太太的丈夫 husband，共七個字母。wife 是妻子，兩個字要一起記。'},
      {type: 'fill', level: '易', stem: SPELL + 'It\'s a black and white animal. It\'s not a horse. It\'s a z _ _ _ a.', answer: ['zebra'], say: 'zebra', explain: '長得像馬、身上有黑白條紋的是 zebra（斑馬），共五個字母。'},
      {type: 'fill', level: '中', stem: '把括號裡的名詞改成正確的形式，填一個字：<br>These three ______ ( box ) are for you.', answer: ['boxes'], say: '', explain: 'three 後面要用複數。box 的字尾是 x，要加 es，寫成 boxes。'}
    ])
  );
})();
