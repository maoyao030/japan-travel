# 驗收紀錄：asahikawa-jingisukan（2026-12-05，單一料理專頁的樣本）

- 文章：`content-production/asahikawa-jingisukan/reader-preview.md`（旭川成吉思汗推薦，大黑屋怎麼預約、訂不到去哪吃）
- SHA-256（換行統一成 LF 後計算）：`9d1574c1df06d2beec178063492382870f47347eddd571a52ef5c59926770603`
- 起因：Darren 2026-12-04 決定特色美食獨立成頁（AGENTS.md「特色美食獨立成頁、美食頁改成總覽」），從〈旭川美食〉拆出來。研究與拆頁依據在 `content-experiments/food-page-study-2026-12-02/`；作者模型盲測在 `content-experiments/author-compare-2026-12-04/`。
- 規則：寫作 Skill `references/core-style.md`、`preference-review.md`、`sentence-rhythm.md`、`heading-style.md`；流程照 `content-automation/food-writer.md`（草稿）；規格 `spec.md`。
- 研究：1 位研究者（`reference-review.md`、`names.md`、`research-notes.md`、`gaps.md`）。
- 寫作：作者 Sonnet 5.5（盲測乙），潤稿與修改 Opus 5.5；潤稿 1 位（`polish-notes.md`，改前在 `before-draft-tagged.md`）；作者修改紀錄 `revise-notes-round1.md`。
- 事實查核：1 個事實查核子代理（Opus 5.5，沒參與寫作、研究、潤稿），實際打開來源，共 5 輪（`fact-check-round1.md`～`fact-check-round5.md`），最後一輪 79 項 claim 全部 verified。協調者套用的最小修改（含連結網址改成平的）都由查核者複查。
- 偏好審查：1 個審查子代理（Opus 5.5，不是作者、查核者、驗收者），拿 Darren 講過的話逐句審（`preference-review.md`），意見已由作者套用。
- 讀者驗收：1 個讀者驗收子代理（Opus 5.5，沒寫過、沒查核過、沒審查過），照 `content-experiments/food-page-study-2026-12-02/06-acceptance-draft.md` 的八題與兩個情境驗收（`reader-acceptance.md`）：第 1 次 `needs_revision`（兩處），第 2 次 `acceptable`。
- 逐塊單獨讀：另 1 個只讀成品的子代理（`standalone-read.md`），意見已套用。
- 標題檢查：1 個標題檢查子代理（Opus 5.5），`heading-review.json`，改動 0 個。
- 協調：人工 session（Claude Code）。Darren 還沒有看過這一版。

## 結果

| 項目 | 結果 |
|---|---|
| 格式 | `mechanical_clear`（`audit_answer_first.py --article-type aspect-page`，2026-12-05） |
| 標題 | `acceptable`（`heading_review.py` 為 `headings_applied`） |
| 讀者價值 | `acceptable`（第 2 次驗收） |
| 事實與條件 | `verified`（`validate-fact-check.mjs` 通過，79 項全部 verified） |
| 口吻與標點 | `check-voice.mjs --final` 通過 |

**最終結果：`ready_for_user_preview`。**

## 待辦

- 還沒登記成頁型範本（要 Darren 看過線上版、親口說可以）。
- 新事實在封包 `reference-review.md`，還沒進地點事實表與維護資料庫的到期重查。
- `gaps.md` 的缺口留給之後重查。

## 2026-12-05 照每家店固定模板重排

- 起因：Darren 2026-12-05 同意料理專頁每家店套同一個模板（AGENTS.md「料理專頁每家店套同一個模板」，`content-automation/food-writer.md`「每家店的固定模板」）。
- 作者：1 位作者子代理（Opus 5.5）照模板重排並補研究（`template-notes.md`，改前在 `before-template-reader-preview.md`）。
- 事實查核：1 個事實查核子代理（Opus 5.5，不是作者），重開新事實的來源、逐句比對改前改後，共 3 輪（`fact-check-template-round1.md` 起），最後一輪 79 項 claim 全部 verified；協調者只套用查核者與驗收者給的最小改法，改過的句子都送回複查。
- 讀者驗收：1 個驗收者子代理（Opus 5.5，只讀成品），逐家確認讀完找得到地址、地圖、怎麼去、營業時間、公休、訂位、付款，並用兩個情境各排一次（`reader-acceptance-template.md`）：`acceptable`。
- 程式檢查：`fact_tags.py` tags_clear、`check-voice.mjs --final` 通過、`audit_answer_first.py` `mechanical_clear`、`validate-fact-check.mjs` 通過、`heading_review.py` headings_applied。
- 事實查核結論：`verified`。

`ready_for_user_preview`
