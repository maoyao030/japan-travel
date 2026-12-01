# 本機自動寫作流程（2026-10-20）

Darren 2026-10-20 決定：每天 3 篇，跟好材誌一樣每 8 小時跑一輪、一輪寫一篇，時間和好材誌錯開；在本機用 Claude 桌面 app 的排定工作執行，不用雲端 routine；**先不上傳**（不碰 Sanity、D1、規劃總表）。排定工作建好後先暫停，Darren 說好才啟用。

Darren 2026-10-22 改成**每天 5 篇**：一輪仍只寫一篇，改成一天跑 5 輪。前 4 輪實測一篇約用 5 小時額度 10%、每週額度約 1%，一輪約 1 小時。

- 排定工作：`japan-travel-daily-writer`，每天台北 01:42、04:42、10:42、13:42、20:42（好材誌是 00:12、08:12、16:12，每輪至少錯開 1 個半小時）。
- 每輪的流程就是本文件；排定工作的提示只叫它讀這份文件照做。要改流程就改這份文件，不用改排定工作。
- 2026-11-07 起清單裡不只一群：每輪先照「1. 挑文章」挑可以寫的群（已明確核准，或到了自動核准日沒被暫停），再挑那一群的下一篇；大綱用那一群的 `outline`。稚內群、旭川・大雪群都已寫完，接著是富良野・美瑛群。
Darren 2026-10-24 改成**自動上傳、直接開放收錄**：每輪寫完一篇後，上傳最多 2 篇已驗收、還沒上線的文章（照 `writingOrder` 先後），積壓的清完後就是每輪寫一篇、傳一篇。上傳照自動發布 Skill（`.agents/skills/japan-travel-auto-publisher/SKILL.md`）「produce」第 7～14 步，本機的差異寫在本文件「5. 上傳」。上傳完把分支合併推到 `main`，網站才會重建。

- 這套流程和 2026-10-20 稚內交通的人工流程相同，一篇約用 5 小時額度的 16%、每週額度的 2%（不含選圖）。
- Darren 2026-10-25 加上第 2 步第 0 點「寫作前補研究」：作者動筆前先補這頁缺的事實，補完還太薄或大綱有錯就停放、不上線。同日照 6 篇試跑結果修訂判定規則；試跑每篇約 17～21 萬 token、20～40 分鐘。

**住宿頁（Darren 2026-11-16 決定拆段寫；2026-11-19 定案）**：挑到住宿頁（主頁，或大綱裡有 `parentArticleId` 的專門頁）時，不照第 2～4 步，改照 [`stay-writer.md`](stay-writer.md) 的順序做，做完接第 5 步上傳。那份文件包含模型（作者 Sonnet 5.5、其餘 Opus 5.5）、用瀏覽器讀住客評論、「住客怎麼說」的寫法與篩選、卡住時的預設做法。住宿頁不受第 1 步「先有頁型範本」的限制。

**地點主頁（Darren 2026-11-21 同意寫法；2026-11-25 利尻島登記成範本，並說把這份流程「接上」）**：挑到地點主頁（`pageType` 是 `place-entry`）時，不照第 2～4 步，改照 [`place-entry-writer.md`](place-entry-writer.md) 的順序做，做完接第 5 步上傳。那份文件包含：主頁要等同地點子頁都上線才寫、大綱照六節重排（舊大綱的標題不適用「一字不改」）、事實只用已上線子頁（不做寫作前補研究）、模型（作者 Sonnet 5.5、其餘 Opus 5.5）、吸引力審查、驗收八題、每個看點一張照片、找不到就放 Instagram 貼文、卡住時的預設做法。地點主頁仍然要有頁型範本才寫。

**天氣頁（Darren 2026-11-26 同意寫法）**：挑到天氣頁（`aspect-page`、主題 `weather`）時，不照第 2～4 步，改照 [`weather-writer.md`](weather-writer.md) 的順序做，做完接第 5 步上傳。那份文件包含：大綱照天氣頁的結構重排（舊大綱的標題不適用「一字不改」）、研究要有台北的對照與推算表、模型（作者 Sonnet 5.5、其餘 Opus 5.5）、事實查核之後多一關偏好審查（拿 Darren 講過的話逐句審）、驗收八題、來源打不開時的預設做法。天氣頁仍然要有頁型範本才寫。

**祭典頁（一頁寫一個祭典；Darren 2026-11-27 同意寫法）**：挑到以一個祭典為主題的祭典頁（`aspect-page`、主題 `festival`，頁面規格的主要查詢是單一祭典的名字，例如「層雲峽冰瀑祭」）時，不照第 2～4 步，改照 [`festival-writer.md`](festival-writer.md) 的順序做，做完接第 5 步上傳。那份文件包含：標題照祭典頁的結構重排並帶當屆年份、研究要用官網存檔比對近三到四屆、每年會變的數字只放開頭一句與當屆資訊表、事實查核與偏好審查、驗收八題、當屆還沒公布時的預設做法。**一頁寫一個地方好幾個活動的祭典頁（主要查詢是「○○祭典」）也照 `festival-writer.md` 做，規格與驗收題換成寫作 Skill `references/festival-calendar-page.md` 與驗收 Skill `references/festival-calendar-acceptance.md`（Darren 2026-11-27 定方向、11-28 範本上線）。** 祭典頁仍然要有頁型範本才寫。

**交通頁（Darren 2026-12-01 同意寫法）**：挑到交通頁（`aspect-page`、主題 `transport`，網址結尾 `/transport/`；稚內的渡輪頁不算）時，不照第 2～4 步，改照 [`transport-writer.md`](transport-writer.md) 的順序做，做完接第 5 步上傳。那份文件包含：標題照交通頁的結構重排（舊大綱的標題不適用「一字不改」）、研究要查當地所有移動方式（走路、路線巴士、自行車、觀光巴士、計程車）與夏冬兩季時刻、模型（作者 Sonnet 5.5、其餘 Opus 5.5）、事實查核、偏好審查、讀者驗收（夏、冬兩個情境）、逐塊單獨讀、卡住時的預設做法。交通頁仍然要有頁型範本才寫；**目前還沒有登記範本，挑到仍然跳過**。

