# 〈旭川新子燒〉事實查核 第 6 輪（2026-12-05）

## 這輪看了什麼

標題檢查只把 H2「新子燒是什麼？」改成「旭川新子燒是什麼？」。

用 `git diff` 拿第 5 輪存檔（73ab814）和現在的 `draft-tagged.md`、`reader-preview.md` 比對，兩個檔案都只有這一個 H2 改了，正文、表格和連結都沒動。這個 H2 底下的段落本來就是在講旭川的新子燒，加上「旭川」不會和內容對不上。

另外，`publication.json` 的 `targetPath` 在第 5 輪之後已經從 `/places/asahikawa/food/shinkoyaki/` 改成 `/places/asahikawa/food-shinkoyaki/`，跟網站只有三層路由的做法一致。這是網址設定，不算事實，不影響查核。

## 結果

- 79 條全部 verified，和第 5 輪一樣。
- `fact-check.json` 已換成新的雜湊（a51425a6…8c37）。
- validator 通過。

## 還要注意

〈旭川拉麵〉的連結 `/places/asahikawa/food-ramen/` 目前仍是 404。這一頁要等〈旭川拉麵〉上線後一起上線，或上線前先拿掉這行連結。
