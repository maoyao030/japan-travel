# 專案狀態

## 2026-10-15 Claude Code：repo 建立與交接

- Darren 於 2026-10-15 決定開第二個站（日本旅遊長尾），在新 repo、新 session 進行。本 repo 由 Darren 建立，起始檔案由好材誌 session 推入：`README.md`、`AGENTS.md`、`.gitignore`、`content-planning/handoff-2026-10-15.md`（與好材誌 repo 內同名檔案相同）、本檔與宣告檔。
- 尚未有網站程式、Sanity 專案、Cloudflare 專案、網域與 routine。
- 唯一下一步：依交接文件第五節，把好材誌的通用程式（Astro 站骨架、Sanity schema、`scripts/article-automation-policy.mjs`、測試、CI 檢查）抽成本 repo 的模板，去掉建材專用內容；完成後再連 Ahrefs 規劃 30 頁試點給 Darren 核准。

## 2026-10-15 Claude Code：網站模板建立（分支 `feat/site-template`）

### 已完成

- 用 `add_repo` 唯讀掛上好材誌，把通用程式抽成本 repo 的模板，沒有改好材誌任何檔案。
- Astro 網站骨架：版面、首頁、分類頁、主題頁、文章頁、情境 Tag 頁、關於、聯絡、隱私、404，以及由 Sanity 作者文件動態產生的作者頁。所有公開文案改成日本旅遊版本，沒有好材誌、建材、書隅的殘留字串（有測試擋）。
- 分類樹 `src/data/categories.ts` 改為住宿（stay）／天氣與季節（weather）／美食（food）／交通（transport）四大類，各自的 `topics` 刻意留空：主題中心要等 Darren 核准試點清單後才填，填了 Sanity 裡的同名 Hub 才會通過發布門檻。
- Sanity Studio schema（主題中心、文章、作者、Tag、表格）與上稿腳本（上稿、封面、開放索引、父子 Hub、清單狀態查詢）。專案 ID 改由環境變數提供。
- `scripts/article-automation-policy.mjs` 改寫為本站版本：一個主題一個批次、每篇由 Darren 核准後才列入、進度只看 Sanity 狀態、每日上限、執行鎖（`scripts/manage-auto-publisher-lock.mjs`）。本站新增兩條規則：住宿頁必填訂房管道（官網／Trip.com／Agoda／僅 Jalan）與查核日期加一年後重查日；關鍵字證據沒有連 Ahrefs 時只能標「SERP observation」，不得標成 Ahrefs 已驗證，並要確認搜尋結果是日本而非台灣同名地名。`content-automation/article-queue.json` 是通過驗證的空清單。
- CI 檢查沿用：站內連結、結構化資料、sitemap 與 robots.txt 產生。沒有設定 `SANITY_PROJECT_ID` 時網站以零篇文章建置，結構化資料檢查允許零篇；設定後則要求至少一篇。
- Cloudflare Worker（HTTPS 轉址、聯絡表單、靜態資產）與 `wrangler.jsonc`；寄件地址、網域、信箱、Turnstile 金鑰都是佔位值。沒有建部署失敗 Discord 通知 Worker。
- 測試 92 項全部通過（`npm test`），`npm run build` 通過並產出 9 頁。瀏覽器截圖確認首頁、分類頁、關於頁版面正常。

### 已決定（本次由 Claude Code 做的技術判斷，Darren 可推翻）

- 站名暫用「日本旅遊長尾站」、網址暫用 `https://japan-travel.example/`，都集中在 `src/config/site.ts`、`src/config/contact.ts`、`site.config.mjs`，確定後只改這三個檔案。
- GA 與 AdSense 的 ID 留空，留空時不輸出任何標記、不顯示同意視窗；`ads.txt` 不放。
- 好材誌的舊網址轉址、一次性遷移腳本、Discord 通知、規劃待寫區（planningIntake）、候補內連（contextual-link backlog）都沒有搬過來；需要時再從好材誌抽。
- 自動發布清單的頻率：Darren 於 2026-10-16 決定每 3 小時一篇（`triggerIntervalHours` 3、每日上限 8）。

### 尚未完成

- `.agents/skills/` 還沒建立（answer-first、auto-publisher、stock-image-finder、hub-keyword-planner 的本站版本），這是交接文件第五節的第 3 步。
- Sanity 專案、Cloudflare 專案、網域、routine、AdSense 都還沒有，等 Darren 決定。
- 關於頁、首頁、隱私頁的文案是依交接文件寫的草稿，Darren 要看過。

### 阻礙

- 無。

### 唯一下一步

- 連接 Ahrefs 後用 hub-keyword-planner 規劃 30 頁試點（15 個小溫泉地住宿頁、10 個城市×月份天氣頁、5 個季節頁），出清單給 Darren 核准；核准後把主題填進 `src/data/categories.ts` 的 `topics` 與 `content-automation/article-queue.json`。

## 2026-10-16 Claude Code：建立四個 Skill（分支 `feat/skills`）

### 本輪與 Darren 討論後的決定

- 定位往「日旅百科」發展，但從長尾題目往內長，不從大詞開始。繁中市場已有好運日本行、MATCHA、LIVE JAPAN 等雜誌型大站，它們寫精選，沒有窮舉小地方。
- 區域推進：北海道先做，之後照季節挑下一區（建議東北），四國放最後。住宿的高價詞（銀山、黑川、下呂等）另開全國支線，不等區域順序。
- 小地方用「地點條目」一頁回答怎麼去、住哪、看什麼、什麼季節去。Ahrefs 數據顯示小地方的需求集中在地名本身（稚內 1,100、利尻島 600、禮文島 400），「稚內住宿」「稚內交通」只有 10～30。
- 關鍵字用「地點×面向」組合找；組合詞搜尋量 100 以上、搜尋結果頁不同、事實夠多才單獨成頁，其他寫成條目的必答問題。Ahrefs 顯示 0 的詞照樣列進必答問題（Google 自動完成顯示「禮文島船票」「稚內船班」確實有人搜）。
- 不依賴 Ahrefs 發現題目：研究時從日文官方資料記錄祭典、花火、特色料理等「發現清單」，有月份的項目之後接到月份頁。
- 內鏈依地點關係自動產生（地區、鄰近地點、出入口、適合月份），不需要先做完整關鍵字研究。
- 寫作以日文官方資料為主，專有名詞附日文原名，建立全站譯名表；只取事實不翻譯段落。
- 內容採保母等級：日文按鈕對照、指給對方看的日文句子、末班車與停駛備案、付款方式；各地相同的操作寫成共用教學頁。
- 驗收拆成三層：格式檢查程式、事實查核 agent（每個事實附日文原文摘錄）、讀者驗收 agent（模擬不會日文的旅客）。前 30 篇 Darren 每週抽 2～3 篇看原文摘錄。
- 圖片來源順序：維基共享資源、免費圖庫、觀光協會素材、自己拍、AI 示意圖。本站有分潤屬商業網站，NC 與 ND 授權不用；店家與旅館照片、Instagram、地圖照片、OG 圖不用。

### 已完成

- 建立 `japan-travel-topic-planner`、`japan-travel-answer-first`、`japan-travel-acceptance`、`japan-travel-image-finder` 四個 Skill，各含 SKILL.md、agents/openai.yaml 與 references。
- 文章格式檢查器沿用好材誌並新增兩個提醒：日圓價格沒寫含稅或未稅、大段日文可能是整段翻譯。
- 新增事實查核紀錄驗證程式（檢查每筆事實有原文摘錄、對應目前文章版本）與圖片封包驗證程式（擋下 NC、ND、非單張頁、未確認利用規約、跳過實拍直接用 AI）。
- 封面準備與上傳腳本支援維基共享資源、觀光協會素材與自己拍的照片。
- AGENTS.md 新增 Skill 路由段落。
- `npm test` 98 項通過，`npm run build` 通過。

### 尚未決定

- 網址是否改成「地點在前」（`/places/<地點>/`）。地點條目需要這個路由；決定前，頁面規格的 `targetPath` 填 `null`，不能進入文章清單。
- 單獨成頁的 100 次門檻與四到六個月的季節提前量是暫定值，北海道第一輪後再調。

### 尚未完成

- 自動發布 Skill（auto-publisher）。
- Sanity 地點條目的四個欄位（地區、鄰近地點、出入口、適合月份）與依欄位產生地區頁、月份頁的程式。
- 譯名表 `content-planning/glossary.json` 與共用教學頁清單的實際內容。

### 唯一下一步

- 請 Darren 決定網址是否改成「地點在前」；決定後改路由與 Sanity 欄位，再用選題 Skill 試跑稚內、利尻、禮文。

## 2026-10-16 Claude Code：放圖規則、圖片驗收與地點優先網址（分支 `feat/images-and-places-routing`）

### 本輪與 Darren 討論後的決定

- 網址採地點優先，最多三層：地點條目 `/places/<地點>/`、面向頁 `/places/<地點>/<面向>/`、主題頁 `/seasons/<主題>/`。不開第四層，需要更細時升格成獨立地點，或在第三層用連字號，例如 `/places/hakodate/stay-onsen/`。
- 地點的上下關係只記在欄位，不放進網址。地區、鄰近地點、出入口與適合月份決定麵包屑與內連。
- 列表頁內容夠了才建立：面向目錄（例如 `/stay/`）5 篇以上、月份頁 5 個項目以上、地區條目的地點清單 3 個地點以上。三個都是暫定值。
- 圖片只在五種需求放：認現場、決定去不去、吃什麼、季節對照、路線時間軸。每個 H2 放一張裝飾照不算需求。
- 路線與時間軸用自製示意圖。圖從資料檔畫出，圖上每個數字都要在事實查核裡查證過。
- 認現場與路線位置不准用 AI 圖。AI 圖要在圖上標示「AI 示意圖」，由另一個 agent 看過；試點期間每張 AI 圖都要 Darren 確認。
- 找不到合格照片的文內圖可以先進待拍清單，封面不行。

### 已完成

- 寫作 Skill：文章計畫要列圖片需求。
- 選圖 Skill：
  - 新增放圖規則、待拍清單與示意圖資料檔的說明。
  - 新增示意圖產生程式 `render-diagram.mjs`。
  - 圖片封包檢查會擋下沒標需求的文內圖、放錯位置的 AI 圖，以及缺少事實編號的示意圖。
- 驗收 Skill 改成四層，新增第四層圖片驗收與 `validate-image-review.mjs`。
- Sanity 文內圖片新增署名（必填）、來源頁與授權欄位，網站會顯示圖說與署名連結。
- 網站分類改成地點、季節、神社與祭典、旅行教學。
  - Hub 新增地點種類、日文原名、所屬地區、鄰近地點、出入口、適合月份。
  - 文章新增面向與相關月份。
  - 地點分類不准用子 Hub。
- 新增面向目錄頁、月份頁與地區的地點清單，都設有門檻。
- 建置時新增網址層數與點擊深度檢查：網址超過三層，或可索引頁從首頁要點超過三下，建置就失敗。
- 文章清單規則：
  - 每篇要標面向與頁型。
  - 地點條目必須是地點 Hub 的入口文章，並要有訂房管道與查核日期。
- 選題 Skill 的頁面規格改成直接填網址，不再填 `pending`。
- 用模擬內容（北海道、稚內、利尻、禮文、函館共 6 篇）建置過一次，確認以下各項都正常：
  - 麵包屑、鄰近地點、出入口、月份頁、`/stay/` 目錄。
  - Sitemap、站內連結與深度檢查。
- `npm test` 111 項通過，`npm run build` 通過。

### 尚未完成

- 自動發布 Skill（auto-publisher）。
- 譯名表 `content-planning/glossary.json`、缺圖清單 `content-planning/missing-images.json` 與共用教學頁清單的實際內容。
- Sanity Studio 的依賴沒有安裝，Studio 的型別檢查本輪沒跑；欄位是照現有寫法加的。

### 唯一下一步

- 用選題 Skill 試跑稚內、利尻、禮文，產出頁面規格給 Darren 核准；核准後把地點填進 `src/data/categories.ts` 的 `places.topics`。

## 2026-10-16 Claude Code：待拍清單改成缺圖清單（分支 `feat/missing-image-list`）

### 決定

- Darren 不預期去現場拍照，「待拍清單」改成「缺圖清單」`content-planning/missing-images.json`，缺圖不擋發布。
- 找不到「認現場」的照片時：
  - 正文一律寫出日文招牌原文、位置描述與地標，有官方照片頁、構內圖或 Google 地圖街景就附連結。
  - 有素材庫的觀光協會，整理成申請清單；要不要寄由 Darren 決定。
- 缺圖清單的狀態：改用文字、已申請素材、已補上、放棄。

### 已完成

- 選圖 Skill：
  - 待拍清單說明換成缺圖清單。
  - 圖片封包的 `shotListId` 改成 `missingImageId`。
  - 缺圖的位置必須記錄文字替代，至少一個日文招牌原文、位置描述，連結只收 HTTPS。
- 寫作 Skill：認現場的段落一律先寫成不看照片也認得出來。
- 讀者驗收的問題與校準例子跟著改。
- `npm test` 111 項通過。

### 唯一下一步

- 用選題 Skill 試跑稚內、利尻、禮文，產出頁面規格給 Darren 核准。

## 2026-10-16 Claude Code：試跑選題，稚內、利尻、禮文（分支 `plan/wakkanai-rishiri-rebun`）

### 已完成

- 用 Ahrefs（台灣）查三地所有組合詞與搜尋結果頁，三個研究代理分別查日文官方資料。
- 產出 `content-planning/hokkaido/`：頁面規格、候選登記、關鍵字紀錄、發現清單（24 項）與說明。
- 建議保留 6 頁：
  - 稚內、宗谷岬、利尻島、禮文島 4 個地點條目。
  - 整理券巴士共用教學。
  - 稚內景點面向頁。
- 渡輪、稚內天氣、利尻山不單獨成頁，寫進條目；利尻昆布是染髮劑意圖，不寫。
- 新發現宗谷岬自己有 200 的量，搜尋結果和稚內不重疊，所以獨立成條目。

### 尚未完成

- 稚內景點與整理券教學的搜尋結果頁要在台灣 Google 補看。
- 驗證程式要求每個批次的 `plannedPageCount` 等於整份規格的保留頁數，和「一個批次一個父 Hub」對不上，建文章清單時要處理。

### 唯一下一步

- 請 Darren 核准 `content-planning/hokkaido/README.md` 的 6 頁清單（可刪減或調整順序）。

## 2026-10-16 Claude Code：禮文島試寫三輪（分支 `draft/rebun-island`，未合併）

### 決定

- Darren 要求一篇樣本，選禮文島，規格未核准，不進文章清單。
- 第 1 輪判退後，Darren 同意改用「標編號寫作＋分段檢查」，並要求流程跑完不要停下來問。我把上限設為三輪。

### 已完成

- 寫作 Skill 新增規則：
  - 先做完事實表，清單自己數，不用常識補細節。
  - 推理不是來源，算出來的數字附算式。
  - 標編號寫作、`fact_tags.py`、分段檢查。
- 事實查核驗證程式接受 http 來源。
- 三輪結果：
  - 錯誤：19 → 6 → 0。
  - 標題：第 2 輪起通過。
  - 讀者價值：三輪都判退。第 3 輪只剩群生地、礼文林道起點、觀光巴士網路預約三個擋路缺口，以及幾個中度缺口（見 `content-production/rebun-island/review.md`）。
- 每輪的稿件、查核紀錄與驗收紀錄保存在 `round-1/`、`round-2/` 與文章資料夾。

### 尚未完成

- 第 4 輪補讀者價值缺口，等 Darren 決定。
- 圖片、訂房管道（Trip.com／Agoda）尚未做。
- 譯名表 `content-planning/glossary.json` 尚未建立。

### 唯一下一步

- 請 Darren 決定是否寫第 4 輪，只補讀者價值缺口。

## 2026-10-16 Claude Code（雲端）：改流程，交接到地端

- 禮文島交通試寫到第 6 輪；依 Darren 回饋改了語氣（旅行手札）、SEO、小知識、不寫日文教學、標題檢查進自動化、每 3 小時一篇。
- 討論出新流程（旅行群大綱、分群、依牽涉地點數分工、不用 Ahrefs、來源分級、評論統整），尚待 Darren 確認後寫入規則。
- Darren 改到地端（Windows）繼續。完整交接見 `content-planning/handoff-2026-10-16.md`。

### 唯一下一步

- 地端 session 讀交接文件，請 Darren 確認交接文件第三節的 7 條決定，再從第一階段開始。

## 2026-10-16 Claude Code（地端）：寫入新流程決定（分支 `plan/wakkanai-rishiri-rebun`）

### Darren 確認的決定

Darren 於 2026-10-16 確認交接文件 `content-planning/handoff-2026-10-16.md` 第三節的 7 條決定，全部寫進規則。評論統整不另外找人確認平台規則，直接正式採用。

1. **旅行群大綱**：寫作前先做一整群的大綱，內容有分工表、每頁的 H1／H2／H3 與事實編號、內連表、缺口。Darren 一群看一次。
2. **分群**：常一起去的地點算一群，例如稚內、宗谷岬、利尻、禮文。大綱以群為單位。
3. **分工規則**：依「這件事牽涉幾個地點」決定負責頁。
   - 只牽涉一地：該地的主題頁。
   - 從出入口到該地：該地的交通頁。
   - 同群兩地以上（島與島之間、兩地怎麼一起排）：跨地點頁。
   - 各地相同的操作：全站共用教學頁。
4. **渡輪**：拿掉獨立的渡輪頁，改成渡輪訂票教學頁 `/guides/heartland-ferry-booking/`。
5. **不用 Ahrefs**：日文 Google 自動完成查地點與分群，中文自動完成查台灣讀者的主題與用詞。
6. **來源依內容分級**：
   - 交通與規則只用經營者官方。
   - 店家資訊用店家官網與官方社群，平台資訊交叉核對。
   - 人氣用榜單、得獎、評分與評論數，附查核日期。
   - 找候選可以用 Tabelog、Google 地圖、部落格、新聞，寫進正文前要再查證。
7. **評論統整**：
   - 不改寫單則評論。
   - 兩個平台以上、三則以上共同提到的特點，可以用自己的話寫成「評論常提到…」。
   - 好壞都寫，附查核日期，研究記錄留證據。
   - 只手動閱讀，不用程式抓評論。

第 6、7 條取代 2026-10-16「建立四個 Skill」段落裡的「寫作以日文官方資料為主」，以及 `AGENTS.md` 固定原則裡「評價層只放公開榜單事實」的限制。「指給對方看的日文句子」已在雲端 session 由「不寫日文教學」取代。

### 已完成

- `AGENTS.md` 新增「旅行群流程、來源分級與評論統整」段落。
- 寫作 Skill：
  - 依內容找來源（`japanese-sources.md` 改成內容分級表）。
  - 照大綱寫：有核准的群大綱時，照分工表與內連表寫；連結目標還沒上線時先寫連結句，記進研究記錄的待補內連。
  - 新增 `references/reviews-and-popularity.md`（人氣數字與評論統整規則）。
  - 頁型新增分工規則與跨地點頁；共用教學頁清單加入 `heartland-ferry-booking`。
  - `fact_tags.py` 支援評論編號 `R`，並新增測試。
- 事實查核規則：核對來源層級、評分要有平台與日期、評論統整要達到兩個平台三則的門檻。
- 選題 Skill：改成旅行群流程（找地點與主題、分群、頁面清單、地點研究、群大綱、Darren 一群核准一次）、改用 Google 自動完成；頁面規格加入 `cross-place-page` 與 `travelGroupId`。
- 新增 `content-planning/automation-assessment-2026-10-16.md`：routine 能做到哪裡、三個迴圈的運作方式、頁面之間怎麼串、內容怎麼保持可調、分三段放手的過關條件、建議先改的設定與工具順序。
- `npm test` 114 項通過（Windows 地端，Node 24、Python 3.13）。

### 尚未決定（Darren）

- 自動化評估第六節：每天篇數（建議試跑期每天 1～2 篇）、停放狀態與輪數上限、執行鎖逾時。
- 第五節分三段放手的過關條件數字。

### 尚未完成

- 清單驗證程式還不接受 `Google autocomplete` 與 `cross-place-page`，批次也還不能以旅行群為單位；寫在評估第六節第 4 點，屬於第二階段的工具工作。
- 北海道頁面規格還沒改成新流程（拿掉 `wakkanai-ferry`、加渡輪訂票教學頁與利尻禮文跨地點頁）。
- 禮文島主頁與禮文島交通的事實表是兩套編號（126 筆與 102 筆），還沒合併。
- 本分支尚未合併到 `main`。

### 唯一下一步

- 做評估第七節工具清單第 1 項：定地點共用事實表的格式，把禮文島兩套事實編號合併成一份。

## 2026-10-17 Claude Code（地端）：找下一群、跨群關聯與默許核准（分支 `plan/wakkanai-rishiri-rebun`）

### Darren 逐步確認的決定

- **擴張方式**：靠完整的內容群往外擴。一群做完整才換下一群；下一群只從相鄰的地點選，不跳區，季節只決定相鄰候選的先後。前期靠長尾，高價住宿詞（銀山、黑川、下呂）的全國支線暫停。過程中曾討論「季節題目可以跳區」，Darren 以主題權威為由否決。
- **列候選**：出入口與交通路線、自動完成互相出現、モデルコース、發現清單，加季節日曆。每群必填對外出入口；發現清單也記群外線索。
- **篩選**：中文與日文自動完成都查，日本人搜的旅遊題目也算（台灣人開始追求深度旅行）。兩種語言的旅遊建議詞加起來 2 個以上才是獨立地點，其他併入鄰近地點。車站與道の駅用三個問題判斷（專程去或一定經過、第二層自動完成是不是旅遊需求、官方有沒有當觀光資源）。
- **排序**：相連 → 季節 → 台灣需求 → 競爭 → 相連強度，依序比較。
- **跨群關聯**：Darren 不另外處理。分工跨群照用，先上線的負責；舊群頁面的地點欄位與結尾連結由 routine 自動回補。
- **時機**：目前這群剩 10 篇沒寫時開始找下一群；同時只往前規劃一群。
- **核准**：大綱摘要寫進 Google Sheet「日本站規劃總表」（群清單、頁面清單、例外與更新），用 Google 日曆提醒；到自動核准日（目前這群最後一篇預計寫完那天，至少提醒後 3 天）沒有反對就算核准，例外不默許。
- **更新後門**：事實表每筆標變動類型與下次查核日，到期由 routine 自動重查，Darren 只看例外，不放日曆提醒。

### Claude Code 的技術判斷（Darren 可推翻）

- 自動核准日的算法（最後一篇寫完那天、至少提醒後 3 天）是依 Darren「剩 10 篇就研究下一群」推出來的。
- 跨群規則的細節（先上線的負責、結尾連結只跑格式與網站檢查、要改分工時停放）。
- 各變動類型的查核週期。

### 用真實資料試跑的發現（2026-10-17 自動完成）

- 規格裡稚內的出入口是空的，往外找不到線索，所以加了「必填對外出入口」。
- 紋別和網走、知床一起出現，讀者從旭川、札幌過來；照地圖猜的「紋別經浜頓別接回稚內」不成立。照新規則，稚內群之後是旭川群，流冰群接在旭川後面。

### 已完成

- 選題 Skill 新增 `references/next-group.md`（找下一群 6 步、默許核准、規劃總表、登記），`SKILL.md`、`selection-workflow.md`（含跨群的關聯）、`discovery-log.md` 跟著改。
- 頁型的分工規則加上跨群的說明；研究記錄的事實表加「變動類型」「下次查核」欄。
- `AGENTS.md` 新增「跨群關聯」與「找下一群與默許核准」兩個段落；自動化評估加上 2026-10-17 更新說明。
- 在 Darren 的 Google Drive 建立 Google Sheet「日本站規劃總表」：<https://docs.google.com/spreadsheets/d/19ejoyytu_5JZ8Toa1-Me6Y5HG2pe0iXT1DqAEX01vps/edit>。三個分頁（群清單、頁面清單、例外與更新），狀態欄有下拉選單，意見欄備註寫默許規則；群清單先填稚內群（規劃中）。頁面清單等稚內群規格改成新流程後再填。

### 尚未完成

- 全站地點清單 `content-planning/places.json`、全站分工表 `content-planning/ownership.json`、地點事實表與「變動類型」檢查程式都還沒做。
- 雲端 routine 能不能使用 Google Sheets 與 Google 日曆連接器，建 routine 時要確認。

### 唯一下一步

- 做自動化評估第七節工具清單第 1 項：定地點共用事實表的格式（含變動類型與下次查核），把禮文島兩套事實編號合併成一份。

## 2026-10-17 Claude Code（地端）：建立 Sanity 專案（分支 `plan/wakkanai-rishiri-rebun`）

### 已完成

- Darren 要求建立 Sanity。用本機已登入 Darren 帳號的 Sanity CLI 建立專案「日本旅遊長尾站」，專案 ID `e8ctf7ee`，dataset `production`（公開，與好材誌相同，網站不帶權杖讀取）。localhost:3333 已在 CORS。
- 本機 `studio/.env` 已寫入專案 ID（不進 Git）。Studio 的 schema 驗證通過、`sanity build` 通過。
- Studio 型別檢查原本有 4 個錯誤（相關月份、適合月份的驗證沒有先確認是數字），已修正；順便用專案的 Prettier 設定整理了 `article.ts`、`hub.ts` 的格式。
- `studio/README.md`、`DEPLOYMENT.md` 改成記錄實際的專案。

### 刻意還沒做

- 網站根目錄的 `SANITY_PROJECT_ID` 沒有設定：設定後結構化資料檢查會要求至少一篇文章，現在設定會讓建置失敗。等第一篇文章準備發布時再設定（本機 `.env` 與 Cloudflare）。
- 雲端 routine 的寫入權杖 `SANITY_AUTH_TOKEN`：屬於機密，由 Darren 在 Sanity 管理頁建立（Editor 權限），放進雲端環境設定。
- 線上版後台（`*.sanity.studio`）沒有部署，要不要部署由 Darren 決定。
- 維護資料改放 Sanity 的提議 Darren 尚未正式確認。要注意 `production` 是公開的，執行鎖、事實查核狀態這類維護資料若放進 Sanity，應另開私有 dataset。

### 唯一下一步

- 請 Darren 決定四件事（抽查方式、短頁門檻、觸發點、每天篇數）與維護資料是否改放 Sanity，一起寫進規則。

## 2026-10-17 Claude Code（地端）：維護資料庫改用 Cloudflare D1（分支 `plan/wakkanai-rishiri-rebun`）

### 決定

- Darren 決定維護資料放私有資料庫，選 Cloudflare D1。查證時發現 Sanity 免費方案只能開 2 個公開資料庫、上限 1 萬份文件、成員角色只有管理員與檢視者，所以不在 Sanity 開私有資料庫。

### 已完成

- Darren 在地端重新登入 Cloudflare（`npx.cmd wrangler login`，PowerShell 擋 `npx`）。
- 建立 D1 資料庫 `japan-travel-ops`（亞太區，ID `b8f3156c-5129-42db-b48e-85e179bf926b`）。帳號裡另有一個不相關的 D1（`hibi-nihongo-sync`），沒有動它。
- 新增 `d1/wrangler.jsonc`（與網站 Worker 的設定分開）與 `d1/migrations/0001_maintenance.sql`：九張表（執行鎖、每輪紀錄、文章生產狀態、事實查核狀態、事實使用、重查紀錄、待補內連、跨群回補、例外），已套用到線上資料庫並確認。
- 在本機資料庫測過執行鎖：第二輪在鎖逾時前搶不到，逾時後可以接手。
- 新增 `d1/README.md`；`AGENTS.md`、`DEPLOYMENT.md`、`.env.example`、研究記錄規則跟著改。`studio/README.md` 的 Sanity 權杖說明改成「選有寫入權限的角色」（免費方案沒有 Editor 角色可選）。

### 尚未完成

- `scripts/manage-auto-publisher-lock.mjs` 還是把鎖放在 `.git`，要改成用 D1 的 `run_lock`。
- 雲端 routine 的 `CLOUDFLARE_API_TOKEN`（只開 D1 編輯權限）與 `CLOUDFLARE_ACCOUNT_ID`，由 Darren 建立並放進雲端環境。
- 從 D1 同步例外與到期清單到規劃總表的程式。

### 唯一下一步

- 請 Darren 決定四件事：抽查方式、短頁門檻、觸發點、每天篇數。

## 2026-10-17 Claude Code（地端）：執行鎖改用 D1、每輪紀錄與規劃總表同步（分支 `plan/wakkanai-rishiri-rebun`）

### 已完成

- `scripts/manage-auto-publisher-lock.mjs` 改寫：鎖放在 D1 的 `run_lock`，新增 `status` 指令；共用工具在 `scripts/ops-db.mjs`（透過 wrangler 執行 SQL，字串一律跳脫）。
- 新增 `scripts/ops-run.mjs`（每輪開始與結束紀錄）與 `scripts/ops-sheet-sync.mjs`（整理例外與未來 30 天到期的事實，routine 用 Google Sheets 連接器寫入規劃總表後再標記已同步；routine 超過啟動間隔兩倍沒跑會自動新增例外）。
- 新增 `d1/migrations/0002_sheet_notices.sql`（避免同一則到期通知重複寫入），已套用到線上與本機資料庫。
- 帳號 ID 寫進 `d1/wrangler.jsonc`，雲端 routine 只需要 `CLOUDFLARE_API_TOKEN`。
- 測試：舊的檔案鎖測試換成 `tests/ops-db.test.ts`，用 Node 內建 SQLite 跑同一份 migration（鎖、每輪紀錄、同步、routine 沒在跑）。`npm test` 118 項通過。
- 實測：線上資料庫的搶鎖、第二輪 `busy`、放鎖、`status`、同步 `collect` 都正常；本機資料庫的每輪紀錄正常；在規劃總表寫入一列範例確認格式（日期維持文字、狀態下拉接受）後已刪除。
- `d1/README.md` 補上程式與每週同步步驟；`AGENTS.md`、`DEPLOYMENT.md`、`.env.example`、`content-automation/README.md`、`package.json`（`ops:run`、`ops:sheet-sync`）跟著改。

### 只有 Darren 能做

- 建立 `CLOUDFLARE_API_TOKEN`（只開 Account / D1 / Edit），放進雲端 routine 環境的機密設定。Claude Code 不建立、不經手權杖。

### 唯一下一步

- 請 Darren 決定四件事：抽查方式、短頁門檻、觸發點、每天篇數。

## 2026-10-17 Claude Code（地端）：雲端環境與 Cloudflare 權杖（分支 `plan/wakkanai-rishiri-rebun`）

### 已完成

- 依 Darren 要求開啟本 session 的 Remote Control。
- 在內建瀏覽器建立 Cloudflare 權杖 `japan-travel-ops-routine`（Account / D1 / Edit，只限 Darren 的帳號）。Darren 自己登入、自己複製權杖；Claude Code 沒有讀取或經手權杖內容。
- 建立雲端環境 `japan-travel-publisher`。權杖放在 Network secret（只附加到 `api.cloudflare.com` 的本帳號 D1 路徑），由 Darren 貼上；環境變數加 `OPS_DB_TRANSPORT=http`。環境變數欄位明寫不要放密碼，所以不用 `CLOUDFLARE_API_TOKEN`。
- `scripts/ops-db.mjs` 新增 REST API 連線方式（`OPS_DB_TRANSPORT=http` 時使用，不帶權杖，交給 network secret），三支維護程式改用 `createOpsExecutor()`；新增 2 項測試，`npm test` 120 項通過。本機仍用 wrangler，實測正常。

### 尚未確認

- 雲端實際連線還沒驗證：要在 `japan-travel-publisher` 環境開一次雲端 session，跑 `node scripts/manage-auto-publisher-lock.mjs status` 確認回 `free`。
- 環境的網路權限目前是 Limited。寫文章要連各地日本官方網站、Sanity、Google 自動完成，Limited 會擋。改成 Full 或列出允許網域由 Darren 決定（Claude Code 試著改成 Full 被安全規則擋下）。

### 唯一下一步

- 請 Darren 決定四件事：抽查方式、短頁門檻、觸發點、每天篇數。

## 2026-10-17 Claude Code（地端）：雲端連 D1 驗證通過（分支 `plan/wakkanai-rishiri-rebun`）

### 排查經過

- 前三次雲端測試都回 401。排除網路（Full、代理有重新簽 TLS、NO_PROXY 不含 cloudflare）、路徑與帳號後，發現兩個原因：
  1. Network secret 的 Prefix 欄位顯示的「Bearer」只是灰色提示字，要自己打；Name 欄位也一樣。
  2. Claude 桌面 app 內建瀏覽器的複製（Copy 按鈕、Ctrl+C）不會進電腦剪貼簿，之前每次貼進密鑰的都是剪貼簿裡原本的文字，不是權杖。改在 Darren 自己的 Chrome 複製權杖，先在本機確認（長度 53、Cloudflare verify active、查 D1 成功），再貼上並用欄位字數確認。
- 密鑰改好後 curl 回 200，但程式仍 401：Node 22 內建 fetch 不走 `HTTPS_PROXY`。雲端環境加上 `NODE_USE_ENV_PROXY=1` 後通過。

### 已完成

- 雲端實測通過：`status` → free，`acquire` → acquired，`release` → released，再 `status` → free，沒有留下資料。
- 雲端環境 `japan-travel-publisher` 的環境變數：`OPS_DB_TRANSPORT=http`、`NODE_USE_ENV_PROXY=1`；網路 Full；權杖在 network secret。Cloudflare 權杖 `japan-travel-ops-routine` 為了排查 Roll 過數次，目前有效的是最後一次。
- `scripts/ops-db.mjs` 在有代理但沒設 `NODE_USE_ENV_PROXY=1` 時直接報錯並說明；新增測試。文件（`d1/README.md`、`AGENTS.md`、`.env.example`）補上這兩點與換權杖的正確步驟。

### 唯一下一步

- 請 Darren 決定四件事：抽查方式、短頁門檻、觸發點、每天篇數。

## 2026-10-17 Claude Code（地端）：雲端最終驗證與四個待決定事項（分支 `plan/wakkanai-rishiri-rebun`）

### 已完成

- 新開的雲端 session 完全照環境設定（`OPS_DB_TRANSPORT=http`、`NODE_USE_ENV_PROXY=1`、network secret），不手動加任何變數，`status`、`acquire`、`release` 全部通過，結論「通過」。維護資料庫維持用 D1，不改 Google Sheet。

### Darren 的決定

- **每天篇數與抽查方式**：先驗證到品質合格再決定。routine 在那之前不啟用；`content-automation/article-queue.json` 的每 3 小時一篇、每天 8 篇只是暫存值。
- **資料太少的主題**：併進地點主頁寫成一節。門檻暫定為本主題事實少於 15 筆或預估不到 800 字（Claude Code 訂，稚內群寫完再調）。
- **準備下一群的時機**：剩下的篇數約夠寫 7 天時（7 × 每天上限，上限未定前用 2 篇計算），取代原本的剩 10 篇。

### 已寫入

- 選題 Skill（`SKILL.md`、`selection-workflow.md`、`next-group.md`）、頁型、`AGENTS.md` 新增段落。

### 唯一下一步

- 做一篇給 Darren 驗收品質的樣本：把「禮文島交通」照新規則（來源分級、照大綱寫、分工規則）改完並跑完驗收，請 Darren 看是否達到可以開始自動化的品質。

## 2026-10-17 Claude Code（地端）：routine 架構與程式（分支 `plan/wakkanai-rishiri-rebun`）

### Darren 的指示

- 文章品質是另一條流程；這一輪只處理網站的 routine 與架構。

### 已完成

- `content-automation/routine-architecture.md`：資料分工（Git、Sanity、D1、Google Sheet）、一輪只做一件事的優先順序、文章生命週期、旅行群默許核准、程式分工。
- 清單規則：旅行群 `travelGroups[]`（一群可跨多個 Hub、依寫作順序生產、自動核准日至少提醒後 3 天）、`Google autocomplete` 證據、`cross-place-page`、每批只數自己的規劃頁。
- D1 工具：`ops-article.mjs`（文章生產狀態：事實錯誤可重寫一次、架構問題停放、來源打不開延後，連續 3 天停放）、`ops-group.mjs`（依規劃總表回覆判斷明確核准或默許）、`routine-next-action.mjs`（每輪決定做哪一件事）、`ops-links.mjs`、`ops-facts.mjs`。D1 新增 0003、0004，已套用到線上。
- 規劃檔格式與檢查：`places.json`、`ownership.json`、地點事實表、群大綱（`planning-formats.mjs`、`check-planning.mjs`，`npm test` 會檢查）；建立 `places.json`（稚內群與出入口候選）與 `ownership.json`。
- 發布：`scripts/finalize-release.mjs`（從好材誌移植，加上事實查核、標題檢查、圖片驗收門檻）；補內連 `studio/scripts/apply-pending-link.mjs`（只加連結標記、revision 保護、可回復）。
- `japan-travel-auto-publisher` Skill、`content-automation/routine-prompt.md`、執行紀錄範本 `auto-publisher-run-log.md`。
- 實測：線上 D1 與 Sanity 上 `routine-next-action`（空清單時回每週摘要）、`ops-facts`、`ops-links`、`ops-group`、`ops-article` 的讀取都正常。測試 139 項通過。

### 尚未完成

- 跨群回補的執行程式（D1 `backfill_tasks` 已建）。
- routine 本身還沒建：要先把本分支合併到 `main`、建 Sanity 寫入權杖並放進雲端環境、決定頻率（等品質樣本）。
- 網站還沒部署：Cloudflare Workers Builds、網域、Sanity Deploy Hook 都還沒設定。

### 唯一下一步

- 把 `plan/wakkanai-rishiri-rebun` 合併到 `main`（Darren 同意後）。

## 2026-10-17 Claude Code（地端）：routine 審查與修正（分支 `plan/wakkanai-rishiri-rebun`）

### Darren 的指示

- 合併前用一個子代理驗證流程，再用 Fable 子代理檢視能不能真的執行。

### 審查結果與修正

- 驗證子代理：2 個會卡住的問題、12 個該修的問題；Fable 檢視：現在還不能跑，原因多半是 Darren 才能做的設定。
- 已修：補內連無限重試（改成目標與來源都上線才補、補不上用 `ops-links.mjs skip` 略過並寫例外）、續做重複定稿、雲端缺 `.tmp/`、等核准的群卡住維護（每群每天只讀一次規劃總表）、意見蓋過「已核准」、每週摘要重複挑中、CI 失敗直接停放（改成上稿失敗連續 3 次才停放）、父 Hub 讀錯文章、索引狀態過期、補內連回復路徑錯誤、規劃太晚觸發（排到生產前、每天最多一次）、子 Hub（自動化先拒絕）、延後計數不歸零、補登記、移除的事實、CLI 參數與 batchId。
- D1 新增 0005（`pending_links.skipped_at`、`skip_reason`、`article_status.publish_failures`），已套用到線上。
- 文件：Skill 全文改寫（前置檢查、收尾、rebase 衝突處理）、架構文件與流程圖、routine 提示（環境變數、允許的工具、連接器、先手動跑一次）、`AGENTS.md` 加 routine 例外。Studio 專案 ID 預設 `e8ctf7ee`；`package.json` 要求 Node 22.18 以上。
- 雲端環境 `japan-travel-publisher` 已加 `SANITY_PROJECT_ID`、`SANITY_DATASET`。
- 測試 141 項通過。

### 尚未完成（Darren）

- 合併到 `main`；建立 Sanity 寫入權杖並貼進雲端環境的 `SANITY_AUTH_TOKEN`；照 `routine-prompt.md` 建 routine；看過品質樣本後決定頻率。
- 跨群回補的執行程式還沒做（routine 不會挑這類工作）。

### 唯一下一步

- 把 `plan/wakkanai-rishiri-rebun` 合併到 `main`（Darren 同意後）。

## 2026-10-17 Claude Code（地端）：第二次審查後的修正（分支 `plan/wakkanai-rishiri-rebun`）

### 第二次審查

- 新的子代理在副本上用本機資料庫模擬多輪：上一輪的 13 項修正都有效，6 種情境都照設計運作。
- 擋路問題：地點主頁（Hub 入口文章）沒有掛到父 Hub，網址會算成 `/places/wakkanai/wakkanai/`，開放索引一定失敗，每群主頁都會被停放。

### 已修

- `prepare-parent-hub.mjs --set-landing`：地點主頁暫存後、開放索引前掛成父 Hub 的入口文章（判斷邏輯 `decideHubLandingAction`，有測試）；Skill 的生產與續做都加上這一步。
- 續做：驗收通過就記 `accepted`；定稿、選圖、上稿失敗的文章下一輪從定稿接手（`resumeFrom: finalize`），不重寫。來源打不開不算一次寫作。
- 補登記：不挑停放的文章，失敗照上稿失敗計次，3 次停放。
- 登記順序：先登記待補內連與事實，最後才標已發布。
- 補內連：上一輪補好沒標記的直接標記；其他錯誤略過；補上後 CI 失敗記一次，同一個連結 3 次就略過（D1 新增 0006，已套用到線上）。登記時沒有網址的跨群連結，用清單網址補上。
- 解除停放時上稿失敗次數歸零。
- 測試 143 項通過。

### 還沒處理（較小，不擋執行）

- 規劃總表「routine 沒在跑」的提醒永遠不會出現；規劃可能超前一群以上；重查打不開的來源不會升級成例外；例外原因寫在「你的意見」欄會被誤判成 Darren 的意見；Sheets 連接器失敗時每輪都會重試核准檢查。

### 唯一下一步

- 子代理再測一次；通過後把 `plan/wakkanai-rishiri-rebun` 合併到 `main`（Darren 同意後）。

## 2026-10-17 Claude Code（地端）：地點主頁改在開放索引前一刻掛上（分支 `plan/wakkanai-rishiri-rebun`）

### 第三次審查

- 子代理重測：143 項測試通過，11 種情境（含續做從定稿接手、補登記與補內連 3 次上限、跨群連結網址、來源打不開不算輪數）都照設計運作，沒有擋路問題。
- 建議：入口文章在 CI 前就掛上，Sanity 會觸發重新部署，已上線的主題頁會在開放索引前不被索引；主頁停放時會一直不被索引。

### 已修（Darren 指示：先修再合併）

- Skill 生產第 11 步：CI 通過後才 `prepare-parent-hub.mjs --set-landing`，緊接著開放索引；開放索引失敗就 `--unset-landing` 撤回（入口文章已開放索引就不撤）。判斷邏輯 `decideHubLandingRollback`，有測試。
- 架構文件與流程圖同步。測試 143 項通過。

### 唯一下一步

- 把 `plan/wakkanai-rishiri-rebun` 合併到 `main`（Darren 同意後）。

## 2026-10-18 Claude Code（地端）：觀光協會照片與嵌入規則（分支 `plan/image-sources`）

### Darren 的決定

- 觀光協會與自治體的照片，網站條款允許轉載的就直接用、寫好 credit，不寫信詢問。業界做法是直接拿；Claude Code 指出條款禁止、第三者提供、遊客轉貼照片三種情況仍不能用，Darren 接受用條款判斷。
- Instagram 與 YouTube 公開貼文用嵌入，不下載。

### 已完成

- 選圖 Skill（`japan-travel-image-finder`）的來源順序、一律不用清單、搜尋步驟、`references/selection-and-licensing.md`（新增條款判斷與「嵌入」一節）、`references/image-packet.md` 同步；圖片封包驗證程式原本就支援 `official-material` 與條款欄位，不用改。
- `AGENTS.md` 新增「觀光協會照片與嵌入」段落。

### 尚未決定（等 Darren）

- 稚內群 26 頁是否整批核准；體驗與文化切入點研究步驟與觀光協會景點清單比對；客觀狀況直接寫；文章嵌入影片；資料圖元件。
- 網站的嵌入區塊與資料圖元件還沒做。

### 唯一下一步

- Darren 決定上面五項；同意後寫進規則並開始做稚內群正式大綱。

## 2026-10-18 Claude Code（地端）：稚內群正式大綱（分支 `plan/wakkanai-outline`）

### Darren 的決定

- 26 頁核准；加景點比對與體驗研究；客觀狀況直接寫；可以嵌入影片；做資料圖元件。規則已寫進 Skill 與 `AGENTS.md`。

### 已完成

- 四個地點各派一個研究子代理：地點事實表（稚內 187、宗谷岬 97、利尻島 184、禮文島 280 筆，全部來自實際開啟的官方頁，附日文摘錄、變動類型與下次查核日）、官方景點清單比對、YouTube 與部落格的體驗與文化線索（查證後才用）、客觀狀況、住宿清單與訂房管道、媒體計畫、缺口。
- 研究後併頁：禮文島天氣與祭典事實不足 15 筆，併進禮文島主頁（規格 `decision: merge`）；其餘 24 頁保留。
- 正式大綱 `content-planning/hokkaido/hokkaido-wakkanai-outline.json`：24 頁、312 個標題（每個附事實編號與必答問題）、33 項分工、65 條內連與連結句、寫作順序、182 筆景點比對、72 條體驗線索、27 條客觀狀況、52 個媒體與資料圖候選、55 個缺口。`npm run planning:check` 通過。產生程式 `content-planning/hokkaido/build-outline.mjs`。
- 渡輪規則改成：稚內群三地航線由 `/places/wakkanai/ferry/` 負責（隨 26 頁核准）。`wakkanai-transport` 必答問題改成「機場巴士只收現金或 PayPay」。發現清單新增 23 筆，利尻島鴛泊煙火日期更正為 8/4。

### 研究發現（寫作要注意）

- 利尻山沓形路線九合目以上封閉，實際只能走鴛泊路線。
- 宗谷丘陵風車 2026 年 5～10 月左右拆除，平日單線交替管制；2027 年以後未公布。
- 稚內的流冰近年幾乎看不到；JR 特急 2026-03-14 起全車指定席；宗谷巴士只收現金或 PayPay。
- 北方金絲雀公園是電影《北のカナリアたち》外景地（官方查證）；台灣片名只有維基百科來源，不寫。

### 尚未完成

- 把稚內群寫進 `content-automation/article-queue.json`（批次、旅行群、關鍵字證據），以及 Sanity 北海道地區 Hub、`src/data/categories.ts` 的地點。
- 網站的嵌入區塊與資料圖元件。
- 本分支與 `plan/image-sources` 還沒合併到 `main`。

### 唯一下一步

- 把稚內群寫進文章清單並建好 Sanity 與分類的前置（之後第一篇才能開始寫）。

## 2026-10-18 Claude Code（地端）：寫作調性研究（分支 `plan/wakkanai-outline`）

### Darren 的要求

- 研究競品旅遊網站的寫法，找出寫出好運日本行那種調性、但不寫成本站去過的方法，先試寫再自己比對。

### 已完成

- 看了好運日本行（GLTJP，地球の歩き方經營）、tsunagu Japan、JNTO、北海道觀光機構、Funliday 的口吻與結構。
- 寫法草案「導覽編輯口吻」：`content-experiments/voice-study-2026-10-18/style-guide-draft.md`。
- 兩輪盲測（評審子代理對照競品）：新口吻四段都贏過現行「旅行手札」，實用性也較高；修掉評審抓到的問題後定稿 `final-samples.md`。報告見同資料夾 `README.md`。

### 尚未決定（等 Darren）

- 要不要把「導覽編輯口吻」定成正式規則，取代 `voice-and-seo.md` 的「旅行手札」。

### 唯一下一步

- Darren 看 `content-experiments/voice-study-2026-10-18/final-samples.md` 決定口吻。

## 2026-10-18 Claude Code（地端）：地點百科流程第一步（分支 `plan/wakkanai-outline`）

### Darren 的決定

- 地點百科先行的方向；Fable 子代理審查後修正（交通改成「節點＋最後一段」、缺口當事實、routine 窄權限等，見 `content-automation/encyclopedia-design-draft.md`）。
- 正文不寫「官方沒寫」「未查」，查不到的不寫；推算的數字附時刻表；讀不到的來源改用瀏覽器讀（驗證碼不繞過）。

### 已完成

- 寫作規則與 `AGENTS.md`：查不到的不寫、讀不到改用瀏覽器；`check-voice.mjs` 擋「官方沒寫」等字。
- 事實表格式：缺口 `kind: "gap"`、六種原因、推算事實 `derivedFrom`；大綱標題不能引用缺口。測試 146 項通過。
- D1 0007（facts 加 kind、gap_kind、derived_from），已套用到線上；重查發現改變時推算事實一起標記，缺口查到資料寫例外。
- 稚內群 748 筆事實、817 筆引用同步到 D1；75 天內到期 124 筆（11 月 114 筆）。同步改成分批送出（原本一次送會超過 Windows 指令長度）。

### 尚未完成

- 景點「交通節點＋最後一段」欄位、稚內群補資料（先用瀏覽器重讀讀不到的缺口）、routine 寫作前重查的窄權限。
- routine 還沒建立，11 月到期的重查要等 routine 啟用或手動處理。

### 唯一下一步

- 加景點「交通節點＋最後一段」欄位與檢查，再派子代理補齊稚內群資料。

## 2026-10-18 Claude Code（地端）：寫作規則整併（分支 `plan/wakkanai-outline`）

### Darren 的要求

- 規則太多怕寫不好；用 Fable 子代理優化。班次少時列時刻表、用白話說明選擇，不算精確分鐘。

### 已完成（Fable 子代理整併，Claude Code 檢查後小修）

- 新增 `writing-guide.md`（13 條原則、衝突順序、三步流程）與 `examples.md`（範例）；寫作時必讀從約 630 行降到 130 行。
- 刪除 `voice-and-seo.md`（旅行手札口吻改成導覽編輯口吻），SEO 規則併進 `heading-style.md`；其他參考檔改成只在用到的步驟讀。
- `check-voice.mjs` 搬進寫作 Skill，接進 `finalize-release.mjs`，口吻與標點不通過就不能定稿；新增 7 項測試，共 153 項通過。
- 驗收規則同步：「查不到直接說」改成「只寫能做的事」；推算數字沒附時刻表要修改。

### 尚未決定（等 Darren）

- 口吻正式改成導覽編輯；延伸資料放在「資料來源」底下或獨立一節；基本資訊欄先用表格；每個景點一張照片和選圖 Skill「不按段落配額」的取捨。

### 唯一下一步

- Darren 確認上面四點後，用渡輪頁試寫一整篇。

## 2026-10-18 Claude Code（地端）：寫作四個取捨定案（分支 `plan/wakkanai-outline`）

### Darren 的決定（都照建議）

- 口吻正式改成導覽編輯；延伸資料獨立成 `## 延伸資料`，緊接在資料來源之前；基本資訊欄用表格；照片只放重點景點。
- 討論「訓練模型」：模型本身不會記住，改進靠 Skill、範例與檢查程式；之後把 Darren 認可的段落與修改前後對照累積進 `examples.md`，只留最好的 3 到 5 篇。

### 已完成

- `audit_answer_first.py` 允許 `## 延伸資料` 放官方連結（要緊接在資料來源之前），自我測試加兩個案例；大綱檢查把「延伸資料」列為固定標題。
- 確認基本資訊欄的表格可以發布：轉換程式與網站都支援 `contentTable`。
- 寫作指南、範例、標題規範、選圖 Skill 的 `image-needs.md` 同步；範例的時刻表拆成去程與回程兩張（原本一列把無關的去回班次放在一起，容易誤讀）。
- `AGENTS.md` 記錄四個取捨與範文累積的做法。測試 153 項通過。

### 唯一下一步

- 用渡輪頁（`wakkanai-ferry`）照新規則試寫一整篇，給 Darren 看品質。

## 2026-10-18 Claude Code（地端）：渡輪頁整篇試寫與驗收（分支 `plan/wakkanai-outline`）

### Darren 的要求

- 照新規則用渡輪頁試寫一整篇，寫完經過檢查與驗收再給他看。

### 結果

- `content-production/wakkanai-ferry/`：`ready_for_user_preview`。格式 mechanical_clear、標題與讀者價值 acceptable、事實 125 項 verified、口吻檢查通過。驗收紀錄見 `review.md`。
- 經過 8 輪：作者成稿、6 個分段檢查（27 處修改）、標題檢查、事實查核 3 輪（第 1 輪抓到協調者給錯的機場巴士票價）、讀者驗收兩階段與最終判定。
- 寫作前重查：渡輪官網全部來源頁重開，只有 F44 賣店時間改變，已同步 `content-planning/hokkaido/places/wakkanai/facts.json`。之前讀不到的樓層圖與停航天數圖改用瀏覽器與圖片讀到。
- 流程修正：範例的事實編號改放在句號前（配合 `fact_tags.py`）；寫作 Skill 的延伸資料位置改成獨立一節。

### 尚未完成

- `fact_tags.py` 讓延伸資料段不要求編號；讀者驗收列的 5 個選擇性小修改等 Darren 看過再決定。
- 還沒選圖、還沒上 Sanity。

### 唯一下一步

- Darren 看 `content-production/wakkanai-ferry/reader-preview.md`，決定品質是否合格與每天篇數。

## 2026-10-18 Claude Code（地端）：潤稿 Skill 與去掉 AI 腔（分支 `plan/wakkanai-outline`）

### Darren 的要求

- 渡輪頁讀起來僵硬，另做潤稿 Skill；第2次潤稿後仍有「關鍵是」「最先要搞清楚的是兩件事」這類 AI 腔。要我自己微調、多方論證、自己試出結果；不要只用改 Skill 一種方式，用 Fable 評估別的做法；寫作不會用 Fable，正式流程用 Opus 5.5。

### 結果

- 研究記錄：`content-experiments/polish-test-2026-10-18/ai-tone-study.md`（真人語料量測、第2到第6輪、六種做法的並排比較、定案）。
- 定案流程：Opus 5.5 照潤稿 Skill（第4版加修正）潤稿 → 編輯挑錯一輪再修（`agents/editor-review.md`）→ 意義比對 → 驗收。
- 效果：兩位不同模型的評審並排比較，「像AI的程度」內容稿 55～60 → 潤稿 25～30 → 加編輯挑錯一輪 25～30（同一稿再降 15）；沒看過的利尻島交通頁 40～55 → 20～30。
- 檢查程式：`check-voice.mjs` 擋 AI 腔句型（真人 9 篇 4.7 萬字只出現 6 次）；用字頻率只提醒不擋（第4輪證明門檻會讓潤稿者換字過關）；「預約」不算進「約」；「的話」上限 2.5→3.5。`check-polish.mjs` 改成整篇比對事實、列出各小節刪重複；日文只比連續假名。`fact_tags.py` 不檢查延伸資料段。測試 155 項通過。
- 範例第0節拿掉「最需要先搞清楚的只有兩件事」「查一下就知道」；寫作指南第4、11條同步；保母等級檢查表加「日本時間、外國人姓名怎麼填、只能打日文電話時」。
- 不採用：從事實表直接重寫、事實表先去日文化、每節先口說再寫（對 Opus 退步）、再加規則或用字門檻、Fable 寫稿。

### 尚未完成

- 意義比對抓到的內容稿問題要交事實查核：利尻島住宿接送前後矛盾、租自行車價目列了10月、渡輪頁網路選位是否只限部分1等艙、「15人以上團體」怎麼訂。
- 大綱的內連句拿掉連結後讀不通（「整理在利尻島」），要改大綱的連結句寫法。
- 渡輪頁正式稿還是 `content-production/wakkanai-ferry/` 的驗收版；新流程的成品在 `content-experiments/polish-test-2026-10-18/round-6g/`，要不要換上去、再跑一次驗收，等 Darren 看過。

### 唯一下一步

- Darren 看 `round-6g/reader-preview.md`，決定口吻是否合格。

### 補充（同日稍晚）：起承轉合的架構感

- Darren 看 G 版後說還是有起承轉合的架構感。兩位評審（Opus、Fable）對照 Funliday 的診斷一致：每段都是「主題句→規則→例外→建議收尾」的小論證、每節同一個模子，根源是大綱照資料類別（航線、票價、訂票、停航、渡輪站、船上）切 H2。
- 試了兩種（Opus 5.5）：只改段落形狀（H）幾乎沒用；照旅客動線重排標題（I：挑船班→訂票→搭船當天→船上→票價→停航→渡輪站）兩位評審都判最好，架構感 75～78 → 45、自然度 3～3.5 → 4。意義比對 6 處已修。成品：`content-experiments/polish-test-2026-10-18/round-7i/reader-preview.md`。
- `check-polish.mjs` 也保護研究記錄「待補內連」表的連結句（H、I、G 三版都刪改過這種句子），新增 `tests/check-polish.test.ts`。
- 唯一下一步改成：Darren 決定稚內群的大綱要不要改成照旅客動線排（影響 24 頁的 H2／H3）。

## 2026-10-18 Claude Code（地端）：稚內群大綱照旅客動線重排（分支 `plan/wakkanai-outline`）

### Darren 的要求

- 「照旅客動線重新整理稚內群大綱，先從交通頁開始。」

### 結果

- 交通頁 5 頁（渡輪、稚內、宗谷岬、利尻島、禮文島交通）重排標題與部分改名：渡輪頁照第7輪 I 版；禮文島交通拿掉「常見問題」H2，問題併進路線巴士那節。
- 其他頁照頁型重排：主頁（值得去→幾月→排幾天→怎麼接別的地點）、住宿（先選區→各區→訂房，稚內宿泊稅移到訂房那節）、禮文島景點（從香深港往北）、利尻島景點、稚內祭典（月曆移到最前）、禮文島健行（季節與封閉先）。美食、天氣、利尻山登山原本就順，不動。
- 每頁事實集合不變；`npm run planning:check` 與測試 158 項通過。規則寫進選題 Skill 第6節、標題規範與 `AGENTS.md`。

### 尚未完成

- 渡輪頁正式稿（`content-production/wakkanai-ferry/`）還是舊結構；新結構的稿是 `content-experiments/polish-test-2026-10-18/round-7i/`，要照新大綱跑一次完整驗收（事實查核、讀者驗收）才能換上去。
- 意義比對抓到要交事實查核的內容稿問題（見上一段）。

### 唯一下一步

- 用新大綱與定案流程，把渡輪頁的 round-7i 版跑完整驗收，換成正式稿。

## 2026-10-18 Claude Code（地端）：新結構渡輪頁完整驗收，換成正式稿（分支 `plan/wakkanai-outline`）

### Darren 的要求

- 「把新結構的渡輪頁跑完整驗收（事實查核、讀者驗收），通過就換成正式稿。」

### 結果

- `content-production/wakkanai-ferry/` 換成照旅客動線排的新版：**`ready_for_user_preview`**（SHA `7be9f8fe…7334`）。格式 mechanical_clear、標題與讀者價值 acceptable、事實 111 項 verified、口吻檢查通過。紀錄見 `review.md`。
- 經過：標題檢查改 4 個標題 → 事實查核第 1 輪抓到沓形航線「一班」應為一個來回 → 讀者驗收兩階段必修 7 條 → 作者補研究（英文註冊畫面欄位 F245、狀況頁決定前顯示 F246、受託行李費 F247）並修改 → 事實查核第 2 輪抓到狀況頁沒有「発着港が変更」顯示，刪掉該列 → 第 3 輪 111 項全部 verified → 讀者最終判定可接受。
- 大綱同步改了 4 個標題文字；譯名表加「觀景座」「休息室」。
- 換行雜湊：`validate-fact-check.mjs` 與 `finalize-release.mjs` 改成把換行統一成 LF 再算 SHA-256，Windows 與雲端的雜湊對得上（之前的待辦）。
- `finalize-release.mjs` 的各道檢查（正文、口吻、驗收紀錄雜湊、發布設定、事實查核、標題、格式）直接呼叫都通過；整支程式會停在「文章不在自動發布清單內」，因為稚內群還沒加進 `article-queue.json`。

### 尚未完成

- 稚內群加進 `article-queue.json`（要先決定每天篇數與發布時程）。
- 選圖、上 Sanity。
- 讀者驗收最終列的 6 條小加分；船上小賣部 2027 年營業期間公布時重查。

### 唯一下一步

- Darren 看新的 `content-production/wakkanai-ferry/reader-preview.md`，決定品質是否合格與每天篇數。

## 2026-10-19 Claude Code（地端）：照好運日本行與 MATCHA 的寫法改寫（分支 `plan/wakkanai-outline`）

### Darren 的意見

- 新版渡輪頁「不帶車、先…什麼什麼、然後有些了、看這張表、都查得到，這些都好怪」；問能不能用好運日本行和抹茶訓練一個寫作的模型。

### 結果

- 微調做不到（Claude 不開放微調，別人的文章也不能存進 repo 當訓練資料）。改成潤稿前執行時讀他們的同類文章、照講法重寫：repo 只存網址（潤稿 Skill `references/style-sources.md`），新增 `check-copy.mjs` 擋照抄（連續 12 字以上），潤稿 Skill 加第 1-1 步。
- 試驗（Opus 5.5 改寫正式稿，兩位評審匿名並排）：怪句 24～42 → 10～13、像好運日本行／MATCHA 42～45 → 70～74、自然度 2.5 → 4、像AI 60～65 → 30～35。意義比對 3 處已修。成品：`content-experiments/polish-test-2026-10-18/round-8j/reader-preview.md`，研究記錄第8輪。
- 測試 160 項通過。

### 尚未完成

- J 版還沒跑完整驗收（事實查核、讀者驗收），所以還沒換成正式稿；正式稿仍是第6輪的版本。

### 唯一下一步

- Darren 看 J 版；同意的話，跑完整驗收後換成正式稿。

## 2026-10-20 Claude Code（地端）：不寫成量產頁的規則與利尻島交通試寫（分支 `plan/wakkanai-outline`）

- Darren 擔心 Google 抓太像 AI 的內容，同意照「不寫成量產頁」的方向寫：寫作指南第14條（輕重有別、結構跟著主題走、有事實撐的編輯判斷、本站獨有的資料放前面；不放錯字、不假裝去過），AGENTS.md 記錄。
- 用新大綱與新規則試寫利尻島交通：作者成稿 → 潤稿（先讀好運日本行 3 篇、MATCHA 2 篇）→ 編輯挑錯一輪 → 意義比對 4 處修正。五項檢查都過。成品：`content-experiments/polish-test-2026-10-18/trial-rishiri-transport/reader-preview.md`。還沒跑事實查核與讀者驗收。
- 唯一下一步：Darren 看這篇試寫，覺得方向對再跑完整驗收。

## 2026-10-20 Claude Code（地端）：利尻島交通完整驗收（分支 `plan/wakkanai-outline`）

- `content-production/rishiri-island-transport/`：**`ready_for_user_preview`**（SHA `0c03b9e2…29cb8`）。格式 mechanical_clear、標題與讀者價值 acceptable、事實全部 verified（4 輪）、口吻檢查通過、圖片封包驗證通過。紀錄見 `review.md`，預覽 `preview.html`。
- 經過：標題檢查改 9 個 → 事實查核第 1 輪 5 項未過 → 讀者驗收必修 12 條（住鴛泊怎麼去機場、環島巴士時刻表、早船接觀光巴士、付款方式等）→ 作者補研究 F185～F200 並修改 → 第 2 輪 2 項 unsupported 由協調者刪改 → 讀者最終判定可接受 → 第 3、4 輪全部 verified。
- 地點事實表更正 F23、F33、F37，大綱同步 9 個標題文字。

### 尚未完成

- F23、F33、F37 同步到 D1；自行車上巴士費用下次打電話確認（只有 2022 年 PDF）。
- 渡輪頁與利尻島交通都還沒加進 `article-queue.json`、還沒上 Sanity；網站的影片嵌入與資料圖元件還沒做。

### 唯一下一步

- Darren 看兩篇驗收通過的文章（渡輪、利尻島交通），決定品質是否合格與每天篇數。

## 2026-10-20 Claude Code（地端）：稚內群排進發布清單（分支 `plan/wakkanai-outline`）

- Darren：「品質可以，把稚內群排進發布清單，每天幾篇我再決定。」
- `content-automation/article-queue.json`：稚內 8、宗谷岬 2、利尻島 8、禮文島 6，共 24 頁，四個地點各一個批次（Hub），旅行群 `hokkaido-wakkanai` 依大綱的寫作順序生產（渡輪頁第一、利尻島交通第 17）。欄位由 `content-planning/hokkaido/build-queue.mjs` 從 page-specs、candidates、大綱與地點研究產生，`npm run queue:validate` 通過。
- 住宿頁與地點主頁的訂房管道依地點研究的住宿清單（官網、Trip.com、Agoda）；宗谷岬沒有住宿，依稚內清單並註明。
- 每日上限 1、開始日 2026-10-21 是暫存值；routine 還沒啟用，不會自動發布。
- `article-automation-policy.mjs` 把規劃狀態「approved」視為規劃完成（稚內群 page-specs 是 approved）。
- 已驗收的兩篇（渡輪、利尻島交通）在清單裡跑定稿程式都到 `release-packet-ready`；渡輪頁還沒選圖、沒有封面。產生的定稿檔已刪除，正式發布時由 routine 重產。
- 測試 160 項通過。

### 尚未完成

- 每天篇數由 Darren 決定後改 `publicationCadence`，再決定是否啟用 routine。
- 渡輪頁選圖（封面與重點照片）；Sanity 的北海道各地點 Hub 尚未建立；網站的影片嵌入與資料圖元件還沒做。
- 利尻島事實表 F23、F33、F37 的更正同步到 D1。

### 唯一下一步

- Darren 決定每天發幾篇。

## 2026-10-20 Claude Code（地端）：稚內交通完整流程與一篇的用量（分支 `plan/wakkanai-outline`）

- Darren：「先寫一篇，然後看一下 token 大概會用到一個 session 的多少，然後我再來評估一天要寫幾篇。」
- 照寫作順序寫第二篇稚內交通（`content-production/wakkanai-transport/`）：作者 → 潤稿（參考好運日本行 4 篇、MATCHA 2 篇）→ 編輯挑錯 36 句 → 意義比對 → 標題檢查（改 2 個）→ 事實查核 3 輪（83 項，第 1 輪 4 錯、第 2 輪 1 錯，最後全部 verified）→ 讀者驗收兩階段（必修 8 條）與最終判定 acceptable。結果 `ready_for_user_preview`，定稿檢查（預覽、口吻、驗收紀錄、發布欄位、事實查核）都通過；沒有選圖、不發布。
- 事實查核抓到的錯：えきねっと住海外不能用（改寫成 JR-EAST Train Reservation）、高速巴士可網路刷卡、5小時50分是到大通巴士中心、發車地點不是上車地點、JR-EAST Train Reservation 是 JR 東日本經營。
- 大綱同步 2 個標題；譯名表加稚内駅前バスターミナル、大通バスセンター。
- **用量**（Max 方案）：5 小時額度 24% → 40%（一篇約 16 個百分點），每週額度 9% → 11%（約 2 個百分點，整數顯示有誤差）；子代理合計約 130 萬 token（作者 29 萬、潤稿 24 萬、編輯 9.5 萬、意義比對 11 萬、標題 8 萬、事實查核 29 萬、讀者驗收 19 萬），不含主 session 協調與選圖（利尻島交通的選圖約 23 萬）。實際約 70 分鐘。

### 尚未完成

- 冬季（10/25 起）機場巴士時刻讀不出來，下次重查；研究記錄更正的 F61、F64、F68、F79 與新增 F188～F197 要同步回地點事實表與 D1。
- 每天篇數由 Darren 決定後改 `publicationCadence`。

### 唯一下一步

- Darren 依一篇的用量決定每天寫幾篇。

## 2026-10-20 Claude Code（地端）：每天 3 篇（先不執行）

- Darren：「每一天三篇文章好了，但是先不要開始執行，先不考慮上傳的部分……等我說好的時候再開始執行。然後不要用 schedule 去做，看一下有沒有別的做法。」
- `content-planning/hokkaido/build-queue.mjs` 的每日上限改成 3，重新產生 `article-queue.json`（四個批次 `maxArticlesPerDay: 3`；清單總上限 8 不變，取較小值是 3）。`npm run queue:validate` 通過，測試 160 項通過。
- 沒有開始寫，也沒有建立或啟用任何 routine、排程。
- 不用排程的做法整理給 Darren 選：在桌面 app 說一句話就連寫三篇（流程存成固定的工作流程腳本）、雲端 routine 不設排程改成手動按執行、GitHub Actions 按鈕（要另外的 API 費用，不建議）。

### 唯一下一步

- Darren 選觸發方式並說「好」之後才開始寫（下三篇照寫作順序：宗谷岬交通、稚內住宿、稚內天氣）。

## 2026-10-20 Claude Code（地端）：本機自動寫作設定好，暫停中

- Darren：「不能本地自動嗎」「跟好材誌一樣吧，錯開時間就好」。好材誌是雲端 routine，cron `12 */8 * * *`（台北 00:12、08:12、16:12），一輪一篇。
- 建立桌面 app 排定工作 `japan-travel-daily-writer`：每天台北 04:42、12:42、20:42，一輪一篇；儲存為 Auto 模式；**已暫停**，Darren 說好才啟用。
- 流程文件 `content-automation/local-writer.md`（照稚內交通的人工流程：作者 → 潤稿 → 編輯挑錯 → 意義比對 → 標題、事實查核、讀者驗收 → 作者修改 → 複查 → 驗收紀錄 → `scripts/local-article-gates.mjs`）；執行紀錄 `content-automation/local-run-log.md`；意義比對提示存進 `.agents/skills/japan-travel-polish/agents/meaning-drift.md`。
- 安全設計：專用 worktree `japan-travel-auto`（分支 `auto/wakkanai-writing`）、執行鎖 `.auto-writer.lock`、5 小時額度 70% 以上或每週 80% 以上就略過、每天最多 3 篇、事實查核 4 輪不過就停放換下一篇。
- 不上傳、不選圖、不改地點事實表（研究更正只記在文章封包，執行紀錄寫待同步）。

### 唯一下一步

- Darren 說好後：先手動跑一輪（宗谷岬交通）確認沒問題，再啟用每天自動跑。

## 2026-10-20 Claude Code：正式網域 offpathnotes.com

### 已完成

- 在 Cloudflare 查了 goyorimichi.com 與 offpathnotes.com，兩個都能註冊，首年與續約都是每年 US$10.46。Darren 選了 offpathnotes.com 並自行購買。
- 網域寫進 `site.config.mjs`、`src/config/contact.ts`（信箱 `contact@offpathnotes.com`）、`wrangler.jsonc`（Custom Domain 與寄件地址）、`.env.example`、`content-automation/article-queue.json` 的 `siteBaseUrl`，`DEPLOYMENT.md` 同步。

### 尚未完成

- 站名還沒決定（`src/config/site.ts` 仍是暫定名稱）。
- 第一次部署前要在 Cloudflare Email Routing 設好 `contact@offpathnotes.com` 收信，並在 Email Service 驗證寄件地址；否則先移除 `send_email` 段落。
- Cloudflare Workers 專案還沒建立，網站還沒部署。

### 唯一下一步

- 決定站名。

## 2026-10-20 Claude Code：站名「繞路筆記」

### 已完成

- Darren 選定站名「繞路筆記」。網路搜尋「繞路筆記」「日本繞路筆記」都沒有同名網站或作品。
- 改 `src/config/site.ts` 的 `SITE_NAME`（文章標題後綴、作者欄「繞路筆記編輯部」、結構化資料都跟著變）與 Sanity Studio 的標題。測試 143 項通過。
- Skill 標題、交接文件、routine 提示裡的舊名「日本旅遊長尾站」是內部文件，沒有改；Sanity 管理頁上的專案名稱要改的話由 Darren 在 sanity.io 改。

### 尚未完成

- 網站標誌 `public/logo.png` 要配合新站名製作。
- `contact@offpathnotes.com` 的 Email Routing 收信設定。
- 建立 Cloudflare Workers 專案、第一次部署。

### 唯一下一步

- 在 Cloudflare 建立 Workers 專案並連接 GitHub，完成第一次部署。

## 2026-10-20 Claude Code：網站建置與第一次部署準備（分支 `claude/website-setup-layout-505d3e`，已推到 `main`）

### 已完成

- 確認版面：網站程式與樣式已經沿用好材誌（首頁、分類、主題中心、文章頁、手機版目錄與表格捲動），本機實測桌機與手機版正常。
- 子代理整理好材誌踩過的 28 個坑，對照本站。本站缺的已補上：Sanity 專案 ID 預設值（避免靜悄悄建成空站）、Sanity 沒文章時建置不卡、workers.dev 測試網址 noindex、`.gitattributes` 統一 LF。後台要注意的坑寫進 `DEPLOYMENT.md`「好材誌踩過的坑」。
- 換掉沿用的人形佔位圖：新的 favicon、`public/logo.png`、`public/og.png`（繞路筆記）。
- 測試 147 項通過，`npm run ci` 建置通過（9 頁，目前 Sanity 沒有文章）。

### 尚未完成

- 第一次部署：`npm run deploy` 被權限檢查擋下（正式部署），要 Darren 同意。
- Workers Builds 連 GitHub、Email Routing（`contact@offpathnotes.com`）、Turnstile、Sanity Webhook，都要 Darren 在後台操作或同意。
- 文章的影片嵌入與資料圖元件還沒做（寫作 Skill 註明「網站元件製作中」）。
- 稚內群已驗收的文章在 `plan/wakkanai-outline`，還沒上傳 Sanity。

### 唯一下一步

- Darren 同意後執行第一次部署，確認 offpathnotes.com 打得開。

## 2026-10-20 Claude Code：第一次部署上線

### 已完成

- Darren 同意後，從本機用 `npm run deploy`（`wrangler deploy`）完成第一次部署，Worker `japan-travel` 已建立，版本 `805cc782`。
- 線上檢查：`https://offpathnotes.com/` 回 200，http 會 301 轉 https，不存在的網址回 404，`robots.txt`、`sitemap.xml` 回 200，canonical 指向正式網域；測試網址 `japan-travel.building-materials-tw.workers.dev` 帶 `X-Robots-Tag: noindex, nofollow`，正式網域沒有。手機版畫面正常、主控台沒有錯誤。
- 目前 Sanity 沒有文章，網站只有首頁、四個分類頁、關於、聯絡、隱私權。

### 尚未完成

- Workers Builds 還沒連 GitHub：現在推到 `main` 不會自動部署，要 Darren 在 Cloudflare 後台授權（坑見 `DEPLOYMENT.md`）。
- Email Routing（`contact@offpathnotes.com`）、Turnstile、Worker Secrets 還沒設，聯絡表單目前只顯示信箱。
- Always Use HTTPS、Sanity Webhook → Deploy Hook、Search Console、GA4。
- 稚內群已驗收文章還沒上傳 Sanity；影片嵌入與資料圖元件還沒做。

### 唯一下一步

- 在 Cloudflare 後台把 Worker `japan-travel` 連上 GitHub（Workers Builds），推 `main` 就會自動部署。

## 2026-10-20 Claude Code：Workers Builds 連上 GitHub

### 已完成

- Darren 在 Chrome 登入 Cloudflare 後，Claude Code 在 Worker `japan-travel` 的 Settings → Builds 連上 `maoyao030/japan-travel`（GitHub App 先前已授權，但最後一步 Connect 沒有存下來，Builds 一直顯示未連線）。
- 設定：Production branch `main`；Build `npm test && npm run build`；Deploy `npx wrangler deploy`；預覽 `npx wrangler versions upload`；Root `/`；開啟非 main 分支建置；Build variables 不設（Sanity ID 已寫死預設值）。Build token 沿用好材誌建的「Workers Builds - 2026-08-26」，畫面提示缺 artifacts 權限，目前不影響。
- 驗證：推測試分支 `test/builds-trigger-check` 會自動建置。第一次失敗在 `tests/ops-db.test.ts`：Cloudflare 建置機器本身帶 `CLOUDFLARE_API_TOKEN`，「不帶權杖」的測試讀到它。修正後預覽建置成功（版本 `2ace4514`，網址帶 noindex），正式網站維持原版本。

### 新坑（好材誌沒有）

- Workers Builds 的環境有 `CLOUDFLARE_API_TOKEN`；任何「沒有權杖」的測試都要先暫時拿掉這個環境變數。
- Claude 桌面 app 的內建瀏覽器登不進 Cloudflare 後台（人機驗證 403），後台操作改用 Darren 的 Chrome。

### 唯一下一步

- 設定 Email Routing（`contact@offpathnotes.com` 轉寄到 Darren 的信箱），讓聯絡表單可以用。

## 2026-10-20 Claude Code：contact@offpathnotes.com 收信（Email Routing）

### 已完成（用 wrangler，不經後台網頁）

- 開啟 offpathnotes.com 的 Email Routing（Cloudflare 自動加 MX、SPF、DKIM 紀錄）。
- 新增收件信箱 `ak47200000@gmail.com`（Darren 選定；好材誌轉寄到另一個已驗證的 Gmail），Cloudflare 已寄出驗證信。
- 轉寄規則：`contact@offpathnotes.com` → `ak47200000@gmail.com`；Catch-all 關閉（其他地址一律丟棄）。
- Worker Secret `CONTACT_FORM_RECIPIENT` 設成同一個信箱。

### 尚未完成

- Darren 點驗證信裡的連結後，轉寄才會生效；之後寄一封測試信到 contact@ 確認收得到。
- 聯絡表單還要 Turnstile（site key 寫進 `src/config/contact.ts`、secret 用 `wrangler secret put TURNSTILE_SECRET_KEY`），以及在 Email Service 確認寄件地址 `contact@offpathnotes.com` 可用。

### 唯一下一步

- Darren 點 ak47200000@gmail.com 收到的 Cloudflare 驗證信。

## 2026-10-20 Claude Code：contact@ 收信驗證通過

- Darren 點了驗證信，Cloudflare 顯示 `ak47200000@gmail.com` 已驗證；公開 DNS 的 MX 指向 Cloudflare（route1～3）。
- Darren 從另一個信箱寄測試信到 `contact@offpathnotes.com`，Gmail 收到，轉寄正常。

### 唯一下一步

- 設定 Turnstile（防機器人驗證），讓網站聯絡表單可以送出。

## 2026-10-20 Claude Code：聯絡表單接上 Turnstile

### 已完成

- 用 wrangler 建 Turnstile widget「繞路筆記聯絡表單」（Managed，只允許 offpathnotes.com），site key `0x4AAAAAAFd5xZWZb5SkhzxY` 寫進 `src/config/contact.ts`（公開值）。
- secret 直接從 Cloudflare 讀出接到 `wrangler secret put TURNSTILE_SECRET_KEY`，沒有印出或寫進檔案。Worker Secrets 現在有 `CONTACT_FORM_RECIPIENT`、`TURNSTILE_SECRET_KEY`。
- 推到 `main` 自動部署（版本 `88985daa` 起），線上聯絡頁出現驗證框，送出按鈕可用。

### 新坑

- `wrangler secret put` 要求「最新版本就是線上版本」。推到其他分支會產生預覽版本，變成最新版而沒上線，這時 secret put 會被拒。做法：只推 `main`、等自動部署完成後再設 secret（或改用 `wrangler versions secret put` 加部署）。

### 尚未完成

- Darren 在正式網站送一次測試表單，確認 Gmail 收到。

### 唯一下一步

- Darren 送測試表單。

## 2026-10-20 Claude Code：聯絡表單實測通過

- Darren 在 https://offpathnotes.com/contact/ 送出測試表單，Gmail 收到「[繞路筆記聯絡表單]」來信。Turnstile、Worker Secrets、寄信全程正常。
- 網站基礎設定完成：正式網域、自動部署、contact@ 收信、聯絡表單。
- 還沒做（之後再決定）：Always Use HTTPS、Sanity Webhook → Deploy Hook（文章上傳後自動更新網站）、Search Console、GA4、影片嵌入與資料圖元件。

### 唯一下一步

- 把稚內群已驗收的文章上傳到 Sanity，讓網站有內容。

## 2026-10-21 Claude Code：稚內群前三篇上線並開放索引

### Darren 的要求

- 「把稚內群已驗收的文章上傳到網站。」

### 已完成

- `plan/wakkanai-outline` 併進 `main`（文章封包、發布清單、規劃檔）。
- 三篇已驗收文章照自動發布 Skill 的流程上線並開放索引：
  - 稚內渡輪 https://offpathnotes.com/places/wakkanai/ferry/
  - 稚內交通 https://offpathnotes.com/places/wakkanai/transport/
  - 利尻島交通 https://offpathnotes.com/places/rishiri-island/transport/
- 封面由三個子代理照選圖 Skill 選（皆維基共享資源）：渡輪 Heartland Ferry 進鴛泊港（皓月旗，CC BY-SA 4.0）、稚內站正面（MaedaAkihiko，CC0）、鴛泊港與利尻山（Koda6029，CC BY-SA 4.0）。目前流程只上傳封面，文內圖還沒接上。
- Sanity：新增作者「繞路筆記編輯部」（`studio/scripts/ensure-editorial-author.mjs`）、地點 Hub 稚內與利尻島（已開放索引）、地區 Hub 北海道（noindex）。
- D1：稚內群記為已核准（Darren 2026-10-20 的明確核准）；三篇記為 published；事實同步（748 筆）；待補內連登記。兩個同時上線的內連（稚內交通→渡輪、利尻島交通→渡輪）用 `apply-pending-link.mjs` 補上。
- 程式修正（routine 之後每一群都會遇到）：
  - `prepare-parent-hub.mjs` 依 `content-planning/places.json` 寫入地點種類、日文名、所屬地區、鄰近地點與出入口，所屬地區 Hub 不存在時先建立；既有 Hub 不一致時補齊（`sync-place-fields`）。共用邏輯在 `scripts/place-hubs.mjs`，有測試。
  - 網站地點分類的主題中心改成取自 `places.json`（planned、published），新群不必改程式。
  - `places.json` 新增地區「北海道」與它的 Hub 文案。
- 測試 168 項、CI 建置通過（15 頁、3 篇文章）。

### 新坑

- Windows 的 Git Bash 會把 `--path=/places/...` 轉成 `C:/Program Files/Git/places/...`，D1 一度記錯（已修正）。本機執行任何帶 `/` 開頭參數的指令要先 `export MSYS_NO_PATHCONV=1`。雲端 Linux 不受影響。
- 本機預覽伺服器開著時 `npm ci` 會因檔案被鎖住而裝不完整，之後建置會出現怪錯誤（找不到 zod/v4）。先停預覽伺服器再裝。
- `ops-links.mjs register` 只登記「目標還沒上線」的連結；多篇同時上線時，彼此之間的連結不會被登記，要手動用 `apply-pending-link.mjs` 補。

### 尚未完成

- 北海道地區頁維持 noindex，流程還沒有開放地區頁索引的步驟。
- 文內圖（利尻島交通已選 3 張）還沒有上傳工具。
- Sanity Webhook → Deploy Hook 還沒設定：之後在 Sanity 改內容，網站要等下一次推 `main` 才會更新。
- 宗谷岬交通在 `auto/wakkanai-writing`（本機自動寫作），還沒合併、還沒上線。

### 唯一下一步

- 設定 Sanity Webhook → Cloudflare Deploy Hook，讓文章上傳後網站自動更新。

## 2026-10-21 Claude Code（地端）：GA4 與 Google Search Console

- Darren：「幫我把 GA 跟 Google Search Console 全部都設定好」，並同意建立 GA 資源、加 DNS 驗證紀錄、送 sitemap。內建瀏覽器沒登入 Google，改用 Darren 的 Chrome（已登入 Google 與 Cloudflare）。
- GA4：在好材誌同一個帳戶（a406344333）下建立資源「繞路筆記 offpathnotes.com」（台灣時區、新台幣、產業旅遊），網頁資料串流「繞路筆記網站」https://offpathnotes.com，評估 ID `G-2JRKYEPGXQ`。
- 網站：`src/config/google.ts` 填入評估 ID（commit c6c9a7d，已推到 `main` 並部署，首頁已帶 ID）。同意視窗原本就做好：訪客按「同意分析」才載入 GA，廣告個人化與 Google signals 在程式裡關閉，和隱私權頁說明一致。測試 168 項、建置通過。
- Search Console：網域資源 `offpathnotes.com`，用 Cloudflare DNS 的 TXT 紀錄驗證（`google-site-verification=…`，不要刪，刪了驗證會失效）；沒有授權 Google 存取 Cloudflare。送出 sitemap `https://offpathnotes.com/sitemap.xml`，剛送出時狀態是「無法擷取」，新資源常見，用 Googlebot 身分抓得到（200）；渡輪頁的即時測試通過並已要求建立索引。另外兩篇要求建立索引被安全規則擋下（Darren 沒有逐一要求），交給 sitemap。

### 尚未完成

- 一兩天後回 Search Console 確認 sitemap 狀態變成「成功」；GA 要等有訪客同意分析後才會有資料（最多 48 小時）。

## 2026-10-21 Claude Code（雲端）：首頁改成車站站牌風格與首頁 SEO（分支 `claude/youthful-knuth-1ranhx`，已合併回 `main`）

### Darren 的要求

- 調整網站架構與 UI／UX，一次只做一個看得到的改動；不改文章內容、Skill 與寫作規則。
- 固定文字讀起來像 AI 寫的，而且寫死「從北海道開始」「稚內、利尻島、禮文島」，之後擴到其他地區會很奇怪；版面要有自己的樣子，不要像好材誌。

### 已決定

- 視覺風格選「車站站牌」（白卡片、站牌綠 `#0b6e4f`、頁首下方綠色路線條）。另外兩個樣稿（大照片、筆記本）沒選。
- 首頁固定文字照寫作 Skill 的原則、站在讀者角度寫，不寫特定地區或還沒有文章的題材。
- 首頁不放大站牌：大站牌看起來像整頁標題（Darren 意見），改成每個地點一張小站牌卡片。卡片不顯示和中文幾乎一樣的日文名。
- Search Console 與 GA4 交給本機 session 做（要用 Darren 的 Google 與 Cloudflare 登入，雲端做不到）；本機已完成，見上一段「GA4 與 Google Search Console」。

### 已完成（三個 commit，都在 `claude/youthful-knuth-1ranhx`）

- 首頁：標題「日本小地方怎麼去、住哪裡」＋一句說明 → 最新文章（最多 6 篇卡片）→ 依地區分組的地點站牌卡片（綠條是已上線的鄰近地點）。地點、地區、文章全部從已發布內容自動列出。
- 頁首改成一列（綠圈＋站名、導覽），頁尾只留一句「日本小地方的交通、住宿與季節，寫給台灣旅人。」配色 token 改成淺灰底、白卡片、站牌綠（`--clay` 沒改，文章頁的橘色小標還在）。
- SEO：`SITE_DESCRIPTION` 改寫並當首頁 meta description；WebSite 結構化資料加 `alternateName: offpathnotes.com`；首頁標題改成「繞路筆記｜日本小地方的交通與住宿」；地區頁還沒開放索引時首頁不連過去。
- 測試跟著調整，並新增檢查「首頁與版型不寫特定地區名稱」。`npm run ci` 通過（測試 168 項、15 頁、站內連結與點擊深度檢查通過）。

### 合併

- Darren 同意後（「UI／UX 的東西可以直接 merge」），先把 `origin/main`（含本機的 GA4 設定）併進分支、跑 `npm run ci` 通過，再合併回 `main`。

### 尚未完成

- 文章頁與地點頁還是舊版面（只換了頁首與配色）；`/places/` 分類說明還寫著「從北海道開始」（`src/data/categories.ts`）。
- `global.css` 留著舊首頁與舊頁首的樣式（沒有頁面在用），整站換完再清。
- 網站地圖還沒有 `lastmod`。

### 唯一下一步

- 地點頁（`/places/<地點>/`）換成車站站牌風格，順便改掉 `/places/` 分類說明裡的「從北海道開始」。

## 2026-10-21 Claude Code（地端）：GA 改成預設開啟、可以退出

- Darren：「把它改成預設開啟可以退出，然後確認一下好材誌是不是也是現在這個樣子。」
- `src/components/AnalyticsConsent.astro`：沒選過或選「知道了」都載入 GA（consent 預設 `analytics_storage: granted`，廣告相關仍 denied，Google signals 與廣告個人化關閉）；第一次來會出現不擋畫面的提示，按「關閉分析」才記住 denied 並重新整理、不再載入；頁尾「分析資料設定」可以重新打開，已關閉的人按鈕顯示「重新開啟分析」。
- `src/pages/privacy.astro` 同步改說明（最後更新 2026-10-21）；`tests/google-services.test.ts` 改成檢查新行為。本機實測三種情況都正確；測試 168 項、建置通過；併入另一個 session 的首頁改版後推到 `main`。
- 好材誌（唯讀檢查，沒有改）：仍是「先問再開」——`AnalyticsConsent.astro` 只有 `preference === 'granted'` 才載入，按鈕「不同意／同意分析」，評估 ID `G-VJX1LG84DF`，隱私權頁也寫「選擇同意分析後才載入」。要不要一起改由 Darren 決定，改要在好材誌 repo 另外做。

## 2026-10-21 Claude Code（雲端）：地點頁改成站牌風格、首頁範圍改成全日本（已合併回 `main`）

### Darren 的要求與決定

- 「繼續改地點頁」：地點頁與地區頁照首頁的車站站牌風格改。
- 首頁要參考其他旅遊網站的寫法；網站之後要延伸到全日本，大城市和小地方都寫。
- 「可以合併，介紹段落也重寫」。

### 已完成

- 地點頁與地區頁（`HubPage.astro`，沒有地點主頁文章時的清單版）：站名牌當頁首（上面一句地點介紹、H1 地名、綠條是已上線的鄰近地點與所屬地區）；文章改成有封面的卡片；地區頁直接列出底下已上線的地點（地點清單頁的 3 個地點門檻不套用在地區頁，地區頁還沒開放索引）。不再顯示「閱讀重點」清單（列的是還沒寫的題目）與和中文幾乎一樣的日文名；站牌已經列出的鄰近地點，下面不重複。頁尾在內容少的頁面貼在畫面底部（`body` 改成直向 flex）。
- `/places/` 分類的一句說明拿掉「從北海道開始」。
- 參考好運日本行、MATCHA、tsunagu Japan、LIVE JAPAN、日本觀光局的首頁：地區入口是標準配備，再來是主題與季節入口、最新與熱門文章，很少放口號。首頁 H1 改成「日本自由行怎麼去、住哪裡」，說明、分頁標題、網站簡介（`SITE_DESCRIPTION`）與頁尾從「日本小地方」改成「日本自由行」，寫明大城市和小地方都寫。
- `npm run ci` 通過（測試 168 項、15 頁）。

### 尚未完成

- 地點頁開頭的介紹段落重寫（Darren 已同意，下一個任務）。
- 有兩三個地區以上時，首頁改成一排地區入口（每區一張照片，只列有文章的地區）；主題與月份入口等文章數到門檻會自動出現。
- 文章頁還是舊版面（只換了頁首與配色）；`global.css` 的舊樣式整站換完再清；網站地圖還沒有 `lastmod`。

### 唯一下一步

- 照寫作 Skill 重寫北海道、稚內、利尻島三段地點介紹，並更新到網站。

## 2026-10-21 Claude Code（雲端）：重寫地點介紹段落（已合併回 `main`）

### Darren 的要求

- 「介紹段落也重寫」：地點頁開頭的介紹不要寫死「繞路筆記從北端…開始」「這裡整理…」這種會過時、像 AI 的句子。

### 已完成

- 照寫作 Skill 重寫北海道、稚內、宗谷岬、利尻島、禮文島五段介紹：第一句是地方的身分或招牌畫面，接著是讀者最需要的交通事實；不列還沒寫的題目。事實都取自 `content-planning/hokkaido/places/<地點>/facts.json`，`check-voice.mjs --final` 通過。
- 改了三個來源：`content-planning/places.json`（北海道）、`content-planning/hokkaido/build-queue.mjs` 與 `content-automation/article-queue.json`（四個地點的 hubCopy）。清單沒有用 `build-queue.mjs` 重建（會重建整份清單），只改這幾段文字；`queue:validate`、`planning:check` 通過。
- Sanity：已上線的三個 Hub（`hub-places-hokkaido`、`hub-places-wakkanai`、`hub-places-rishiri-island`）用 `ifRevisionID` 只更新 `introduction` 欄位（transaction `KMvGWfmc38F3h3dpmlqji3`）。宗谷岬、禮文島還沒建 Hub，之後照清單建立時就會用新文字。
- 北海道那段原稿寫「直達的車一天只有一班」，核對事實表後改成「直達的特急」（直達高速巴士不只一班）。

### 尚未完成

- Hub 的 `seoDescription`（搜尋結果的說明）還是舊寫法，例如「整理北海道稚內的交通、往利尻島與禮文島的渡輪、住宿、景點…」，列了還沒寫的題目。要改的話同樣要改清單與 Sanity。
- 文章頁還是舊版面。

### 唯一下一步

- 文章頁換成車站站牌風格（地點小標、目錄、文章結尾的相關文章）。

## 2026-10-21 Claude Code（雲端）：景點升格規則寫進選題 Skill

### Darren 的要求與決定

- 想讓景點（POI）有自己的頁面，用來接外部連結並和站內文章互連。討論後決定：小景點留在景點頁當一節，大景點才升格成一頁，寫進選題 Skill。

### 已完成

- 中文 Google 自動完成查了稚內群的景點：桃岩展望台（路線、近道、時間）、稚內公園（交通、冰雪之門、櫻花）、宗谷丘陵（白色道路、怎麼去、封路）、野寒布岬（交通）有延伸詞；北防波堤大多是日文與別地同名防波堤，須古頓岬、白色道路只有名稱本身。
- 選題 Skill：`SKILL.md` 核心原則與頁型表、`references/selection-workflow.md` 第 4 步新增「景點升格」（兩條件、規格、分工、內連、例外）、`references/experience-research.md` 的 `spotCoverage` 欄位說明。`AGENTS.md` 新增一段。
- 不用改程式：景點頁沿用 `aspect-page` ＋ `sight`，現有檢查程式沒有「同一地點只能一頁 sight」的限制。

### 尚未完成

- 稚內群的景點頁候選（宗谷丘陵與白色道路、稚內公園）還沒做事實筆數確認，也還沒列進規劃總表的例外；要開頁需 Darren 核准。
- 寫作 Skill 的頁型說明還沒有景點頁的段落安排；第一篇景點頁排進清單前補。
- 網站的段落錨點是編號（`#section-3`），不能穩定連到某個景點的那一節；要做穩定錨點是網站端的工作。

### 唯一下一步

- 文章頁換成車站站牌風格（地點小標、目錄、文末相關文章）。

## 2026-10-22 Claude Code（雲端）：本機自動寫作 4 篇合併回 `main`

### Darren 的要求與決定

- Darren 以為自動寫作停了。查過後是正常運作：10/20 22:39 起每 8 小時一輪，成果都在 `auto/wakkanai-writing` 分支，`main` 的執行紀錄才一直是「尚未自動執行」。
- Darren 要求把完成的 4 篇合併回 `main`。

### 已完成

- `auto/wakkanai-writing` 合併回 `main`：`cape-soya-transport`、`wakkanai-weather`、`wakkanai-sights`、`wakkanai-food` 四篇的完成稿與驗收紀錄（`review.md` 都是 `ready_for_user_preview`），加上停放的 `wakkanai-stay` 資料夾、執行紀錄與大綱的標題同步。
- 合併前檢查：`npm test` 168 項通過、`planning:check` 與 `queue:validate` 通過、四篇 `local-article-gates.mjs` 都是 `gates_clear`。
- 只動 `main`，沒有推送 `auto/wakkanai-writing`，本機排定工作照常從那個分支拉。合併不會發布：沒上傳 Sanity、沒選圖。

### 尚未完成

- 四篇還沒選圖、沒上傳 Sanity，要等 Darren 看過樣本再決定。
- `wakkanai-stay` 停放中：缺房價、含餐、訂房管道，分工表裡宗谷岬民宿的家數跟 F186 對不上，要人工規劃 session 補研究。
- 待同步回地點事實表的更正與新事實（見執行紀錄「待同步的事實」）；`wakkanai-sights` 與 `wakkanai-food` 新增的事實都從 F198 開始編，同步時要重新編號。

### 唯一下一步

- Darren 讀這四篇的 `reader-preview.md`，決定品質是否合格、每天寫幾篇與怎麼抽查。

## 2026-10-22 Claude Code（地端）：本機自動寫作改成每天 5 篇

- 已決定：Darren 看前幾輪成果後，把每天上限從 3 篇改成 5 篇。
- 已完成：`article-queue.json` 的 `maxArticlesPerDay` 改 5（`build-queue.mjs` 同步），`local-writer.md` 與 `AGENTS.md` 記錄新時間；排定工作 `japan-travel-daily-writer` 改成每天台北 01:42、04:42、10:42、13:42、20:42（原本 04:42、12:42、20:42）。
- 用量估計：前 4 輪一篇約用 5 小時額度 10%、每週額度約 1%，一天 5 篇約每週 35%，還要加上好材誌自己的用量。每輪開始前仍會檢查，週額度 80% 以上自動略過。
- 自動寫作的分支 `auto/wakkanai-writing` 已快轉到 `main`，排定工作下一輪就會讀到新上限。
- 唯一下一步：過兩三天看執行紀錄，確認每天真的完成 5 篇、週額度沒有逼近 80%。

## 2026-10-24 Claude Code（地端）：Trip.com 聯盟規則寫進 Skill

### Darren 的要求與決定

- Darren 請 Claude Code 查 Trip.com 聯盟計畫怎麼運作，看完後要求把查到的東西都寫進規則。

### 已完成

- 新增寫作 Skill `references/affiliate-links.md`：Trip.com 佣金（住宿 5%–7%，依每月完成筆數）、只算住完的訂單、付款門檻 200 美元、約 40 到 60 個工作天入帳、禁止的推廣方式（品牌字搜尋廣告、臉書廣告、寫成 Ctrip）；文章裡哪些旅館放分潤連結、連結文字、揭露句、表格格子放不了連結所以連結寫在段落。查核日期 2026-10-24。
- 寫作 Skill `SKILL.md` 的住宿段落與參考檔清單指向這份檔案；驗收的 `fact-check-contract.md` 多一條分潤連結檢查。
- 網站：`src/lib/portableText.ts` 對 `trip.com`、`agoda.com` 的連結自動加 `rel="sponsored"`，新增 `tests/affiliate-links.test.ts`。

### 已決定（暫定，Darren 可改）

- 有分潤連結的文章，在第一個分潤連結前放一句揭露，全文只出現一次。

### 尚未完成

- Darren 還沒申請 Trip.com 與 Agoda 聯盟帳號；申請時要在條款確認文章的自然搜尋流量（SEO）可以推連結。
- Agoda 的規則還沒整理（`affiliate-links.md` 的「Agoda」一節）。
- 關於頁「內容怎麼產出與查證」寫的來源規則還是 2026-10-15 的版本（例如評論只引用榜單），與 2026-10-16 之後的來源分級不一致，之後另外更新。
- 本機自動寫作從 `auto/wakkanai-writing` 讀 Skill，要等這次合併回 `main` 且該分支跟上後才會用到新規則。

### 唯一下一步

- Darren 到 Trip.com Partners 申請聯盟帳號。

## 2026-10-24 Claude Code（地端）：分潤擴大到各頁型、加入橫幅與搜尋框規則

- Darren 的意見：只要跟主題有關都可以放分潤，不限住宿頁；也不只文字連結，可以用橫幅這類工具。
- 已完成：`affiliate-links.md` 改名為「分潤連結與推廣工具」，新增各頁型可以放什麼的對照表（住宿、交通的火車與租車與接送、景點的門票與一日遊、天氣季節頁的城市旅館清單）、Trip.com 的橫幅與搜尋框，以及橫幅與搜尋框的使用規則（一頁最多一個、不放開頭、優先用固定橫幅、要標示）。寫作 Skill 的文章計畫多一項「推廣區塊候選」。
- 已決定（暫定，Darren 可改）：橫幅與搜尋框一頁最多一個；交通頁照樣先寫經營者官方的買票方式，Trip.com 列成另一個選擇。
- 尚未完成：網站文章還不能放橫幅與搜尋框，要等 Darren 申請到帳號、看得到嵌入程式碼後做「推廣區塊」；會載入 Trip.com 程式的區塊上線前要跑頁面速度檢查並更新隱私權政策。
- 唯一下一步：Darren 到 Trip.com Partners 申請聯盟帳號。

## 2026-10-24 Claude Code（地端）：渡輪頁延伸資料連結、漏補內連、不教日文

### Darren 的要求

- 渡輪頁延伸資料的連結沒放進去、「稚內交通」這類內連沒做上去，要修好並重新上傳。
- 另外覺得文章教讀者用日文怎麼問是多餘的。

### 已完成

- 原因：延伸資料照範例寫成「**名稱**，用途。https://…」，轉換程式只認 `[文字](網址)`，網址變成純文字。所有用這個範例寫的文章都一樣。
- `scripts/markdown-to-portable-text.mjs` 新增 `linkBareUrls`：延伸資料的粗體名稱變成連結、網址不顯示，其他裸網址用網址當連結文字；`prepare-sanity-content.mjs` 共用它。新增 `tests/markdown-to-portable-text.test.ts`。
- 新增 `studio/scripts/link-bare-urls.mjs`：只替換已上線文章正文裡含裸網址的段落，其他段落與欄位不動，寫入前存復原檔（用 `apply-pending-link.mjs --rollback` 回復）。沒用 `publish-prepared-article.mjs --update-existing`，因為它會把文章改回 noindex、清掉相關文章。
- Sanity `article-wakkanai-ferry`：延伸資料 10 條改成連結；補上「JR稚內站、巴士總站與渡輪站之間怎麼走，整理在稚內交通。」的內連（`apply-pending-link.mjs`）。這條是 10/21 同批上線、沒被登記的那種，D1 沒有對應紀錄。復原檔在 `.tmp/auto-publisher/link-recovery/`（不進 Git）。
- 不教日文：規則原本只寫在 `nanny-level.md`，寫作時不讀，所以禮文島原稿出現「可以指給對方看的日文」與日文訂房信。寫進 `writing-guide.md` 第 8 條；`finalize-release.mjs` 新增 `findJapanesePhraseLesson`，正文有這類標題、日文問句或請求句、日文信件範本就不能定稿（畫面按鈕與招牌單詞不擋）。現有成稿掃過都沒被擋。禮文島原稿（驗收 rejected、未上線）刪掉那一節。
- 測試 172 項通過。

### 尚未完成

- 渡輪頁其餘 6 條待補內連等目標頁上線後由流程補。
- 多篇同時上線時互相的內連仍不會自動登記（10/21 記過的坑）。

### 唯一下一步

- 合併後確認線上渡輪頁的延伸資料可以點、稚內交通有連結。

## 2026-10-24 Claude Code（地端）：本機自動寫作改成自動上傳

### Darren 的決定

- 自動上傳、直接開放 Google 收錄。積壓的已驗收文章跟新文章一起排：每輪寫一篇、再上傳最多 2 篇，約 3 天傳完積壓，之後每輪寫一篇、傳一篇。

### 已完成

- `content-automation/local-writer.md` 新增第 5 步「上傳」：照自動發布 Skill produce 第 7～14 步，本機用 `--with-user-token` 與 wrangler 登入；封面只用實拍、找不到就記「上傳停放」；上傳後合併 `origin/main`、測試通過才推 `main`（網站靠推 `main` 重建）。每輪開始先合併 `origin/main` 拿新規則。執行紀錄多「上傳」「上傳停放」兩張表。
- `AGENTS.md` 新增一段記錄這個決定。
- 待補內連改成連目標已上線的也登記（`pendingLinksFromOutline`）：積壓或同批上線的稿子，連結句可能還是純文字，補內連時已有連結的會標記已補。這就是渡輪頁漏掉「稚內交通」的原因。
- 試跑一篇：`wakkanai-weather` 照新流程上線並開放索引（封面：Ryo FUKAsawa 拍的稚內中央雪景，維基共享資源 CC BY 2.0）；D1 登記生產狀態、2 條待補內連（到 `wakkanai`、`cape-soya`）、事實同步。
- 合併 `auto/wakkanai-writing` 進來（禮文島主頁採用自動寫作的新版）。

### 尚未完成

- 大綱外的連結句（作者自己加、只記在研究記錄「待補內連」表的）不會自動登記。
- 文內圖還沒有上傳工具。

### 唯一下一步

- 看下一輪（台北 01:42）的執行紀錄，確認寫作後上傳 2 篇、`main` 有推上去、網址是 200。

## 2026-10-25 Claude Code（地端）：週末加量

- 10/24 晚上一度加了「到 10/26 每天 8 篇、週額度門檻 90%、多跑 3 輪」；新增排定工作被權限擋下後，Claude Code 誤會成不加量而撤回。Darren 隨即更正：要把週額度用完。改成直接修改原本的排定工作，每天 8 輪（多 06:42、17:42、22:42），上限 8 篇、週額度 95% 略過（10/25 Darren 從 90% 改 95%），到 10/26 22:00 為止；之後多出的三輪自己結束，排定工作時間表要由人工 session 改回 `42 1,4,10,13,20 * * *`。
- 唯一下一步（Darren 10/25）：讓加量跑一整天（10/25），之後評估能不能再多。看執行紀錄的每輪用時、每篇用掉的 5 小時與每週額度、上傳成功與失敗、有沒有因執行鎖或額度略過的輪次，再決定要不要加輪數或一輪寫兩篇。

## 2026-10-25 Claude Code（地端）：補上線上缺的內連、上線當下就接內連

### Darren 的要求

- 文章的站內內連沒做好。先補線上缺的，再把流程改成上線當下就加連結、補內連不再一輪只補 5 條。

### 查到的原因

- 線上 12 篇有 8 條大綱內連，目標頁已上線卻沒有連結；稚內主頁 10 條一條都沒有（7 個目標已上線）。
- 連結句在寫作時目標常常還沒上線，先寫成純文字。上線時流程只把它們登記成待補，不會當下接上已上線的目標；補內連一輪最多 5 條，而且寫在「兩篇上傳做完後」，稚內主頁最後上線，連出去的 7 條全部排隊。
- 渡輪頁 → 利尻島交通這條在大綱裡，但 D1 沒登記（10/21 早期上線的那批）。

### 已完成

- 12 篇已上線文章重新跑 `ops-links.mjs register`（重跑不重複），補登記漏掉的 3 條。
- Sanity 補上 8 條：稚內主頁 → 稚內交通、景點、美食、天氣、渡輪、宗谷岬；宗谷岬 → 稚內值得去嗎；渡輪 → 利尻島交通。CI 通過後 D1 標已補；渡輪與利尻島交通互連的 2 條線上原本就有，只標記。復原檔在 `.tmp/auto-publisher/link-recovery/`（不進 Git）。
- 新增 `scripts/link-at-publish.mjs`：定稿後、上 Sanity 前，把大綱裡目標已上線的連結句直接接上連結（可見文字不變，找不到句子的不擋）。`link-backfill.mjs` 新增 `linkOutlineSentencesAtPublish`、`isLinkInBody`。
- `ops-links.mjs register` 新增 `--body=<article.json>`：已經接好的連結直接登記成已補。
- 自動發布 Skill produce 第 10、13 步、backfill-links，與 `local-writer.md` 第 3、4 步配合修改；補內連取消一輪 5 條的上限，每輪都做（沒上傳也做）。
- 新增 2 項測試。

### 尚未完成

- 正文提到已上線頁面、但不是大綱連結句的地方（例如美食頁提到宗谷岬），目前不加連結。要不要加是寫作規則的決定，等 Darren 看過前後對照再定。
- 利尻島、禮文島主頁還沒上線，連到它們的連結等上線後由流程補。

### 唯一下一步

- 看下一輪本機自動寫作的紀錄，確認上傳的文章上線時就有內連、補內連沒有上限。

## 2026-10-25 Claude Code（地端）：稚內主頁先連到利尻島、禮文島 Hub

- Darren 決定：稚內主頁「利尻島值得去嗎」「禮文島值得去嗎」兩句，主頁還沒上線，先連到已開放索引的 Hub（`/places/rishiri-island/`、`/places/rebun-island/`）。主頁上線後掛成 Hub 入口文章，網址不變，連結不用再改。
- `studio/scripts/apply-pending-link.mjs` 新增 `--target-hub=<hub 文件 ID>`：改檢查 Hub 已開放索引、網址相符。
- Sanity 補上這 2 條，CI 通過，D1 標已補（link 22、23）；另外 2 條線上本來就連到 Hub 的（link 5 利尻島交通 → 利尻島、link 24 禮文島住宿 → 禮文島）一起標記。
- 目前稚內群已上線文章的大綱內連全部接上。
- 唯一下一步：看下一輪本機自動寫作的紀錄，確認上線時就有內連。

## 2026-10-25 Claude Code（地端）：文章品質比較與寫作前補研究

### Darren 的要求

- 「你的文章品質好像沒有第一篇寫的那麼好了」。找出差在哪、為什麼，提出改法；改法先給他看。

### 查到的原因

- 拿人工流程的渡輪、利尻島交通、稚內交通，跟本機自動寫作的稚內主頁、禮文島住宿、宗谷岬、禮文島健行比較。差在內容，不在口吻：本站獨有的資料與算好的取捨變少（禮文島住宿 9 家有 6 家價格欄是「訂房時用電話問」）、主頁變成轉介目錄、景點寫成百科條列、空泛提醒又出現。
- 原因：住宿、景點、主頁的資料本來就比交通少，觀光協會網站又連不上；自動流程規定「研究已做完、只能用事實表」，作者不能在動筆前補資料；驗收的及格線只到「讀者不會卡住」；10/24 起寫完直接上線。寫作規則 10/20 之後沒有改壞。

### 已決定與已完成

- Darren 同意：`content-automation/local-writer.md` 第 2 步加第 0 點「寫作前補研究」。研究者建研究記錄、逐條檢查 mustAnswer 與表格欄位、用官方來源補；補完判定 `thin`（有 mustAnswer 沒事實可答、表格過半格子沒事實、或本主題事實少於 15 筆）就停放，不上線。作者改成只用研究者建好的研究記錄，不能用「訂房時問」填滿整欄。
- 文章與已上線內容都沒動。

### 尚未完成

- 新步驟還沒實際跑過，每篇多用的額度（預估 3～5%）要看第一輪的紀錄。稚內群已全部寫完，下一次用到是停放文章重寫或下一群。
- 其他兩個改法沒做：讀者驗收加「跟範文比」的必修、主頁頁型減少轉介。已上線頁面要不要回頭修，等 Darren 決定。

### 唯一下一步

- 下一次自動寫作真的寫文章時，看研究記錄的「寫作前缺口檢查」與判定是否合理。

## 2026-10-25 Claude Code（地端）：寫作前補研究試跑與 3 處過時事實修正

### Darren 的要求

- 用子代理拿已寫好的文章試跑「寫作前補研究」，看會不會遇到同樣的問題；接著修正試跑找到的 3 處過時事實。

### 試跑結果

- 6 篇（禮文島住宿、利尻島住宿、稚內主頁、宗谷岬、禮文島美食、停放的稚內住宿）各補到 10～28 筆事實，每篇 20～40 分鐘。停放的稚內住宿補完可以寫，但大綱把ニューチコウ放錯區（在南稚內站旁），要先改大綱。
- 判定門檻要修：照字面，禮文島住宿與美食會放行（價格只有觀光協會一個來源），主頁反而會誤判 thin。建議每欄分開算空格、單一或連不上的來源算不夠、官方本來不公布的欄位不算分母、主頁不套 15 筆門檻、研究者也複查已有的營業期間。
- 結果與各篇細節在共用筆記資料夾 `pre-research-trial/`（不在 repo）。

### 已完成（修正過時事實）

- `rishiri-island-stay`（還沒上線）：アイランドインリシリ 2026/9/30 結束本年營業、2027/5/22 預定開幕（F190）；レラモシリ 10/15～12/20 休業（F191），從全年營業清單拿掉、加進冬季休館表。
- `cape-soya`、`cape-soya-transport`（已上線）：風車改成 2026 年 4 月停止運轉、5/1 開始拆除；改建是經營者方針、仍在檢討（F98、F108）。
- 三篇都重跑檢查、事實查核子代理只複查改過的句子（cape-soya 第一次寫「預計換成新的風車」判 incorrect，改句後 verified）、`review.md` 換新 SHA、`local-article-gates.mjs` 都是 `gates_clear`。
- 新增 `studio/scripts/replace-article-paragraphs.mjs`（只換已上線文章指定的段落，不動索引狀態與相關文章，寫入前存復原檔）與 `scripts/replace-paragraphs.mjs`、`tests/replace-paragraphs.test.ts`。Sanity 兩篇已寫入並驗證；production CI 通過。

### 尚未完成

- 補研究門檻照試跑結果修改（要 Darren 決定）。
- 試跑找到但還沒處理的：流冰館營業時間兩個官方頁不一致、柏屋的到着証明書是付費、禮文飯店是否仍只收現金、ちどり菜單說過頭、稚內住宿大綱ニューチコウ的分區；新事實與更正待同步回地點事實表與 D1。

### 唯一下一步

- Darren 決定要不要照試跑結果修補研究的門檻。

## 2026-10-25 Claude Code（地端）：補研究的判定門檻照試跑結果修訂

- Darren 同意照 6 篇試跑結果修改 `content-automation/local-writer.md` 第 2 步第 0 點：
  - 什麼算夠：會變的資料只有一個打不開的來源算不夠；事實表已有的營業期間、休業、價格要重開官網核對；本主題事實不算通用句、影片線索與重複；官方本來不公布的欄位不放進表格、不算分母。
  - 判定：表格每欄分開算，頁型必備欄有一欄不到一半就 `thin`，非必備欄不到一半整欄拿掉；同頁 3 個以上 H3 只有一兩筆事實就 `thin`，不到 3 個記「大綱待調整」照寫；地點主頁不套 15 筆，改看排幾天、幾月、旅客類型排法、當天來回比較；大綱寫錯事實判 `outline-error` 停放。
  - 操作：住宿頁 45 分鐘、其他 30 分鐘；找官網的方法；可以在 Trip.com、Agoda 搜尋旅館名稱、在官方訂房系統選日期看價格（不輸入個資、不送出），固定查下一年 7 月第二個週三 1 晚 2 人；瀏覽器開自己的分頁。
- 影響：利尻島住宿、禮文島美食這類頁會更常停放，停放時附缺什麼。
- 唯一下一步：下一次自動寫作真的寫文章時，看缺口檢查與判定是否照新規則。

## 2026-10-25 Claude Code（地端）：規則總覽

- Darren：「把現在所有的規則整理出來，現在太多規則了。」新增 `RULES_OVERVIEW.md`：13 節白話總覽，只列現在有效的規則，每節附依據檔案；最後一節列待決定事項（住宿頁不寫價格與含餐、美食頁放官網連結、已找到未修的錯誤）。
- 同時記下 Darren 的決定：臨時維修不寫進文章，渡輪頁不改。
- 19 篇用新規則檢查的結果與 6 篇的連結資料在共用筆記資料夾 `recheck-2026-10-25/`、`links-2026-10-25/`（不在 repo）。
- 唯一下一步：Darren 確認住宿頁不寫價格與含餐的做法，再照它改規則與 6 篇文章。

## 2026-10-26 Claude Code（地端）：持續寫作一整天，稚內群全部上線、旭川・大雪群上線 6 篇

Darren：「還剩很多TOKEN 今天先一直寫直到把TOKEN 用完」。寫到 Claude 每週額度用完（10/27 凌晨）為止。

### 已決定（Darren 2026-10-26）

- 住宿頁不寫價格（寫進 AGENTS.md、RULES_OVERVIEW.md、local-writer.md、page-types.md）。
- 稚內群後的下一群（旭川・大雪群）大綱通過檢查就直接寫，不等 3 天默許，只限這一次。

### 已完成

- 稚內群 26 頁全部上線：今天上線 wakkanai-festival、rishiri-island-festival、rebun-island、rebun-island-transport、wakkanai-stay（照不寫價格重寫）。
- 旭川・大雪群大綱（`content-planning/hokkaido/hokkaido-asahikawa-outline.json`，21 頁）與 article-queue 建好；上線 6 篇並開放收錄：asahikawa-transport、sounkyo-transport、asahidake-transport、asahiyama-zoo、asahikawa-stay、asahidake-ropeway，另建 3 個 Hub（旭川、層雲峽、旭岳）。
- 驗收通過、還沒上線 4 篇：sounkyo-festival、sounkyo-weather、asahikawa-sights、asahidake-hiking（都 gates_clear、已 commit）。上傳代理已開始第二批（四篇的 manifest／sanity-sync 已產生、還沒 commit），被額度打斷。
- 排定工作 `japan-travel-daily-writer` 時間表照 AGENTS.md 改回 `42 1,4,10,13,20 * * *`（週末加量結束）。

### 尚未完成（都停在中途，脈絡在各資料夾）

- asahikawa-food：讀者最終剩 1 條（南永山「第3站」要改成「過了新旭川的下一站」），事實查核第 2 輪做到一半。
- asahikawa-weather：作者驗收後第 1 輪做到一半；要新增一條連到旭川交通的內連句進大綱。
- sounkyo-stay：作者驗收後第 1 輪剛開始（原作者找不到，換新作者）。
- sounkyo-sights：事實查核做到一半；讀者第一階段必修 4。
- asahidake-stay：意義比對做到一半。
- asahidake-or-sounkyo：標題檢查、讀者第一階段完成（必修 4），事實查核沒交回結果，要重派。
- sounkyo-hiking：事實查核做完後沒有接續，要從讀者第二階段接。
- 還沒開始：主頁 asahikawa、sounkyo、asahidake、higashikawa（最後寫）。
- 已上線的 wakkanai-stay：事實查核發現平台現況與表格不符（ホテル美雪 Agoda 可訂；casa hotel 與ホテルめぐま的 Trip.com 目前不接受預訂），要走修正流程。
- 大綱摘要寫進規劃總表與日曆提醒、下一群（富良野・美瑛）研究、各篇新事實同步回地點事實表與 D1、local-run-log 上傳表補今天的上傳。

### 阻礙

- Claude 每週額度用完，台北 10/27 22:00 重置。

### 唯一下一步

- 額度重置後說「繼續」：先讓上傳代理把 4 篇已驗收的文章傳完，再把上面停在中途的各篇接著做完。

## 2026-10-27 Claude Code（地端）：旭川・大雪群做一半的 7 篇做完並上線

### 已決定

- Darren 要求把做一半的都做完（2026-10-27）。
- asahidake-or-sounkyo 作者問推算時刻要不要留：保留「照約7小時，6:45出發約13:45到姿見」「最晚約8:45從七合目出發」，因為兩個都附上依據的官方時間，並寫明照8～9小時估多半趕不上與備案（協調者決定）。
- 標題與內連句避開「……的話」：asahidake-or-sounkyo H3 改「旭岳和層雲峽只去一個選哪個？」、sounkyo-hiking 內連句改「當天要搭巴士回旭川，下山時間得對上末班車，班次見層雲峽交通。」

### 已完成

- 上線並開放收錄 11 篇（D1 都是 published，封面都是維基共享資源實拍，紀錄見 `content-automation/local-run-log.md` 上傳表）：
  - 第二批：sounkyo-festival、sounkyo-weather、asahikawa-sights、asahidake-hiking。
  - 第三批：asahikawa-food、asahikawa-weather、sounkyo-stay、sounkyo-hiking、sounkyo-sights、asahidake-stay、asahidake-or-sounkyo。
- 7 篇的驗收紀錄在各自的 `review.md`，都是 `ready_for_user_preview`、gates_clear。協調者收斂時直接改的小地方都記在 review.md 備註（每次都由查核者用雜湊比對確認只差那幾處）。
- 上線時接上與補上的內連共 16 條；兩條因錨文字在同段重複標成 skip（asahikawa-sights→旭山動物園、asahikawa-weather→旭山動物園）。
- 大綱同步：各篇改過的標題、內連 section，新增 4 條內連句（asahikawa-weather→asahikawa-transport、sounkyo-hiking→sounkyo-transport、asahidake-stay→asahidake-ropeway，及先前的 asahikawa-sights→asahikawa-transport）。
- 旭川・大雪群 21 頁：已上線 17 篇＋3 個 Hub。

### 尚未完成

- 主頁 asahikawa、sounkyo、asahidake、higashikawa 還沒寫（照規劃最後寫）。
- 已上線的 wakkanai-stay：ホテル美雪 Agoda 可訂；casa hotel 與ホテルめぐま的 Trip.com 目前不接受預訂，要走修正流程。
- 各篇新事實同步回地點事實表（各 review.md「留給之後的事」列了編號）；規劃總表與日曆提醒；下一群（富良野・美瑛）研究。
- 事實查核者讀不到黑岳纜車夏季時間的經營者存檔（web.archive.org 有機器人檢查，沒有繞過；瀏覽器那次被拒絕後就沒再用），asahidake-or-sounkyo 引用 sounkyo-hiking 已查核的同一筆事實。

### 阻礙

- 無。

### 唯一下一步

- 寫旭川・大雪群的 4 篇地點主頁（asahikawa、sounkyo、asahidake，最後 higashikawa）。

## 2026-10-27 Claude Code（地端）：旭川・大雪群 4 篇地點主頁上線，整群 21 頁完成

### 已決定

- Darren 要求接著寫 4 篇地點主頁（2026-10-27）。
- 東川町大綱「依旅客類型」原本沒有 H3，照研究者建議在寫作前加 4 個（不開車從旭川站去半天、從旭川機場往旭岳中途在東川停、自駕往旭岳順路停、帶小孩）。
- 東川町與旭岳主頁沒有（或少有）面向頁，景點、美食、冬季、天人峽等由主頁負責，篇幅比一般主頁長，不硬刪只出現一次的事實。
- 旭川主頁標題檢查建議把「幾月去旭川」改成「旭川各月的天氣與活動」，協調者改成「旭川幾月去？」，保留讀者搜尋的問法。
- 東川 Hub 名稱與 `content-planning/places.json` 不一致（「東川町」對「東川」）導致全站建置失敗：改 Hub 這邊為「東川」（Sanity 與 `article-queue.json`），因為改地點清單會讓各 H2 都得帶「東川町」。Hub 介紹文「熱門麵包店常常過中午就賣完」照查核改成「有的」。

### 已完成

- 上線並開放收錄 4 篇地點主頁，各自掛成地點 Hub 的入口文章：
  - sounkyo（封面 層雲峡温泉 - panoramio.jpg，Toshihiro Matsui，CC BY-SA 3.0）
  - asahikawa（Asahikawa cityscape seen from Asahikawa Grand Hotel，Yuichi Kosio，CC BY 2.0）
  - asahidake（姿見ノ池からの旭岳２.jpg，Koda6029，CC BY-SA 4.0）
  - higashikawa（Michinoeki Higashikawa 「Michikusakan」 Appearance.jpg，Mister0124，CC BY-SA 4.0）
- 4 個 Hub（層雲峽、旭川、旭岳、東川）都是 ready_indexable。新建東川 Hub。
- 事實查核最後一輪：sounkyo 113、asahikawa 116、asahidake 121、higashikawa 166 項全部 verified；讀者最終都 acceptable。驗收紀錄在各自 `review.md`。
- 上線時接上內連 24 條，補內連 19 條（層雲峽那輪 6 條、後三篇那輪 13 條）。
- 大綱同步：各篇改過的標題與內連 section；sounkyo 新增 2 條內連句（→sounkyo-stay 冬天含晚餐、→sounkyo-transport 包車）。
- 旭川・大雪群 21 頁全部上線，另有 4 個地點 Hub。網址都確認回 200、沒有 noindex。npm test 179 項全過，main 在 e0d61c2 之後。

### 尚未完成

- 11 條內連因錨文字在同一段重複被 skip（81、107、113、135、154、163、165、166、172、176 與上一輪的 136），其中 5 條指向東川町，要人工改句子後再接。
- 已上線 sounkyo-stay：ビアグリル・キャニオン寫「週三休、開到20:00」，店家官網是週二、週三公休、17:30～20:30，要走修正流程。
- 已上線 wakkanai-stay：訂房管道與現況不符（ホテル美雪 Agoda 可訂；casa hotel 與ホテルめぐま的 Trip.com 目前不接受預訂）。
- 4 篇主頁的新事實同步回地點事實表（各 review.md「留給之後的事」列了編號）；規劃總表與日曆提醒；下一群（富良野・美瑛）研究。

### 阻礙

- 無。

### 唯一下一步

- 修正已上線文章：sounkyo-stay 的餐廳公休與時間、wakkanai-stay 的訂房管道，並把 11 條被 skip 的內連改句子接上。

## 2026-10-27 Claude Code（地端）：兩篇已上線住宿頁修正、13 條略過的內連補上

### Darren 的要求

- 修正已上線的 sounkyo-stay 餐廳資料和 wakkanai-stay 訂房管道，並接上被跳過的內連。Darren 看過改法後同意寫進網站。

### 已完成

- 內連：`scripts/link-backfill.mjs` 改成在連結句裡找錨文字（同一句出現兩次取「見○○」那個），段落前面提到同一個地名不再略過；加測試。D1 裡 13 條略過的（81、105、107、113、118、135、136、154、163、165、166、172、176）全部補上、CI 通過、標成已補，對應的 13 筆例外標成 resolved。
- sounkyo-stay：ビアグリル・キャニオン照店家官網週二、週三公休、晚上 17:30～20:30；Taisetsu Bakery Café & Bar 兩個官網只到 18:00，冬天晚上剩 2 家；補居酒屋大雪茶屋（F308～F311）。查核子代理只複查改過的句子，89 項全部 verified。
- wakkanai-stay：ホテル美雪 Trip.com、Agoda 可訂（F422）；ペンション斗夢ソーヤ冬季休業到 2027 年 4 月下旬（F424）；1/20 查詢結果與グランド年末年始休館（F423、F411）。casa hotel、めぐま不用改：Trip.com「不接受預訂」會隨日期出現。查核子代理複查 104 項全部 verified。
- Sanity：`replace-article-paragraphs.mjs` 換 sounkyo-stay 2 段、wakkanai-stay 5 段，住宿表美雪那一格用一次性腳本改（用完刪除）；CI 通過。

### 尚未完成

- 兩篇網站上的資料來源清單沒有加新連結（清單是連結格式，替換工具不處理），只在 Git 稿子裡。
- 新事實同步回地點事實表與 D1；規劃總表與日曆提醒；下一群（富良野・美瑛）研究。

### 唯一下一步

- 下一群（富良野・美瑛）的研究與大綱。

## 2026-10-27 Claude Code（雲端）：文內照片上傳程式，利尻島交通試傳

- Darren 發現文章都只有封面。原因：網站與 Sanity 早就能顯示文內照片，但缺「下載、縮圖、插進正文指定段落」的程式，所以自動寫作規定只選封面。
- 新增：`scripts/inline-image-placement.mjs`（照片插在哪個標題下第幾段之後）、`scripts/prepare-inline-images.mjs`（`npm run image:prepare:inline`，下載並縮成 webp、記雜湊，只縮小不裁切）、`studio/scripts/publish-article-inline-images.mjs`（`npm run publish:article-inline-images`，預設預覽，`--apply` 上傳插入，`--remove --apply` 拿掉）、`tests/inline-image-placement.test.ts`。
- 圖片封包新增兩個欄位：`placement`（`heading` 標題全文、`afterBlocks` 第幾段之後）與文內照片的 `preparation`。利尻島交通三張（鴛泊渡輪站、利尻機場、自行車道）已加上，照片接在各節第一段之後。
- 預覽模式已對 Sanity 實跑通過，三個插入位置正確。
- 阻礙：維基共享資源對雲端機器的共用 IP 回 429，原圖下載不了，還沒真的上傳。已排 45 分鐘後重試一次；仍被擋就改在 Darren 電腦上跑。
- 尚未做：自動寫作加回選文內照片、已上線文章分批補照片。
- 10/27 18:22（台北）重試仍是 429，雲端不再重試。
- 唯一下一步：在 Darren 電腦的主資料夾（不是自動寫作的 worktree）開 Claude Code，說「把利尻島交通的三張文內照片傳上去」。要做的事：切到分支 `claude/upbeat-mayer-y94jl9`，`npm run image:prepare:inline -- content-production/rishiri-island-transport --download`，親自看三張圖，`cd studio` 後 `npm run publish:article-inline-images -- ../content-production/rishiri-island-transport` 預覽、確認後加 `--apply`；本機 build 看網頁，照 Git 規則合併到 `main` 讓網站重建。不滿意用 `--remove --apply` 拿掉。

## 2026-10-28 Claude Code（地端）：利尻島交通三張文內照片上線

### 已完成

- 在本機跑 `npm run image:prepare:inline -- content-production/rishiri-island-transport --download`，維基共享資源在本機可以直接下載，不用改 curl。三張縮成 webp：鴛泊渡輪站 1400×1050、利尻機場 1400×1050、自行車道 1600×1200。
- 親自看過三張圖。渡輪站與自行車道和圖片封包描述一致。機場那張放大原圖讀不到「利尻空港」字樣，畫面中間是航廈入口的白色雨棚，替代文字、`whyItFits`、`selectionNotes` 改成照實描述，`commercialReview.logos` 改成 none。
- `npm run publish:article-inline-images` 預覽三張都是 upload-and-insert、各在節內第一段之後；`--apply` 結果 `inline-images-published-and-verified`（文章版本 754kKp7BwnXUjLmPcSVlAo）。
- 本機 `npm run build`（e8ctf7ee／production）通過；電腦 1280 寬與手機 390 寬截圖，照片、圖說、署名連結都正常。Darren 看過截圖同意上線。

### 發現的問題（未處理）

- 手機寬度下利尻島交通頁可以整頁往右滑約 120px，原因是「延伸資料」清單裡的長網址不換行，跟照片無關，加照片前就有；有長網址的其他頁可能也一樣。修法是讓文章內連結可以斷行（例如 `overflow-wrap: anywhere`）。
- 文內照片的 `<img>` 直接用原尺寸網址，沒有像封面一樣給 srcset，手機會下載 1400～1600px 的圖。之後可以補。

### 測試與 Git

- 併入 `origin/main`（PROJECT_STATUS.md 兩邊都在檔尾追加，兩段都保留），`npm test` 184 項全過，合併推到 `main` 讓網站重建。分支 `claude/upbeat-mayer-y94jl9`。

### 唯一下一步

- `content-automation/local-writer.md` 第 5 步加回選文內照片（照片插在指定段落、上傳用 `publish:article-inline-images`），然後分批替已上線的景點頁補照片。

## 2026-10-28 Claude Code（地端）：手機上長網址撐開頁面修正

- 問題：「延伸資料」與「資料來源」清單裡的長網址不換行，手機（390 寬）上利尻島交通頁撐到 511、稚內交通頁撐到 624，整頁可以往右滑。有些網址是純文字、不是連結。
- 修正：`src/styles/global.css` 讓文章內的清單項目與連結在放不下時可以斷行（`overflow-wrap: anywhere`）。表格不受影響，表格本來就是左右捲動。
- 驗證：本機 build 通過；用 390 寬逐頁檢查 54 頁，撐開的頁從 2 頁變 0 頁；截圖確認延伸資料的網址在手機上正常斷行。`npm test` 184 項全過，推到 `main`。分支 `claude/mobile-long-url-wrap`。
- 唯一下一步：同上一段，`content-automation/local-writer.md` 第 5 步加回選文內照片，再分批替已上線的景點頁補照片。

## 2026-10-28 Claude Code（雲端）：文章日文太多，規則與檢查補上，稚內美食改一篇樣本

### Darren 的要求

- 「現在的問題是太多日文了」。

### 找到的原因

- 寫作規則本來就要求「中文譯名（日文原名）、之後只寫中文」，但沒有程式檢查；口吻檢查又把括號限制在每千字1個，作者把店名寫成括號就超標，直接寫日文反而通過。結果店名、旅館名、菜名、列車與船名常整個用日文寫。
- 用新檢查量現有 45 篇：只有 1 篇（利尻島天氣）沒有括號外的日文，合計約 1,200 處；最多的是東川町、旭川景點、旭川美食、稚內美食、利尻島住宿（50～90 處）。

### 已完成

- `check-voice.mjs` 新增日文檢查：正文、標題、表格、條列、延伸資料裡括號外的假名與日本字形漢字（稚内、観光、黒岳）都擋。可以留日文的地方：括號裡的原名、「」裡的畫面按鈕與招牌字、表頭含「日文」「畫面」「按鈕」「站牌」的欄、基本資訊欄的「日文名」列、資料來源。「」裡的日文超過 8 處只提醒。放日文原名的括號不再算進括號上限。加 2 項測試，範例檔兩部電影名一起改。
- 寫作指南加第15條「日文只放在括號與「」裡」，第8、12條同步；`japanese-sources.md` 寫明中文寫法的找法（官方繁中名→官方英文名→漢字轉繁體→一般名詞意譯→沒有漢字的用羅馬拼音）；`local-writer.md` 第 2 步提醒讀第15條。
- 樣本：`content-production/wakkanai-food` 全篇改成中文寫法（拉麵大王本店、Uroko亭、Hiiragi軒、Teppen食堂、KITAcolor 等），事實編號與內容不變；3 個 H3 標題改中文，大綱與 `heading-review.json` 同步；`fact_tags.py`、`check-voice.mjs --final`、`audit_answer_first.py`、`heading_review.py`、`planning:check` 都通過。譯名表加 26 筆。
- 改完的稿子只在 Git，還沒寫進網站（Sanity）。

### 影響

- 規則併到 `main` 後，本機自動寫作新寫的文章會照第15條寫；已寫好、還沒上線的文章若有括號外的日文，定稿檢查會擋下，要改完才會上傳。

### 測試與 Git

- `npm test` 186 項中 185 項通過；沒過的是 D1 連線方式那一項，乾淨的 `main` 在這台雲端機器上也一樣失敗（環境變數造成），跟這次修改無關。分支 `claude/loving-mccarthy-re4dz5`。

### 唯一下一步

- Darren 看稚內美食樣本（`content-production/wakkanai-food/reader-preview.md`），同意寫法後把樣本寫進網站，再分批改其他 44 篇（日文最多的先改）。

## 2026-10-28 Claude Code（雲端）：45 篇已上線文章改成中文寫法，全部寫進網站

### Darren 的要求

- 「羅馬拼音可以，寫進網站並改其他篇」。

### 已完成

- 稚內美食樣本與另外 44 篇（稚內 9、利尻 8、禮文 6、旭川 8、旭岳 6、層雲峽 7）全部改成中文寫法並寫進 Sanity。每篇都通過 `scripts/check-text-revision.mjs`：事實編號、數字、段落與表格結構、H1、資料來源都沒變，且通過 `check-voice.mjs --final`。
- 寫完後逐篇比對：Sanity 上 45 篇正文的每一段都和 Git 的 `reader-preview.md` 一致；括號外還有日文的只剩「日文名」列、「畫面上的日文」對照表這些規則允許的表格格子。
- 新工具：`scripts/revise-body-text.mjs`＋`studio/scripts/revise-article-text.mjs`（只改有變的字，連結、文內照片、索引狀態不動，表格只換有變的格子；寫入前存復原檔）；`scripts/check-text-revision.mjs`（修訂安全檢查）；測試 `tests/revise-body-text.test.ts`。
- 兩篇 H1 與 SEO 標題的日文改掉：旭岳纜車與姿見池、旭岳交通的 Ideyu號。另有十多篇的 SEO 描述與摘要一起改。
- 譯名表從 80 筆增加到約 560 筆；大綱的標題、連結句與 `heading-review.json` 同步。
- `check-voice.mjs` 修正兩處誤判：「・」「ー」單獨出現不算日文，「釣」不算日本字形。
- 層雲峽天氣頁有一處 Git 稿子比網站舊（「1 月」多一個空格），已改回並重寫網站。

### 主要的寫法（細節在譯名表）

- 列車用 JR 北海道英文名：特急Lilac號、特急Kamui號、特急Sarobetsu號、特急Okhotsk號；巴士 Ideyu號、Taisetsu Liner、稚內號；訂票網站 Hassha Orai Net；船 Amapola宗谷號等。
- 有官方英文名的飯店用英文名（Hotel Miyuki、Dormy Inn），沒有漢字的店名用羅馬拼音（Uroko亭、Tomochan食堂），一般名詞意譯（ペンション→民宿、ロープウェイ→纜車）。
- 電影片名沒查到台灣片名的，只放在括號裡。

### 還不確定的譯名（之後重查時可以改）

- 自己意譯、沒有官方中文的：雪光動物園、款待券（おもてなし券）、北之住設計社、旭川觀光會議協會、禮文導覽服務等；羅馬拼音的店名少數讀音不確定（Ishido計程車、武Chan壽司）。
- 已知的另一件事（這次沒動）：禮文島住宿頁仍寫價格，和 10/26「住宿頁不寫價格」不一致，要另外處理。

### 測試與 Git

- `npm test` 192 項中 191 項通過，沒過的仍是 D1 連線方式那一項（雲端機器環境造成，乾淨的 main 也一樣）；`planning:check`、`queue:validate` 通過。已合併推到 `main` 讓網站重建。

### 唯一下一步

- Darren 打開幾篇上線的文章（例如旭川景點、稚內住宿）看讀起來順不順；有想改的寫法告訴 Claude Code，改譯名表後用 `revise-article-text.mjs` 一起改。

## 2026-10-28 Claude Code（雲端）：禮文島住宿頁拿掉價格

- Darren：「把禮文島住宿頁的價格拿掉」（照 10/26「住宿頁不寫價格」）。
- `rebun-island-stay`：H1 與 SEO 標題的「價格」改成「訂房管道」；H2「禮文島住宿一覽與價格」改成「禮文島住宿一覽」；兩個住宿表拿掉「價格」欄；開頭、民宿Hana心、星觀莊、民宿須古頓岬、冬季段落的住宿費改成含餐方案與「價格看官網或訂房網站」；SEO 描述與摘要同步。巴士票價、電動自行車租金、只收日圓現金照留（不是房價）。
- 改過的句子對照研究紀錄的 F50～F57、F496、F497、F500 確認；`fact_tags.py`、`check-voice.mjs --final`、`audit_answer_first.py`、`heading_review.py`、`planning:check` 都通過。大綱的 H1、標題與 mustAnswer（「9 家訂房管道與聯絡方式」）同步。
- 已用 `revise-article-text.mjs` 寫進 Sanity（網址不變、維持開放收錄），合併推到 `main` 讓網站重建。
- 其他住宿頁檢查過：旭川、稚內、層雲峽住宿頁的金額是住宿稅、動物園門票、接駁車費，沒有房價。

## 2026-10-28 Claude Code（地端）：自動寫作加回文內照片，已上線頁補照片第 1 批

### 已完成

- 自動寫作每篇上傳時也選文內照片：`content-automation/local-writer.md` 第 5 步（選圖、`image:prepare:inline`、親自看每一張、`publish:article-inline-images` 預覽後 `--apply`、續做時補傳、失敗就拿掉不擋上線）、「不做的事」、執行紀錄欄位；自動發布 Skill produce 第 8、10 步；選圖 Skill `SKILL.md` 與 `references/image-packet.md` 新增「文內照片的位置與準備」（橫式、畫面清楚、一篇最多 4 張、一節最多 1 張）；`RULES_OVERVIEW.md` 第 7 節；`AGENTS.md` 新增段落。找不到合格文內照片不停放。
- 補照片第 1 批（三島景點頁），子代理選圖、我逐張看過後上傳，三頁都是 `inline-images-published-and-verified`：
  - 稚內景點 2 張：野寒布岬燈塔、野寒布寒流水族館。開基百年紀念塔那張天色暗、雜訊多又是直式，拿掉；冰雪之門是雕塑，日本沒有雕塑的全景自由，維基共享資源沒有可用照片；北防波堤穹頂已是封面。
  - 禮文島景點 4 張：地藏岩、桃岩、北方金絲雀公園電影校舍、須古頓岬與海馬島。澄海岬已是封面。
  - 利尻島景點 4 張：Otatomari 沼（Pixabay，網頁只有上傳年份，圖說不寫年份）、仙法志御崎公園熔岩礁、北之嚴島辯天宮、Peshi 岬。姬沼已是封面；人面岩、寢熊岩找不到可用照片。
- 本機 build 通過，手機 390 寬截圖確認照片、圖說、署名正常，54 頁都沒有撐開。

### 補照片的批次（之後照這個順序）

- 第 2 批：旭川・大雪群景點類，`asahikawa-sights`、`sounkyo-sights`、`asahiyama-zoo`、`asahidake-ropeway`，加上 `cape-soya`。
- 第 3 批：交通頁的渡輪站、機場、車站，`wakkanai-ferry`、`wakkanai-transport`、`cape-soya-transport`、`rebun-island-transport`、`asahikawa-transport`、`asahidake-transport`、`sounkyo-transport`。
- 第 4 批：健行頁與地點主頁（`rebun-island-hiking`、`rishiri-island-hiking`、`sounkyo-hiking`、`asahidake-hiking` 與各地點主頁）。
- 住宿、美食、天氣、祭典頁不補（店家照片不用；天氣、祭典沒有要到現場認的地方）。

### 測試與 Git

- 併入 `origin/main`、`npm test` 通過後推到 `main`。分支 `claude/auto-inline-images`。推上 `main` 後，本機自動寫作下一輪合併 `origin/main` 就會照新規則選文內照片。

### 唯一下一步

- 補照片第 2 批（旭川・大雪群景點類與宗谷岬），做法同第 1 批。

## 2026-10-28 Claude Code（地端）：已上線頁補文內照片第 2 批

- 已完成：旭川景點、層雲峽景點、旭山動物園、旭岳纜車、宗谷岬五頁補了 12 張文內照片，全部用維基共享資源實拍，Sanity 上傳後驗證通過（`inline-images-published-and-verified`）。
  - 旭川景點 3 張：旭川站南側與北彩都花園、嵐山展望台看市區、神居古潭的石狩川。
  - 層雲峽景點 2 張：層雲峽遊客中心、大函柱狀節理。
  - 旭山動物園 2 張：企鵝散步、正門。
  - 旭岳纜車 2 張：姿見站與散策路、山麓站。
  - 宗谷岬 3 張：宗谷岬燈塔、宗谷丘陵、白色道路。
- 已決定：北極熊水中特寫看不出是旭山動物園，拿掉；動物園正門照片有一輛計程車車牌看得清楚，營業車風險低，保留。男山酒造（招牌是主體）、見本林與三浦綾子紀念文學館、紅葉谷、大雪森之花園、宗谷岬神社、旭岳高山植物找不到合格照片，不放。
- 測試：本機建置通過，`npm test` 192 項全過，五頁手機寬度 390 沒有撐開、照片都載入。
- 備註：維基共享資源對原檔下載常回 429（請求太多），要慢慢重試；User-Agent 只放網站網址，不放 email。
- 尚未完成：第 3 批（交通頁的渡輪站、機場、車站）、第 4 批（健行頁與地點主頁）。
- 唯一下一步：補照片第 3 批。

## 2026-10-28 Claude Code（地端）：已上線頁補文內照片第 3 批（交通頁）

- 已完成：六個交通頁補了 14 張文內照片，全部用維基共享資源實拍，Sanity 上傳後驗證通過（`inline-images-published-and-verified`）。
  - 稚內渡輪 3 張：稚內港渡輪站陸側正面、停在香深港的 Cypria宗谷號、香深港渡輪站碼頭側。
  - 稚內交通 3 張：駛進札幌站的特急宗谷號、稚內機場航廈、KITAcolor 1 樓的站前巴士總站。
  - 禮文島交通 1 張：香深港渡輪站陸側入口。
  - 旭川交通 3 張：旭川站月台的特急 Lilac 號與 Sarobetsu 號、北口站前廣場與 Bus Touch、Taisetsu Liner 車輛。
  - 旭岳交通 2 張：往旭岳的 66 號巴士、旭川機場航廈前車道。
  - 層雲峽交通 2 張：往層雲峽的道北巴士、JR 上川站入口。
- 已決定：宗谷岬交通不放（岬上的巴士站照片已是封面，燈塔、丘陵、白色道路已在宗谷岬景點頁）。往旭岳、層雲峽的巴士照片是 2011 年拍的，塗裝與行先牌對得上，圖說寫年份；計程車、巴士車牌屬營業車，保留。禮文島的巴士與站牌、旭岳溫泉站牌、上川森之露台、銀泉台、Sunrise號、渡輪客艙內部找不到合格照片，不放。
- 測試：本機建置通過，`npm test` 192 項全過，六頁手機寬度 390 沒有撐開、照片都載入。
- 尚未完成：第 4 批（健行頁與地點主頁）。
- 唯一下一步：補照片第 4 批（健行頁與地點主頁）。

## 2026-10-29 Claude Code（地端）：影片與 Instagram 嵌入上線，其餘頁面補照片

- Darren 2026-10-29：「把所有的圖片補齊吧，但你太多 wiki 的圖了，之前說放影片跟 IG 呢」。
- 已完成：網站加了嵌入區塊（Sanity `mediaEmbed`）。YouTube 先只顯示縮圖與播放鍵，讀者點了才載入 youtube-nocookie 播放器；Instagram 是卡片加「載入貼文」按鈕。紀錄在 `images/embed-plan.json`，上傳用 `studio` 的 `npm run publish:article-embeds`。測試 `tests/media-embeds.test.ts`。
- 已完成：19 頁補了 41 張文內照片，36 頁放了 61 支 YouTube 影片，Sanity 上傳後都驗證通過。照片來源：
  - 官方 20 張：禮文町觀光照片庫 7 張（商用、加工都可以，不用署名）；上川總合振興局「VIEW OF KAMIKAWA」8 張（CC BY）；旭川市照片庫 5 張（宣傳旭川的用途可以商用，不用申請與署名）。
  - Pixabay 1 張、維基共享資源 20 張。稚內市網站禁止轉載，利尻島各網站沒有轉載條件，環境省的照片都不到 1200 px，這幾區只好用維基。
- 已決定：
  - 照片來源順序改成官方、免費圖庫、維基共享資源。
  - 利尻島美食頁的海膽丼照片檔名是店名，拿掉。
  - 旭山動物園「雪光動物園」影片只有標題能對題，拿掉。
  - 東川封面未選用的備選 `cover-02` 商業風險中等，拿掉（原本驗證就不過）。
  - 住宿頁照舊不放照片與嵌入。
- Instagram 這次沒有放。官方帳號的貼文代碼要登入 Instagram 才查得到，工具查不到，就沒辦法確認貼文對題。
- 待 Darren 決定：上川總合振興局的照片庫請使用者事後用表單回報用了哪幾張（不是事前申請，不回報也能用）。要不要回報、用誰的名義，由 Darren 決定。
- 測試：本機建置通過，`npm test` 199 項全過；46 頁手機寬度 390 都沒有撐開，照片與影片縮圖都載入。
- 唯一下一步：觀察自動寫作下一輪是否照新規則選官方照片與嵌入。

## 2026-10-29 Claude Code（地端）：上川總合振興局照片使用回報已送出

- Darren 同意後，用上川總合振興局地域政策課的問卷表單送出「VIEW OF KAMIKAWA」使用回報：名字「繞路筆記編輯部」、信箱 `contact@offpathnotes.com`、類別「その他」，內容列出用了的 8 張照片編號（133650、133530、133584、133317、133653、133296、132314、132007）、7 個刊登頁網址、所在地台灣，並註明不需回信。網站顯示「お問合わせを受け付けました」。住址、電話、年齡、職業都沒填。
- 之後再用這個照片庫的新照片時，同樣用表單回報新增的編號。
- 唯一下一步：觀察自動寫作下一輪是否照新規則選官方照片與嵌入。

## 2026-10-29 Claude Code（地端）：日式用詞改成台灣說法

- Darren 指出宗谷岬主頁「經營者的方針是換成新的風車，目前還在檢討」的「檢討」不是台灣用語。改成「經營者打算換成新的風車，目前還在評估」。
- 全站掃過，另外三頁有「運賃箱」「新運賃表」：東川、禮文島交通、利尻島交通改成「投幣箱」「新車資表」。四頁都用 `revise-article-text.mjs` 改 Sanity，寫入後驗證通過。
- `check-voice.mjs` 加 `JAPANESE_STYLE_WORDS`（檢討、運休、欠航、運賃、料金、割引、片道、往復、見學、混雜、最寄、入場料），括號、「」與資料來源以外出現就擋；`tests/check-voice.test.ts` 加測試。寫作 Skill 第15條、`RULES_OVERVIEW.md`、`AGENTS.md` 同步。
- 唯一下一步：觀察自動寫作下一輪是否照新規則選官方照片與嵌入、不再出現日式用詞。

## 2026-10-29 Claude Code：五篇加官方 Instagram 貼文

- Darren 問 IG 能不能幫忙找。用 Darren 已登入的 Chrome 一般瀏覽官方帳號（只讀，不按讚不追蹤），帳號從官網連結或貼文標記確認是官方。
- 放上的五則（都在 2026 年內、畫面與說明和正文對得上）：旭山動物園「夜之動物園」公告（asahiyamazoo1）、層雲峽三段紅葉（sounkyo_onsen）、禮文敦盛草開花（rebun_island_kanko）、禮文島花期介紹與利尻山登頂（hokkaido_soya，宗谷總合振興局）。紀錄在各篇 `images/embed-plan.json`。
- 找過但沒用：東川町（多是町民活動公告）、旭岳纜車（說明只有 hashtag，對不上段落）。利尻兩町、稚內市觀光協會找不到官方帳號。可用的官方帳號還有 heartlandferry（渡輪）、goodday_hokkaido（北海道觀光機構），之後自動寫作可以從這些帳號找。
- 發現：Heartland 渡輪公告 Boreas宗谷號 2026-10-31 退役，稚內渡輪頁船艙表仍列這艘船，待修正。

## 2026-10-29 Claude Code：Gemini 潤稿測試（宗谷岬頁）

- 已完成：用內建瀏覽器開 Gemini（Darren 登入，模型 3.1 Pro），把宗谷岬上線版正文加上潤稿規則精簡版送進去，取回結果做逐段並排比較。紀錄在 `content-experiments/gemini-polish-test-2026-10-29/`（`README.md`、並排頁 `compare.html`）。
- 結果：60 段改 26 段，數字、標題、表格、內連句都沒動，`check-polish`、`check-voice --final` 都過；但有 5 段意思被改（拿掉觀光手冊依據並加「大約」兩處、四極證明書寫成在流冰館拿、「要出示證件」變「出示就可以了」、白色道路「要從宗谷岬進去」拿掉「要」），「的話」從 0 次變 12 次。改得好的只有 2 段。
- 已決定（建議，待 Darren 確認）：不改用 Gemini 潤稿；不管用哪個模型，意義比對都不能省。
- 限制：只測一篇已潤過的稿，判定沒有另找盲測評審。
- 上線文章沒有改動。
- 唯一下一步：觀察自動寫作下一輪是否照新規則選官方照片與嵌入、不再出現日式用詞。
- 2026-10-29 修正：Darren 指出判成「變難讀」的段落其實比較好讀（少逗號、修飾語收到名詞前面）。重看後改成：意思被改 5 段、差不多 14 段、改得好 7 段。結論改成「Gemini 讀起來比上線版順，但有 5 處改掉意思，不能直接用，潤完一定要接意義比對」；要不要改流程由 Darren 決定。

## 2026-10-30 Claude Code：三種潤稿做法比較

- 已完成：三篇潤稿前內容稿（旭川交通、禮文島景點、利尻島住宿）各做三版，A 現行流程、B Opus 看範例、C Gemini 3.1 Pro，B、C 過修飾詞檢查與意義比對修正後，兩位評審盲測。結果與檔案在 `content-experiments/polish-compare-2026-10-30/README.md`。
- 結果：現行流程三篇都排第一（好讀 81.7、像AI 29.7）；Gemini 意思被改最多（兩篇各 12、13 處），還漏標題與半段；Opus 看範例很守事實，但讀起來輸給現行流程。
- 已決定：無（等 Darren 看結果）。潤稿流程與 Skill 都沒改。
- 新工具：`check-modifiers.mjs`（實驗資料夾內），適合當意義比對的線索，不適合擋發布。
- 唯一下一步：Darren 決定要不要把評審抓到的日文詞（2等艙、9合目、夏期、冬期、始發）加進 `check-voice.mjs`。
- Git：分支 `claude/gemini-editing-test-95cb32`，未合併 `main`。

## 2026-10-31 Claude Code：讀競品、先刪再調併進 main

- **已完成**：旭山動物園、層雲峽住宿、稚內美食三篇試跑「讀競品再寫」與「先刪再調」潤稿，Darren 看過三篇都認可。對照頁 `content-experiments/competitor-read-2026-10-30/view.html`。
- **已決定**：寫作前讀競品（只學順序）；官方普通事實直接寫、事實表不用每筆都寫；連結句不寫「見○○」；潤稿先刪讀者用不到的規格，再寫出句子之間的關係，不靠加句號也不併長句。網路上沒有處理中文逗號過多的現成套件，中英文去 AI 味 Skill 只借了「先刪再調」（deslop-zh）與「改完要像真人」（humanizer）的想法。
- **改的檔案**：寫作 Skill `writing-guide.md`、`competitor-reading.md`、`page-types.md`；潤稿 Skill `SKILL.md`、`agents/meaning-drift.md`、`scripts/check-polish.mjs`（`## 刪掉的事實`）；`content-automation/local-writer.md`；`RULES_OVERVIEW.md`；`AGENTS.md`。
- **自動寫作**：每輪開始會合併 `origin/main`，下一輪起就用新流程；排定工作本身沒動。
- **尚未完成**：三篇試跑稿還沒上線，要不要換掉上線版由 Darren 決定；試跑中新出現的名稱還沒加進 `glossary.json`。
- **唯一下一步**：看自動寫作下一輪的產出，確認新流程在排定工作裡照做。

## 2026-11-01 Claude Code：三篇重寫稿換上網站

- **已完成**：旭山動物園、層雲峽住宿、稚內美食三篇讀競品、先刪再調的重寫稿，照完整驗收（事實查核、讀者驗收兩階段、修改、複查、讀者最終判定）後換上網站，三篇 `review.md` 都是 `ready_for_user_preview`、`local-article-gates.mjs` 都是 `gates_clear`。
- **驗收抓到的事**：稚內美食的 Uroko亭、Hiiragi軒、Nagomi 營業時間與公休已和店家官網不同（舊研究用觀光協會 2022～2023 年特輯），生海膽丼最早 4 月起；旭山動物園的計程車概算已改成約 4,800 日圓、78 號冬季車資改成 840 日圓。這些錯誤舊版網頁上也有，這次一起更正。其餘多是潤稿拆句後條件或修飾詞跑掉（網路票主詞、「夏秋營業」、「搭車3天前」、「會更久」）。
- **新工具**：`studio/scripts/replace-article-body.mjs`（`npm run publish:article-body-replace`）整篇換已上線文章的正文，線上的文內照片、嵌入與站內連結搬到新正文同一個位置，索引狀態、封面、相關文章不動；先預覽、`--apply` 才寫入，寫入前存復原檔（用 `apply-pending-link.mjs --rollback` 回復）。純函式在 `scripts/replace-body.mjs`，測試 `tests/replace-body.test.ts`。
- **尚未完成**：三篇研究記錄的更正與新增事實（稚內美食 F135、F137、F204、F208；旭山動物園 F26、F153、F218～F221；層雲峽住宿 F280、F312、F313）要同步回地點事實表與 D1；Yukara、Ajina 等譯名待補進 `glossary.json`。
- **唯一下一步**：網站重建後打開三篇確認畫面正常（照片、影片、連結在對的位置）。

## 2026-11-02 Claude Code：已上線文章重寫一輪完成

- **已完成**：Darren 2026-11-01 要求把網站上還沒重寫的文章全部照新流程（重查會變資料、讀競品、先刪再調、意義比對、完整驗收）重寫一輪。42 篇裡：試跑 3 篇＋這輪 37 篇＝40 篇已換上網站，每篇 `review.md` 都是 `ready_for_user_preview`、`local-article-gates.mjs` 都是 `gates_clear`；2 篇維持線上版。流程說明在 `content-automation/rewrite-live.md`，進度表在 `content-automation/rewrite-live-progress.md`。
- **維持線上版的 2 篇**：
  - `wakkanai-ferry`：渡輪網路預約系統停機中（11 月上旬重開），重開後再重寫。
  - `rebun-island-food`：禮文島觀光協會網站（rebun-island.jp）打不開，拿掉只靠它的事實後只剩 14 筆，撐不起一頁。重寫稿放在 `content-production/rebun-island-food/rewrite-hold/`，研究記錄定 2026-12-02 重開；F541～F546 可以直接用。
- **這輪定下的做法（協調者決定，照用）**：
  - 官網打不開時，不太變的事實（地理、位置、名稱、步行時間）可以用網頁存檔核對；會變的（營業時間、期間、時刻、費用）要有現行官方來源（經營者或觀光協會轉貼的現行表也算），找不到就刪或改成到觀光案內所確認。
  - 正文不叫讀者去看打不開的網站（道北巴士、禮文島觀光協會、禮文步道官網）；延伸資料拿掉打不開的連結。禮文步道官網自己的 WordPress API 讀得到的現行公告算現行官方。
  - 每年固定的季節停駛照寫並標年份；只查到一季的公告（例如稚內號冬季夜班、黑岳纜車 11 月整備）只寫那一季、不寫「每年」。
  - 標題底下沒有照片或嵌入時，協調者可以改標題並同步大綱（這輪改了宗谷岬「宗谷丘陵的風車拆除」、層雲峽祭典「層雲峽冰瀑祭門票」）。
- **工具**：`scripts/replace-body.mjs` 支援改寫過的連結句（`link-sentences.json`）與同一目標兩個連結；新連結用 `studio/scripts/apply-pending-link.mjs` 補（在 Git Bash 跑要加 `MSYS_NO_PATHCONV=1`，不然路徑會被改掉）。這輪補了利尻山→利尻島住宿、旭川景點→旭川冬季祭典兩條。
- **尚未完成**：
  - 各篇研究記錄的更正與新增事實要同步回地點事實表與 D1（每篇 `review.md` 的「留給之後的事」都有列）；利尻島各頁 F185 之後的編號各頁不同，同步時要重新對號。
  - `rebun-island-food`、`wakkanai-ferry` 兩篇等來源恢復再重寫。
  - 道北巴士官網恢復後，旭川景點的 69 號上野農場線時刻、層雲峽各頁的時刻要重開原站核對。
  - 可規劃：北海道共用的冬天教學頁（室內穿法、防滑、結冰路面），研究者找不到官方來源，要不要做由 Darren 決定。
- **自動寫作**：排定工作照常跑，沒動。
- **唯一下一步**：網站重建後抽幾篇打開看（照片、影片、連結位置），確認換正文沒有跑版。

## 2026-11-02 Claude Code：文章研究記錄同步回地點事實表與 D1

- **已完成**：各篇 `reference-review.md` 的更正與新增事實同步回 8 個地點事實表（更正 363 筆、新增 855 筆、因撞號改新編號 238 筆），`npm run planning:check` 通過；`node scripts/ops-facts.mjs sync` 登記到 D1，`facts` 2,451 筆、`fact_usage` 1,496 筆。紀錄在 `content-automation/fact-sync-2026-11-02.md`。
- **做法**：新工具 `scripts/article-facts-diff.mjs`、`scripts/article-facts-merge.mjs`。各篇研究記錄的編號沒有改；地點表裡新增或改號的事實用 `articleRefs`（例如 `sounkyo-weather:F481`）記它在各篇的編號。
- **沒同步的 13 筆**：只有跨地點引用、沒有日文原文摘錄，或欄位不完整（多是禮文島美食停放稿），清單在紀錄檔。
- **之後**：D1 裡有 202 筆事實下次查核日在 11 月底前，自動寫作的重查流程會照到期清單處理。新文章寫完後，可以再跑一次這兩支工具同步。
- **唯一下一步**：看自動寫作下一輪是否正常讀到更新後的地點事實表。

## 2026-11-03 Claude Code：後台手動修改（分支 `claude/gallant-ptolemy-vrfqnz`）

- **起因**：Darren 覺得只靠 AI 寫的文章品質不夠，研究與大綱參考競品的方向可以留，想要一個能自己動手改文章的地方。
- **已完成**：
  - Sanity 後台改成給 Darren 用：繁體中文介面（`@sanity/locale-zh-hant`）；左邊清單分成「網站上的文章」（最近改過的在前）、「還沒開放搜尋的文章」、「後台改過、還沒同步回 Git」；文章「⋯」選單的「開啟預覽」打開網站上的那一頁（網址規則和網站一致，45 篇都對過）；查詢工具 Vision 只在本機開發時出現。`sanity build` 通過。
  - 手動修改的保護：在後台按「發布」自動記 `studioEditedAt`。`replace-article-body`、`revise-article-text`、`replace-article-paragraphs`、`link-bare-urls`、`publish-prepared-article --update-existing` 看到還沒同步的手動修改就停下來（`scripts/studio-edit-guard.mjs`）。自動寫作遇到時記進上傳停放（`local-writer.md`「失敗」）。
  - 抓回手動修改：`studio` 的 `npm run pull:studio-edits`，產生修改前後對照 `content-production/<文章>/studio-edits/<時間>/changes.md`；`--apply` 才寫回 `reader-preview.md`、`publication.json` 並記 `studioEditsSyncedAt`。後台正文轉回 Markdown 的工具 `scripts/portable-text-to-markdown.mjs`，用旭川美食線上版來回轉換，文字完全一致。
  - 線上後台網址代稱設成 `offpathnotes`（`studio/sanity.cli.ts`），還沒部署。
- **順便修的**：旭川美食、宗谷岬交通兩篇各有一張只有一欄的時刻表，網站顯示成一串「| 9:37 | |---|」。Git 稿件改成一句話列四個時間；`markdown-to-portable-text.mjs` 以後遇到單欄表格直接報錯。**線上版還沒改**，可以當 Darren 在後台的第一個練習，或由人工 session 用 `revise-article-text` 換上。
- **測試**：`npm test` 214 項通過（新增 `tests/portable-text-to-markdown.test.ts`、`tests/studio-edits.test.ts`）。
- **尚未完成**：
  - 線上後台要在 Darren 已登入 Sanity CLI 的電腦部署一次（`studio/` 裡 `npm install`、`npx sanity deploy`），雲端 session 沒有 Sanity 權限。
  - Sanity 沒有 Webhook 接 Cloudflare 重建，後台改完要等下一次推 `main` 網站才更新；要即時更新就得設定 Webhook（`DEPLOYMENT.md`）。
  - 主題中心（Hub）的手動修改還沒有保護。
- **唯一下一步**：在 Darren 的電腦（主資料夾）部署線上後台，登入後試改一篇。

### 2026-11-03 補充：後台預覽

- Darren 要先看後台長什麼樣子再決定。在雲端把後台建置起來、模擬登入，用線上真實文章截圖給 Darren 看（截圖沒有進 Git）。
- 預覽抓到並修好：左邊清單少了必要的 `id`，後台會顯示「讀取結構時遇到錯誤」；正文擠在欄位最下面的小框裡，改成文章分三個分頁、預設只顯示「標題與正文」；「開啟預覽」在這個 Sanity 版本沒出現，改成在「發布」旁加「在網站上看這篇」（`studio/lib/viewOnSiteAction.ts`）。
- 另外拿掉文章的「刪除」「複製」，網址代稱在有發布日期後鎖住，避免手動修改時誤動。
- 唯一下一步不變：在 Darren 的電腦合併分支並部署線上後台。

### 2026-11-03 補充：手動優化紀錄與成效

- Darren 要記錄哪幾篇在幾月幾號優化、優化幾次，才知道優化有沒有效。
- 已完成：後台每次按「發布」自動加一筆 `studioEditLog`（文章清單顯示「手動改過 N 次」，左邊多「手動優化過的文章」）；`pull:studio-edits --apply` 同時寫 `content-automation/manual-edits-log.json`；`npm run report:manual-edits`（`scripts/manual-edits.mjs`、`scripts/manual-edits-report.mjs`）產生 `content-automation/manual-edits-report.md`，次數照台北日期算（同一天按幾次發布算一次），成效比較第一次優化前後各 28 天，和同期沒優化的文章比。報表讀後台公開資料，不用權杖，雲端也能跑。
- `studio/package.json` 加 `"type": "module"`（Node 讀 `studio/lib/articleUrl.ts` 不再跳警告），`sanity build` 與 `sanity exec` 照常。
- 測試 217 項通過（新增 `tests/manual-edits.test.ts`）。
- 尚未完成：Search Console 每頁每天的資料還沒有自動取得的方法；Ahrefs 裡沒有本站專案。第一次優化後要滿 28 天才比得出來，不急。
- 唯一下一步不變：在 Darren 的電腦合併分支並部署線上後台。

### 2026-11-03 補充：每日優化提醒

- Darren 想要每天直接收到一篇還沒優化的文章。新增 `scripts/daily-optimize.mjs`、`scripts/daily-optimize-pick.mjs`（`npm run optimize:today`）與 `tests/daily-optimize.test.ts`：只讀後台公開資料，挑還沒手動優化的上線文章（住宿最前，其次交通、景點，同類越早上線越前），每天換下一篇；扣掉已優化的篇數，優化掉一篇後隔天不會跳過下一篇。訊息附網站連結、後台連結與逗號最多的三段。
- 後台的「面向」欄位 45 篇都沒填，頁型從網址代稱判斷（stay、transport、ferry、sights…），地點主頁排最後。
- 建立雲端排定工作「繞路筆記每日優化提醒」（`trig_015Yq9K6kSXsTH3RDzxjghvJ`），每天台北 08:47，每次開新 session、推播到 Darren 手機；唯讀。程式在 `main` 上找不到時改用本分支，所以合併後不用改排定工作。11/3 手動觸發一次測試。
- 測試 220 項通過。
- 後台還沒部署前，提醒裡的後台連結會打不開；網站連結正常。

### 2026-11-03 補充：後台的「今天優化哪篇」

- Darren 想在後台按一下就跳出一篇。後台新增第一頁「今天優化哪篇」（`studio/lib/optimizeTool.tsx`，打開後台先看到它）：顯示今天輪到的文章、為什麼是這篇、進度與逗號最多的三段；按「開始改這篇」直接打開編輯畫面，「在網站上看」開網站，「換一篇」看下一篇。挑選規則共用 `scripts/daily-optimize.mjs`，和每日推播同一篇。
- `studio/package.json` 加 `@sanity/ui`（原本就由 sanity 帶進來，現在寫明）。`sanity build` 通過；模擬登入實測三個按鈕都正常。
- 唯一下一步不變：在 Darren 的電腦合併分支並部署線上後台。

## 2026-11-03 Claude Code：在對話裡優化文章

- **起因**：Darren 在後台優化東川時，很多地方需要 Claude 幫忙（查事實、找連結、順句子），後台做不到。Darren 決定改成在 Claude Code 對話裡叫 Claude、挑一篇、在對話裡改 Markdown 稿。
- **已完成**：
  - 流程說明 `content-automation/chat-optimize.md`，`AGENTS.md`、`RULES_OVERVIEW.md` 加段落。口令「優化一篇」「繼續優化 <文章>」「上傳」。
  - `pull:studio-edits --draft`：抓後台還沒發布的草稿，`--apply` 只寫 Git，草稿版本記在 `content-production/<文章>/chat-optimize.json`。抓回時沒改的資料來源條目維持 Git 原本寫法（`keepGitSourceLines`，新測試）。
  - `replace-article-body.mjs --manual`：可以改標題、SEO 欄位照 `publication.json`；後台 `studioEditLog` 加一筆（新欄位 `source: chat`，後台顯示「在 Claude Code 對話裡改」），Git 的 `manual-edits-log.json` 加一筆；`--discard-draft` 確認草稿和抓進 Git 的版本一樣才清掉。
  - 東川：Darren 的後台草稿（標題＋12 段，到「搭 Ideyu 號／自行車」為止）已搬進 `content-production/higashikawa/reader-preview.md`，草稿還留在後台，線上版沒動。預覽上傳：7 個連結、照片、影片都搬得過去，`check-voice` 通過。
- **測試**：`npm test` 221 項通過（雲端機器先跑了根目錄 `npm ci`），`sanity build` 通過。
- **尚未完成**：
  - 東川有幾個錯字與建議（因次、的的、要會、「東川町市中心的有」、H2 只寫 JR 站但底下有機場的 H3、SEO 標題還是舊的）等 Darren 決定；之後從「東川町景點」那一節繼續優化。
  - 後台的新欄位要重新部署後台才會顯示中文名稱（在 Darren 電腦 `studio/` 跑 `npx sanity deploy`）；不部署也不影響使用。
- **唯一下一步**：Darren 決定東川那幾個錯字怎麼改，然後在對話裡繼續優化下一節。

## 2026-11-04 Claude Code：照 Darren 的語氣寫、東川整篇改完

- **已決定**：Darren 看過東川的試改後，決定之後的文章都照他的語氣寫（寫作 Skill `writing-guide.md` 第17條、`examples.md` 第6節，`AGENTS.md`、`RULES_OVERVIEW.md` 加段落；潤稿 Skill 不刪這些關係詞與提醒）。
- **已完成**：
  - 東川：Darren 同意的 7 處修改（錯字、H2 改成「如何從旭川到東川町？」、SEO 標題換成新標題）；從「在東川町內怎麼移動」到最後一節照新語氣改完，事實與數字沒動。「東川町有哪些景點？」的下一句改成直接列景點。`check-voice` 通過，上傳預覽 7 個連結、照片與影片都搬得過去。
  - 這些都只在 Git 的稿件，**網站還是舊版**；後台草稿還在，上傳時用 `--manual --discard-draft` 清掉。
- **上傳前要做**：`heading-review.json` 的標題紀錄還是舊標題（`heading_review.py` 會報「尚未套用」），上傳時一起更新；`draft-tagged.md` 之後再同步。
- **自動寫作**：規則併進 `main` 後，本機自動寫作下一輪合併 `main` 時才會讀到新規則。
- **唯一下一步**：Darren 看整篇東川，說「上傳」就換上網站。

## 2026-11-04 Claude Code：名字改成漢字與台灣慣用譯名、東川上線

- **東川上線**：對話優化版用 `replace-article-body.mjs --manual --discard-draft --apply` 換上網站（後台草稿清掉、優化紀錄來源記 chat），`heading-review.json` 同步新標題，網站已重建。
- **已決定**：Darren 2026-11-04：台灣人看漢字比看羅馬拼音好，名字順序改成官方中文或漢字 → 假名是一般日文詞寫漢字 → 台灣慣用譯名 → 才用英文或羅馬拼音；人名不猜漢字。寫進寫作 Skill `writing-guide.md` 第15條、`japanese-sources.md`「譯名表」、`AGENTS.md`、`RULES_OVERVIEW.md`。
- **已完成**：212 個羅馬拼音名字逐一判斷，62 組改寫（對照表 `content-planning/name-kanji-2026-11-04.json`），其餘（人名、愛奴語地名、沒有漢字的名字、官方英文名）保留。Git 87 個檔案（`scripts/rename-terms-git.mjs`，歷史快照不動）、網站 30 篇（`studio/scripts/rename-terms-live.mjs`，只改文字、網址與連結不動，復原檔在 `.tmp/rename-terms/`）。改完再查網站，舊寫法 0 處。新測試 `tests/rename-terms.test.ts`。
- **測試**：`npm test` 222 項通過，`planning:check` 通過。
- **唯一下一步**：Darren 要求住宿與交通的地點加 Google 地圖與官網連結，下一個任務做這件事。

### 2026-11-04 補充：官網與 Google 地圖連結

- Darren 要住宿與「怎麼去」的地點有 Google 地圖與官網連結。網站表格格子改成支援 `[文字](網址)`（`renderTableCell`，新測試 `tests/table-cell-links.test.ts`，訂房網站自動 sponsored）。
- 東川做成樣本：住宿表多「連結」欄（7 家，官網 5 家、地圖 7 家），5 個景點基本資訊欄加「連結」列；10 個官網都確認打得開。規則寫進 `writing-guide.md` 第12條、`AGENTS.md`、`RULES_OVERVIEW.md`。
- 還沒補的已上線頁：20 篇，約 60 個景點欄、7 個住宿表（`asahikawa-sights`、`rebun-island-sights`、`wakkanai-sights` 最多）。
- 唯一下一步：Darren 看東川樣本，同意後分批補其他頁。

### 2026-11-04 補充：仙都皮亞

- Darren 指出大雪カムイミンタラDMO 繁中官網把せんとぴゅあ寫成「仙都皮亞」，東川已改（Git 5 個檔案、網站 1 篇，對照表加一筆）。HOKKAIDO LOVE 寫 Centpure。
- 比對 DMO 繁中官網 310 個名稱：大多是機器翻譯錯字（道宗館、旭明、大絕山、豐田旅館、烤肉過山車、啄木鳥森林），不整批照用；規則寫進 `japanese-sources.md`「譯名表」。

### 2026-11-04 補充：原文括號的頻率

- Darren：名字後面附原文比較好，但頻率不要太高。規則改成：第一次出現附原文；中文和日文寫法不同的名字，在專門介紹它的那一節第一次出現時再附一次，一篇最多兩次，有基本資訊欄「日文名」列就不用（`writing-guide.md` 第15條）。
- 東川照這條檢查過：只有「如何從旭川機場到東川町？」的出湯號缺原文，已補並上線；其他景點的專門小節有「日文名」列或已附原文。

### 2026-11-04 補充：其他 20 篇補上官網與地圖連結

- Darren 同意東川樣本後，其他 20 篇（19 篇有表格；`rebun-island-food` 線上已沒有資訊欄）全部補上：45 個景點資訊欄加「連結」列、60 家住宿加「連結」欄，共 105 處，官網 101 處、只有地圖 4 處（Hotel Bear Monte、HOTEL AMANEK旭川、民宿Kiriri、民宿海憧，官網從雲端打不開或已失效）。
- 這 18 篇的 Git 稿件和線上文字不一致（11/1 重寫輪留下的差異，原因未查），所以不用整篇換正文，改用新工具 `studio/scripts/apply-table-links.mjs` 只在線上表格加連結，Git 稿件表格同步加（`scripts/table-links.mjs`，新測試 `tests/table-links.test.ts`）。連結清單存在 `content-automation/table-links-2026-11-04/`。
- 官網由 4 個子代理從研究紀錄挑選、逐一確認打得開；沒有自己網站的景點連到町公所或觀光協會的介紹頁。
- **要注意**：18 篇 Git 稿件和線上文字不一致，之後要用 `replace-article-body` 整篇換正文前，先比對兩邊、決定以哪邊為準。`wakkanai-stay` 的民宿宗谷岬研究記錄提到 Trip.com 顯示不接訂房，可能已停業，下次重查住宿時確認。
- 唯一下一步：Darren 抽幾篇看連結。

## 2026-11-05 Claude Code：照 WHOOPS 標題規則檢查東川

- Darren 提醒 H 標籤要照 WHOOPS〈標題標籤 SEO 指南〉。重讀原文後對照東川：「在東川町內怎麼移動」原本是「如何從旭川到東川町？」底下的 H3，內容不屬於那一節，升成 H2「東川町內怎麼移動？」，已上線（`heading-review.json` 同步）。
- H1「…道草館不能錯過」是宣傳語，和寫作指南「不用必去、絕對不能錯過」衝突；是 Darren 改的標題，等他決定，建議「東川町景點與美食推薦，大雪山雪水咖啡店、道草館與從旭川怎麼去」。
- 規則：寫作指南第17條的問句標題改成「讀者真的會搜尋的才寫問句、不硬改、和 heading-style 衝突時以 heading-style 為準」；`heading-style.md` 加 WHOOPS 依據、H3 屬不屬於 H2 的判斷方法與 Darren 增訂一條。
- Darren 同意改 H1：「東川町景點與美食推薦，大雪山雪水咖啡店、道草館與從旭川怎麼去」（SEO 標題相同），已上線，記一筆對話優化紀錄。
- 唯一下一步：說「優化一篇」繼續優化下一篇文章。

## 2026-11-05 Claude Code：標竿優化流程

- **已決定**：Darren：東川可以當標竿，做成流程；一次改不到位要分輪。
- **已完成**：流程 `content-automation/benchmark-optimize.md`（第0步線上版當底稿、第1～5輪標題結構／名字／連結／語氣／核對各由一個助手做、第6步 Darren 看、第7步上傳、第8步回饋規則）；標竿對照 `content-automation/benchmark/higashikawa-before.md`、`higashikawa-after.md`；新工具 `scripts/sync-from-live.mjs`（線上轉回稿件，東川來回轉換一字不差）、`scripts/check-benchmark.mjs`（數字不見、標題、表格連結、舊寫法為錯誤，原文括號與推薦句數為提醒；東川通過）；測試 `tests/check-benchmark.test.ts`。`AGENTS.md`、`RULES_OVERVIEW.md` 加段落。
- **試跑觀察**：旭川住宿線上版自動檢查通過，但「住旭川可以用的動物園款待券」掛在「選哪一區」底下，要第1輪靠判斷抓，證實要分輪。
- **唯一下一步**：Darren 說「標竿優化一篇」，挑第一篇試跑到第6步給他看。

## 2026-11-06 Claude Code：42 篇標竿優化全部完成

- **已完成**：全部 42 篇已上線文章跑完 5 輪標竿優化（標題結構→名字→連結→語氣→核對），每篇由獨立助手執行，兩道自動檢查（`check-benchmark.mjs`、`check-voice.mjs`）都通過。
- **優化內容**：每篇的 `reader-preview.md` 已改寫為 Darren 的口吻（寫作指南第17條），加入所以/不過/因為等關係詞、記得/要注意提醒、如果...的話條件句、口語化結尾；標題修正、名字統一中文、連結句改成自然語氣。數字、時間、價格、表格與資料來源完全不動。
- **檔案位置**：每篇 `content-production/<id>/reader-preview.md`（優化後）、`benchmark/live-2026-11-05.md`（線上原版，未動）、`benchmark/notes.md`（各輪改了什麼）。
- **尚未上傳**：42 篇都還沒上傳到網站，標記為「人工尚未看過」。Darren 逐篇看過、說「上傳」才上傳。
- **處理方式**：分 11 個批次、每批 4 篇平行處理（最後一批 2 篇），跨兩天完成（11/5 開始，11/6 完成）。中間遇到兩次 5 小時額度上限，等重置後繼續。
- **唯一下一步**：Darren 逐篇審閱 `reader-preview.md`，滿意的說「上傳」。

## 2026-11-06 Claude Code：43 篇標竿優化全部上傳

- **已完成**：Darren 說「先都上傳」，43 篇標竿優化文章全部上傳到 Sanity 網站（含東川共 44 篇有 `chat-optimize.json`）。
- **上傳方式**：用 `replace-article-body.mjs --manual` 整篇換正文（可改標題、記優化紀錄），先 dry-run 確認 `notCarried` 為空再 `--apply`。分多個批次平行處理。
- **修復 17 篇**：首次 dry-run 有 `notCarried` 問題的文章，修復後重跑成功：
  - 連結搬不過去（錨文字在新正文出現多次）：在 reader-preview.md 加上 markdown 連結語法
  - 標題改變導致圖片或嵌入影片找不到位置：把標題改回線上版的寫法
  - 單欄表格（網站顯示不出來）：改成兩欄
- **已確認**：網站已重建，抽查旭岳、層雲峽、稚內、利尻島交通、層雲峽登山等頁面，標題、正文、封面照片、文內照片都正常顯示。
- **紀錄**：每篇的 `chat-optimize.json` 記錄上傳時間，`content-automation/manual-edits-log.json` 記錄所有優化紀錄（來源 `chat`）。
- **唯一下一步**：Darren 逐篇看過後，值得學的改法記進寫作 Skill 的 `examples.md`（標竿優化第 8 步）。

## 2026-11-06 Claude Code：不刻意寫短的改寫測試

- **起因**：Darren 讀了 arXiv 2610.29162〈Why is AI-generated language so hard to understand?〉，發現 Claude 會刻意寫短。論文說 AI 比人更常用五種難讀的寫法：東西當主詞、少見搭配、主詞和動詞隔太遠、名詞疊在一起、為了短刪關係詞。
- **已完成**：拿〈稚內住宿〉線上版測試，一個助手改寫、另一個助手比對事實，修過一輪。檔案在 `content-experiments/decompress-test-2026-11-06/`，Darren 先看 `compare.md`。只是測試，沒上傳、沒改 `content-production/`。
- **結果**：句長和逗號幾乎沒變，字數多 11%。要求把推論步驟寫出來之後，抓到線上版一個錯（搭禮文島第一班「早餐只有大約20分鐘」，沒扣走到渡輪站的時間，11/05 優化前的網站上就有，Git 稿件裡沒有，查不到來源），以及 4 處說過頭。放開「所以」「要」的限制後，第一版會加太多，還是要靠比對刪掉。
- **另外發現**：「稚內到宗谷岬的路線巴士班次不多」在 `draft-tagged.md` 沒有標事實編號，實際依據是 F190（一天 4 個來回）；F424（Tom Soya 冬季休業）不在 `facts.json`。兩個都是舊問題。
- **還沒決定**：要不要把改寫稿換上網站（會順便修掉早餐那個錯）；要不要把「推論寫出步驟」「人當主詞」「不用少見搭配」寫進寫作指南；`check-voice.mjs` 的「所以」「不過」「而且」上限要不要改。
- **唯一下一步**：Darren 看 `compare.md`，決定要不要把改寫稿換上網站。
- **2026-11-06 補充**：Darren 說「換上網站」。改寫稿已用 `replace-article-body.mjs --manual` 換上〈稚內住宿〉（`notCarried` 為空，線上和 Git 一致），早餐那句的錯一起修掉；`benchmark/notes.md` 記了故意刪掉「20分鐘」的理由。唯一下一步改成：Darren 看網站上的〈稚內住宿〉，決定要不要把「推論寫出步驟」「人當主詞」「不用少見搭配」寫進寫作指南。

## 2026-11-06 Claude Code：手機上的比較表改成卡片（還沒上線）

- Darren 覺得〈稚內住宿〉在手機上不好讀：6 欄比較表擠成一格兩三個字、要左右滑。
- **已完成（只在分支 `claude/festive-fermat-d7fsfx`）**：`src/lib/portableText.ts` 的 `tableLayout` 判斷每張表在手機上的樣子：4 欄以上的比較表（住宿、店家、景點、步道，全站 29 張）一列變一張卡片；第一欄是時間或月份、或格子幾乎都是數字的時刻表與天氣表（41 張）維持表格、左右滑；3 欄以下（157 張）縮到螢幕寬。電腦版不變，只是表格裡的「官網」「地圖」不再拆成一字一行。測試 `tests/table-mobile-cards.test.ts`，全部 233 項通過。
- 〈稚內住宿〉的比較表在手機上從約 2.6 個螢幕高、要左右滑，變成 15 張卡片（約 4.9 個螢幕高，不用左右滑，每家的欄位一眼看得到）。
- **唯一下一步**：Darren 看截圖，說好就推 `main` 上線。之後再處理段落太長、時刻表寫在句子裡、開頭整段粗體（寫作規則，另外決定）。
- **2026-11-06 補充：已上線**。Darren 說「推上網站」，已推 `main`。用手機尺寸抽查四頁：〈稚內住宿〉與〈禮文島住宿〉的比較表是卡片、不用左右滑，〈旭川天氣〉的 7 欄天氣表維持表格（左右滑），〈宗谷岬〉的 6 張小表格都不用滑。唯一下一步：決定要不要把「手機上一段最多約 5 行」「兩個以上期間的時刻改成小表格」「開頭不要整段粗體」寫進寫作規則。

## 2026-11-06 Claude Code：口述優化口令

- **已決定**：Darren 想用語音輸入改文章，不動滑鼠；不做新後台，在對話裡做。他說的句子輕潤就好，要查的 Claude 自動找資料補、要圖的找候選給他挑。
- **已完成**：`content-automation/chat-optimize.md` 加「口述優化」一節（怎麼分辨輕潤／查資料／補圖／改結構、怎麼找位置、輕潤只改什麼、查資料的來源與紀錄、候選圖、怎麼回報）；`AGENTS.md`、`RULES_OVERVIEW.md` 加段落。還沒試跑。
- **唯一下一步**：Darren 說「口述優化 <文章>」，挑一篇試一次。

## 2026-11-06 Claude Code：口述優化的預覽視窗

- Darren 想在旁邊的視窗直接看改完的樣子與照片放在哪一段，不讀 Markdown。
- **已完成**：`scripts/preview-article.mjs`（`npm run preview:article -- --article=<文章>`）把 `reader-preview.md` 照網站樣式畫出來，線上的照片、嵌入、連結照上傳規則搬進來；候選照片寫在 `.tmp/preview/<文章>/candidates.json`，畫在指定段落後面、橘框標「候選 N」；上方切換手機／電腦寬度（手機寬度在 390px 的框裡，表格卡片會出現）；稿件一改兩秒內自動更新、停在原位置。開好後用 `report_preview_port` 回報給 Darren 的 app。測試 `tests/preview-article.test.ts`。流程寫進 `chat-optimize.md`「口述優化」的「給他看」。
- 順手修：`src/lib/portableText.ts` 上次加表格判斷時把 YouTube 函式的說明擠開了，已放回。
- 〈稚內住宿〉預覽裡的「候選 1（示範）」是借用封面照示範位置，不會上傳。
- **唯一下一步**：Darren 說「口述優化 <文章>」試一次。

## 2026-11-07 Claude Code：口述優化〈旭川住宿〉（第一次試跑）

- **起因**：Darren 說「口述優化隨便來一」，第一次試跑口述優化流程。因為 `npm run optimize:today` 所有文章都已標記優化過，手動挑了〈旭川住宿〉。
- **已完成（已上線）**：
  1. ③ 公車站名：「巴士站Bus Touch（バスタッチ）」改成「公車站『バスタッチ』」。
  2. ⑦ 款待券段落：移掉「12間裡有8間」的統計，明列沒有款待券的四家旅館（Dormy Inn、HOTEL AMNET、セトセ温泉、露櫻），加旭川觀光物產情報中心連結。
  3. 全站六篇「多美迎」改「Dormy Inn」：Darren 說台灣人認得英文名。glossary.json 一起改。
- **流程發現**：
  - 預覽用 localhost serve 靜態 HTML、段落加大號數字標籤（①②③…），Darren 指位置方便。後來 `preview-article.mjs` 更好，但這次用的是臨時版。
  - 語音輸入辨識為「多美營」「door me in」，要人工判斷他說的是 Dormy Inn。
  - Darren 提到可以做獨立文章：住宿稅、怎麼訂房、全日本住宿通用資訊頁。這些是規劃點子，還沒核准。
- **唯一下一步**：Darren 挑下一篇口述優化，或決定要不要把住宿稅、怎麼訂房排進規劃。

## 2026-11-07 Claude Code：第三群富良野・美瑛選出、大綱做好、排進清單（分支 `claude/article-automation-writing-b96393`）

- **起因**：Darren 說「開始拓展接下來可以寫的文章，可以開始慢慢的自動化開始寫文章了」。稚內群 24 頁、旭川・大雪群 21 頁 10/27 全部上線後，本機自動寫作每輪都「略過：兩群已寫完」。
- **已決定**：
  - 下一群是**富良野・美瑛群**（美瑛、富良野、中富良野、上富良野；白金溫泉、十勝岳溫泉、南富良野併入），照「找下一群」流程重查自動完成（186 個查詢）選出：和旭川群有 4 個相連訊號、冬季旺季 1～4 個月後、台灣需求最高。第二名紋別・網走（流冰群），第三名豐富・薩羅貝茲。報告 `content-planning/hokkaido/next-group-2026-11-07.md`。
  - 這群照默許制（10/26「做好就寫」只限旭川群）：2026-11-07 寫進規劃總表並加日曆提醒，**自動核准日 2026-11-10**，Darren 沒反對就從那天開始寫。例外不默許：富良野滑雪場要不要自己一頁（滑雪新主題；規格先 `defer`、不排進清單，不回覆就寫成富良野主頁與住宿頁一節）。
  - 本機自動寫作改成照 `article-queue.json` 的 `travelGroups` 順序挑「已核准且還沒寫完」的群（`local-writer.md` 第 1 步）；D1 登入失效（wrangler 7403）時上傳與補內連整輪略過、不算文章失敗。
- **已完成**：
  - 四個地點的事實表與研究紀錄（美瑛 160、富良野 315、中富良野 152、上富良野 183 筆，含缺口）；整群大綱 `hokkaido-furano-outline.json`（24 頁、34 件分工、126 條內連、143 個景點比對）與摘要 `furano-outline-summary-2026-11-07.md`；`page-specs.json`、`candidates.json` 附加 38 筆（24 保留、12 併入、2 不做）。`check-planning`、`queue:validate`、`npm test`（234 項）都通過。
  - 文章清單加 4 個批次（美瑛 6、富良野 9、中富良野 3、上富良野 5）與旅行群 `hokkaido-furano`（寫作順序 23 篇，第一篇「札幌到富良野」）。
  - 全站地點清單登記 4 個地點、3 個併入、4 個候補（Tomamu、帶廣、紋別、北見在意圖陷阱）與群；譯名表加 67 筆（連續劇館照官方改）；發現清單加 11 筆（慢車號 2026-09-23 停駛、2027 薰衣草特急未公布、十勝岳火山等級等）；北海道地區 Hub 文案改成涵蓋三群。
  - 規劃總表：群清單補旭川群並加富良野群（待核准）、頁面清單 24 列、例外與更新 3 列；日曆 11/8 全天提醒。排定工作描述改成不限稚內群。
- **尚未完成／阻礙**：
  - **D1 連不上**：這台電腦的 wrangler 登入只剩 `user:read`（`npx wrangler whoami`），`ops-group`、`ops-facts sync`、`ops-links` 都回 7403。群狀態、事實到期日都還沒登進 D1；Darren 要在終端機執行 `npx wrangler login` 後，人工 session 再跑 `node scripts/ops-facts.mjs sync`。
  - 每週額度 82%（11/9 22:00 重置），排定工作在 80% 以上會略過；自動核准日 11/10 剛好在重置後。
  - 寫作前要補的事列在摘要「寫作前一定要補研究的頁」（道北巴士白金線新時刻、富良野住宿補 2～4 家、十勝岳火山等級當天重查、2027 薰衣草特急）。
- **唯一下一步**：Darren 看規劃總表或摘要，決定富良野滑雪場要不要自己一頁；沒意見的話 11/10 排定工作自動開始寫。
- **2026-11-07 補充**：Darren 回「要，自己一頁」。富良野滑雪場規格改回 `keep`，富良野群清單重排成 24 篇（富良野批次 10 篇），測試 234 項通過；規劃總表的頁面清單與例外列已改成已決定。全站滑雪主題還沒決定。唯一下一步改成：Darren 重新登入 wrangler；11/10 自動核准後排定工作開始寫。

## 2026-11-08 Claude Code：寫作流程核對、標竿優化改法回流（分支 `claude/writing-workflow-review-948a9d`）

- **起因**：Darren 問現在的寫作流程到底是什麼、自動寫作有沒有跑過所有規劃，以及後來做的優化流程有沒有包進去。
- **核對結果**：只有一條自動流程在跑（本機排定工作 → `local-writer.md`），六個 Skill 分工清楚；流程總覽發布成 Artifact「繞路筆記寫作流程總覽」。優化流程是給已上線文章的，不進自動寫作；學到的規則只接回一半（第17條語氣、第15條譯名、第12條連結欄、標題規則、五則範例有進；43 篇標竿優化的改法、`check-benchmark` 沒用在新文章、口述與對話優化沒記進範例）。
- **已決定**（Darren「要，在這裡做」）：做標竿優化第 8 步的回流，並把表格連結檢查加進新文章。
- **已完成**：
  - 三個子代理讀完 44 篇 `benchmark/notes.md`，比對 `live-2026-11-05.md` 與 `reader-preview.md`，引用的句子都逐句核對過存在。可重複的改法寫進寫作 Skill `examples.md` 6-6～6-10（碎句接成一口氣、兩個數字就寫結論、判斷帶口氣要有事實、書面字換口語字、標題改問句）；換字清單寫進 `writing-guide.md` 第17條。
  - 事後比對抓到、第 5 輪核對當時沒抓到的七種「改壞」（因果詞改時態、沒事實的評價、建議變規定、加 hedge、四個關係詞疊一句、沒來源的語境、動單位字）寫進潤稿 Skill `examples.md`「反面例子」與 `agents/meaning-drift.md` 的不可接受清單。
  - `scripts/check-benchmark.mjs`：修掉 Windows 直接執行時路徑對不上、默默不跑的問題（11-05～06 的標竿優化應該是在別的環境跑的）；作者步驟加跑 `--after=<reader-preview.md>`（`local-writer.md` 第 2 步第 1 點），`finalize-release.mjs` 定稿時再擋一次表格連結與舊寫法。五篇上線稿實測 0 個 errors。
  - `AGENTS.md`、`RULES_OVERVIEW.md` 加段落。
- **測試**：`npm test` 234 項通過，`planning:check` 通過。
- **尚未完成**：
  - 核對時另外找到、還沒改的三項文件缺口：`local-writer.md` 與排定工作寫的是 Opus 5.5，但 11-02 決定寫作改用 Opus 4.6；研究者沒被指名要讀大綱 `exceptions`、`gaps` 裡這頁的補研究項目（富良野有 5 項）；跨地點頁的格式檢查參數要寫明用 `aspect-page`。
  - 大綱 `backfill` 的 4 件跨群回補（旭川四頁結尾加富良野連結、宿泊稅一句）要人工做，補內連程式只加連結不加句子。事實到期重查與每週摘要目前沒有排程在跑。富良野事實還沒 `ops-facts sync`（D1 登入已恢復）。
  - 分支還沒併進 `main`；要在 11-10 第一輪前併進去，自動寫作才讀得到。
- **唯一下一步**：Darren 決定要不要把這個分支併進 `main`，以及要不要順手補上面三項文件缺口。

### 2026-11-08 補充：三項文件缺口補上

- **寫作模型**：查到排定工作的 session 跑在 Fable 5.1（跟著 app 模型選單），Agent 工具的 `model` 只能填 `opus` 代號（Opus 5.5），指定不到 Darren 11-02 決定的 Opus 4.6。改成：排定工作第 0 步用 `get_session` 看自己的模型，是 `claude-opus-4-6` 時作者、潤稿者、作者修改用 fork 繼承，不是時這輪不寫、只上傳（Darren 2026-11-08：只能用 4.6）；其他子代理用 `opus`，都不用 Fable。寫進 `local-writer.md` 第 2 步開頭、`AGENTS.md` 新段落、`RULES_OVERVIEW.md` 第 9 節，排定工作提示第 3 點同步改。app 接受 `claude-opus-4-6` 這個代號（用 `set_session_model` 在一個已結束的排定工作 session 上試過）。**要 Darren 把 app 的模型選單改成 Opus 4.6**，排定工作下一輪才會用到。
- **研究者讀大綱的補研究項目**：`local-writer.md` 第 2 步第 0 點加一條，研究者也讀大綱 `gaps`（這頁的 `question` 與 `howToWrite`）、`exceptions`（`research-required`、`objective-condition`）、`objectiveConditions`（這地點的），逐條列進缺口表最前面。
- **跨地點頁**：格式檢查的 `--article-type` 寫明 `cross-place-page` 填 `aspect-page`。
- 測試 234 項通過。已併進 `main`。
- **唯一下一步**：Darren 把 app 模型選單改成 Opus 4.6；11-10 自動核准後排定工作開始寫富良野群。
- **2026-11-08 再補充**：Darren 說「只能用 4.6」。排定工作 session 不是 Opus 4.6 時這輪不寫、不退回 5.5，只做上傳與補內連，執行紀錄寫「略過：寫作模型不是 Opus 4.6」提醒；`local-writer.md` 第 0 步第 6 點、`AGENTS.md`、`RULES_OVERVIEW.md`、排定工作提示同步改。在 Darren 把 app 模型選單改成 Opus 4.6 之前，11-10 起每輪都會略過寫作。
- **2026-11-08 再補充：為什麼派子代理指定不到 4.6、怎麼解**。Darren 問為什麼不能指定 4.6。原因：Agent 工具的 `model` 參數只收 sonnet／opus／haiku／fable 四個代號，`opus` 就是 Opus 5.5；11-02 能用 4.6 是因為那個人工 session 本身選了 4.6。查 Claude Code 文件後找到兩條路：(1) 專案自訂子代理定義 `.claude/agents/<名稱>.md` 的 `model` 接受完整模型代號，所以新增 `.claude/agents/japan-travel-writer.md`（`model: claude-opus-4-6`），作者、潤稿者、作者修改改用這個類型、不填 `model`；(2) 排定工作的編輯表單工具列可以單獨設這個工作的模型。自訂類型要 session 重新開始才載入，這個人工 session 派不出去（「Agent type not found」），這台電腦也沒有 `claude` 命令列可以另開測試，所以**還沒實際驗證**，第一次驗證是排定工作下一次寫文章那一輪（11-10）。備援照舊：派不出去而且 session 不是 4.6 就這輪不寫、只上傳。`local-writer.md`、`AGENTS.md`、`RULES_OVERVIEW.md`、排定工作提示第 3 點、Claude 記憶都已改。
- **唯一下一步**：Darren 在排定工作的編輯表單把模型設成 Opus 4.6（雙保險，也省 Fable 的錢）；11-10 第一輪看執行紀錄確認作者是用 `japan-travel-writer` 派出去的。
- **2026-11-08 確認**：Darren 在排定工作的編輯表單把模型改成 Opus 4.6 後按「立即執行」，新開的 session（`local_687e5faf…`）模型是 `claude-opus-4-6`，設定生效。這輪因每週額度 90% 會略過寫作，`japan-travel-writer` 子代理類型要等 11-10 真正寫文章那輪才驗證得到。

## 2026-11-09 Claude Code：富良野群明確核准、重置前把額度用完

- Darren 2026-11-09 說「核准了」，並要把這週剩下的額度用完。`article-queue.json` 的 `hokkaido-furano` 填 `approvedExplicitlyAt: 2026-11-09`（`queue:validate` 通過）。`local-writer.md` 第 0 步第 2 點加臨時放寬：到台北 2026-11-09 22:00 重置前，每週門檻 97%，之後自動回 80%。當時每週額度 93%，重置前還有 10:42、13:42、20:42 三輪，一篇約用 2%。
- 規劃總表「群清單」富良野列狀態改成「已核准（Darren 2026-11-09 明確核准）」。
- **唯一下一步**：看 10:42、13:42、20:42 三輪的執行紀錄，確認第一篇「札幌到富良野」有沒有寫出來、作者是不是用 `japan-travel-writer` 派的。

## 2026-11-11 Claude Code｜影片說明拿掉「從頭播放」

- Darren 覺得影片說明句尾的「從頭播放」很怪。原因是選圖 Skill `references/embed-plan.md` 要求 `captionDraft`「說畫面是什麼、從哪裡開始看」，影片從頭播時寫的人就硬補一句。
- 已改：規則改成只有 `startSeconds` 大於 0 才寫從哪裡開始，從頭播不提播放位置；`scripts/embed-plan.mjs` 會擋「從頭播放／從頭開始看／從頭開始播」，也擋 `startSeconds` 是 0 卻寫「從幾分幾秒開始」；`tests/media-embeds.test.ts` 加了對應測試。
- 已修：Git 16 份 `embed-plan.json` 的 20 則說明，另把「從 0 分 34 秒」改成「從 34 秒」。線上 Sanity 16 篇同步改好（只改和 Git 舊字一字不差的說明欄位，用 ifRevisionID，不動正文其他地方、不動 `studioEditedAt`），查過線上 62 則已沒有「從頭」。
- 測試：`npm test` 234 個通過。網站要等下一次 `main` 重建才會換字。
- 分支：`claude/great-hypatia-5z8ts9`，2026-11-11 已合併推到 `main`（測試 234 個通過），網站會跟著重建。

## 2026-11-11 Claude Code｜自動寫作的文章為什麼沒推上去

- **起因**：Darren 問自動撰寫的文章為什麼沒有推上去。
- **查到的原因**（三件疊在一起）：
  - 11-10 10:44 那輪把〈美瑛青池〉〈富田農場〉傳上 Sanity 並上線，但推 `main` 時改用 `git checkout main`，`main` 被 `oral-optimization-b98f2c` worktree 占著而失敗（`'main' is already used by worktree`），再想 stash 也被擋，就留了「下次人工 session 處理」。文章封包與執行紀錄只在 `auto/wakkanai-writing`。
  - 11-10 13:44 那輪〈富良野薰衣草幾月開〉驗收通過，額度沒超（5 小時 37%、每週 21%）卻寫「上傳留給下一輪」，沒照流程上傳。
  - 11-10 20:42、11-11 01:42、04:42 三輪在排定工作的執行清單裡沒有紀錄，根本沒啟動（應是電腦或 app 沒開）。
- **已做**：
  - `content-automation/local-writer.md`：第 5 步第 3 點寫明推 `main` 只用 `git push origin HEAD:main`，不 checkout、不 switch、不 stash；前置加「額度沒超就一定這輪上傳，不得留給下一輪」；規則段同步。
  - `auto/wakkanai-writing`（到 6603018，含青池、富田農場、薰衣草三篇封包）併進本分支，`npm test` 234 項通過，已推 `main`。
- **尚未完成**：
  - 11-11 10:44 那輪（Opus 4.6）寫〈上富良野交通〉寫到事實查核完、讀者驗收第一輪後，11:49 turn 就結束了，沒有修正、沒 commit、沒寫執行紀錄、沒上傳薰衣草篇；額度當時只有 46%，原因不明。`japan-travel-auto` 留著未 commit 的 `content-production/kamifurano-transport/` 與改過的 `content-planning/hokkaido/places/kamifurano/facts.json`（流程規定不改事實表），`.auto-writer.lock` 也沒刪（內容 `2026-11-11T02:46:00+08:00`，時間寫成 UTC 卻標 +08:00，下一輪會當成過期而照常開始）。這些照規則當另一個執行者的成果，人工 session 沒動。
  - 薰衣草篇仍待上傳；13:42 那輪照流程應先寫、再上傳。
- **唯一下一步**：看 13:42 那輪的執行紀錄，確認薰衣草篇有上傳、`main` 有推成；沒有的話再查 10:44 那輪為什麼中途結束。

## 2026-11-11 Claude Code｜每種頁型先有範本再寫（分支 `claude/sharp-fermat-2nj3mz`）

- **起因**：Darren 說「是不是每一個類型的頁面都要幾個範本再寫比較好，不然好像很難達到我的需求」，並已自己把自動寫作全部暫停。
- **查到的狀況**：寫作 Skill 的 `examples.md` 是 15 組左右一兩段的片段，照「句子怎麼寫」分，不照頁型分；整篇的標竿只有東川（地點主頁），而且只用在優化已上線文章，寫新文章的作者不讀。45 篇上線文章裡 Darren 親手改過的只有東川、旭川住宿（口述優化）、禮文島住宿（標竿優化時指出句子問題），其他是 AI 照東川批次優化。
- **已決定**：
  - 範本是「Darren 親自改到滿意的整篇已上線文章」，不是固定標題骨架；一種頁型最多 2 篇；AI 批次優化的不算。
  - 頁型分十種：地點主頁、交通、住宿、景點總覽、單一景點、美食、天氣、祭典、步道與登山、跨地點。
  - 沒有範本的頁型，自動寫作跳過不寫（Claude 照 Darren「要有範本再寫」的意思定的，Darren 可以改）。
- **已完成**：
  - 寫作 Skill `references/page-models/`：`README.md`（範本是什麼、作者學什麼不學什麼、怎麼新增）、`index.json`（登記檔）、`place-entry/higashikawa.md`（東川線上版，已確認 Git 和線上一樣）。
  - `scripts/page-models.mjs`（`npm run models` 看現況；`--for=<文章>` 給作者查該讀哪幾篇；`--check`；`--add` 登記）與 `tests/page-models.test.ts`（6 項）。
  - `content-automation/local-writer.md`：第 1 步挑文章跳過沒範本的頁型；第 2 步作者讀同頁型範本、寫 `## 和範本比`、用 `check-copy.mjs --min=16` 比對沒照抄；第 3 步讀者驗收多判一項「和範本比」。潤稿者沒動。
  - `content-automation/chat-optimize.md` 加「做範本」一節與口令；`AGENTS.md`、`RULES_OVERVIEW.md`、寫作 Skill `SKILL.md`、`writing-guide.md`、`examples.md` 加指引。
- **測試**：`npm test` 240 項通過，`queue:validate`、`planning:check` 通過。拿旭岳、禮文島、美瑛青池三篇和東川範本跑照抄比對，沒有誤判。
- **現況**（`npm run models`）：只有地點主頁有範本。富良野群還沒寫的 19 篇裡，主頁 4 篇可以寫；等範本的有住宿 3、景點總覽 3、交通 2、天氣 2，單一景點、美食、祭典、步道與登山、跨地點各 1。
- **尚未完成**：
  - 9 種頁型還沒有範本，要 Darren 一篇一篇做（口令「做範本」）。
  - 分支還沒併進 `main`；自動寫作讀的是 `main`，重新啟用前要先併。
  - 「作者讀範本」還沒實際跑過一篇，第一次驗證是恢復自動寫作後的第一篇主頁，或人工 session 先試寫一篇。
  - `japan-travel-auto` 資料夾裡 11-11 10:44 那輪留下的未 commit 檔案（上富良野交通）仍沒處理。
- **唯一下一步**：Darren 回答旭川住宿（他 11-07 口述優化過）能不能當住宿頁的範本；不行就說「做範本 住宿」再改一輪。

### 2026-11-11 補充：現有文章都不能當範本，標準先從別站找

- 問 Darren 旭川住宿能不能當住宿頁範本，他回「我現在還是覺得不行所以才調整的」。再確認：**東川也還不夠**；範本來源選「Claude 找別站的讓他挑」。
- 已改：東川從範本拿掉，改記成候選（範本檔刪除）；登記檔現在十種頁型都沒有範本，照規則自動寫作恢復後也不會寫任何一篇，直到有範本。登記檔加 `references`（別站參考文章，只存網址與 Darren 說它好在哪）；「做範本」流程加第 2 步「先找標準」。上面段落「只有地點主頁有範本、主頁 4 篇可以寫」的說法作廢。
- 測試：`npm test` 240 項通過。
- **唯一下一步**：Darren 看住宿頁的四篇別站文章（旭川住宿同題目），說哪篇最接近他要的、好在哪。

### 2026-11-11 補充：住宿方向討論與「住客的經驗」樣本

- Darren 接著問：依主題做飯店清單好不好、旭川是不是只有 12 間、專做住宿加整理心得有沒有機會、心得能不能直接描述。
- **查到**：旭川市的動物園款待券販售名單（2026-05-01 版）列了 25 間旅館飯店，加上本站寫的 12 間裡不在名單上的 4 間，至少 29 間；線上的旭川住宿只寫 12 間連鎖商務飯店，日式旅館與溫泉都沒有，比較表也沒有能幫讀者挑的欄位。中文自動完成：旭川住宿有「停車」「早餐」「ptt」「dcard」，富良野住宿有「滑雪」，「浴缸」「大浴場」沒有建議字。
- **Claude 的判斷（還不是決定）**：專做住宿加整理評論，小地方有空位、大城市很難；沒有本站的搜尋成效數據可以驗證（Search Console 沒接，Ahrefs 帳號裡也沒有本站）。建議先做一篇大城市、一篇小地方的完整樣本再決定。
- **樣本**：`content-experiments/stay-reviews-sample-2026-11-11/`，JR Inn 旭川一間，標籤「住客的經驗」加直接描述，來源整頁寫一次；Jalan 約 90 則、4travel 20 則。Jalan 的則數是粗估（讀取工具編碼錯亂），隔音只有一個平台提到所以沒寫。
- **還沒改**：評論統整的規則（`reviews-and-popularity.md`）、線上文章。
- **唯一下一步**：Darren 看樣本，說這個寫法行不行、標籤用字，以及要不要照這樣做旭川住宿的完整版。

### 2026-11-12 補充：住宿樣本的模型比較

- JR Inn 旭川兩版（Fable 5.2 與 Opus 4.6 max）Darren 比較喜歡 Fable 版，問其他模型能不能調到類似。第二輪把那版當範本，四個模型照同一份資料各寫 Dormy Inn 旭川，Darren 只看代號，選「A D 都不錯」：A 是 Sonnet 5.5、D 是 Opus 5.5；Opus 4.6（max）與 Fable 5.2 沒被選。細節與四版稿件在 `content-experiments/stay-reviews-sample-2026-11-11/`。
- 這表示有範本時，不同模型都寫得出他要的方向，範本比挑模型重要；但樣本只有一段、各一次，**「寫作只用 Opus 4.6」的規則還沒改**。
- 讀評論的問題：Jalan 評論頁用讀取工具拿到的是亂碼，JR Inn 那份 Jalan 統計只能當參考；要用瀏覽器讀才準。用 curl 加解析抓評論頁被權限檢查擋下，也違反本站「不用程式抓評論」，不要再做。
- **唯一下一步**：Darren 決定要不要用 Sonnet 5.5 與 Opus 5.5 各寫一整篇旭川住宿再定寫作模型。

### 2026-11-12 補充：旭川住宿完整版樣本（兩個模型各寫一整篇）

- Darren 同意「先把旭川住宿的資料補完整，再讓 Sonnet 5.5 與 Opus 5.5 各寫一整篇給他挑」。全部在 `content-experiments/asahikawa-stay-full-2026-11-12/`，說明見那裡的 `README.md`。線上文章沒動。
- **已完成**：
  - 旭川市內住宿名單 48 間（線上只寫 12 間）；其中 34 間查了官網設施與 4travel 評論（七個研究助手），合併成 32 間的事實表（官方事實 357 筆、住客評論 184 列、20 間有可用評論）。
  - 固定標題結構（選哪一區 → 依需求選 → 比較表 → 站前 → 市中心 → 郊外 → 款待券 → 住宿稅），兩位作者各寫一篇：A＝Opus 5.5（正文約 11,200 字）、B＝Sonnet 5.5（約 13,900 字）。兩篇都通過事實編號、口吻、連結欄三項檢查。
  - 逐句查核：A 有 14 個問題（含 1 個張冠李戴）、B 有 8 個（沒有硬錯），都是改一兩句能修的，還沒修。
  - 並排預覽（網站樣式、可切換 A／B 與手機／電腦寬度）已傳給 Darren，只用代號。
- **限制與發現**：
  - 住客評論在雲端只讀得到 4travel；Jalan 是亂碼，其他平台要瀏覽器。用程式或雲端瀏覽器讀 Jalan 兩次都被權限檢查擋下，不再試。兩篇因此不符合「兩個平台以上」，不能直接上線。第二個平台要在 Darren 電腦上的對話讀，或由 Darren 決定門檻。
  - 四間官網讀不到（Y's、KOKO、吳竹Inn、Hotel Mates）。Trip.com、Agoda 上架只確認過原本 12 間。
  - 「房內浴缸」多數官網只寫整體衛浴，做不出「有浴缸的飯店」清單，要逐間看房型頁。
  - 線上文章要修的兩處（還沒修）：東橫INN旭川站前一條通官網寫北口走路 3 分，線上寫約 5 分；OMO7 走路時間官網兩頁寫 13 分與 15 分。
  - Claude 替 Darren 先定、等他決定的：停車費有寫進文章；新增 20 間的中文寫法是暫定；「まつえだ」先寫 Matsueda旅館。
- **還沒改的規則**：評論統整的寫法（`reviews-and-popularity.md`）、「寫作只用 Opus 4.6」、頁型範本登記（十種都還沒有範本）。自動寫作仍暫停。
- **唯一下一步**：Darren 看 A、B 兩版，說哪一版比較好、結構哪裡要改。

## 2026-11-15 Claude Code｜盲測：寫法、模型、思考程度（分支 `claude/sharp-fermat-2nj3mz`）

- **起因**：Darren 看旭川住宿完整版兩篇試寫後說「文字段落都不太好讀」。查到的原因：正文在念規格（台數、費用、限高、時間）、每間飯店都是「多數人說…不少人說…」同一句型、Claude 給作者的說明要求什麼都寫。兩個模型照同一份細規則改寫又幾乎一樣，Darren 要多試幾種方式讓他盲測。
- **已完成**：`content-experiments/blind-test-2026-11-15/`（說明見那裡的 `README.md`）。同樣兩段文字，15 組設定各改寫一次：六種寫法（Sonnet 5.5 中等）、四個模型（自由發揮、中等）、兩個模型各四級思考程度。全部逐句查核過，沒有違反規定的，各組有 2～12 個小問題。盲測頁分兩部分（第 1～4 組寫法與模型、第 5～8 組思考程度）已傳給 Darren，只標編號。
- **先看得出來的**：只說「改到好讀」時多數版本比原文長；思考程度越高越長、越久（最高一級一組跑 19～26 分鐘，中等不到 1 分鐘）；Opus 4.6 那組把住客評論寫成本站事實的地方最多（8 處）。
- **還沒改的規則**：寫作 Skill 的寫法、評論統整的寫法、「寫作只用 Opus 4.6」、頁型範本（十種都還沒有）。自動寫作仍暫停。
- **唯一下一步**：Darren 做盲測，把結果貼回來；Claude 對答案後，和他定住宿頁的寫法、寫作模型與思考程度。

## 2026-11-16｜Claude Code｜旭川住宿第三版（每段各一位作者）

- 已完成：照 Darren「改成每間飯店各由一個作者寫再重做一次」，把〈旭川住宿〉拆成 20 段，每段依序是作者（Sonnet 5.5）→ 查核（Opus 5.5，共約 85 個問題）→ 編輯（Opus 5.5，逐條修掉並順稿），再組成整篇、派一位只看接縫的編輯（改 41 處）。成品 `content-experiments/asahikawa-stay-full-2026-11-12/v3/final.md`，預覽 `v3/preview.html`，接縫紀錄與待決定事項 `v3/seam-notes.md`，組稿程式 `v3/assemble.mjs`。比較表、款待券、住宿稅、延伸資料沿用第二版並修掉查核抓到的問題。
- 已決定：整篇一次寫品質會掉，改成一段一位作者；先查核再編輯。
- 尚未完成：這篇是樣本，沒有上線。評論仍只有 4travel 一個平台，不符「兩個平台以上」；事實表已知錯誤（JR Inn F511 與 F401 矛盾、機場巴士到 OMO7 的 F410 與 F429 矛盾、山わさび是辣根）還沒改回 `build-reference.mjs`；`check-voice.mjs` 不檢查條列；定案寫法還沒寫進寫作 Skill 與頁型範本。
- 阻礙：等 Darren 看第三版；要不要在他電腦上讀 Google 地圖與 Trip.com 評論、寫作模型規則、設施費用算不算價格，都還沒決定。自動寫作仍暫停。
- 唯一下一步：Darren 看 `v3/preview.html`，說哪幾段還不行。
- 測試與 Git：沒有改程式；分支 `claude/sharp-fermat-2nj3mz` 已 push，沒有併進 `main`。

## 2026-11-16｜Claude Code｜住宿頁寫法寫進規則

- 已完成：Darren 看過旭川住宿第三版後說「這版好多了，把這個寫法寫進規則」。新增寫作 Skill `references/stay-page.md`（整頁結構、飯店段落版面、留什麼拿掉什麼、句子與用語、拆段流程、編輯的四個問題），並在 `SKILL.md`、`page-types.md`、`reviews-and-popularity.md`、`content-automation/local-writer.md`、`AGENTS.md`、`RULES_OVERVIEW.md` 加上指引。
- 已決定：住宿頁照這個寫法與流程；設施費用可以寫；住客的說法不寫「評論常提到」。
- 尚未完成：評論的第二個平台；這個流程用哪個模型；`check-voice.mjs` 不檢查條列；第三版樣本還沒上線、也還不是頁型範本；事實表已知錯誤沒改。
- 阻礙：上面兩件要 Darren 決定。自動寫作仍暫停。
- 唯一下一步：Darren 決定這個流程用哪個模型。
- 測試與 Git：只改規則文件；範本登記檔檢查與測試通過；分支 `claude/sharp-fermat-2nj3mz` 已 push，沒有併進 `main`。

## 2026-11-16｜Claude Code｜住宿頁流程的模型與本機階段測試

- 已決定（Darren）：住宿頁流程照樣本，Sonnet 5.5 寫、Opus 5.5 查核與編輯；先在本機做階段測試。
- 已完成：模型寫進 `stay-page.md`、`AGENTS.md`、`RULES_OVERVIEW.md`；新增 `content-automation/stay-page-local-test.md`（四個階段：一間飯店 → 三段 → 整篇 → 收尾，每階段停下來給 Darren 看）。
- 尚未完成：本機測試還沒開始；分支 `claude/sharp-fermat-2nj3mz` 還沒併進 `main`，本機要先取得這個分支。
- 唯一下一步：Darren 在本機對話說「住宿頁階段測試」。
- 測試與 Git：只改規則文件，240 項測試通過；已 push。

## 2026-11-17｜Claude Code｜住宿專門頁的範本與一次到位的流程

- 已決定（Darren）：住宿專門頁的寫法、標題、順序、照片嵌入與資料來源版面，以〈旭川飯店早餐〉樣本為準（「現在這個格式沒問題了」）；流程要一次到位，沒過關的稿不給他看。
- 已完成：新增寫作 Skill `references/stay-topic-page.md`（固定範本、十步流程、驗收六題、照片與嵌入）；`stay-page.md`、`SKILL.md`、選圖 Skill `embed-plan.md`、`embeds-and-data-blocks.md`、`AGENTS.md`、`RULES_OVERVIEW.md` 同步。樣本 `content-experiments/stay-local-test-2026-11-16/breakfast/`：`final.md`（六題驗收過關）、`embed-plan.json`（十間各一則 Instagram）、`preview-media.html`。
- 尚未完成：早餐頁沒上線、沒登記成頁型範本；溫泉頁（`onsen/`）與自駕頁照舊流程寫的版本沒過關，要照新流程重跑；網站程式的嵌入直接顯示與資料來源小字還沒做；動筆前檢查規格目前靠助手，沒有程式檢查；Trip.com 連結沒有逐一打開確認；譯名表待登記（KOKO 舊名、OMO7、WBF、Crescent、Super Hotel、庭院飯店）。
- 阻礙：無。
- 唯一下一步：溫泉頁照新流程從頭重跑一次，驗證這套流程換一頁也能一次過關。
- 測試與 Git：只改規則文件與測試資料夾；分支 `test/stay-local`，全部是本機 commit，沒有 push，沒有動 `main`、Sanity、D1。

## 2026-11-17｜Claude Code｜溫泉頁照新流程重跑

- 已完成：〈旭川溫泉飯店〉照 `stay-topic-page.md` 十步流程從頭重跑，放在 `content-experiments/stay-local-test-2026-11-16/onsen2/`。動筆前檢查擋下 8 條；讀者驗收六題第一次 4 過 2 不過（OMO7 沒直接回答、扇松園沒有去法），退回一次後六題全過。`final.md`（正文 3,316 字，`check-voice` 通過、`check-benchmark` 無錯誤）、`embed-plan.json`（六間各一則 Instagram，露櫻Grand 與 Super Hotel 找不到合格貼文）、`preview-media.html`。
- 新查到的事實：OMO7旭川官網首頁的設施清單把「温泉」標成沒有、「温浴施設」標成有（`onsen2/facts.md` SB9），舊事實 F684 讀反了；出湯號現行時刻（SB1）。學到的四條寫進 `stay-topic-page.md`「第二頁重跑學到的」。
- 尚未完成：溫泉頁與早餐頁都沒上線；自駕頁還沒照新流程重跑；網站程式的嵌入直接顯示與資料來源小字還沒做；流程沒接進自動寫作；`check-benchmark` 兩個警告（計程車、神威之湯沒附原文）與譯名表登記待處理；舊資料夾 `onsen/` 保留當對照。
- 阻礙：無。
- 唯一下一步：Darren 看溫泉頁預覽；沒問題的話自駕頁照同一流程重跑。
- 測試與 Git：分支 `test/stay-local`，全部本機 commit，沒有 push，沒有動 `main`、Sanity、D1。

## 2026-11-17｜Claude Code｜自駕頁照新流程重跑

- 已完成：〈旭川自駕住宿〉照 `stay-topic-page.md` 十步流程從頭重跑，放在 `content-experiments/stay-local-test-2026-11-16/parking2/`。這次從查問法與讀競品做起（舊版兩步都沒做）。動筆前檢查擋下 9 條；讀者驗收六題第一次 4 過 2 不過（JR Inn 與 KOKO 同一座停車場兩節對不上、第二組開頭在描述飯店），退回一次後六題全過。`final.md`（正文 3,593 字，`check-voice` 通過、`check-benchmark` 無錯誤無警告）、`embed-plan.json`（四則 Instagram：CABIN、AMANEK、Y's 官方的停車說明與 JR Inn 住客貼文）、`preview-media.html`。
- 三頁（早餐、溫泉、自駕）都照同一套流程過關，都是驗收退回一次後六題全過。學到的六條寫進 `stay-topic-page.md`「第三頁重跑學到的」。
- 尚未完成：三頁與主頁都沒上線、沒登記成頁型範本；網站程式的嵌入直接顯示與資料來源小字還沒做；流程沒接進自動寫作（`local-writer.md`），排定工作仍暫停；動筆前檢查與驗收目前靠助手，沒有程式；封面三頁同一張，要換；Trip.com、Agoda 連結沒有逐一打開確認；譯名表待登記（Matsueda旅館、兩間租車營業所、KOKO 舊名、OMO7、WBF、Crescent、Super Hotel、庭院飯店、D-Parking）；露櫻Grand 車位數官網兩個數字對不上（176 與分類加總 232）；JR Inn 住宿期間中途進出怎麼算查不到。舊資料夾 `parking/`、`onsen/` 保留當對照。
- 阻礙：無。
- 唯一下一步：Darren 看自駕頁預覽；三頁都認可後，決定先上線還是先把流程接進自動寫作。
- 測試與 Git：分支 `test/stay-local`，全部本機 commit，沒有 push，沒有動 `main`、Sanity、D1。

## 2026-11-17｜Claude Code｜網站版面：Instagram 直接顯示、資料來源小字

- 已完成：`src/lib/portableText.ts`（Instagram 嵌入直接輸出 iframe、`loading="lazy"`；「資料來源」一節包進 `aside.article-sources`）、`src/styles/global.css`（貼文寬 500px 置中、說明小字；資料來源小字、連結排成一段）、`src/components/ArticlePage.astro`（點了才載入的小程式只管 YouTube）、`scripts/embed-plan.mjs`（`pageType: "stay-topic"` 的例外）。測試從 240 項變 242 項，全部通過。用網站的程式重畫三頁預覽（`build-preview-site.mjs` → 各資料夾 `preview-site.html`），並用一篇已上線文章（旭岳登山）確認舊文章的資料來源與延伸資料正常。
- `npm run build` 整站建置通過（59 個頁面，站內連結與點擊深度檢查通過）。
- 尚未完成：沒有在瀏覽器打開建好的真正網站頁面（含目錄、頁首頁尾）看過；三頁測試用的 `embed-plan.json` 還缺 `title` 與 `checks` 欄位，上傳前要補；還沒併進 `main`，線上是舊版面；三頁與主頁沒上線；流程沒接進自動寫作。
- 阻礙：無。
- 唯一下一步：Darren 看用網站程式畫的預覽；認可後決定要不要把分支併進 `main`（線上 45 篇的資料來源會一起變）。
- 測試與 Git：分支 `test/stay-local`，本機 commit，沒有 push。

## 2026-11-16 Claude Code｜Skill 衝突檢查與修正

- **起因**：Darren 要求檢查專案所有 Skill 有沒有衝突，看完清單後說「全部修」。原則是較新的決定為準，沒有新增規則。
- **已修（會影響產出的 5 項）**：
  - 兩支檢查程式打架：`check-benchmark.mjs` 要求住宿表有「連結」欄，`audit_answer_first.py` 卻把任何正文外部網址判不合格。格式檢查改成放行表格「連結」欄與列、Trip.com 與 Agoda 訂房連結，其他照擋；自我測試加 5 個案例。已補連結的 `asahidake-stay`、`asahidake`、`asahidake-ropeway`、`higashikawa`、`rebun-island-stay` 現在都是 `mechanical_clear`。
  - 常見問題：寫作 `SKILL.md`、`heading-style.md`、`research-record.md`、驗收 `reader-acceptance.md` 拿掉「要設常見問題」的說明；格式檢查不再提醒「沒有常見問題區」，改成出現時提醒；`heading_review.py` 的固定標題改成延伸資料、資料來源。
  - 譯名：`japanese-sources.md` 刪掉下半段的舊順序（沒有漢字用羅馬拼音）。
  - 照片來源順序：寫作指南第12條、選圖 `image-needs.md`、`local-writer.md` 改成官方照片 → 免費圖庫 → 維基共享資源。
  - 潤稿範例：`examples.md` 開頭不再叫人學併句與「…的話」，註明衝突時以 `SKILL.md` 為準。
- **已清的過期說明**：潤稿 Skill 模型改寫 Opus 4.6、停用的 `editor-review.md` 與 `style-sources.md` 標上停用；寫作 `SKILL.md` 的作者分工、住宿段落、讀競品；`affiliate-links.md` 的表格連結與價格；寫作指南第4、11條用字與條號順序；驗收的口吻、含稅、住宿、嵌入與 `revise`（驗證程式不接受的判定詞，改成 `unsupported`）；選題 `SKILL.md` 的渡輪與說明欄、`next-group.md` 的每天上限；`embeds-and-data-blocks.md` 的影片說明與路線圖；`page-types.md` 的照片範圍；自動發布 Skill 補上寫作步驟照本機流程。`RULES_OVERVIEW.md` 同步。
- **沒有改的**：
  - `asahikawa-stay` 第 19 行正文有一條官方連結（旭川觀光物產情報中心），格式檢查仍會擋。這是已上線文章的文字，沒有動；下次改這篇時把連結移到延伸資料。
  - 驗收 Skill「前 30 篇試點每週抽查 2～3 篇」：現在抽查怎麼做沒有新決定，留著等 Darren 決定。
  - `check-copy.mjs` 與它的測試保留（現行流程不用，但不妨礙）。
- **測試**：`npm test` 234 個通過；`audit_answer_first.py --self-test` 通過。分支 `claude/project-skill-conflicts-63bb10` 已 push；Darren 2026-11-16 同意後已合併推到 `main`（合併前 `origin/main` 沒有新 commit）。
- **唯一下一步**：看自動寫作下一輪的執行紀錄，確認 `auto/wakkanai-writing` 合併 `origin/main` 後照新規則跑（住宿表有「連結」欄且格式檢查通過）。

## 2026-11-16 Claude Code｜Skill 衝突第二次檢查

- **起因**：Darren 要求再檢查一次。重搜第一次修過的關鍵字，並細讀上次只掃過的寫作範例、頁面規格、規劃檔格式、體驗研究四份檔案。
- **新找到並已修**：
  - 寫作 `examples.md` 第4節（完整版型範例）的基本資訊欄最後一列還是「官方介紹＋裸網址」，和第12條「連結」列的規定不合，照著寫會被兩支檢查擋。改成 `[官網]・[地圖]`。
  - 同一節教作者在正文留「〔圖片〕」佔位行，但沒有任何程式處理這一行，會被當成正文上線；現行流程是照片位置記在 `image-plan.json`。範例與第12條改成不留佔位行，格式檢查新增 `IMAGE_PLACEHOLDER` 會擋。
  - `examples.md` 第0到5節是第17條之前的書面用字（約、和、前往、抵達），開頭註明用字以第6節與第17條為準。
  - 寫作 `SKILL.md` 的交接步驟與完成條件、寫作指南「三步」補上 `check-benchmark.mjs`（原本只寫在第12條與 `local-writer.md`）。
  - 驗收 `SKILL.md` 的四層表還寫「H 樹與 FAQ」，已改。
- **沒有動、要 Darren 決定**：`lavender-season`（驗收通過、還沒上傳）的 `reader-preview.md` 第 21 行有一行「〔圖片〕富田農場的彩色花田…」。照現在的格式檢查，定稿時會被擋下來，不會帶著這行上線；但要有人把這行拿掉並重跑驗收的雜湊，文章才傳得上去。這是自動寫作的成果，沒有擅自改。
- **測試**：`npm test` 234 個通過；`audit_answer_first.py --self-test` 通過。Darren 2026-11-16 同意後已合併推到 `main`（合併前 `origin/main` 沒有新 commit）。
- **唯一下一步**：Darren 決定 `lavender-season` 那一行要不要由人工 session 拿掉後上傳。

## 2026-11-17 Claude Code｜新版面併進 main

- **已完成**：Darren 說「併進 main」。`test/stay-local` 先併入 `origin/main`（Skill 衝突整理的兩次修正），三個檔案衝突（`AGENTS.md`、`PROJECT_STATUS.md`、寫作 `SKILL.md`）兩邊都保留；寫作 `SKILL.md` 的旅館寫法採 `main` 較新的版本（不寫價格、連結欄），加上住宿頁與住宿專門頁的兩段指引。之後推到 `main`。
- **測試**：`npm test` 242 個通過；`npm run build` 通過（59 頁，站內連結與點擊深度檢查通過）。
- **線上確認**：推送後約兩分鐘網站重建完成。用瀏覽器打開 `offpathnotes.com/places/asahidake/asahidake-or-sounkyo/`，資料來源已是文末小字（12px、38 條連結排成一段），「延伸資料」照舊；首頁與旭川主頁回應正常。
- **還沒確認**：線上目前沒有任何文章含 Instagram 嵌入，所以「貼文直接顯示」只在預覽看過，線上還沒有實例。
- **尚未完成**：三頁住宿專門頁樣本沒上傳（嵌入清單缺 `title`、`checks`，封面要換，訂房連結沒逐條點開，譯名表待登記）；流程沒接進 `local-writer.md`；頁型範本沒登記；排定工作仍暫停。
- **Git**：`main` 與 `test/stay-local` 都已推送，工作區乾淨。
- **唯一下一步**：Darren 決定先上線三頁住宿專門頁，還是先把流程接進自動寫作。

## 2026-11-18 Claude Code｜三頁住宿專門頁上線準備、句子節奏規則（進行中）

- **起因**：Darren 說「先上線三頁」；中途要求看開源規範 zh-tw-writing 並測試，看了早餐頁潤前潤後說「蠻不錯的，都加這個」。
- **已完成**：
  - 三頁排進清單、頁面規格、候選登記與旭川群大綱（`asahikawa-stay-breakfast`、`-onsen`、`-parking`，網址 `/places/asahikawa/stay-*/`）；大綱檢查新增 `parentArticleId`（住宿專門頁掛在住宿頁底下，不用直接連地點主頁）；格式檢查放行連結文字含「官網」的訂房連結；譯名表補 12 筆。
  - 封包建在 `content-production/`：正文、研究紀錄、publication、標題紀錄、嵌入清單（20 則，2026-11-18 在瀏覽器逐則確認仍公開）。
  - 事實查核：三位查核子代理（Opus 5.5）逐條開官方來源，共 4 輪。照官方改掉的錯見各封包 `reference-review.md` 最後一節。16 條 Trip.com、Agoda 連結由協調者在瀏覽器逐條打開確認。
  - 句子節奏：規則寫在寫作 Skill `references/sentence-rhythm.md`，三頁都潤過（每個句號前的逗號 1.04／1.33／1.39 → 約 1.5），潤後由查核者逐句複查，沒有改到意思；對照稿在 `content-experiments/zh-tw-writing-test-2026-11-18/`。zh-tw-writing 附的檢查程式沒有執行。
- **阻礙**：三頁各 4 句住客說法（共 12 句）在 `fact-check.json` 仍是 `unreachable`，定稿關卡過不了。查核子代理開不了評論頁；協調者只在 Google 地圖抽查了 Dormy Inn旭川（和 11-16 紀錄吻合）。協調者不得自己把這 12 筆改記 verified（安全檢查擋下，理由正當）。等 Darren 決定：先拿掉這 12 句上線，或逐句重看評論後再上線。
- **尚未完成**：封面（自駕頁已選旭川市照片庫「常盤圓環」並裁好；早餐、溫泉改選旭川市照片庫中，維基共享資源下載被 429 擋）；`review.md`；上傳、開放索引、D1 登記；線上〈旭川住宿〉還沒有連到三頁（那一頁 Darren 親手改過，要加連結句先問他）。
- **測試**：`npm test` 242 個通過；`planning:check`、`queue:validate` 通過。
- **Git**：分支 `test/stay-local`，本段的修改已 commit，還沒推 `main`。
- **唯一下一步**：Darren 決定 12 句住客說法怎麼處理。

## 2026-11-18 Claude Code｜三頁旭川住宿專門頁上線

- **已完成**：`asahikawa-stay-breakfast`、`asahikawa-stay-onsen`、`asahikawa-stay-parking` 已上線並開放收錄（`/places/asahikawa/stay-breakfast/`、`stay-onsen/`、`stay-parking/`）。封面是旭川市フォトライブラリー的實拍（車站南側庭園、冬天的旭橋、常盤圓環）；Instagram 貼文 10、6、4 則。
- **住客說法**：Darren 決定讓查核者輪流用瀏覽器重看評論（沒登入；Google 地圖沒登入只看得到最新 5 則，主要靠 Trip.com 翻頁與 4travel）。12 句裡 6 句原樣過關、2 句改寫、4 句拿掉（其中 CABIN 停車改寫成官網的說法）。三頁的 `fact-check.json` 全部 verified（68、60、67 筆）。
- **流程上學到的**：住客說法要在寫作當下就由查核者用瀏覽器看，且以「沒登入看得到的範圍」為準，不然上線前重看會對不上；查核者輪流用瀏覽器可行（各自開分頁、用完關掉）。這兩點還沒寫進 `stay-topic-page.md`。
- **測試**：`npm test` 242 個通過；CI（`SANITY_PROJECT_ID=e8ctf7ee SANITY_DATASET=production npm run ci`）通過，62 頁、站內連結與點擊深度檢查通過。
- **線上確認**：三個網址回 200；瀏覽器打開早餐頁，標題、封面、10 則貼文（直接顯示）、資料來源小字、比較表都正常，沒有 noindex。溫泉頁與自駕頁只確認回 200，沒有逐頁看畫面。
- **D1**：三篇已登記 `published`；`ops-facts sync` 完成；新頁連回〈旭川住宿〉的連結已標成已連。
- **尚未完成**：線上〈旭川住宿〉連到三頁的連結句還沒加（大綱裡有三句草稿，那一頁 Darren 親手優化過，要他同意才加）；三頁的事實還沒進地點事實表的到期重查；查核提醒的小事（WBF 不住宿泡湯時間、JR Inn 含停車費方案等）記在各封包 `reference-review.md`；流程還沒接進自動寫作，排定工作仍暫停；三頁還沒登記成頁型範本。
- **Git**：`main` 與 `test/stay-local` 已推送。
- **唯一下一步**：Darren 決定要不要在〈旭川住宿〉加三句連到新頁。

## 2026-11-18 Claude Code｜住宿專門頁自動化流程、補兩處查核提醒

- **起因**：Darren 要自動化流程不用經過他審核；逐點回覆後同意：住客評論當主要來源、封面用官方照片庫街景、驗收的問題能自動驗證並多加一兩輪、順序由 Claude 定、住宿專門頁先跑，舊的小事修一修上線。
- **已完成**：
  - 流程寫進寫作 Skill `references/stay-topic-page.md`「自動化」一節（順序、岔路的預設做法、留給 Darren 的事），`local-writer.md` 加住宿專門頁的入口。
  - 新檢查程式 `scripts/check-stay-topic.mjs`（開頭不點飯店名與時間、標題形式、比較表位置、每間有訂房行且在比較表、住客說法句數、同一句重複、不指路、資料更新行），3 個測試。三頁線上稿通過；11-16 被退回的舊稿會被擋 5 項。
  - 線上補兩處：溫泉頁 WBF 不住宿泡湯改成實際時間與費用（10:00～23:00、最後入場 22:00、含毛巾大人 1,500 日圓）；自駕頁 JR Inn 改成「訂含停車費的方案，住宿期間可以進出」。兩處都由查核者核對官方後 verified，用 `revise-article-text.mjs` 更新線上。
  - 確認線上〈旭川住宿〉與旭川主題頁文末已自動列出三頁，不用改正文。
- **測試**：`npm test` 245 個通過；CI 通過（62 頁）。
- **尚未完成**：還沒有用新流程不問 Darren 跑過一篇新的住宿專門頁；每週摘要的格式與放哪裡還沒做；三頁的事實還沒進地點事實表的到期重查；排定工作仍暫停。
- **唯一下一步**：挑下一個地點的住宿專門頁，照「自動化」一節從頭到尾不問 Darren 跑一次。

## 2026-11-18 Claude Code｜富良野滑雪住宿，不經審核試跑上線

- **已完成**：`furano-stay-ski`（https://offpathnotes.com/places/furano/stay-ski/ ）照 `stay-topic-page.md`「自動化」一節從頭到尾沒有問 Darren，已上線並開放收錄；富良野主題頁（`hub-places-furano`）一併建立並開放收錄。摘要在 `content-automation/unattended-summary.md`。
- **各關卡**：動筆前檢查必修 11 條、預驗必修 4 條、事實查核 4 輪（第一輪 10 筆照官方改，最後 85 筆 verified）、讀者驗收 2 次過關。找貼文時發現 Fenix 館內餐廳已停業而官網沒更新，查證後拿掉那一行。
- **測試**：`npm test` 245 個通過；CI 通過（64 頁）。線上用瀏覽器看過：標題、封面、5 則貼文、兩張表、資料來源小字正常，沒有 noindex。
- **D1**：文章已登記 `published`，待補內連已登記；`ops-facts sync` 在背景跑。
- **尚未完成**：排定工作仍暫停，流程還沒有由排定工作自己跑過（這次是人工 session 當協調者）；分潤揭露句全站不一致，等 Darren 決定；封面等維基解除封鎖可換；`furano-stay` 等上層頁還沒寫（這些頁型還沒有範本）；富良野的事實還沒同步進地點事實表。
- **Git**：`main` 與 `test/stay-local` 已推送。
- **唯一下一步**：Darren 看 `unattended-summary.md` 與線上頁，決定要不要讓排定工作照這個流程自己跑住宿專門頁。

## 2026-11-19 Claude Code｜六篇舊住宿頁重跑完成、補回賣點

- **起因**：Darren 2026-11-18：「我覺得可以排定工作了，不過在這之前，可以把舊的住宿的文章都先重新 re 過一輪嗎？」過程中他對富良野滑雪住宿說「廢話還是很多」、對旭川主頁說「沒有任何 IG 貼文、東西也變太少」「要多一個 agent 判斷有沒有太少」。
- **已完成（都已上線）**：
  - 六篇主頁重寫換上線，H1 都改成「○○住宿推薦，住 A 還是 B？」：旭川、層雲峽、旭岳、稚內、利尻島、禮文島。每篇事實查核 3 到 5 輪後全部 verified，讀者驗收七題通過。
  - 旭川主頁補回每間的具體賣點並放 10 則 Instagram 貼文；層雲峽 6 則、旭岳 5 則、稚內 4 則、利尻島 3 則、禮文島 5 則。
  - 富良野滑雪住宿補回賣點（每間 158～256 字）。
  - 〈利尻山登山〉一句配合修改（新版住宿頁不再寫露營場）。
- **已決定（照預設、沒有問 Darren，細節在各封包 `review.md` 與 `content-automation/unattended-summary.md`）**：
  - 住宿專門頁住客說法上限從全頁四句放寬到八句（一間仍一句）。**這是規則變更，請 Darren 過目。**
  - Hotel Miyuki 改寫「美雪飯店」；北國大飯店（舊網域被別人拿走）整間不寫。
- **測試**：`npm test` 246 個通過；CI 通過（64 頁）。
- **尚未完成**：禮文島兩個地圖連結的落點沒用瀏覽器確認；分潤揭露句全站仍沒有（等 Darren 決定）；新譯名還沒登記進 `glossary.json`；六篇的事實還沒進 D1 的到期重查；排定工作仍暫停，流程還沒接進 `local-writer.md` 的主頁入口。
- **之後要重查的日期**：Island Inn利尻 2026-12-01 開放訂房；HOTEL TRUNK 年底營業（12 月中旬前）；宗谷巴士機場線 2027-02 起時刻；稚內市住宿稅 2027-03-01 生效；利尻飯店 2027-03 重新營業；2027 年渡輪時刻與各平台夏天可訂狀況。
- **Git**：`main` 與 `test/stay-local` 已推送。
- **唯一下一步**：Darren 看線上六篇與 `unattended-summary.md`，決定要不要打開排定工作。

## 2026-11-19 Claude Code｜七頁補「住客怎麼說」條列小段

- **起因**：Darren 問住客說法「我啥時候說一句了，可以多一點啊」，看過樣本後決定「都放」「列點清楚一點」「不用特別說有人了」。
- **已完成（都已上線）**：六篇住宿主頁與富良野滑雪住宿，每間細寫的旅館多一個 `**住客怎麼說**：` 條列小段；規則寫進寫作 Skill `references/stay-topic-page.md` 最後一節與 `AGENTS.md`；`check-stay-topic.mjs` 取消句數上限（每間最多三個粗體小段、正文上限 480 字）。
- **查核**：七頁各由原本的事實查核者逐點對評論紀錄，最後全部 verified；讀者驗收沒有重做（只加這個小段）。
- **測試**：`npm test` 246 個通過；CI 通過（64 頁）。
- **尚未完成**：旭川三頁專門頁沒有加（要針對早餐、泡湯、停車重讀評論）；研究紀錄 `facts-reviews.md` 很多統整句沒有分開算每個細點的則數，之後讀評論要一個點記一筆；排定工作仍暫停。
- **唯一下一步**：Darren 看線上七頁的「住客怎麼說」，決定要不要替旭川三頁專門頁重讀評論，以及要不要打開排定工作。

## 2026-11-19 Claude Code｜旭川三頁專門頁補「住客怎麼說」

- **已完成（都已上線）**：〈旭川飯店早餐〉〈旭川溫泉飯店〉〈旭川自駕住宿〉補上 `**住客怎麼說**：` 條列小段（6 間、3 間、1 間）。評論由查核角色用瀏覽器針對三個主題重讀，紀錄 `content-experiments/stay-rerun-2026-11-18/asahikawa/facts-reviews-topics.md`。
- **學到的**：讀評論時一個點記一筆（各平台則數、日期範圍、可用與否、反面說法），查核一輪就過；之後讀評論都照這個格式。
- **測試**：`npm test` 246 個通過；CI 通過。
- **尚未完成**：排定工作仍暫停；OMO7 停車與 AMANEK 尖峰人多兩句下次重查要補依據。
- **唯一下一步**：Darren 看線上十頁的「住客怎麼說」，決定要不要打開排定工作。

## 2026-11-19 Claude Code｜十頁「住客怎麼說」照標準篩選

- **已完成（都已上線）**：十頁住宿頁的住客條列照「留官網沒寫的事、最受好評的一項、評價兩極或缺點」篩選，148 條減到 106 條；規則寫進寫作 Skill `references/stay-topic-page.md` 最後一節與 `AGENTS.md`。
- **查核**：十頁各由原本的事實查核者確認留下的句子意思與強度沒變，全部 verified。
- **測試**：`npm test` 246 個通過；CI 通過。
- **尚未完成**：排定工作仍暫停；住宿頁新流程（含住客怎麼說的寫法與篩選）還沒接進 `local-writer.md` 的主頁入口。
- **唯一下一步**：Darren 看線上十頁，決定要不要打開排定工作。

## 2026-11-19 Claude Code｜住宿頁流程接進排定工作

- **Darren 的決定**：「飯店都沒問題了，住宿就這樣吧」；接下來住宿接進排定工作、同時開始修其他頁型。
- **已完成**：新增 `content-automation/stay-writer.md`（住宿主頁與專門頁的自動寫作流程：順序、模型、瀏覽器讀評論、「住客怎麼說」的寫法與篩選、預設做法、要留給 Darren 的事）；`local-writer.md` 兩處改成指向它；住宿主頁不再受「先有頁型範本」限制。
- **測試**：`npm test` 246 個通過。
- **尚未完成**：排定工作仍暫停；這套流程還沒有由排定工作自己跑過一篇。地點主頁的研究在另一個 session 進行（分支 `place-entry-study`）。
- **唯一下一步**：Darren 決定什麼時候打開排定工作；打開後第一篇住宿頁跑完，看 `unattended-summary.md` 與線上頁。

## 2026-11-19 Claude Code｜地點主頁研究（第 1 到 3 步，只研究與提案）

- **起因**：住宿頁做到位之後，照同樣方式研究「地點主頁」這種頁型該怎麼寫。只研究與提案，沒有改上線文章、沒有上傳、沒有碰 Sanity 與 D1。
- **已完成**（都在 `content-experiments/place-entry-study-2026-11-19/`）：
  - `01-current-pages.md`：東川、旭川、利尻島三篇線上主頁的讀者檢討（名字比介紹先出現、同一件事講三四次、主頁與子頁重複時刻表、念規格、沒有地圖、「為什麼去」最弱）。
  - `02-other-sites.md`：MATCHA、樂吃購、WAmazing 六篇地區攻略的寫法筆記。結論：別站讓人想去但排不出來，本站排得出來但不讓人想去。
  - `03-proposal.md`：地點主頁的六節結構、主頁獨有的內容、哪些只帶過並連到子頁、沒有子頁的地方怎麼辦，以及 8 件要 Darren 決定的事。
- **已決定**：Darren 說「先放棄我的修正」——東川他 11-03 親手改的句子，這次研究不當成要保留的標準。
- **尚未完成**：Darren 還沒回答提案的 8 件事；樣本（第 4 步）還沒做；部落客的文章沒讀到（擋讀取）。
- **測試**：只新增研究文件，沒有跑測試。
- **Git**：分支 `claude/place-entry-study-4e2142` 已推送，還沒併進 `main`。
- **唯一下一步**：Darren 看 `03-proposal.md`，回答 8 件要決定的事；同意後做樣本（建議先做利尻島），一節一節舊版新版對照給他看。

## 2026-11-19 Claude Code｜地點主頁研究：利尻島樣本

- **起因**：Darren 看完提案說「這些是要自動化的，但我要判斷的東西太多了吧」。8 件事改成全部照預設走，直接做樣本，他只看成品。他另外問住宿頁不是用 Sonnet 5.5 寫嗎，所以同一份規格 Opus 4.6 與 Sonnet 5.5 各寫一版。
- **已完成**（`content-experiments/place-entry-study-2026-11-19/sample-rishiri-island/`，沒有上線、沒有動 `content-production/`）：`spec.md` 規格；`new-b.md` 新版主頁（Sonnet 5.5 寫，Opus 5.5 查核兩輪後通過，`check-voice.mjs` 通過，正文約 2,950 字，舊版約 4,460 字）；`new.md`（Opus 4.6 版，沒有查核）；`compare.md` 舊版新版對照、移走的內容子頁有沒有、流程學到的事。
- **發現但沒有動的**：線上利尻島各頁有 4 處彼此對不上（祭典密集期、鬼脇煙火、冬天能住的旅館數、北麓野營場日期）；主頁若換新版，有 3 項內容子頁還沒有（5 月一日遊排法、禮文島當天趕利尻機場、全年營業 13 家）。都列在 `compare.md`。
- **尚未完成**：Darren 還沒看樣本；照片還沒選（只標了位置）；東川、旭川要不要新增子頁還沒問；寫法還沒寫進寫作 Skill；地點主頁用哪個模型寫還沒定（這次 Sonnet 5.5 版較好，但規則是住宿頁以外用 Opus 4.6）。
- **測試**：只新增實驗檔，沒有跑測試。
- **Git**：分支 `claude/place-entry-study-4e2142` 已推送，還沒併進 `main`。
- **唯一下一步**：Darren 看 `compare.md` 與 `new-b.md`，說新版方向可不可以、開頭要不要小表。

## 2026-11-21 Claude Code｜地點主頁的寫法寫進規則

- **已完成**：利尻島主頁樣本經 Darren 四輪意見後定稿（`content-experiments/place-entry-study-2026-11-19/sample-rishiri-island/new-b.md`，正文約 3,000 字，查核三輪通過；小標題改完後那一輪沒有再送查核）。寫法寫進寫作 Skill `references/place-entry-page.md`，`page-types.md`、`AGENTS.md`、`RULES_OVERVIEW.md` 同步。
- **已決定（Darren）**：第一節寫畫面不寫交通；看點小標題「名字｜賣點」，賣點挑最讓人想去的那件事；專有名詞先看官方繁中頁與台灣文章、用台灣多數叫法（ペシ岬寫佩西岬）；要他判斷的事太多，岔路要有預設。
- **尚未完成**：樣本沒上線、照片沒選、沒登記成頁型範本；主頁若換新版，3 項內容要先補進子頁（5 月一日遊排法、禮文島當天趕利尻機場、全年營業 13 家）；線上利尻島各頁 4 處彼此對不上；線上 3 篇與譯名表還寫 Peshi岬；東川要不要拆子頁、旭川祭典搬去哪還沒問；地點主頁的模型還沒由 Darren 定案；這條分支還沒併進 `main`。
- **測試**：規則文件與實驗檔，沒有動程式；合併前要跑 `npm test`。
- **Git**：分支 `claude/place-entry-study-4e2142` 已推送。
- **唯一下一步**：Darren 決定要不要把利尻島新版主頁換上線（要的話先補子頁那 3 項、選照片、整篇再查核一次）。

## 2026-11-24 Claude Code｜利尻島主頁改版上線

- **起因**：Darren 2026-11-21 說「要，換上線」。
- **已完成**：
  - 利尻島主頁換成新版（`content-production/rishiri-island/`，正文約 2,580 字；舊版備份在 `pre-place-entry/`）。六節結構、看點小標題「名字｜賣點」、三種排法各一個 H3。四個次要查詢用標題帶回來（北海道利尻島、利尻島旅遊、利尻島自由行、利尻島一日遊）。
  - 事實查核正式稿 3 輪，最後 69 筆全部 verified；讀者驗收八題 2 次（`acceptance-place-entry.md`）；`local-article-gates.mjs` 回 `gates_clear`。
  - 文內照片 3 張（利尻山、姬沼、仙法志海岸，都是 Pixabay），兩則影片改掛到新標題。海膽、拉麵、花三項找不到合格實拍，沒放。
  - 〈利尻島交通〉補兩段排法（5 月的一日遊接法、從禮文島當天趕利尻機場），已寫上線。
  - 譯名表 ペシ岬 改成佩西岬；大綱 `rishiri-island` 的標題與連結同步。
  - 分支併進 `main` 並推送（commit c3793a0）。
- **已決定（協調者照預設）**：姬沼倒影不改標題、補官方依據（F220）；「全年營業 13 家」不搬到子頁（和住宿頁對不上）；照片找不到合格的就不放、不硬湊到 6 張。
- **測試**：`npm test` 246 個通過；`planning:check`、`queue:validate` 通過。
- **尚未完成**：
  - 〈利尻島景點〉〈利尻島住宿〉線上還寫 Peshi岬。
  - 線上利尻島各頁 4 處彼此對不上（祭典密集期、鬼脇煙火、冬天能住的旅館數、北麓野營場日期），見 `content-experiments/place-entry-study-2026-11-19/sample-rishiri-island/compare.md`。
  - 〈利尻島交通〉的 `draft-tagged.md` 和線上版不一致（這次只補了 `reader-preview.md` 與線上）。
  - D1 的事實到期重查沒有登記新版用到的事實。
  - 其他地點主頁（旭川、稚內、禮文島、層雲峽、旭岳）還是舊寫法；東川要不要拆子頁、旭川祭典搬去哪還沒問 Darren；頁型範本還沒登記；地點主頁的模型還沒由 Darren 定案。
- **Git**：`main` 與 `claude/place-entry-study-4e2142` 已推送。
- **唯一下一步**：Darren 看線上的利尻島主頁，說可不可以當地點主頁的範本、下一篇要改哪個地點。

## 2026-11-24 Claude Code｜利尻島主頁換大標題、摘要與序言

- **起因**：Darren 看線上新版說「大標題跟第一段還有兩個序言都很空泛」。「第一段」是網站顯示在標題下方的摘要（`excerpt`），原本在介紹文章自己。
- **已完成（已上線）**：大標題改成「利尻島旅遊攻略，景點、美食與一日遊排法一次看」（Darren 從幾個選項裡挑的）；摘要、兩段序言、搜尋摘要改成先講只有利尻島才有的東西（白色戀人包裝上的山、現剝海膽、必比登的味樂、日本唯一的野生雛罌粟）。查核 68 筆全部 verified，`gates_clear`。舊的在 `content-production/rishiri-island/pre-h1-2026-11-24/`，兩種候選寫法在 `content-experiments/place-entry-study-2026-11-19/sample-rishiri-island/top-variants.md`。
- **學到的**：最上面三樣（大標題、摘要、序言）也要照「賣點挑最讓人想去的那一件事」；摘要不能寫「這篇整理了…」；競品大標題是「地名＋類型詞＋一串讀者會搜的具體名詞」，「攻略」「一次看」這類詞可以用，原則是標題不承諾頁面沒有的東西。已寫進寫作 Skill `references/place-entry-page.md`。
- **要留意**：石屋製菓 2026 年 12 月起逐步換新包裝，利尻山改成較抽象的插畫（事實表 F101）；摘要與利尻山小段拿白色戀人當賣點，新包裝全面換上後要重看。
- **測試**：`npm test` 246 個通過。
- **Git**：`main` 已推送。
- **唯一下一步**：Darren 看線上的利尻島主頁，說可不可以當地點主頁的範本、下一篇要改哪個地點。

## 2026-11-24 Claude Code｜利尻島主頁摘要與序言再改一次

- **起因**：Darren 看上一版摘要說「這些斷點好快喔」（五件事各半句）。
- **已完成（已上線）**：摘要與兩段序言換成「先講山，再講不爬山的人吃什麼」（Darren 從三種裡選的）。查核 69 筆全部 verified，`gates_clear`，`npm test` 246 個通過。候選寫法在 `content-experiments/place-entry-study-2026-11-19/sample-rishiri-island/top-variants.md`，舊的摘要在 `content-production/rishiri-island/pre-intro-2026-11-24/`。
- **寫進規則**：摘要與序言一段只講一兩件事、講完整再換下一件；兩者連著讀要順；序言點過的賣點，後面小段照樣完整寫（寫作 Skill `references/place-entry-page.md`）。
- **Git**：`main` 已推送。
- **唯一下一步**：Darren 看線上的利尻島主頁，說可不可以當地點主頁的範本、下一篇要改哪個地點。


## 2026-11-24 利尻島主頁海膽的賣點改寫（Claude Code）

- Darren：「剝好當場吃感覺好無聊喔」「新鮮海膽現場直接吃，這樣不是更有爆點嗎」。序言後半句改成「直接吃自己現剝的新鮮海膽」，小標題改成「海膽｜新鮮海膽，現場直接吃」，小段第一句跟著改；作者（Sonnet 5.5）寫、查核者（Opus 5.5）查，查核要求序言補上「自己」，免得讀成店家剝好端上來。
- 已上線（Sanity 修訂 Ev0Juh2Y4bpY1hEeby9ni1）；事實查核 69 項通過，SHA（LF）b68d65af…0d3d，`gates_clear`，`npm test` 246 通過。改前備份在 `content-production/rishiri-island/pre-uni-2026-11-24/`。
- 規則：地點主頁寫法「有什麼好玩、好吃的」多一條，賣點寫讀者得到什麼、不寫動作。
- 尚未完成與唯一下一步不變：等 Darren 看線上版，決定能不能當地點主頁範本、下一個改哪個地點。

## 2026-11-24 地點主頁加吸引力審查者（Claude Code）

- 已決定：Darren 問「這樣不是應該多一個 agent 來處理這件事嗎」。地點主頁流程在作者與事實查核之間多一位吸引力審查者，清單在寫作 Skill `references/place-entry-hook-review.md`（五個問題，各附 Darren 的原話）；`place-entry-page.md`、`AGENTS.md`、`RULES_OVERVIEW.md` 已同步。
- 已完成：拿禮文島主頁舊版試跑一次（Opus 5.5），結果在 `content-experiments/place-entry-study-2026-11-19/hook-review-trial-rebun-island.md`：退回 12 處，並從子頁找出主頁沒用上的賣點（澄海岬的禮文藍、北方金絲雀公園是吉永小百合電影的外景校舍、觀光協會說島上的夏天就是海膽）。
- 尚未完成：審查者挑的賣點合不合 Darren 的口味還沒給他確認；禮文島主頁還沒照新寫法改；這一步還沒接進自動寫作（`local-writer.md` 由另一個 session 負責）。
- 測試與 Git：只改規則文件與研究檔，`npm test` 通過，已推 `main`。
- 唯一下一步：Darren 看審查者挑的賣點對不對，再決定要不要拿禮文島主頁照整套流程不問他跑一次。

## 2026-11-24 禮文島主頁照地點主頁新流程重寫，做到可上傳（Claude Code）

- Darren 說「跑禮文島」：整套流程中間不問他跑一次。規格 → 作者（Sonnet 5.5）→ 吸引力審查四輪（Opus 5.5，退回 7、1、0、2 處）→ 事實查核四輪（Opus 5.5，共改 10 處）→ 讀者驗收（小修後通過，六處已改）。
- 已完成：封包 `content-production/rebun-island/` 換成新版，`gates_clear`，事實查核 121 項通過，SHA（LF）0e61b3cc…7db6，`npm test` 246 通過；改版前備份在 `pre-place-entry/`。過程檔在 `content-experiments/place-entry-study-2026-11-19/sample-rebun-island/`（含協調者先猜 Darren 會挑哪幾處的 `coordinator-predictions.md`）。
- 已決定（協調者的預設）：禮文島沒有天氣頁與祭典頁，六節之後保留「各月氣溫與穿著」「祭典與活動」兩節，事實與舊版逐格相同；8 小時步道在子頁沒有景色的事實，不列成看點，改列久種湖。
- 尚未完成：**還沒上線**，線上仍是舊版，所以只推分支、沒有推 `main`；文內照片與嵌入要照新標題重排（`rewrite-carry.json` 還指著舊標題）；暫編的 F602～F608 還沒補進地點事實表與 D1；子頁之間對不上的地方（利尻到禮文船程 40 或 45 分、敦盛草保護區開放期間、5/11 與 5/15）沒動；舊版主頁有、子頁沒有的幾項（面積、導覽地圖 11 個景點、中文宣傳影片）沒搬。
- 唯一下一步：Darren 看禮文島新版，說可以就換上線（先重排照片與嵌入）。


## 2026-11-24 禮文島主頁再改九處，拆頁待決定（Claude Code）

- Darren 看過禮文島新版：協調者先猜的九處他說「對，你在意的有問題」；另外問「這篇內容這麼長你沒有考慮分成多篇嗎」。
- 已完成：九處由作者改完、查核者複查（文字全部成立，只補事實標記）。看點現在八項：禮文敦盛草、澄海岬、須古頓岬、桃岩展望台、久種湖、北方金絲雀公園、海膽、花魚鏘鏘燒。`gates_clear`，事實查核 117 項通過，SHA（LF）d4d80b1f…594c，`npm test` 246 通過。九個例子寫進 `place-entry-hook-review.md`；沒有天氣頁或祭典頁的地點怎麼處理寫進 `place-entry-page.md`。
- 尚未完成：仍未上線（只推分支）；照片與嵌入要照新標題重排；`check-benchmark` 對「電影（北のカナリアたち）」有一個誤報提醒，要改檢查程式或譯名表才會消。
- 阻礙：要不要替禮文島新增天氣頁與祭典頁（替已核准的群新增頁面），等 Darren 決定。現在兩節各約 1,000 字、10 筆事實，不到短頁門檻，要拆得先補研究。
- 唯一下一步：Darren 決定拆不拆頁。


## 2026-11-24 禮文島主頁改版上線、利尻島補照片、禮文島新增天氣頁與祭典頁（Claude Code）

- 已完成：禮文島主頁照地點主頁寫法改版上線（Sanity 修訂 D3rGZvf5CsVKIWgXPeA6ZS，線上已確認）。這一版是「六節＋各月氣溫與穿著＋祭典與活動」，八個看點各一張照片、兩個嵌入；`gates_clear`，事實查核 118 項通過，SHA（LF）7765947d…4cd4，`npm test` 246 通過。改版前備份在 `content-production/rebun-island/pre-place-entry/`。
- 已完成：利尻島主頁補海膽、利尻拉麵、利尻雛罌粟三張看點照片（Darren：「利尻看起來就是沒有圖啊」），六個看點都有照片；稚內美食補一張稚內拉麵（原本兩張文內照片其實沒掉，延後載入時看起來是空白）。
- 已決定：Darren 同意替禮文島新增〈禮文島天氣〉〈禮文島祭典〉兩頁（「好啊 天氣跟祭典」），已加進大綱、page-specs、文章清單與地點事實表（F609～F676），研究紀錄在各自封包。主頁先上含兩節資料的版本；只有六節的版本存在 `content-production/rebun-island/phase2-six-sections/`，兩個新頁上線時一起換，換之前對照 `removed-to-subpages.md`。
- 協調者的錯：天氣頁與祭典頁沒有頁型範本就叫作者開寫，Darren 指出「這些還沒有做範例頁啊」。兩份作者草稿（`rebun-island-weather`、`rebun-island-festival` 的 draft-tagged.md）只當樣本，沒有查核、沒有驗收、沒有 review.md，不上線。
- 尚未完成：天氣頁、祭典頁的頁型範本（照地點主頁的方式做：看線上哪裡不行 → 別站文章給 Darren 挑 → 結構 → 樣本）；新事實還沒登記 D1；禮文島主頁封面的授權查核日是 2026-10-26，超過 30 天驗證程式會擋，要重查；利尻島拉麵照片是一般醬油拉麵，不是味樂；利尻島景點頁、住宿頁還寫 Peshi岬；禮文島與利尻島子頁之間幾處數字對不上。
- 唯一下一步：天氣頁範本研究第一步（看線上天氣頁哪裡不行、找別站同類文章）。


## 2026-11-24 地點主頁缺照片改放 Instagram 貼文（Claude Code）

- 已決定：Darren「沒有圖片不是要你去找 IG 貼文嗎」。地點主頁的看點找不到合格實拍時，改放一則 Instagram 貼文，不放替代照片；官方帳號優先，沒有才用遊客的公開貼文。規則在選圖 Skill `references/embed-plan.md` 與寫作 Skill `references/place-entry-page.md`；`scripts/embed-plan.mjs` 對 `pageType: place-entry` 放寬（最多 12 則），測試已加。
- 已完成：利尻島主頁的海膽（利尻町觀光協會，神居海岸公園剖開的海膽）、利尻拉麵（北海道廳「離島の玉手箱」，碗緣印著味樂的拉麵）換成官方貼文；禮文島主頁的桃岩展望台換成個人攝影帳號的雲海貼文（說明寫明從桃岩展望台拍）。三張替代照片已拿掉，已上傳並推 `main`。
- 尚未完成：禮文島的海膽（仍是岩手縣拍的海膽丼）與久種湖（看不到湖面）找不到合格貼文，照片暫留。
- 唯一下一步：Darren 看三篇別站天氣文章，挑最接近的。


## 2026-11-25 禮文島海膽與久種湖換成 Instagram 貼文（Claude Code）

- Darren 問「為什麼找不到？連 IG 上面都沒有嗎？你有用日文去找嗎」。查了上次的紀錄：有用日文，但組合太少（沒有用店名加うに搜），而且 Google `site:instagram.com 久種湖` 當天回 0 則、隔天回 9 則。不是沒人去。
- 已完成：禮文島主頁海膽換成遊客在爐端燒千鳥拍的海膽丼貼文（字卡寫「炉ばた ちどり ＠礼文島」），久種湖換成遊客在湖畔拍的夕陽貼文（說明寫「国内最北の湖、礼文島の久種湖」）；兩張替代照片已拿掉、已上傳。協調者親自打開兩則確認過畫面。
- 已決定：找貼文要用的日文搜尋組合與「找不到要附搜尋字、0 則要再試一次」寫進選圖 Skill `references/embed-plan.md`。
- 尚未完成：久種湖貼文看得到湖面與山影，但看不出是不是禮文岳；kaido_photo 有一則「久種湖から…利尻山と礼文岳」沒看到，之後可以換。Google 中途出現機器人檢查，沒有繞過，幾組搜尋字沒試。
- 唯一下一步：Darren 看三篇別站天氣文章，挑最接近的。


## 2026-11-25 地點主頁登記範本、規則整理（Claude Code）

- 已完成：利尻島主頁登記成地點主頁的頁型範本（`page-models/place-entry/rishiri-island.md`）。新寫地點主頁的流程檔 `content-automation/place-entry-writer.md`；讀者驗收八題整理成驗收 Skill `references/place-entry-acceptance.md`。`place-entry-page.md` 的過期說明改成現況、第 6 節標題改成帶地名、流程一節改成指到流程檔。寫作 Skill `SKILL.md`、`writing-guide.md` 第 12、13 條、`page-types.md`、`nanny-level.md`、`heading-style.md`（新增「地點主頁」一節），選題 Skill `selection-workflow.md`，選圖 Skill `SKILL.md`、`image-packet.md`，驗收 Skill `SKILL.md`，`chat-optimize.md`、`RULES_OVERVIEW.md` 的舊說法都加上地點主頁的例外。
- 已決定：Darren 說利尻島「可以當範本」；找貼文用日文多種組合、放慢、可分次做（「你有用日文去找嗎」「你的頻率搜尋可以慢一點，不一定要在一個裡面做完」）。流程檔裡的預設：主頁要等同地點子頁都上線才寫；舊大綱照六節重排，屬於子頁的 mustAnswer 不帶進來；事實只用已上線子頁，不重新上網查；吸引力審查最多 3 輪、事實查核最多 4 輪、讀者驗收最多退 4 次；看點找不到照片與貼文時先上線、下一輪接著找。
- 尚未完成：`local-writer.md` 還沒分流到流程檔（另一個 session 管），接上前排定工作不寫地點主頁；模型沒定案；富良野群四篇主頁大綱是舊結構；稚內、旭川、東川、旭岳、層雲峽主頁還沒照新寫法改；範本的 Otatomari沼 還沒重查；本次沒有 commit。
- 唯一下一步：Darren 決定地點主頁用哪個模型，以及要不要把 `local-writer.md` 接上 `place-entry-writer.md`。

## 2026-11-25 地點主頁接進自動寫作（Claude Code）

- 已決定：Darren 說「接上」。`local-writer.md` 開頭與第 1 步加上地點主頁的分流，第 2 步第 0 點的主頁判定改成指到 `place-entry-writer.md`。
- 尚未完成：排定工作還沒自己跑過一篇地點主頁；模型沒定案；富良野群四篇主頁要等同地點子頁都上線才會被挑到，而子頁的頁型大多還沒有範本。
- 唯一下一步：天氣頁範本，Darren 看三篇別站天氣文章，挑最接近的。

## 2026-11-25 地點主頁模型定案、天氣頁範本另開 session（Claude Code）

- 已決定：地點主頁作者用 Sonnet 5.5（Darren：「就確定是用 Sonnet 寫啦」）。
- 天氣頁範本 Darren 要求另開新的 session 做（這個 session 太長）；已做的第一、二步在 `content-experiments/weather-page-study-2026-11-24/`。
- 唯一下一步：新 session 接著做天氣頁範本，先請 Darren 從三篇別站天氣文章挑最接近的。


## 2026-11-26 層雲峽主頁照地點主頁新寫法重寫，做到可上傳（Claude Code）

- Darren 問「這篇是不是可以重寫了」。前提都符合（有利尻島範本、六個子頁都在線上、Git 稿與線上版內容一致、後台沒有沒同步的手動修改），照 `content-automation/place-entry-writer.md` 跑完整套，中間沒有問他。
- 已完成：封包 `content-production/sounkyo/` 換成新版，`gates_clear`，SHA（LF）a595ea69…6265，事實查核 135 項全部 verified，`npm test` 通過。新大標題「層雲峽旅遊攻略，瀑布、纜車、紅葉與冰瀑祭排法一次看」，七個看點（銀河瀑布與流星瀑布、黑岳纜車、紅葉、層雲峽溫泉、冰瀑祭、峽谷火祭、KAMIKAWA KITCHEN），六節之後保留資料節「層雲峽溫泉街與上川町美食」。改版前備份在 `pre-place-entry/`，規格在 `spec.md`，每一輪經過在 `review.md`。
- 經過：作者（Sonnet 5.5）→ 吸引力審查三輪加四次複審 → 事實查核 4 輪（第 2 輪的紀錄有四筆對錯句子，查核者第 3 輪自己回報並從頭重建）→ 標題檢查（改一個 H3）→ 讀者驗收退回 3 次、第 4 次通過。七個看點的照片與貼文規劃好了（`images/`），還沒上傳。
- 已決定（協調者照預設）：大函賣點太弱不列看點，併進「是什麼樣的地方」；溫泉看點寫成「層雲峽溫泉｜有一座露天浴池就在石狩川旁邊」（吸引力、讀者驗收、事實查核三邊意見不同，都顧到）；只有 2026 年一屆資料的內容只在看點小段各留一次並寫明那一屆；譯名表的雨龍瀑布同步線上寫法。
- 尚未完成：**還沒上線**，線上仍是舊版，只推分支 `claude/nice-cray-ufi2f2`、沒有推 `main`；暫編事實 F600～F626 沒進地點事實表與 D1；大綱 JSON 的 `sounkyo` 還是舊標題與舊連結句；子頁連回主頁的連結文字還是「層雲峽值得去嗎」。
- 阻礙（要 Darren 決定）：**該拆，缺美食頁。** 美食資料節約 1,450 字、25 筆事實，已超過短頁門檻（15 筆、800 字）；要不要替旭川群新增〈層雲峽美食〉一頁。美食頁型還沒有範本。
- 唯一下一步：Darren 看新版（`content-production/sounkyo/reader-preview.md`），說可以就換上線（換正文、上傳照片與貼文、同步大綱）。


## 2026-11-26 層雲峽主頁新版換上線（Claude Code）

- Darren 看過成果後說「換上線」。
- 已完成：層雲峽主頁換成地點主頁新寫法（Sanity 修訂 mSwCGsbHguxwEMvlojK6uw）：正文、大標題「層雲峽旅遊攻略，瀑布、纜車、紅葉與冰瀑祭排法一次看」、SEO 描述與摘要一起換；4 張文內照片（峽谷岩壁、黑岳纜車、紅葉、冰瀑祭）與 5 則嵌入（新綠散步影片、雙瀑台、河邊露天浴池、峽谷火祭、KAMIKAWA KITCHEN 的貼文）照新標題放好；封面沿用。舊的冰瀑祭短片從主頁拿掉（冰瀑祭頁還在）。大綱的 `sounkyo` 同步成新標題與連結句。
- 測試與 Git：`npm test` 246 通過，`npm run build`（含站內連結、結構化資料、網址深度檢查）通過，`planning:check`、`queue:validate`、`gates_clear` 都過；已推 `main`，網站重建後線上就是新版。
- 尚未完成：暫編事實 F600～F626 還沒補進地點事實表與 D1（雲端沒有 D1 權限）；六個子頁與旭川、旭岳比較頁連回主頁的連結文字還是「層雲峽值得去嗎」；文章清單裡這篇的暫定標題還是舊的（清單驗證有過，沒動）；照片與貼文的幾處落差與還沒試的搜尋字記在封包 `review.md` 與 `images/embed-plan.json`。
- 阻礙（要 Darren 決定）：**層雲峽該不該拆一頁美食**（美食資料節約 1,450 字、25 筆事實，超過短頁門檻；美食頁型還沒有範本）。
- 唯一下一步：Darren 看線上的層雲峽主頁；決定要不要新增〈層雲峽美食〉。其餘還沒照新寫法改的主頁是稚內、旭川、東川、旭岳。


## 2026-11-26 地點主頁的連結拉成單獨一行，層雲峽主頁先改並上線（Claude Code）

- Darren 看層雲峽主頁線上版：「我在想ＸＸＸ都有寫 這種的是不是換成直接單獨拉出來會比較沒有那麼硬要」。先給三段舊版新版對照，他說「好啊」。
- 已決定：地點主頁連到子頁的連結另起一行「看更多：頁名｜那一頁有什麼」，不接在段落最後當一句話；連結本來就在判斷句或指示裡的留在句子裡。他沒有另外指定開頭的字與範圍，協調者照對照裡的「看更多：」做，範圍先只限地點主頁。規則在寫作 Skill `references/place-entry-page.md`「連到子頁的連結怎麼放」，驗收八題第 7 題、`place-entry-writer.md`、`RULES_OVERVIEW.md`、`AGENTS.md` 已同步。
- 已完成：層雲峽主頁九句連結句改成連結行並換上線（Sanity 修訂 B52D3CpXq3fB4hYRAcrsMD）。作者改、事實查核第 5 輪 142 項全部 verified（九行寫的內容逐項對過子頁都有），`gates_clear`，SHA（LF）4cac65d1…6cbc。照片、嵌入與 11 個站內連結都搬過去了；大綱的連結句同步成連結行。
- 測試與 Git：`npm test` 246 通過，`npm run build` 通過，`planning:check` 通過；已推 `main`。
- 過程中的狀況：事實查核做到一半撞到用量上限中斷，重置後從頭重做，結果沒有受影響。
- 尚未完成：範本利尻島與過渡版禮文島的連結句還是舊寫法（規則已註明連結怎麼放照規則、不照範本）；其他頁型要不要跟進還沒決定；連結行現在是一般段落，沒有專用樣式；上一段列的幾項（暫編事實 F600～F626 登記、子頁連回主頁的連結文字、層雲峽美食要不要拆頁）不變。
- 唯一下一步：Darren 看線上的連結行順不順眼；可以的話，利尻島（範本）與禮文島主頁照同一個格式改。


## 2026-11-26 利尻島、禮文島主頁的連結句改成單獨一行並上線（Claude Code）

- Darren 看過層雲峽主頁的連結行後說「利尻島跟禮文島也改」。
- 已完成：利尻島 11 行、禮文島 9 行連結行，換上線（Sanity 修訂 利尻島 B52D3CpXq3fB4hYRAdD9Bp、禮文島 TM0AY1yBg7WZInNlmZZBUY）。一位作者（Sonnet 5.5）改、一位事實查核者（Opus 5.5）用差異比對確認只改了連結句與連結行，逐行對過每一行寫的內容那一頁都有；利尻島 79 項、禮文島 124 項全部 verified，兩篇 `gates_clear`。照片、嵌入與站內連結都搬過去了。原句裡帶的事實（氣溫、冬天休館）留在段落裡，只拿掉指路的半句。
- 已完成：利尻島範本檔照線上新版重存（`page-models.mjs --add`，`--check` 通過）；稚內群大綱裡兩篇的連結句同步成連結行；`place-entry-page.md`、`RULES_OVERVIEW.md`、`AGENTS.md` 改成「三篇主頁都已照這個格式」。
- 測試與 Git：`npm test` 246 通過，`npm run build` 通過，`planning:check` 通過；已推 `main`。
- 尚未完成：禮文島的六節版（`phase2-six-sections/`，等天氣頁、祭典頁上線時要換）連結句還是舊寫法；禮文島住宿段「冬天有些旅館休館」只標了一間旅館的事實編號，查核者建議在研究記錄補桃岩莊、星觀莊的營業期間（不擋上線）；大綱裡禮文島連到天氣頁、祭典頁的兩句預定連結句還是舊寫法；其他頁型要不要用連結行還沒決定；連結行沒有專用樣式。層雲峽的幾項（美食要不要拆頁、暫編事實 F600～F626 登記、子頁連回主頁的連結文字）不變。
- 唯一下一步：Darren 決定層雲峽要不要拆一頁美食；其餘還沒照地點主頁新寫法改的主頁是稚內、旭川、東川、旭岳。


## 2026-11-26 地點主頁先以三篇當測試頁，重心回到做範本（Claude Code）

- Darren：「地點頁面的測試頁面應該先以這些為主，我現在還是以範本為主。」
- 已決定（協調者的理解，已寫進 `AGENTS.md`）：地點主頁先以層雲峽、利尻島、禮文島三篇當測試頁，稚內、旭川、東川、旭岳的主頁先不改；現在的重心是替還沒有範本的頁型做範本。層雲峽美食要不要拆頁，等美食頁型有範本時再決定。
- 尚未完成：八種頁型還沒有範本（交通、景點總覽、單一景點、美食、天氣、祭典、步道與登山、跨地點）；層雲峽、利尻島、禮文島主頁留著的幾項小事見前面三段。
- 測試與 Git：只改規則文件，`npm test` 通過，已推 `main`。這個 session 很長，可以安全結束。
- 唯一下一步：另開新的 session 接著做天氣頁範本，從第二步的結果開始：請 Darren 從別站的天氣文章裡挑最接近他要的（`content-experiments/weather-page-study-2026-11-24/02-other-sites.md`）。
## 2026-11-26 天氣頁的寫法、範本與〈禮文島天氣〉上線（Claude Code）

- 已完成：天氣頁範本研究第 3 步到上線。Darren 從三篇別站文章挑方向（「1 的表格加 3 的寫法，三個問題照預設 各取優點」），同意結構，一節一節看過〈禮文島天氣〉樣本，整篇說「可以，寫成規則並準備上線」，上線前說「把這個也列成範本」。
- 已完成：〈禮文島天氣〉上線並開放索引（`/places/rebun-island/weather/`，Sanity 修訂 TM0AY1yBg7WZInNlmZa5I2），事實查核 61 筆全部 verified、偏好審查通過、讀者驗收 `acceptable`、`gates_clear`，網站 CI 通過。封面是禮文町官方素材「桃岩3」。已登記成天氣頁的頁型範本。
- 已完成：寫作 Skill `references/weather-page.md`、`references/preference-review.md`；驗收 Skill `references/weather-acceptance.md`；`content-automation/weather-writer.md`；`local-writer.md` 加天氣頁分流；`SKILL.md`、`heading-style.md`、`page-types.md`、`writing-guide.md` 第 1 條、`RULES_OVERVIEW.md`、`AGENTS.md` 同步。大綱、頁面規格、文章清單的標題與查詢詞已同步。地點事實表新增 F677～F680（台北平年值、寒流定義、環境省的霧與雲海）。
- 已決定（Darren）：氣溫拿台北對照；逐月表加問題式標題；利尻、禮文共用的停航天數兩頁都放；大標題用「禮文島天氣攻略，8月只像台北3月，四季穿法、雲海與渡輪停航一次看」；**每一頁的開頭先介紹這個地方再帶進主題**；第三節補回「多留一天」；參考他在前兩個範本的偏好（因此多一位偏好審查者，模型照 Sonnet 5.5 寫、Opus 5.5 審）。
- 協調者照預設做的：四季總表拿掉「看得到什麼」改四欄；字數下限改 1,300；雲海只留環境省資料撐得住的部分（禮文島觀光協會網站回 503、網頁存檔從雲端讀不到）；次要查詢改成標題帶得到的詞，其餘記 `tableQueries`。
- 尚未完成：
  - D1 沒登記（雲端 Default 環境沒有 D1 權限）：這篇的 `ops-article`、`ops-links register`、`ops-facts sync` 與 F677～F680。
  - 文內照片與嵌入還沒放。候選：禮文町素材「香深港」（kanko_51）放停航那一節；觀光協會 YouTube「礼文島桃岩展望台」（晴天，對題普通）。維基共享資源與免費圖庫當天回 429 或擋讀取，沒查。
  - 觀光協會網站恢復後重查雲海頁，補回三個觀看地點與條件（`gaps.md`）。
  - 利尻島、旭川、層雲峽、稚內四篇天氣頁還是舊寫法；利尻島天氣頁沒有停航天數表。
  - 禮文島主頁等〈禮文島祭典〉上線後才換成純六節的版本。
  - Darren 語音輸入裡的「repeater」沒有確認是哪個詞。
  - 排定工作仍暫停；天氣頁流程還沒有由排定工作自己跑過。
- 測試：`npm test` 246 通過、`npm run planning:check`、`npm run queue:validate`、`node scripts/page-models.mjs --check` 通過。
- 唯一下一步：祭典頁的範本研究第一步（看線上祭典頁哪裡不行、找別站同類文章給 Darren 挑）。

## 2026-11-26 每一頁都一樣的寫法整理成一頁（Claude Code）

- 起因：Darren 說接下來測試新東西時，共用的規則跟他在意的東西不要再做錯；又說要整理成適合撰寫的規則，讓作者知道他要的內容長什麼樣。
- 已完成：寫作 Skill 新增 `references/core-style.md`（作者動筆前第一份讀），內容只收他在住宿頁、地點主頁、天氣頁講過、不分頁型的要求，寫成「要寫成什麼樣」，附已定案的改前改後例子、交稿前的十題、給協調者的流程。接進 `SKILL.md`、`writing-guide.md`、`preference-review.md`、`weather-writer.md`、`place-entry-writer.md`、`stay-writer.md`、`local-writer.md`（都只在作者的閱讀清單加一行）與 `chat-optimize.md`「做範本」第 2 步；`AGENTS.md`、`RULES_OVERVIEW.md` 同步。
- 已決定（協調者的歸納，Darren 還沒逐條看過）：哪些算不分頁型；只對某種頁型講過的八件事列在第 7 節，新頁型做範本時一次問他。
- 沒有做：沒有新增檢查程式；已上線的文章沒有因此改；`.agents/working/claude-code.md` 還是天氣頁 session 的進行中紀錄，沒有動。
- Git：分支 `claude/shared-rules` 接在天氣頁分支之後。天氣頁分支併進 `main` 後，Darren 說「好，併進去」，已把 `origin/main` 併進分支（`AGENTS.md`、`PROJECT_STATUS.md` 兩邊的段落都保留）、`npm test` 246 個通過，併進 `main` 並推送。
- 唯一下一步：Darren 看 `core-style.md`，說哪幾條不是他的意思；下一個範本（祭典頁）提結構、做樣本之前先讀這一頁。

## 2026-11-27 祭典頁的寫法與〈層雲峽冰瀑祭〉樣本（Claude Code）

- 已完成：祭典頁範本研究四步。線上四篇祭典頁的檢討、別站十篇、台灣 Google 搜尋結果與三個方向的缺點、推薦與結構提案，都在 `content-experiments/festival-page-study-2026-11-26/`。
- 已完成：〈層雲峽冰瀑祭〉樣本（`sample-sounkyo-festival/`）。作者 Sonnet 5.5；事實查核 9 輪，最後 58 項全部 verified；偏好審查 5 輪通過；讀者驗收第 2 次 `acceptable`；`fact_tags.py`、`check-voice.mjs` 通過，正文 1,835 字。Darren 一節一節看過，每節說可以，大標題挑 A「層雲峽冰瀑祭2027攻略，當天來回還是住一晚，日期、門票、交通與煙火一次看」。
- 已完成：寫作 Skill `references/festival-page.md`；`content-automation/festival-writer.md`；驗收 Skill `references/festival-acceptance.md`；`local-writer.md` 加祭典頁分流；`SKILL.md`、`page-types.md`、`core-style.md`、`preference-review.md`（加 J、K 題）、`RULES_OVERVIEW.md`、`AGENTS.md` 同步。
- 已決定（Darren）：樣本用層雲峽冰瀑祭；方向混搭（主幹替讀者做決定，借一節會場看點）；大標題帶年份；當屆資料集中一張表；峽谷火祭之後放進候選頁〈層雲峽夏天〉、紅葉谷點燈歸到紅葉的內容；合併候選要用讀者會搜的詞來收、不硬湊；有先後順序的事照順序一步一步講；數字換成讀者有感的基準。
- 協調者照預設做的（他沒有另外表示意見）：看點減成兩個加一段（撐不起一項就併）；第 2 節 H2 寫「近年煙火時間」；連結另起一行「看更多」；模型組合；照片與貼文的數量；不寫建議待多久與什麼時候人多（查不到可靠來源）。
- 尚未完成：
  - **樣本還沒上線、還沒登記成範本**，都要 Darren 親口說。上線前還要做：搬進封包 `content-production/sounkyo-festival/`（舊版備份）、標題檢查、`audit_answer_first.py`、`check-benchmark.mjs`、`local-article-gates.mjs`、封面與文內照片及貼文、換正文、同步大綱與頁面規格。
  - 一頁寫好幾個活動的祭典頁（稚內、利尻島、禮文島）還沒有寫法。
  - 合併候選的 `mergeCandidates[]` 欄位與檢查程式還沒寫；現有三群還沒回頭盤點（Darren 還沒回答要不要盤點）。〈層雲峽夏天〉還沒排進清單。
  - 嵌入封包的 `"pageType": "festival"` 選圖 Skill 與檢查程式還沒有。
  - 冰瀑祭第 52 回的煙火、購票方式、會場圖官方還沒公布（預計 2026 年 12 月中到 2027 年 1 月上旬重查）；道北巴士冬季時刻 12 月再查。
  - 研究紀錄的新事實 F700～F731 是暫編號，還沒進地點事實表與 D1。
- 測試：`npm test` 通過。分支 `claude/festival-page`，還沒併進 `main`。
- 唯一下一步：Darren 說要不要把樣本換上線、要不要登記成祭典頁的範本。

## 2026-11-27 冰瀑祭樣本照 Darren 的意見再改一輪，做到可上線（Claude Code）

- Darren 一節一節看過之後又挑出五件事，都改完並寫成全站規則（`core-style.md`、偏好審查 J～M 題、`festival-page.md`）：
  - 回程那段「其實看不太懂」→ 有先後順序的事照順序一步一步講（「這個應該不只在轉車會遇到」）。
  - 多冷「比較起來沒什麼感覺」→ 數字換成讀者身體記得的基準，改成拿寒流比（「這種比較才有感，其他地方也是」）。
  - 「祭典的話背景是不是很重要」「景點跟當地特色都是，甚至是美食」→ 把脈絡講出來；樣本補了 1976 年誰開始辦的。
  - 「值得專程去嗎」第一段「這段講來幹嘛的，好無聊喔」→ 每一段先想讀者要感覺到什麼，不講工法；那一節重排成先帶讀者走進會場，「走進冰裡面」過了事實查核（寫成「人不只站在外面看，還能走進冰裡面」）。
  - 「我需要的是自動化，所以不要問我」→ 寫法上的選擇自己判斷、過關再給結果。
- 已完成：樣本搬進封包 `content-production/sounkyo-festival/`（舊版在 `pre-festival-page/`），`gates_clear`，SHA（LF）e325db19…9d30。事實查核 58 項全部 verified、偏好審查 7 輪、讀者驗收第 4 次 `acceptable`、標題檢查改動 0 個。封面、文內照片 1 張、官方影片 2 支照新標題重排位置（`images/`），兩份計畫驗證通過；另外找不到合格的新照片。
- 已決定（Darren）：峽谷火祭放進候選頁〈層雲峽夏天〉、紅葉谷點燈歸到紅葉的內容；合併候選用讀者會搜的詞來收、不硬湊。
- 尚未完成：
  - **還沒上線、還沒登記成範本**（要 Darren 親口說）。他說「可以」之後又改過的段落（值得專程去嗎一節、開頭第一段、摘要、多冷第一段、回程段、峽谷火祭）他還沒看過定稿。
  - 上傳的順序有坑：先移除舊的文內照片與嵌入，再換正文，再插照片，最後插嵌入（舊標題已不存在，直接換正文會搬不過去）；封面圖說要另外更新。
  - 大綱、頁面規格、文章清單還是舊標題與舊查詢詞；暫編事實 F700～F731 沒進地點事實表與 D1。
  - 其餘照上一段（另一型祭典頁、合併候選的欄位與盤點、`pageType: festival` 的嵌入、第 52 屆公布後重查）。官方短片是 2024 年 12 月發布，兩年的期限快到，下次重查會被擋。
- 測試：`npm test` 246 通過。分支 `claude/festival-page`，還沒併進 `main`。
- 唯一下一步：Darren 說「上線」（要不要一併登記成範本）。

## 2026-11-27 〈層雲峽冰瀑祭〉換上線並登記成祭典頁範本（Claude Code）

- Darren：「確定了 可以上線跟登記成範本」。
- 已完成：冰瀑祭換成祭典頁新寫法（Sanity 修訂 75n2AlVDnCyyNY5Jyf91MK）：標題「層雲峽冰瀑祭2027攻略，當天來回還是住一晚，日期、門票、交通與煙火一次看」、SEO 描述、摘要、正文一起換；文內照片 1 張與官方影片 2 支照新標題放回；站內連結 4 條都在。封包 `gates_clear`，事實查核 58 項全部 verified。
- 已完成：登記成祭典頁範本（`page-models.mjs --add`，`--check` 通過）；大綱、頁面規格、文章清單的標題、各節名稱、連結行、查詢詞同步（「門票」「煙火時間」改記 `tableQueries`）。
- 上線後發現並修掉：資料來源 8 條網頁存檔連結被轉換程式弄壞（網址裡再包一個 `https://`），改成不帶內層協定的寫法後重新換正文，線上連結 0 條壞的。
- 尚未完成：
  - 重排後的幾段（值得專程去嗎一節、開頭第一段、摘要、峽谷火祭）Darren 還沒逐段看過定稿。
  - 封面圖說還是舊的（封面沒有重新上傳，圖說要另外更新成「2006 年 2 月拍攝…」）。
  - D1 沒登記（這篇的事實同步、暫編事實 F700～F731 進地點事實表）。
  - 網站的轉換程式遇到網址裡再包網址會出錯，還沒修（現在靠寫法避開）。
  - 官方短片 2024 年 12 月發布，兩年期限快到，下次重查要換。
  - 第 52 屆的煙火、購票方式、會場圖公布後重查（2026-12-15、2027-01-10）；道北巴士冬季時刻 12 月再查。
  - 另一型祭典頁（一頁寫好幾個活動）的寫法；合併候選的欄位、檢查程式與三群的盤點（Darren 還沒回答要不要盤點）；〈層雲峽夏天〉候選頁；支笏湖冰濤祭候選；`pageType: festival` 的嵌入上限。
- 測試與 Git：見下一行的合併紀錄。
- 唯一下一步：Darren 看線上的冰瀑祭頁；下一個要做範本的頁型由他決定（還沒有範本的是交通、景點總覽、單一景點、美食、步道與登山、跨地點，以及另一型祭典頁）。

## 2026-11-27 Search Console 排優化順序、〈層雲峽天氣〉照天氣頁寫法重寫上線（Claude Code）

- Darren：「你先去 search console 看一下你覺得要先去優化哪些文章」。用他的 Chrome 讀 Search Console 近 28 天（10/28～11/24）：全站 42 次點擊、1,260 次曝光、平均排名 9.7。建議順序：層雲峽天氣（436 次曝光、排名 7.7）→ 稚內交通（237、9.3）→ 層雲峽交通（122、8.1）→ 冰瀑祭（79、15.7，同日已由祭典頁 session 換上線）。稚內渡輪的曝光多半是日文查詢，先不排。Ahrefs 連接器裡沒有本站的專案，拿不到 Search Console 資料。
- Darren：「先改層雲峽天氣」。
- 已完成：照 `content-automation/weather-writer.md` 重寫並換上線（Sanity 修訂 75n2AlVDnCyyNY5JyfJ2uS 之後再插照片與嵌入）。新標題「層雲峽天氣攻略，8月早晚就像台北2月，四季穿法、楓葉與初雪封路一次看」。五節：各月氣溫和台北差多少 → 四季怎麼穿 → 楓葉什麼時候去 → 幾月開始下雪、冬天會不會封路 → 出發前怎麼查。過程與決定在 `content-production/sounkyo-weather/review.md`、`content-automation/unattended-summary.md`。
- 已完成：大綱（H1、各節、查詢詞、連結句）、頁面規格、文章清單同步成新標題；層雲峽事實表新增 F548～F569。
- 已決定（協調者照流程的預設，Darren 還沒看過）：銀泉台照片從這頁拿掉；觀光協會貼文移到四季怎麼穿一節。
- 尚未完成：
  - Darren 還沒看過線上的新版。
  - D1 沒登記新事實 F548～F569。
  - 稚內交通、層雲峽交通屬於交通頁，還沒有範本；照「先有範本再寫」，適合拿其中一篇做交通頁範本。
  - 其餘三篇舊寫法的天氣頁（利尻島、旭川、稚內）還沒重寫。
  - Search Console 資料目前只能靠 Darren 的 Chrome 手動讀，沒有自動取得的方式；改版成效要等 28 天後再看。
- 測試與 Git：見下一行的合併紀錄。
- 唯一下一步：Darren 看線上的層雲峽天氣頁；決定下一篇是做交通頁範本（稚內交通）還是繼續重寫其他天氣頁。

## 2026-11-27 一頁寫好幾個活動的祭典頁：研究與〈禮文島祭典〉樣本（Claude Code）

- Darren：「好誒 可以做 研究看看」。分支 `claude/festival-multi-page`。
- 已完成：研究三步（`content-experiments/festival-multi-study-2026-11-27/`：`01-current-pages.md`、`02-serp-and-other-sites.md`、`03-proposal.md`）。最重要的發現：稚內、利尻島、禮文島接「祭典、活動、花火、某月」中文自動完成都沒有詞，這種頁主要給站內讀者；別站七篇沒有一篇替讀者挑日子或把活動接上末班船。
- 已完成：〈禮文島祭典〉補研究（歷年日期總表 2016～2026、主角現場、交通時刻；新事實 F937～F963 在封包 `reference-review.md` 第四節）與樣本。作者 Sonnet 5.5；事實查核 9 輪，最後 45 條全數 verified；偏好審查 7 輪通過；讀者驗收第 4 次 `acceptable`；`fact_tags.py`、`check-voice.mjs`、`audit_answer_first.py` 通過，正文 1,432 字，SHA（LF）c84755f4…。大標題原本是「禮文島祭典2027，看島上唯一的花火要住一晚，7月神轎遶境與水產祭一次看」，Darren 看了說怪，改成「禮文島祭典2027攻略，島上唯一的花火在8月10日前後，神轎遶境、水產祭與回程船班一次看」。
- 已完成：寫作 Skill `references/festival-calendar-page.md`、驗收 Skill `references/festival-calendar-acceptance.md`；`festival-page.md`、`page-types.md`、`SKILL.md`、`festival-writer.md`、`local-writer.md`、`RULES_OVERVIEW.md`、`AGENTS.md` 同步。
- 已決定（協調者的預設，Darren 還沒看過）：結構四節、年份放大標題但不寫「日期」、模型組合、照片貼文最多 4 則、只收遊客看得到東西的活動（馬拉松、溫泉美食健行不放）。
- 尚未完成：
  - Darren 看樣本；上線與登記成範本都要他親口說。上線前還要：大綱與頁面規格同步新標題、標題檢查、`local-article-gates.mjs`、封面與照片貼文、`review.md`；上線後禮文島主頁換成六節版（`content-production/rebun-island/phase2-six-sections/`，連結行要先照新格式改）。
  - 禮文島事實表 F656 要更正；F937～F963 還沒寫進地點事實表與 D1。
  - `check-benchmark.mjs` 警告「海膽祭」第一次出現沒附原文（利尻島的活動，本頁只提一次），上線前決定要不要補括號。
  - 線上〈稚內祭典〉〈利尻島祭典〉還是舊寫法；〈稚內冬天〉合併候選沒決定；`festival-writer.md` 還沒加這一型的分流（等範本）。
- 測試：`npm test` 246 通過，`planning:check`、`queue:validate`、`page-models.mjs --check` 通過。
- 唯一下一步：Darren 看〈禮文島祭典〉樣本（`content-production/rebun-island-festival/reader-preview.md`），說要不要上線、要不要當這一型的範本。

## 2026-11-27 〈禮文島祭典〉樣本的標題（Claude Code）

- Darren 看樣本：「大標題感覺很怪，然後哪幾天配合，聽起來也很怪。」
- 已完成：大標題改成「禮文島祭典2027攻略，島上唯一的花火在8月10日前後，神轎遶境、水產祭與回程船班一次看」（照他認可過的天氣頁、冰瀑祭標題的組法），第一個 H2 改成「禮文島祭典是什麼時候？」。事實查核複查通過（45 條 verified，SHA d7884ed7…）。
- 已寫進規則：`core-style.md`（大標題與小標題要是台灣人會問會講的話）、偏好審查 N 題、`festival-calendar-page.md` 的結構表與「最上面三樣」、驗收八題第 7 題。
- 尚未完成：照上一段；新標題 Darren 還沒說可以。
- 唯一下一步：Darren 看改過的標題與樣本，說要不要上線、要不要當範本。

## 2026-11-27 〈禮文島祭典〉樣本：賣點與標題長度（Claude Code）

- Darren 看了改過的標題又說：「疫情開放跟遊客要去哪也沒有吸引力」「你改成那樣也沒有吸引力啊」「title 這麼長有什麼用，SEO 有寬度限制」。
- 已完成：大標題改成「禮文島祭典2027，7月吃現烤海膽、8月港邊看花火」（約 21 個全形字）；水產祭移到神轎前面；疫情與募資從標題、開頭、摘要、花火一節拿掉；花火一節改寫成遊客遇得到的事（2025 年 1,600 發與人潮、港邊攤位、海峽祭）。事實查核 42 條全數 verified（SHA 7ceeba12…）、偏好審查第 10 輪通過、讀者驗收第 5 次 `acceptable`（之後只有小修）、格式檢查通過。
- 已寫進規則：`core-style.md`（賣點只能是讀者到現場會吃到、看到、遇到的東西；大標題與 seoTitle 30 個全形字以內）、偏好審查 N、O 題、`festival-calendar-page.md`（最上面三樣、樣本學到的第 1 點改寫）、驗收八題第 7 題。
- 尚未完成：已上線的長標題（天氣頁、冰瀑祭等 35 字以上）要不要縮短，等 Darren 決定；其餘照前兩段。
- 唯一下一步：Darren 看新版樣本，說要不要上線、要不要當範本。

## 2026-11-27 多活動祭典頁改成平鋪直敘（Claude Code）

- Darren 看了短標題版又說（語音輸入，整理後）：「大標題這樣子也不對，這個東西可以平鋪直敘地說：禮文島祭典有什麼，然後 2027 最新禮文島祭典指南之類的字。內容應該是禮文島有哪些祭典、時間，然後逐個介紹它的特色，配上圖片或是 IG。這應該是這篇文最符合使用者想要看到的東西。」
- 已決定（Darren）：這一型的結構是 有哪些 → 什麼時候 → 逐個介紹特色（每個配圖片或 IG）；大標題平鋪直敘。協調者原本「挑主角、其餘一張表」的結構作廢。
- 已完成：〈禮文島祭典〉樣本重排。H1「禮文島祭典有哪些？2027最新禮文島祭典指南」；H2「禮文島祭典有哪些？什麼時候？」（年曆表）→「禮文島各祭典的特色」（敦盛草感謝祭、水產祭、嚴島神社祭、花火大會與海峽祭）→「禮文島看完祭典，回得了稚內或利尻島嗎？」。事實查核 43 條全數 verified（SHA 9236d0c1…）、偏好審查第 11 輪的 3 處已改、讀者驗收第 7 次 `acceptable`、格式檢查通過，正文 1,613 字。
- 已完成：`festival-calendar-page.md`（狀態、只做一件事、結構、逐個介紹怎麼寫、大標題、照片與貼文）與 `festival-calendar-acceptance.md`（第 1～3 題）改成新結構。
- 已完成（同日補）：每個祭典的配圖計畫（封包 `images/`）：敦盛草感謝祭配禮文敦盛草實拍與心島渡輪官方 IG、嚴島神社祭配禮文町教育委員會的 YouTube 影片、水產祭配心島渡輪官方 IG、花火配禮文町地域振興協力隊的 IG 短片；海峽祭沒找到。封面主選香深港實拍（畫面右側有旅館字樣，備案是主頁封面）。`scripts/embed-plan.mjs` 加了 `festival-calendar` 頁型（比照地點主頁放寬則數與兩年限制）。都還沒下載上傳。
- 尚未完成：其餘照前幾段（還沒上線、沒登記範本、大綱未同步、F656 更正、F937 起的新事實未登記）。
- 唯一下一步：選圖回來後給 Darren 看整篇，說要不要上線、要不要當範本。

## 2026-11-28 〈禮文島祭典〉上線並登記成範本（Claude Code）

- Darren 收到整篇後說「沒問題」。
- 已完成：〈禮文島祭典〉上線（Sanity 修訂 75n2AlVDnCyyNY5JyhB3XM，已開放索引）。封面是香深港渡輪站實拍（2013 年，CC BY 2.5）；文內照片 1 張（禮文敦盛草）；嵌入 4 個（心島渡輪官方 IG 2 則、禮文町教育委員會 YouTube 1 支、禮文町地域振興協力隊 IG 短片 1 則）；站內連結 5 條。封包 `gates_clear`，事實查核 43 項 verified，SHA（LF）9236d0c1…；整站 CI 通過。
- 已完成：登記成祭典頁第二篇範本（`page-models.mjs --add`，`--check` 通過）；大綱、頁面規格、文章清單同步；禮文島事實表登記 F937～F963、更正 F656 與 F70；D1 已登記（連結、事實、文章狀態 published）。
- 已完成：`festival-calendar-page.md`、`festival-page.md`、`page-types.md`、`SKILL.md`、`festival-writer.md`、`local-writer.md`、`RULES_OVERVIEW.md`、`AGENTS.md` 改成「已上線、有範本、自動寫作可以寫這一型」。
- 尚未完成：
  - 禮文島主頁換成純六節版（`content-production/rebun-island/phase2-six-sections/`，連結行要先照新格式改；大綱裡主頁連到祭典頁的連結句還是舊寫法）。
  - 線上〈稚內祭典〉〈利尻島祭典〉還是舊寫法，要不要照新範本重寫等 Darren 說；〈稚內冬天〉合併候選沒決定。
  - 已上線的長標題（天氣頁、冰瀑祭等 35 字以上）要不要縮到 30 字內，Darren 還沒回答。
  - 海峽祭沒有照片或貼文；花火的短片畫面認不出是禮文島（靠帳號與標籤認定）。
  - 2027 年各祭典日期公布後重查（事實表到期日 2027-05-01）。
- 測試：`npm test` 246 通過，`planning:check`、`queue:validate`、`page-models.mjs --check` 通過。
- 唯一下一步：禮文島主頁換成純六節版。

## 2026-11-28 禮文島主頁換成純六節（Claude Code）

- Darren：「換禮文島主頁」。
- 已完成：主頁拿掉「禮文島各月氣溫與穿著」「禮文島的祭典與活動」兩節（含 6 個 H3），「禮文島幾月去最好？」最後加兩行連結行連到天氣頁與祭典頁；正文 3,409 字。已換上線（`replace-article-body.mjs`，照片、貼文、站內連結都帶過去，內文區塊 134 → 112）。封包 `gates_clear`，事實查核 78 項 verified，SHA（LF）2a2e8113…；標題檢查改動 0 個；整站 CI 通過；D1 連結與事實已同步。改前的稿在 `content-production/rebun-island/pre-six-sections/`。
- 已完成：順手更正一句線上舊版的小錯（活動「集中在5月到9月」→「5月底到8月」，查核者指出 9 月已沒有活動）。大綱這頁的標題與連結句同步。
- 已決定（協調者）：在線上版上只刪節與改三句，不用 2026-11-24 的舊六節版覆蓋。
- 尚未完成：
  - 主頁「延伸資料」還列著禮文島觀光協會官網（rebun-island.jp），那個網站現在打不開（照「正文不叫讀者去看打不開的網站」要處理，這次沒動）。
  - 主頁與新頁都不再寫的：最北花之馬拉松、溫泉美食健行、雲海另外兩個觀看地點。
  - `sync-from-live.mjs` 轉回 Markdown 時會弄掉「看更多：」連結行的連結，還沒修。
  - 其餘照上一段（稚內、利尻島祭典頁舊寫法；長標題要不要縮短；〈稚內冬天〉候選）。
- 測試：`npm test`、`planning:check`、`queue:validate` 通過。
- 唯一下一步：Darren 看線上的禮文島主頁與祭典頁；決定線上〈稚內祭典〉〈利尻島祭典〉要不要照新範本重寫。

## 2026-11-28 〈稚內祭典〉〈利尻島祭典〉照範本重寫上線（Claude Code）

- Darren：「重寫這兩篇」。分支 `claude/festival-rewrite-wakkanai-rishiri`。
- 已完成（兩篇都換上線，`replace-article-body.mjs --retitle`，索引狀態不動）：
  - 〈稚內祭典〉：H1「稚內祭典有哪些？2027最新稚內祭典指南」；逐個介紹三個（狗拉雪橇大會與雪地樂園、北門神社祭、稚內港南極祭），白夜祭、冰雪廣場、秋天點燈因為事實少只在時間表或併進別段。正文 1,944 字；事實查核 4 輪、49 項 verified；偏好審查 3 輪；讀者驗收第 2 次 `acceptable`；標題檢查改動 0 個；`gates_clear`，SHA（LF）be6ff3dd…。嵌入 3 支影片（稚內市官方 2 支、北海道新聞 1 支，後者標成非官方），封面沿用。
  - 〈利尻島祭典〉：H1「利尻島祭典有哪些？2027最新利尻島祭典指南」；逐個介紹五個（北見富士神社祭、港口啤酒花園、北海島祭、利尻浮島祭、海膽祭）。正文 1,996 字；事實查核 5 輪、51 項 verified；偏好審查 3 輪；讀者驗收第 2 次 `acceptable`；標題檢查改動 0 個；`gates_clear`，SHA（LF）b6855115…。嵌入 5 則（心島渡輪官方 IG 1、遊客 IG 1、遊客 YouTube 3），封面沿用。
- 已完成：補研究（歷年日期總表、既有事實更正）在 `content-experiments/festival-multi-study-2026-11-27/rewrite-wakkanai/`、`rewrite-rishiri-island/`；新事實利尻島 F964～F986（F969、F982 空號）與 F1012、稚內 F987～F1011 已登記進地點事實表並同步 D1；大綱、頁面規格、文章清單同步；譯名表新增 28 條、「犬橇」改「狗拉雪橇」（對照表 `names-wakkanai-rishiri.md`）。整站 CI 通過。
- 這次更正的線上舊錯：利尻島鬼脇會場是 7 月最後一個週日（舊稿寫第 4 個週日）、仙法志末班巴士 17:48、鬼脇花火只有 2023 年、浮島音頭遊行近三屆沒有；稚內冰雪廣場只有 2 月上旬一個週末（舊稿寫每年 2 月）、狗拉雪橇大會近年曾因雪況取消、煙火發數與點燈「每晚」說過頭。
- 尚未完成：
  - 線上〈稚內景點〉四處、〈稚內〉主頁一處和這次查到的事實對不上，兩頁也還在用「犬橇」（清單在 `rewrite-wakkanai/fact-check-round1.md` 與名字對照表最後一節）。
  - 兩篇的 IG 貼文只用嵌入端點確認了帳號與說明文字，沒有親眼看圖；D1 的連結登記是「待補」狀態（頁面上其實已經連好），下次補內連會自動對上。
  - 2027 年各祭典日期與時刻表公布後重查；稚內北門神社祭出海的時間地點、利尻島海膽祭幾點開始查不到。
  - 其餘照前幾段（長標題要不要縮短、〈稚內冬天〉候選、禮文島主頁延伸資料裡打不開的官網、`sync-from-live.mjs` 的連結問題）。
- 測試：`npm test`、`planning:check`、`queue:validate` 通過。
- 唯一下一步：Darren 看線上的稚內、利尻島祭典頁；決定要不要修〈稚內景點〉與〈稚內〉主頁對不上的地方。

## 2026-11-28 〈稚內〉主頁與〈稚內景點〉與稚內祭典對齊（Claude Code）

- Darren：「修這兩頁」。分支 `claude/wakkanai-consistency`。
- 已完成（兩頁都換上線，`replace-article-body.mjs`；照片、嵌入、連結都帶過去）：
  - 〈稚內景點〉約 13 處最小修改：被送給稚內市的是電影裡的演員犬、往宗谷交流公園的巴士改成聲問線「約30到35分鐘」（2 月約 35 分鐘，並提醒標※的班次不進公園）、秋天點燈不寫「每年」、「破冰船」改南極觀測船、刪掉找不到出處的「再走1分鐘」、名字改成狗拉雪橇、雪地樂園、雪地車，資料來源補兩條。事實查核 123 項 verified，SHA（LF）c258d9b7…。
  - 〈稚內〉主頁：煙火改「近年多半約2,500發」、冰雪廣場改「近兩年都在2月上旬的一個週末」、「犬橇」改「狗拉雪橇」（含搜尋說明）。事實查核 101 項 verified，SHA（LF）acfe7432…。
- 查核者用 diff 確認兩頁其餘正文逐字沒動；標題沒有變；兩個封包 `gates_clear`；整站 CI 通過；大綱裡連到稚內祭典的連結句同步改名。改前的稿在各自的 `pre-2026-11-28/`。
- 尚未完成：`wakkanai-sights/heading-review.json` 是舊紀錄（和現在的標題對不上，這次沒有動標題所以沒處理）；兩頁的 `draft-tagged.md` 是潤稿前的版本、和線上措辭不同（這次兩份各自改）。其餘照前幾段。
- 測試：`npm test`、`planning:check` 通過。
- 唯一下一步：Darren 看線上稚內群的幾頁；之後要做哪一種頁型的範本由他決定（還沒有範本的是交通、景點總覽、單一景點、美食、步道與登山、跨地點）。

## 2026-12-01 交通頁的寫法、〈稚內交通〉照新寫法換上線（Claude Code）

- Darren：「做交通頁範本」。分支 `claude/transport-model`。研究在 `content-experiments/transport-page-study-2026-11-30/`（線上八篇哪裡不行、讀者怎麼搜與別站怎麼寫、結構提案與四段補充）。
- 已完成：
  - 〈稚內交通〉照新寫法重寫並換上線（`replace-article-body.mjs --retitle`，索引狀態不動）。H1「稚內交通攻略，札幌到稚內怎麼去、到了不開車怎麼移動」；7 個 H2、16 個 H3、7 張表、正文約 3,800 字。事實查核 18 輪、96 條全數 verified；偏好審查 6 輪；讀者驗收 7 輪（夏、冬兩個情境）；逐塊單獨讀 1 輪；`gates_clear`。
  - 線上原有的 3 張文內照片與 2 個影片搬到新的小標題底下：上傳工具新增 `media-moves.json`（`scripts/replace-body.mjs` 的 `mediaMoves`），小標題改名時指定照片與嵌入的新位置。
  - 規則檔：寫作 Skill `references/transport-page.md`、驗收 Skill `references/transport-acceptance.md`、流程檔 `content-automation/transport-writer.md`，`local-writer.md` 加上交通頁的分流。
  - Darren 這次講的全站規則：連結行的說明怎麼寫（11-30）；每個小標題底下那一塊要單獨讀得懂（12-01，`core-style.md` 第 2 節、偏好審查 P 題）。只對交通頁講的：當地怎麼移動要寫足、所有移動方式都要交代、用 H3／列點／表格切塊但脈絡句要留。
  - 稚內事實表新增 F1013～F1072，更正 F45、F69、F904、F1038、F1044、F1045、F1066、F1067；大綱、頁面規格、文章清單已同步；`ops-facts sync` 已跑。
  - Cowork 與 Claude Code 寫作比較（`content-experiments/cowork-compare-2026-12-01/`）：一節、一位評審，Cowork 初稿必改 6 處、Code 初稿 12 處；Cowork 用的模型不明，換模型的對照測試 Darren 還沒說要不要做。
- 已決定（Darren）：「可以，寫成規則並上線」。
- 尚未完成：
  - **還沒登記成交通頁的頁型範本**（要 Darren 親口說可以當範本）；在那之前自動寫作挑到交通頁仍然跳過。
  - 最後 34 處補名字的修改之後，偏好審查與讀者驗收沒有重跑（事實查核有）。
  - 沒有新選照片與嵌入：沿用線上原有的 3 張照片與 2 個影片，當地移動兩節沒有新照片；圖片封包 `image-plan.json`、`embed-plan.json` 裡的小標題還是舊的。
  - 寫法只在這一篇驗證過：只有一條巴士的地方（層雲峽、宗谷岬）、島上交通、旭川這種轉運站怎麼套還沒試。模型（作者 Sonnet 5.5、其餘 Opus 5.5）是預設，Darren 沒有親口定。
  - 這次發現別頁對不上、還沒改：〈宗谷岬交通〉是舊時刻（12/1 起回程末班 19:16）；〈稚內景點〉寫童夢沒有巴士、野寒布岬末班不同；有頁面寫渡輪站有餐廳；Sarobetsu 3、4 號冬天不是每天開。
  - 已上線頁面還沒照「連結行說明」「每一塊單獨讀得懂」兩條重查。
  - 會過期的時刻：機場巴士與班機到 2027-01-31、JR 到 2027 年 2 月、市內巴士冬季時刻到 2027 年 3 月、渡輪是 2026 年船班。
- 測試：`npm test`（246 項）、`planning:check`、`queue:validate` 通過。
- 唯一下一步：Darren 看線上的〈稚內交通〉，決定可不可以當交通頁的範本。


## 2026-12-02 〈稚內交通〉登記成交通頁的範本（Claude Code）

- Darren：「可以當範本」。雲端 session（他的電腦關機，接不上本機 session），分支 `claude/gifted-curie-guu587`。
- 已完成：比對 Git 稿件與線上版，文字一樣（`sync-from-live.mjs` 回報不一樣的 21 行都是轉換工具的問題：連結行與第一段的連結被弄掉、有序列點的編號變成 1）；用 `page-models.mjs --add` 登記，範本檔 `page-models/transport/wakkanai-transport.md`，`--check` 通過，`--for=wakkanai-transport` 回 `ready: true`。`transport-writer.md`、`local-writer.md`、`transport-page.md`、`RULES_OVERVIEW.md`、`AGENTS.md`、封包 `review.md` 裡「交通頁還沒有範本」的說法已改。
- 已決定（Darren）：〈稚內交通〉當交通頁的範本。
- 尚未完成（照 2026-12-01 段落，沒有變）：別頁對不上的事實（〈宗谷岬交通〉舊時刻、〈稚內景點〉的童夢巴士與野寒布岬末班、寫渡輪站有餐廳的頁、Sarobetsu 3、4 號冬天）等 Darren 說「修」；當地移動兩節沒有新照片；最後一批補名字之後偏好審查與讀者驗收沒重跑；已上線頁面還沒照「連結行說明」「每一塊單獨讀得懂」重查；Cowork 換模型測試；`sync-from-live.mjs` 的連結與編號問題。
- 阻礙：無。排定工作仍暫停。
- 唯一下一步：Darren 決定要不要修別頁對不上的事實，或接著做哪一種頁型的範本（景點總覽、單一景點、美食、步道與登山、跨地點）。

## 2026-12-02 五頁與〈稚內交通〉對齊（Claude Code）

- Darren：「修別頁對不上的事實」。雲端 session，分支 `claude/gifted-curie-guu587`。做法照 11-28：一頁一位修改者（Sonnet 5.5）只做最小修改 → 一位查核者（Opus 5.5，非作者）重開官方來源並用 diff 確認其餘正文逐字沒動 → 沒過的照建議句再改、複查 → 上傳。
- 已完成（五頁都寫進 Sanity，線上版與 Git 稿件比對一致；標題都沒動，照片、嵌入、站內連結都帶過去）：
  - 〈宗谷岬交通〉：天北宗谷岬線 2026-12-01 改正，回程變成 7:21、11:04、15:20、19:16（少了 8:44、多了 19:16 末班）；回程表、「宗谷」站表、各種排法、錯過 15:20 的選擇、時刻表連結都改。104 條 verified。
  - 〈宗谷岬〉主頁：15:20 不再是末班；16:12 那班接得上 19:16（要在岬上等 2 個多小時）、19:30 那班沒有回程；資料來源兩條被轉壞的網頁存檔網址改成規定格式。87 條 verified。
  - 〈稚內景點〉：野寒布岬巴士約 13 分鐘、大約 20 分鐘一班（有些時段要等 40 分鐘以上）、回程末班分夏冬；童夢有路線巴士（一天約 12 班、約 17 分鐘、330 日圓）。127 條 verified。
  - 〈稚內〉主頁：Sarobetsu 3、4 號「2026年12月到2027年2月每天開，其他月份有些日子不開」；野寒布岬約 13 分鐘、大約 20 分鐘一班。102 條 verified。
  - 〈稚內渡輪〉：查核者查到渡輪公司公告，渡輪站 2 樓的海景餐廳 2026-10-31 結束營業；那半句改成「渡輪站裡沒有餐廳，想吃正餐要在進站前先吃好」。112 條 verified（只重查這一句）。
- 已完成：地點事實表更正宗谷岬 F70、F73、F75、F76，稚內新增 F1073（餐廳閉店）、F1044 來源註記改看坂之下線運賃表、F45 等補引用頁；〈旭川〉主頁 Git 稿件的「多美迎旭川」同步線上（線上沒動）。
- 查過不用改：〈旭川交通〉沒有寫 Sarobetsu 3、4 號的行駛日；〈旭川〉主頁「每天開的特急有兩班」全年成立；利尻島、禮文島各頁寫的是島上渡輪站的餐飲，和稚內渡輪站無關；沒有頁面寫站前巴士總站窗口的營業時間。
- 這次學到的：
  - 市內線時刻表上寫的「10到30分鐘一班」是整條線的發車間隔，含只開到站前的車；到野寒布站要逐班算（兩位查核者各自算出大約 20 分鐘一班）。
  - 宗谷岬的巴士全年同一份時刻表、平日假日相同（官方原文「通年ダイヤ」），改正後不用到處標日期，只在時刻表上方標哪一天起。
  - 修改者多半不重開來源；查核者一定要自己重開，這次兩處改錯都是查核者抓到的。
  - 封包的事實編號有的和地點事實表共用（稚內各頁）、有的是封包自己的（宗谷岬兩頁，地點事實表用 `articleRefs` 對回去）；標記寫成「地點:F編號」會讓 `fact_tags.py` 不通過。
- 尚未完成：
  - **網站還沒重建**：改動在 Sanity，網站要等推 `main` 才會變；這個雲端 session 要 Darren 同意才能推 `main`。
  - **維護資料庫（D1）沒同步**：雲端環境沒有 Cloudflare 登入，`ops-facts sync` 跑不了；下次本機 session 跑一次。
  - **宗谷巴士的宗谷岬說明頁打不開**（`/routebus/souyacape` 2026-12-02 回 404，11-30 還在）：〈宗谷岬交通〉〈宗谷岬〉的延伸資料、〈稚內景點〉〈稚內交通〉的資料來源都還連著它；單程 1,600 已改用運賃表 PDF 撐，紀念來回券 2,880、只收現金或 PayPay、兒童 800 目前沒有打得開的出處。過幾天再試，仍打不開就照「官網打不開時」處理（換頁或拿掉）。
  - 〈宗谷岬〉資料來源兩條網頁存檔連結格式已照規則，這裡連不上 web.archive.org，沒有實際打開確認。
  - 五個封包的 `draft-tagged.md` 和線上版措辭本來就不同，不能在正式資料夾跑 `fact_tags.py`（會蓋掉線上版）；渡輪頁與宗谷岬交通的 `fact-check.json` 有幾十條舊引句不是現在正文的原句（11 月重寫後沒同步，這次只更新有變的）。
  - 〈宗谷岬交通〉第 67 行「當年接駁巴士的時刻可以在活動頁或總站窗口確認」接近不准寫的說法，原本就有，這次沒動。
  - 其餘照 12-01、12-02 上一段（當地移動兩節沒有新照片、已上線頁面還沒照「連結行說明」「每一塊單獨讀得懂」重查、Cowork 換模型測試、`sync-from-live.mjs` 的連結與編號問題）。
- 測試：`npm test`（246 項）、`planning:check`、`queue:validate` 通過。
- 唯一下一步：Darren 同意後把分支併進 `main`，讓網站重建。

## 2026-12-02 美食頁範本：研究、結構與〈旭川美食〉樣本（Claude Code）

- Darren：「做美食頁範本」。雲端 session，分支 `claude/gifted-curie-guu587`。研究在 `content-experiments/food-page-study-2026-12-02/`（01 線上四篇哪裡不行、02 讀者怎麼搜與別站怎麼寫、03 結構提案）。
- 已完成：
  - 結構（協調者照「不要問我」定的預設，Darren 還沒看過）：照料理走、不照店排。開頭 → 選擇表 → 每樣料理一節（為什麼這裡吃這個、吃起來的樣子、去哪一到三家與各家差在哪、會撲空的事）→ 怎麼排進行程 → 店家一覽表（在哪、營業時間、要注意、官網與地圖）。
  - 樣本〈旭川美食〉整篇重寫（封包 `content-production/asahikawa-food/`，線上版備份在 `pre-food-model/`）：正文 2,702 字、兩張表。補研究 F920～F962；作者 Sonnet 5.5 改 5 輪；事實查核（Opus 5.5）5 輪、79 條全數 verified；偏好審查 3 輪通過；讀者驗收 2 次 `acceptable`（7 月一個人中午到、1 月 2 日兩個人傍晚到）；逐塊單獨讀 17 處已補。`fact_tags`、`check-voice` 通過。整篇已傳給 Darren 看。
  - 照片與嵌入：文內照片沿用旭川市照片庫的拉麵一張（位置改到新小標題）；嵌入兩支官方影片（Furarito 官方頻道的蜂屋介紹、銀貓官方的來店說明），封包檢查通過。`scripts/embed-plan.mjs` 多認一個頁型 `food`（比照地點主頁放寬則數，樣本的預設）。
  - 要執行 JavaScript 的官網可以用 `content-experiments/food-page-study-2026-12-02/read-with-browser.mjs`（內建瀏覽器）讀文字；這次用它讀到銀貓、新子燒會、屋台村、JR 時刻表。
- 這次學到的：
  - 為了「不念規格」把營業時間刪光，讀者反而排不出行程。做法是時間與位置收進一覽表、每家填齊，正文只留會改變決定的結論。
  - 只有單一平台來源的店家實用資訊（青葉的時間、公休、付款）不能用；講不出和別家差在哪的店（梅光軒）整塊拿掉。
  - 逐塊單獨讀要求補全名，容易變成同一句在五家店重複，要換說法。
  - 醬油炒麵的處數：線上的 13 處才對，事實表 F463 的 18 處要改回。
- 尚未完成：
  - **Darren 還沒看樣本**；上線與登記成範本都要他親口說。「每樣料理配一則貼文、遊客公開貼文可用、全頁最多 8 則」是預設，也要他點頭。
  - **照片與貼文不夠**：找 Instagram 貼文時 Google、DuckDuckGo 都出現機器人檢查，照規則停下；成吉思汗大黑屋、Furarito 小巷、荷爾蒙、炸花枝腳丼、山頭火、爛漫都還沒有圖或貼文。兩支影片沒有人從頭看過（YouTube 要登入）。要等有瀏覽器的 session 補，搜尋字記在 `images/media-notes-2026-12-02.md`。
  - **店家評論這一關是空的**（雲端讀不到評論平台）；蜂屋五條創業店有沒有週四公休要看它的 Instagram。
  - 還沒寫成規則檔：寫作 Skill `references/food-page.md`、驗收 Skill `references/food-acceptance.md`、流程檔 `content-automation/food-writer.md`、`local-writer.md` 的分流，等 Darren 看過樣本再寫。
  - 旭川事實表：F920～F962 只在封包，還沒登進 `places/asahikawa/facts.json`（住宿封包的 F690～F815、F901～F911 也還沒登）；F463、F93 要更正；D1 未同步。
  - 台灣 Google 第一頁的實際名次雲端查不到，要用瀏覽器補查。
  - 禮文島「花魚 6 到 8 月最肥」和事實表（秋天最好吃）對不上，美食頁與主頁都要改。
  - 大綱、頁面規格、標題檢查（`heading-review.json`）還沒照新標題同步，上線前要做。
- 測試：`npm test`（246 項）通過。
- 唯一下一步：Darren 看〈旭川美食〉樣本，說哪裡要改，或可以上線並當範本。

## 2026-12-04 〈旭川美食〉樣本：Darren 看線上版的意見與目前的版本（Claude Code）

- 已完成：
  - 〈旭川美食〉照 Darren 一輪一輪的意見改到現在的線上版：每樣料理推好幾家（拉麵 6、新子燒 3、成吉思汗 3）、每家一塊讀完就能出發（特色 → 味道 → 招牌 → 適合誰 → 兩欄資訊表，含日文地址與 Google 地圖連結）、四家有「吃過的人怎麼說」、正文不交代誰說的。
  - 潤稿模型比較：兩節盲測 Darren 選的三段都是 Opus 5.5；整篇 Sonnet 5.5 與 Opus 5.5 各跑一版後他說「用 Opus 的」。紀錄在 `content-experiments/polish-compare-2026-12-03/RESULT.md`。
  - 讀者驗收與逐塊單獨讀補跑後修改：過年改成七家店的開休表、三家補位置、七輪屋不重複、每塊補全名；燒鳥居酒屋燒屋查不到官方交通方式，拿掉（新子燒 4 選變 3 選）。
  - Darren 指出開頭第二段「毫無因果關係跟連結詞」，問「理論上我的寫作流程要注意到這件事啊，為什麼第一輪沒有」。原因：規則有寫但沒有一關在問、潤稿指示偏重刪出處、潤稿後沒重跑偏好審查。已補：偏好審查 W 題、`core-style.md` 補原話與例子、潤稿 Skill 補「刪完一定回頭接」與「潤稿後重跑偏好審查」。整篇 24 段照這個改，偏好審查三輪、事實查核 127 項通過後上線。
- 已決定（Darren）：
  - 美食頁的潤稿用 Opus 5.5（「用 Opus 的」）；作者仍是 Sonnet 5.5。只對這一頁型說的。
  - 正文不要每句交代誰說的（「為什麼都要說是誰說的，住宿頁的時候不是要求要刪掉嗎」）；讀者用不到的細節不寫（「這個細節重要嗎」）；句子之間要寫出因果與連接（2026-12-04）。
- 尚未完成：
  - Darren 還沒說〈旭川美食〉可以當範本；美食頁的寫法檔、驗收題、流程檔（`food-page.md`、`food-acceptance.md`、`food-writer.md`、`local-writer.md` 分流）都還沒寫，`AGENTS.md` 與 `RULES_OVERVIEW.md` 也還沒記 12-02 晚之後的決定。
  - 偏好審查第三次還留兩條沒照改：鹽味豬內臟「據說這道菜用炭火烤」（來源是講這道料理的一般說法，不能改成七輪屋自己的事）、括號裡的日文地址（地址有假名，放括號外檢查程式會擋）。
  - Tabelog 評分雲端被擋；十家店評論不達門檻；多數店沒有照片或貼文。
  - 旭川新事實（F690 起、F920～F1122）還沒登進 `places/asahikawa/facts.json` 與 D1；大綱、頁面規格、`heading-review.json`、譯名表還沒同步。
  - 這一版上線時網站重建成功但頁面沒換（重建讀到的是後台舊資料），靠下一次推主線才換上；之後上線要在寫入後台後隔一下再推主線，並用新句子確認線上。
- 測試：`npm test` 通過。
- 唯一下一步：Darren 看〈旭川美食〉線上版，說哪裡要改，或可以當美食頁範本。

## 2026-12-05 旭川三頁料理專頁上線、〈旭川美食〉改成總覽（Claude Code）

- 起因：Darren 2026-12-04 說「拆吧」「新子燒也拆」，之後說「重點是未來要自動化」「繼續」。
- 已完成：
  - 作者模型盲測：三頁各由 Sonnet 5.5、Opus 5.5 寫一版，Darren 挑「拉麵甲、新子燒乙、成吉思汗乙」（Opus、Opus、Sonnet）。紀錄在 `content-experiments/author-compare-2026-12-04/README.md`。
  - 〈旭川拉麵〉`/places/asahikawa/food-ramen/`、〈旭川新子燒〉`/places/asahikawa/food-shinkoyaki/`、〈旭川成吉思汗〉`/places/asahikawa/food-jingisukan/` 已上線並開放收錄。每頁都過潤稿、事實查核（5、6、5 輪，107、79、79 項全部 verified）、偏好審查、讀者驗收（第 2 次 `acceptable`）、逐塊單獨讀、標題檢查，`gates_clear`。封面：蜂屋的醬油拉麵（維基共享資源，公有領域）、旭川市照片庫的新子燒、大黑屋的成吉思汗（維基共享資源，CC BY-SA 2.0）。
  - 〈旭川美食〉改成總覽頁（正文 2,568 字）並換上線：三樣料理各一小段加連結行，鹽味豬內臟、炸魷魚腳丼、怎麼排進行程、過年開休留著。事實查核 5 輪（65 項全部 verified）、偏好審查 2 輪、讀者驗收、逐塊單獨讀、標題檢查。蜂屋影片與大黑屋貼文兩則嵌入拿掉，留銀貓影片。
  - 三頁登記進文章清單、頁面規格、候選登記、旭川群大綱（`parentArticleId: asahikawa-food`）與譯名表（37 筆）；〈旭川美食〉在大綱與清單裡的標題、必答題同步成總覽現況。
  - 流程：`content-automation/food-writer.md`（草稿）補上這次學到的事；讀者驗收題草稿在 `content-experiments/food-page-study-2026-12-02/06-acceptance-draft.md`。格式檢查放行店家資訊表的「Google 地圖」「官方網站」列與段落裡的 Google 地圖搜尋網址。
- 已決定：
  - 料理專頁網址用平的 `/places/<地點>/food-<料理>/`（協調者照住宿專門頁的前例決定，網站路由只有三層）。
  - 美食頁作者預設 Opus 5.5（協調者照盲測 2 比 1 加潤稿比較判斷）。
- 尚未完成：
  - **Darren 還沒看四頁線上版**；兩種美食頁範本要他親口說可以才登記。登記後才寫 `food-page.md`、`food-acceptance.md`、接 `local-writer.md` 分流、選題 Skill 加「數每樣料理有幾家店」。
  - 維護資料庫（D1）沒登記：雲端沒有 Cloudflare 登入。本機 session 要補四件事：三頁 `ops-article.mjs start`／`accepted`／`published`、`ops-links.mjs register`、`ops-facts.mjs sync`。
  - 三頁專頁沒有文內照片與嵌入；總覽頁拿掉的蜂屋影片、大黑屋貼文可以改放到專頁。
  - 旭川新事實仍只在封包，還沒登進 `places/asahikawa/facts.json`。
  - 別頁還連著舊說法：〈旭川景點〉寫「旭川美食有拉麵村和大黑屋訂位的整理」、〈旭山動物園〉把拉麵村連到旭川美食，現在該連〈旭川拉麵〉；大綱 `spotCoverage`、`experienceLeads` 裡指向旭川美食的節名是舊的。
  - `gaps.md`：東旭川兩家新子燒店不開車怎麼去回、Kan太郎能不能訂位、銀貓 2026 年底的公告（12-20 前後重查）。
  - 其他地方的美食頁要不要回頭拆、其他頁型要不要改用 Opus 寫，還沒問 Darren。
- 測試：`npm test` 246 項通過；CI（帶 Sanity 環境變數）通過，69 頁、站內連結與點擊深度檢查通過。
- Git：`main` 與 `claude/gifted-curie-guu587` 已推送。
- 唯一下一步：Darren 看四頁線上版，說哪裡要改，或可以當美食頁的兩種範本。

## 2026-12-05 Claude Code：料理專頁每家店套同一個模板，旭川三頁重排上線

- **已完成**
  - Darren 問料理專頁是不是要有版型、每家店讀完找不到地圖與訂位。研究別站十篇單一料理推薦文（`content-experiments/food-page-study-2026-12-02/07-dish-page-layouts.md`），他同意「兩段介紹＋九列固定資訊表」的模板。
  - 〈旭川拉麵〉〈旭川新子燒〉〈旭川成吉思汗〉照模板重排、補缺的格子（訂位網址、付款、從車站走幾分鐘），各自過事實查核（3／2／3 輪）與只讀成品的讀者驗收（都 `acceptable`），已換上線。每頁的改動在封包 `template-notes.md`。
  - 規則：`AGENTS.md`「料理專頁每家店套同一個模板」、`content-automation/food-writer.md`「每家店的固定模板」；格式檢查放行資訊表「訂位／買券」列的連結。
- **已決定（Darren）**：模板可以；票券只放 Trip.com 實際搜得到的，Klook、KKday 等有聯盟帳號再加；地圖只放連結、不做嵌入元件。
- **協調者的預設**：查不到能不能訂位時寫「出發前打電話問能不能訂位：電話」（讀者驗收說只寫「打電話問」看不懂要問什麼）；公休對不上時那一格寫「出發前打電話問」，九列不拿掉。
- **尚未完成**
  - 這次 Trip.com 三頁 17 家都搜不到餐券，「買券」沒有用到；讀者驗收提到列名「訂位／買券」的「買券」在沒有券的頁面會讓人愣一下，列名先照 Darren 同意的模板。
  - Tabelog 雲端讀不到（403），「三處都查」實際只查官網與 Hot Pepper；本機 session 用瀏覽器補看訂位可否。
  - 只有平台來源、下次重查要找店家官方的：Kan太郎走路 12 分鐘、銀貓店裡刷卡、天金停車位與電子支付、大雪地與羊菜亭的停車。梅光軒、山頭火、Kan太郎的付款查不到，寫「建議準備現金」。
  - 電話要不要標「（日文）」各頁不一致；燒屋怎麼到東旭川站、小野木巴士下車站沒寫。
  - 上一段（12-05 上線）列的待辦照舊：兩種美食頁範本未登記、`food-page.md` 與 `food-acceptance.md` 未寫、`local-writer.md` 未分流、D1 未登記、三頁沒有文內照片。
- **測試與 Git**：`npm test` 全過、CI 通過；已推 `main`。
- **唯一下一步**：Darren 看線上三頁的店家模板，說可不可以登記成單一料理專頁的範本。

## 2026-12-05 Claude Code：正文不放評論出處行與查核日期

- **已完成**：Darren 說不要「整理資訊、幾月幾號」這種東西。〈旭川成吉思汗〉三行、〈旭川新子燒〉一行「（讀…的評論整理，2026年12月查）」已拿掉並換上線（查核者確認只刪這幾行）；大雪地啤酒館訂位格補「（日本的餐廳預約網站）」。
- **已決定（Darren）**：正文不放評論出處行與查核日期，全站適用（`AGENTS.md`「正文不放評論出處行與查核日期」、`core-style.md` 第 5 節、偏好審查 X 題）。
- **尚未完成**：〈稚內交通〉時刻表標題的「2026年11月30日查」沒動，已問 Darren 要不要也拿掉；其他已上線頁面還沒有照這條全面搜一次（這次只搜了封包的成品稿，四行都在這兩頁）。
- **測試與 Git**：`npm test` 全過；已推 `main`。
- **唯一下一步**：Darren 看線上三頁料理專頁，說可不可以登記成單一料理專頁的範本。
