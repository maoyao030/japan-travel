# 驗收紀錄：wakkanai-transport（2026-11-30，交通頁範本的樣本）

- 文章：`content-production/wakkanai-transport/reader-preview.md`（稚內交通攻略，札幌到稚內怎麼去、到了不開車怎麼移動）
- SHA-256（換行統一成 LF 後計算）：`a73fca03f1a0847cb8f1009dc45a1be3ac41feab98803579ac6ff6d53e6711d1`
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
- 移動方式與巴士兩節（2026-12-01）：Darren 說「那一節只有巴士、沒有腳踏車」。研究者補 F1054～F1065，再補夏季時刻 F1066～F1072（`research-local-transport.md`）；作者新寫第5節「到了稚內不開車，可以怎麼移動？」，原第5節改成第6節「稚內的路線巴士怎麼搭，一天怎麼排？」（`revisions-round5.md`、`revisions-round6.md`，改前版本在 `before-round5-*`、`before-round6-*`）；之後協調者套用查核、偏好審查與驗收的最小改法。
  - 事實查核第 10～13 輪：第 10 輪 94 項裡 2 項沒過（「路很平坦」接在高台上的稚內公園後面、資料來源 5 條標題與 3 條漏列）；第 11 輪 97 項裡 8 項沒過（夏季班次並沒有比較多、宗谷岬一趟 2 個半到 3 小時只對 9:30／13:30 兩班、童夢 20:01 那班回不來、自行車與觀光巴士價錢沒寫「起」與年份、PDF 標題）；第 12 輪 94 項裡 2 項沒過（「最適合騎車」說過頭、3 條來源刪句後用不到）；第 13 輪 93 項全部 verified。事實表 F1066、F1067 的班數由查核者更正成 39、37 班（`facts.json`、`reference-review.md`、`research-local-transport.md`），`npm run planning:check` 通過。
  - 偏好審查第 5 輪、讀者驗收第 5、6 次（`preference-review.md`、`acceptance-transport.md`）：意見已由作者與協調者套用，套用的句子都送事實查核複查。
  - 標題：第5節 H2、新增第6節 H2 已同步到 `spec.md` 與 `heading-review.json`，`heading_review.py` 為 `headings_applied`。
  - SHA-256 同步成上面的值（第 13 輪查核的版本）。
- 小標題、列點與表格（2026-12-01）：Darren 要第5、6節改成 H3 小標、列點、表格，之後前面幾節也加了 H3（全頁 7 個 H2、16 個 H3），原則上不新增事實（`revisions-round7.md`、`revisions-round8.md`，改前版本在 `before-round7-*`、`before-round8-*`）。
  - 事實查核第 14～16 輪：第 14 輪 95 項裡 1 項沒過（新句「市區的景點大多可以走過去」沒有依據）；第 15 輪 95 項裡 2 項沒過（票的表「比單買便宜80日圓」——全買單程是便宜 400、跟紀念來回券加野寒布岬來回比才是 80；「下車時看坐了幾站付錢」——車資照整理券號碼、市內線任兩站 250）；第 16 輪 95 項全部 verified。每輪都用前一輪的 SHA 反推確認差異範圍。
  - 偏好審查第 6 輪、讀者驗收第 7 次（`preference-review.md`、`acceptance-transport.md`）：意見已由作者與協調者套用，套用的句子都送事實查核複查。
  - 標題：16 個 H3 已登記到 `heading-review.json`，`heading_review.py` 為 `headings_applied`；`spec.md` 加了「現行標題」清單。
  - SHA-256 同步成上面的值（第 16 輪查核的版本）。
- 協調：人工 session（Claude Code）。Darren 還沒有看過這一版。

## 結果

| 項目 | 結果 |
|---|---|
| 格式 | `mechanical_clear`（`audit_answer_first.py --article-type aspect-page`，2026-12-01 第 16 輪版本重跑，issues 0） |
| 標題 | `acceptable`（`heading_review.py` 為 `headings_applied`，改動 0 個；7 個 H2、16 個 H3 都已登記；第 7 節 H2 沒有地名的建議仍未套用） |
| 讀者價值 | `acceptable`（第 2 次驗收的兩條小修已套用，驗收者不要求再驗一輪） |
| 事實與條件 | `verified`（`validate-fact-check.mjs` 通過，第 16 輪 95 項 claim 全部 verified） |
| 口吻與標點 | `check-voice.mjs --final` 通過（只量正文段落，1,861 字） |
| 名字與表格連結 | `check-benchmark.mjs --after=` 沒有錯誤；3 條提醒：「宗谷巴士」「定期觀光巴士」「計程車」第一次出現沒附原文（宗谷バス、定期観光バス、ハイヤー） |
| 篇幅 | 2026-12-01 第 16 輪版本重量：正文（段落與列點、編號清單，不含標題、表格、表格標題、看更多行、延伸資料、資料來源）3,754 字，比 spec 原訂的 1,800～2,600 多，原因是 Darren 要求補市內移動（第5、6節）；表格 7 張；H2 7 個、H3 16 個 |
| 圖片 | 還沒選（照流程第 9 步另派） |

**最終結果：`ready_for_user_preview`。**

## 待辦

- 標題檢查的建議：第 7 節 H2「冬天遇到JR停駛怎麼辦？」沒有地名（`heading-style.md`「每個正文 H2 都帶本頁地名」），建議改成「稚內冬天遇到JR停駛怎麼辦？」。改了要重產 `reader-preview.md`、更新 `heading-review.json` 並重跑 `heading_review.py`，本檔與 `fact-check.json` 的 SHA-256 也要跟著改。
- 大綱（`hokkaido-wakkanai-outline.json`）的 H1、headings 與連結句要同步成新版。
- 新事實已登記 D1（2026-12-01）。2026-12-02 Darren 說「可以當範本」，已登記成交通頁的頁型範本。
- `gaps.md` 的到期重查：機場巴士 2027-02 以後、JR 2027 年 3 月改正、Heartland Ferry 2027 年時刻、夜班巴士恢復日。
- 照片與嵌入、上線、登記成交通頁範本都還沒做（範本要 Darren 親口說）。
- 每一塊單獨讀得懂（2026-12-01）：Darren 問「泡童夢是什麼」，並說「你被引用的時候，那個 AI 不一定會看到你的上下文啊，所以這個內容都要寫清楚」。協調者做了兩批最小修改（21 處、13 處：寫全名、交代設施是什麼、指代寫出指誰、時刻標明哪一季），第二批依一位只讀成品、逐塊單獨讀的助手列的 10 處。事實查核第 17、18 輪逐處對過，96 條全數 verified，其餘正文逐字沒動。前一版 SHA-256 是 `75c4c158…9d5b`。偏好審查與讀者驗收沒有重跑（改動只補名字與出處，不改結構與判斷）。
  - 沒補的：北防波堤穹頂、宗谷岬是什麼樣的地方，這一頁沒有交代（留給景點頁）。
- 上線前（2026-12-01）：資料來源裡網頁存檔的網址改成不帶協定的寫法（`…id_/www.soyabus.co.jp/teikan/course`），原寫法會被網站的轉換程式弄壞。只改這一個網址，正文與主張沒動，SHA-256 由協調者同步（第 18 輪查核的版本是 `684a4e9e…fa96`）。