## 工作資料夾與分支

- 一律在專用資料夾 `C:\Users\ak472\Documents\GitHub\japan-travel-auto` 工作，分支 `auto/wakkanai-writing`。這是 git worktree（同一個 repo 的第二個工作資料夾），不會動到 Darren 或其他 session 正在用的 `japan-travel` 資料夾。
- 每個指令都用這個資料夾的絕對路徑，或先 `cd` 進去。不要在 `japan-travel` 主資料夾改任何檔案、不要切換它的分支。
- 一開始執行 `git pull --ff-only origin auto/wakkanai-writing`（遠端還沒有這個分支時略過），接著 `git fetch origin` 與 `git merge --no-edit origin/main`，拿到人工 session 改過的規則與程式。拉不下來或合併有衝突（先 `git merge --abort`）就停止，寫執行紀錄說明原因。
- 根目錄或 `studio/` 沒有 `node_modules` 時，先在那個資料夾執行 `npm ci`。

## 每輪的步驟

### 0. 開始前

1. 讀 `AGENTS.md`（人工 session 的規則照用，但「每次最終回覆格式」改用本文件的結束回報）與本文件。
2. **用量**：有 `get_usage` 工具時先看用量。5 小時額度已用 70% 以上，或每週額度已用 80% 以上，就略過這一輪（寫執行紀錄「略過：額度」），不開始寫。
   - **臨時放寬（Darren 2026-11-09：把這週剩下的額度用完）**：到台北 2026-11-09 22:00 每週額度重置為止，每週門檻改成 97%（已用 97% 以上才略過）；5 小時門檻不變。過了 22:00 自動回到 80%，這一條就失效，不用再改。
3. **執行鎖**：看 `.auto-writer.lock`（在工作資料夾根目錄，不進 Git）。存在而且裡面的時間不到 6 小時，代表上一輪還在跑，直接結束、不寫紀錄。否則寫入現在時間（ISO 格式）建立鎖，本輪結束時（不管成功失敗）刪掉。
4. **今天的額度**：讀 `content-automation/local-run-log.md`，台北今天已經「完成」的篇數達到 `article-queue.json` 的 `maxArticlesPerDay`（目前 5）就略過。
6. **寫作模型**（2026-11-08 加入）：寫作只能用 Opus 4.6。作者與潤稿用 `subagent_type: "japan-travel-writer"`（定義檔釘 4.6）；派不出去而且 session 自己也不是 `claude-opus-4-6` 時，這一輪不寫，但第 5 步上傳與補內連照做。細節在第 2 步開頭「模型」。
5. **週末加量（Darren 2026-10-24 決定，到台北 2026-10-26 22:00 週額度重置為止）**：排定工作 `japan-travel-daily-writer` 這段期間每天跑 8 輪，多了 06:42、17:42、22:42。這段期間第 2 點的每週額度門檻改成 95%，第 4 點的每天上限改成 8 篇。過了 2026-10-26 22:00，回到 80% 與 `maxArticlesPerDay`；這時如果本輪是 06:42、17:42 或 22:42 那一輪（開始時間在這三個時間的前後 30 分鐘內），什麼都不做、不寫紀錄，直接結束。

### 1. 挑文章

**先挑群**（2026-11-07 起，清單裡不只一群）：照 `content-automation/article-queue.json` 的 `travelGroups` 順序，挑第一個「可以寫」而且還有沒寫完的頁的群。一個群可以寫，要同時符合：

- `approval.pausedAt` 沒有填（Darren 說暫停時，人工 session 會填這個欄位）；
- `approval.approvedExplicitlyAt` 有填，或者台北今天的日期 ≥ `approval.autoApproveOn`（默許核准：提醒後 3 天 Darren 沒有反對就算核准，規則見選題 Skill `references/next-group.md` 第 5 步）。

還沒到自動核准日的群先跳過，不寫。`<大綱>` 是這個群的 `outline` 欄位（例如 `content-planning/hokkaido/hokkaido-furano-outline.json`），後面每一步說的「大綱」都是這一份。

**再挑文章**：照這個群的 `writingOrder` 順序，挑第一篇符合下面條件的：

- `content-production/<articleId>/review.md` 不存在，或存在但最終結果不是 `ready_for_user_preview`；
- 執行紀錄的「停放」表裡沒有它；
- 這種頁型已經有範本（Darren 2026-11-11 決定：每種頁型先有他親自改到滿意的整篇範本再寫）：`node scripts/page-models.mjs --for=<articleId>` 的 `ready` 是 `true`。`false` 就跳過這篇、往下找，不算停放、不記進停放表；範本只由人工 session 在 Darren 親口認可後登記，排定工作不得自己加、不得改 `references/page-models/` 裡的檔案。

每個群都寫完、或剩下的群還沒到自動核准日，就略過這一輪，執行紀錄寫「略過：清單裡的群都寫完」或「略過：<群> 要到 <自動核准日> 才能寫」。剩下的文章都在等範本時，寫「略過：<頁型>、<頁型> 還沒有範本（剩 N 篇）」，這一輪照樣做上傳與補內連。

下面的 `<id>` 是挑到的 articleId，`<資料夾>` 是 `content-production/<id>`，`<地點>` 是大綱裡這頁的 `placeId`。

**住宿頁（主頁與專門頁）**（Darren 2026-11-18、11-19）：不照下面第 2～4 步，改照 [`stay-writer.md`](stay-writer.md) 做，做完直接接第 5 步上傳；住宿頁的格式 Darren 已經認可（2026-11-19：「飯店都沒問題了，住宿就這樣吧」），不受上面「先有頁型範本」那一條限制，挑文章時不用對住宿頁跑 `page-models.mjs`。這一輪沒有瀏覽器工具可以讀評論時，住宿頁記「停放：等瀏覽器讀評論」，改挑下一篇。

