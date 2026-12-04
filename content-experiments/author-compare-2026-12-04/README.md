# 作者模型比較：Sonnet 5.5 與 Opus 5.5 各寫一版（2026-12-04）

Darren 先說「最後結論不是 opus 嗎，還是你都要測試嗎」，之後說「我覺得現在再多比較幾輪好了」。三頁專頁各讓兩個模型照同一份規格、同一份事實表、同一份指示寫初稿（都還沒潤稿、沒查核），給他盲測。

| 頁 | Sonnet 5.5 版 | Opus 5.5 版 |
|---|---|---|
| 旭川拉麵 | `ramen-sonnet/`（原本的作者初稿） | `ramen-opus/` |
| 旭川新子燒 | `shinkoyaki-sonnet/` | `content-production/asahikawa-shinkoyaki/` |
| 旭川成吉思汗 | `jingisukan-sonnet/` | `content-production/asahikawa-jingisukan/` |

條件：拉麵那一組兩邊都用原本給 Sonnet 的指示（只讀規格指定的檔案）、潤稿前的事實表；新子燒與成吉思汗兩組都用給 Opus 的那份指示（多讀句子節奏與偏好清單）。結果記在本檔最後。

## 盲測檔（2026-12-04）

- 六份初稿到齊。`blind/` 裡每頁兩版標成甲、乙（隨機分配），給 Darren 挑；對照表在 `blind-key.json`，他挑完才對答案。
- 條件：同規格、同事實表、同指示，互不看對方的稿；都是未潤稿、未事實查核的初稿。拉麵那一組的指示沒有要求讀句子節奏與偏好清單，另外兩組有。
- 兩位 Sonnet 作者回報拿不準的地方（小菜費、羊菜亭的柑橘醋、大黑屋開店時間年份等）記在各資料夾 `order-notes.md`／`gaps.md`，選定版本後交給事實查核。

## 結果（Darren 2026-12-04）

Darren 的回答：「拉麵甲、新子燒乙、成吉思汗乙」。對答案：

| 頁 | 他挑的 | 模型 |
|---|---|---|
| 拉麵 | 甲 | Opus 5.5 |
| 新子燒 | 乙 | Opus 5.5 |
| 成吉思汗 | 乙 | Sonnet 5.5 |

- 三頁裡 Opus 5.5 兩頁、Sonnet 5.5 一頁。加上前一天潤稿比較他也挑 Opus，美食頁的作者預設用 Opus 5.5（協調者的判斷：兩個模型差距不大，三篇樣本不足以說哪個一定比較好）。
- 這三頁各自用他挑的那一版往下走（成吉思汗用 Sonnet 那版），潤稿都用 Opus 5.5。
- 拉麵頁原本 Sonnet 寫、已過兩關的那條線收在 `content-production/asahikawa-ramen/sonnet-line/`；成吉思汗的 Opus 初稿收在 `jingisukan-opus/`。
