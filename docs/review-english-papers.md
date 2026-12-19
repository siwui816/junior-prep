# 英語第三次段考模擬卷（兩份）獨立作答紀錄

審題日期 2026-12-19。範圍：`data/g7-english.js`（卷一、重點卡 13 張）、`data/sets/g7-english-2.js`（卷二）。
審題者沒有參與這兩份卷的出題，但是同科單元考（e1～er3）的出題者。

## 作答方式
- 用 `tools/blind.js` 取沒有答案的題目，圖用 `tools/shot.js --fresh` 看作答前的畫面；全部作答存檔後才用 `tools/compare.js` 比對，之後才開原始檔。
- 聽力只看逐字稿作答，**沒有實際聽合成語音**。

## 結果
| 卷 | 題數 | 一致 | 不一致 |
|---|---|---|---|
| 卷一 | 50 | 50 | 0 |
| 卷二 | 50 | 50 | 0 |

卷一第一次比對顯示 43 題一致：把答案抄進 JSON 時漏了第 37 題的 C，第 38～43 題因此往前錯一格。作答時寫下的答案是 37 C、38 B、39 D、40 B、41 A、42 D、43 C，補上漏掉的一格後再比，50 題一致。這是抄錄錯誤，不是題目有問題；補抄是在看過比對結果之後做的。

## 修改（答案和選項都沒有換）
| 題 | 問題 | 修改 |
|---|---|---|
| 卷一 18 | 題幹的 there are a lot of monkeys 直接透露第 13 題（There ＿＿ a lot of students）的答案 | 改成 But we can see a lot of monkeys，詳解同步 |
| 卷一 45 | There is some egg and tomato 不自然，也牽涉沒教的就近原則 | 改成 Mom is making an egg s…h for my breakfast，詳解同步 |
| 卷二 23、34 | 兩題互相透露：23 題幹有 showing me around，34 的短文有 She's friendly | 23 改成 Don't worry. My new classmate is ＿＿, and she can help you；短文和 34 題幹改成 She's very nice；23 詳解同步 |
| 卷二 45 | We have lunch at noon 直接透露第 17 題（noon） | 改成 It's seven p.m. now. Dad is cooking d…r in the kitchen，詳解同步 |
| 卷二 克漏字短文 | It's noon now, and I'm having lunch 也透露第 17 題 | 改成 It's twelve thirty now |
| 卷二 30（圖） | 架子沒有底板，球像放在地上，(C) There aren't any balls on the shelf 也說得通 | 補上底板，球放在底板上 |
| 卷二 28 | test 不在單字表，沒有附中文 | 加「（考試）」 |
| 卷二 41（詳解） | 「弟弟（哥哥）」不通順 | 改成「兄弟」 |

重驗：改過的題目（卷一 18、45；卷二 23、28、30、45 和整篇克漏字 31～35，共 11 題）交給另一個沒看過答案、也不准開資料檔的代理作答，11 題都和檔案一致，沒有回報第二個可成立的答案。卷二 41 只改詳解，沒有重驗。

## 其他檢查
- 聽力只聽兩次：依逐字稿判斷足夠。最長的對話 4 句，每題只要抓一到兩個資訊；數字干擾（卷二第 7 題 thirty／thirteen）在同一段裡有重述。
- 填空：卷一 48～50、卷二 48～50 的縮寫寫法都有收；拼寫題依句意和格數只有一個答案。卷二 46 的 thank 格數也相同，但句意不通，詳解已說明。
- 圖與文字：時鐘、星期、地圖、三城市時間都逐一對過。高雄比杜拜快 4 小時、東京比高雄快 1 小時，和實際時區相符。
- 畫面：375 寬的兩份作答後畫面全部看過，自動檢查沒有問題；深色模式只看了卷二第 21～36 題的圖題頁。沒有看桌機寬度和列印。
- 重點卡：13 張的文字和 375 寬畫面都看過，沒有發現錯誤。

## 留著沒改
- 同一份卷裡句型會重複，例如卷二第 19 題的 Is there a new student…? 可以幫到第 16、48 題；卷一第 43 題的 What are … doing now? 可以幫到第 50 題。範圍只有兩課，完全避開要重出多題，所以沒改。

## 請老師確認
1. 單字範圍依整理網站的清單，沒有對過 115 學年度課本原頁；拼寫題 tonight、sandwich、hungry、weekend、Wednesday、dinner、think、group 是否都屬於要會拼的字。
2. 卷一 49 收 There're three boxes…，學校改卷不一定接受這個縮寫。
3. 卷二 26 的 show me your new photos（show＋人＋物）只考 can 後面用原形，但課堂是否已出現過這個句型。
4. 拼寫題的「聽單字」會唸出答案（已決定保留，當聽寫用），段考時沒有這個提示。
