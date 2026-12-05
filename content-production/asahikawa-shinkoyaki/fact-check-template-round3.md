# 〈旭川新子燒〉事實查核 店家模板重排 第 3 輪（2026-12-05）

查核者：事實查核 agent（Opus 5.5，非作者、非潤稿者）。

## 這輪看了什麼

Darren 2026-12-05 說，正文不要寫「評論整理、幾月查」這種出處行。協調者照這個意思，從正文刪掉了燒鳥專門銀貓「吃過的人怎麼說」條列下面那一行。

我用 `git diff` 比對了上一個提交（846b65f）和現在的檔案。那個提交的 `reader-preview.md` 雜湊是 72ba25f8…，和第 2 輪查過的版本相同。

- `draft-tagged.md` 只刪了兩行：「（讀 4travel 與 Hot Pepper 的評論整理，2026年12月查）[R1][R2][R3][R4]」和它後面的空行。
- `reader-preview.md` 也只刪了兩行：同一句出處行（沒有標記）和它後面的空行。
- 四條評論條列（R1～R4）一字沒動，事實標記也都還在。
- 其餘正文、表格、連結都沒動。
- 這幾條的出處（4travel、Hot Pepper 各幾則、評論年份）和查閱日期（2026-12-03），仍記在 `reference-review.md` 的 R1～R4。

## fact-check.json

- `articleSha256` 換成現在的版本（61d43769…f225d）。
- C25～C28（四條評論）的 verdict 不變，仍是 verified。備註補記出處行已從正文刪掉、出處改看 reference-review.md 的 R1～R4。
- 83 條全部 verified，`validate-fact-check.mjs` 通過。

## 結論

**pass**
