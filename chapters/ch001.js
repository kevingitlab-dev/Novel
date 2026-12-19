window.NOVEL_CHAPTERS[1] = {
  num: 1,
  timeline: "2026 年 12 月 19 日 · 02:38 · 台北內湖國家骨幹維運中心",
  wordCount: "4,900",
  readMinutes: "13",
  html: `
<p>凌晨兩點三十八分，內湖維運中心的大廳比白晝安靜很多，卻不是那種讓人放鬆的安靜。三面拼接的監控牆把冷白與草綠色的光投在灰色短絨地毯上，空調從地板孔洞裡持續往上吹，帶著一點台北十二月雨夜特有的潮氣，吹久了指關節會發乾。</p>

<p>陳柏衡沒有坐回自己的工作站，而是拉了張折疊椅停在第二排控制台邊，盯著畫面最右上角那一小塊不容易被注意的折線圖。整張全台骨幹狀態表一片綠意，總上行流量平穩地維持在夜間低谷，沒有斷線、沒有紅色警報、也沒有任何一台設備跳出離線鈴聲。</p>

<p>只有右上角三座縣市級邊緣分站——尤其是編號 <code>NEI-EDGE-07</code> 的那一行——丟包率每隔四秒左右就輕輕抬起一次頭。</p>

<p><code>0.0% → 2.4% → 5.1% → 0.0%</code>。</p>

<p>他數了七個循環。間隔沒有絲毫鬆動，像某個人蹲在機房角落裡按著節拍器呼吸。真正壞掉的光纖模組不會這麼有禮貌；接觸不良的網路線也不會精準到像照著時鐘敲門。</p>

<p>身後傳來塑膠杯蓋輕輕碰桌面的聲音。林予彤端著兩杯便利商店紙杯走過來，左手夾著那本邊角已經有點捲的點陣線圈筆記本，右手袖口沾了點剛才出門買咖啡時濺到的雨星。</p>

<p>「無糖熱美式。」她把其中一杯放在陳柏衡滑鼠墊旁，杯套上用黑筆寫了小小的「無」字，「我記得你過十二點不喝有糖的。」</p>

<p>陳柏衡回過頭，接過紙杯時手指正好被暖了一下。「謝謝。外頭還下很大？」</p>

<p>「毛毛雨，但風很冰，眼鏡一推門就起霧。」林予彤拉開旁邊的滾輪椅坐下，順著他的視線看向監控牆右上角，眉頭微微聚起來，「你盯那條黃線盯十幾分鐘了。上面寫丟包百分之三到五，真的有差嗎？我前陣子在家看串流影片，偶爾網路晃一下，緩衝條跑兩秒也就過去了。」</p>

<p>這是她來實習的第三週，值大夜班的第四晚。大部份剛進機房的新人要嘛裝作自己全懂，要嘛被滿牆數字嚇得只會點頭；林予彤不一樣，她不懂就問，而且每次問的問題都恰好戳在重點上。</p>

<p>「看影片當然沒差，播放器會把剛才沒收到的畫面先補起來。」陳柏衡啜了一口美式，苦味醒腦，「可是這一格背後跑的不是影片，是夜間備援的醫療轉診訊號、銀行清算，還有幾個地方變電所的狀態回報。你想像一下，你連續寄出一百封掛號信，其中五封在半路上憑空不見了。郵局告訴你『大部分都有送到喔』，收件的那端可不會覺得這叫正常。」</p>

<p>林予彤「喔」了一聲，翻開筆記本，抽出黑筆在右上角寫下日期與時間 <code>02:41 / 丟包 2.4–5.1% / 週期 ~4s</code>，字體秀氣而俐落，接著又換成紅筆在旁邊畫了個問號：「所以，這條線平常叫做『數據面』對吧？不能斷的那一條。」</p>

<p>「對，Data Plane。」陳柏衡把椅子滑回自己的主螢幕，拉出終端機視窗，敲下登入指令，「使用者真正踩上去跑的高速公路。不管我們現在有多想知道路邊出了什麼事，都不能直接拉起拒馬叫大家明天再出門。」</p>

<div class="cli-block"><span class="log-meta">[admin@NEI-EDGE-07] &gt; /system/resource/print</span>             model: RB5009UG+S+IN
           version: 7.25 (stable)
          cpu-load: 68%
   free-memory: 794.2MiB</div>

<p>畫面跳出來的瞬間，陳柏衡的指尖停在鍵盤上方半拍。</p>

<p>「六十八趴？」林予彤湊近螢幕，即使還不熟硬體規格，她也知道凌晨兩點半不是尖峰時段，「不是離峰時間嗎？平常這台多少？」</p>

<p>「平常不會超過九趴。」陳柏衡盯著那行數字。RB5009UG+S+IN 配著四核心 ARMv8 處理器與 <code>88E6393X</code> 交換晶片，平常扛整個分區的夜間流量連散熱片都不會溫起來。他緊接著再敲一行指令，連按兩次 Enter：</p>

<div class="cli-block"><span class="log-meta">[admin@NEI-EDGE-07] &gt; /interface/bridge/host/print count-only</span>2847</div>

<p>兩千八百四十七。</p>

<p>這座分站登記在案的實體設備，加總起來連兩百台都不到。他沒有先去 count，直接把清單展開，一排排陌生的硬體位址像退潮後的礫石般瀑布似的滾過螢幕，每一筆都是不同的隨機前綴，而且每一秒還在往上疊加。</p>

<div class="cli-block"><span class="log-meta">[admin@NEI-EDGE-07] &gt; /interface/bridge/host/print where on-interface=ether4</span>Flags: D - DYNAMIC
 0   D   mac-address=02:9A:4C:11:F8:03  on-interface=ether4  bridge=br-core
 1   D   mac-address=02:9A:4C:88:32:7E  on-interface=ether4  bridge=br-core
 2   D   mac-address=66:1D:04:A2:19:C1  on-interface=ether4  bridge=br-core
 3   D   mac-address=66:1D:04:D7:50:2B  on-interface=ether4  bridge=br-core
... (refreshing rapidly)</div>

<p>「這叫 MAC 位址氾濫。」陳柏衡嗓音依舊平穩，敲鍵盤的速度卻明顯快了幾分，「每張網路卡出廠都有一組獨一無二的編號，你可以把它當成身份證字號。交換晶片平常像個記性很好的櫃台小姐，誰從哪一扇門進來喊過話，它就把名字和門號抄進小本子，下次有人找他，就直接把信送到那扇門。」</p>

<p>「可是現在有人一次印了兩千多張假名片，全部塞進 <code>ether4</code> 這扇門？」林予彤的藍筆已經開始在紙上記關鍵字。</p>

<p>「不只塞假名片，還逼得櫃台的小本子記滿之後，開始忘掉原本那些熟面孔。」陳柏衡指著螢幕側邊那串不斷跳動的 <code>tx-packet</code> 數字，「一旦小本子查不到收件人坐在哪扇門後面，機器只好選擇最笨的做法：把每一封本來只該寄給一個人的信，全部拿到整層樓用擴音器廣播一遍。大家都在聽別人家的信，真正要緊的信就擠在門口進不去，掉在路上。」</p>

<p>林予彤眨眨眼，在藍字下方補了一行括弧註記：「<em>櫃台失憶 → 全館擴音 → 塞爆走廊</em>」。寫完她抬頭確認：「這就是廣播風暴？」</p>

<p>「廣播風暴的一種。真正麻煩的是它沒有把線打死，只維持在『剛好讓你覺得有點慢、卻又不會跳紅色警報』的邊緣。」</p>

<p>他的游標在指令列上打出 <code>/tool/torch interface=ether4</code>，卻停了下來，沒有按下 Enter。</p>

<p>林予彤注意到他的遲疑：「怎麼不查下去？」</p>

<p>「Torch 是好工具，能即時拆開每一筆流量看是誰寄的、寄去哪裡。」陳柏衡按下 Backspace，把那行字逐字刪掉，「可是這台機器為了跑得快，平常開著叫 FastPath 的直通車道。我現在一開 Torch，等於叫高速公路上的車全部停下來給警察臨檢——本來 CPU 已經飆到六十八趴了，要是再推它一把，丟包率可能會從五趴直接炸成三十趴，那時候睡著的人就都要起床了。」</p>

<p>就在話音剛落的第三秒，控制台旁那支紅外殼的值班公務機震了起來，螢幕亮起兩個字：<strong>蘇志偉</strong>。</p>

<p>陳柏衡看了一眼右上角時鐘——<code>02:51</code>。監控系統顯然在剛才丟包短暫摸到 <code>6.3%</code> 的時候，自動發出了分級簡訊給主管層。</p>

<p>他按下擴音前先看了一眼林予彤，她立刻識趣地把呼吸放輕，手裡的筆也停在紙上。</p>

<p>「柏衡，你們那邊怎麼回事？」電話那頭傳來拉被子起身與拖鞋擦過木地板的聲音，蘇志偉顯然剛被震醒，聲音沙啞卻毫不含糊，「剛才簡訊說內湖七號站丟包破門檻了？九點半部長室要連這裡的即時狀態板做年底總結，七點以前要是沒乾淨，明天大家都別想回家。」</p>

<p>「副理，目前服務都還活著，是 <code>ether4</code> 進來一陣異常的二層學習表氾濫。」陳柏衡語速放慢，刻意讓每個詞都穩穩落地，「我現在下去機房看實體線，順便在軟體層把那個埠的泛洪關住。」</p>

<p>「直接把 <code>NEI-EDGE-07</code> 重開不行嗎？」蘇志偉脫口問道，「三分鐘內的事，半夜兩點五十分，應該來得及？」</p>

<p>「不行。」陳柏衡答得很乾脆，「重開機只是幫冒煙的配電箱拉一下閘再推上去。如果源頭還在 <code>ether4</code> 後面送假位址，推上去不到十秒，學習表又會滿回來。而且一旦重開，記憶體裡的動態紀錄會全部洗乾淨，我們連兇手長什麼樣子都看不到。」</p>

<p>電話那端安靜了兩秒，只有隱約的喘氣聲。林予彤坐在旁邊，第一次真切感覺到這個房間裡除了冷氣聲之外的重量——她原以為網路工程師只要把 bug 修好就行，沒想到半夜的每一個決定，都同時夾在「不能斷線的現實」與「不能抹滅證據的直覺」之間。</p>

<p>「……十五分鐘。」蘇志偉最後壓低聲音說，「三點零六分之前我要看到曲線回到零。如果不行，你就得告訴我怎麼切備援路由。」</p>

<p>「收到。」</p>

<p>電話掛斷後，陳柏衡站起身，把那張掛著感應卡的識別證套進脖子裡。「你留在大廳盯著右上角那張圖，每分鐘報一次丟包率和 CPU 變化給我。對講機切二頻道，走。」</p>

<p>「我不能跟你下去嗎？」林予彤已經抓起了筆記本。</p>

<p>「上面總得留一雙眼睛看整體曲線。」他停在玻璃門邊回頭看她一眼，補了半句，「而且下面冷得像冰庫，你這件針織衫撐不了五分鐘。有什麼變化隨時叫我。」</p>

<div class="scene-break">· · ·</div>

<p>B2 冷通道機房的電磁門鎖喀噠一聲彈開，乾冷的白噪音立刻像瀑布般蓋過耳膜。整條走道兩側整齊排著黑色穿孔機櫃，成千上百顆綠色與橘色的小燈在黑暗縫隙裡明滅，遠遠看去像一座不會睡覺的微縮城市。</p>

<p>走到 <code>C-07</code> 機櫃前時，柏衡已經聽見一陣輕微卻熟練的金屬扣環響聲。周明凱——機房裡大家都叫他阿凱——不知什麼時候已經蹲在機櫃下層了，他套著那件洗得領口起毛球的深灰抓絨背心，左胸口袋鼓鼓囊囊插著一台標籤機和兩支絕緣起子，額頭上還頂著一盞微黃的頭燈。</p>

<p>「被簡訊吵起來的？」柏衡問。</p>

<p>「才沒，我在後排巡 UPS 電池膨脹，結果一抬頭就看見 <code>C-07</code> 像在開夜店。」阿凱側過身，用下巴朝機櫃中段指了指。</p>

<p>那台鐵灰色、巴掌寬的 <code>RB5009UG+S+IN</code> 靜靜卡在 1U 托架上。它的機殼沒有風扇，靠整片鋁合金被動散熱。陳柏衡伸手背靠近頂蓋不到兩公分，立刻感覺到一股乾灼的熱意。平常這台機器溫溫涼涼，像剛曬過太陽的石頭；此刻卻燙得像才停機五分鐘的筆電變壓器。</p>

<p>更顯眼的是面板上的指示燈。<code>ether1</code> 是 2.5G 上行口，規律地閃著暗橘；右側 <code>sfp-sfpplus1</code> 的 10G 光口也還穩定。唯獨第四格 <code>ether4</code> 的綠燈，快到幾乎不再是「閃爍」，而是黏成一顆急促發白的亮點。</p>

<p>「對面連去哪？」柏衡對著領口對講機先問了一句，「予彤，CPU 還多少？」</p>

<p>對講機滋啦兩聲，傳來女孩清亮但壓得略低的聲音：<em>「剛才跳到七十一趴，丟包率四點七，週期還是四秒一次。阿凱哥確認完線號了嗎？」</em></p>

<p>阿凱抓過手電筒照著跳線理線槽，手指順著那條灰藍色 Cat.6 網路線往機櫃後方摸去。「<code>ether4</code> 出去的是 B1 側翼備援接入區，今晚除了幾台門禁感應器跟一台沒排程的測試主機，沒掛重要服務。」說到一半，他的手指在理線槽邊停住了，語氣一頓，「等一下，這條線的舊綁帶裡好像塞了東西。」</p>

<p>陳柏衡走進機櫃後側的熱通道，暖風吹得眼睛有點澀。阿凱用鑷子輕輕夾出理線槽縫隙裡一片壓得扁扁的塑膠貼紙——藍底白字，防水覆膜早就翹起一角，印著一串早已被新資產系統取代的編號：<code>TY-RELAY / 2021.08</code>。</p>

<p>底下還有一行用極細油性奇異筆手寫的小字。字體略微向右傾斜，收筆像刀片一樣俐落。</p>

<p>陳柏衡的視線停在那張舊標籤上，好一會兒沒動。五年前那個同樣下雨的八月，桃園中繼站曾有過整整十二分鐘的無聲斷線。報告上寫的是電源模組老化，沒人受傷、沒人被記過，唯一不對勁的，是他那位總愛用這種藍底白字標籤分類所有主幹跳線的師父——顧廷安——在結案後不到三個月就遞出辭呈，把所有私人工具箱搬空，連手機號碼都換成了空號。</p>

<p>「咦，這不是顧老師以前用的標籤格式嗎？」阿凱翻過貼紙看了兩眼，「可是這台 RB5009 是去年才換上來的啊，怎麼會黏在舊線槽裡？」</p>

<p>「理線槽是舊的。」陳柏衡把貼紙輕輕放進自己的胸口襯衫口袋，語氣重新收得很平，「也許是當初搬機櫃遺下來的。先別分心，予彤那邊快到十五分鐘了。」</p>

<p>他拉開隨身平板的 SSH 終端機，確認完 <code>ether4</code> 沒有承載任何核心上行之後，先用只讀指令檢查橋接埠的詳細狀態：</p>

<div class="cli-block"><span class="log-meta">[admin@NEI-EDGE-07] &gt; /interface/bridge/port/print detail where interface=ether4</span> 3   interface=ether4 bridge=br-core priority=0x80 path-cost=10 hw=yes
     learn=auto broadcast-flood=yes unknown-unicast-flood=yes unknown-multicast-flood=yes</div>

<p>「先不要拔線。」陳柏衡按住已經準備抽卡榫的阿凱手腕，「一拔線，對端要是真的在監控我們，馬上就知道我們醒了。我先在交換埠把它的學習權限鎖掉，再在晶片層擋住往外擴散的廣播，把風暴關在它自己的房間裡。」</p>

<p>他輸入兩行指令：第一行禁止 <code>ether4</code> 繼續把假位址塞進橋接學習表，第二行直接在交換晶片規則裡切斷它對外的廣播轉發，再按下確認：</p>

<div class="cli-block"><span class="log-meta">RB5009 止血操作（不重啟、不中斷其他埠轉發）</span>[admin@NEI-EDGE-07] &gt; /interface/bridge/port set [find interface=ether4] learn=no
[admin@NEI-EDGE-07] &gt; /interface/ethernet/switch/rule add switch=switch1 ports=ether4 dst-mac-address=FF:FF:FF:FF:FF:FF/FF:FF:FF:FF:FF:FF new-dst-ports="" comment="isolate-storm-tmp"</div>

<p>這一次沒有重開機，也沒有中斷任何一條主線。五秒過去，對講機那頭傳來林予彤明顯鬆了一口氣的聲音：<em>「柏衡哥，CPU 掉下來了！四十二、二十九、十八……丟包率一點二……零點零了！」</em></p>

<p>機櫃裡那顆燙人的鐵灰盒子並不會立刻涼下來，但面板上其餘七個連接埠的燈號節奏肉眼可見地舒緩了許多，不再像集體驚嚇的螢火蟲般狂閃。</p>

<p>「好了，」柏衡收起平板，「阿凱，你現在拿筆電直連 <code>ether4</code> 做個側錄留存，然後先從跳線架把 B1 那條分線單獨隔離下來查是誰在發假位址。」</p>

<p>阿凱「OK」一聲，彎腰接上測試跳線，動作俐落得像外科醫生換器械。這時柏衡再回頭看了一眼平板上的 <code>/interface/ethernet/print stats</code>，剛才 <code>ether4</code> 湧進來的異常計數確實開始歸零，而這場深夜鬧劇眼看著似乎就要以「某台壞掉的測試機網卡異常」草草收尾。</p>

<p>但就在阿凱把原本插在 <code>ether4</code> 的網路線拔開、讓該連接埠指示燈徹底暗滅的十秒後，柏衡忽然皺了一下眉。</p>

<p>他沒有說話，只是將手指放在觸控螢幕上，往下多滑了半頁。</p>

<div class="scene-break">· · ·</div>

<p>三點零四分，他們推開玻璃門回到監控大廳時，林予彤已經主動把截圖整理好寄到副理信箱，蘇志偉簡短回了一個「收到，辛苦了」，便沒再打來。外頭的雨聲轉小，窗玻璃上掛滿一條條斜斜的銀線。</p>

<p>阿凱抓了桌上一包薄荷喉糖，拋了一顆給予彤：「新來的，表現不錯啊，沒把對講機拿反。」</p>

<p>「我緊張得要命，剛剛差點喊錯 CPU 數字。」林予彤笑著接住，把糖紙握在手心。</p>

<p>「下次不會了。」阿凱打著哈欠往休息室走，「我把 <code>ether4</code> 抓到的封包放內網證據碟了，明早值日班再請場務進 B1 翻機箱。你們也早點眯一下。」</p>

<p>大廳裡又只剩下兩個人。陳柏衡坐回電腦前，沒有急著關掉視窗，而是盯著那杯已經微溫的無糖美式，安靜喝了一小口。</p>

<p>林予彤抱著筆記本站在他椅背側後方，目光落在螢幕最底行還沒捲走的文字上：「已經歸零了，對吧？可是你表情好像沒有剛才副理掛電話的時候那麼放鬆。」</p>

<p>「嗯。」陳柏衡把椅子稍微挪開半格，讓她也能看清楚那三行字。那不是 <code>ether4</code>。當 <code>ether4</code> 拔線後，絕大多數偽造的動態位址都在照著老化計時器一筆一筆消失，原本兩千八百多筆的表格迅速縮水回不到兩百筆。</p>

<p>但有兩個數字對不上。</p>

<p>第一，<code>br-core</code> 的軟體轉發計數，比所有實體連接埠加總起來的收發量，每四秒仍舊靜靜多出幾百位元組——不多，剛好安穩得不會把 CPU 推高，甚至不會讓任何人覺得奇怪。</p>

<p>第二，在早已清乾淨的橋接主機表最底端，依然躺著一筆從沒出現過的本機靜態前綴，它的來源既不屬於 <code>ether1</code> 到 <code>ether8</code>，也不屬於 <code>sfp-sfpplus1</code>。</p>

<p>陳柏衡伸手從胸口口袋拿出那張藍底白字的舊標籤，平放在滑鼠墊右邊。標籤一角還帶著一點 B2 機櫃後側的灰塵。</p>

<p>「柏衡哥，」林予彤輕聲問，「剛剛阿凱哥喊的那位『顧老師』……就是教你聽機器聲音的人嗎？」</p>

<p>陳柏衡安靜了兩秒。燈光從她側臉的眼鏡邊緣滑過，讓這個凌晨三點過後顯得空蕩蕩的機房大廳多了一點不那麼冰冷的人味。</p>

<p>「他常說一句話，」柏衡拿起予彤擱在桌上的紅筆，在空白處寫下 <code>02:41 / 差異封包 / 非實體埠</code>，然後把筆蓋扣回去還給她，「『真正的故障不會吵鬧，它會把聲音藏進大家都懶得看的噪音裡。』」</p>

<p>「那今晚這陣廣播風暴……」</p>

<p>「有可能只是一塊丟進水裡的石頭，」他合上筆記型電腦的螢幕一半，沒把它完全關機，「用來看看我們醒得夠不夠快，或者用來蓋住別的聲音。」</p>

<p>林予彤低頭看著筆記本上那行多出來的紅字，沒再追問「是不是有人駭進來了」那種電影台詞，只是悄悄翻回前一頁，把原本畫在 <code>ether4</code> 旁邊的箭頭輕輕塗掉了一半，在紙邊寫上另一個小小的括弧：<em>「少掉的那一截去哪裡了？」</em></p>

<p>「天亮我請你吃巷口那家蛋餅。」陳柏衡站起來，順手把兩個喝完的紙杯收進桌下垃圾桶，「加起司不加醬油膏？」</p>

<p>她愣了半秒，隨即彎起眼睛：「你連我不加醬油膏都記得喔？……好啊，但你剛剛那個『非實體埠』，明天下午得教我怎麼找。」</p>

<p>「一言為定。」</p>

<p>控制台右下角的時鐘跳到 <code>03:11</code>。監控牆一片安詳的綠，再沒有人注意到右上角那條已經平得像睡著了一樣的直線底下，每隔四秒，依然有一小串沒人登記過的位元組，安靜地穿過這座城市的深夜。</p>
  `,
  noteHtml: `
    <div class="note-section">
      <h4>給一般讀者｜一分鐘生活比喻</h4>
      <p><strong>MAC Address Flooding（位址氾濫）</strong>就像有人拿著兩千多張偽造身份證衝進公司櫃台瘋狂報名字。原本櫃台小姐的通訊錄（Bridge Host Table）記得每一位員工坐哪間辦公室，但假名字把本子寫爆後，櫃台被迫對所有找人的信件改用「全棟廣播」。走廊立刻塞車，重要急件就這樣在途中遺失了 3%–5%。</p>
      <p><strong>為什麼不直接重開機？</strong>重開機像「跳電再送電」：如果惡意訊號源頭沒拔掉，十秒後又會塞滿；同時所有暫存在記憶體裡的線索也會被清得一乾二淨。</p>
    </div>

    <div class="note-section">
      <h4>給網路工程師｜本回關鍵 CLI 與原理解析</h4>
      <p>在 <strong>RouterOS v7.25</strong> 與 <strong>RB5009UG+S+IN</strong>（Marvell Armada 7040 + Amethyst <code>88E6393X</code>）上，排查二層氾濫與保護 FastPath 的實務順序：</p>
      <div class="note-cli"># 1. 先檢視整體 CPU 與橋接主機表規模（避免直接盲開 Torch）
/system/resource/print
/interface/bridge/host/print count-only
/interface/bridge/host/print where on-interface=ether4

# 2. 檢視單一埠的泛洪設定
/interface/bridge/port/print detail where interface=ether4

# 3. 先停止該埠污染學習表，再於交換晶片層攔截廣播（不中斷其他埠轉發，也不讓實體線 Link-Down）
/interface/bridge/port set [find interface=ether4] learn=no
/interface/ethernet/switch/rule add switch=switch1 ports=ether4 \
  dst-mac-address=FF:FF:FF:FF:FF:FF/FF:FF:FF:FF:FF:FF \
  new-dst-ports="" comment="isolate-storm-tmp"</div>
      <p><strong>易混淆觀念提醒：</strong>RouterOS 的 <code>broadcast-flood=no</code> / <code>unknown-unicast-flood=no</code> 主要限制橋接把泛洪封包「<strong>往外送進（egress）</strong>」該連接埠；想擋住異常埠本身「<strong>往內灌（ingress）</strong>」的假 MAC 與廣播風暴，必須搭配 <code>learn=no</code> 以及交換晶片規則（Switch Rule，視型號亦可用 <code>rate=</code> 限速做 Storm Control）。此外，執行 <code>/tool/torch</code> 時會暫時停用 IP FastPath（且在防火牆之前擷取封包），CPU 已達 68% 時需謹慎使用。</p>
      <p><strong>硬體伏筆：</strong>RB5009 的 <code>88E6393X</code> 與 CPU 之間僅有一條 <strong>10 Gbps 全雙工互連匯流排</strong>，後續卷三會揭開它的 <code>2 Mbit</code> Buffer 與 <code>256 筆</code> TCAM 上限如何成為致命破綻。</p>
    </div>

    <div class="note-section">
      <h4>本回小拓撲圖｜內湖七號站（NEI-EDGE-07）現場示意</h4>
      <div class="topo-wrap">
        <svg viewBox="0 0 680 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="RB5009UG+S+IN ether4 氾濫隔離示意圖">
          <defs>
            <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" opacity="0.75"/>
            </marker>
          </defs>
          <!-- Core Uplink -->
          <rect x="24" y="28" width="150" height="58" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.55" stroke-width="1.5"/>
          <text x="99" y="53" text-anchor="middle" fill="currentColor" font-size="13" font-weight="600">骨幹上行 Uplink</text>
          <text x="99" y="72" text-anchor="middle" fill="currentColor" opacity="0.68" font-size="11">ether1 (2.5G) / sfp+</text>

          <!-- RB5009 Box -->
          <rect x="235" y="18" width="215" height="190" rx="10" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-opacity="0.8" stroke-width="1.8"/>
          <text x="342" y="42" text-anchor="middle" fill="currentColor" font-size="13.5" font-weight="700">NEI-EDGE-07 (RB5009)</text>
          <text x="342" y="59" text-anchor="middle" fill="currentColor" opacity="0.65" font-size="10.5">Armada 7040 CPU · RouterOS v7.25</text>

          <line x1="342" y1="68" x2="342" y2="95" stroke="currentColor" stroke-opacity="0.6" stroke-width="1.5" stroke-dasharray="4 3"/>
          <text x="394" y="85" text-anchor="middle" fill="currentColor" opacity="0.68" font-size="10">10G 內部匯流排</text>

          <!-- Switch Chip -->
          <rect x="257" y="96" width="171" height="54" rx="7" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity="0.65" stroke-width="1.4"/>
          <text x="342" y="120" text-anchor="middle" fill="currentColor" font-size="12" font-weight="600">Marvell 88E6393X</text>
          <text x="342" y="138" text-anchor="middle" fill="currentColor" opacity="0.68" font-size="10.5">Bridge: br-core (學習表溢位)</text>

          <!-- Ghost Mystery Node -->
          <rect x="267" y="164" width="151" height="32" rx="6" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.2" stroke-dasharray="5 3"/>
          <text x="342" y="184" text-anchor="middle" fill="currentColor" opacity="0.9" font-size="11">? 未知靜態前綴 / 差異流量</text>

          <!-- Healthy LAN -->
          <rect x="508" y="28" width="148" height="58" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.55" stroke-width="1.5"/>
          <text x="582" y="53" text-anchor="middle" fill="currentColor" font-size="13" font-weight="600">正常服務區段</text>
          <text x="582" y="72" text-anchor="middle" fill="currentColor" opacity="0.68" font-size="11">ether2–3, 5–8 (受泛洪波及)</text>

          <!-- Noisy Port -->
          <rect x="508" y="126" width="148" height="62" rx="8" fill="none" stroke="#d97757" stroke-width="1.8"/>
          <text x="582" y="150" text-anchor="middle" fill="#d97757" font-size="13" font-weight="700">B1 備援接入區</text>
          <text x="582" y="168" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="10.5">ether4 · 2847 筆假 MAC</text>
          <text x="582" y="182" text-anchor="middle" fill="#d97757" font-size="10">已封閉泛洪並隔離</text>

          <!-- Connections -->
          <line x1="174" y1="57" x2="257" y2="112" stroke="currentColor" stroke-opacity="0.75" stroke-width="1.6" marker-end="url(#arr)"/>
          <line x1="428" y1="112" x2="508" y2="57" stroke="currentColor" stroke-opacity="0.75" stroke-width="1.6" marker-end="url(#arr)"/>
          <line x1="508" y1="156" x2="428" y2="134" stroke="#d97757" stroke-width="1.8" stroke-dasharray="6 3" marker-end="url(#arr)"/>
        </svg>
        <div class="topo-caption">圖 1-1：<code>ether4</code> 的 MAC 氾濫已被鎖死，但 <code>br-core</code> 底下仍留著未解的計數差額——接續第 2 回〈隱藏介面〉。</div>
      </div>
    </div>

    <div class="note-section">
      <h4>機房實況彩蛋</h4>
      <p>現實中許多工程師容易把「無風扇機殼燙手」當成當機前兆；事實上 RB5009 本身採鋁合金被動散熱，高負載時殼體升溫是正常的。但在凌晨離峰時段若同時出現<strong>異常溫升＋單埠綠燈近乎白亮</strong>，通常代表 CPU 或交換晶片正在承受預期之外的流量風暴。官方文件參考：<code>https://manual.mikrotik.com/</code></p>
    </div>
  `
};
