# 薛老師的教室

網址：https://shiuerong.github.io/

| 位置 | 內容 | 原本的 Claude 網頁 |
|---|---|---|
| `/`（index.html、zy.woff） | 教室首頁 | claude.ai/artifact/3w4nbrioudJN4g4zcs5djx（已加「搬家了」提示） |
| `/guoyu/` | 國語遊戲引擎（首冊、第一冊…），網址後加 `#import` 是匯入頁 | claude.ai/artifact/JUeD8pacnmdxuLkKbzKU5n |
| `/ciyu/` | 語詞辨析（三上相似／相反詞；L8 另有「理解語詞」：圈意思、寫一寫、小測驗） | claude.ai/artifact/6Qqrd9ckARA1drH9X1o8qh |
| `/shudu/` | 數學讀題練習 | claude.ai/artifact/Q3QkRSpTczoo2N9SujQmtU |
| `/dayue/` | 大約是幾百（含 ws/ 紙本學習單） | claude.ai/artifact/4NdbFjYBiM6e5JxHyU7LpK |
| `/chengyu/` | 成語故事屋（二上成語故事、小偵探小柚、成語圖鑑） | claude.ai/artifact/Q4eiNKWjKfSENKSjoS8cKa（兩邊同步更新） |
| `/shengtu/` | 批次生圖小幫手入口：打開就自動跳到最新的 Gemini 分享網址 | claude.ai/artifact/JCFRCxq1g1seYVBzU23yAw（保留，也指向同一個最新版） |
| `/jiafa/` | 加法作業單產生器（和的範圍自訂、手指圖、點數法紅點，A4 列印；2026-12-14 新增，參考陳東甫老師 Gemini 版重做） | 無（直接放這裡，claude.ai 網頁會擋列印鈕） |

