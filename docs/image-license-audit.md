# 佛像圖片授權稽核（2026-12-19）

## 核心結論

> **最終狀態（2026-12-20 部署，main = 22433d4）**：正式站 74 尊用 Commons 公有領域／CC 圖、15 尊以佔位圖加外連到官方照片頁、11 尊只有佔位圖；網站上已無未授權圖片。細節見文末「後續」一節。以下為 2026-12-19 稽核當時的紀錄。

- **現用 100 張圖都沒有可公開使用的授權紀錄。** `data/statues.json` 的 `image_source` 只記網站名稱（寺院官網、博物館、部落格、新聞媒體），沒有一筆是 CC 授權或公有領域；有 3 筆連來源都沒記。網頁上寫「圖片來源：○○」只是標出處，不等於取得授權。
- 佛像本身早已沒有著作權，但**拍佛像的照片另有攝影著作權**（拍攝角度、打光、構圖屬於攝影師的創作）。所以拍攝者沒有明示授權的話，就要當成不能自由使用。⚠️ 這是一般原則，不是法律意見。
- 在 Wikimedia Commons 找到 **73 尊**的替代圖，每張都向 Commons 查過授權標籤：公有領域 63、CC BY-SA 8、CC BY 1、CC0 1。
- **27 尊找不到自由授權圖**，多半是秘佛、不准拍照，或是較少人拍的重要文化財。這 27 尊需要你決定怎麼處理（見下方「待決定」）。
- 有一個意外發現：**#68 浄土寺阿弥陀三尊**的現用圖，就是 Commons 上那張 CC BY-SA 3.0 的照片。這張可以繼續用，只要補上作者和授權標示。

## 數字

| 狀態 | 尊數 |
|---|---|
| 已目視比對：候選圖和現用圖是同一尊 | 58（含 #68） |
| 已核對授權，但縮圖下載被 Wikimedia 限流，還沒目視比對（#51 60 64 72 74 75 76 81） | 8 |
| 有候選圖，但要你看過再決定（見下表） | 7 |
| 找不到自由授權圖 | 27 |

逐尊明細（檔名、授權、作者、Commons 頁面、狀態）都在 `docs/image-license-candidates.json`。

### 要你看過的 7 尊

| # | 佛像 | 問題 |
|---|---|---|
| 1 | 善光寺如来 | 本尊是絕對秘佛，世上沒有公開照片。候選是東京國立博物館藏的「善光寺式」三尊，**不是本尊**，用的話要在圖說註明 |
| 12 | 薬師寺日光菩薩 | 候選是三尊全景，日光菩薩只在畫面一側 |
| 25 | 新薬師寺薬師如来 | 老照片偏暗、細節難辨認 |
| 54、55 | 中尊寺金色堂 | 候選是內陣全景，不是單尊特寫 |
| 91 | 建長寺地蔵 | 佛殿內部廣角，本尊在畫面裡很小 |
| 93 | 西大寺叡尊像 | 持物看起來和現用圖不同，可能不是同一尊 |

### 找不到自由授權圖的 27 尊

22 東大寺法華堂日光菩薩、43 法輪寺虚空蔵、44 醍醐寺薬師、45 増上寺安国殿阿弥陀、47 法界寺薬師、48 仁和寺阿弥陀三尊、49 永観堂見返り阿弥陀、52 仁和寺霊明殿薬師、56 安楽寿院阿弥陀、59 石山寺如意輪観音（秘佛）、62 大覚寺五大明王、65 願成就院毘沙門天、66 願成就院不動明王、71 安倍文殊院文殊、77 清水寺千手観音（秘佛）、78 泉涌寺楊貴妃観音、79 東寺御影堂弘法大師、80 東大寺念仏堂地蔵、83 大報恩寺六観音、84 東福寺金剛力士、85 雪蹊寺毘沙門天、86 覚園寺薬師、89 東大寺五劫思惟阿弥陀、94 高山寺明恵上人、95 東寺講堂大日如来、96 知恩院法然上人、98 輪王寺慈眼大師

（說明：這一輪的 Commons 搜尋碰到嚴重限流，有些查詢沒跑完。這 27 尊之中，可能還有幾尊其實找得到圖。）

## 授權類型要注意的地方