**地點主頁**（Darren 2026-11-25）：不照下面第 2～4 步，改照 [`place-entry-writer.md`](place-entry-writer.md) 做，做完接第 5 步上傳。先看那份文件「什麼時候用」的兩個前提（有範本、同地點子頁都已上線）；子頁還沒全上線就跳過這篇、往下挑，不算停放。第 2 步的「標題照大綱一字不改」「寫作前補研究與判定」、第 5 步的「文內照片一篇最多 4 張」「嵌入最多 2 個、Instagram 只用官方」，在地點主頁都以那份文件為準。

**天氣頁**（Darren 2026-11-26）：不照下面第 2～4 步，改照 [`weather-writer.md`](weather-writer.md) 做，做完接第 5 步上傳。先看那份文件「什麼時候用」的前提（有範本）。第 2 步的「標題照大綱一字不改」「寫作只用 Opus 4.6」「潤稿」在天氣頁都以那份文件為準；寫作前補研究照做，另外要補台北的對照與推算表。

**祭典頁（一頁寫一個祭典）**（Darren 2026-11-27）：不照下面第 2～4 步，改照 [`festival-writer.md`](festival-writer.md) 做，做完接第 5 步上傳。先看那份文件「什麼時候用」的前提（有範本、主頁有事實、交通時刻查得到）。第 2 步的「標題照大綱一字不改」「寫作只用 Opus 4.6」「潤稿」在這種頁都以那份文件為準。一頁寫好幾個活動的祭典頁同樣照那份文件做，規格與驗收題照 `festival-calendar-page.md`、`festival-calendar-acceptance.md`。

**交通頁**（Darren 2026-12-01）：不照下面第 2～4 步，改照 [`transport-writer.md`](transport-writer.md) 做，做完接第 5 步上傳。先看那份文件「什麼時候用」的前提（有範本、主頁有事實、經營者的現行時刻查得到）。**交通頁目前還沒有範本**（〈稚內交通〉樣本要 Darren 親口說才登記），`page-models.mjs` 回 `ready: false`，照上面的通則跳過、往下挑，不算停放。第 2 步的「標題照大綱一字不改」「寫作只用 Opus 4.6」「潤稿」、第 5 步的文內照片與嵌入，在交通頁都以那份文件為準；寫作前補研究照做，另外要查當地所有移動方式與夏冬兩季時刻。

### 2. 寫作與潤稿

子代理一律用 Agent 工具、**`run_in_background: false`**，等它完整回傳才做下一步。每一步都要親自確認檔案存在，不能只憑子代理的說法。

**模型**（Darren 2026-11-02 決定寫作與潤稿只用 Opus 4.6，2026-11-08 寫進流程；Agent 工具的 `model` 參數只能填 `opus` 這類代號，`opus` 是 Opus 5.5，指定不到 4.6）：

- 作者、潤稿者、作者修改這三個子代理一律用 `subagent_type: "japan-travel-writer"`，**不填 `model`**（填了會蓋掉定義檔）。這個類型定義在 `.claude/agents/japan-travel-writer.md`，`model: claude-opus-4-6` 釘死 Opus 4.6。
- 派不出去（回「Agent type not found」或模型錯誤）時：先用 `get_session`（`session_id` 填 `self`）看自己的 `model`，是 `claude-opus-4-6` 就改用 `subagent_type: "fork"`、不填 `model`（繼承 session 的 4.6）；也不是就這輪**不寫**（Darren 2026-11-08：只能用 4.6，不退回 5.5），執行紀錄「最新一輪」寫「略過：寫作子代理派不出去，session 模型是 <實際模型>」並提醒 Darren 在排定工作的編輯表單把模型設成 Opus 4.6，「紀錄」表也記一列；第 5 步上傳與補內連照做（那些不是寫作）。
- 研究者、意義比對、三個驗收者、選圖子代理一律 `model: "opus"`。任何子代理都不用 Fable；排定工作本身也不該跑在 Fable 上（協調工作用不到，而且很貴），編輯表單的模型最好也設 Opus 4.6。

