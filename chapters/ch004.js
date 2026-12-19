window.NOVEL_CHAPTERS[4] = {
  num: 4,
  timeline: "2026 年 12 月 19 日 · 20:15 · 內湖維運中心 · 白板與晚餐時間",
  wordCount: "2,200",
  readMinutes: "6",
  html: `
<p>雞腿便當送來時已經八點過後，紙盒邊緣滲著一點油香。阿凱先回宿舍輪休換衣服，說半夜再來交班；偌大的會議室裡只剩陳柏衡跟林予彤兩個人，桌上攤著兩個便當盒、一包還沒拆封的衛生紙，以及一面被畫得密密麻麻的玻璃白板。</p>

<p>林予彤咬了一口滷蛋，含糊地指著白板上那一長串由左往右連起來的方框：「柏衡哥，你先別跟我說這是什麼協定——我先確認一件事。剛才我們查 <code>NEI-EDGE-07</code> 的路由表，全部都乾乾淨淨對吧？沒有任何一條奇怪的靜態路由指向 <code>198.51.100.42</code>。」</p>

<p>「對，<code>/ip/route/print</code> 乾淨得像新出廠的教科書。」陳柏衡放下筷子，抽了張衛生紙擦手，站起身把白板最左邊那個方框描粗了一圈，「這就是為什麼我剛才要你先吃飯。因為不搞懂『封包在一台路由器裡究竟走過哪些房間』，光查路由表只會被當成笨蛋耍。」</p>

<p>他指著第一個方框 <code>RAW Prerouting</code>，接著一路點過去：<code>Connection Tracking</code>、<code>Mangle Prerouting</code>、<code>DST-NAT</code>，然後是一個碩大的菱形——<code>Routing Decision</code>。</p>

<p>「把這張 <strong>Packet Flow Diagram（封包流程圖）</strong> 想成一座機場。」陳柏衡回頭看她，「每一筆剛從外面飛進來的封包，不是一落地就自己看路牌去轉機的。它得先過一道幾乎不問身份的快篩安檢（RAW），再去櫃台查自己是不是回頭客（Connection Tracking），接著會經過一個很多人最容易忘記的地方——」</p>

<p>筆尖敲在白板上發出篤的一聲：<code>Mangle Prerouting</code>。</p>

<p>「海關在這個房間裡，<strong>有權力在你的行李上偷偷貼一張特殊標籤，甚至直接改寫你等一下要往哪個登機門走</strong>。」陳柏衡轉回螢幕，把剛才在 <code>NEI-EDGE-07</code> 上瞥見的那條規則完整列了出來。</p>

<div class="cli-block"><span class="log-meta">[admin@NEI-EDGE-07] &gt; /ip/firewall/mangle/print stats</span>Flags: X - disabled, I - invalid; D - dynamic
 0    ;;; qos-mark-default
      chain=prerouting action=accept dst-address-type=local
      bytes=482910421 packets=619482

 1    chain=prerouting action=mark-connection new-connection-mark=obs_flow
      passthrough=yes protocol=udp dscp=46 packet-size=96-160
      bytes=42980 packets=312

 2    chain=prerouting action=route route-dst=198.51.100.42
      connection-mark=obs_flow passthrough=no
      bytes=42980 packets=312</div>

<p>林予彤盯著最後一行，整個人往前傾了半寸：「<code>action=route</code>？我上次讀課本，策略路由不是要先建一張新的 routing table，再寫 <code>mark-routing</code> 嗎？」</p>

<p>「你記性很好。」陳柏衡點點頭，語氣裡多了一分認可，「正常的工程師會用 <code>mark-routing</code> 搭配額外路由表，因為那樣維護起來清楚、查 <code>/ip/route</code> 一眼就看得見。可是 <code>action=route</code> 是個只存在於 <code>prerouting</code> 鏈裡的老派手段——它根本不改你的路由表，直接在封包抵達分流口之前，<strong>伸手把符合條件的包裹抓出去，硬塞給 <code>198.51.100.42</code> 這個收件窗口</strong>。」</p>

<p>予彤倒推著邏輯，忽然吸了口氣：「所以這就是為什麼查路由表什麼都找不到！因為包裹根本沒照路牌走，早在安檢台後面就被人抱走了！」</p>

<p>「而且你看它挑的條件。」陳柏衡點了點第 1 行的三個參數：<code>protocol=udp</code>、<code>dscp=46</code>、<code>packet-size=96-160</code>，「<code>DSCP 46</code> 是電信網路裡拿來標記即時語音通話的最高優先級暗號（EF, Expedited Forwarding）。誰會在一般流量監控裡攔截『像網路電話一樣大、又短又小』的 UDP 封包？更何況它在第 2 行直接寫了 <code>passthrough=no</code>。」</p>

<p>「<code>passthrough=no</code> 又是什麼意思？」</p>

<p>「就是『貼完標籤，後面的 Mangle 規則別再問了，直接放行送走』。」陳柏衡把計數器重新印了一遍。四秒鐘內，<code>packets=312</code> 準準地變成了 <code>313</code>，<code>bytes</code> 增加了整整 <code>138</code> 位元組。</p>

<p>林予彤默默翻開筆記本，沒有先寫指令，反而在黑字頁面最上方畫了一個機場海關側門，寫下：<em>「包裹貼著語音 VIP 貼紙（DSCP 46）→ 海關暗手抓走（action=route）→ 路牌（路由表）從頭到尾不知情」</em>。寫完她抬起頭，忽然想起另一件不對勁的事。</p>

<p>「那我們平常真的有在用 <code>DSCP 46</code> 的語音流量，不會也被抓走嗎？」她問得很實際。</p>

<p>「問到重點了。你再往第 1 行看清楚一點，它多了第三個條件：<code>packet-size=96-160</code>。」陳柏衡把白板筆交給她，「真正的雙向語音通話封包雖然短，但不會只停留在這個寬度，而且我們分站跟總部之間的 VoIP 早就走內網專線，不會帶外網 UDP。換句話說，寫這條規則的人非常了解我們正常的流量輪廓——他挑了一塊『偶爾出現也不顯眼、又絕不會誤傷自己正常業務』的縫隙。」</p>

<p>陳柏衡指著白板上剛剛畫完的箭頭，讓她親手用藍筆演練一次：「假設現在有個偽裝封包從 <code>ether1</code> 飛進來，長度 138 位元組、貼著 DSCP 46 標籤。你走走看，它會先碰到誰？」</p>

<p>林予彤認真地順著線畫過去：「先過 <code>RAW prerouting</code>，沒被擋掉；進 <code>Conntrack</code> 登記一個狀態；接著碰到 <code>Mangle prerouting</code> 的第 1 條規則，被貼上 <code>obs_flow</code> 記號；再往下掉進第 2 條……就被 <code>action=route</code> 抱去 <code>198.51.100.42</code> 了。」她筆尖停住，輕輕補了一句，「所以後面的 <code>DST-NAT</code> 跟 <code>Routing Decision</code>，根本沒機會改它的方向？」</p>

<p>「連 <code>Filter Forward</code> 的不少監控計數器，也可能只看到一片霧。」陳柏衡伸手抽了一張衛生紙，替自己拭掉指腹沾到的一點白板墨漬，「而且你知道更令人討厭的是什麼嗎？我剛才翻完這台機器的設定匯出，這兩條規則前面偏偏放著一條正常的 <code>qos-mark-default</code>。一般工程師掃過去看見第一行註解寫得那麼規矩，眼睛就自動往下滑掉了。」</p>

<p>她低頭把這幾個關鍵詞用不同顏色描過一遍，隨即忽然抬眼，又問出第二個問題：「可是柏衡哥，如果這些封包是從外面進來的，被 <code>prerouting</code> 抓走……那這台 <code>NEI-EDGE-07</code> 裡面，總得有人先發出某種暗號吧？不然誰知道這批包裹屬於 <code>obs_flow</code>？」</p>

<p>陳柏衡沒有立刻回答，而是先在玻璃白板上畫了一條從「路由器自身」出發的箭頭。箭頭並沒有經過 <code>prerouting</code>，而是從白板下半部直接拐進了一個名叫 <code>Output</code> 的方框，最後匯合到最右邊的 <code>Postrouting</code>。</p>

<p>「問到核心了。」他放下白板筆，「這台路由器<strong>自己發出去</strong>的封包，從來不走機場入境大廳。它走的是員工專用通道——<code>Output</code> 鏈。所以我們剛才查 <code>prerouting</code>，只抓到了『過境旅客』，還沒抓到是誰在站內打電話報平安。」</p>

<p>林予彤低頭看一眼自己冷掉半截的便當，笑了一下：「感覺我們像在拆俄羅斯娃娃，掀開一層還有一層。」</p>

<p>「網路排查本來就是這樣。」陳柏衡也把桌上那瓶買來還沒開的麥茶轉開，先幫她倒了半紙杯，又替自己倒了半杯，「大部分人以為高手敲一行指令就能找到兇手；其實真正靠譜的做法，只有把每一條路怎麼走、每一筆數字該對誰，老老實實畫清楚。」</p>

<p>說話間，他的北區唯讀盤點腳本在另一面副螢幕跳出了執行結果。一共二十四座邊緣站，綠色代表乾淨，琥珀色代表符合一項異常特徵，紅色代表同時命中兩項以上。</p>

<p>畫面停下來的那一秒，兩個人都沒再動筷子。</p>

<p>二十四個燈號裡，有七座亮著琥珀色。</p>

<p>另有<strong>三座</strong>，亮著安安靜靜的暗紅——分別是內湖七號站、南港轉接點，還有桃園外圍的備援站。</p>

<p>林予彤輕聲唸出清單裡那串重複出現的註解名稱：「<code>legacy-noc-monitor</code>、<code>qos-mark-default</code>……三座站點的規則順序跟封包長度範圍，一模一樣。」</p>

<p>「不是單點誤設。」陳柏衡拉過椅子坐下，把盤點清單匯出成離線 CSV 存進加密隨身碟，動作穩定得像在做例行交接，「同一個人寫的腳本，用同一套模板灑下來的。」</p>

<p>他先沒有急著把腳本往上擴到全台數百座節點——那會產生過多同時發起的 SSH 紀錄，反而可能驚動寫規則的人。他選擇先留在 <code>NEI-EDGE-07</code> 身上，把這台樣本從頭到尾剝乾淨。</p>

<p>「趁現在 <code>output</code> 還沒看過，」他敲下指令，先檢查路由器自身的排程、腳本，以及所有會主動往外送封包的內建工具。螢幕捲到 <code>/tool/netwatch/print</code> 之前，還是一片尋常的 NTP 與內部監控探針。</p>

<p>直到 <code>/tool/netwatch/print detail</code> 展開。</p>

<p>陳柏衡還沒念出那行公網 IP，林予彤已經先把臉湊到螢幕前，聲音輕輕抖了一下：「……柏衡哥，這裡有一條 <code>interval=4s</code>。」</p>

<p>每四秒一次。</p>

<p>窗外內湖的夜色沉在玻璃上，遠處科技園區一棟棟辦公樓只剩零星的加班燈光。而白板上那張封包流程圖的右下角，還安靜留著一個空白的出口——<strong><code>Output</code> 裡藏著的，是一隻會自己心跳的眼睛。</strong></p>

<p>「先把便當吃完吧。」陳柏衡看著她快涼透的雞腿，「再不吃皮要軟了。這條探針，我們吃飽再拆。」</p>
  `,
  noteHtml: `
    <div class="note-section">
      <h4>給一般讀者｜一分鐘生活比喻</h4>
      <p><strong>Packet Flow（封包流程）</strong>就像國際機場的安檢與登機流程。大多數人以為路由器只靠「路由表（路牌）」決定封包要去哪裡，但其實在抵達路牌之前，會先經過 <strong>Mangle Prerouting</strong> 這個區域——有人可以在這裡替符合暗號的行李貼上標籤，甚至直接伸手把它抱走送進別條通道，路牌從頭到尾都不會發現少了一件行李。</p>
      <p><strong>DSCP 46</strong> 則是現實世界裡常給網路電話（VoIP）使用的「急件通行貼紙」，拿來偽裝偷渡封包特別不容易引起懷疑。</p>
    </div>

    <div class="note-section">
      <h4>給網路工程師｜本回關鍵 CLI 與原理解析</h4>
      <div class="note-cli"># 檢視 Mangle 規則與即時封包計數
/ip/firewall/mangle/print stats

# 本回隱蔽導流規則（繞過 /ip/route 檢視）
# chain=prerouting action=route route-dst=198.51.100.42
# 註：action=route 僅限 prerouting 鏈使用，無法於 output 鏈套用

# 區分「過境流量」與「路由器自身發出流量」
# 過境流量：RAW prerouting → Conntrack → Mangle prerouting → DST-NAT → Routing Decision
# 自身流量：Local Process → Routing Decision → RAW output → Conntrack → Mangle output → Filter output</div>
      <p><strong>關鍵排查重點：</strong>除了 <code>action=mark-routing</code>（需要對應 <code>/routing/table</code> 與 <code>/ip/route</code>），稽核 RouterOS 時務必檢查 <code>/ip/firewall/mangle</code> 裡是否有 <code>action=route</code> 或 <code>action=sniff-tzsp</code>，以及 <code>passthrough=no</code> 是否把後段規則「短路」掉。</p>
    </div>

    <div class="note-section">
      <h4>本回小拓撲圖｜RouterOS v7 Prerouting 暗渡流程</h4>
      <div class="topo-wrap">
        <svg viewBox="0 0 680 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="RouterOS Packet Flow Mangle Prerouting 攔截示意圖">
          <defs>
            <marker id="arr4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" opacity="0.75"/>
            </marker>
          </defs>
          <!-- Main flow boxes -->
          <rect x="18" y="36" width="96" height="52" rx="7" fill="none" stroke="currentColor" stroke-opacity="0.6" stroke-width="1.4"/>
          <text x="66" y="59" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="600">RAW</text>
          <text x="66" y="75" text-anchor="middle" fill="currentColor" opacity="0.65" font-size="10">prerouting</text>

          <rect x="136" y="36" width="98" height="52" rx="7" fill="none" stroke="currentColor" stroke-opacity="0.6" stroke-width="1.4"/>
          <text x="185" y="59" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="600">Conntrack</text>
          <text x="185" y="75" text-anchor="middle" fill="currentColor" opacity="0.65" font-size="10">狀態追蹤</text>

          <rect x="256" y="30" width="128" height="64" rx="7" fill="currentColor" fill-opacity="0.06" stroke="#d97757" stroke-width="1.8"/>
          <text x="320" y="55" text-anchor="middle" fill="#d97757" font-size="11.5" font-weight="700">Mangle prerouting</text>
          <text x="320" y="72" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="9.5">UDP + DSCP 46 →</text>
          <text x="320" y="85" text-anchor="middle" fill="#d97757" font-size="9.5">action=route</text>

          <rect x="408" y="36" width="106" height="52" rx="7" fill="none" stroke="currentColor" stroke-opacity="0.6" stroke-width="1.4"/>
          <text x="461" y="59" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="600">DST-NAT</text>
          <text x="461" y="75" text-anchor="middle" fill="currentColor" opacity="0.65" font-size="10">目的轉換</text>

          <rect x="536" y="36" width="124" height="52" rx="7" fill="none" stroke="currentColor" stroke-opacity="0.6" stroke-width="1.4"/>
          <text x="598" y="59" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="600">Routing Decision</text>
          <text x="598" y="75" text-anchor="middle" fill="currentColor" opacity="0.65" font-size="10">/ip/route 看起來正常</text>

          <!-- Side hijack -->
          <rect x="236" y="138" width="168" height="56" rx="8" fill="none" stroke="#d97757" stroke-width="1.6" stroke-dasharray="5 3"/>
          <text x="320" y="162" text-anchor="middle" fill="#d97757" font-size="12" font-weight="700">旁路出口 198.51.100.42</text>
          <text x="320" y="180" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="10">passthrough=no 提前截走</text>

          <!-- Router self output -->
          <rect x="470" y="138" width="190" height="56" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.55" stroke-width="1.4" stroke-dasharray="4 3"/>
          <text x="565" y="162" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="600">Local Process → Output</text>
          <text x="565" y="180" text-anchor="middle" fill="currentColor" opacity="0.65" font-size="10">不經 prerouting（接續第 5 回）</text>

          <line x1="114" y1="62" x2="136" y2="62" stroke="currentColor" stroke-opacity="0.75" stroke-width="1.5" marker-end="url(#arr4)"/>
          <line x1="234" y1="62" x2="256" y2="62" stroke="currentColor" stroke-opacity="0.75" stroke-width="1.5" marker-end="url(#arr4)"/>
          <line x1="384" y1="62" x2="408" y2="62" stroke="currentColor" stroke-opacity="0.75" stroke-width="1.5" marker-end="url(#arr4)"/>
          <line x1="514" y1="62" x2="536" y2="62" stroke="currentColor" stroke-opacity="0.75" stroke-width="1.5" marker-end="url(#arr4)"/>
          <line x1="320" y1="94" x2="320" y2="138" stroke="#d97757" stroke-width="1.8" stroke-dasharray="5 3" marker-end="url(#arr4)"/>
        </svg>
        <div class="topo-caption">圖 4-1：<code>action=route</code> 在 Routing Decision 之前搶先將特定 UDP 封包導向旁路閘道，讓常規路由表完全無異樣。</div>
      </div>
    </div>

    <div class="note-section">
      <h4>機房實況彩蛋</h4>
      <p>資深 MikroTik 工程師常說：「看不懂 RouterOS 防火牆，多半是因為沒把 Packet Flow Diagram 貼在螢幕旁邊。」官方完整互動圖表可參考 <code>https://manual.mikrotik.com/docs/firewall/packet-flow</code>。</p>
    </div>
  `
};
