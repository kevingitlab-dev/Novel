window.NOVEL_CHAPTERS[9] = {
  num: 9,
  timeline: "2026 年 12 月 20 日 · 06:25 · 內湖維運中心 · 天亮前的漏洞確認",
  wordCount: "950",
  readMinutes: "4",
  html: `
<p>六點二十五分，台北東邊的天色轉成冷淡的魚肚白，會議室窗外的雨徹底停了，路面反著路燈與紅綠燈的溼光。陳柏衡伸展著僵硬的後頸，把 <code>TYN-BR-02</code> 的橋接 VLAN 表投在牆上，好讓林予彤不需要瞇著眼擠在筆電後面。</p>

<p>「我們以前常把交換器看成一塊透明玻璃板，封包從左邊進去、右邊出來，好像跟機器裡頭的『大腦（CPU）』沒關係。」陳柏衡點著投影螢幕上那一行 <code>br-core</code>，「其實在 MikroTik RouterOS 裡，<strong>Bridge 介面本身有兩張臉</strong>——一張是管理整群連接埠的交換機殼，另一張，是通往路由器 CPU 本體的那條『內部通道』。」</p>

<div class="cli-block"><span class="log-meta">[admin@TYN-BR-02] &gt; /interface/bridge/vlan/print where bridge=br-core</span> #  BRIDGE   VLAN-IDS  CURRENT-TAGGED          CURRENT-UNTAGGED
 0  br-core  1         br-core,ether2,ether3   br-core,ether2,ether3
 1  br-core  10        br-core,sfp-sfpplus1    ether4,ether5
 2  br-core  99        br-core,sfp-sfpplus1    </div>

<p>林予彤眨了兩下眼睛，指著第 0 行的最右邊：「<code>VLAN 1</code> 裡面，<code>CURRENT-UNTAGGED</code> 怎麼同時出現了 <code>br-core</code> 跟 <code>ether2, ether3</code>？」</p>

<p>「這就是問題所在。」陳柏衡切進 <code>/ip/address/print</code>，果真看到一組忘記搬進 <code>VLAN 99</code> 的舊帶內管理 IP 直接掛在 <code>br-core</code> 母介面上，「你把 <code>br-core</code> 的 <code>CPU Port</code> 想成這棟大樓裡<strong>直通警衛室電腦的主電線</strong>。只要在橋接預設 <code>pvid=1</code> 又沒關掉 <code>frame-types=admit-all</code>，任何一個沒貼標籤、光著身子從 <code>ether2</code> 或 <code>ether3</code> 走進來的封包，都會被自動當成 <code>VLAN 1</code>——一路毫無阻攔地直送進 CPU 大腦！」</p>

<p>「那就是帶內管理洩漏。」林予彤低聲複誦著，飛快在藍字頁記下：「<em>CPU 本身也是橋接裡的一個埠；給它留 Untagged 預設門口，等於讓路人直接摸到管理主機</em>」。</p>

<p>阿凱端著三碗剛從巷口永和豆漿買回來的熱鹹豆漿推門進來，順腳踢上玻璃門：「趁熱吃啊，再過一小時蘇副理就要進來了。我剛順便看了一眼內湖跟桃園的 <code>/ip/neighbor</code>——你們猜那個 <code>D4:CA:6D:8F:12:4C</code> 當初怎麼知道桃園也有一台開著 MAC-Telnet 的站點？」</p>

<p>「因為 <code>br-core</code> 既當 <code>VLAN 1</code> 的 Untagged CPU Port，又掛著預設管理介面。」柏衡撕開竹筷套，沒忘記先幫予彤把胡椒包拿開（她昨天說早餐不太吃辣），「任何一台接進普通二層埠的裝置，不用懂 IP、也不用懂密碼規則，就能從最底層的二層直敲這台路由器的腦袋。」</p>

<p>林予彤低頭接過那碗冒著熱氣的鹹豆漿，看見被他順手挪到一邊的辣油與胡椒包，耳根莫名暖了一下，連忙低頭舀了一口油條。「……謝啦，柏衡哥。我以為你剛剛都在盯著螢幕，沒發現昨天我把胡椒包撥開。」</p>

<p>「我坐你對面，又不瞎。」陳柏衡神色如常，喝了口豆漿繼續看投影牆，「不過我們今天早上要跟副理談的，不只是這幾個二層洞。我剛才想通了一件更毛的事。」</p>

<p>阿凱咬油條的動作停在半空：「還有更毛的？」</p>

<p>「如果對方已經在內湖、南港、桃園三座站點都藏了隧道、黑洞、弱金鑰跟沒鎖的 CPU Port，他怎麼精準分辨哪一台 RB5009 放在哪一棟大樓、哪一個機櫃、哪一條電信專線下面？」陳柏衡把視線轉向螢幕右下角一個他們昨晚差點滑過的 DHCP 選項紀錄，「除非……他能叫我們自己的交換器，親口報出自己的門牌座標。」</p>

<p>「<strong>DHCP Option 82</strong>。」阿凱幾乎脫口而出，臉色瞬間白了一分，「靠，有人把我們開來做防詐追蹤的 <code>circuit-id</code> 跟 <code>remote-id</code> 反射出去了？」</p>

<p>「還沒確定是不是他自己開的，但早上八點前，這會是我們交給蘇副理的第六條證據。」陳柏衡放下湯匙，把三座站點彙整出來的簡報草稿存檔。白板上的第一個圓圈已經慢慢連成了一張網——而所有線頭的另一端，似乎都安安靜靜躲在台灣某幾棟沒人留意的機房角落裡。</p>
  `,
  noteHtml: `
    <div class="note-section">
      <h4>給一般讀者｜一分鐘生活比喻</h4>
      <p>許多人以為交換器裡只有面板上插線的孔位，其實連路由器自己的「大腦（CPU）」也是一條隱形插孔。如果忘記把這條插孔跟一般員工區（預設 <code>VLAN 1</code>）切開，任何沒貼身份標籤的普通資料都能一路長驅直入，直接敲中管理大腦的大門。</p>
    </div>
    <div class="note-section">
      <h4>給網路工程師｜本回關鍵 CLI 與原理解析</h4>
      <div class="note-cli"># 確認 Bridge CPU-facing port 是否過度接受 Untagged 流量
/interface/bridge/print detail
/interface/bridge/vlan/print where bridge=br-core

# 安全原則：管理 IP 改掛專用 VLAN 介面，並限制 Bridge 本身僅收 Tagged 封包
/interface/bridge/set br-core frame-types=admit-only-vlan-tagged ingress-filtering=yes</div>
      <p><strong>易踩陷阱：</strong>許多管理員限制了實體埠的 <code>frame-types</code>，卻忘了調整 <strong>Bridge 介面本身</strong>（亦即 CPU Port）的預設 <code>pvid=1</code> 與 <code>admit-all</code>，導致未標籤封包仍能存取掛在 <code>br-core</code> 上的管理服務。</p>
    </div>
    <div class="note-section">
      <h4>本回小拓撲圖｜Bridge CPU Port 的隱形入口</h4>
      <div class="topo-wrap">
        <svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Untagged CPU Port 管理洩漏示意圖">
          <defs><marker id="arr9" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" opacity="0.75"/></marker></defs>
          <rect x="24" y="54" width="166" height="76" rx="8" fill="none" stroke="#d97757" stroke-width="1.6"/>
          <text x="107" y="84" text-anchor="middle" fill="#d97757" font-size="12" font-weight="700">一般接入埠 ether2/3</text>
          <text x="107" y="106" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="10.5">Untagged 預設 VLAN 1</text>
          <rect x="252" y="34" width="176" height="116" rx="10" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-opacity="0.8" stroke-width="1.7"/>
          <text x="340" y="68" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">Switch Chip</text>
          <text x="340" y="92" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="10.5">缺少嚴格 VLAN 隔離</text>
          <text x="340" y="114" text-anchor="middle" fill="#d97757" font-size="10.5">未標籤封包直通 →</text>
          <rect x="490" y="34" width="166" height="116" rx="10" fill="none" stroke="#d97757" stroke-width="1.8" stroke-dasharray="5 3"/>
          <text x="573" y="68" text-anchor="middle" fill="#d97757" font-size="13" font-weight="700">br-core (CPU Port)</text>
          <text x="573" y="92" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="10.5">pvid=1 / admit-all</text>
          <text x="573" y="114" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="10">直接曝露二層管理權</text>
          <line x1="190" y1="92" x2="252" y2="92" stroke="#d97757" stroke-width="1.8" marker-end="url(#arr9)"/>
          <line x1="428" y1="92" x2="490" y2="92" stroke="#d97757" stroke-width="1.8" stroke-dasharray="5 3" marker-end="url(#arr9)"/>
        </svg>
        <div class="topo-caption">圖 9-1：將管理服務留在未隔離的預設 <code>VLAN 1</code> 並放寬 CPU Port，等於向所有鄰近埠敞開底層大門。</div>
      </div>
    </div>
    <div class="note-section">
      <h4>機房實況彩蛋</h4>
      <p><strong>安全操作提醒：</strong>修改 <code>br-core</code> 的 <code>frame-types=admit-only-vlan-tagged</code> 前，務必確認自己正透過獨立的管理 VLAN 介面或 OOB 管理口連線，並先按下 WinBox 的 <strong>Safe Mode</strong>，免得一按下 Enter 就把自己關在門外。</p>
    </div>
  `
};