- **公有領域（63 張）**：大多是 1900–1953 年出版的老照片，例如《Japanese Temples and Their Treasures》（1910／1915）、小川晴暘、小川一真、《Histoire de l'art du Japon》（1900）。Commons 判定公有領域的依據，是日本舊著作權法下 1957 年以前發表的照片保護期已滿。⚠️ 美國的著作權狀態可能和日本不同（網站主機在美國），所以有少量殘餘風險，需逐張驗證。
- **CC BY／BY-SA（9 張）**：必須標出作者、授權名稱，並附授權條款連結。BY-SA 的圖如果經過裁切、調色後再發布，修改後的圖也必須用 BY-SA 授權。
- **共同點**：要在網頁上逐張顯示作者、授權和 Commons 連結。現在網頁只寫「圖片來源：網站名」，這樣不夠。

## 替換結果（2026-12-19 套用，同日部署為 ed0af7f）

1. 72 張改用 Commons 圖，覆寫 `public/images/NNN.1.jpg`，長邊上限 1600px。#68 原圖就是 Commons 的同一張檔案，所以保留原檔，只補授權資料。
2. `data/statues.json` 的 73 尊補上 `image_author`、`image_license`、`image_license_url`、`image_page`、`image_note`；`image_source` 改為 `Wikimedia Commons`。
3. 找不到圖的 27 尊：刪掉原圖，`image_url` 清空。網頁卡片顯示佔位圖，說明欄寫「本尊暫無可公開使用的授權圖片」。
4. 另外刪掉一張沒被引用的舊檔 `public/images/098.jpg`。它原本仍可從網址直接打開，而且沒有授權紀錄。
5. `components/ImageCredit.tsx`（新增）：逐張顯示「作者／授權（條款連結）／Commons 頁面連結」。#1、#12、#54、#55、#91 另附說明。
6. 回退方式：本分支的這一個 commit 整個 revert 即可還原。

## 這次檢查驗了什麼、沒驗什麼

- **驗了**：
  - 100 筆 `image_source` 欄位。
  - 73 張候選圖的 Commons 授權標籤（2026-12-19 從 API 即時抓取）。
  - 73 張候選圖和現用圖逐張目視比對。
  - 套用後的一致性檢查：有圖 73、無圖 27；破損引用 0；缺授權連結的 CC 圖 0；沒被引用的檔案只有 098.jpg，已刪除。
  - `tsc --noEmit` 通過。
  - 在開發伺服器上確認：73 張圖載入、0 張破圖；#9 的 CC 授權標示正確；#22 的佔位顯示正確，手機版和桌面版都看過。
- **沒驗**：
  - `npm run build` 正式建置沒跑完：沙盒擋了 Google Fonts 下載，和這次改動無關。部署前要在可以連網的環境重跑一次。
  - Commons 本身的授權判定是否正確。
  - 公有領域老照片在美國的著作權狀態。⚠️ 此資訊需驗證。
  - #93 的候選圖可能是另一尊像。

## 後續：Commons 重查、外連與 #95（2026-12-20 部署，22433d4）

### Commons 重查 27 尊

限流解除後重跑全部 27 尊（`retry27.py`，27/27 完成）。只有 **#95 東寺講堂大日如来**找到可用圖，其餘 26 尊的結果都不是本尊：別尊（#65、#66 找到阿弥陀；#80 是快慶地蔵；#89 是金戒光明寺石像）、建築外觀（#44、#71、#78）、繪畫（#49、#56），或完全沒有候選。

### #95 換上 Commons 圖（commit 22433d4）

