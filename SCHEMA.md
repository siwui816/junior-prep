# 國一段考站 — 資料格式

科目 id：`chinese`（國文）、`english`、`math`、`science`（自然：生物）、`social`（歷史、地理、公民）。年級 `7`。

## 檔案
| 檔案 | 內容 |
|---|---|
| `data/g7-<科目>.js` | 第三次段考：科目資料＋重點卡＋模擬卷第一份 |
| `data/sets/g7-<科目>-2.js`～`-5.js` | 模擬卷第二到第五份（`focus` 選填：一句話寫這份的重點） |
| `data/units/g7-<科目>-e3.js`、`-e1.js`、`-e2.js` | 第三、一、二次段考範圍的單元考 |

```js
(window.BANK = window.BANK || {})["g7-math"] = {
  grade: 7, id: "math", subject: "math", name: "數學", book: "康軒版 第一冊（七上）",
  paperTitle: "第三次段考模擬卷", scope: "2-4 指數律～3-3 應用問題",
  lessons: [{no: "2-4", title: "指數律"}], minutes: 45, tips: ["讀書小撇步 3–4 條"],
  notes: [重點卡], passages: {p1: {title: "…", html: "<p>…</p>"}}, questions: [題目]
};
(window.SETS = window.SETS || []).push({grade: 7, subject: "math", key: "2",
  title: "第三次段考模擬卷（第二份）", scope: "（和第一份相同）", minutes: 45, passages: {}, questions: []});
(window.UNITS = window.UNITS || []).push({grade: 7, subject: "math", key: "m24", exam: 3,
  no: "2-4", title: "指數律", scope: "一句話寫考什麼", minutes: 20, passages: {}, questions: [], note: {重點卡，只有 e1、e2 要寫}}, {…});
```

重點卡：`{topic, hook, fig, figcap, points: [], mnemonic, trap, joke}`。`topic` 是單元名，格式固定是「`no`＋空格＋`title`」，例如 `"2-4 指數律"`、`"第 7 課 兒時記趣"`、`"歷史第 5 課 清帝國時期的農商發展"`。一個單元要兩張卡時，第二張的 topic 一樣，`hook` 不同。（單元檔的 `note` 不用寫 topic。）

## 題目
共用欄位：`section`（只寫在該大題第一題，一定要寫「共 N 分」，例如 `"一、單選題（每題 3 分，共 30 分）"`）、`type`、`points`、`stem`、`fig`（選填，SVG 或表格）、`passage`（選填）、`topic`（上面的單元名）、`level`（易／中／難）、`explain`。

| type | 說明 |
|---|---|
| `single`（預設） | `options` 剛好 4 個（聽力題可以 3 個）、`answer` 正解索引 0 = (A)；`wide: true` 選項一行一個 |
| `fill` 填充 | `answer` 字串陣列，一格一個，多種寫法用 `|` 分開；`blanks` 每格標籤；`unit` 單位（只能用在一格的題目） |
| `calc` 計算 | 同 `fill`，多一個算式框（電腦不改算式） |
| `open` 非選 | `rubric` 評分標準陣列、`sample` 參考答案；交卷後學生自己給分。只能用在模擬卷 |

- 多格題對幾格給幾格的分數。
- 比對答案時會先：去空白、全形轉半形、去千分位逗號、`⁵` 轉 `^5`、`×` 轉 `*`、英文轉小寫、去句尾標點、小數去尾 0；學生寫 `x=3` 或多打 `unit` 也算對。其他不同寫法（分數／小數、`-3/4`、國字／數字、it's／it is）要自己用 `|` 列。
- 分數答案打 `3/4`、帶分數打 `2又1/3`、次方打 `2^5`，科學記號 `3.2×10^5`，代數式 `3x-5`（也列 `-5+3x`）。題目要寫清楚作答格式。

## 數學與符號
- 分數：`<span class='fr'><span>3</span><span>4</span></span>`；負分數的負號寫在外面 `－<span class='fr'>…`。
- 次方 `x<sup>2</sup>`；負號一律用 `－`（全形減號 U+FF0D）或 `−`，同一份檔案統一；短算式用 `<span class='eq'>…</span>` 包起來避免斷行，但不要包超過約 16 個字（手機會超出）。
- 注音 `<span class='zy'>ㄉㄚˊ</span>`；空格 `<span class='blank'>　</span>`；畫線 `<u>…</u>`；表格直接寫 `<table>`（欄數少、字短，手機寬 375 要放得下）。

## 英語
- 聽力題：`listen: "M: What are you doing?\nW: I'm reading."`，每行開頭 `M:`／`W:`（男／女聲），問題用 `Q:`。畫面只會出現播放按鈕，交卷後才看得到聽力稿，所以 `stem` 寫「聽句子，選出正確的圖。」這類指示，不可以洩漏內容。
- 選項可以放 SVG 圖（每張 viewBox 約 150×110）。
- `say`：拼字題要念的完整單字或句子；中文題不需要念英文時寫 `say: ""`。

## SVG
viewBox 寬 220–360，屬性用單引號，字級至少 13，顏色只用 CSS 變數：`var(--ink) var(--mute) var(--red) var(--redsoft) var(--blue) var(--bluesoft) var(--green) var(--greensoft) var(--yellow) var(--yellowsoft) var(--bg) var(--paper) var(--line)`。文字一定要寫 `fill='var(--ink)'`（不寫的話深色模式看不見）。字不可以壓在線上、不可以超出邊界、不可以互相重疊。

## 工具
- `node tools/check.js <檔案>`：格式、配分、正解分布、重複題目等。
- `node tools/blind.js <檔案> [單元 key]`：印出沒有答案的題目。
- `node tools/compare.js <檔案> <答案.json>`：把獨立作答的結果和檔案比對。
