# 驗收紀錄：asahikawa-food（2026-11-01，已上線文章重寫一輪）

- 文章：`content-production/asahikawa-food/reader-preview.md`
- SHA-256（換行統一成 LF 後計算）：`733440f69e75d0927dbb7defe467261fd1bdb79b750324eebda9bb8255c20b88`
- 規則：`content-automation/rewrite-live.md`（重查、讀競品後重寫、先刪再調、意義比對、完整驗收）；重寫前的版本在 `pre-rewrite/`
- 研究者：研究子代理（Opus 5.5，重查 22 筆會變資料，更正 F456 休息站年末年始休業，新增 F473；讀競品 5 篇）
- 作者：作者子代理（Opus 5.5，讀競品後重寫；連結句照寫作指南第10條改寫 2 句，見 `link-sentences.json`）；驗收後修改也由作者處理（`revisions-round1.md`）
- 潤稿者：潤稿子代理（Opus 5.5，先刪再調，沒寫過這篇）；意義比對 1 個子代理
- 標題檢查：標題、SEO Title 沿用網站版本，沒改，沿用 `heading-review.json`
- 事實查核：1 個子代理（Opus 5.5，沒參與寫作、潤稿與修改），共 2 輪
- 讀者驗收：1 個子代理（沒寫過、潤過或查核過），第一階段只看大綱、文章與規則，第二階段才看研究記錄與事實查核
- 協調：人工 session（Claude Code，Darren 2026-11-01 要求把剩下的文章全部重寫一輪）

## 結果

| 項目 | 結果 |
|---|---|
| 格式 | `mechanical_clear`（`audit_answer_first.py --article-type aspect-page`） |
| 標題 | `acceptable`（標題沒改；讀者最終判定可接受） |
| 讀者價值 | `acceptable`（讀者最終判定，第二階段必修 2 條都已解決） |
| 事實與條件 | `verified`（`validate-fact-check.mjs` 通過，106 項 claim 全部 verified） |
| 口吻與標點 | `check-voice.mjs --final` 通過（正文 4,094 字） |
| 事實編號 | `tags_clear`（研究記錄 57 筆，正文用到 54 筆） |
| 圖片 | 沿用線上的文內照片與嵌入 1 個（位置由換正文工具搬過去），沒有 AI 圖或自製示意圖 |

**最終結果：`ready_for_user_preview`。** Darren 2026-11-01 要求重寫後換上網站。

## 經過

| 輪 | 做了什麼 | 結果 |
|---|---|---|
| 研究 | 重查 22 筆、讀競品 5 篇 | 更正 F456（12/31～1/2 休業）；新增 F473 大黑屋網路預約規定 |
| 寫作 | 讀競品後重排、改寫 2 句連結句；先刪再調潤稿（刪 F445 百名店選法、F472 零下 41.0 度半句）；意義比對遺失 1 處（寶可夢人孔蓋，大綱要寫），已補回 | 四項檢查通過 |
| 1 | 事實查核第 1 輪（104 項） | 1 outdated（C78 醬油炒麵提供店 13 處，官網現在 18 處） |
| 2 | 讀者驗收第一、二階段 | 必修 2 條：拉麵村去回時間和「中午前後最穩」衝突、C78 |
| 3 | 作者照必修修改，更正 F463 | 三項檢查通過 |
| 4 | 事實查核第 2 輪（106 項）；讀者最終判定 | 全部 verified；讀者價值與標題可接受、無剩餘必修 |

## 查不到所以正文沒寫的

- 屋台村各店營業時間、拉麵村付款方式、孤獨的美食家店家位置、旅館代打電話改期。

## 留給之後的事

- F456、F463 更正與新增 F473 要同步回地點事實表與 D1。
- 讀者最終判定可選 1 條（10:01 去的人在村裡待到 15:58 怎麼用，要有事實撐才寫）不影響結果。


## 2026-12-05 改成美食總覽頁

- 起因：Darren 2026-12-04 決定特色美食獨立成頁。拉麵、新子燒、成吉思汗的店家細節搬到三頁專頁（`asahikawa-ramen`、`asahikawa-shinkoyaki`、`asahikawa-jingisukan`），這頁每樣一小段加連結行；鹽味豬內臟、炸魷魚腳丼、怎麼排進行程、過年開休留在這頁。改前的版本是 `before-overview-draft-tagged.md`。
- SHA-256（換行統一成 LF 後計算）：`64d751d5437bc4f688cc79f61b1a2efc9e62a7c7cf6eea810af59479579401e4`
- 寫作：1 位作者（Opus 5.5），修改 2 輪（`order-notes.md`、`revise-notes-overview.md`）；協調者套用審查者給的詞級修改 6 處，都送事實查核複查。
- 事實查核：1 個事實查核子代理（Opus 5.5，不是作者），5 輪（`fact-check-overview-round1.md`～`round5.md`）：第 1 輪 64 項裡 6 項沒過，第 2 輪 1 項，第 3～5 輪全過，最後 65 項全部 verified。
- 偏好審查：1 個審查子代理（Opus 5.5），2 輪（`preference-review-overview.md`）：第 1 輪 17 處、第 2 輪 4 處詞級修改，已套用。
- 讀者驗收：1 個讀者驗收子代理（Opus 5.5，沒寫過、沒查核過、沒審查過），`reader-acceptance-overview.md`：`needs_revision` 兩處（過年表漏銀貓、1 月 2 日大雪地），驗收者寫明套完即可、不必再驗收一輪，已套用。
- 逐塊單獨讀：另 1 個只讀成品的子代理（`standalone-read-overview.md`），5 處已套用。
- 標題檢查：1 個標題檢查子代理（Opus 5.5），`heading-review.json` 照總覽頁重寫，改動 0 個。

| 項目 | 結果 |
|---|---|
| 格式 | `mechanical_clear`（`audit_answer_first.py --article-type aspect-page`，2026-12-05） |
| 標題 | `acceptable`（`headings_applied`） |
| 讀者價值 | `acceptable`（驗收者的兩處已套用） |
| 事實與條件 | `verified`（`validate-fact-check.mjs` 通過，65 項全部 verified） |
| 口吻與標點 | `check-voice.mjs --final` 通過（正文 2,568 字） |

**最終結果：`ready_for_user_preview`。** 2026-12-05 已用 `replace-article-body.mjs` 換上線（蜂屋影片與大黑屋貼文兩則嵌入拿掉，留銀貓影片）。
