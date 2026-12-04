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
