window.NOVEL_CHAPTERS[7] = {
  num: 7,
  timeline: "2026 年 12 月 20 日 · 03:40 · 南港轉接點（遠端排查）",
  wordCount: "1,000",
  readMinutes: "4",
  html: `
<p>南港轉接點的主力機是一台 <code>CCR2004-16G-2S+</code>，平常扛著大台北東區十幾個公家與金融接入點。陳柏衡敲下 <code>/ip/route/print detail where dst-address~"10.10.251"</code>，只花了半秒鐘就找到了那個讓稽核封包蒸發的洞。</p>

<div class="cli-block"><span class="log-meta">[admin@NKG-AGG-03] &gt; /ip/route/print detail where dst-address~"10.10.251"</span>Flags: D - dynamic; X - disabled; A - active; s - static; b - blackhole
 0  As  dst-address=10.10.251.0/24 gateway=10.10.0.1 distance=1
 1  Asb dst-address=10.10.251.40/32 routing-table=main distance=1
        blackhole=yes suppress-hw-offload=no</div>

<p>林予彤盯著第 1 行後面那個小小的字母 <code>b</code>，還有 <code>10.10.251.40/32</code>——她認得那個 IP，正是內湖總部負責保存稽核軌跡的 SIEM 收集器。</p>

<p>「這叫最長前綴匹配（Longest Prefix Match）。」陳柏衡沒有等她發問，順手在紙杯墊背面寫了兩個數字：<code>/24</code> 跟 <code>/32</code>。「郵差查地址的時候，不會先聽大範圍的路標；只要有一個寫得更細的門牌號直接寫到門牌幾號（<code>/32</code>），它就永遠優先照著最細的那條走。」</p>

<p>「可是它的目的地是 <code>blackhole=yes</code>？」予彤眉頭緊皺，「黑洞？連退信都沒有？」</p>

<p>「對。一般路由找不到路，還會回一封『查無此人』的 ICMP 錯誤通知給寄件人，監控螢幕馬上就會跳警告。可是 <strong>Null Route（黑洞路由）</strong>就像把一個沒有出口的垃圾桶直接擺在門口——所有寄去稽核伺服器 <code>10.10.251.40</code> 的封包，進來就直接靜音吞掉。寄的人以為送出去了，等的人以為南港今天很乖、沒什麼異常事件。」</p>

<p>阿凱站在他後面，越看越火大：「難怪我剛才看南港的告警平台一整晚一片祥和！它不是沒事，是它根本把寄給警察局的信全都丟進碎紙機了！」</p>

<p>「而且你想想看它最狡猾的地方。」陳柏衡把 <code>/ip/route/print where !dynamic</code> 全量印出來，一共才二十幾條靜態路由。平常值班人員掃一眼，目光都盯著預設路由 <code>0.0.0.0/0</code> 跟主要業務網段，很少有人會逐條檢查一條無聲無息、連 Gateway 欄位都空白的 <code>/32 blackhole</code>。</p>

<p>「等等，我們總部監控這台南港機器，還是能用 SSH 連進來對吧？」予彤忽然問。</p>

<p>「能。因為 SSH 回應走的是 <code>10.10.250.14</code>，落在正常的 <code>/24</code> 範圍裡；只有專程送往稽核主機 <code>10.10.251.40</code> 的資料，剛好精準踩進那個 <code>/32</code> 黑洞。」</p>

<p>陳柏衡這時想起另一件事。他把內湖七號站與桃園外圍備援站的唯讀快照並列拉開，用同一條篩選指令檢視所有 <code>blackhole</code> 路由。果然，內湖沒有這條——因為陳柏衡平常就坐在內湖主機房，太明顯的缺口很快會被發現；南港與桃園這兩座分站，則各自躺著一條一模一樣的 <code>10.10.251.40/32 blackhole</code>。</p>

<p>「這傢伙對我們的維運習慣摸得透徹啊。」阿凱咂嘴，「知道哪邊查得緊、哪邊只看綠燈。」</p>

<p>凌晨四點十分，蘇志偉提前進辦公室前傳了一封簡訊到群組：<em>「柏衡，我七點半進公司，八點準時在三樓小會議室碰面。記得帶北區 24 站數字。」</em></p>

<p>陳柏衡回了一個「收到」，沒有先急著刪除南港那條黑洞路由——既然 <code>sync-fallback</code> 會監控連通性，在還沒摸清整條暗線之前，他選擇只先用 <code>/tool/sniffer</code> 的記憶體快取記下究竟有哪些資料正被默默吞進 <code>blackhole</code>。沒想到剛抓不到二十秒，另一條異常卻搶先在桃園外圍備援站的鏈路狀態欄裡亮了起來。</p>

<p>阿凱指著螢幕上跳出來的灰色驚嘆號：「奇怪，桃園那條跨機房專線，不是有開 <strong>MACsec</strong> 實體層加密嗎？怎麼剛才抓到的流量統計裡，明碼封包居然跟密文幾乎一樣多？」</p>

<p>林予彤眨眨眼：「什麼是 MACsec？」</p>

<p>「簡單說，就是在網路線這一層就先把信裝進鐵盒上鎖，就算有人剪開電線偷聽也看不懂。」陳柏衡盯著桃園備援站那條看似銅牆鐵壁的設定檔，緩緩補了一句，「……前提是，那把鎖的鑰匙不是用大家都能猜到的生日做的。」</p>
  `,
  noteHtml: `
    <div class="note-section">
      <h4>給一般讀者｜一分鐘生活比喻</h4>
      <p><strong>Blackhole Route（黑洞路由／Null Route）</strong>就像在郵局分揀台旁放了一個沒有底的碎紙桶，上面精準貼著「寄給稽核組專用（<code>/32</code>）」。其他一般信件照樣準時送達，唯獨要通報異常的掛號信全被悄悄吞掉，連退信通知都不會寄出來。</p>
    </div>
    <div class="note-section">
      <h4>給網路工程師｜本回關鍵 CLI 與原理解析</h4>
      <div class="note-cli"># RouterOS v7 盤點所有黑洞路由（flags: b - blackhole）
/ip/route/print detail where blackhole
/ip/route/print detail where !dynamic and blackhole=yes

# 注意：v6 的 type=blackhole 在 v7 已改寫為獨立屬性 blackhole=yes
/ip/route/add dst-address=10.10.251.40/32 blackhole=yes</div>
      <p><strong>防禦要點：</strong>正常網路會用 BGP Blackhole 路由做 DDoS 丟棄，因此 <code>blackhole=yes</code> 本身並非惡意特徵；但稽核時務必比對所有 <code>/32</code> 精準靜態黑洞是否指向內部 SIEM、Syslog、NTP 或備份主機。</p>
    </div>
    <div class="note-section">
      <h4>本回小拓撲圖｜最長前綴匹配（/32 vs /24）黑洞劫持</h4>
      <div class="topo-wrap">
        <svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Static Route /32 Blackhole 吞沒稽核流量示意圖">
          <defs><marker id="arr7" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" opacity="0.75"/></marker></defs>
          <rect x="24" y="58" width="160" height="68" rx="8" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.75" stroke-width="1.6"/>
          <text x="104" y="88" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">NKG-AGG-03</text>
          <text x="104" y="108" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="10.5">CCR2004-16G-2S+</text>
          <rect x="256" y="24" width="194" height="58" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.55"/>
          <text x="353" y="49" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="600">10.10.251.0/24 → 正常轉發</text>
          <text x="353" y="68" text-anchor="middle" fill="currentColor" opacity="0.65" font-size="10">其他監控主機仍綠燈</text>
          <rect x="256" y="104" width="194" height="58" rx="8" fill="none" stroke="#d97757" stroke-width="1.8" stroke-dasharray="5 3"/>
          <text x="353" y="129" text-anchor="middle" fill="#d97757" font-size="11.5" font-weight="700">10.10.251.40/32 → Blackhole</text>
          <text x="353" y="148" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="10">最長前綴優先吞掉 SIEM 稽核</text>
          <rect x="510" y="24" width="146" height="58" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.55"/>
          <text x="583" y="51" text-anchor="middle" fill="currentColor" font-size="12" font-weight="600">內部管理區</text>
          <text x="583" y="69" text-anchor="middle" fill="currentColor" opacity="0.65" font-size="10">SSH / 狀態正常</text>
          <rect x="510" y="104" width="146" height="58" rx="8" fill="none" stroke="#d97757" stroke-width="1.6"/>
          <text x="583" y="131" text-anchor="middle" fill="#d97757" font-size="12" font-weight="700">∅ 靜默丟棄</text>
          <text x="583" y="149" text-anchor="middle" fill="currentColor" opacity="0.65" font-size="10">無 ICMP 退信警告</text>
          <line x1="184" y1="80" x2="256" y2="53" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.5" marker-end="url(#arr7)"/>
          <line x1="184" y1="104" x2="256" y2="133" stroke="#d97757" stroke-width="1.8" marker-end="url(#arr7)"/>
          <line x1="450" y1="53" x2="510" y2="53" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.5" marker-end="url(#arr7)"/>
          <line x1="450" y1="133" x2="510" y2="133" stroke="#d97757" stroke-width="1.8" stroke-dasharray="5 3" marker-end="url(#arr7)"/>
        </svg>
        <div class="topo-caption">圖 7-1：<code>/32</code> 黑洞路由優先度高於 <code>/24</code>，精準蒸發稽核伺服器流量而不影響管理連線。</div>
      </div>
    </div>
    <div class="note-section">
      <h4>機房實況彩蛋</h4>
      <p>從 RouterOS v6 升級到 v7 後，<code>type=blackhole</code> 語法已被獨立屬性 <code>blackhole=yes</code> 取代；許多舊監控腳本只搜尋舊關鍵字 <code>type=blackhole</code>，結果完全漏掉 v7 新增的黑洞陷阱。</p>
    </div>
  `
};