- 2026-11-19 從 Claude 網頁搬過來。首頁課卡改連 `guoyu/`、`ciyu/`；引擎「分享練習」產生的網址改成 `https://shiuerong.github.io/guoyu/#…`。
- `zhidu/`：班級與我課文指讀（2026-12-24 從 Claude 網頁搬來，含影片 banji.mp4；舊網頁不再更新）。首頁已沒有連到 Claude 的課卡。
- `ziyin/`：字音小遊戲（2026-12-22 加入，首頁課卡改連這裡，學生用這個網址）。老師加課、改課、自動配詞仍在 Claude 版 claude.ai/artifact/4UFVGLpo3NvRKsr4YT2i6d，改完要同步過來（只搬 `id="data"`、`id="catalog"` 兩段資料，不要整檔覆蓋：GitHub 版另有「分享這一課」按鈕、不加粗、`PAGE_URL` 和課次連結的修正）。GitHub 版的學習紀錄只存在該台裝置。
- `yuwen/`：語文遊戲樂園（2026-11-19 搬來；舊網址 claude.ai/artifact/V1pn6VRB6zjCzbahnxCcd7）。老師專區 QR 連結自動填本頁網址。
- 大約是幾百的「下載學習單」在 GitHub 上改成直接打開 ws/worksheet.pdf。
- 每年更新：匯入頁下載的 `lessons.json`、`pics.json` 放進 `guoyu/data/`，圖片放 `guoyu/img/`；改了圖或錄音要把 `guoyu/index.html` 的 `AV` 版本號加一。
- 工具庫不搬，留在 claude.ai/artifact/4Yz7hmFRtCdxb3dUAtDFfx。
- `shengtu/`：批次生圖小幫手改版時，只改 `shengtu/index.html` 裡按鈕那一行的網址和版本日期（頁面會讀按鈕的連結自動跳轉），Claude 入口頁也要一起換。
- `chengyu/`：成語故事屋（2026-11-20 加入，首頁國語第二張課卡）。Claude 網頁版與這裡要同步更新；成語圖鑑的收集紀錄存在各自瀏覽器，兩個網址不共用。
- 首頁「康軒第七冊」課卡（2026-12-15 加入，排在康軒第五冊後面）：直接連到四字語詞圖卡 claude.ai/artifact/Xr5WQ2z1Y7XwrqCACFVisf（L10 奇幻旋律），圖卡留在 Claude 網頁，不另存複本。
- 2026-12-22：「康軒第七冊」課卡改成先選課次。第十課有「成語・四字語詞」和「「扁」字家族」（https://claude.ai/artifact/NRWrWY7kmWXq5Sz6ozZAwX，留在 Claude 網頁，不另存複本）；第十一、十二課連到四字語詞圖卡的 #L11、#L12。首頁注音字型補「旋、律、匠、族」，放在 zy2.woff。
- `zizu/ws/`：字族網頁的學習單（Word、PDF），由 Claude 網頁上的「下載學習單」按鈕連過來。`扁字族學習單-B`＝「扁」字族（2026-12-24 由 bian 改名）。`包字族學習單-A`＝「包」字族，識字量少的學生用（2026-12-24，網頁 https://claude.ai/artifact/6f4CB1qGdYbRMjSuNf2wHt ，首頁「字族」課卡 A 組）。2026-12-24 起檔名用「○字族學習單-A」（低組）或「-B」（高組）。
- 2026-12-22：全站網頁的標題、按鈕、題目都不加粗（粉圓、芫荽只有一種粗細，硬加粗筆畫會黏）。唯一例外是加法作業單「列印出來的算式數字」。成語故事屋只改 GitHub 版。
- 2026-12-24：首頁國語加「字族」課卡（id `zizu`，排在康軒第七冊後面），分 A 組（「包」）、B 組（「扁」），連到 Claude 網頁。新的字族加在這張課卡對應組別的 games 裡。
- 2026-12-24：「馬」字族 A 組：網頁 https://claude.ai/artifact/Xyej7PRJ44WmDTkHkZqzg9 （留在 Claude 網頁），學習單 `zizu/ws/馬字族學習單-A`，首頁「字族」課卡 A 組。
- 2026-12-24：「青」字族 A 組：網頁 https://claude.ai/artifact/Cp3CxWa2de4fy8KDfRfBq8 （留在 Claude 網頁），學習單 `zizu/ws/青字族學習單-A`，首頁「字族」課卡 A 組。
- 2026-12-24：「主」字族 A 組：網頁 https://claude.ai/artifact/981HhoLEAVvAtyMgV6QR6d （留在 Claude 網頁），學習單 `zizu/ws/主字族學習單-A`，首頁「字族」課卡 A 組。
- 2026-12-24：五份字族學習單（包、馬、青、主 A 組，扁 B 組）的注音改成直書（圖片，聲調放大），四個 A 組網頁的單獨注音也改直書；「馬」「包」網頁的「媽媽」第二字改輕聲錄音。
- 2026-12-24：「白」字族 A 組：網頁 https://claude.ai/artifact/ECrWfBNJ8iMHvBC6Mf1TFM （留在 Claude 網頁），學習單 `zizu/ws/白字族學習單-A`，首頁「字族」課卡 A 組。
- 2026-12-24：「巴」字族 A 組：網頁 https://claude.ai/artifact/K7JyjS9A44mZwwQLSSNdZL （留在 Claude 網頁），學習單 `zizu/ws/巴字族學習單-A`，首頁「字族」課卡 A 組。
- 2026-12-24：「可」字族 A 組：網頁 https://claude.ai/artifact/X2YCuxumvBYsZYf3sCkeco （留在 Claude 網頁），學習單 `zizu/ws/可字族學習單-A`，首頁「字族」課卡 A 組。
- 2026-12-24（搬家）：八個字族網頁和第七冊「成語・四字語詞」從 Claude 網頁搬到這裡，因為從 Claude 開會先跳外框、關掉回不到教室。字族在 `zizu/代號/`（bao、ma、qing、zhu、bai、ba、ke、bian），成語・四字語詞在 `sizi/`（#L10～#L12 指定課次）。以後只更新這裡；Claude 舊網頁留著不再更新。上面寫「留在 Claude 網頁」的說明以這一條為準。
  - 字族網頁的錄音拆成同資料夾的 `au.js`（網頁先開，錄音在背景下載）。重新產生：先做單檔網頁，再用字族教材包技能的 `scripts/tosite.py`。
  - 「每日認字」紀錄存在各台裝置，換網址後重新開始。