0. **寫作前補研究**（新子代理「研究者」，不寫文章；Darren 2026-10-25 決定加這一步，因為事實表薄的頁面寫出來會用「打電話問」填滿表格。判定規則 2026-10-25 照 6 篇試跑結果修訂）。交代：
   - 讀大綱這一頁（mustAnswer、headings、`links`、分工表）、`.agents/skills/japan-travel-answer-first/references/page-types.md` 裡這種頁型的必備欄位、`references/research-record.md`、`references/japanese-sources.md`。
   - 也讀大綱裡提到這頁的三處（2026-11-08 加入，之前只靠一般缺口檢查撞到）：`gaps` 裡 `articleId` 是這頁的每一筆（有 `question` 與 `howToWrite`，照 `howToWrite` 做，例如「以 2024-10-01 版寫並標明、寫作前重查」）；`exceptions` 裡 `where` 或 `id` 提到這頁的，特別是 `research-required`（寫作前一定要補的，補不到就停放）與 `objective-condition`（例如寫作當天重查火山警戒等級）；`objectiveConditions` 裡 `placeId` 是這地點的（可以直接寫結論的客觀狀況與它依據的事實編號）。這些逐條列進「寫作前缺口檢查」表的最前面。
   - 從 `content-planning/hokkaido/places/<地點>/facts.json` 建 `<資料夾>/reference-review.md`：格式照 `content-production/wakkanai-transport/reference-review.md`（原始任務、事實表、推算、查到但不寫、待補內連），事實表收大綱這頁標題用到的事實，加上跟本頁主題直接相關的事實，編號不帶地點前綴。
   - 在 `reference-review.md` 加「## 寫作前缺口檢查」表：每條 mustAnswer、每個大綱或頁型要的表格欄位一行（住宿頁是每一家的區域、離車站或港口多遠、接送、營業期間、訂房管道；Darren 2026-10-26 決定住宿頁不寫價格，含餐只在影響選擇時寫），欄位是項目、已有的事實編號、夠不夠、缺什麼、補研究結果。表格欄位一欄一行，分母是大綱或這頁表格要列的家數。另外列每個 H3 用到幾筆事實。
   - **什麼算「夠」**：
     - 價格、營業期間、休業、時刻這類會變的資料，只有一個來源而且那個來源現在打不開（只讀得到網頁存檔也算），算「不夠」，要另找第二個來源，旅館或店家官網優先。
     - 事實表裡已經有的營業期間、休業與價格，要重開官網核對一次，不只查缺的；跟官網不一致的照官網更正，記在事實表的採用決定欄。
     - 「本主題事實」不算全島或全區通用的句子、影片線索與重複的事實。
     - 官方本來就不公布的欄位（例如沒有官網或官方社群、只有平台資料的小店的營業時間與價格）不放進表格、不算分母，在缺口表註明「官方不公布」。
   - 缺的去查，照來源分級：經營者官網與旅館、店家官網優先，再來是觀光協會與自治體；Trip.com、Agoda 只用來核對有沒有上架、訂不訂得到。找官網先看觀光協會與自治體住宿清單上的官網欄，再網路搜尋「名稱 公式」。網頁讀取工具讀不到就用瀏覽器打開，照本文件「不做的事」（打開後先靜音、不點下載、不開影片頁、遇到驗證碼或機器人檢查不繞過）；用瀏覽器時先開一個自己的新分頁，不用預設分頁，讀完關掉。原站連不上時可以用網頁存檔，記下存檔日期，下次查核日設在 30 天內。新事實照事實表格式接著編號加進去，採用決定欄寫「寫作前補研究」。
   - 可以做、不算填表單的操作：在 Trip.com、Agoda 的搜尋框打旅館名稱查有沒有上架；在官方訂房系統選日期看有沒有開放預約、有哪些房型（不輸入個人資料、不送出）。住宿頁不查價格（2026-10-26）。
   - 補不到的照實記在缺口表，不讓作者用「訂房時問」之類的句子補位。
   - 範圍只限 mustAnswer、表格欄位與已有的會變資料，不擴充別的題目；住宿頁大約 45 分鐘、其他頁 30 分鐘內做完。
   - 最後寫「## 寫作前判定」：`ready`、`thin` 或 `outline-error`，附一句原因。
     - `thin`：有一條 mustAnswer 找不到事實可以正面回答；頁型必備的表格欄位（住宿頁是區域、營業期間、訂房管道）有一欄不到一半的格子有事實；同一頁有 3 個以上 H3 只有一兩筆事實；面向頁的本主題事實少於 15 筆（短頁門檻）。
     - 地點主頁不做這一步（2026-11-25）：改照 [`place-entry-writer.md`](place-entry-writer.md)，事實只用同地點已上線子頁，不補研究、不判 `thin`；「依旅客類型的排法」一節已取消（Darren 2026-11-21）。
     - 不是必備的表格欄位不到一半，就寫「整欄拿掉」，不算 `thin`。
     - `outline-error`：大綱寫錯事實，例如旅館放錯區、地點或分工跟官方資料對不上。寫出大綱原文、官方資料與網址。
     - 只有一兩筆事實的 H3（不到 3 個）不影響判定，列進「## 大綱待調整」。
   - **讀競品**（2026-10-31 加入）：判定是 `ready` 才做。照 `.agents/skills/japan-travel-answer-first/references/competitor-reading.md` 搜大綱這頁的查詢、讀 3 到 5 篇排在前面的中文文章，寫 `<資料夾>/competitor-notes.md`：只記先講什麼、後講什麼與句子習慣，不拿競品的事實、不抄句子。競品有、我們缺的，回官方來源查，查到才加進事實表。約 15 分鐘。
   - 不改資料夾以外的檔案、不 commit。Windows 的 heredoc 會吃反斜線，寫檔用 Write 工具。

   協調者親自讀「寫作前判定」：`thin` 或 `outline-error` 就**停放**這篇（見「失敗」），停放表的原因寫「寫作前補研究後資料仍不足」或「大綱錯誤」與缺什麼、錯在哪，要誰處理寫「人工 session：補研究、改大綱或併進地點主頁」；`ready` 才接第 1 步。有「## 大綱待調整」時，把內容寫進執行紀錄「紀錄」表的待同步欄，文章照寫。

