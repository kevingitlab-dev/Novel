window.NOVEL_CHAPTERS[2] = {
  num: 2,
  timeline: "2026 年 12 月 19 日 · 14:18 · 內湖維運中心 · 會議室與監控區",
  wordCount: "2,950",
  readMinutes: "8",
  html: `
<p>上午七點半，陳柏衡果然信守承諾，在巷口早餐店買了兩份起司蛋餅、沒加醬油膏，還多帶了一袋微糖溫豆漿。林予彤捧著紙袋回宿補眠前，眼皮已經重得快黏在一起，卻還不忘提醒他：「下午兩點見，不准偷查完不告訴我。」</p>

<p>下午兩點十八分，冬天的陽光難得穿過雲層，斜斜落在內湖維運中心會議室的百葉窗上。白板角還留著前一天網路組開會畫的紅色曲線，空氣裡有淡淡的漂白水與現煮美式味道。陳柏衡只睡了四個多小時，眼下掛著一層很淡的青灰，襯衫口袋裡卻仍舊端端正正插著那張用透明夾鏈袋封好的藍底白字舊標籤：<code>TY-RELAY / 2021.08</code>。</p>

<p>林予彤推門進來時換了件淺駝色毛衣，把頭髮紮成清爽的低馬尾，筆記本照例緊緊抱在胸前。</p>

<p>「B1 那邊的結果出來了嗎？」她剛拉開椅子就問。</p>

<p>「場務上午去翻了。」陳柏衡把一台只讀鏡像的筆電轉向她，「你猜他們找到什麼？」</p>

<p>「一台中毒的測試電腦？」</p>

<p>「一台連機殼標籤都掉了的舊迷你主機，電源線還接在備援排插上，風扇早就積滿灰。」陳柏衡敲了一下空白鍵，叫出上午阿凱傳來的現場照片，「裡面的網卡開了個排程，凌晨兩點三十八分開始狂送假 MAC，兩點五十六分剛好被阿凱拔線抓個正著。」</p>

<p>林予彤愣了兩秒：「……聽起來像一個很合理的結論？」</p>

<p>「蘇副理也是這麼覺得。」陳柏衡語氣很淡，「他上午十點已經跟部長室口頭回報『B1 舊設備異常，已隔離排除』，結案單都擬好草稿了。」</p>

<p>「但你還沒簽。」</p>

<p>「對。因為我們昨晚拔掉 <code>ether4</code> 以後，多了兩筆說不通的數字。」陳柏衡把終端機視窗拉到螢幕正中央，「今天我先教你一件事：在網路裡，<strong>別急著相信『你眼睛看得到的清單』</strong>。」</p>

<p>他先列出 <code>NEI-EDGE-07</code> 的實體連接埠。螢幕上乾乾淨淨，整整齊齊九個孔位——一個 2.5G 的 <code>ether1</code>、七個 1G 的 <code>ether2</code> 到 <code>ether8</code>，還有一個 10G 光纖的 <code>sfp-sfpplus1</code>，不多不少，與機櫃面板完全吻合。</p>

<p>「這叫實體層的清冊。機器插得進幾條線，這裡就只有幾格。」陳柏衡接著換敲另一行指令，「可是如果你只看這個，你會以為整座橋接網（Bridge）只連著這九條實體線。我們來看看『邏輯上』到底有誰坐在同一座大廳裡。」</p>

<div class="cli-block"><span class="log-meta">[admin@NEI-EDGE-07] &gt; /interface/bridge/port/print where bridge=br-core</span>Flags: I - INACTIVE; H - HW-OFFLOAD
 #     INTERFACE      BRIDGE   HORIZON  HW   PVID  STATUS
 0   H ether1         br-core  none     yes     1  active
 1   H ether2         br-core  none     yes     1  active
 2   H ether3         br-core  none     yes     1  active
 3  I  ether4         br-core  none     yes     1  inactive
 4   H ether5         br-core  none     yes     1  active
 5   H ether6         br-core  none     yes     1  active
 6   H ether7         br-core  none     yes     1  active
 7   H ether8         br-core  none     yes     1  active
 8   H sfp-sfpplus1   br-core  none     yes     1  active
 9     eoip-diag07    br-core  1        no      1  active</div>

<p>會議室靜了兩秒。林予彤的視線順著編號從 0 數到 8，最後停在第 9 行，手指忍不住點上螢幕邊緣：「……多了一個 <code>eoip-diag07</code>？而且前面沒有 <code>H</code>？」</p>

<p>「眼力不錯。」陳柏衡拉開她的筆記本，順手在藍筆頁邊畫了一個方形的房間，標上 <code>br-core</code>，「你可以把 Bridge 想成一間大型開放式辦公室。實體的網路線就像牆上的九扇門，阿凱走進去數過，確認門上都有貼標籤。可是第 9 行這個 <code>eoip-diag07</code>，它不是牆上的門——它是一條<strong>畫在地板上的任意門</strong>，直接用軟體把遠方另一座機房的區網，偷偷接進我們這間辦公室裡。」</p>

<p>「而且因為它是軟體做出來的虛擬隧道，交換晶片沒辦法直接幫它硬體加速，所以沒有 <code>H</code>（HW-Offload）旗標。」予彤一邊寫一邊追問，「可是它為什麼沒在公司拓撲圖上？名字還叫 <code>diag07</code>，聽起來很像工程師平常拿來除錯的東西。」</p>

<p>「這正是它聰明的地方。」陳柏衡把該介面的詳細參數印出來，視線一行一行掃下去。</p>

<div class="cli-block"><span class="log-meta">[admin@NEI-EDGE-07] &gt; /interface/eoip/print detail where name=eoip-diag07</span>Flags: X - disabled; R - running
 0  R ;;; legacy-noc-monitor
      name="eoip-diag07" mtu=auto actual-mtu=1458 l2mtu=65535
      mac-address=02:A7:51:20:08:19 remote-address=198.51.100.42
      tunnel-id=7019 dscp=inherit clamp-tcp-mss=yes dont-fragment=no
      allow-fast-path=no</div>

<p>林予彤盯著那串註解：<code>legacy-noc-monitor</code>。</p>

<p>「如果是我當值班工程師，看到這個名字，大概會以為是前人忘記刪掉的舊監控通道，根本不敢動它。」她老實說。</p>

<p>「絕大多數人都會這樣。」陳柏衡卻用指節輕輕敲了敲那組 <code>horizon=1</code> 的欄位，「你看另外一件事。剛才在 Bridge Port 清單裡，<code>ether1</code> 到 <code>sfp-sfpplus1</code> 的 <code>HORIZON</code> 都是 <code>none</code>，唯獨這條 <code>eoip-diag07</code> 被刻意設成了 <code>1</code>。你知道那是做什麼用的嗎？」</p>

<p>予彤搖搖頭。</p>

<p>「避免講錯話露出馬腳。」他解釋得極簡潔，「Horizon 是『水平分割』——同一組號碼的連接埠之間不會互轉封包。更重要的是，裝的人怕它自己在這個大廳裡跟別的通道形成迴圈、把警報炸出來，所以幫它設了保險絲，讓它安安靜靜只當一隻單向耳朵和嘴巴，平常不會吵醒任何人。」</p>

<p>「那它的 MAC 位址呢？」予彤忽然想起昨晚離開大廳前的最後一幕，翻回前一頁紅筆註記，「昨晚 <code>ether4</code> 拔掉以後，橋接主機表最底端留著一筆沒見過的前綴——是不是就是這條？」</p>

<p>陳柏衡敲出 <code>/interface/bridge/host/print where !on-interface~"ether|sfp"</code>。結果跳出來那瞬間，連剛才在門口端著保溫杯經過的阿凱都停下腳步、探頭進來看了一眼。</p>

<p><code>02:A7:51:20:08:19</code>。</p>

<p>一模一樣。</p>

<p>「靠。」阿凱壓低聲音走進來順手帶上會議室的玻璃門，「我昨晚清點機櫃清到半夜三點半，還以為真是一台爛掉的舊主機搞鬼。這條 <code>eoip-diag07</code> 連去 <code>198.51.100.42</code>？那是誰家的 IP？變更單上有沒有寫？」</p>

<p>陳柏衡開啟內網資產與工單系統，輸入 <code>eoip-diag07</code>、<code>7019</code>、<code>198.51.100.42</code> 三組關鍵字。三秒後，搜尋結果全都是乾乾淨淨的「查無資料」。他並不意外，只是順手把另一組數字也圈了出來——那是 <code>mac-address</code> 的最後六碼。</p>

<p><code>20:08:19</code>。</p>

<p>「這串數字……」阿凱皺起眉頭，「二〇二一年八月十九？不對，前兩碼是二〇？」</p>

<p>林予彤低頭看了一眼陳柏衡襯衫口袋上露出的半截藍色透明夾鏈袋，心頭輕輕一跳——上面印著 <code>2021.08</code>。</p>

<p>「也許只是巧合，先別急著對號入座。」陳柏衡把筆電角度拉正，沒有把猜測說得太滿，「我們現在更該查的是另一件事：<code>eoip-diag07</code> 的 <code>rx-packet</code> 和 <code>tx-packet</code> 雖然小，但每四秒都有進出；更怪的是 <code>allow-fast-path=no</code>，代表有人刻意讓這些封包經過 CPU 完整檢查，不走直通車道。為什麼？」</p>

<p>話音剛落，會議室的磨砂玻璃門被輕輕敲了兩下。白天班的組長黃振豪探進半個頭，手裡抱著一份裝訂好的維護月報：「柏衡，蘇副理叫我問一下，早上那張 B1 異常結案單你下午能補簽嗎？五點前要匯整送部長室附件。」</p>

<p>他瞄了一眼林予彤手邊那本畫滿方框與箭頭的點陣本，語氣帶著資深同仁慣有的輕描淡寫：「剛來的小林也在看喔？其實這種舊機房多的是以前專案留下的測試介面，<code>legacy</code> 開頭的一堆啦，別為了條沒流量的舊隧道拖住月報進度。」</p>

<p>林予彤張了張口，正想把剛才看到的 <code>horizon=1</code> 講出來，卻發現黃振豪根本沒在等她回答——他只是禮貌地笑了笑，視線已經回到陳柏衡身上。這種「我們這行本來就這樣、新人別小題大作」的空氣，比螢幕上的陌生命名更讓人胸口發悶。</p>

<p>「月報附件我五點前另外寫一頁補充說明給副理。」陳柏衡沒有提高音量，也沒有幫黃振豪把話接圓，「不過這張結案單我暫時不簽。<code>eoip-diag07</code> 每四秒都在傳資料，不是睡著的舊設定。」</p>

<p>黃振豪挑了挑眉，似乎想說什麼，最後還是點點頭：「行吧，你自己跟副理報告，別說我沒提醒。」門輕輕帶上，腳步聲沿著走廊地毯遠去。</p>

<p>「抱歉，我剛剛差點衝動跟他吵起來。」林予彤咬了咬嘴唇，把筆放回桌面。</p>

<p>「不用道歉。」阿凱倒是樂了，敲敲桌子，「老黃就那脾氣，只要燈是綠的、月報漂漂亮亮交出去就好。真正倒楣的是半夜被叫起來擦屁股的人。」</p>

<p>「而且你剛才忍住沒講出 <code>horizon=1</code> 跟 <code>198.51.100.42</code>，是對的。」陳柏衡把椅子拉近幾公分，聲音平靜卻帶著分量，「查案最怕兩件事：一件是證據不夠就先下定論，另一件是還沒摸清有多深，就先把訊息傳遍整棟樓。」</p>

<p>阿凱抓了張高腳凳坐下：「先直接查它什麼時候被建上去的啊！翻系統日誌跟稽核紀錄，誰改的設定一查就知道！」</p>

<p>陳柏衡打開另一個視窗，那是集中收集全台邊緣設備紀錄的 Syslog 伺服器。他直接過濾 <code>NEI-EDGE-07</code> 過去九十天的所有設定異動。</p>

<p>五秒後，視窗裡只有稀稀落落幾筆例行備份、NTP 對時與陳柏衡昨晚凌晨那兩條止血指令。</p>

<p>沒有任何人建置過 <code>eoip-diag07</code> 的紀錄。</p>

<p>「被刪了？」予彤問。</p>

<p>「不一定只被刪，我們先回去查這台機器自己的記憶體日誌。」陳柏衡調出 <code>/log/print where topics~"system|info"</code>，往回滾動到一個多月前——幸好這台機器的記憶體緩衝開得不算小，最舊還留著兩週多以前的碎片。阿凱湊在旁邊一起盯，忽然指住其中一行：「停！往回三行！」</p>

<p>「那不是 SSH。」阿凱的手指停在半空中。</p>

<p>陳柏衡順著他的指尖看過去。正常的管理員登入，後面會清清楚楚寫著來自內網跳板機的 IP：<code>via ssh from 10.10.250.14</code> 或 <code>via winbox from 10.10.250.14</code>。</p>

<p>但此刻躺在螢幕最上方的那一筆紀錄，沒有 IP。</p>

<div class="cli-block"><span class="log-meta">[admin@NEI-EDGE-07] &gt; /log/print where message~"logged in"</span> 2026-12-06 03:14:22 system,info,account user admin logged in from 10.10.250.14 via ssh
 2026-12-11 04:02:51 system,info,account user netops-bak logged in from 10.10.250.14 via winbox
 2026-12-19 02:42:09 system,info,account user admin logged in from 10.10.250.14 via ssh
 2026-12-14 01:57:04 system,info,account user svc-audit logged in from D4:CA:6D:8F:12:4C via mac-telnet</div>

<p>最後那一筆時間排序錯位的日誌，像一根細針安靜扎進了三個人的視線裡。</p>

<p><code>logged in from D4:CA:6D:8F:12:4C via mac-telnet</code>。</p>

<p>「等一下，」林予彤瞪大眼睛，「我們內湖機房不是規定，只有 <code>10.10.250.0/24</code> 這個管理網段能連進路由器嗎？防火牆不是把其他 IP 全都擋掉了嗎？」</p>

<p>「IP 防火牆，只認識 IP。」陳柏衡靠回椅背，長長吐出一口氣，眼神卻比剛剛更冷靜了，「<code>svc-audit</code> 是三年前舊稽核案留下來的帳號。有人根本沒經過 IP 的大門——他是在同一個二層網段裡，直接喊這台機器的身分證字號，從 <strong>MAC-Telnet</strong> 側門走進來的。」</p>

<p>阿凱伸手摸了摸後頸：「我去叫人把 <code>D4:CA:6D:8F:12:4C</code> 記下來查一下是不是某台外包筆電的網卡——欸，柏衡，這台 <code>eoip-diag07</code> 要現在砍掉嗎？」</p>

<p>「先別砍。」陳柏衡立刻阻止他，把筆電輕輕闔上三分之一，「我們連裡面跑的是什麼、對端是不是全台唯一一條都不知道。現在一砍掉，對方只會換個名字再鑽進來一次，甚至直接按掉開關。」</p>

<p>他停頓了一下，抬眼看了一旁的林予彤。她正低頭把 <code>D4:CA:6D:8F:12:4C</code> 用紅筆圈起來，旁邊還細心地畫了一條箭頭連回昨晚那張藍底白字的 <code>TY-RELAY</code> 標籤，問號越畫越大。</p>

<p>「今天下午的結案單先不簽？」予彤小聲問。</p>

<p>「嗯，先壓著。蘇副理要是問，就說昨晚的風暴跟今天發現的舊通道需要交叉比對，兩小時內給他初步說明。」陳柏衡拿起桌上的白板筆，轉身在玻璃牆角落安靜補上第二行小字：<code>NEI-EDGE-07 / eoip-diag07 / 198.51.100.42</code>。</p>

<p>他寫完，蓋上筆蓋，轉身時才發現午後那片陽光已經從百葉窗縫隙裡悄悄退到了地板邊緣，只剩會議室裡的伺服器時鐘依然無聲走動。</p>

<p><code>14:52</code>。</p>

<p>那場看起來已經結束的廣播風暴，顯然才剛揭開第一層地板。</p>
  `,
  noteHtml: `
    <div class="note-section">
      <h4>給一般讀者｜一分鐘生活比喻</h4>
      <p>如果把 <strong>Bridge（橋接網）</strong> 想成一棟公司的開放式辦公室，實體網路線就是牆上看得見的九扇門。<strong>隱藏的虛擬介面（例如 EoIP 隧道）</strong> 就像有人在辦公桌底下鋪了一條通往別棟大樓的密道——你怎麼清點牆上的門，都不會發現它多出來一扇。</p>
      <p>另外，<strong>MAC-Telnet</strong> 則像是繞過一樓刷卡大廳（IP 防火牆），直接走地下室通道敲門報對方的身分證字號（MAC 位址）就能進來聊天。</p>
    </div>

    <div class="note-section">
      <h4>給網路工程師｜本回關鍵 CLI 與原理解析</h4>
      <div class="note-cli"># 比對實體介面與 Bridge Port（找出非實體且無 H 旗標的介面）
/interface/ethernet/print
/interface/bridge/port/print where bridge=br-core

# 檢查異常 EoIP 隧道細節
/interface/eoip/print detail where name=eoip-diag07

# 過濾非實體埠的 MAC 學習紀錄（排除 ether 與 sfp）
/interface/bridge/host/print where !on-interface~"ether|sfp"

# 追查透過 MAC-Telnet / MAC-WinBox 的登入痕跡
/log/print where message~"logged in"</div>
      <p><strong>關鍵眉角：</strong>在 RouterOS v7 中，Bridge Port 的 <code>H</code> 旗標代表 <code>hw-offload</code>（由交換晶片直接線速處理）。EoIP 等二層軟體隧道無法卸載至交換晶片，因此必定不帶 <code>H</code>。而 <code>horizon=1</code>（Split Horizon）會阻止同組 Horizon 的埠互相轉發封包，常被用於避免迴圈或刻意降低可見異常。</p>
    </div>

    <div class="note-section">
      <h4>本回小拓撲圖｜Bridge 裡的「地板任意門」</h4>
      <div class="topo-wrap">
        <svg viewBox="0 0 680 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="br-core 隱藏 EoIP 隧道介面示意圖">
          <defs>
            <marker id="arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" opacity="0.75"/>
            </marker>
          </defs>
          <rect x="24" y="34" width="160" height="140" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.55" stroke-width="1.5"/>
          <text x="104" y="60" text-anchor="middle" fill="currentColor" font-size="13" font-weight="600">實體面板 9 埠</text>
          <text x="104" y="84" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="11">ether1 (2.5G) [H]</text>
          <text x="104" y="106" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="11">ether2–8 (1G) [H]</text>
          <text x="104" y="128" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="11">sfp-sfpplus1 (10G) [H]</text>
          <text x="104" y="156" text-anchor="middle" fill="currentColor" opacity="0.55" font-size="10">實體清點完全正常</text>

          <rect x="242" y="24" width="196" height="162" rx="10" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-opacity="0.82" stroke-width="1.8"/>
          <text x="340" y="50" text-anchor="middle" fill="currentColor" font-size="13.5" font-weight="700">br-core (Bridge)</text>
          <text x="340" y="72" text-anchor="middle" fill="currentColor" opacity="0.65" font-size="10.5">MAC Learning + L2 轉發域</text>

          <rect x="262" y="96" width="156" height="68" rx="7" fill="none" stroke="#d97757" stroke-width="1.6" stroke-dasharray="5 3"/>
          <text x="340" y="120" text-anchor="middle" fill="#d97757" font-size="12.5" font-weight="700">eoip-diag07</text>
          <text x="340" y="138" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="10.5">無 [H] · horizon=1</text>
          <text x="340" y="154" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="10">tunnel-id=7019</text>

          <rect x="498" y="64" width="158" height="84" rx="8" fill="none" stroke="#d97757" stroke-width="1.7"/>
          <text x="577" y="94" text-anchor="middle" fill="#d97757" font-size="13" font-weight="700">未知遠端節點</text>
          <text x="577" y="114" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="11">198.51.100.42</text>
          <text x="577" y="132" text-anchor="middle" fill="currentColor" opacity="0.6" font-size="10">未在資產與工單登記</text>

          <line x1="184" y1="104" x2="242" y2="104" stroke="currentColor" stroke-opacity="0.75" stroke-width="1.6" marker-end="url(#arr2)"/>
          <line x1="418" y1="130" x2="498" y2="108" stroke="#d97757" stroke-width="1.8" stroke-dasharray="6 3" marker-end="url(#arr2)"/>
        </svg>
        <div class="topo-caption">圖 2-1：實體面板只有 9 個埠，但邏輯橋接表多出了第 10 個虛擬介面 <code>eoip-diag07</code>。範例公網 IP 採用 RFC 5737 文件保留網段。</div>
      </div>
    </div>

    <div class="note-section">
      <h4>機房實況彩蛋</h4>
      <p>許多長期維運的機房裡真的藏著幾條「沒人敢刪的 <code>legacy-xxx</code>」虛擬介面——註解寫得越無聊，越少人會去查它。定期用自動化工具比對「實體拓撲清冊 vs. 實際 <code>/interface/bridge/port</code>」，是 MTCSE 等級防禦的第一道基本功。</p>
    </div>
  `
};