- 2026-12-24：「里」字族 A 組（里、裡、理、哩、鯉，挑戰字狸）：`zizu/li/`，學習單 `zizu/ws/里字族學習單-A`，首頁「字族」課卡 A 組。
- 2026-12-24：「方」字族 A 組（方、放、房、防、訪，挑戰字芳）：`zizu/fang/`，學習單 `zizu/ws/方字族學習單-A`，首頁「字族」課卡 A 組。
- 2026-12-24：「其」字族 A 組（其、期、棋、旗、欺，挑戰字琪）：`zizu/qi/`，學習單 `zizu/ws/其字族學習單-A`，首頁「字族」課卡 A 組。
- 2026-12-24：「莫」字族 B 組（摸、模、漠、膜、墓、幕、慕、暮，挑戰字寞）：`zizu/mo/`，學習單 `zizu/ws/莫字族學習單-B`，首頁「字族」課卡 B 組。「模」依簡編本、國語小字典一律標ㄇㄛˊ（模型、模樣相同）。首頁注音字型 zy2.woff 補「莫」。
- 2026-12-24：「丁」字族 A 組（丁、頂、釘、叮、訂，挑戰字盯）：`zizu/ding/`，學習單 `zizu/ws/丁字族學習單-A`，首頁「字族」課卡 A 組。
- 2026-12-24：「古」字族 A 組（古、姑、故、苦、枯，挑戰字咕）：`zizu/gu/`，學習單 `zizu/ws/古字族學習單-A`，首頁「字族」課卡 A 組。
- 2026-12-24：「昜」字族 A 組（陽、場、湯、腸、楊，挑戰字燙）：`zizu/yang/`，學習單 `zizu/ws/昜字族學習單-A`，首頁「字族」課卡 A 組。
- 2026-12-24：「僉」字族 B 組（臉、撿、檢、險、驗、儉、簽、劍，挑戰字瞼）：`zizu/qian/`，學習單 `zizu/ws/僉字族學習單-B`，首頁「字族」課卡 B 組。首頁注音字型 zy2.woff 補「僉」。
- 2026-12-24：「高頻字」十五課（教育部高頻 200 字，給識字困難學生）：網頁 `gaopin/1/`～`gaopin/15/`（index.html＋au.js 錄音），學習單 `gaopin/ws/高頻字第N課-課名`（Word、PDF，最後一頁是解答）。首頁國語「高頻字」課卡（id `gaopin`），圖示是字圖 gp1～gp15。每個字有「字圖」：筆畫照字型，圖長在筆畫上，全部自己畫。首頁注音字型 zy2.woff 補「頻、王、將、呢」。
- 2026-12-25：`sizi/` 朗讀改用預錄臺灣女聲（zh-TW-HsiaoChenNeural，語速 -5%），每課一包 `sizi/au課號.json`（朗讀文字→mp3），進課時載入；改字或加課要一起補錄，並把 index.html 的 `AUV` 改新。沒錄到或載入失敗才用裝置語音，這時才顯示「換聲音」。
- 2026-12-25：`ciyu/` 朗讀改用預錄臺灣女聲，每課兩包 `ciyu/au/課號-c.json`（相似相反）、`課號-p.json`（理解語詞、選詞填寫）；改字或加課要補錄並更新 index.html 的 `AUV`。裝置語音只當備用，這時才顯示「換聲音」。
- 2026-12-25：量詞「個」全站改標輕聲（首頁、語文遊戲樂園、大約是幾百、課文指讀的 ZY 規則、字族、國語遊戲、成語故事屋、字音小遊戲）；個子、個性、個人、個別、個個維持四聲。
- 2026-12-25：`yuwen/` 朗讀改用預錄臺灣女聲：`yuwen/au/ui.json`（共用說明）和 `au/課代號-句型.json`，鍵是朗讀文字去掉頭尾標點；改字或加課要補錄並更新 index.html 的 `AUV`。裝置語音只當備用，這時才顯示「換聲音」。
- 2026-12-25：語文遊戲樂園加「生活小達人」（id `shenghuo`，三上、三下社會期末總複習）：升級詞 24 個、換成升級詞 12 句、生活小考是非題 34 題和選擇題 20 題（每次隨機 10 題）。圖在 `yuwen/img/shenghuo/`（Canva 生圖，一詞一圖，檔名是詞序；價格、付款的「100元」是程式疊上的），錄音 `yuwen/au/shenghuo-*.json`，注音字型 `yuwen/zy-shenghuo.woff`。首頁國語課卡排在「班級與我」後面。
- 2026-12-25：字族新增 A 組「分」`zizu/fen/`（分、份、粉、紛、盆，挑戰字芬；分ㄈ、ㄆ），學習單 `zizu/ws/分字族學習單-A`。
- 2026-12-25：字族新增 A 組「少」`zizu/shao/`（少、吵、炒、抄、秒，挑戰字妙；分ㄕ、ㄔ、ㄇ），學習單 `zizu/ws/少字族學習單-A`。
- 2026-12-25：字族新增 B 組「喬」`zizu/qiao/`（喬、橋、轎、嬌、驕、僑、矯，挑戰字蕎；分ㄐ、ㄑ），學習單 `zizu/ws/喬字族學習單-B`。「蹺」的右邊是「堯」，不屬於這一族。
- 2026-12-25：首頁朗讀改用預錄臺灣女聲（zh-TW-HsiaoChenNeural，語速 -5%），放在根目錄 `au.json`（朗讀文字→mp3）；新增或改課卡名稱、段落名稱要補錄，並更新 index.html 的 `AUV`。沒錄到才用裝置語音，這時才顯示「換聲音」。
- 2026-12-25：`shudu/` 補錄玩法說明、算式和答案（都在 `audio.json`），改了要更新 index.html 裡 `audio.json?v=` 的版本號。
- 2026-12-25：`ziyin/` 朗讀改用預錄臺灣女聲，放在 `id="data"` 的 `au`（Claude 版和 GitHub 版相同）。老師在 Claude 版自己加的新字沒有錄音，會先用裝置語音，補錄後兩邊一起更新。
- 2026-12-25：實用語文課卡依教學進度排，越新的越前面（首頁和 `yuwen/` 同一順序）；「幸福生活小高手」接在「班級與我」後面。
- 2026-12-25：`shudu/` 全部重錄成同一個臺灣女聲（zh-TW-HsiaoChenNeural），題目的每一段也各有錄音，不再混用舊錄音；以後補錄都用同一個聲音。
- 2026-12-25：國語遊戲第一冊和字音小遊戲（GitHub 版）的生字連動：讀音都讀 `guoyu/data/lessons.json`，錄音都讀 `guoyu/data/zi_115a-1_n.json`（快）、`_s.json`（慢）。改讀音只改 lessons.json；改錄音用 `guoyu/tools/zi_record.py`，兩邊一起變。配詞和圖片各自獨立。Claude 版讀不到這些檔，要用同一支程式加 `--claude` 同步後再發布。
- 2026-12-25：第一冊生字「個」「子」單獨出現唸本音 ㄍㄜˋ、ㄗˇ，放進詞裡才依詞意（一個 ˙ㄍㄜ、個子 ㄍㄜˋ ˙ㄗ）；「什」唸 ㄕㄣˊ、「隻」唸 ㄓ。
- 2026-12-26：數學加兩張課卡：「單位配對」`danwei/`（容量、重量各分「選單位」「一樣多／一樣重」，再加全部混合；重點是同一瓶水可以說 2 公升，也可以說 2000 毫升、2000 cc，所以要看數字；網址加 #v、#vs、#w、#ws、#m 直接開某一組），學習單在 `danwei/ws/生活單位學習單`（Word、PDF，最後一頁是解答）。「時鐘小幫手」`shizhong/`（讀幾點幾分 #r、24 小時 #h、之後是幾點 #n、自己撥 #f；長針每 5 分鐘一格；讀幾點幾分前 4 題有分鐘數字、後 4 題收起，答錯出現「幾×5」提示）。
- 2026-12-26：數學再加「1 公升有多少」`gongsheng/`（放在單位配對課卡，#p 倒倒看、#q 多還是少）、「比快慢」`kuaiman/`（#s、#t）、「聰明購物」`gouwu/`（#x 乘除兩步驟、#c 促銷、#z 打折、#b 哪一家便宜、#w 看懂廣告、#y 廣告小考；只教 5、6、7、8、9 折這種一位數的折扣，不出 65 折；「% OFF」只放在「認識就好」；「成」用一成＝10%、數 10 個到 100% 來教；廣告小考和打折的步驟 1 是先點出關鍵詞，「便宜」兩字換顏色加底線；打折圖是一整條原價平分成 10 份，用「十分之幾」說明，不用「格」；學習單在 `gouwu/ws/`、`shizhong/ws/`）。首頁注音字型 zy2.woff 補「廣」。朗讀是同資料夾的 audio-hc.js、audio-hy.js。首頁注音字型 zy2.woff 補「促、嘻、析、翹、辨、鵝」。
- 2026-12-26：「都先算 1 份」`yifen/`（#u 1 個多少元、#e 比便宜和比快慢並排、數字相同），放在「比快慢」和「聰明購物」兩張課卡；這兩個網頁的完成畫面也有連結。紙本學習單在 `yifen/ws/`（Word、PDF）。
- 2026-12-26：所有數學網頁最下面都有「下載學習單」，按了選「Word 檔」「PDF 檔」（和高頻字、字族相同）；課卡段落名稱也一律是「下載學習單」。學習單放各網頁的 `ws/`；`gongsheng/` 和 `danwei/` 共用 `danwei/ws/生活單位學習單`。大約是幾百只有 PDF 檔。
  - 朗讀是預錄臺灣女聲，兩個聲音：`audio-hc.js`、`audio-hy.js`。改題目文字要補錄，並更新 index.html 的 `AUV`。注音字型是只含用到的字的子集，加新字要重新產生。
  - 單位配對在 Claude 也有一份（claude.ai/artifact/AJsJwav5YEidYjnH7F6mhM），教學用這裡的網址，改版時兩邊一起更新。