1. **作者**（新子代理）。交代：
   - 用 `.agents/skills/japan-travel-answer-first/SKILL.md` 寫內容稿；寫作前先讀 `references/core-style.md`（Darren 要的內容長什麼樣），再讀完 `references/writing-guide.md`（特別是第14條「不要寫成量產頁」與第15條「日文只放在括號與「」裡」）、`references/examples.md`、`references/nanny-level.md`。研究由第 0 步的研究者做完，跳過研究步驟。
   - **讀同頁型的範本**（2026-11-11 加入）：跑 `node scripts/page-models.mjs --for=<id>`，把 `models` 列的每個 `file` 整篇讀完，也讀每篇的 `learn`；怎麼用照 `.agents/skills/japan-travel-answer-first/references/page-models/README.md`。學整篇的輕重、開頭怎麼回答、每節寫到多細、提醒與推薦出現的位置與頻率；標題與順序照自己的大綱，事實只用 `reference-review.md`，句子不照抄、不換地名套用。寫完在 `order-notes.md` 加一節 `## 和範本比`：每個 H2 對照範本裡功能相同的那一節，長度與細度差在哪、為什麼（這個地方本來就沒那麼多可寫，或這一節是這頁的重點所以寫得更細）。
   - 讀 `<資料夾>/competitor-notes.md`（讀競品的筆記）：每一節照讀者期待的順序排資訊，只學順序，事實照樣只用 `reference-review.md`。寫完另寫 `<資料夾>/order-notes.md`：每個 H2 用了什麼順序、照筆記的哪一點。
   - H1、H2／H3 照大綱這一頁的 headings 一字不改、順序層級不變；mustAnswer 都要正面回答；大綱 `links` 裡 from 是這頁的 sentence 一字不改寫進正文；分工表歸別頁的事一兩句帶過並用內連句連過去。
   - 讀研究者建好的 `<資料夾>/reference-review.md`，只能用裡面的事實。缺口表標「補不到」的不寫；單一格子可以寫成讀者能做的事，但不能用「訂房時用電話問」之類的句子填滿一整欄。缺口檢查寫「整欄拿掉」的欄不放進表格；「官方不公布」的欄位不放。
   - Darren 的寫法要求：讀者會卡住的事講細，其他一兩句帶過，不要每節一樣長；班次少（一天 4 班以下）就列時刻表，用白話說選擇，不算出能待幾分鐘；段落從讀者的處境起頭；有事實撐的判斷直接給、理由寫在同一句，划不划算要用事實的數字算；不寫成去過、不用第一人稱、不加沒有事實的感想；不用「看這張表」「都查得到」「先…」「關鍵是」「最先要搞清楚的是」這類硬裝口語或宣告句；同一個條件詞不整篇重複；查不到的不寫，也不寫「官方沒寫」。
   - 輸出 `<資料夾>/draft-tagged.md`（每句有數字、時間、價格、條件的句子在句號前標 `[F編號]`；結尾 `## 延伸資料`（官方頁）、`## 資料來源`）與 `<資料夾>/publication.json`（`articleId`、`targetPath`、`seoTitle` 與 H1 相同、`seoDescription` 120 字內含具體數字、`excerpt`）。
   - 跑到通過：`python .agents/skills/japan-travel-answer-first/scripts/fact_tags.py <資料夾>`（產生 `reader-preview.md`）、`node .agents/skills/japan-travel-answer-first/scripts/check-voice.mjs <資料夾>/reader-preview.md`、`python .agents/skills/japan-travel-answer-first/scripts/audit_answer_first.py <資料夾>/reader-preview.md --json --article-type <大綱這頁的 pageType（place-entry 或 aspect-page；跨地點頁 `cross-place-page` 也填 aspect-page，程式沒有跨地點頁這個選項，旭岳還是層雲峽那篇就是這樣跑的）> --reference-review <資料夾>/reference-review.md`（要 `mechanical_clear`）、`node scripts/check-benchmark.mjs --after=<資料夾>/reader-preview.md`（住宿表要有「連結」欄、景點資訊欄要有「連結」列、不能有譯名表標過的舊寫法；`errors` 要是空的，`warnings` 只看不擋。2026-11-08 加入，定稿時 `finalize-release.mjs` 會再擋一次）。
   - 和範本的照抄檢查：對每篇範本跑 `node .agents/skills/japan-travel-polish/scripts/check-copy.mjs <資料夾>/reader-preview.md <範本檔> --min=16`，列出的相同片段改成自己的寫法；只是地名、站名、路線名、設施名相同造成的不用改，在 `order-notes.md` 的 `## 和範本比` 註明。
   - 不讀 `content-production` 其他文章的正文（範本在寫作 Skill 的 `references/page-models/`，不在此限）、不改資料夾以外的檔案、不 commit。Windows 的 heredoc 會吃反斜線，寫檔用 Write 工具。
2. **潤稿者**（新子代理，沒寫過這篇）。照 `.agents/skills/japan-travel-polish/SKILL.md` 做第 1～3 步（2026-10-30 起改成短原則加範例，不讀參考文章、沒有編輯挑錯一輪）：讀 `references/examples.md`；先把 `draft-tagged.md`、`reader-preview.md` 各複製成 `before-draft-tagged.md`、`before-reader-preview.md`；照「怎麼改」**先刪再調**（2026-10-31 Darren 認可）：先整筆刪掉讀者用不到的規格（客房數、年份、設施清單），列在 `polish-notes.md` 的 `## 刪掉的事實`，再把用逗號接的句子寫出關係，但不併成長句；四項檢查（`check-polish.mjs --article=<id> --outline=<這群的大綱檔>`、`fact_tags.py`、`audit_answer_first.py`、`check-voice.mjs --final`）全部通過。
3. **意義比對**（新子代理）：先跑 `node .agents/skills/japan-travel-polish/scripts/check-modifiers.mjs <資料夾>/before-reader-preview.md <資料夾>/reader-preview.md`，把輸出和 `check-polish.mjs` 印出的「刪掉的事實」一起交給它當線索；它讀 `.agents/skills/japan-travel-polish/agents/meaning-drift.md` 照做（把 `<文章資料夾>`、`<地點>` 換成實際值）。
4. **潤稿者修正**（SendMessage 回潤稿者）：只改意義比對列出的「不可接受」與「遺失」，盡量保留潤稿後的寫法，重跑四項檢查，記進 `polish-notes.md`。

### 3. 驗收

先算 `<資料夾>/reader-preview.md` 換行統一成 LF 後的 SHA-256：`node -e "const c=require('crypto'),f=require('fs');console.log(c.createHash('sha256').update(f.readFileSync('<資料夾>/reader-preview.md','utf8').replace(/\r\n/g,'\n')).digest('hex'))"`。

同一則訊息同時派三個子代理（都 `run_in_background: false`）：

1. **標題檢查**：只讀大綱這頁（primaryQuery、secondaryQueries、h1、mustAnswer、headings）、`reader-preview.md`、`.agents/skills/japan-travel-answer-first/references/heading-style.md`（含最後的 Darren 增訂規則）與 `publication.json` 的 seoTitle。寫 `<資料夾>/heading-review.json`：`{"checker":"heading-check-agent","items":[{"level","before","after","reason"}],"seoTitle":{...},"structureNotes":[]}`。只改文字，不增刪、不改層級與順序；正文 H2 帶地名；次要查詢各留在某個 H2／H3；問句標題用全形「？」且下一段第一句是答案。
2. **事實查核**：唯讀，只寫 `<資料夾>/fact-check.json`，照 `.agents/skills/japan-travel-acceptance/references/fact-check-contract.md`。從正文逐句找出所有事實，每個一筆 claim；實際打開來源（curl 或 WebFetch；PDF 用 curl 下載到暫存資料夾讀；要 JavaScript 的頁面用瀏覽器讀，**不要在瀏覽器點下載**）；遇到驗證碼或機器人檢查不繞過，記 unreachable 另找官方來源；編輯判斷與比較用官方數字重算；注意修飾詞、季節期間、條件主詞。`articleSha256` 填上面算的值、`checkedAt` 填今天。跑 `node .agents/skills/japan-travel-acceptance/scripts/validate-fact-check.mjs <資料夾>` 直到紀錄完整。
3. **讀者驗收第一階段**：只讀大綱這頁、`reader-preview.md`、`.agents/skills/japan-travel-acceptance/references/reader-acceptance.md` 的「讀者設定」與「第一階段」（口吻可讀 writing-guide.md）。依 mustAnswer 自己設兩個台灣讀者情境（月份、人數、交通方式、要趕的行程）實際走一遍。背景（不算缺點）：標題照旅客動線排、不設常見問題 H2；分工歸別頁的事只帶過並連過去。也讀同頁型的範本（`node scripts/page-models.mjs --for=<id>` 列的檔案；2026-11-11 加入），多判一項「和範本比」：哪一節比範本裡功能相同的節明顯空（讀者照著做會卡住）列必修，明顯囉嗦或每節一樣長列加分；只比輕重與細度，不要求標題、順序或句子和範本一樣，和範本句子幾乎相同的反而列必修。寫 `<資料夾>/reader-stage1.md`（判斷、各項判斷表、必修與加分，每條寫位置、原句、原因）。

