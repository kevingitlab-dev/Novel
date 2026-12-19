(function () {
  const C = window.NOVEL_CHAPTERS;

  C[26] = {
    num: 26,
    timeline: "2026 年 12 月 22 日 · 22:45 · 內湖維運中心 · 偽裝出口追蹤",
    wordCount: "300",
    readMinutes: "2",
    html: `
<p>第一筆 <code>udp/51820</code> 握手訊號亮起不到五分鐘，內湖與高雄之間的監視窗就多出了一條極細、卻穩定得讓人發涼的出口曲線。怪的是，這條流量在核心防火牆的統計圖裡並沒掛在 <code>51820</code> 上，反而披著一層再普通不過的外衣——像每個人每天滑手機都在用的網頁加密流量。</p>

<div class="cli-block"><span class="log-meta">[admin@KHH-PORT-02] &gt; /ip/firewall/mangle/print where comment~"http-pbr"</span> 3  ;;; http-pbr-ext
    chain=prerouting action=mark-routing new-routing-mark=wan-alt
    protocol=udp dst-port=51820 passthrough=no

[admin@KHH-PORT-02] &gt; /routing/table/print where name=wan-alt
 0  name="wan-alt" fib</div>

<p>林予彤盯著 <code>new-routing-mark=wan-alt</code>，很快接上卷一白板學到的概念：「這叫<strong>策略路由（Policy-Based Routing）</strong>對吧？平常大家看目的地決定走哪條路，它卻看『是什麼種類的信封』決定走側門！」</p>

<p>「而且它先把這批加密 UDP 導去次要 ISP 的 <code>wan-alt</code> 出口，再在外層偽裝成普通的 HTTP/QUIC 連線特徵。」陳柏衡點點頭，「就像把機密文件塞進印著超商網購標誌的紙箱裡，保全掃一眼以為只是普通包裹，直接放行出海。」</p>

<p>阿凱已經盯著高雄港區站的介面統計皺緊眉頭：「更詭異的是它的對端——這台 <code>KHH-PORT-02</code> 根本躲在 NAT 後面，沒有固定公網 IP，但它剛剛卻跟另一台同樣沒有公網 IP 的設備完成了 <strong>WireGuard</strong> 握手。」</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>生活比喻</h4><p><strong>策略路由偽裝</strong>就像公司規定「急件走快遞、一般件走平信」，結果有人把偷運出去的機密資料全貼上「普通網購退貨單」改走貨運後門，主大門的監控自然看不見異狀。</p></div>
      <div class="note-section"><h4>RouterOS v7 CLI</h4><div class="note-cli">/routing/table/add name=wan-alt fib
/ip/firewall/mangle/add chain=prerouting protocol=udp dst-port=51820 \
  action=mark-routing new-routing-mark=wan-alt passthrough=no</div><p>在 v7 中，自訂策略路由表必須於 <code>/routing/table</code> 明確加上 <code>fib</code> 參數後，才能被 <code>mark-routing</code> 與 <code>/ip/route</code> 參照。</p></div>
      <div class="note-section"><h4>拓撲示意</h4><div class="topo-wrap"><svg viewBox="0 0 640 130" xmlns="http://www.w3.org/2000/svg"><rect x="20" y="34" width="150" height="60" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.7"/><text x="95" y="61" text-anchor="middle" fill="currentColor" font-size="12">UDP 51820</text><text x="95" y="79" text-anchor="middle" fill="#d97757" font-size="10">Mangle mark-routing</text><rect x="245" y="34" width="150" height="60" rx="8" fill="none" stroke="#d97757" stroke-width="1.6"/><text x="320" y="61" text-anchor="middle" fill="#d97757" font-size="12" font-weight="700">routing-table: wan-alt</text><text x="320" y="79" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="10">避開主線路 DPI</text><rect x="470" y="34" width="150" height="60" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.7"/><text x="545" y="61" text-anchor="middle" fill="currentColor" font-size="12">次要 WAN 出口</text><text x="545" y="79" text-anchor="middle" fill="currentColor" opacity="0.68" font-size="10">偽裝普通外連</text><line x1="170" y1="64" x2="245" y2="64" stroke="#d97757" stroke-width="1.8"/><line x1="395" y1="64" x2="470" y2="64" stroke="#d97757" stroke-width="1.8" stroke-dasharray="5 3"/></svg><div class="topo-caption">圖 26-1：透過 <code>mark-routing</code> 將 WireGuard 流量導往次要出口避開主要稽核。</div></div></div>
    `
  };

  C[27] = {
    num: 27,
    timeline: "2026 年 12 月 22 日 · 23:20 · 高雄港區與內湖同步監看",
    wordCount: "300",
    readMinutes: "2",
    html: `
<p>「沒有固定公網 IP 的兩台機器，怎麼互相找到對方？」林予彤把 WireGuard 的 Peer 清單印出來，指尖停在空白的 <code>endpoint-address</code> 欄位上。</p>

<div class="cli-block"><span class="log-meta">[admin@KHH-PORT-02] &gt; /interface/wireguard/peers/print detail</span> 0  interface=wg-shadow public-key="a8K9•••/xQ2="
    endpoint-address="" endpoint-port=0
    current-endpoint-address=203.0.113.119 current-endpoint-port=51820
    allowed-address=10.250.0.0/16 last-handshake=18s
    persistent-keepalive=25s</div>

<p>「看 <code>last-handshake=18s</code>。」陳柏衡點出關鍵，「WireGuard 有一種特別聰明——被拿來當壞事時也特別難纏——的設計叫 <strong>Roaming（漫遊）</strong>。只要其中一方拿著合法私鑰主動敲門，就算它的地址天天在換，甚至沒有填寫靜態 <code>endpoint-address</code>，收信的那一方只要驗證金鑰正確，就會立刻記住對方剛剛從哪裡敲門，接著繼續往那裡回信。」</p>

<p>予彤秒懂：「就像兩個人約好暗號，只要我搬家之後主動傳一封有親筆簽名的明信片給你，你就知道我新家寄件地址寫在哪裡了！」</p>

<p>「沒錯。再配上 <code>persistent-keepalive=25s</code>，每二十五秒就輕敲一下維持 NAT 門口不關，我們連這隻幽靈什麼時候搬家的都來不及記下來。」阿凱立刻追查那個剛跳出來的 <code>203.0.113.119</code>，卻發現短短三分鐘後它已經換成另一組陌生動態位址。陳柏衡眯了眯眼：「他不是手動改 IP 的——他用了一套內建的免費追蹤導航：<code>/ip/cloud</code>。」</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>生活比喻</h4><p><strong>WireGuard 幽靈對等體</strong>就像沒有固定地址的聯絡人，靠著「親筆簽名暗號（公私鑰）」每 25 秒寄一張明信片（<code>keepalive</code>），對方一看簽名是真的，立刻更新通訊錄繼續回信。</p></div>
      <div class="note-section"><h4>RouterOS v7 CLI</h4><div class="note-cli">/interface/wireguard/peers/print detail
# 稽核重點：檢查未登記的 peer、異常寬廣的 allowed-address (如 0.0.0.0/0 或重疊網段)
# 註：NotebookLM 筆記提醒 WebFig 舊版曾有 Endpoint 顯示 bug，務必以 CLI 核對</div></div>
      <div class="note-section"><h4>拓撲示意</h4><div class="topo-wrap"><svg viewBox="0 0 640 130" xmlns="http://www.w3.org/2000/svg"><rect x="20" y="34" width="160" height="60" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.7"/><text x="100" y="60" text-anchor="middle" fill="currentColor" font-size="12">Peer A (無公網 IP)</text><text x="100" y="79" text-anchor="middle" fill="currentColor" opacity="0.65" font-size="10">keepalive=25s</text><rect x="240" y="34" width="160" height="60" rx="8" fill="none" stroke="#d97757" stroke-width="1.6" stroke-dasharray="5 3"/><text x="320" y="60" text-anchor="middle" fill="#d97757" font-size="12" font-weight="700">Roaming 握手</text><text x="320" y="79" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="10">last-handshake: 18s</text><rect x="460" y="34" width="160" height="60" rx="8" fill="none" stroke="#d97757" stroke-width="1.6"/><text x="540" y="60" text-anchor="middle" fill="#d97757" font-size="12">動態對端</text><text x="540" y="79" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="10">203.0.113.119</text><line x1="180" y1="64" x2="240" y2="64" stroke="#d97757" stroke-width="1.8"/><line x1="400" y1="64" x2="460" y2="64" stroke="#d97757" stroke-width="1.8"/></svg><div class="topo-caption">圖 27-1：WireGuard 憑公鑰漫遊與 keepalive，即使不設固定端點也能在 NAT 後維持握手。</div></div></div>
    `
  };

  C[28] = {
    num: 28,
    timeline: "2026 年 12 月 23 日 · 00:05 · 內湖維運中心 · DDNS 端點追跡",
    wordCount: "310",
    readMinutes: "2",
    html: `
<p>凌晨零點剛過，陳柏衡在系統裡翻出一段排程腳本，這才明白為什麼對方能一邊瘋狂換 IP、一邊像從沒搬過家似的維持連線——原來是 MikroTik 官方免費提供的 <strong><code>/ip/cloud</code>（DDNS）</strong> 功能被挪用成了暗網電話簿。</p>

<div class="cli-block"><span class="log-meta">[admin@KHH-PORT-02] &gt; /ip/cloud/print</span>       ddns-enabled: yes
  ddns-update-interval: 1m
        dns-name: h74k•••a19.sn.mynetname.net
  public-address: 198.51.100.77</div>

<p>「每台 MikroTik 出廠都附送一個獨一無二的門牌網址，叫 <code>序號.sn.mynetname.net</code>。」陳柏衡對著已經揉了兩次眼睛的予彤說，「平常這是給中小企業老闆不用買固定 IP 也能連回店裡看監視器的貼心功能；可是攻擊者只要記下這串網址，不管對面中華電信每晚重撥換了幾次 IP，機器每隔一分鐘就會自動向雲端回報最新地址。」</p>

<p>阿凱氣得直搖頭：「而且它還躲在合法的 <code>mynetname.net</code> 網域底下，一般防火牆看 DNS 查詢記錄根本不會亮紅燈！」</p>

<p>「幸好我們記下了高雄跟內湖正在定期解析的那兩組前綴。」陳柏衡把那串遮蔽過的 DDNS 序號抄進證物本，順手叫予彤去茶水間裝杯溫開水——接下來對方要亮出來的，是更難一刀剪斷的四條腿網狀結構。</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>生活比喻</h4><p><strong>MikroTik Cloud DDNS</strong> 就像搬家公司免費送你的自動轉址信箱。對方就算天天換租屋處，只要寫信給同一個固定轉址信箱，郵差還是能準確找到他。</p></div>
      <div class="note-section"><h4>RouterOS v7 CLI</h4><div class="note-cli">/ip/cloud/print
# 正式關鍵基礎設施建議評估是否關閉非必要 DDNS 自動外報：
/ip/cloud/set ddns-enabled=no</div></div>
      <div class="note-section"><h4>拓撲示意</h4><div class="topo-wrap"><svg viewBox="0 0 640 120" xmlns="http://www.w3.org/2000/svg"><rect x="20" y="30" width="160" height="58" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.7"/><text x="100" y="56" text-anchor="middle" fill="currentColor" font-size="12">邊緣站點</text><text x="100" y="74" text-anchor="middle" fill="currentColor" opacity="0.65" font-size="10">查詢 .sn.mynetname.net</text><rect x="240" y="30" width="160" height="58" rx="8" fill="none" stroke="#d97757" stroke-width="1.6"/><text x="320" y="56" text-anchor="middle" fill="#d97757" font-size="12" font-weight="700">Cloud DDNS</text><text x="320" y="74" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="10">合法網域掩護</text><rect x="460" y="30" width="160" height="58" rx="8" fill="none" stroke="#d97757" stroke-width="1.6" stroke-dasharray="5 3"/><text x="540" y="56" text-anchor="middle" fill="#d97757" font-size="12">C2 動態出口</text><text x="540" y="74" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="10">每分鐘自動更新 IP</text><line x1="180" y1="59" x2="240" y2="59" stroke="#d97757" stroke-width="1.7"/><line x1="400" y1="59" x2="460" y2="59" stroke="#d97757" stroke-width="1.7"/></svg><div class="topo-caption">圖 28-1：濫用 <code>/ip/cloud</code> 合法 DDNS 讓指揮端動態變換 IP 而保持隧道不斷線。</div></div></div>
    `
  };

  C[29] = {
    num: 29,
    timeline: "2026 年 12 月 23 日 · 01:15 · 內湖維運中心 · 雙線全網狀解析",
    wordCount: "270",
    readMinutes: "2",
    html: `
<p>當晚一點一刻，阿凱將桃園、南港、高雄三座暗紅站的 WireGuard 介面全部匯整成同一張表，結果螢幕上不再是單獨一條線，而是四條交錯成井字形的通道——雙 WAN 互打，整整齊齊的 <strong>2×2 全網狀（Full-Mesh）</strong>陣列。</p>

<div class="cli-block"><span class="log-meta">[admin@NKG-AGG-03] &gt; /interface/wireguard/print where name~"wg-m"</span> 0 R name="wg-m-w1-a" listen-port=51821 mtu=1420
 1 R name="wg-m-w1-b" listen-port=51822 mtu=1420
 2 R name="wg-m-w2-a" listen-port=51823 mtu=1420
 3 R name="wg-m-w2-b" listen-port=51824 mtu=1420</div>

<p>「為什麼要開四個介面？一個介面掛四個 Peer 不行嗎？」林予彤拿著藍筆在紙上畫了個正方形，想不通對方幹嘛多此一舉。</p>

<p>「因為如果只用單一 WireGuard 介面掛多個 Peer，上面要跑動態路由（像 OSPF）時很容易踩到 <code>Allowed IPs</code> 互搶的地雷。」陳柏衡指著四條獨立連接埠，「對方故意開成四條點對點介面，就像在兩座島之間架了四座獨立吊橋：<strong>一條電信線路斷了，還有三座橋能走</strong>；而且同時分散在四個核心執行緒上，就算跑滿幾 Gbps 也不容易卡住單一核心。」</p>

<p>予彤點頭記下，目光卻飄向下一個欄位：在其中兩條 WireGuard 隧道的肚子裡，竟然還又多套了一層 <strong>EoIP</strong>。</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>生活比喻</h4><p><strong>2×2 全網狀隧道</strong>就像兩家公司各有「正門」跟「後門」，彼此交叉搭出四條加密地下道——不管哪條馬路施工塞車，機密訊息都有另外三條路可以繞過去。</p></div>
      <div class="note-section"><h4>RouterOS v7 CLI</h4><div class="note-cli"># 筆記本最佳實踐提醒：多點動態路由優先採「獨立 PtP WireGuard 介面」
# 避免單介面多 Peer 發生 Allowed-IPs 重疊 (如重複 0.0.0.0/0 或 224.0.0.5/32)</div></div>
      <div class="note-section"><h4>拓撲示意</h4><div class="topo-wrap"><svg viewBox="0 0 640 150" xmlns="http://www.w3.org/2000/svg"><rect x="36" y="20" width="144" height="44" rx="7" fill="none" stroke="currentColor" stroke-opacity="0.7"/><text x="108" y="46" text-anchor="middle" fill="currentColor" font-size="11.5">Site A · WAN1</text><rect x="36" y="88" width="144" height="44" rx="7" fill="none" stroke="currentColor" stroke-opacity="0.7"/><text x="108" y="114" text-anchor="middle" fill="currentColor" font-size="11.5">Site A · WAN2</text><rect x="460" y="20" width="144" height="44" rx="7" fill="none" stroke="#d97757"/><text x="532" y="46" text-anchor="middle" fill="#d97757" font-size="11.5">Site B · WAN1</text><rect x="460" y="88" width="144" height="44" rx="7" fill="none" stroke="#d97757"/><text x="532" y="114" text-anchor="middle" fill="#d97757" font-size="11.5">Site B · WAN2</text><line x1="180" y1="42" x2="460" y2="42" stroke="#d97757" stroke-width="1.6"/><line x1="180" y1="42" x2="460" y2="110" stroke="#d97757" stroke-width="1.4" stroke-dasharray="4 3"/><line x1="180" y1="110" x2="460" y2="42" stroke="#d97757" stroke-width="1.4" stroke-dasharray="4 3"/><line x1="180" y1="110" x2="460" y2="110" stroke="#d97757" stroke-width="1.6"/></svg><div class="topo-caption">圖 29-1：雙 WAN 交叉建置之 2×2 Full-Mesh WireGuard 陣列，兼顧冗餘與多核吞吐量（RB5009 可突破 3 Gbps）。</div></div></div>
    `
  };

  C[30] = {
    num: 30,
    timeline: "2026 年 12 月 23 日 · 02:00 · 內湖維運中心 · 隧道套隧道",
    wordCount: "250",
    readMinutes: "2",
    html: `
<p>凌晨兩點，阿凱對著監視視窗吹了聲口哨：「俄式套娃升級版來了——這傢伙直接在 WireGuard 加密通道裡面，又塞了一條 <strong>EoIP</strong> 隧道！」</p>

<p>「為什麼不能只留 WireGuard 就好？」林予彤疑惑地抬起頭。</p>

<p>「因為 WireGuard 是純三層（L3）通道，不帶二層廣播，也不讓你把遠方的區域網路直接丟進同一個 Bridge。」陳柏衡拿起桌上兩個一大一小的咖啡紙杯套在一起，「想把兩個縣市的二層廣播、MAC-Telnet 甚至未標籤流量直接串在一起，最省事的做法就是在 WireGuard 裡面再塞一層 EoIP——<strong>代價就是每一次傳信，信封外面都要多套兩層厚紙箱，可用空間直接縮水</strong>。」</p>

<div class="cli-block"><span class="log-meta">雙層封裝後的實際可用容量估算</span>外層 Ethernet/IPv4/UDP + WireGuard Overhead : ~60 Bytes (MTU 1420)
內層 EoIP (GRE + Ethernet Header)            : ~42 Bytes
結果：有效 MTU 跌破 1380 Bytes → 大型封包開始碎裂！</div>

<p>話音剛落，南港與桃園間的暗網節點果然冒出一連串「小封包順暢、大封包卡死」的詭異重傳紀錄。陳柏衡淡淡一笑：「終於輪到他自己踩到 <strong>MTU 碎片地獄</strong>了。」</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>生活比喻</h4><p><strong>EoIP over WireGuard</strong> 就像快遞貨櫃車（MTU 1500）裡面塞了兩層防護泡棉箱，最後能裝真正貨物的空間變小了一截——忘記修剪紙箱大小，包裹就得半路被拆成兩半重寄，速度立刻暴跌。</p></div>
      <div class="note-section"><h4>RouterOS v7 實務提醒</h4><div class="note-cli"># 雙層隧道應避免依賴 PMTUD 被防火牆誤擋，需調整 TCP MSS
/ip/firewall/mangle/add chain=forward protocol=tcp tcp-flags=syn \
  action=change-mss new-mss=clamp-to-pmtu passthrough=yes</div></div>
      <div class="note-section"><h4>拓撲示意</h4><div class="topo-wrap"><svg viewBox="0 0 640 120" xmlns="http://www.w3.org/2000/svg"><rect x="24" y="20" width="592" height="80" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.5"/><text x="320" y="39" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="11">外層實體鏈路 (MTU 1500)</text><rect x="64" y="46" width="512" height="46" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.8"/><text x="320" y="65" text-anchor="middle" fill="currentColor" font-size="11">WireGuard 加密層 (MTU ~1420)</text><rect x="128" y="69" width="384" height="20" rx="4" fill="none" stroke="#d97757" stroke-width="1.5"/><text x="320" y="83" text-anchor="middle" fill="#d97757" font-size="10.5">EoIP 二層負載 (有效空間 &lt;1380 B)</text></svg><div class="topo-caption">圖 30-1：多重封裝擠壓有效 MTU，成為接下來第 31 回碎裂危機的導火線。</div></div></div>
    `
  };

  C[31] = {
    num: 31,
    timeline: "2026 年 12 月 23 日 · 02:40 · 內湖維運中心 · 碎片危機",
    wordCount: "300",
    readMinutes: "2",
    html: `
<p>監控圖上出現了極具辨識度的「偽健康」波形：短小的 <code>ping</code> 指令穩穩維持在十二毫秒，可是一旦遇到超過一千四百位元組的資料庫同步封包，整條通道立刻像卡痰似的停止不動。</p>

<div class="cli-block"><span class="log-meta">[admin@NEI-EDGE-07] &gt; /ip/firewall/mangle/print where action=change-mss</span> 4  chain=forward action=change-mss new-mss=1320 tcp-flags=syn
    protocol=tcp tcp-mss=1321-65535 out-interface=eoip-m07</div>

<p>「這招真狠，」阿凱指著 <code>new-mss=1320</code> 跟另一條故意丟棄 ICMP <code>fragmentation-needed</code> 的防火牆規則，「他自己在核心暗網把 MSS 裁小讓自己跑得順，卻把我們一條備援同步路徑上的路徑 MTU 偵測封包（PMTUD）擋掉了，搞得我們的大檔案全卡成碎塊。」</p>

<p>「<strong>MTU 碎裂</strong>跟宅配超材一模一樣。」陳柏衡對著已經學會自己舉一反三的予彤說，「對方只給你一個寬 1380 的窄門，如果你沒有在寄出前先改好尺寸（MSS Clamping），又把『箱子太大請退件通知』的退信管道堵死，整車貨就卡死在門口動彈不得。」</p>

<p>林予彤飛快記下 <code>clamp-to-pmtu</code> 與 <code>new-mss</code> 的差別。柏衡順手把內湖側的 <code>mangle change-mss</code> 補齊，那條同步佇列立刻恢復順暢——同時他在遠端節點上注意到了另一個乾淨得太過分的設計：一組永遠不會掉線的虛擬門牌，<code>Loopback IP</code>。</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>生活比喻</h4><p><strong>MTU 與 TCP MSS Clamping</strong>：就像預先量好沿途最窄的隧道高度，在出發前就把每箱貨切到剛好的高度，免得卡死在半路動彈不得。</p></div>
      <div class="note-section"><h4>RouterOS v7 CLI</h4><div class="note-cli"># RouterOS v7 筆記提醒：視情況比較 new-mss=clamp-to-pmtu 與明確指定數值
/ip/firewall/mangle/add chain=forward protocol=tcp tcp-flags=syn \
  tcp-mss=1361-65535 action=change-mss new-mss=clamp-to-pmtu</div><p>切勿盲目封鎖所有 ICMP（特別是 Type 3 Code 4 <code>Fragmentation Needed</code>），否則會破壞 PMTUD 黑洞偵測。</p></div>
      <div class="note-section"><h4>拓撲示意</h4><div class="topo-wrap"><svg viewBox="0 0 640 120" xmlns="http://www.w3.org/2000/svg"><rect x="20" y="32" width="160" height="56" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.7"/><text x="100" y="57" text-anchor="middle" fill="currentColor" font-size="11.5">原封包 1460B MSS</text><text x="100" y="75" text-anchor="middle" fill="#d97757" font-size="10">過窄門卡死</text><rect x="240" y="32" width="160" height="56" rx="8" fill="none" stroke="#d97757" stroke-width="1.6"/><text x="320" y="57" text-anchor="middle" fill="#d97757" font-size="11.5" font-weight="700">Mangle change-mss</text><text x="320" y="75" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="10">clamp-to-pmtu / 1320</text><rect x="460" y="32" width="160" height="56" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.7"/><text x="540" y="57" text-anchor="middle" fill="currentColor" font-size="11.5">順暢通行隧道</text><text x="540" y="75" text-anchor="middle" fill="currentColor" opacity="0.68" font-size="10">不再碎裂卡頓</text><line x1="180" y1="60" x2="240" y2="60" stroke="#d97757" stroke-width="1.8"/><line x1="400" y1="60" x2="460" y2="60" stroke="currentColor" stroke-opacity="0.75" stroke-width="1.8"/></svg><div class="topo-caption">圖 31-1：精準裁切 TCP MSS 是維持多層 VPN 穩定運作的必備手段。</div></div></div>
    `
  };

  C[32] = {
    num: 32,
    timeline: "2026 年 12 月 23 日 · 03:20 · 內湖維運中心 · 黑盒虛擬閘道",
    wordCount: "300",
    readMinutes: "2",
    html: `
<p>在追蹤暗網內部鄰居的過程裡，陳柏衡發現對手根本沒把控制權綁在任何一條會閃斷的實體網卡上。他在每座暗紅站點裡都建了一座沒有插任何實體線的空橋接，當作永不熄燈的 <strong>Loopback（迴環介面）</strong>。</p>

<div class="cli-block"><span class="log-meta">[admin@TYN-BR-02] &gt; /interface/bridge/add name=lo-blackbox</span>[admin@TYN-BR-02] &gt; /ip/address/add address=10.255.250.2/32 interface=lo-blackbox</div>

<p>「為什麼要建一個沒插線的假介面？」予彤問得很直接。</p>

<p>「假設我寄信給你的『公司一樓櫃台』，哪天一樓大門裝修，我就找不到你了；可是如果你有一個永遠綁在身上的『個人門牌（<code>/32 Loopback IP</code>）』，不管你今天走正門、後門還是隧道，只要整台機器還活著，那個位址就永遠不會斷線。」陳柏衡點了點 <code>10.255.250.2/32</code>，「而且對手更進了一步，他靠 Loopback 把<strong>跑資料的線路（Data Plane）跟發號施令的控制層（Control Plane）徹底分開了</strong>。」</p>

<p>阿凱輕聲歎道：「這手筆太專業了……簡直像是我們這行教科書級的最佳實踐。」</p>

<p>陳柏衡沒有說話，目光靜靜停留在 <code>lo-blackbox</code> 這個命名上。五年前，顧廷安教他的第一堂路由設計課，就是用一個無插線的空 Bridge 當作永遠不倒的 Router ID。</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>生活比喻</h4><p><strong>Loopback 虛擬 IP</strong> 就像你永遠不會因為搬家而換掉的「手機號碼」。就算某一扇門（實體線路）故障了，只要還走得到另一扇門，這支電話就永遠打得通。</p></div>
      <div class="note-section"><h4>RouterOS v7 CLI</h4><div class="note-cli">/interface/bridge/add name=loopback
/ip/address/add address=10.255.255.1/32 interface=loopback
/routing/id/add name=OSPF_ID id=10.255.255.1</div><p>OSPF Underlay 僅宣告 Loopback 與點對點互連網段，切勿將業務網段全數重分發進 OSPF。</p></div>
      <div class="note-section"><h4>拓撲示意</h4><div class="topo-wrap"><svg viewBox="0 0 640 120" xmlns="http://www.w3.org/2000/svg"><rect x="24" y="34" width="160" height="52" rx="7" fill="none" stroke="currentColor" stroke-opacity="0.65"/><text x="104" y="57" text-anchor="middle" fill="currentColor" font-size="11.5">實體／WG 鏈路 A</text><text x="104" y="74" text-anchor="middle" fill="currentColor" opacity="0.6" font-size="9.5">可能隨時中斷</text><rect x="24" y="92" width="160" height="22" rx="5" fill="none" stroke="currentColor" stroke-opacity="0.5" stroke-dasharray="3 2"/><text x="104" y="107" text-anchor="middle" fill="currentColor" opacity="0.65" font-size="9.5">備援鏈路 B</text><rect x="250" y="28" width="190" height="72" rx="9" fill="none" stroke="#d97757" stroke-width="1.8"/><text x="345" y="57" text-anchor="middle" fill="#d97757" font-size="12.5" font-weight="700">Loopback /32</text><text x="345" y="77" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="10.5">10.255.250.2/32 (永不 Down)</text><rect x="496" y="38" width="124" height="52" rx="7" fill="none" stroke="currentColor" stroke-opacity="0.7"/><text x="558" y="61" text-anchor="middle" fill="currentColor" font-size="11.5">iBGP 控制面</text><text x="558" y="78" text-anchor="middle" fill="currentColor" opacity="0.6" font-size="9.5">邏輯分離</text><line x1="184" y1="60" x2="250" y2="60" stroke="#d97757" stroke-width="1.7"/><line x1="440" y1="64" x2="496" y2="64" stroke="#d97757" stroke-width="1.7"/></svg><div class="topo-caption">圖 32-1：利用 Loopback 隔離底層物理震盪與高層控制協定。</div></div></div>
    `
  };

  C[33] = {
    num: 33,
    timeline: "2026 年 12 月 23 日 · 04:00 · 內湖維運中心 · 200ms 動態心跳",
    wordCount: "200",
    readMinutes: "2",
    html: `
<p>凌晨四點整，他們終於抓到了對手切換隧道為什麼快得像魔術的秘密：<strong>BFD（雙向轉發檢測）</strong>。</p>

<div class="cli-block"><span class="log-meta">[admin@NKG-AGG-03] &gt; /routing/bfd/configuration/print</span> 0  interfaces=wg-m-w1-a,wg-m-w1-b min-rx=200ms min-tx=200ms multiplier=3
[admin@NKG-AGG-03] &gt; /routing/bfd/session/print
 0  peer=10.250.1.2 state=up local-addr=10.250.1.1 uptime=41m</div>

<p>「傳統 OSPF 要等對方四十秒沒回話才確定它斷線了。」陳柏衡對著已經學會自己抄筆記的予彤解釋，「四十秒足夠我們攔截並切斷整條線。可是有了 BFD，兩端改成<strong>每兩百毫秒互敲一下</strong>，連續三次沒聽到回音——不到零點六秒——立刻改走備援吊橋。」</p>

<p>「零點六秒？」阿凱咂嘴，「人類連眼睛眨兩下都還沒結束，它的流量早就換跑道溜掉了。」</p>

<p>而在這層極速心跳之上，真正開始自動發牌、把全台暗網路由一張一張派發下去的大腦也跟著現身了——<strong>OSPF</strong>。</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>生活比喻</h4><p><strong>BFD（雙向轉發檢測）</strong>就像兩名飛行員編隊飛行時，改成每秒確認五次對講機嘟嘟聲；只要連三次沒聽到，零點六秒內就立刻自動切換備援隊形，不必乾等四十秒。</p></div>
      <div class="note-section"><h4>RouterOS v7 CLI</h4><div class="note-cli">/routing/bfd/configuration/add interfaces=wg-m-w1-a min-rx=200ms min-tx=200ms multiplier=3
# 注意：OSPF / BGP 必須明確加上 use-bfd=yes 且匹配 BFD 設定檔才會啟動</div></div>
      <div class="note-section"><h4>拓撲示意</h4><div class="topo-wrap"><svg viewBox="0 0 640 115" xmlns="http://www.w3.org/2000/svg"><rect x="30" y="28" width="160" height="58" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.7"/><text x="110" y="54" text-anchor="middle" fill="currentColor" font-size="12">Node A</text><text x="110" y="72" text-anchor="middle" fill="#d97757" font-size="10">tx/rx 200ms × 3</text><rect x="450" y="28" width="160" height="58" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.7"/><text x="530" y="54" text-anchor="middle" fill="currentColor" font-size="12">Node B</text><text x="530" y="72" text-anchor="middle" fill="#d97757" font-size="10">600ms 內故障切換</text><line x1="190" y1="49" x2="450" y2="49" stroke="#d97757" stroke-width="1.6"/><line x1="450" y1="65" x2="190" y2="65" stroke="#d97757" stroke-width="1.6" stroke-dasharray="5 3"/></svg><div class="topo-caption">圖 33-1：BFD 取代傳統 40 秒 Hello/Dead 逾時，賦予暗網毫秒級自癒能力。</div></div></div>
    `
  };

  C[34] = {
    num: 34,
    timeline: "2026 年 12 月 23 日 · 04:45 · 內湖維運中心 · 暗網鄰居建立",
    wordCount: "260",
    readMinutes: "2",
    html: `
<p>在 <code>NKG-AGG-03</code> 的動態路由視窗裡，一個從沒向總部報備過的 OSPF 執行個體（<code>ospf-aux</code>）剛剛完成鄰居握手，狀態穩穩停在代表完全同步的綠色 <strong><code>Full</code></strong>。</p>

<div class="cli-block"><span class="log-meta">[admin@NKG-AGG-03] &gt; /routing/ospf/interface-template/print</span> 2  area=aux-0 interfaces=wg-m-w1-a type=ptp use-bfd=yes
 3  area=aux-0 interfaces=lo-blackbox passive=yes

[admin@NKG-AGG-03] &gt; /routing/ospf/neighbor/print where instance=ospf-aux
 0  instance=ospf-aux router-id=10.255.250.2 state=Full iface=wg-m-w1-a</div>

<p>「<strong><code>type=ptp</code>（點對點模式）</strong>加上 <code>passive=yes</code> 的 Loopback。」陳柏衡盯著螢幕輕聲唸道，「它連 DR/BDR 選舉的時間都省下來了。兩台路由器只要隧道一通，立刻直接交換整張隱藏路網的地圖——只要有任何一個分站新增了新通路，全台灣十九座暗紅站點在幾秒內就通通學會怎麼走過去。」</p>

<p>林予彤低頭望著筆記本上越來越像一張蜘蛛網的連線：「難怪一開始我們抓到的是靜態設定，現在不用人手去敲了，整張暗網已經會自己長路線了？」</p>

<p>「沒錯。」陳柏衡指著下一條還藏著靜態鄰居設定的介面，「而且在另外一段非廣播介面上，它還擺了一個專挑外來偵查者下手的 <strong>NBMA 陷阱</strong>。」</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>生活比喻</h4><p><strong>OSPF PTP 模式</strong>就像只有兩個人的專線對講機，不必花時間投票選班長（DR/BDR），一開機就能馬上互換整張城市地圖，速度又快又省事。</p></div>
      <div class="note-section"><h4>RouterOS v7 CLI</h4><div class="note-cli">/routing/ospf/interface-template/add area=backbone interfaces=wg-m-w1-a type=ptp use-bfd=yes
/routing/ospf/interface-template/add area=backbone interfaces=loopback passive=yes</div></div>
      <div class="note-section"><h4>拓撲示意</h4><div class="topo-wrap"><svg viewBox="0 0 640 115" xmlns="http://www.w3.org/2000/svg"><rect x="30" y="28" width="160" height="58" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.7"/><text x="110" y="54" text-anchor="middle" fill="currentColor" font-size="12">10.255.250.1</text><text x="110" y="72" text-anchor="middle" fill="currentColor" opacity="0.65" font-size="10">lo-blackbox passive</text><rect x="240" y="34" width="160" height="46" rx="7" fill="none" stroke="#d97757" stroke-width="1.6"/><text x="320" y="61" text-anchor="middle" fill="#d97757" font-size="11.5" font-weight="700">OSPF PTP · Full</text><rect x="450" y="28" width="160" height="58" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.7"/><text x="530" y="54" text-anchor="middle" fill="currentColor" font-size="12">10.255.250.2</text><text x="530" y="72" text-anchor="middle" fill="currentColor" opacity="0.65" font-size="10">免選 DR/BDR 秒收斂</text><line x1="190" y1="57" x2="240" y2="57" stroke="#d97757" stroke-width="1.7"/><line x1="400" y1="57" x2="450" y2="57" stroke="#d97757" stroke-width="1.7"/></svg><div class="topo-caption">圖 34-1：WireGuard 搭配 OSPF PTP 與 Loopback passive，實現自動化暗網路由分發。</div></div></div>
    `
  };
})();
