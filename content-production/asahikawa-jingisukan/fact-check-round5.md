# 〈旭川成吉思汗〉事實查核第 5 輪（2026-12-05）

查核者：事實查核 agent（Opus 5.5，不是作者、不是潤稿者）。

範圍：用 `git diff` 比對 `draft-tagged.md` 與 `reader-preview.md`，只改了下面三處。`reader-preview.md` 和去掉標記的 `draft-tagged.md` 一致。

- **C83 改成 verified**：句子改成「…就不容易趕上能預約的開店那一場」。現在只講預約那一場，不再和「沒訂到位還是可以現場等候」衝突。7、8月 14:30、9月 15:00 的時間照舊正確。
- **兩個連結網址**：拉麵改成 `/places/asahikawa/food-ramen/`，新子燒改成 `/places/asahikawa/food-shinkoyaki/`。連結文字與說明沒動，不涉及事實（C77 的摘錄已跟著更新）。

結果：79 條全部 verified，已更新雜湊。`validate-fact-check.mjs` 通過。