接著：

4. **讀者驗收第二階段**（SendMessage 回讀者驗收者）：現在可以讀 `reference-review.md`、`fact-check.json`、`heading-review.json`；把事實查核的非 verified 項目與會讓讀者卡住的備註併進必修，寫 `<資料夾>/reader-stage2.md`（最終必修：位置、原句、修改方向、依據的事實或要補的研究；加分清單）。
5. **作者修改**（SendMessage 回第 2 步的作者）：以潤稿後的稿子為準，只改驗收要求的地方，口吻維持潤稿後的樣子。處理全部必修；加分只做不用新研究、或只用經營者官方就能補的；要補研究只用經營者官方，新事實照格式加進 `reference-review.md`（接著 F 編號），更正的列直接改，最後加「## 驗收後第 1 輪（日期）」一節；標題照 `heading-review.json` 的 after 手動改進 `draft-tagged.md`，再跑 `python .agents/skills/japan-travel-answer-first/scripts/heading_review.py <資料夾>` 確認是 `headings_applied`；逐條處理寫進 `<資料夾>/revisions-round1.md`；三項檢查通過。不改資料夾以外的檔案。
6. **事實查核複查**（SendMessage 回事實查核者）：給新的 SHA-256 與 `revisions-round1.md`，逐句重新比對，改過與新增的句子實際查來源；更新 `fact-check.json` 跑驗證。
7. **讀者最終判定**（SendMessage 回讀者驗收者，可和第 6 步同時）：逐條確認必修有沒有解決，兩個情境再走一遍，寫 `<資料夾>/reader-final.md`（讀者價值與標題的最終判定、剩下的必修）。
8. **收斂**：
   - 事實查核還有非 verified、或讀者最終還有必修：只改那幾句（一兩個詞的小錯由你直接改 `draft-tagged.md` 再跑 `fact_tags.py`；要改段落就 SendMessage 回作者），算新 SHA-256，請事實查核者複查（只差那幾處的話，以雜湊與比對確認只差這幾處）。
   - 事實查核最多 4 輪。第 4 輪還沒全部 verified，或讀者最終判 reject，就**停放**這篇（見「失敗」）。

### 4. 驗收紀錄與定稿檢查

1. 大綱同步：標題檢查改過的標題，把大綱這頁 headings 的 `text` 改成一樣（只改這頁、只改文字），跑 `npm run planning:check` 通過。
2. 寫 `<資料夾>/review.md`，格式照 `content-production/wakkanai-transport/review.md`：SHA-256、規則、作者／潤稿者／標題檢查／事實查核／讀者驗收／協調者的身分、結果表（格式 `mechanical_clear`、標題 `acceptable`、讀者價值 `acceptable`、事實與條件 `verified`、口吻、事實編號、防抄襲、圖片寫「這次沒有選圖」）、最終結果 `ready_for_user_preview`、經過表、查不到所以正文沒寫的、留給之後的事。
3. 跑 `node scripts/local-article-gates.mjs <id>`，要印出 `gates_clear`。沒過就修到過（通常是 review.md 的 SHA 或欄位）。

### 5. 上傳

寫作停放、略過或停止的輪次也照樣做上傳（只有「工具或環境錯誤」不做）。上傳前先照第 6 步第 2 點的範圍 commit 寫作結果（先不 push），上傳失敗也不會丟稿。

**前置**

- 用量：5 小時額度 70% 以上或每週額度 80% 以上，就不上傳，執行紀錄寫「上傳略過：額度」。
- 額度沒超、也沒有工具或環境錯誤，就一定在這一輪上傳，不得寫「留給下一輪」（2026-11-11 加入：11-10 薰衣草篇驗收後被留到下一輪，接著三輪沒啟動，文章就擱著）。
- Git Bash 先 `export MSYS_NO_PATHCONV=1`（不然 `/places/...` 這類參數會被改成 Windows 路徑）。
- Sanity 指令在 `studio/` 執行：`npx sanity exec scripts/<檔名>.mjs --with-user-token -- <參數>`，用這台電腦的 Sanity 登入狀態。D1 指令（`scripts/ops-*.mjs`）用 wrangler 的登入狀態，不設 `OPS_DB_TRANSPORT`。
- 下面說的「第 N 步」都是自動發布 Skill「produce」那一節的步驟，失敗時怎麼記錄也照它。

**1. 讀狀態**：`studio/` 內 `npx sanity exec scripts/inspect-article-queue.mjs --with-user-token > ../.tmp/queue-state.json`，再 `node scripts/ops-article.mjs list` 看 D1 的生產狀態。

**2. 挑文章**：照 `writingOrder` 順序，挑最多 2 篇符合下面全部條件的，一篇做完再做下一篇：

- `review.md` 最終結果是 `ready_for_user_preview`，`node scripts/local-article-gates.mjs <id>` 是 `gates_clear`；
- 不在執行紀錄的「停放」與「上傳停放」表；
- `queue-state.json` 裡這篇不是 `published_indexable`，或是 `published_indexable` 但 D1 還沒標 `published`（只做第 4 點的登記）。

`groupId`、`batchId`、`targetPath`、`routeMode` 用 `article-queue.json` 裡這篇的值。