- 檔案：[File:Kyoto_To-ji_Kodo_Innen_7.jpg](https://commons.wikimedia.org/wiki/File:Kyoto_To-ji_Kodo_Innen_7.jpg)，Zairon 攝於 2018-04-10，CC BY-SA 4.0；原圖 3232×4564，縮為 1133×1600。
- 判定依據：Commons 分類為「Statues of the Gochi Nyorai, Lecture Hall, To-ji」；照片可見五智寶冠、智拳印、附化佛的圓相光背，和本專案解說文一致。⚠️ Commons 說明未寫明是哪一尊，「是中尊大日如来」為目視判斷。
- 備註：東寺講堂內禁止攝影。這是寺方規定，不影響 CC 授權效力；是否接受由業主決定（已決定採用）。

### 外連官方照片頁（commit 978f5ed）

沒有授權圖的佛像不轉載照片，改在說明欄顯示「在○○查看照片 →」，連到寺院官網、文化遺産オンライン或市政府文化財頁。網址由子代理搜尋，再逐一以 HTTP 重抓核對（200、頁面含像名、頁面有圖）。現有 15 尊：

| # | 佛像 | 連到 |
|---|---|---|
| 22 | 東大寺法華堂日光菩薩 | [文化遺産オンライン](https://online.bunka.go.jp/heritages/detail/149781) |
| 44 | 醍醐寺薬師如来 | [醍醐寺](https://www.daigoji.or.jp/archives/cultural_assets/NS001/NS001.html) |
| 48 | 仁和寺阿弥陀三尊 | [仁和寺](https://ninnaji.jp/about_culturalassets/statue/) |
| 49 | 永観堂見返り阿弥陀 | [永観堂禅林寺](https://www.eikando.or.jp/mikaeriamida.html) |
| 52 | 仁和寺霊明殿薬師 | [文化遺産オンライン](https://online.bunka.go.jp/heritages/detail/149711) |
| 59 | 石山寺如意輪観音 | [石山寺](https://www.ishiyamadera.or.jp/gokaihi/)（開扉活動頁，可能被撤） |
| 62 | 大覚寺五大明王 | [大覚寺](https://www.daikakuji.or.jp/precincts/) |
| 65 | 願成就院毘沙門天 | [願成就院](https://ganjoujuin.jp/temple_treasures.html) |
| 66 | 願成就院不動明王 | [願成就院](https://ganjoujuin.jp/temple_treasures.html) |
| 71 | 安倍文殊院文殊 | [安倍文殊院](https://www.abemonjuin.or.jp/treasure/) |
| 78 | 泉涌寺楊貴妃観音 | [泉涌寺](https://mitera.org/about/facility) |
| 83 | 大報恩寺六観音 | [大報恩寺](https://daihoonji.jp/cultural-heritage/buddhist-statue) |
| 85 | 雪蹊寺毘沙門天 | [高知市](https://www.city.kochi.kochi.jp/soshiki/90/cas-state-1201700.html) |
| 89 | 東大寺五劫思惟阿弥陀 | [東大寺](https://www.todaiji.or.jp/information/kanjinsho/) |
| 94 | 高山寺明恵上人 | [高山寺](https://kosanji.com/about/) |

（#95 原本也有外連到東寺，換上實圖後移除。）

### 仍只有佔位圖的 11 尊

- **待業主決定**：#84 東福寺金剛力士（候選是活動頁，力士不確定入鏡）、#98 輪王寺慈眼大師（新聞頁，不確定是重文那一尊）。
- **找不到授權圖也找不到照片頁**：43、45、47、56、77、79、80、86、96。
- **資料疑點**：#47 已查證並修正（2026-12-20）：法界寺本尊是秘佛**薬師如来立像**（重文，像高88.8cm，1051年日野資業發願），不是坐像；名稱與解說已改。依據：[法界寺官網薬師堂頁](https://hino-houkaiji.com/yakushido/)、[サライ.jp 2016-04-30](https://serai.jp/tour/56598)。#77 清水寺本尊為秘佛，只有前立仏照片。

### 部署與驗證（2026-12-20）

- main 由 ed0af7f 快轉到 22433d4（一般 push，非強推），Vercel 回報 Deployment has completed。
- 正式站：`095.1.jpg` HTTP 200，sha256 與本機一致；首頁 74 張圖片引用；前端資料含 15 筆外連與 Zairon 標示；實際點開 #49 顯示「在永観堂禅林寺查看照片 →」。
- 沒驗：其餘 14 個外連只確認資料上線、未逐一在正式站點開；正式站手機版未重看；各外連頁照片是否恰為本尊只抽看數頁。
- 回退：Vercel 後台切回 ed0af7f 的部署，或對 main `git revert 22433d4 978f5ed`。

## 後續：替換 5 尊查無國家指定的佛像（2026-12-20）

#43、#45、#77、#91、#96 查無國家指定，依使用者決定換成有國寶或重要文化財指定、Commons 有公有領域照片的佛像。指定日期都對文化遺産オンライン原頁核對過，授權取自 Commons 檔案頁原始碼。

| 編號 | 原像 | 新像 | 指定 | 文化遺産オンライン | 照片（全部 PD） |
|---|---|---|---|---|---|
| 43 | 法輪寺虚空蔵菩薩像 | 神護寺五大虚空蔵菩薩坐像（五尊之一） | 国宝 1952 | detail/188726 | File:KOKYUZO_Akasagarbha_Shingoji.JPG（PD-Japan-oldphoto，1930） |
| 45 | 増上寺黒本尊 | 善勝寺鉄造阿弥陀如来坐像（1243） | 重文 1928 | detail/128137 | File:善勝寺鉄造阿弥陀如来坐像.jpg（PD-Japan-oldphoto，1937） |
| 77 | 清水寺本堂十一面千手観音 | 法華寺十一面観音立像 | 国宝 1951 | detail/177802 | File:Hokkeji_Juichimen_Kannon.jpg（PD-old-70，小川一真 1888–89） |
| 91 | 建長寺地蔵菩薩坐像 | 東大寺地蔵菩薩立像（快慶作） | 重文 1906 | detail/129317 | File:Todaiji_Monastery_Jizo_by_Kaikei_(421).jpg（PD-Japan-oldphoto，1915） |
| 96 | 知恩院法然上人坐像 | 法隆寺夢殿行信僧都坐像 | 国宝 1952 | detail/149791 | File:Priest_Gyoshin_Statue.JPG（PD-Japan-oldphoto，1933） |

解說的出處：法華寺取自觀光廳多言語解說文 R1-00966；神護寺取自京都市觀光協會「多宝塔特別公開」頁；行信取自觀光廳「夢殿」解說；快慶地藏取自國指定文化財等データベース 201/3940。

未驗證：善勝寺位於群馬縣前橋市，只有 Commons 說明一個來源；神護寺像的「平安時代前期」，官方只寫「平安」；PD-Japan-oldphoto 照片在美國的著作權狀態。

## 後續：22 尊改放佛堂或寺院的授權照片（2026-12-20）

剩下 22 尊找不到本尊的自由授權照片。依使用者決定，改放供奉佛像的佛堂或所屬寺院的 Commons 授權照片：卡片和詳細頁的圖上標「佛堂」小標，圖說註明「非佛像本身」，原有的外連照片頁保留（顯示為「查看佛像照片」）。資料欄位 `image_is_hall: true`。

| 編號 | 照片內容 | 作者 | 授權 | Commons |
|---|---|---|---|---|
| 22 | 東大寺ミュージアム（本像展示處）外觀 | Abasaa | 公有領域 | https://commons.wikimedia.org/wiki/File:Todaiji_Culture_Center.JPG |
| 44 | 醍醐寺金堂；本像現藏醍醐寺靈寶館 | lumoplank | CC0 | https://commons.wikimedia.org/wiki/File:Bishamondo_and_Daigo-ji,_Kyoto_-_Daigoji7322.jpg |
| 47 | 法界寺境內佛堂 | 663highland | CC BY 2.5 | https://commons.wikimedia.org/wiki/File:Hokaiji04s1408.jpg |
| 48 | 仁和寺金堂；本像為舊金堂本尊，現藏仁和寺靈寶館 | Bigjap | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:NINNAJI-kondo-01.jpg |
| 49 | 永觀堂禪林寺阿彌陀堂 | Zairon | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Kyoto_Eikan-do_Zenrin-ji_Amida_Hall_1.jpg |
| 52 | 自宸殿望向仁和寺靈明殿 | DimiTalen | CC0 | https://commons.wikimedia.org/wiki/File:View_towards_Reimeiden_across_Shinden,_Ninna-ji,_Kyoto,_2016.jpg |
| 56 | 安樂壽院境內 | 663highland | CC BY 2.5 | https://commons.wikimedia.org/wiki/File:Anrakujuin01n3900.jpg |
| 59 | 石山寺本堂內部 | Zairon | CC BY 4.0 | https://commons.wikimedia.org/wiki/File:Otsu_Ishiyama-dera_Hondo_Interior_2.jpg |
| 62 | 大覺寺五大堂入口 | Yanajin33 | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Daikaku-ji_Buddhist_Temple_-_Entrance_for_Godai-d%C3%B4.jpg |
| 65 | 願成就院大御堂 | 文屋将監 | CC BY 3.0 | https://commons.wikimedia.org/wiki/File:Ganj%C5%8Dju-in_%C5%8Cmid%C5%8D.jpg |
| 66 | 願成就院境內佛堂 | 文屋将監 | CC BY 3.0 | https://commons.wikimedia.org/wiki/File:Ganj%C5%8Dju-in_Hond%C5%8D.jpg |
| 71 | 安倍文殊院本堂 | Tawashi2006 | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Abe_Monjuin_Hondo01.jpg |
| 78 | 泉涌寺楊貴妃觀音堂 | KENPEI | CC BY 3.0 | https://commons.wikimedia.org/wiki/File:Sennyuji_yokihi_kannondo.jpg |
| 79 | 東寺御影堂（大師堂） | KENPEI | CC BY 3.0 | https://commons.wikimedia.org/wiki/File:Toji-Daishido.jpg |
| 80 | 東大寺念佛堂 | Sha-shin4 | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:%E6%9D%B1%E5%A4%A7%E5%AF%BA%E5%BF%B5%E4%BB%8F%E5%A0%82.jpg |
| 83 | 大報恩寺本堂 | ＋－ | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Daihouonji_Hondo.jpg |
| 84 | 京都萬壽寺 | Drnakain | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Manju-ji_Main_Building.JPG |
| 85 | 雪蹊寺境內 | Reggaeman | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Sekkeiji_02.JPG |
| 86 | 覺園寺山門 | Urashimataro | 公有領域 | https://commons.wikimedia.org/wiki/File:Kakuonji_gate.jpg |
| 89 | 東大寺勸進所 | Tamachatora | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:%E6%9D%B1%E5%A4%A7%E5%AF%BA%E5%8B%A7%E9%80%B2%E6%89%80_-_panoramio.jpg |
| 94 | 高山寺石水院 | 663highland | CC BY 2.5 | https://commons.wikimedia.org/wiki/File:Sekisuiin_Kozanji_Kyoto_Kyoto01s5s4592.jpg |
| 98 | 輪王寺三佛堂 | Stanislaus | 公有領域 | https://commons.wikimedia.org/wiki/File:Rinnoji_sanbutsudo.jpg |

## 後續：22 尊佛堂照片改為有佛像本身照片的國寶／重文（2026-12-20）

上一節放佛堂照片的 22 尊，依使用者決定整尊替換為 Commons 上有佛像本身自由授權照片的國寶或重文。指定與所有者逐尊對文化遺産オンライン詳細頁核對；照片授權讀 Commons 原始模板（19 張 PD-Japan-oldphoto、2 張 CC BY-SA、0 張不明）。佛堂小標元件與 `image_is_hall` 欄位一併移除。

| 編號 | 新佛像 | 指定 | 文化遺産オンライン | 照片 |
|---|---|---|---|---|
| 22 | 聖林寺十一面観音立像 | 国宝 | https://online.bunka.go.jp/heritages/detail/177812 | https://commons.wikimedia.org/wiki/File:Shorinji_Temple_Eleven-Headed_Kwannon_(241).jpg（Public domain） |
| 44 | 獅子窟寺薬師如来坐像 | 国宝 | https://online.bunka.go.jp/heritages/detail/188816 | https://commons.wikimedia.org/wiki/File:Yakushi_Nyorai_Shishikutsuji1.JPG（Public domain） |
| 47 | 法界寺阿弥陀如来坐像 | 国宝 | https://online.bunka.go.jp/heritages/detail/125384 | https://commons.wikimedia.org/wiki/File:AMIDA_(Amid%C3%A0va,_sanscrit),_%E2%85%A8_siecle_(Ahukkaiji-Yamashiro),_Histoire_de_l%27art_du_Japon_(31).jpg（Public domain） |
| 48 | 広隆寺講堂阿弥陀如来坐像 | 国宝 | https://online.bunka.go.jp/heritages/detail/159115 | https://commons.wikimedia.org/wiki/File:Koryuji_Monastery_Amida_of_the_Kodo_(272).jpg（Public domain） |
| 49 | 平等院雲中供養菩薩像 | 国宝 | https://online.bunka.go.jp/heritages/detail/188796 | https://commons.wikimedia.org/wiki/File:Byodoin_bosatsu_1.jpg（Public domain） |
| 52 | 法隆寺金堂毘沙門天立像 | 国宝 | https://online.bunka.go.jp/heritages/detail/125474 | https://commons.wikimedia.org/wiki/File:Horyuji_Monastery_Bishamonten_and_Kichijoten_of_Kondo_(330).jpg（Public domain） |
| 56 | 臼杵磨崖仏 | 国宝 | https://online.bunka.go.jp/heritages/detail/149871 | https://commons.wikimedia.org/wiki/File:Usuki_sekibutsu_furuzono_dainichi_2.jpg（CC BY-SA 4.0） |
| 59 | 園城寺新羅明神坐像 | 国宝 | https://online.bunka.go.jp/heritages/detail/148348 | https://commons.wikimedia.org/wiki/File:Statue_of_shinra_myojin,_Mii-dera.jpg（Public domain） |
| 62 | 向源寺十一面観音立像 | 国宝 | https://online.bunka.go.jp/heritages/detail/125424 | https://commons.wikimedia.org/wiki/File:Kwannondo_Temple_Eleven-Head_Kwannon_(278).jpg（Public domain） |
| 65 | 東大寺僧形八幡神坐像 | 国宝 | https://online.bunka.go.jp/heritages/detail/125464 | https://commons.wikimedia.org/wiki/File:Todaiji_Monastery_Hachiman_by_Kaikei_(420).jpg（Public domain） |
| 66 | 興福寺東金堂維摩居士坐像 | 国宝 | https://online.bunka.go.jp/heritages/detail/125394 | https://commons.wikimedia.org/wiki/File:Yuima_Tokondo_Kofukuji.jpg（Public domain） |
| 71 | 興福寺東金堂文殊菩薩坐像 | 国宝 | https://online.bunka.go.jp/heritages/detail/159125 | https://commons.wikimedia.org/wiki/File:Eastern_Golden_Hall_Kofukuji_Monju_Bosatsu.jpg（CC BY-SA 3.0） |
| 78 | 興福寺南円堂法相六祖坐像 | 国宝 | https://online.bunka.go.jp/heritages/detail/148318 | https://commons.wikimedia.org/wiki/File:Kofukuji_Monastery_Hosso_Patriarchs_of_Nanendo_I_(407).jpg（Public domain） |
| 79 | 興福寺東金堂十二神将立像 | 国宝 | https://online.bunka.go.jp/heritages/detail/203559 | https://commons.wikimedia.org/wiki/File:Twelve_Generals_(Basara)_Tokondo_Kofukuji.jpg（Public domain） |
| 80 | 浄瑠璃寺吉祥天立像 | 重要文化財 | https://online.bunka.go.jp/heritages/detail/162625 | https://commons.wikimedia.org/wiki/File:Kichijoten_(Joruriji).jpg（Public domain） |
| 83 | 法金剛院十一面観音坐像 | 重要文化財 | https://online.bunka.go.jp/heritages/detail/162465 | https://commons.wikimedia.org/wiki/File:KWANNON_AUX_ONZE_FACES_(Avalokitesnwera-Ikadas,_sanscrit),_%E2%85%A9%E2%85%A3_siecle_(Hokongauin-Kyauto),_Histoire_de_l%27art_du_Japon_(41).jpg（Public domain） |
| 84 | 蓮華王院（三十三間堂）千手観音立像（千体仏） | 国宝 | https://online.bunka.go.jp/heritages/detail/447580 | https://commons.wikimedia.org/wiki/File:Senju_Kannon_Sanjusangendo.jpg（Public domain） |
| 85 | 興福寺東金堂四天王立像 | 国宝 | https://online.bunka.go.jp/heritages/detail/188756 | https://commons.wikimedia.org/wiki/File:Kofukuji_Monastery_Jikokuten_of_Tokondo_(306).jpg（Public domain） |
| 86 | 東大寺弥勒仏坐像 | 国宝 | https://online.bunka.go.jp/heritages/detail/207229 | https://commons.wikimedia.org/wiki/File:Todaiji_Monastery_Miroku_(266).jpg（Public domain） |
| 89 | 法隆寺地蔵菩薩立像 | 国宝 | https://online.bunka.go.jp/heritages/detail/177872 | https://commons.wikimedia.org/wiki/File:Jizo_Bosatsu_Horyuji.JPG（Public domain） |
| 94 | 法隆寺夢殿道詮律師坐像 | 国宝 | https://online.bunka.go.jp/heritages/detail/159165 | https://commons.wikimedia.org/wiki/File:Dosen_Yumedono_Horyuji.jpg（Public domain） |
| 98 | 観音寺十一面観音立像 | 国宝 | https://online.bunka.go.jp/heritages/detail/125627 | https://commons.wikimedia.org/wiki/File:ElevenFaced_Kannon_Kannonji.JPG（Public domain） |

**解說出處**（每句原文都以 curl 抓原頁、去標籤後比對；興福寺、法隆寺官網憑證有問題，改用瀏覽器讀取）：
- 文化廳解說：獅子窟寺、法隆寺毘沙門天、臼杵磨崖仏、東大寺弥勒仏、夢殿（道詮）、三十三間堂千体仏（kunishitei 201/3514）
- 寺院官網：東大寺（information/kanjinsho、annual/hibutsu）、興福寺（property/b-0027、0030、0035、0038、0039）、平等院（learn/sculpture）、三井寺（treasure/abinusttp/02.htm）、三十三間堂（statue/sentaisenju）、聖林寺（about/kokuho-juichimenkannon）、法隆寺（garan/daihozoin）
- 自治體／觀光官網：木津川市（吉祥天）、京都観光Navi（法界寺 456、法金剛院 459）、長浜米原観光協会、滋賀縣 biwako-visitors（向源寺）、京田辺市、京都府山城広域振興局（観音寺）
- 東京國立博物館新聞稿 r_press/242.pdf（法隆寺地蔵「平安時代・9世紀」）

**待驗證** ⚠️：
- 広隆寺講堂阿弥陀、興福寺東金堂四天王、法隆寺道詮：官方只寫「平安時代」，本站歸「平安時代前期」是依通說，尚未找到官方原文。
- 法金剛院十一面観音：只有京都観光Navi 一個來源。
- PD-Japan-oldphoto 照片在美國的公有領域地位。


## 後續：#80 浄瑠璃寺吉祥天換高解析照片（2026-12-20）

原圖 586×839（1909 年舊照）換為土門拳攝影的全身照（Commons 原檔 1333×2048，本站存 1041×1600）。File:Domon_Ken_-_Kichijōten_Jōruri-ji.jpg，授權模板 PD-old-100／PD-Japan-oldphoto，Commons 記載出處為『日本の彫刻 第5巻』（美術出版社、1952）。同分類另有 3816×6324 的「Goddess Saravati (Japan).jpg」，是吉祥天畫像而非本像，不採用。⚠️ 出處書名為 Commons 上傳者所記，未對原書核對。

## 後續：6 尊低解析照片換高解析版（2026-12-20）

全站長邊不足 1000px 的 10 尊重查 Commons；6 尊找到同一尊佛像的較高解析公有領域照片（授權讀 Commons 原始模板，全為 PD-Japan-oldphoto）：

| 編號 | 佛像 | 原尺寸 | 新尺寸 | 來源 |
|---|---|---|---|---|
| 25 | 新薬師寺薬師如来坐像 | 561×735 | 1153×1600 | 土門拳，『日本の彫刻』1952 |
| 36 | 室生寺弥勒堂釈迦如来坐像 | 564×751 | 1217×1600 | 『The Muro-ji』美術出版社 1954 |
| 93 | 西大寺叡尊坐像 | 856×656 | 1529×1524 | 『国史大図鑑』第2巻 1932 |
| 14 | 薬師寺東院堂聖観音菩薩立像 | 394×870 | 880×1600 | 『Japanese Temples and Their Treasures』1910 |
| 7 | 法隆寺夢殿救世観音 | 480×900 | 662×1600 | 同上 1910；原圖正側面並列，裁取正面 |
| 71 | 興福寺東金堂文殊菩薩坐像 | 771×912 | 1001×1600 | 『Histoire de l'art du Japon』1900；原圖與維摩並列，裁取文殊。原 CC BY-SA 照片改為公有領域 |

#43 神護寺五大虚空蔵、#96 行信、#41 道明寺十一面観音、#81 西大寺釈迦如来：Commons 上找不到更高解析的授權照片，維持原圖。#14 另有 5118×6613 的小川晴暘照片，但出處是 2010 年的展覽圖錄，美國地位較不確定，未採用。

## 後續：4 尊找不到高解析照片者改換佛像（2026-12-20）

| 編號 | 原佛像 | 新佛像 | 指定（文化遺産オンライン） | 照片 |
|---|---|---|---|---|
| 43 | 神護寺五大虚空蔵菩薩坐像 | 松尾大社女神坐像（木造神像女神坐像） | 重文 1907（detail/199296） | Domon Ken - Joshin (Female Shinto Deity) Matsunoo-taisha.jpg，土門拳『日本の彫刻』1952，PD-Japan-oldphoto |
| 41 | 道明寺十一面観音立像 | 鶴林寺聖観音立像（銅造聖観音立像） | 重文 1901（detail/129237） | 『Japanese Temples and Their Treasures』1910，PD-Japan-oldphoto；裁取正面 |
| 96 | 法隆寺夢殿行信僧都坐像 | 法隆寺五重塔塔本塑像（塑造塔本四面具） | 國寶 1956（detail/149851） | 同上 1910，PD-Japan-oldphoto |
| 81 | 西大寺釈迦如来立像 | 六波羅蜜寺地蔵菩薩坐像 | 重文 1901（detail/151558） | Jizo Rokuharamitsuji (Unkei attrib).jpg，奈良帝室博物館 1933，PD-Japan-oldphoto |

解說出處：松尾大社 guide05（神像館）、鶴林寺 cultural-property/buddha-statue、法隆寺 garan/gojyunoto（瀏覽器讀取）、六波羅蜜寺 icp。#41 時代由平安前期改為飛鳥（文化廳詳細頁記為飛鳥）。⚠️ 六波羅蜜寺地蔵的運慶作為寺方說法，文化廳名稱未記作者，網站標「運慶（寺傳）」。

## 後續：7 尊長邊不足 1000px 者換高解析版（2026-12-20）

全站重新量 100 張圖，長邊不足 1000px 的 7 張處理如下（長邊上限仍為 1600px）：

| 編號 | 佛像 | 原尺寸 | 新尺寸 | 處理 |
|---|---|---|---|---|
| 12 | 薬師寺金堂日光菩薩立像 | 960×460 | 1600×766 | 同一 Commons 檔（原檔 7311×3500）重抓；仍為三尊全頁 |
| 54 | 中尊寺金色堂阿弥陀如来坐像 | 960×793 | 1600×1322 | 同一檔重抓（原檔 2490×2058） |
| 57 | 浄瑠璃寺九体阿弥陀如来坐像 | 960×728 | 1318×999 | 同一檔重抓（原檔即 1318×999） |
| 63 | 高野山八大童子立像 | 960×540 | 1600×900 | 同一檔重抓（原檔 3265×1836） |
| 97 | 長谷寺十一面観世音菩薩立像 | 960×977 | 1573×1600 | 同一檔重抓（原檔 3436×3496，CC0） |
| 99 | 日光東照宮眠り猫 | 960×640 | 1600×1067 | 同一檔重抓（原檔 1600×1067，CC BY 4.0） |
| 30 | 唐招提寺金堂盧舎那仏坐像 | 752×981 | 1078×1600 | 改用 File:NDL1147881 南都十大寺大鏡 第21輯.pdf 第 28 頁（目錄：圖版一八 金堂 盧舍那佛像（正面）），東京美術学校編、1932，Commons 模板 PD-scan／PD-Japan；裁去頁面留白 |

前 6 張的授權與作者未變；#99 為 CC BY 4.0，image_note 補註「已將原圖重新壓縮（尺寸未變）。」以標示修改（本站檔案與原檔同為 1600×1067，僅重新壓縮）。#30 作者欄寫明叢書名與輯次（第21輯＝唐招提寺大鏡 第1），與 Commons 檔名對得上。#12 另有只裁右格（日光菩薩）的方案，因 Commons 說明為上傳者將三頁拼合、左右順序無法確證，未採用。⚠️ #30 美國著作權地位依 Commons 標示，未另行查證。
