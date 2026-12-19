# 審題紀錄：英語第一、二次段考單元考（e1、e2、er1、e3、e4、er2）

日期：2026-12-19　檔案：`data/units/g7-english-e1.js`、`data/units/g7-english-e2.js`　審題者：模擬卷出題者（paper）

## 作答方式
- 用 `tools/blind.js` 看題目，圖片題用 `tools/shot.js --fresh --fig` 看未作答的畫面；120 題全部寫完存檔後才用 `tools/compare.js` 比對，比對完才看答案、詳解和重點卡。

## 結果
| 單元 | 題數 | 一致 |
|---|---|---|
| e1 Lesson 1 | 20 | 20 |
| e2 Lesson 2 | 20 | 20 |
| er1 Review 1 | 20 | 20 |
| e3 Lesson 3 | 20 | 20 |
| e4 Lesson 4 | 20 | 20 |
| er2 Review 2 | 20 | 20 |
| 合計 | 120 | 120（不一致 0） |

## 指定要看的兩題
- er2 第 7 題 glasses：眼鏡是複數，Where are…／They're… 只有 D 成立，題幹已附「眼鏡」，詳解正確。沒有改。
- e1 第 17 題 cousin：文章說 Nick 是 Amy 阿姨（姑姑）的兒子，只有 cousin 成立，詳解正確。沒有改。

## 修改清單（所有正解不變）
題目：
- e1 第 12 題：號碼 twelve 改成 eleven。原本題幹直接印出第 18 題要拼的 twelve。詳解的 12 改成 11。
- e2 第 16 題 A：They're Ben's parents. 改成 They're Ben's aunt and uncle.。原本印出第 19 題要拼的 parents。
- e1 第 4、5 題：第 4 題的 Jack 改成 Andy，第 5 題家族樹的 Jack 改成 Sam。原本同一份卷裡 Jack 分別是 Amy 的表兄弟、爸爸和姨丈，第 15 題又問 Who is Jack?，容易混淆。
- e4 第 19 題：s _ _ _ d up 也可以填 speed（加快）。題幹改成 Don't sit on the desk, Ken. Please s _ _ _ d up.，只剩 stand 合理；詳解第一句跟著改。
- er2 第 4 題：聽力稿 behind the door 改成 behind the kitchen door。原本的門可能就是女孩房間的門，C「In the girl's room」也說得通。詳解跟著改。

重點卡（例句和同單元考題的答案相同，換成別的例子）：
- e2：the boys' room → the girls' bags（第 9 題）；babies → families（第 20 題）；mouse → mice 換成 woman → women（第 6 題）。mice 在 er1 的重點卡仍有教。
- er1：children's 換成 women's（第 8 題）。
- e3：Be quiet. → Be nice.（第 7 題）；Don't be late. → Don't be sad.（第 8 題）。
- e4：圖裡的 can sing → can dance（第 6 題）；Yes, she can. → Yes, he can.（第 3 題）；Where can we sit? → Where can we swim?（第 13 題）。
- er2：Can I sit here? → Can I open the door?（第 6 題）。

改完後：比對仍是 120／120，`tools/check.js` 沒有錯誤。只有一個相似度警告（e3 第 5 題和 er2 第 1 題 68%），兩題一題看圖選句、一題聽力選圖，不用改。

## 其他檢查
- 填空：18 題都沒有發現漏收的合理寫法；大小寫都收。e4 第 20 題收 can't、can’t、cannot。檔案裡這一個彎撇號是給手機輸入用的答案，要保留。
- 範圍：對照 `docs/scope-english.md`，沒有使用現在進行式、There is/are 或 do/does 問句；超出單字表的字都附了中文，或只需要看懂。
- 圖文：六個單元的圖和聽力稿、題幹、答案一致。
- 重點卡：文法說明都正確。e3 的 behind、between 和 er2 的 them、Be 是該課要教的字，仍會和答案相同，保留。

## 查證來源
- 範圍與單字用 `docs/scope-english.md`、`docs/textbook-toc.md`。文法與拼字依一般英文用法判斷，沒有另外上網查證。

## 請老師確認
- 沒有一定要對照課本才能判斷的題目。

## 畫面
- 看過：六個單元未作答的圖片題、六張重點卡（手機淺色和深色）、改過的 e1 第 4、5 題和 e4 第 19 題。
- 六個單元的手機版自動檢查都沒有問題。其他題目批改後的畫面、電腦版和列印沒有逐張看。
