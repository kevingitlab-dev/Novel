(function () {
  const C = window.NOVEL_CHAPTERS;

  C[43] = {
    num: 43,
    timeline: "2026 年 12 月 23 日 · 17:02 · 內湖維運中心 · 追蹤表飽和攻擊",
    wordCount: "240",
    readMinutes: "2",
    html: `
<p>警報鈴響起來不到十秒，<code>NEI-EDGE-07</code> 的 <code>total-entries</code> 已經一路飆到接近上限，防火牆開始不斷吐出令人心驚的紀錄：<code>connection tracking table full, dropping packet</code>。</p>

<div class="cli-block"><span class="log-meta">[admin@NEI-EDGE-07] &gt; /ip/firewall/connection/tracking/print</span>      total-entries: 130944
        max-entries: 131072
   tcp-syn-sent-timeout: 5s</div>

<p>「這就像一間餐廳的預約本只有十三萬格。」陳柏衡一邊冷靜下達 <code>RAW prerouting</code> 提前丟棄無效突發 SYN 的防禦規則，一邊對著已經不再慌張的林予彤解釋，「有人故意派十萬個假客人衝進門口填完預約單就跑掉，真正要進來吃飯的客人連位子都登記不進去，只能站在門口被警衛擋掉！」</p>

<p>「這就是為什麼你在卷一說 <strong>RAW 表</strong>是救命工具？」</p>

<p>「對。剛剛它被對手拿去放 <code>notrack</code> 偷渡，現在輪到我們拿它把垃圾連線擋在登記本外面。」五秒後，<code>total-entries</code> 陡降回安全水位——但陳柏衡同時發現，他本來正在監看的暗網預設閘道，已經悄悄換了一張臉。</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>生活比喻</h4><p><strong>連線追蹤表（Conntrack）耗盡</strong>就像餐廳預約簿被惡意填滿假名單，導致真正預約的客人通通被系統拒之門外。</p></div>
      <div class="note-section"><h4>RouterOS v7 CLI</h4><div class="note-cli">/ip/firewall/connection/tracking/print
# 緊急防護：於 RAW 表優先丟棄異常來源，避免浪費 Conntrack 資源
/ip/firewall/raw/add chain=prerouting src-address-list=syn-flood action=drop</div></div>
      <div class="note-section"><h4>拓撲示意</h4><div class="topo-wrap"><svg viewBox="0 0 640 110" xmlns="http://www.w3.org/2000/svg"><rect x="24" y="28" width="160" height="54" rx="8" fill="none" stroke="#d97757"/><text x="104" y="54" text-anchor="middle" fill="#d97757" font-size="11.5">突發假連線</text><text x="104" y="71" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="9.5">130,944 / 131,072</text><rect x="240" y="28" width="160" height="54" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.75" stroke-width="1.6"/><text x="320" y="54" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="700">RAW 表先擋</text><text x="320" y="71" text-anchor="middle" fill="currentColor" opacity="0.65" font-size="9.5">保護 Conntrack</text><rect x="456" y="28" width="160" height="54" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.7"/><text x="536" y="59" text-anchor="middle" fill="currentColor" font-size="11.5">正常服務恢復</text><line x1="184" y1="55" x2="240" y2="55" stroke="#d97757" stroke-width="1.8"/><line x1="400" y1="55" x2="456" y2="55" stroke="currentColor" stroke-opacity="0.75" stroke-width="1.8"/></svg><div class="topo-caption">圖 43-1：將攻擊流量擋在 <code>/ip/firewall/raw</code>，避免耗盡狀態追蹤表引發全站癱瘓。</div></div></div>
    `
  };

  C[44] = {
    num: 44,
    timeline: "2026 年 12 月 23 日 · 18:10 · 內湖維運中心 · 閘道漂移術",
    wordCount: "150",
    readMinutes: "2",
    html: `
<p>「它真的在躲我們！」阿凱盯著剛跳過一次的路由表，手指敲著螢幕邊框，「只要我們開一次 <code>torch</code> 或探針偵測，它的 <code>Netwatch</code> 腳本就自動把預設暗網閘道從 <code>10.250.1.2</code> 漂移到 <code>10.250.3.2</code>，像打地鼠一樣！」</p>

<div class="cli-block"><span class="log-meta">偵測到的動態閘道漂移腳本片段</span>/tool/netwatch/add host=10.250.0.254 type=icmp interval=2s
  down-script="/ip/route/set [find comment=\"ov-gw\"] gateway=10.250.3.2"</div>

<p>「別追著單一地鼠打。」陳柏衡反而站起身把兩面螢幕的歷史對照圖拉滿整個牆面，「每跳一次，它都得向同一個<strong>中心指揮端（Central C2）</strong>報備新座標。我們只要同時錄下五個站點跳動的那一秒，它真正的主控端位置就藏不住了。」</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>生活比喻</h4><p><strong>靜態網關漂移</strong>就像對手把總部地址印在活頁夾裡，只要察覺你在門口徘徊，兩秒內就翻到下一頁搬去另一個分機。</p></div>
      <div class="note-section"><h4>RouterOS v7 CLI</h4><div class="note-cli">/tool/netwatch/print detail where down-script~"gateway="
# 防禦對策：比對跨站點路由變更時間戳記，逆向鎖定共同控制源</div></div>
      <div class="note-section"><h4>拓撲示意</h4><div class="topo-wrap"><svg viewBox="0 0 640 110" xmlns="http://www.w3.org/2000/svg"><rect x="24" y="28" width="150" height="54" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.7"/><text x="99" y="59" text-anchor="middle" fill="currentColor" font-size="11.5">受控站點</text><rect x="234" y="14" width="170" height="36" rx="7" fill="none" stroke="#d97757" stroke-dasharray="4 3"/><text x="319" y="36" text-anchor="middle" fill="#d97757" font-size="11">原閘道 10.250.1.2</text><rect x="234" y="62" width="170" height="36" rx="7" fill="none" stroke="#d97757" stroke-width="1.8"/><text x="319" y="84" text-anchor="middle" fill="#d97757" font-size="11" font-weight="700">漂移後 10.250.3.2</text><rect x="466" y="28" width="150" height="54" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.7"/><text x="541" y="59" text-anchor="middle" fill="currentColor" font-size="11.5">匯聚核心</text><line x1="174" y1="45" x2="234" y2="32" stroke="#d97757" stroke-dasharray="4 3"/><line x1="174" y1="68" x2="234" y2="80" stroke="#d97757" stroke-width="1.8"/><line x1="404" y1="80" x2="466" y2="55" stroke="#d97757" stroke-width="1.8"/></svg><div class="topo-caption">圖 44-1：Netwatch 偵測監控後自動切換暗網閘道，增加單點追蹤難度。</div></div></div>
    `
  };

  C[45] = {
    num: 45,
    timeline: "2026 年 12 月 23 日 · 19:50 · 內湖維運中心 · 中央控制器浮現",
    wordCount: "270",
    readMinutes: "2",
    html: `
<p>五座站點同一毫秒的回報紀錄重疊在投影幕上，像五道交會的雷射光束，終於在離台灣本島東南與東北兩條海底電纜出口交界處，定格出一個先前從未標記過的邏輯中樞：<strong><code>198.51.100.200</code></strong>。</p>

<p>「這就是它的 <strong>Central C2（指揮控制核心）</strong>。」阿凱看著剛比對出的 ASN 與路由延遲，咽了口唾液，「表面看起來租在境外雲端機房，可是它的 RTT 延遲只有 <strong>六毫秒</strong>——不可能在歐洲，甚至不可能在日本！」</p>

<p>林予彤瞪大眼睛：「六毫秒？……那根本還在台灣島內，或者非常近的機房！」</p>

<p>陳柏衡安靜盯著那個 <code>6 ms</code> 的數字。表面上是境外 APT 借殼，裡層卻扎根在台灣的骨幹交換中心之間——「現在蒐集、未來解密」的跨國情報戰外殼底下，藏著一把極度熟悉台灣地形與機房生態的手。他正想繼續深追，對方自己的控制鏈路卻突然發生了一場意外的<strong>TCP 吞吐量雪崩</strong>。</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>生活比喻</h4><p><strong>RTT（往返延遲）</strong>就像打電話的回音速度：即使對方地址寫著國外，如果聲音只要 0.006 秒就傳回來，他八成根本就住在隔壁縣市。</p></div>
      <div class="note-section"><h4>定位邏輯</h4><p>透過交叉比對多站點的 WireGuard/Netwatch 切換時間戳與 ICMP/UDP RTT 延遲，能識破偽造的跨國地理標籤與代理層跳板。</p></div>
      <div class="note-section"><h4>拓撲示意</h4><div class="topo-wrap"><svg viewBox="0 0 640 120" xmlns="http://www.w3.org/2000/svg"><rect x="20" y="18" width="120" height="32" rx="6" fill="none" stroke="currentColor" stroke-opacity="0.7"/><text x="80" y="38" text-anchor="middle" fill="currentColor" font-size="10.5">內湖 / 南港</text><rect x="20" y="68" width="120" height="32" rx="6" fill="none" stroke="currentColor" stroke-opacity="0.7"/><text x="80" y="88" text-anchor="middle" fill="currentColor" font-size="10.5">台中 / 高雄</text><rect x="240" y="30" width="170" height="60" rx="9" fill="none" stroke="#d97757" stroke-width="1.9"/><text x="325" y="56" text-anchor="middle" fill="#d97757" font-size="12" font-weight="700">Central C2</text><text x="325" y="75" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="10">198.51.100.200 (RTT 6ms)</text><rect x="470" y="30" width="150" height="60" rx="9" fill="none" stroke="currentColor" stroke-opacity="0.5" stroke-dasharray="4 3"/><text x="545" y="56" text-anchor="middle" fill="currentColor" opacity="0.65" font-size="11">偽裝境外路由</text><text x="545" y="75" text-anchor="middle" fill="#d97757" font-size="10">延遲破綻暴露</text><line x1="140" y1="34" x2="240" y2="52" stroke="#d97757" stroke-width="1.7"/><line x1="140" y1="84" x2="240" y2="68" stroke="#d97757" stroke-width="1.7"/><line x1="410" y1="60" x2="470" y2="60" stroke="currentColor" opacity="0.45" stroke-dasharray="4 3"/></svg><div class="topo-caption">圖 45-1：跨站點時間戳交叉比對加上 6 ms 極低 RTT，揭穿境外 C2 假象。</div></div></div>
    `
  };

  C[46] = {
    num: 46,
    timeline: "2026 年 12 月 23 日 · 20:50 · 內湖維運中心 · 亂序雪崩",
    wordCount: "180",
    readMinutes: "2",
    html: `
<p>「哈哈，它自己打結了！」阿凱指著側錄曲線上的鋸齒圖案，「多條 WireGuard 隧道走不同電信路線，快的那條早五毫秒抵達、慢的那條晚五毫秒，結果<strong>封包亂序（Packet Reordering）</strong>觸發了 TCP 的連續重傳機制，它自己的控制通道瞬間雪崩！」</p>

<p>林予彤眨眼：「就像我寫一封分十頁的信寄給朋友，第 4 頁比第 2 頁先到，朋友以為第 2、3 頁寄丟了，急著叫我整疊重寄？」</p>

<p>「完全命中。」陳柏衡微笑，手指卻已敏銳地盯住對方手忙腳亂重組隧道時、在 NAT 邊界上閃現的那幾毫秒空隙——<strong>UDP Hole Punching</strong> 留下的洞口，正被他抓個正著。</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>生活比喻</h4><p><strong>Packet Reordering（封包亂序）</strong>就像收到編號 1、4、2、3 的包裹，收件人誤以為 2 和 3 遺失而一直要求退換重寄，導致速度急遽下降。</p></div>
      <div class="note-section"><h4>工程備註</h4><p>多路徑 ECMP 若誤設為 per-packet 負載平衡而非 per-connection/per-flow hash，極易造成嚴重 TCP 亂序與吞吐量雪崩。</p></div>
      <div class="note-section"><h4>拓撲示意</h4><div class="topo-wrap"><svg viewBox="0 0 640 105" xmlns="http://www.w3.org/2000/svg"><rect x="24" y="26" width="140" height="52" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.7"/><text x="94" y="56" text-anchor="middle" fill="currentColor" font-size="11.5">序號 1-2-3-4</text><rect x="224" y="26" width="192" height="52" rx="8" fill="none" stroke="#d97757" stroke-width="1.6"/><text x="320" y="49" text-anchor="middle" fill="#d97757" font-size="11.5" font-weight="700">雙路延遲差異</text><text x="320" y="67" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="10">抵達順序：1-3-4-2</text><rect x="476" y="26" width="140" height="52" rx="8" fill="none" stroke="#d97757" stroke-dasharray="4 3"/><text x="546" y="56" text-anchor="middle" fill="#d97757" font-size="11">TCP 重傳雪崩</text><line x1="164" y1="52" x2="224" y2="52" stroke="#d97757" stroke-width="1.7"/><line x1="416" y1="52" x2="476" y2="52" stroke="#d97757" stroke-width="1.7"/></svg><div class="topo-caption">圖 46-1：不等延遲路徑造成亂序抵達，連帶癱瘓對手自身控制鏈路。</div></div></div>
    `
  };

  C[47] = {
    num: 47,
    timeline: "2026 年 12 月 23 日 · 21:30 · 內湖維運中心 · NAT 洞口捕獲",
    wordCount: "170",
    readMinutes: "2",
    html: `
<p>趁著對方重連的混亂視窗，陳柏衡把高解析度封包採樣鎖定在邊界 NAT 的 UDP 會話建立瞬間，果真撈到了一組僅僅存活不到八十毫秒的 <strong>UDP Hole Punching</strong> 洞口映射紀錄。</p>

<div class="cli-block"><span class="log-meta">NAT 瞬間映射採樣（節錄）</span>10.10.250.91:51820 &lt;--&gt; 203.0.113.204:41932  ttl=80ms  [punch-probe]</div>

<p>「兩個人都在有門衛的社區裡（NAT 後面），沒辦法直接打電話給對方，於是講好同一秒往外撥打，在門衛登記簿上硬戳出一個臨時洞口互相牽手。」陳柏衡把那組 <code>203.0.113.204</code> 存進證物庫，「可惜這八十毫秒被我們側錄下來了——它連回的那台機器，竟然正在廣播一個我們從沒見過的私有 BGP 編號。」</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>生活比喻</h4><p><strong>UDP Hole Punching</strong> 就像兩位住在不同大樓、警衛都不准外客進入的朋友，約好同一秒向外寄明信片給對方，利用警衛剛開門的那幾秒鐘成功握到手。</p></div>
      <div class="note-section"><h4>關鍵重點</h4><p>嚴格的 Symmetric NAT 與預設拒絕策略會增加打洞難度，而在邊界保留高精準連線日誌能捕獲這些短命的打洞探針。</p></div>
      <div class="note-section"><h4>拓撲示意</h4><div class="topo-wrap"><svg viewBox="0 0 640 105" xmlns="http://www.w3.org/2000/svg"><rect x="24" y="26" width="150" height="52" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.7"/><text x="99" y="56" text-anchor="middle" fill="currentColor" font-size="11.5">NAT A (內網)</text><rect x="245" y="26" width="150" height="52" rx="8" fill="none" stroke="#d97757" stroke-width="1.6" stroke-dasharray="5 3"/><text x="320" y="50" text-anchor="middle" fill="#d97757" font-size="11.5" font-weight="700">80ms 臨時洞口</text><text x="320" y="67" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="9.5">203.0.113.204</text><rect x="466" y="26" width="150" height="52" rx="8" fill="none" stroke="#d97757"/><text x="541" y="56" text-anchor="middle" fill="#d97757" font-size="11.5">NAT B (AS65530)</text><line x1="174" y1="52" x2="245" y2="52" stroke="#d97757" stroke-width="1.7"/><line x1="395" y1="52" x2="466" y2="52" stroke="#d97757" stroke-width="1.7"/></svg><div class="topo-caption">圖 47-1：UDP 打洞在 NAT 邊界留下的短暫映射暴露出對端真實 BGP 控制源。</div></div></div>
    `
  };

  C[48] = {
    num: 48,
    timeline: "2026 年 12 月 23 日 · 22:20 · 內湖維運中心 · 私有 AS 號戰術",
    wordCount: "180",
    readMinutes: "2",
    html: `
<p>就在那組洞口背後，整張暗網已經越過 OSPF 區域邊界，在最上層搭起了完整的 <strong>BGP（邊界閘道協定）</strong>——用的是保留給內部專用的私有自治系統編號：<strong><code>AS65530</code></strong>。</p>

<div class="cli-block"><span class="log-meta">[admin@NKG-AGG-03] &gt; /routing/bgp/session/print</span> 0 E name="ov-ibgp-1" instance=ov-bgp local.role=ibgp
    local.address=10.255.250.1 remote.address=10.255.250.200
    remote.as=65530 nexthop-choice=force-self uptime=18m</div>

<p>「為什麼上面已經有 OSPF 了，還要再疊一層 iBGP？」予彤拿著紅筆畫出第二層天空。</p>

<p>「記住顧老師以前講過的原則：<strong>OSPF 負責當路基（Underlay），只管各座站點的 Loopback 通不通；BGP 負責管政策（Overlay）</strong>，它能承受龐大又常變動的商業路由，還能精細指定 <code>LOCAL_PREF</code>、<code>Community</code> 跟 <code>nexthop-choice=force-self</code>，不會因為一個節點晃一下就逼整個 OSPF 重算到 CPU 燒焦。」</p>

<p>「等等，」阿凱指著 <code>remote.address=10.255.250.200</code> 喊道，「那台 <code>.200</code> 正在扮演整張 <code>AS65530</code> 的 <strong>Route Reflector（路由反射器）</strong>！」</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>生活比喻</h4><p><strong>OSPF + iBGP 分層架構</strong>就像郵政系統：OSPF 是蓋好全國高鐵鐵軌（讓車站互通），iBGP 則是決定哪一班包裹該優先走哪條線的調度中心，彼此各司其職、互不拖累。</p></div>
      <div class="note-section"><h4>RouterOS v7 CLI</h4><div class="note-cli">/routing/bgp/instance/add name=bgp-main as=65530 router-id=10.255.250.1 cluster-id=10.255.250.1
/routing/bgp/connection/add name="ov-ibgp-1" instance=bgp-main \
  local.role=ibgp nexthop-choice=force-self multihop=yes</div><p>加上 <code>nexthop-choice=force-self</code> 可避免內部節點因不認識外部 ISP 網段而出現 <code>Inactive / Filtered</code> 路由。</p></div>
      <div class="note-section"><h4>拓撲示意</h4><div class="topo-wrap"><svg viewBox="0 0 640 120" xmlns="http://www.w3.org/2000/svg"><rect x="24" y="18" width="592" height="36" rx="7" fill="none" stroke="#d97757" stroke-width="1.6"/><text x="320" y="40" text-anchor="middle" fill="#d97757" font-size="11.5" font-weight="700">Overlay：iBGP AS65530（政策與大量前綴 · nexthop-choice=force-self）</text><rect x="24" y="68" width="592" height="36" rx="7" fill="none" stroke="currentColor" stroke-opacity="0.7"/><text x="320" y="90" text-anchor="middle" fill="currentColor" font-size="11.5">Underlay：OSPF PTP + Loopback /32（極簡穩定連通）</text></svg><div class="topo-caption">圖 48-1：暗網採用標準電信級「OSPF Underlay + iBGP Overlay」雙層架構。</div></div></div>
    `
  };

  C[49] = {
    num: 49,
    timeline: "2026 年 12 月 23 日 · 23:10 · 內湖維運中心 · 路由反射器攻防",
    wordCount: "190",
    readMinutes: "2",
    html: `
<p><strong>Route Reflector（RR，路由反射器）</strong>解決了 iBGP 原本「水平分割、不能互相轉發」的麻煩：所有分支只要連線給這一台中心反射器，就能學到全網路由，不必彼此連成密密麻麻的蜘蛛網。</p>

<p>「問題是，一旦這台唯一的總機被毒化，」陳柏衡臉色驟沉，「它就會在<strong>不到一秒鐘內把假路由『反射』給全台每一座暗紅站點</strong>！」</p>

<div class="cli-block"><span class="log-meta">檢視到的 RR 異常前綴注入警報（含 BGP 屬性追蹤）</span>dst=10.0.0.0/8  bgp.originator-id=10.255.250.200  bgp.cluster-list=10.255.250.200
comment="stage-2-convergence-ready"</div>

<p>陳柏衡連忙協調南港與內湖主節點先以嚴格的路由過濾器阻絕未經授權的 <code>AS65530</code> 前綴往外擴散，但當他最後一次檢視全域收斂表時，牆上十九座暗紅燈號，已經整整齊齊在同一個呼吸頻率下同步亮起。</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>生活比喻</h4><p><strong>BGP Route Reflector（RR）</strong>就像通訊群組裡唯一的管理員：大家不必一一加好友，只要私訊給管理員，他就會幫你轉發給全體成員——方便極了，卻也是單點毒化風險最高的地方。</p></div>
      <div class="note-section"><h4>RouterOS v7 CLI</h4><div class="note-cli"># 查看反射器防迴圈屬性 bgp.originator-id 與 bgp.cluster-list
/routing/route/print detail where bgp
# 註：local.role=ibgp-rr 代表啟用 RR 角色</div></div>
      <div class="note-section"><h4>拓撲示意</h4><div class="topo-wrap"><svg viewBox="0 0 640 120" xmlns="http://www.w3.org/2000/svg"><rect x="235" y="16" width="170" height="42" rx="8" fill="none" stroke="#d97757" stroke-width="1.8"/><text x="320" y="41" text-anchor="middle" fill="#d97757" font-size="12" font-weight="700">RR (.250.200)</text><rect x="24" y="74" width="160" height="34" rx="6" fill="none" stroke="currentColor" stroke-opacity="0.7"/><text x="104" y="95" text-anchor="middle" fill="currentColor" font-size="11">北區客戶端</text><rect x="240" y="74" width="160" height="34" rx="6" fill="none" stroke="currentColor" stroke-opacity="0.7"/><text x="320" y="95" text-anchor="middle" fill="currentColor" font-size="11">中區客戶端</text><rect x="456" y="74" width="160" height="34" rx="6" fill="none" stroke="currentColor" stroke-opacity="0.7"/><text x="536" y="95" text-anchor="middle" fill="currentColor" font-size="11">南區客戶端</text><line x1="270" y1="58" x2="104" y2="74" stroke="#d97757" stroke-width="1.6"/><line x1="320" y1="58" x2="320" y2="74" stroke="#d97757" stroke-width="1.6"/><line x1="370" y1="58" x2="536" y2="74" stroke="#d97757" stroke-width="1.6"/></svg><div class="topo-caption">圖 49-1：Route Reflector 打破 iBGP Split-Horizon，一旦失守將一次毒化全台節點。</div></div></div>
    `
  };

  C[50] = {
    num: 50,
    timeline: "2026 年 12 月 24 日 · 00:01 · 內湖維運中心 · 卷二終章",
    wordCount: "470",
    readMinutes: "2",
    html: `
<p>平安夜的第一分鐘，內湖維運中心大廳安靜得連空調風扇的低鳴都能數出節拍。窗外沒有下雪，台北的天空垂著薄薄一層冷霧，幾條遠處大樓提前點亮的聖誕燈串映在黑漆漆的玻璃窗角，與監控牆上剛同步完畢的十九個暗紅點形成奇怪的對比。</p>

<p>整整三天兩夜，他們跟著對方一路從 <code>WireGuard</code>、<code>DDNS</code>、<code>2×2 Full-Mesh</code>、<code>EoIP</code>、<code>MTU</code>、<code>Loopback</code>、<code>BFD</code>、<code>OSPF PTP/NBMA</code>、<code>ECMP</code>、<code>VXLAN</code>、<code>BTH</code>、<code>L2TPv3</code> 追到 <code>AS65530</code> 的 <strong>BGP Route Reflector</strong>。</p>

<p>就在此刻，大螢幕左下角的 <code>NEI-EDGE-07</code> 終端機裡，沒有跳出任何攻擊程式碼，也沒有誇張的骷髏頭動畫——只有一則透過本地管理介面靜靜寫入記憶體日誌的純文字訊息，像一封用舊打字機留下的便條：</p>

<div class="cli-block"><span class="log-meta">2026-12-24 00:01:09 system,warning (local-console-msg)</span>"AS65530 converged. 19/19 nodes FULL.
 Stop staring at the firewall, Chen.
 Look down at the silicon you trusted in 2021.  — Null"</div>

<p>大廳裡三個人同時僵住。阿凱低聲罵了一句：「他連柏衡的姓都知道！」</p>

<p>「而且他說的『Look down at the silicon』……」林予彤的手指微微發冷，拉開陳柏衡給她的那本筆記本，「意思是——接下來的對決，不在軟體設定裡面了？」</p>

<p>「對。」陳柏衡安靜讀完最後那個署名 <strong><code>Null</code></strong>，腦海裡卻沒有慌亂，反而像棋局終於進入中盤一樣清亮起來。五年前 <code>tyn_core_mig_20210818.backup</code> 裡的 <code>dev-null</code>，今天終於親自向他打了招呼。更令他在意的是對方特意提起的 <em>2021 silicon</em>——硬體、交換晶片、快閃記憶體、開機引導接腳。</p>

<p>他轉頭看了一眼並肩熬到平安夜的蘇志偉、阿凱和眼皮微腫卻眼神堅定的林予彤。「副理，明天白天把所有備用電源、光纖測光盒、還有我留在工具櫃裡那套焊錫跟 <code>Netinstall</code> 救援筆電全部清點一遍。」</p>

<p>「接下來這場仗，」柏衡輕輕關上投影螢幕，讓屋裡只剩柔和的綠白燈光，「<strong>我們得把手伸進鐵殼裡面打了。</strong>」</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>卷二總結｜暗網收斂與 XFRM 補充</h4><p>卷二〈暗網隧道與路由收斂〉（第 26–50 回）完整拆解了對手如何用標準企業網路積木組出 <code>AS65530</code> 疊加暗網。順帶補充筆記本中 <strong>RouterOS v7.25 最新特性</strong>：<code>/interface/xfrm</code> 路由型 IPsec VTI 若建立順序錯誤（<code>0.0.0.0/0</code> Policy 先於 <code>xfrm0</code> 綁定完成），可能發生競態自鎖，把自己的 SSH/WinBox 流量吸進未建立的隧道裡！</p></div>
      <div class="note-section"><h4>卷二收斂拓撲圖</h4><div class="topo-wrap"><svg viewBox="0 0 640 165" xmlns="http://www.w3.org/2000/svg"><rect x="24" y="20" width="592" height="44" rx="8" fill="none" stroke="#d97757" stroke-width="1.8"/><text x="320" y="46" text-anchor="middle" fill="#d97757" font-size="12" font-weight="700">AS65530 iBGP + RR (19/19 Converged) — 署名：Null</text><rect x="24" y="82" width="184" height="58" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.72"/><text x="116" y="108" text-anchor="middle" fill="currentColor" font-size="11.5">WireGuard 2×2 + BTH</text><text x="116" y="126" text-anchor="middle" fill="currentColor" opacity="0.65" font-size="10">DDNS + EoIP + L2TPv3</text><rect x="228" y="82" width="184" height="58" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.72"/><text x="320" y="108" text-anchor="middle" fill="currentColor" font-size="11.5">OSPF PTP / NBMA + BFD</text><text x="320" y="126" text-anchor="middle" fill="currentColor" opacity="0.65" font-size="10">Loopback /32 + ECMP</text><rect x="432" y="82" width="184" height="58" rx="8" fill="none" stroke="#d97757" stroke-dasharray="5 3"/><text x="524" y="108" text-anchor="middle" fill="#d97757" font-size="11.5">下一卷：卷三硬體陷阱</text><text x="524" y="126" text-anchor="middle" fill="currentColor" opacity="0.68" font-size="10">88E6393X / TCAM / NAND</text></svg><div class="topo-caption">圖 50-1：卷二收斂完成，戰場正式從軟體協定墜入硬體晶片與物理電位層（第 51–75 回）。</div></div></div>
    `
  };
})();