**3. 每一篇**

1. D1：`ops-article.mjs list` 裡沒有這篇，先 `node scripts/ops-article.mjs start --article=<id> --group=<groupId> --path=<targetPath> --rules=$(git rev-parse --short HEAD)`（已有紀錄的不要再 start，它會把寫作輪數加一）；接著 `ops-article.mjs accepted --article=<id>`。狀態是 `parked` 就加進「上傳停放」表、換下一篇。
2. 父 Hub：第 2 步（`queue-state.json` 的 `parentHubs[]`，`missing` 就 `prepare-parent-hub.mjs <batchId>` dry-run 後 `--apply`）。
3. Sanity 狀態是 `staged_noindex`（上一輪做到一半）：跳過 4、5、6，照 Skill「resume」的 `staged`：沒封面才做第 5 點的封面；封包裡有文內照片的，照第 6 點最後一段補傳（已插入的會顯示 `already-matching`），再接第 7 點。
4. 定稿：`npm run release:finalize -- content-production/<id>`。
5. 選圖：派一個子代理照 `.agents/skills/japan-travel-image-finder/SKILL.md` 選**封面與文內照片**，只用實拍照片（依序找條款允許的觀光協會等官方照片、免費圖庫、維基共享資源），**不用 AI 圖**，圖片用 curl 下載、不在瀏覽器點下載，User-Agent 不放 email，封包寫在 `content-production/<id>/images/`。
   - 封面：選定後 `npm run image:prepare:cover -- content-production/<id> --download`，親自看一次裁切後的圖。找不到合格實拍：這篇加進「上傳停放」表（原因「缺封面」），`ops-article.mjs fail --article=<id> --kind=publish --reason=缺封面`，換下一篇。
   - 文內照片（2026-10-28 加回）：只放重點景點與交通據點，就是有自己一節、讀者到現場要認得出來的地方（渡輪站、機場、車站、主要景點），一篇最多 4 張，一節最多 1 張。每個位置要有 `placement`（那一節標題全文、`afterBlocks` 預設 1，接在第一段之後）與 `preparation`，格式見 image-finder `references/image-packet.md`「文內照片的位置與準備」。找不到合格實拍的位置就不放、不列進封包，**不因為缺文內照片停放**。
   - 有文內照片時，`npm run image:prepare:inline -- content-production/<id> --download`，**親自打開每一張 webp**，確認畫面和 `altDraft`、`captionDraft` 寫的一致（例如寫了看得到招牌字樣，就要真的讀得到）；不一致就改文字，改不了就拿掉那個位置。下載被擋（HTTP 429 之類）就照 `.tmp/image-selection/<id>/inline/<slotId>-source.jpg` 用 curl 下載後重跑（不加 `--download`）；還是不行，這篇先不放文內照片，照樣上線。
   - 嵌入（2026-10-29 加入）：同一個子代理也找 YouTube 影片與官方 Instagram 貼文，只放在步道、景點、交通、祭典這類「看了才知道是什麼樣子」的段落，一篇最多 2 個、一節最多 1 個，條件見寫作 Skill `references/embeds-and-data-blocks.md`，紀錄寫在 `images/embed-plan.json`（格式見 image-finder `references/embed-plan.md`）。找不到合格的就不放，**不因為缺嵌入停放**。
6. Sanity 暫存：第 10 步（先 `node scripts/link-at-publish.mjs .tmp/auto-publisher/<id>/sanity/article.json --article=<id> --outline=<這篇所屬群的大綱> --sanity=.tmp/queue-state.json` 接上已上線頁面的內連，再 `publish-prepared-article.mjs ../.tmp/auto-publisher/<id>/sanity/article.json` 與 `publish-article-cover.mjs ../content-production/<id>`，都先 dry-run 再 `--apply`），重新 inspect 確認 `staged_noindex` 而且 `hasCover`。
   - 有文內照片時接著在 `studio/` 跑 `npm run publish:article-inline-images -- ../content-production/<id>` 預覽：每張都要是 `upload-and-insert`（續做時可以是 `already-matching`），位置在指定那一節。再加 `--apply`，看到 `inline-images-published-and-verified` 才算完成。文內照片上傳失敗**不擋上線**：先 `--remove --apply` 拿掉已插入的照片，在「上傳」表備註原因，繼續第 7 點。
   - 有 `embed-plan.json` 時在 `studio/` 跑 `npm run publish:article-embeds -- ../content-production/<id>` 預覽（每個都要是 `insert` 或 `already-matching`），再加 `--apply`，看到 `embeds-published-and-verified` 才算完成。失敗也不擋上線：`--remove --apply` 拿掉，在「上傳」表備註。
7. 開放索引：第 11 步。CI 用 `SANITY_PROJECT_ID=e8ctf7ee SANITY_DATASET=production npm run ci`。`routeMode` 是 `hub-landing` 時照第 11 步掛入口文章、失敗時撤回。
8. 第 12 步：重新 inspect，父 Hub 的 `shouldReleaseIndex` 是 true 就 `--release-index`。
9. 登記：第 13 步，`--outline=<這篇所屬群的大綱> --sanity=.tmp/queue-state.json --body=.tmp/auto-publisher/<id>/sanity/article.json`（先重新 inspect；resume 的 `staged` 沒有這個檔案就不帶 `--body`）。

任何一點失敗照 Skill 記 `ops-article.mjs fail --kind=publish`，**不開放索引**，在「上傳」表記「失敗」與停在哪一點，換下一篇；同一篇連續 3 次失敗會自動停放，加進「上傳停放」表。

**D1 連不上時不算文章失敗**（2026-11-07 加入）：`ops-article.mjs`、`ops-links.mjs` 回傳 wrangler 的 7403「not authorized」或其他登入錯誤，是這台電腦的 Cloudflare 登入過期，不是文章的問題。這時整個上傳與補內連都略過（不 `fail`、不開放索引、不計入連續失敗），執行紀錄「最新一輪」寫「上傳略過：D1 登入失效（wrangler 7403），請 Darren 在終端機執行 `npx wrangler login`」，寫作照常進行。

