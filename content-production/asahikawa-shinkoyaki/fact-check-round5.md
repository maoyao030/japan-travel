# 〈旭川新子燒〉事實查核 第 5 輪（2026-12-05）

## 這輪看了什麼

協調者只改了連到〈旭川拉麵〉的連結網址，從 `/places/asahikawa/food/ramen/` 改成 `/places/asahikawa/food-ramen/`（網站路由只有三層）。

用 `git diff` 對過 `draft-tagged.md` 與 `reader-preview.md`，兩個檔案都只有這一行的網址變了，連結文字「旭川拉麵」與說明「各家湯頭與拉麵村」都沒動。`publication.json` 沒有變動。

## 結果

- 79 條全部 verified，和第 4 輪一樣。
- `fact-check.json` 已換成新的雜湊（db938ba7…6d07），拉麵連結那一條的網址改成新路徑。
- validator 通過。

## 還要注意

新網址 `https://offpathnotes.com/places/asahikawa/food-ramen/` 現在打開是 404，因為〈旭川拉麵〉還沒上線。這一頁要等〈旭川拉麵〉上線後一起上線，或上線前先拿掉這行連結。
