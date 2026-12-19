window.NOVEL_CHAPTERS[10] = {
  num: 10,
  timeline: "2026 年 12 月 20 日 · 07:45 · 內湖維運中心 · 三樓小會議室",
  wordCount: "1,250",
  readMinutes: "4",
  html: `
<p>上午七點四十五分，三樓小會議室的百葉窗只拉開一半，蘇志偉穿著燙得筆挺的深藍襯衫提前到了。他面前放著一杯沒加奶的濾掛咖啡，還有昨晚他原本打算今天交給部長室的那份「一切正常」結案簡報。</p>

<p>陳柏衡沒有一進門就拿出一大疊指令輸出嚇他。他只放了三張簡明到連非技術主管都能一秒看懂的圖表：第一張是 <code>NEI-EDGE-07</code> 隱藏隧道，第二張是 <code>NKG-AGG-03</code> 精準吞掉稽核伺服器的黑洞路由，第三張，則是凌晨剛確認完的 <strong>DHCP Option 82</strong> 欄位清單。</p>

<div class="cli-block"><span class="log-meta">[admin@NKG-AGG-03] &gt; /interface/bridge/print detail where name=br-core</span> 0 R name="br-core" vlan-filtering=yes dhcp-snooping=yes
     dhcp-snooping-vlan-ids=10 dhcp-snooping-option82-policy=keep
     dhcp-agent-circuit-id="site:NKG-B2-R04, int:$(INTERFACE), vid:$(VID)"
     dhcp-agent-remote-id="$(BRIDGEMAC)"</div>

<p>蘇志偉瞇起眼看著那一行字串：<code>site:NKG-B2-R04, int:$(INTERFACE), vid:$(VID)</code>。</p>

<p>「這是我們自己為了資安追蹤開的 Option 82 嗎？」副理問。</p>

<p>「是，可是我們平常只填到介面名稱與 VLAN 號，不會寫進實體機房樓層和機櫃編號 <code>NKG-B2-R04</code>。」陳柏衡指著旁邊另一行截圖，「而且 <code>dhcp-snooping-option82-policy</code> 被改成了 <code>keep</code>。當初本來應該由邊界設備控制信任範圍，現在有人悄悄把某個遠端收集器偽裝成 DHCP 中繼，只要底下任何一台終端設備開機要 IP，交換器就會熱心地把『我在南港 B2 第四排機櫃第幾個孔』一起打包寄給對方。」</p>

<p>林予彤坐在陳柏衡左手邊，第一次參加副理級簡報，背脊挺得筆直。蘇志偉轉頭看了她一眼，語氣竟出奇地平和：「小林，你聽得懂這個在幹嘛嗎？」</p>

<p>她愣了一瞬，穩住呼吸答道：「像叫外送時原本只需要寫街道跟巷弄，結果對方偷偷改了備註欄位，把我們每一戶的棟別、樓層、門牌號碼跟大門對講機編號全都一起送出去，以後想精準敲哪一間門都不用猜。」</p>

<p>蘇志偉安靜了三秒，忽然輕輕吐出一口長氣，把桌面上那份已經印好的「正常結案報告」推到角落。</p>

<p>「寫得比我們廠商簡報還清楚。」副理站起身走到白板前，背對著他們盯了那串「北區 24 站：7 琥珀、3 暗紅」好一陣子，「柏衡，你老實告訴我。這件事目前到底有多大？」</p>

<p>「目前我們只看北區二十四座邊緣站，就有三座確定同時具備隧道、黑洞、弱金鑰或 Option 82 異常，另外七座出現單項疑似改動。」陳柏衡沒有誇大，也沒有粉飾，「如果全台數百台邊緣設備都是用同一套舊維運腳本佈建的……範圍恐怕不只北區。」</p>

<p>「那九點半部長室那場會議怎麼辦？」蘇志偉轉過身，臉上是典型中階主管背負整個單位存亡的凝重，「我要現在叫資訊安全處進來全面接管嗎？一旦立案封網查核，所有連線業務會慢一半，下午新聞就會開始傳我們核心骨幹出事。」</p>

<p>「不急著叫新聞記者醒來。」陳柏衡回答得極沉穩，「給我們四十八小時的暗中清查期，不中斷任何一條 Data Plane，先由我、阿凱跟予彤悄悄把『到底是誰寫的、透過哪一條主線匯聚』查清楚。同一時間，副理你可以先用『例行年末資安演練』的名義，向部長室爭取核發唯讀稽核授權——這樣就算之後真要全面止血，你手上也有正當程序。」</p>

<p>蘇志偉盯著陳柏衡看了好久，像是第一次認真看見這個人身上那股與顧廷安極其相似、卻又更內斂的堅持。最後他伸手拿起桌上的簽字筆，在「暫緩結案／啟動專案稽核」的欄位上俐落簽了名字。</p>

<p>「好。四十八小時。但有一條紅線——<strong>不准任何一筆核心服務中斷超過一秒</strong>，而且只要發現對方準備發動破壞，第一時間通報，不准自己硬扛。」</p>

<p>「明白。」</p>

<p>走出三樓小會議室時，上午的陽光終於照亮了中庭走廊的綠植。林予彤長長呼出一口氣，笑著碰了碰自己的筆記本：「剛才副理點我名字的時候，我心跳差點破一百二。」</p>

<p>「答得很好。」陳柏衡難得也露出一個放鬆的弧度，順手按亮電梯下行鍵，「走吧，回大廳喝口熱水。對了，我總覺得我們還沒看懂南港那個 <code>NKG-B2-R04</code> 的流量怎麼能完全不經過 CPU 統計就消失——回去叫阿凱幫我查查交換晶片的 <strong>Port Mirroring</strong>。」</p>

<p>「晶片鏡像？」予彤立刻翻開筆記本新一頁，在頂端工整寫下四個字。</p>

<p>「對。就像有人直接在影印機底下接了一條暗管，原稿明明好端端送出去了，旁邊卻悄悄多吐出了一疊一模一樣的副本。」</p>
  `,
  noteHtml: `
    <div class="note-section">
      <h4>給一般讀者｜一分鐘生活比喻</h4>
      <p><strong>DHCP Option 82</strong> 原本是電信機房用來防盜接的「寄件地址備註欄」——設備要拿上網 IP 時，交換器會順手補上「從哪一孔插上來的」。如果這欄寫進了樓層與機櫃編號又沒做好信任控管，就等於替不懷好意的觀察者遞上了一張精密到機櫃孔位的室內尋寶圖。</p>
    </div>
    <div class="note-section">
      <h4>給網路工程師｜本回關鍵 CLI 與原理解析</h4>
      <div class="note-cli"># RouterOS v7 取代舊版 add-dhcp-option82=yes 的明確參數
/interface/bridge set [find name=br-core] \
  dhcp-snooping=yes \
  dhcp-snooping-vlan-ids=10 \
  dhcp-snooping-option82-policy=replace \
  dhcp-agent-circuit-id="interface: \$(INTERFACE), vlan: \$(VID)" \
  dhcp-agent-remote-id="\$(BRIDGEMAC)"

# 僅將面向合法 DHCP 伺服器的上行埠設為 trusted=yes
/interface/bridge/port set [find interface=sfp-sfpplus1] trusted=yes</div>
      <p><strong>版本差異提醒：</strong>依 <code>manual.mikrotik.com</code>，舊版 <code>add-dhcp-option82=yes</code> 已逐步被明確模板欄位取代，並提供 <code>dhcp-snooping-option82-policy</code>（<code>drop</code> / <code>keep</code> / <code>replace</code>）防止偽造 Option 82 注入。</p>
    </div>
    <div class="note-section">
      <h4>本回小拓撲圖｜DHCP Option 82 暴露實體座標</h4>
      <div class="topo-wrap">
        <svg viewBox="0 0 680 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="DHCP Option 82 地理與機櫃定位示意圖">
          <defs><marker id="arr10" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" opacity="0.75"/></marker></defs>
          <rect x="24" y="54" width="150" height="72" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.6" stroke-width="1.5"/>
          <text x="99" y="84" text-anchor="middle" fill="currentColor" font-size="12" font-weight="600">終端 / 邊緣設備</text>
          <text x="99" y="104" text-anchor="middle" fill="currentColor" opacity="0.68" font-size="10">DHCP Discover</text>
          <rect x="234" y="34" width="212" height="112" rx="10" fill="currentColor" fill-opacity="0.05" stroke="#d97757" stroke-width="1.7"/>
          <text x="340" y="64" text-anchor="middle" fill="#d97757" font-size="12.5" font-weight="700">NKG-AGG-03 注入 Option 82</text>
          <text x="340" y="88" text-anchor="middle" fill="currentColor" opacity="0.78" font-size="10">circuit-id: site:NKG-B2-R04</text>
          <text x="340" y="106" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="10">int: ether3, vid: 10</text>
          <text x="340" y="126" text-anchor="middle" fill="currentColor" opacity="0.65" font-size="9.5">policy=keep 保留異常欄位</text>
          <rect x="506" y="54" width="150" height="72" rx="8" fill="none" stroke="#d97757" stroke-width="1.6" stroke-dasharray="5 3"/>
          <text x="581" y="84" text-anchor="middle" fill="#d97757" font-size="12" font-weight="700">非信任收集端</text>
          <text x="581" y="104" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="10">取得機櫃精準座標</text>
          <line x1="174" y1="90" x2="234" y2="90" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.5" marker-end="url(#arr10)"/>
          <line x1="446" y1="90" x2="506" y2="90" stroke="#d97757" stroke-width="1.8" stroke-dasharray="5 3" marker-end="url(#arr10)"/>
        </svg>
        <div class="topo-caption">圖 10-1：過於詳盡的 <code>circuit-id</code> 命名搭配鬆散的信任邊界，意外替對手繪製出機房實體樓層地圖。</div>
      </div>
    </div>
    <div class="note-section">
      <h4>機房實況彩蛋</h4>
      <p>許多 ISP 與園區網習慣把大樓名稱甚至機櫃號碼直接寫進 DHCP Option 82，方便客服查修；實務上更安全的作法是使用無語意的代碼映射表（Opaque ID），只有內部授權資產系統能反查對應實體位置。</p>
    </div>
  `
};