**4. 補內連**：上傳做完後（這輪沒上傳也要做），先重新 inspect，照 Skill「backfill-links」把 `ops-links.mjs ready --sanity=.tmp/queue-state.json` 列出的**全部補完**，不設上限（2026-10-25 取消一輪 5 個）。CI 一樣要帶上面的兩個環境變數。

**5. 推上網站**：有任何一篇開放索引或補了內連，才做這一點。

1. commit 上傳的封包：`git add content-production/<上傳的 id>/`（`manifest.json`、`audit.json`、`sanity-sync.json`、`images/`；`.tmp/` 裡的原圖與 webp 不加入 Git），訊息 `feat(content): <id> 上線`。
2. `git fetch origin`、`git merge --no-edit origin/main`，有衝突就 `git merge --abort`、不推 `main`，在執行紀錄寫明（文章已經在 Sanity，下一次推 `main` 網站才會更新）。
3. `npm test` 通過後 `git push origin HEAD:main`，Cloudflare 會自動建置並更新網站，約 5 分鐘。推 `main` 就只有這一個指令，**不 `git checkout main`、不 `git switch main`、不 `git stash`**：`main` 常被別的 worktree 占著，切過去會出現 `'main' is already used by worktree` 而失敗（2026-11-10 那輪就是這樣沒推成）。不用等它完成；下一輪開始前用 `curl -s -o /dev/null -w "%{http_code}" https://offpathnotes.com<targetPath>` 確認上一輪上線的網址是 200，不是就寫進執行紀錄。

### 6. 收尾

1. 更新 `content-automation/local-run-log.md`（見「執行紀錄」）。
2. `git add` 只限：`<資料夾>/`、`content-automation/local-run-log.md`、大綱檔（有同步標題時），以及第 5 步上傳的 `content-production/<id>/`。commit 訊息 `feat(content): <id> 本機寫作完成`（停放用 `<id> 停放`、略過用 `chore(automation): 本機寫作略過 <原因>`），結尾加 `Co-Authored-By: Claude <這輪寫作用的模型，例如 Opus 4.6> <noreply@anthropic.com>`。`git push origin auto/wakkanai-writing`；第 5 步推過 `main` 的話，紀錄更新後再 `git push origin HEAD:main` 一次（先照第 5 步第 2、3 點合併與測試）。
3. 刪掉 `.auto-writer.lock`。

## 失敗

- **停放**：寫作前補研究判定 `thin` 或 `outline-error`、事實查核 4 輪還沒全部 verified、讀者最終判 reject、大綱或分工和事實對不上、作者回報缺事實寫不出 mustAnswer。把資料夾留著（不刪），review.md 的最終結果寫 `parked` 與原因；執行紀錄「停放」表加一列；下一輪自動換下一篇。停放的文章等 Darren 或人工 session 處理。
- **來源打不開**（網站掛了，不是驗證碼）：那筆照查核規則記 unreachable；整篇不能放行時停放並寫原因。
- **工具或環境錯誤**（腳本跑不動、git 拉不下來）：停止這一輪，寫執行紀錄，不換下一篇。
- **後台手動改過**（工具說「在後台手動改過…還沒同步回 Git」，2026-11-03 加入）：那是 Darren 在後台改的，不繞過、不用別的工具改那篇；記進執行紀錄「上傳停放」表（原因「後台手動修改待同步」、要誰處理寫「人工 session：pull:studio-edits」），換下一篇。
- 不降低任何門檻、不跳過驗收、不改程式、Skill 或規則文件。
- 上傳的任何一步失敗都不開放索引，也不為了上線改文章內容；寫作驗收沒過的文章不上傳。

## 不做的事

- 只做第 5 步列出的上傳動作；不碰規劃總表、不改已上線文章的文字（補內連只加連結）、不改 Hub 文案。
- 不用 AI 圖。文內照片只放第 5 步「每一篇」第 5 點說的重點景點與交通據點。
- 不改 `content-planning/` 的事實表、譯名表與規格（研究時發現的更正與新事實只記在文章的 `reference-review.md`，執行紀錄寫「待同步」）；大綱只同步標題文字。
- 不在瀏覽器點下載（會在 Darren 的電腦跳出存檔視窗）。
- 不讓電腦發出聲音（Darren 2026-10-23：影片自動播放的音樂會嚇到人）。不在瀏覽器打開 YouTube、Instagram、TikTok 或其他影片頁，影片資訊（標題、說明欄、章節、字幕）用 curl 或 WebFetch 讀。其他網頁要用瀏覽器開時，打開後第一個動作就執行 JavaScript `document.querySelectorAll('video,audio').forEach(m=>{m.muted=true;m.pause()})`，讀完立刻關掉分頁。派子代理會用到瀏覽器時，把這一條原文交代給它。
- 只用第 5、6 步的方式推 `main`（先合併 `origin/main`、測試通過、`git push origin HEAD:main`）；不 force-push、不 rebase、不切換到 `main` 分支。

## 執行紀錄

`content-automation/local-run-log.md` 五段：

- **最新一輪**：整段覆寫。台北時間、文章 ID、結果（`完成`／`停放`／`略過`／`停止`）、停在哪一步與原因、事實查核輪數與 claim 數、讀者驗收必修條數、開始與結束的用量（有 get_usage 時）、commit 短碼、下一輪預期文章。
- **停放**：表格（文章 ID、日期、原因、要誰處理），解決後改狀態不刪列。
- **上傳**：表格第一列插入本輪每一篇（台北時間、文章 ID、結果 `已上線`／`失敗`／`上傳停放`、網址、停在哪一點與原因、封面來源與授權、文內照片張數與沒放的原因）。
- **上傳停放**：表格（文章 ID、日期、原因、要誰處理），解決後改狀態不刪列。
- **紀錄**：表格第一列插入本輪（日期時間、文章 ID、結果、事實查核輪數、5 小時額度用量變化、待同步的事實）。

## 結束回報

四行：這一輪寫了哪篇（或略過與原因）與結果、上傳了哪幾篇與結果、下一輪預期寫哪篇。最後一行：執行紀錄是否已更新並推送（含 `main`）、鎖是否已刪掉。
