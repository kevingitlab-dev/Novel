window.NOVEL_CHAPTERS[25] = {
  num: 25,
  timeline: "2026 年 12 月 22 日 · 22:14 · 內湖維運中心 · 卷一終章",
  wordCount: "1,400",
  readMinutes: "4",
  html: `
<p>十二月二十二日，冬至的晚上。台北的雨又細細飄了起來，把內湖玻璃帷幕外的高架車燈暈成一片模糊的暖橘。蘇志偉下樓前讓人買了兩鍋熱湯圓分給值班同仁，大廳裡偶爾飄過一點老薑與紅豆的甜香，讓人幾乎差點忘了窗玻璃上那幅越來越龐大的暗紅色地圖。</p>

<p>過去兩天裡，陳柏衡、林予彤和阿凱用唯讀盤點掃完了全台兩百多座主要邊緣與匯聚節點。此刻站在整面玻璃白板前，三個人都安靜了下來。</p>

<p>藍筆畫出的，是官方資產冊上堂堂正正的國家級骨幹網路——整齊、清晰、從台北一路延伸到桃園、新竹、台中、嘉義、台南與高雄。</p>

<p>紅筆描上去的，卻是只有他們剛才一層一層剝出來、平時從來沒有人見過的<strong>第二層台灣</strong>。</p>

<p>「一共十九座主要暗紅站點，另外還有四十一座只埋了單項前置規則的琥珀站點。」林予彤捧著點陣筆記本唸出最終統計，紙頁邊角已經被三色筆描得起毛，「內湖七號站藏著 <code>eoip-diag07</code> 和 <code>18.4 MiB</code> 容器檔案；南港轉接點藏著 <code>blackhole</code> 跟 Serial Console 裡的 <code>flag=0x819</code> 引導勾子；桃園外圍站連著弱金鑰 <code>MACsec</code> 和 <code>2021.08.19</code>；台中擴開了 <code>IP Pool</code>；高雄港區站則已經先把 <code>RAW notrack</code> 的 <code>UDP 51820</code> 車道準備好了。」</p>

<p>阿凱伸手摸著下巴，望著玻璃上那幾條被紅筆悄悄連起來的虛線：「最毛的是，這些傢伙全部都在等某一個訊號。現在還安安靜靜的，是因為他們只在做『佈線』。」</p>

<p>「這就是 <strong>Overlay（疊加網路）</strong>。」陳柏衡退後半步，讓整張「影之網路第一階段拓撲圖」完整映在眼底，「它不需要拆掉我們原本的高速公路，只要偷偷在我們既有的光纖與 RB5009、CCR 設備之上，利用 RouterOS 的各種正常功能——Bridge、EoIP、Mangle、Netwatch、VLAN 99、RAW——再編織出一張完全不受我們控制的透明蜘蛛網。」</p>

<p>「那這十九座站點裡，誰是總部？誰在下指令？」阿凱問。</p>

<p>「卷一到這裡，我們還只摸到了它的手指跟血管。」陳柏衡指著白板最外側那兩個還沒連上實體設備的 RFC 標記——<code>198.51.100.42</code> 與 <code>203.0.113.88</code>，「要抓到真正的大腦，得等它把加密隧道真的點亮。」</p>

<p>蘇志偉這時安靜走過來站在柏衡身後，手裡還拿著一碗溫熱的紅豆湯圓。他看了整整半分鐘玻璃上那幅觸目驚心的紅藍雙層圖，最後什麼責難都沒說，只輕輕拍了拍陳柏衡的肩膀：「我明天一早親自去跟部長室與資安長報告，把『暗中盤點』升級成最高等級專案。你們三個這幾天熬太兇了——今晚至少輪流睡四個小時。」</p>

<p>副理轉身去收拾會議文件後，阿凱也打了個大哈欠，拿著自己那碗湯圓回值班室：「我去盯南港跟高雄的 DDM 光功率曲線。柏衡，你記得別在白板前面站到天亮喔。」</p>

<p>大廳又安靜了下來。林予彤把桌上另一碗還沒動過的溫紅豆湯圓輕輕推到陳柏衡手肘邊，拉開椅子在他旁邊坐下。</p>

<p>「你昨晚還沒講完。」她沒有看他，只低頭撥著湯匙裡的糯米圓子，「二零二一年八月十九號……那十二分鐘裡，顧老師到底在桃園機房看見了什麼？」</p>

<p>陳柏衡安靜了很久。他從襯衫口袋取出那個已經跟了他四天的透明夾鏈袋，輕輕平放在玻璃白板下方的筆槽裡——藍底白字，<code>TY-RELAY / 2021.08</code>。</p>

<p>「那天凌晨兩點零三分，桃園中繼站全黑了十二分鐘。」他的聲音低卻清晰，「所有人都以為跳電。但顧老師恢復連線前，曾從舊備份裡抓出一個不在資產表上的帳號——就是我們昨晚看到的 <code>dev-null</code>。後來他把原始封包封存進一顆加密碟，說有人在利用我們升級 RouterOS 的空窗測試一種『不留痕跡的第二路由』。結果沒過多久，高層認為沒有實際損失決定結案，他也就走了。」</p>

<p>「他連一句再見都沒留給你？」</p>

<p>「沒有。」柏衡低頭看了一眼那碗還冒著微微熱氣的紅豆湯，「只留了桌上那只藍色標籤機，還有我背到現在的那句話。」</p>

<p>林予彤安靜了一會兒，沒有急著說安慰的空話。她只是把自己的點陣筆記本往他那邊推過去半吋——最後一頁空白處，不知什麼時候多貼了一張她用標籤機印出來的小小藍底白字貼紙：<code>NO.01 · 還在對帳中</code>。</p>

<p>陳柏衡愣了一下，緊繃了一整週的嘴角，第一次真真切切地鬆開了一道溫柔的弧度。</p>

<p>就在這一晚結束前不到五分鐘——控制台右側那面原本只有 <code>RAW notrack</code> 預留計數的監視視窗裡，<code>NEI-EDGE-07</code> 與高雄港區中繼站之間的兩個欄位，幾乎同時輕輕跳動了一下。</p>

<p><code>udp/51820 · handshake packet detected</code>。</p>

<p>沒有警報鈴聲，沒有紅燈爆閃。陳柏衡緩緩站起身，接過湯匙喝了一口還溫著的紅豆湯，將視線安靜落回那一行剛點亮的綠色小字上。</p>

<p>第一階段的暗流已經佈完線。</p>

<p><strong>第二階段的隧道，剛剛開始握手。</strong></p>
  `,
  noteHtml: `
    <div class="note-section">
      <h4>卷一小結｜從「一個怪燈」到「全台影之網路」</h4>
      <p>至此，卷一〈鏈路層暗流〉（第 1–25 回）完整收束！我們陪陳柏衡、林予彤與阿凱，從一顆看似普通的丟包毛刺出發，一層一層剝開了實體光纖（DDM 3.3 dB 分光）、二層交換（MAC Flooding、EoIP、VLAN 99、MAC-Telnet、Weak MACsec、Option 82、Switch Mirroring、RSTP 奪權、Proxy-ARP）、系統防護（Device Mode Flagged、Syslog Regex、Hidden NAND File、Serial Console、ANSI .rsc、.backup 解密），直到看見覆蓋全台 19 座核心暗紅站點的「<strong>影之 Overlay 網路</strong>」。</p>
    </div>
    <div class="note-section">
      <h4>第一階段「影之 Overlay」示意圖（卷一總覽）</h4>
      <div class="topo-wrap">
        <svg viewBox="0 0 680 275" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="全台影之 Overlay 網路第一階段拓撲總覽圖">
          <defs><marker id="arr25" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" opacity="0.75"/></marker></defs>
          <!-- External C2 Stubs -->
          <rect x="462" y="24" width="194" height="58" rx="9" fill="none" stroke="#d97757" stroke-width="1.8" stroke-dasharray="5 3"/>
          <text x="559" y="49" text-anchor="middle" fill="#d97757" font-size="12" font-weight="700">未知外部控端（卷二）</text>
          <text x="559" y="68" text-anchor="middle" fill="currentColor" opacity="0.76" font-size="10.2">198.51.100.42 / 203.0.113.88</text>
          <!-- Island Sites -->
          <rect x="28" y="22" width="182" height="48" rx="8" fill="currentColor" fill-opacity="0.06" stroke="#d97757" stroke-width="1.7"/>
          <text x="119" y="43" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">內湖 NEI-EDGE-07</text>
          <text x="119" y="59" text-anchor="middle" fill="#d97757" font-size="9.5">EoIP · Mirroring · .tar.bin · 分光</text>

          <rect x="234" y="22" width="182" height="48" rx="8" fill="currentColor" fill-opacity="0.06" stroke="#d97757" stroke-width="1.7"/>
          <text x="325" y="43" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">南港 NKG-AGG-03</text>
          <text x="325" y="59" text-anchor="middle" fill="#d97757" font-size="9.5">/32 黑洞 · Option82 · 0x819 Hook</text>

          <rect x="28" y="96" width="182" height="48" rx="8" fill="currentColor" fill-opacity="0.06" stroke="#d97757" stroke-width="1.7"/>
          <text x="119" y="117" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">桃園 TYN-BR-02</text>
          <text x="119" y="133" text-anchor="middle" fill="#d97757" font-size="9.5">弱 MACsec · 2021.08.19 · CPU口</text>

          <rect x="234" y="96" width="182" height="48" rx="8" fill="currentColor" fill-opacity="0.06" stroke="#d97757" stroke-width="1.6"/>
          <text x="325" y="117" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">新北 NTPC-HILL-04</text>
          <text x="325" y="133" text-anchor="middle" fill="#d97757" font-size="9.5">RB5009UPr · PoE-Out 誘爆</text>

          <rect x="28" y="170" width="182" height="48" rx="8" fill="currentColor" fill-opacity="0.06" stroke="#d97757" stroke-width="1.6"/>
          <text x="119" y="191" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">台中 TCH-EDGE-11</text>
          <text x="119" y="207" text-anchor="middle" fill="#d97757" font-size="9.5">IP Pool 延伸 /22 白名單寄生</text>

          <rect x="234" y="170" width="182" height="48" rx="8" fill="currentColor" fill-opacity="0.06" stroke="#d97757" stroke-width="1.7"/>
          <text x="325" y="191" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">高雄港區中繼站</text>
          <text x="325" y="207" text-anchor="middle" fill="#d97757" font-size="9.5">RAW notrack · UDP 51820 握手</text>

          <!-- Overlay Box -->
          <rect x="462" y="116" width="194" height="102" rx="9" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.5"/>
          <text x="559" y="144" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="700">全台盤點統計</text>
          <text x="559" y="168" text-anchor="middle" fill="#d97757" font-size="11.5" font-weight="700">19 座暗紅核心點</text>
          <text x="559" y="188" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="11">41 座琥珀前置點</text>
          <text x="559" y="206" text-anchor="middle" fill="currentColor" opacity="0.6" font-size="9.5">指向共同源頭：dev-null</text>

          <!-- Mesh Links -->
          <line x1="210" y1="46" x2="234" y2="46" stroke="currentColor" stroke-opacity="0.65" stroke-width="1.4"/>
          <line x1="119" y1="70" x2="119" y2="96" stroke="#d97757" stroke-width="1.5" stroke-dasharray="4 3"/>
          <line x1="325" y1="70" x2="325" y2="96" stroke="#d97757" stroke-width="1.5" stroke-dasharray="4 3"/>
          <line x1="119" y1="144" x2="119" y2="170" stroke="#d97757" stroke-width="1.5" stroke-dasharray="4 3"/>
          <line x1="210" y1="194" x2="234" y2="194" stroke="#d97757" stroke-width="1.5" stroke-dasharray="4 3"/>
          <line x1="416" y1="46" x2="462" y2="50" stroke="#d97757" stroke-width="1.7" stroke-dasharray="5 3" marker-end="url(#arr25)"/>
          <line x1="416" y1="194" x2="462" y2="68" stroke="#d97757" stroke-width="1.8" stroke-dasharray="5 3" marker-end="url(#arr25)"/>
          <text x="340" y="252" text-anchor="middle" fill="currentColor" opacity="0.68" font-size="11">下一卷：卷二〈暗網隧道與路由收斂〉（第 26–50 回）— WireGuard / EoIP / OSPF / BGP 全網博弈即將啟動</text>
        </svg>
        <div class="topo-caption">圖 25-1：卷一終章整合之第一階段「影之 Overlay」示意圖。藍底骨幹之下，紅線已悄悄連起全台節點。</div>
      </div>
    </div>
    <div class="note-section">
      <h4>讀給所有讀者的一句話</h4>
      <p>如果你看到這裡還沒覺得任何一個網路名詞很可怕，那就代表這套「三層敘事法」成功了！卷一打下了紮實的實體與 L2/L3 偵測基礎，卷二就要正式踏入 <strong>WireGuard 網狀隧道、OSPF 動態路由與 BGP 私有自治系統</strong> 的精彩世界。</p>
    </div>
  `
};
