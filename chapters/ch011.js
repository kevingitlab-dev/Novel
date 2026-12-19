window.NOVEL_CHAPTERS[11] = {
  num: 11,
  timeline: "2026 年 12 月 20 日 · 10:15 · 內湖維運中心 · 交換晶片側錄追查",
  wordCount: "850",
  readMinutes: "4",
  html: `
<p>上午十點十五分，專案稽核的臨時通行碼發下來了。蘇志偉的動作比陳柏衡預想中俐落——只用不到兩小時，就在不驚動外部廠商的前提下，把全台邊緣站點的唯讀盤點權限放進了內湖專案工作站。</p>

<p>阿凱沒有浪費時間，一回到大廳就先把剛才提到的 <code>NEI-EDGE-07</code> 交換晶片參數拉了出來。過去一整夜，他們都在查 CPU 看得到的世界：Bridge Host、Mangle、Netwatch、Firewall。唯獨忘了在 RB5009 這顆巴掌大的鋁合金盒子裡，真正扛起絕大多數轉發工作的，是底下那顆安安靜靜的 <strong>Marvell 88E6393X</strong> 交換晶片。</p>

<div class="cli-block"><span class="log-meta">[admin@NEI-EDGE-07] &gt; /interface/ethernet/switch/print detail</span> 0   name="switch1" type=Marvell-88E6393X mirror-egress-target=ether7
     cpu-flow-control=yes

[admin@NEI-EDGE-07] &gt; /interface/ethernet/switch/port/print detail where mirror-ingress=yes or mirror-egress=yes
 1   name="ether1" switch=switch1 mirror-ingress=yes mirror-egress=yes
     mirror-ingress-target=ether7</div>

<p>林予彤站到阿凱椅背後面，看了一遍那兩行設定，再把目光移到剛才早上拍的機櫃照片上：「……等一下。<code>ether7</code> 不是空著的嗎？」</p>

<p>「我昨天晚上也以為它是接去備用測光盒的。」阿凱臉色變了，立刻對著對講機喊了聲剛回班的機房助理，「小陳，幫我進 B2 看一眼 <code>C-07</code> 機櫃的 <code>ether7</code> 到底插去哪裡！有沒有閃燈？」</p>

<p>三十秒後，對講機裡傳來小陳疑惑的聲音：<em>「有插線啊，黑色超薄跳線，標籤寫著 <code>SPARE-DIAG</code>，可是尾端繞進地板下方理線槽了，指示燈一直是亮著的，一跳一跳超規律。」</em></p>

<p>「這叫 <strong>Switch Chip Port Mirroring（晶片級埠鏡像）</strong>。」陳柏衡雙手插在淺灰外套口袋裡，神色異常冷靜，「封包從 <code>ether1</code> 進來又出去的時候，這顆 <code>88E6393X</code> 交換晶片會直接在硬體電路層把一份一模一樣的副本複製丟給 <code>ether7</code>。全程<strong>完全不經過 CPU</strong>。」</p>

<p>予彤倒退半步想通了關鍵：「所以就算我們查 <code>/tool/profile</code> 看 CPU 使用率、就算查防火牆的封包計數器、就算開 <code>Packet Sniffer</code>……全都看不到有人在影印我們所有的流量？」</p>

<p>「沒錯。」陳柏衡點點頭，「CPU 根本不知道下面發生了什麼事。因為真正干活的是影印機底下的硬體電路。它甚至不會吃掉任何一點處理器效能，要不是我們昨天注意到 <code>ether7</code> 亮著怪燈、今天主動查了 <code>/interface/ethernet/switch</code>，這條側錄線可以安安靜靜跑上三年。」</p>

<p>阿凱氣得狠狠一掌拍在膝蓋上：「靠，這根本是實體＋晶片的雙重內鬼！<code>SPARE-DIAG</code>？誰去查那條黑色跳線到底通到地板下面哪一櫃？」</p>

<p>「先別急著剪。」柏衡按住阿凱的肩膀，眼神落在監控牆上剛跳出來的另一組異常通知——南港轉接點跟內湖七號站幾乎在同一分鐘內，二層交換拓撲同時跳動了兩下！</p>

<p>「有人動了什麼？」林予彤迅速切回 <code>Log</code> 分頁。</p>

<p>畫面上跳出的不是斷線警告，而是一串讓資深網工看了頭皮發麻的字眼：<code>RSTP topology change</code>、<code>root bridge changed</code>。</p>

<p>陳柏衡看著時間戳記——剛好就是小陳剛才打開 <code>C-07</code> 機櫃前門、說出「<code>ether7</code> 燈在閃」之後不到四十五秒。</p>

<p>他緩緩吐出一口氣，對著對講機說：「小陳，立刻把機櫃門輕輕帶上，退回通道外面，<strong>什麼線都不要碰</strong>。」</p>

<p>「柏衡哥……」林予彤轉頭看他，聲音壓得很低，「對方是不是知道我們走到 <code>ether7</code> 旁邊了？故意製造二層震盪想遮蓋什麼？」</p>

<p>「有可能。」柏衡走到控制台前敲開 RSTP 狀態頁，「而且這一次，他打算讓整棟大樓的交換器同時失憶。」</p>
  `,
  noteHtml: `
    <div class="note-section">
      <h4>給一般讀者｜一分鐘生活比喻</h4>
      <p><strong>Switch Chip Port Mirroring（晶片級埠鏡像）</strong>就像有人偷偷在公司影印機的進紙匣裡裝了一台微型翻拍器。每當你傳真文件出去，原稿順順利利送到客戶手上、電腦系統（CPU）紀錄也乾乾淨淨，卻有一份一模一樣的副本早就透過暗管送到隔壁房間。</p>
    </div>
    <div class="note-section">
      <h4>給網路工程師｜本回關鍵 CLI 與原理解析</h4>
      <div class="note-cli"># RB5009 (Marvell 88E6393X) 雙向晶片鏡像設定與盤點
/interface/ethernet/switch/print detail
/interface/ethernet/switch/port/print detail

# 稽核重點：檢查 mirror-source / mirror-target / mirror-egress-target
# 以及各埠的 mirror-ingress / mirror-egress 是否被異常開啟</div>
      <p><strong>硬體差異提醒：</strong>不同交換晶片屬性不同。如 <code>manual.mikrotik.com</code> 所示，<code>88E6393X</code> 支援較細緻的方向控制：<code>mirror-egress-target</code> 設在 switch 層級，<code>mirror-ingress</code>、<code>mirror-egress</code> 與 <code>mirror-ingress-target</code> 設在 port 層級，且目標埠需有實體連線（Link Up）才會實際送出鏡像封包。</p>
    </div>
    <div class="note-section">
      <h4>本回小拓撲圖｜不經 CPU 的硬體晶片側錄</h4>
      <div class="topo-wrap">
        <svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Marvell 88E6393X 晶片層埠鏡像側錄圖">
          <defs><marker id="arr11" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" opacity="0.75"/></marker></defs>
          <rect x="24" y="54" width="150" height="76" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.6" stroke-width="1.5"/>
          <text x="99" y="84" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="600">ether1 (2.5G)</text>
          <text x="99" y="106" text-anchor="middle" fill="currentColor" opacity="0.68" font-size="10">主要進出流量</text>
          <rect x="240" y="20" width="200" height="50" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.45" stroke-dasharray="4 3"/>
          <text x="340" y="42" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="600">Armada 7040 CPU</text>
          <text x="340" y="58" text-anchor="middle" fill="currentColor" opacity="0.6" font-size="9.5">完全無感（負載 0 變化）</text>
          <rect x="240" y="92" width="200" height="72" rx="9" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.82" stroke-width="1.7"/>
          <text x="340" y="122" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">Marvell 88E6393X</text>
          <text x="340" y="143" text-anchor="middle" fill="#d97757" font-size="10.5">mirror-ingress/egress=yes</text>
          <rect x="504" y="92" width="152" height="72" rx="8" fill="none" stroke="#d97757" stroke-width="1.7"/>
          <text x="580" y="121" text-anchor="middle" fill="#d97757" font-size="12.5" font-weight="700">ether7 側錄目標</text>
          <text x="580" y="141" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="10">標籤：SPARE-DIAG</text>
          <line x1="174" y1="112" x2="240" y2="124" stroke="currentColor" stroke-opacity="0.75" stroke-width="1.6" marker-end="url(#arr11)"/>
          <line x1="440" y1="128" x2="504" y2="128" stroke="#d97757" stroke-width="1.9" stroke-dasharray="5 3" marker-end="url(#arr11)"/>
        </svg>
        <div class="topo-caption">圖 11-1：硬體鏡像直接於交換晶片 ASIC 內複製封包送出 <code>ether7</code>，完全繞過 CPU 監控視野。</div>
      </div>
    </div>
    <div class="note-section">
      <h4>機房實況彩蛋</h4>
      <p>排查完軟體設定若仍懷疑資料外洩，別忘了低頭數一下實體線材。任何一條貼著模糊 <code>SPARE</code> 或 <code>TEST</code> 標籤卻保持 Link-Up 閃爍的網路線，都值得追進地板下看到盡頭。</p>
    </div>
  `
};
