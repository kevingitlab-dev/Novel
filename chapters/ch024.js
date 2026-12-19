window.NOVEL_CHAPTERS[24] = {
  num: 24,
  timeline: "2026 年 12 月 21 日 · 15:20 · 內湖維運中心 · 網段擴張與最後一塊拼圖",
  wordCount: "800",
  readMinutes: "4",
  html: `
<p>門禁紀錄調出來的速度比預想中快——B2 弱電間過去兩週只有一次外部弱電保養刷卡，用的是已經註銷半年的舊廠商臨時卡；蘇志偉看過那份監視畫面截圖後沉默了很久，只低聲說了一句「先交給總務與內政警政聯繫窗口備查」，隨即把專案稽核的覆蓋範圍一口氣拉大到了全台。</p>

<p>下午三點二十分，隨著中區與南區數十座分站的唯讀設定快照陸續回傳到內湖分析台，陳柏衡在原本的檢查清單末尾補上了最後一項很容易被忽視的欄位：<strong><code>/ip/pool</code> 與 DHCP 租約範圍</strong>。</p>

<div class="cli-block"><span class="log-meta">[admin@TCH-EDGE-11] &gt; /ip/pool/print</span> #  NAME           RANGES
 0  pool-ops       10.10.10.100-10.10.10.254,10.10.11.200-10.10.11.250

[admin@TCH-EDGE-11] &gt; /ip/firewall/address-list/print where list=TRUSTED-INTERNAL
 0  list=TRUSTED-INTERNAL address=10.10.8.0/22</div>

<p>林予彤把這兩行並排放在筆記本上，眼睛很快睜圓：「等一下！原本核准的 <code>pool-ops</code> 只有 <code>10.10.10.100–254</code> 這一小段對吧？現在卻被往外接了一段 <code>10.10.11.200–250</code>！」</p>

<p>「然後你再看下面那條白名單。」陳柏衡指著 <code>10.10.8.0/22</code>，「寫防火牆的人為了圖省事，沒一個網段一個網段寫，直接開了一個超寬的 <code>/22</code>（涵蓋 <code>10.10.8.x</code> 到 <code>10.10.11.x</code>）。原本沒用到的 <code>10.10.11.200–250</code> 就剛好躲在這把大傘底下！」</p>

<p>「所以只要有未知設備默默拿到這段擴張出來的 IP，防火牆會直接把它當成『自己人』？」予彤壓低了聲音。</p>

<p>「甚至連我們自己的監控圖都不會特別覺得怪——因為大家看到 <code>10.10.11.x</code>，只會以為那是隔壁部門新擴充的電腦。」阿凱在一旁打開台中十一號站的租約紀錄（<code>/ip/dhcp-server/lease/print</code>），果然看到五筆註解空白、租期卻設成十天的靜態假面孔，主機名稱分別偽裝成 <code>HP-PRINTER-04</code>、<code>AP-HALL-2F</code>。</p>

<p>「印表機？二樓無線基地台？」阿凱冷笑，「台中十一號站根本只是一間無人機房，連二樓都沒有！」</p>

<p>陳柏衡沒有笑。他站起身，接過林予彤手裡那支黑筆與紅筆，緩緩走向大廳側面那整面還沒被擦乾淨的透明玻璃牆。</p>

<p>過去七十二小時裡找到的所有碎片，終於在這一刻不再是一條條孤立的異常：內湖七號站、南港轉接點、桃園外圍備援站、台中十一號站，還有剛剛才回傳紅燈的高雄港區中繼站。</p>

<p>「予彤，」陳柏衡回過頭，看著她抱著那本已經快寫滿前半本的點陣筆記本，「去拿一條藍色和一條紅色的磁鐵膠帶，再幫我把全台所有亮暗紅跟琥珀燈的站點清單印出來。」</p>

<p>林予彤立刻點頭，轉身小跑去文具櫃。阿凱則默默拉起椅背上的抓絨背心，望著陳柏衡在玻璃牆中央先畫下第一個大圈，低聲說：「柏衡……我們現在要畫的，恐怕不只是一張問題清單了吧。」</p>

<p>「嗯。」陳柏衡拿起藍筆，在台灣地圖的輪廓上先點出了北、桃、中、南四個座標，「我要看看，這張藏在我們腳底下的『影子網路』，到底想長成什麼樣子。」</p>
  `,
  noteHtml: `
    <div class="note-section">
      <h4>給一般讀者｜一分鐘生活比喻</h4>
      <p><strong>IP Pool 靜態擴張＋過寬白名單</strong>，就像警衛原本說好「只發放 100 號到 254 號的訪客證」，但大樓門禁卻懶得細分，直接設定「8 樓到 11 樓全部免檢通行」。結果有人偷偷印了一批沒登記的「11 樓 200 號」識別證，拿著它就直接大搖大擺走進核心區域了。</p>
    </div>
    <div class="note-section">
      <h4>給網路工程師｜本回關鍵 CLI 與原理解析</h4>
      <div class="note-cli"># 稽核 DHCP 位址池範圍是否遭擅自延伸
/ip/pool/print
/ip/dhcp-server/lease/print where comment=""

# 檢查過度寬鬆的 Firewall address-list 網段涵蓋範圍
/ip/firewall/address-list/print where list=TRUSTED-INTERNAL</div>
      <p><strong>最小權限原則：</strong>防火牆白名單（Address List）切忌為了省事使用涵蓋大量未用 IP 的超網（如 <code>/22</code>）；任何未指派的空隙都可能被靜態擴張或暗置設備寄生取得核心存取權。</p>
    </div>
    <div class="note-section">
      <h4>本回小拓撲圖｜IP Pool 寄生於過寬白名單</h4>
      <div class="topo-wrap">
        <svg viewBox="0 0 680 175" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="IP Pool 擴張並落入過寬 /22 白名單示意圖">
          <defs><marker id="arr24" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" opacity="0.75"/></marker></defs>
          <rect x="24" y="24" width="632" height="126" rx="12" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-opacity="0.55" stroke-dasharray="6 4" stroke-width="1.5"/>
          <text x="340" y="47" text-anchor="middle" fill="currentColor" opacity="0.82" font-size="11.5" font-weight="600">過寬白名單：TRUSTED-INTERNAL = 10.10.8.0/22（10.10.8.x – 10.10.11.x）</text>
          <rect x="52" y="66" width="248" height="62" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.5"/>
          <text x="176" y="92" text-anchor="middle" fill="currentColor" font-size="12" font-weight="600">原合法位址池</text>
          <text x="176" y="112" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="10.5">10.10.10.100–254</text>
          <rect x="364" y="66" width="264" height="62" rx="8" fill="none" stroke="#d97757" stroke-width="1.8"/>
          <text x="496" y="92" text-anchor="middle" fill="#d97757" font-size="12" font-weight="700">私自延伸寄生段</text>
          <text x="496" y="112" text-anchor="middle" fill="currentColor" opacity="0.78" font-size="10.5">10.10.11.200–250（假冒印表機）</text>
          <line x1="300" y1="97" x2="364" y2="97" stroke="#d97757" stroke-width="1.8" stroke-dasharray="5 3" marker-end="url(#arr24)"/>
        </svg>
        <div class="topo-caption">圖 24-1：私自追加的 Pool 網段恰巧落入既有 <code>/22</code> 白名單傘下，令不明設備直接擁有內網核心信任身分。</div>
      </div>
    </div>
    <div class="note-section">
      <h4>機房實況彩蛋</h4>
      <p>排查 DHCP 租約時，「Host Name」完全可以被用戶端自行偽造——看到叫 <code>HP-PRINTER</code> 或 <code>CAMERA-01</code> 卻沒核對實體 OUI 與 MAC 資產清冊，是許多內網滲透能潛伏數月的關鍵。</p>
    </div>
  `
};
