# 驗收紀錄：wakkanai-transport（2026-11-30，交通頁範本的樣本）

- 文章：`content-production/wakkanai-transport/reader-preview.md`（稚內交通攻略，札幌到稚內怎麼去、到了不開車怎麼移動）
- SHA-256（換行統一成 LF 後計算）：`14d6ed249d2caf51506c98a7ed879802366970fa5e7a1c5ff29ce67f7679ab86`
- 起因：交通頁還沒有範本，拿〈稚內交通〉當交通頁的樣本，照新寫法重寫。研究與提案在 `content-experiments/transport-page-study-2026-11-30/`（`03-proposal.md`）；舊版（2026-11-01 重寫一輪、線上現行版）備份在 `pre-transport-page/`。
- 規則：寫作 Skill `references/core-style.md`、`preference-review.md`、`sentence-rhythm.md`、`heading-style.md`；交通頁還沒有自己的寫法檔與流程檔，結構照 `03-proposal.md`，流程照 `content-automation/weather-writer.md`。規格 `spec.md`（H2 與大標題已同步成成稿現況）。
- 研究：1 位研究者，重查並補事實（`reference-review.md`、`research-notes.md`、`gaps.md`）；地點事實表 `content-planning/hokkaido/places/wakkanai/facts.json`。
- 寫作：1 位作者，事實只用本封包 `reference-review.md`；照偏好審查與讀者驗收改了 2 次（`revisions-round1.md`、`revisions-round2.md`，改前的版本在 `before-round1-*`、`before-round2-*`）。
- 事實查核：1 個事實查核子代理（Opus 5.5，沒參與寫作、研究），實際打開來源，共 5 輪（含每次改句子後的複查）：第 1 輪 78 項裡 12 項沒過（10 unsupported、2 incorrect），第 2 輪 5 項、第 3 輪 3 項、第 4 輪 5 項，第 5 輪 56 項全部 verified。
- 偏好審查：1 個審查子代理（Opus 5.5，不是作者、查核者、驗收者），拿 Darren 講過的話逐句審，3 輪（`preference-review.md`）：第 1 輪退回作者，第 2、3 輪 `pass`（附協調者要套用的詞級修改，套用的句子都送事實查核複查）。
- 讀者驗收：1 個讀者驗收子代理（Opus 5.5，沒寫過、沒查核過、沒審查過），照 `03-proposal.md` 的讀者驗收八題驗收 2 次（`acceptance-transport.md`）：第 1 次 `revise`（三個行程兩個排不完、6 條一定要改），第 2 次小修兩條（周遊券結論句、三句超過 4 個逗號），驗收者寫明「套完即可，不必再驗收一輪」，已套用並送查核。
- 標題檢查：1 個標題檢查子代理（Opus 5.5），`heading-review.json`，改動 0 個；有一條建議沒套用（見「待辦」）。
- 原名括號：事實查核第 5 輪之後，協調者在正文加了「特急Sarobetsu號（サロベツ）」「野寒布岬（ノシャップ岬）」兩個原名括號。拿掉這兩個括號算出的 SHA-256 等於第 5 輪查核的版本（`10062dfe…cfe98`），其他文字沒有差異，所以 `fact-check.json` 的 `articleSha256` 改成上面的值，檔內 `articleSha256Note` 有註記。
- 連結行說明：Darren 定了「看更多」說明的新規則（只寫目標頁小標題裡真的有的事、不重講前一句、15 字內），協調者改了住宿、宗谷岬交通、景點、天氣四行說明；事實查核第 6 輪打開線上目標頁逐行對過小標題，四行都 verified，和前一版（`8d342d5f…b43f`）比只有這四行不同，SHA-256 同步成上面的值。
- 第5節擴寫（2026-11-30～12-01）：Darren 看樣本後說當地交通沒寫到。研究者補事實 F1037～F1053（`research-local-transport.md`、`reference-review.md`「市內移動補研究」），作者把第5節擴寫成「到了稚內，不開車怎麼移動？」並改大標題、摘要、seoDescription（`revisions-round3.md`、`revisions-round4.md`，改前版本在 `before-round3-*`、`before-round4-*`）。
  - 事實查核第 7～9 輪：第 7 輪 82 項裡 6 項沒過（野寒布岬假日班數應為 37、南稚內 JR 方向與特急費、「只在窗口買」、自行車日期過期、資料來源沒補）；第 8 輪 78 項裡 4 項沒過（童夢 12 班只限平日兩處、自行車「一般車」、1/1 照開的不只天北宗谷岬線）；第 9 輪 77 項全部 verified。事實表 F1038、F1044、F1045 已照查核更正。
  - 偏好審查第 4 輪、讀者驗收第 3、4 次：意見已由作者與協調者套用（`preference-review.md`、`acceptance-transport.md`），套用的句子都送事實查核複查。
  - 標題：H1 與第5節 H2 改了，`heading-review.json` 已同步，`heading_review.py` 為 `headings_applied`；`spec.md` 的大標題與第5節 H2 已同步。
  - SHA-256 同步成上面的值（第 9 輪查核的版本）。
- 協調：人工 session（Claude Code）。Darren 還沒有看過這一版。

## 結果

| 項目 | 結果 |
|---|---|
| 格式 | `mechanical_clear`（`audit_answer_first.py --article-type aspect-page`） |
| 標題 | `acceptable`（`heading_review.py` 改動 0 個；第 6 節 H2 沒有地名，建議交回協調者） |
| 讀者價值 | `acceptable`（第 2 次驗收的兩條小修已套用，驗收者不要求再驗一輪） |
| 事實與條件 | `verified`（`validate-fact-check.mjs` 通過，第 9 輪 77 項 claim 全部 verified） |
| 口吻與標點 | `check-voice.mjs --final` 通過（只量正文段落，1,179 字） |
| 名字與表格連結 | `check-benchmark.mjs` 沒有錯誤；1 條提醒：「計程車」第一次出現沒附原文（ハイヤー） |
| 篇幅 | 正文（段落、編號清單、看更多行，不含表格、表格標題、延伸資料、資料來源）約 2,667 字，比 spec 的 1,800～2,600 多一點；表格 4 張 |
| 圖片 | 還沒選（照流程第 9 步另派） |

**最終結果：`ready_for_user_preview`。**

## 待辦

- 標題檢查的建議：第 6 節 H2「冬天遇到JR停駛怎麼辦？」沒有地名（`heading-style.md`「每個正文 H2 都帶本頁地名」），建議改成「稚內冬天遇到JR停駛怎麼辦？」。改了要重產 `reader-preview.md`、更新 `heading-review.json` 並重跑 `heading_review.py`，本檔與 `fact-check.json` 的 SHA-256 也要跟著改。
- 大綱（`hokkaido-wakkanai-outline.json`）的 H1、headings 與連結句要同步成新版。
- 新事實還沒登記 D1。
- `gaps.md` 的到期重查：機場巴士 2027-02 以後、JR 2027 年 3 月改正、Heartland Ferry 2027 年時刻、夜班巴士恢復日。
- 照片與嵌入、上線、登記成交通頁範本都還沒做（範本要 Darren 親口說）。
