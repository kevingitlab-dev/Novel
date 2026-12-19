window.NOVEL_CHAPTERS[6] = {
  num: 6,
  timeline: "2026 年 12 月 20 日 · 02:15 · 內湖維運中心 · 管理網段清查",
  wordCount: "900",
  readMinutes: "4",
  html: `
<p>凌晨兩點一刻，玻璃白板已經被陳柏衡擦掉一半，重新畫成三層垂直並排的通道。最上面標著 <code>VLAN 10（一般業務）</code>，中間是 <code>VLAN 20（內部稽核）</code>，最底下用黑筆狠狠框了兩道粗線：<code>VLAN 99（設備管理）</code>。</p>

<p>「先把電梯想簡單一點。」陳柏衡剛喝掉半罐溫熱的黑咖啡，指尖在玻璃上點出三個樓層，「我們機房只拉了一條主幹光纖 <code>sfp-sfpplus1</code>，不可能每個部門都重拉一條線。所以交換器會在封包頭上貼一張叫 <strong>VLAN Tag</strong> 的貼紙——貼 10 號的進十樓業務辦公室，貼 99 號的才能停在地下室核心機房。」</p>

<p>林予彤抱著筆電坐在他對面，螢幕同步連著阿凱剛從南港轉接點撈回來的唯讀匯出檔。「所以 <code>eoip-diag07</code> 根本沒被寫在 <code>VLAN 99</code> 的 <code>tagged</code> 名單裡，卻自己出現在 <code>current-tagged</code>？」</p>

<p>「對。就像一個沒拿到機房刷卡權限的外包人員，你查門禁白名單沒看到他的名字，可是電梯監視器卻拍到他每天凌晨搭著 99 號專屬電梯上下樓。」</p>

<p>阿凱把椅子拉過來，嘴裡咬著一根沒點燃的牙籤——他夜班想抽菸又不准出大樓時的習慣——指著 <code>NEI-EDGE-07</code> 剛展開的橋接埠清單：</p>

<div class="cli-block"><span class="log-meta">[admin@NEI-EDGE-07] &gt; /interface/bridge/print detail where name=br-core</span> 0 R name="br-core" vlan-filtering=yes ether-type=0x8100 pvid=1
     frame-types=admit-all ingress-filtering=no

[admin@NEI-EDGE-07] &gt; /interface/bridge/port/print where bridge=br-core and interface=eoip-diag07
 9   interface=eoip-diag07 bridge=br-core pvid=99 horizon=1
     frame-types=admit-all ingress-filtering=no</div>

<p>「抓到了。」阿凱低聲罵了一句，「<code>ingress-filtering=no</code>，再加上 <code>frame-types=admit-all</code>，還有 <code>pvid=99</code>。」</p>

<p>林予彤立刻在筆記本上把三個參數圈成三角形：「等等，我知道 <code>pvid=99</code> 是什麼——如果有封包光著身子沒貼標籤跑進 <code>eoip-diag07</code>，橋接會好心地幫它貼上 <code>99</code> 號？」</p>

<p>「完全正確。」陳柏衡點頭，「原本 <code>/interface/bridge/vlan</code> 的靜態表格只准 <code>ether1</code>、<code>sfp-sfpplus1</code> 和 <code>ether5</code> 帶 <code>99</code> 號進來。可是一旦對方在隧道埠設了 <code>pvid=99</code>，再加上沒有開 <code>ingress-filtering=yes</code>（進站標籤檢查），<code>RouterOS</code> 就會把它動態加進 <code>current-untagged</code> 或透過 VLAN 雙向學習扯進 <code>VLAN 99</code> 廣播域。換句話說，遠在 <code>198.51.100.42</code> 的那個人，早就透過這條縫隙跟我們全館所有交換器的管理介面坐在同一個房間裡了。」</p>

<p>阿凱翻開南港轉接點（<code>NKG-AGG-03</code>）的對照檔，眉心越鎖越緊：「南港也有一模一樣的東西，只是名字不叫 <code>eoip-diag07</code>，叫 <code>eoip-sync03</code>。<code>VLAN 99</code> 同樣多出一筆不在變更單上的 <code>current-tagged</code>。柏衡，這已經不是什麼單一機房漏洞，這是有人沿著我們的管理 VLAN 在橫向鋪地毯。」</p>

<p>會議室裡短暫安靜下來。空調出風口低低吹著，予彤低頭望著筆記本上那兩行並排的字：<code>NEI-EDGE-07 / eoip-diag07</code>、<code>NKG-AGG-03 / eoip-sync03</code>，忽然想起白天組長黃振豪那句「舊專案遺留一堆別小題大作」，忍不住冷笑了一下。</p>

<p>「你如果把這些截圖丟到黃組長桌上，他這次應該不會再說月報比較急了吧？」</p>

<p>「他不會，蘇副理也不會。」陳柏衡卻沒有露出半點放鬆的神色，視線仍然停在南港轉接點的另一張報表上，「問題是，我們早上送出一份標準的安全稽核封包去測 <code>VLAN 99</code> 的日誌伺服器連線，結果你有沒有注意到——南港送往內湖 SIEM 的稽核流量，從昨晚十一點開始就一直是零？」</p>

<p>阿凱愣了一下：「斷線了？不可能啊，我們剛才還連得進南港。」</p>

<p>「能連得進，不代表它的稽核信件寄得出來。」陳柏衡把游標滑到南港站點的 <code>/ip/route</code> 分頁，淡淡吐出一句：「有人給稽核伺服器單獨開了一條有去無回的路。」</p>

<p>在 <code>NKG-AGG-03</code> 的動態與靜態路由表裡，正安安靜靜躺著一條距離比預設路由更短、遮罩更精準、沒有任何註解的黑洞。</p>
  `,
  noteHtml: `
    <div class="note-section">
      <h4>給一般讀者｜一分鐘生活比喻</h4>
      <p><strong>VLAN</strong> 像是同一棟大樓的共用電梯，靠門禁卡的顏色（Tag）決定你能到幾樓。<strong>管理 VLAN 99</strong> 是直通中控室的樓層。一旦有人忘了在入口開啟「進站檢查（<code>ingress-filtering=yes</code>）」，又允許沒貼貼紙的封包硬闖進來（<code>admit-all</code>＋<code>pvid=99</code>），對方就等於直接拿著萬能卡混進了中控電梯。</p>
    </div>
    <div class="note-section">
      <h4>給網路工程師｜本回關鍵 CLI 與防禦重點</h4>
      <div class="note-cli"># 稽核 Bridge VLAN Filtering 是否過度寬鬆
/interface/bridge/print detail
/interface/bridge/port/print detail where bridge=br-core
/interface/bridge/vlan/print detail where bridge=br-core

# 收斂示範：Trunk 埠僅接受 Tagged 並啟用進站過濾
/interface/bridge/port set [find interface=sfp-sfpplus1] \
  frame-types=admit-only-vlan-tagged ingress-filtering=yes</div>
      <p><strong>核心要訣：</strong>在 RouterOS v7 中務必同時確認靜態 <code>tagged/untagged</code> 與動態產生的 <code>current-tagged/current-untagged</code>，以及每個 Bridge Port 的 <code>pvid</code>、<code>frame-types</code> 與 <code>ingress-filtering</code>；尤其要小心把未核准的隧道介面塞進核心 Bridge。</p>
    </div>
    <div class="note-section">
      <h4>本回小拓撲圖｜VLAN 99 管理電梯交會點</h4>
      <div class="topo-wrap">
        <svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="VLAN 99 被異常隧道透傳示意圖">
          <defs><marker id="arr6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" opacity="0.75"/></marker></defs>
          <rect x="24" y="30" width="160" height="52" rx="7" fill="none" stroke="currentColor" stroke-opacity="0.55"/>
          <text x="104" y="53" text-anchor="middle" fill="currentColor" font-size="12" font-weight="600">VLAN 10 業務</text>
          <text x="104" y="70" text-anchor="middle" fill="currentColor" opacity="0.65" font-size="10">正常隔離區段</text>
          <rect x="24" y="102" width="160" height="52" rx="7" fill="none" stroke="#d97757" stroke-width="1.6"/>
          <text x="104" y="125" text-anchor="middle" fill="#d97757" font-size="12" font-weight="700">eoip-diag07 / sync03</text>
          <text x="104" y="142" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="10">pvid=99 · admit-all</text>
          <rect x="256" y="30" width="176" height="124" rx="10" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-opacity="0.8" stroke-width="1.7"/>
          <text x="344" y="64" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">br-core</text>
          <text x="344" y="88" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="10.5">ingress-filtering=no</text>
          <rect x="276" y="104" width="136" height="34" rx="5" fill="none" stroke="#d97757" stroke-dasharray="4 3"/>
          <text x="344" y="125" text-anchor="middle" fill="#d97757" font-size="11">VLAN 99 管理域</text>
          <rect x="498" y="62" width="158" height="62" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.5"/>
          <text x="577" y="89" text-anchor="middle" fill="currentColor" font-size="12" font-weight="600">全台管理介面</text>
          <text x="577" y="108" text-anchor="middle" fill="currentColor" opacity="0.68" font-size="10">遭受橫向接觸風險</text>
          <line x1="184" y1="56" x2="256" y2="56" stroke="currentColor" stroke-opacity="0.65" stroke-width="1.4" marker-end="url(#arr6)"/>
          <line x1="184" y1="128" x2="276" y2="122" stroke="#d97757" stroke-width="1.8" stroke-dasharray="5 3" marker-end="url(#arr6)"/>
          <line x1="432" y1="118" x2="498" y2="95" stroke="#d97757" stroke-width="1.6" stroke-dasharray="5 3" marker-end="url(#arr6)"/>
        </svg>
        <div class="topo-caption">圖 6-1：缺少 <code>ingress-filtering=yes</code> 與寬鬆的 <code>pvid</code> 讓隧道封包無聲交會於管理 VLAN 99。</div>
      </div>
    </div>
    <div class="note-section">
      <h4>機房實況彩蛋</h4>
      <p>很多工程師開了 <code>vlan-filtering=yes</code> 就以為高枕無憂，其實「沒開 <code>ingress-filtering=yes</code>」和「把預設 <code>frame-types=admit-all</code> 忘在 Trunk 埠上」才是二層網段裡最常見的無聲破口。</p>
    </div>
  `
};
