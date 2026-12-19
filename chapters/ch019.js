window.NOVEL_CHAPTERS[19] = {
  num: 19,
  timeline: "2026 年 12 月 20 日 · 17:40 · 內湖維運中心 · RAW 表隱形隧道",
  wordCount: "700",
  readMinutes: "4",
  html: `
<p>回到內湖時已經將近傍晚五點四十，阿凱在控制台前把兩面副螢幕全開成了終端機視窗，螢幕藍光照得他眼白泛起幾條微紅的血絲。</p>

<p>「你們看這個。」他把剛才趁陳柏衡去南港時，進一步擴大掃描挖出來的東西推到中央，「我們以前查可疑連線，都習慣開 <code>/ip/firewall/connection/print</code> 看誰跟誰在講話對吧？結果剛才我在 <code>NEI-EDGE-07</code> 跟另外六座邊緣站裡，抓到這些。」</p>

<div class="cli-block"><span class="log-meta">[admin@NEI-EDGE-07] &gt; /ip/firewall/raw/print stats</span>Flags: X - disabled, I - invalid; D - dynamic
 0    ;;; bypass-telemetry
      chain=prerouting action=notrack protocol=udp dst-port=4500,51820
      dst-address=198.51.100.0/24 bytes=18492014 packets=138112

 1    chain=output action=notrack protocol=udp src-port=51820
      dst-address=198.51.100.0/24 bytes=9148204 packets=68211</div>

<p>林予彤站到陳柏衡旁邊，才剛把視線落到第一行，腦海裡立刻跳出昨晚白板上那張封包動線圖：「<strong>RAW 表格！</strong>它比 Conntrack（連線追蹤）還更前面！」</p>

<p>「記得很牢。」陳柏衡點頭，「我們昨天把機場畫出來了——第一道安檢門就是 <code>RAW</code>，第二道櫃台才是 <code>Connection Tracking</code>。只要在 RAW 裡寫下 <code>action=notrack</code>，等於給這批封包一張『免登記直通卡』。它完全不會出現在連線追蹤表裡，後面仰賴 <code>established / related</code> 判斷的狀態防火牆也幾乎看不到它的來龍去脈。」</p>

<p>「一千八百萬位元組？」予彤看清了 <code>bytes=18492014</code>，聲音壓低下來，「而且 <code>dst-port=51820</code>……那不是 <strong>WireGuard</strong> 的預設埠嗎？」</p>

<p>「沒錯。」陳柏衡把目光轉向阿凱，「查過 <code>/interface/wireguard/print</code> 了嗎？」</p>

<p>「查了，空空如也。」阿凱攤手，「內湖七號站根本沒開 WireGuard，這代表對方把這批流量偽裝成 51820，或者先替未來第二階段要搭起來的隧道提前預留了免登記車道。」</p>

<p>林予彤握緊筆，忽然覺得昨晚才開始覺得自己看懂一點的網路世界，原來下面還藏著一整座沒人點燈的地下室：「等一下……如果他現在就把 <code>RAW notrack</code> 寫進六座分站，還順手把 <code>4500</code>（IPsec NAT-T）跟 <code>51820</code>（WireGuard）都開好了，代表他後面還打算建一張更大的網？」</p>

<p>「卷二恐怕才真的是他的主場。」陳柏衡低聲自言自語似的說了一句，隨即把視線拉回現實螢幕，「別忘記 <code>notrack</code> 也不全是壞事——大型核心路由器有時會拿它幫高流量 DNS 或信任專線省 CPU，所以平常才沒人一看到 <code>notrack</code> 就拉警報。偏偏這兩條的目的地是陌生的 <code>198.51.100.0/24</code>。」</p>

<p>就在此時，阿凱監控牆角落一座位於新北市郊的戶外邊緣箱——型號是帶 PoE-Out 供電功能的 <code>RB5009UPr+S+IN</code>——突然跳成刺眼的灰色 <code>DOWN</code>，十秒後又自己亮回綠色，接著隔二十秒再滅一次。</p>

<p>「誰在拔插它的電源？」阿凱猛地站直身子。</p>

<p>陳柏衡調出那台戶外箱的日誌，看到一行簡短得令人發毛的紀錄：<code>poe-out ether3 power-cycle</code>。</p>

<p>有人正在用遠端腳本，替整座戶外接入點「反覆拉總電閘」。</p>
  `,
  noteHtml: `
    <div class="note-section">
      <h4>給一般讀者｜一分鐘生活比喻</h4>
      <p><strong>Firewall RAW 與 <code>notrack</code></strong> 就像大樓在訪客登記櫃台（Connection Tracking）前面先開了一道 VIP 小門。只要拿到 <code>notrack</code> 通行條的人，完全不必簽名、也不會出現在今天的訪客總表裡，警衛就算盯著名單查一整晚，也會以為大樓裡空無一人。</p>
    </div>
    <div class="note-section">
      <h4>給網路工程師｜本回關鍵 CLI 與原理解析</h4>
      <div class="note-cli"># 稽核 RAW 表格中所有未經核准的 notrack 豁免規則
/ip/firewall/raw/print stats
/ip/firewall/raw/print detail where action=notrack

# 注意：經過 notrack 的封包在後續 filter/mangle 中狀態會標示為 untracked
# 若無明確對應規則，某些依賴 established/related 的防線將視而不見</div>
      <p><strong>攻防雙面刃：</strong><code>/ip/firewall/raw</code> 原本是 MTCSE 推薦用來抵禦 SYN Flood（直接在進入 Conntrack 前 <code>drop</code> 掉惡意流量，避免連線表爆滿）的高效利器；但若被植入 <code>notrack</code> 搭配寬鬆目的地，反而成為極隱蔽的免檢通道。</p>
    </div>
    <div class="note-section">
      <h4>本回小拓撲圖｜RAW notrack 繞過狀態連線追蹤</h4>
      <div class="topo-wrap">
        <svg viewBox="0 0 680 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="RAW notrack 繞過 Connection Tracking 示意圖">
          <defs><marker id="arr19" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" opacity="0.75"/></marker></defs>
          <rect x="24" y="54" width="150" height="72" rx="8" fill="none" stroke="#d97757" stroke-width="1.6"/>
          <text x="99" y="84" text-anchor="middle" fill="#d97757" font-size="12" font-weight="700">UDP 4500 / 51820</text>
          <text x="99" y="106" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="10">目標 198.51.100.0/24</text>
          <rect x="234" y="30" width="156" height="62" rx="8" fill="currentColor" fill-opacity="0.06" stroke="#d97757" stroke-width="1.8"/>
          <text x="312" y="56" text-anchor="middle" fill="#d97757" font-size="12" font-weight="700">RAW prerouting</text>
          <text x="312" y="75" text-anchor="middle" fill="currentColor" opacity="0.78" font-size="10.5">action=notrack</text>
          <rect x="234" y="114" width="156" height="46" rx="7" fill="none" stroke="currentColor" stroke-opacity="0.45" stroke-dasharray="4 3"/>
          <text x="312" y="141" text-anchor="middle" fill="currentColor" opacity="0.55" font-size="10.5">Conntrack（被跳過！）</text>
          <rect x="466" y="30" width="190" height="130" rx="10" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.5"/>
          <text x="561" y="64" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="700">連線追蹤表視野</text>
          <text x="561" y="92" text-anchor="middle" fill="#d97757" font-size="11">狀態：untracked</text>
          <text x="561" y="116" text-anchor="middle" fill="currentColor" opacity="0.68" font-size="10">看不見連線建立與位元組</text>
          <text x="561" y="138" text-anchor="middle" fill="currentColor" opacity="0.6" font-size="9.5">預留卷二 WireGuard 通道</text>
          <line x1="174" y1="78" x2="234" y2="61" stroke="#d97757" stroke-width="1.8" marker-end="url(#arr19)"/>
          <line x1="390" y1="61" x2="466" y2="61" stroke="#d97757" stroke-width="1.8" stroke-dasharray="5 3" marker-end="url(#arr19)"/>
        </svg>
        <div class="topo-caption">圖 19-1：<code>RAW notrack</code> 讓指定加密埠直接繞過連線追蹤，於 <code>/ip/firewall/connection</code> 中完全隱形。</div>
      </div>
    </div>
    <div class="note-section">
      <h4>機房實況彩蛋</h4>
      <p>許多資安人員排查事故時只盯著 <code>/ip/firewall/filter</code> 與連線表，忘記了 <code>/ip/firewall/raw</code> 排在更前面；檢查清單上務必把 RAW 表獨立列為必看項目。</p>
    </div>
  `
};
