(function () {
  const C = window.NOVEL_CHAPTERS;

  C[35] = {
    num: 35,
    timeline: "2026 年 12 月 23 日 · 05:30 · 內湖維運中心 · 非廣播誘捕",
    wordCount: "240",
    readMinutes: "2",
    html: `
<p>破曉前最冷的那一小時，陳柏衡在另一條單介面多節點的 WireGuard 通道上，看見了截然不同的 <code>type=nbma</code> 設定。不同於 PTP 直接自動喊話，NBMA（非廣播多路存取）因為不能傳送組播封包，必須靠管理員手動列出 <code>/routing/ospf/static-neighbor</code> 白名單。</p>

<div class="cli-block"><span class="log-meta">[admin@TYN-BR-02] &gt; /routing/ospf/static-neighbor/print</span> 0  address=10.250.2.1%wg-hub interface=wg-hub priority=1
 1  address=10.250.2.9%wg-hub interface=wg-hub priority=0</div>

<p>「這很聰明，也很陰險。」陳柏衡指著第二筆靜態鄰居 <code>10.250.2.9</code>，「如果我們的監控探針沒在名單裡，就算硬擠進這個網段也聽不到半句廣播；反之，只要對面偷偷派了誘餌鄰居進來，就可以精準釣出哪些內網節點在偷看它的路由表。」</p>

<p>阿凱抓了兩把咖啡豆倒進磨豆機，讓轟隆隆的機器聲沖散屋裡的冷意：「而且 <code>10.250.2.9</code> 好像連向某個獨立區域——如果那個區域突然被做手腳彙整成一條錯誤大網段，整個分站的路由會被瞬間吸光！」</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>生活比喻</h4><p><strong>OSPF NBMA</strong> 就像不能開擴音器的大廳，只能照著事先寫好的名單（<code>static-neighbor</code>）逐一打單線電話連絡。</p></div>
      <div class="note-section"><h4>RouterOS v7 CLI</h4><div class="note-cli">/routing/ospf/interface-template/add area=backbone interfaces=wg-hub type=nbma
/routing/ospf/static-neighbor/add address=10.250.2.1%wg-hub interface=wg-hub</div></div>
      <div class="note-section"><h4>拓撲示意</h4><div class="topo-wrap"><svg viewBox="0 0 640 115" xmlns="http://www.w3.org/2000/svg"><rect x="24" y="30" width="160" height="54" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.7"/><text x="104" y="61" text-anchor="middle" fill="currentColor" font-size="12">Hub (10.250.2.1)</text><rect x="240" y="30" width="160" height="54" rx="8" fill="none" stroke="#d97757" stroke-width="1.6"/><text x="320" y="54" text-anchor="middle" fill="#d97757" font-size="11.5" font-weight="700">NBMA 靜態名單</text><text x="320" y="71" text-anchor="middle" fill="currentColor" opacity="0.68" font-size="9.5">無組播廣播</text><rect x="456" y="30" width="160" height="54" rx="8" fill="none" stroke="#d97757" stroke-dasharray="5 3"/><text x="536" y="61" text-anchor="middle" fill="#d97757" font-size="11.5">誘餌鄰居 .2.9</text><line x1="184" y1="57" x2="240" y2="57" stroke="#d97757" stroke-width="1.7"/><line x1="400" y1="57" x2="456" y2="57" stroke="#d97757" stroke-width="1.7" stroke-dasharray="4 3"/></svg><div class="topo-caption">圖 35-1：NBMA 需明確定義靜態鄰居，可用於隱蔽拓撲與誘捕探針。</div></div></div>
    `
  };

  C[36] = {
    num: 36,
    timeline: "2026 年 12 月 23 日 · 09:10 · 台中分支區域 · 路由彙整毒化",
    wordCount: "230",
    readMinutes: "2",
    html: `
<p>上午九點十分，台中十一號站突然失聯了整整四分鐘——不是光纖斷掉，而是對方在 ABR（區域邊界路由器）上悄悄改動了一行 <strong>OSPF Area Range</strong> 路由彙整範圍。</p>

<div class="cli-block"><span class="log-meta">[admin@TCH-ABR-01] &gt; /routing/ospf/area/range/print</span> 0  area=area-tch prefix=10.20.0.0/16 advertise=no</div>

<p>「把 <code>advertise=no</code> 一開，整個台中分支原本細細碎碎的 <code>/24</code> 網段就被打包壓縮後直接吞在邊界，總部完全不知道該怎麼把封包寄回台中！」阿凱氣急敗壞地喊著，「這根本是把整區郵差的路牌拆了！」</p>

<p>林予彤立刻抓到比喻：「就像台中分公司的寄件櫃台把所有門牌收成一個總信箱，卻在總信箱上寫『不對外公開』，結果台北寄過去的信全部原地迷路。」陳柏衡緊急協調總部先補回明確靜態逃生路由，台中恢復連線的那一瞬，他又注意到另一條更巧妙的隱蔽切割術——<strong>ECMP</strong>。</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>生活比喻</h4><p><strong>OSPF Area Range 毒化</strong>就像分區總機把所有分機號碼整併成「代表號」，卻又設定代表號拒接外部來電，整間辦公室瞬間變成孤島。</p></div>
      <div class="note-section"><h4>RouterOS v7 CLI</h4><div class="note-cli">/routing/ospf/area/range/print
# advertise=no 會抑制該彙整前綴向外公告，引發區域孤立風險</div></div>
      <div class="note-section"><h4>拓撲示意</h4><div class="topo-wrap"><svg viewBox="0 0 640 115" xmlns="http://www.w3.org/2000/svg"><rect x="24" y="30" width="168" height="54" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.7"/><text x="108" y="54" text-anchor="middle" fill="currentColor" font-size="11.5">Area-TCH 分支</text><text x="108" y="72" text-anchor="middle" fill="currentColor" opacity="0.65" font-size="10">10.20.1.0/24 ... .9.0/24</text><rect x="246" y="30" width="168" height="54" rx="8" fill="none" stroke="#d97757" stroke-width="1.8"/><text x="330" y="54" text-anchor="middle" fill="#d97757" font-size="11.5" font-weight="700">ABR Area Range</text><text x="330" y="72" text-anchor="middle" fill="#d97757" font-size="10">advertise=no (黑洞)</text><rect x="468" y="30" width="148" height="54" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.45" stroke-dasharray="4 3"/><text x="542" y="61" text-anchor="middle" fill="currentColor" opacity="0.6" font-size="11.5">骨幹無法抵達</text><line x1="192" y1="57" x2="246" y2="57" stroke="#d97757" stroke-width="1.7"/><line x1="414" y1="57" x2="468" y2="57" stroke="#d97757" stroke-width="1.5" stroke-dasharray="3 4"/></svg><div class="topo-caption">圖 36-1：錯誤的 <code>area/range advertise=no</code> 瞬間隔離整個分支區域。</div></div></div>
    `
  };

  C[37] = {
    num: 37,
    timeline: "2026 年 12 月 23 日 · 10:40 · 內湖維運中心 · 等價多路徑拆流",
    wordCount: "220",
    readMinutes: "2",
    html: `
<p>陳柏衡在對外流量分析機上發現一件令人懊惱的現象：只要想重組一段可疑的加密竊密數據，總會缺一半封包，像一本被撕成單數頁和雙數頁分開寄出的書。</p>

<div class="cli-block"><span class="log-meta">[admin@NKG-AGG-03] &gt; /ip/route/print where dst-address=198.51.100.0/24</span> 0  DAo  dst-address=198.51.100.0/24 gateway=10.250.1.2%wg-m-w1-a,10.250.1.6%wg-m-w2-b</div>

<p>「<strong>ECMP（等價多路徑）</strong>。」予彤一眼就認出了同一個目的地後面掛著兩條一樣近的閘道，「它把資料切成兩半，分別從兩家電信業者的出口寄出去，單看其中一條路的人永遠拼不出完整內容！」</p>

<p>「而且每一家 ISP 的深度封包檢測（DPI）只看得到半截密碼學特徵。」陳柏衡把兩條路徑同步標記起來，「要追它，我們得同時把兩條 WAN 出口的鏡像拉進同一台分析機——幸好它還配了 Mangle 綁定實體出口，留下了很明顯的對照指紋。」</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>生活比喻</h4><p><strong>ECMP 等價多路徑</strong>就像把一封機密信剪成奇數行與偶數行，分別託兩間不同快遞公司寄送；只攔截其中一間快遞，永遠拼不回原意。</p></div>
      <div class="note-section"><h4>RouterOS v7 CLI</h4><div class="note-cli">/ip/route/print where dst-address=198.51.100.0/24
# 多個等權重 gateway 會在 v7 自動以 + 或並列顯示執行 ECMP 分流</div></div>
      <div class="note-section"><h4>拓撲示意</h4><div class="topo-wrap"><svg viewBox="0 0 640 120" xmlns="http://www.w3.org/2000/svg"><rect x="24" y="34" width="140" height="52" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.7"/><text x="94" y="64" text-anchor="middle" fill="currentColor" font-size="12">竊密流</text><rect x="240" y="14" width="160" height="38" rx="7" fill="none" stroke="#d97757"/><text x="320" y="37" text-anchor="middle" fill="#d97757" font-size="11">WAN 1 (ISP-A · 半數)</text><rect x="240" y="68" width="160" height="38" rx="7" fill="none" stroke="#d97757"/><text x="320" y="91" text-anchor="middle" fill="#d97757" font-size="11">WAN 2 (ISP-B · 半數)</text><rect x="476" y="34" width="140" height="52" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.7"/><text x="546" y="64" text-anchor="middle" fill="currentColor" font-size="12">遠端聚合端</text><line x1="164" y1="50" x2="240" y2="33" stroke="#d97757" stroke-width="1.6"/><line x1="164" y1="70" x2="240" y2="87" stroke="#d97757" stroke-width="1.6"/><line x1="400" y1="33" x2="476" y2="50" stroke="#d97757" stroke-width="1.6"/><line x1="400" y1="87" x2="476" y2="70" stroke="#d97757" stroke-width="1.6"/></svg><div class="topo-caption">圖 37-1：ECMP 將加密資料切流至多條出口，大幅提高單點 DPI 檢測難度。</div></div></div>
    `
  };

  C[38] = {
    num: 38,
    timeline: "2026 年 12 月 23 日 · 11:30 · 內湖維運中心 · 路由標記綁定",
    wordCount: "220",
    readMinutes: "2",
    html: `
<p>為了對付剛才那道 ECMP 拆流，阿凱原本打算在核心交換機臨時調整其中一條出口的路由優先權，逼它全部乖乖走回受監控的主線路。結果試了一分鐘，封包卻紋風不動。</p>

<div class="cli-block"><span class="log-meta">[admin@KHH-PORT-02] &gt; /ip/firewall/mangle/print where comment~"bind-wan"</span> 5  chain=prerouting action=mark-connection new-connection-mark=c_exfil in-interface=wg-m-w1-a
 6  chain=prerouting action=mark-routing new-routing-mark=tbl-isp-b connection-mark=c_exfil passthrough=no</div>

<p>「它用 <strong><code>connection-mark</code> 綁死 <code>routing-mark</code></strong>，確保進去哪一條實體 WAN，回程就一定原路出去！」陳柏衡瞬間看懂對方的心思，「這就是經典的『對稱回程』技巧——防止封包進來走 A 出口、出去卻跑去 B 出口被電信防火牆判成非法偽造丟掉。」</p>

<p>予彤輕笑了一聲：「對手是不是也挺有職業道德的？連設定都寫得這麼工整。」</p>

<p>「越工整，越讓人頭皮發麻。」柏衡指向下一份 OSPF 成本對照表，「因為接下來，他開始用 <strong>OSPF Cost</strong> 反過來引誘我們走進他設好的圈套。」</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>生活比喻</h4><p><strong>路由標記綁定</strong>就像記住每位訪客是從哪個停車場入口開進來的，離場時就引導他走回同一個收費口，才不會觸發「沒入場紀錄卻想出場」的異常警報。</p></div>
      <div class="note-section"><h4>RouterOS v7 CLI</h4><div class="note-cli">/ip/firewall/mangle/add chain=prerouting in-interface=ether1 \
  connection-mark=no-mark action=mark-connection new-connection-mark=wan1_conn
/ip/firewall/mangle/add chain=prerouting connection-mark=wan1_conn \
  action=mark-routing new-routing-mark=to_wan1 passthrough=no</div></div>
      <div class="note-section"><h4>拓撲示意</h4><div class="topo-wrap"><svg viewBox="0 0 640 110" xmlns="http://www.w3.org/2000/svg"><rect x="24" y="28" width="170" height="54" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.7"/><text x="109" y="59" text-anchor="middle" fill="currentColor" font-size="11.5">mark-connection</text><rect x="240" y="28" width="160" height="54" rx="8" fill="none" stroke="#d97757" stroke-width="1.6"/><text x="320" y="59" text-anchor="middle" fill="#d97757" font-size="11.5" font-weight="700">mark-routing 綁定</text><rect x="446" y="28" width="170" height="54" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.7"/><text x="531" y="59" text-anchor="middle" fill="currentColor" font-size="11.5">指定實體 WAN 出海</text><line x1="194" y1="55" x2="240" y2="55" stroke="#d97757" stroke-width="1.7"/><line x1="400" y1="55" x2="446" y2="55" stroke="#d97757" stroke-width="1.7"/></svg><div class="topo-caption">圖 38-1：結合連線標記與路由標記強制對稱進出特定實體出口。</div></div></div>
    `
  };

  C[39] = {
    num: 39,
    timeline: "2026 年 12 月 23 日 · 13:20 · 內湖維運中心 · 次優路徑誘捕",
    wordCount: "220",
    readMinutes: "2",
    html: `
<p>午餐後重新盤點北區防禦導流路徑時，林予彤率先發現一個怪數字：原本從內湖繞去桃園的 10G 直達光纖，OSPF Cost（路徑成本）被硬生生拉高到了 <strong><code>500</code></strong>；反而是繞經一台可疑邊緣節點的舊 1G 路線，Cost 卻只有 <strong><code>10</code></strong>。</p>

<div class="cli-block"><span class="log-meta">[admin@NEI-EDGE-07] &gt; /routing/ospf/interface-template/print</span> 0  interfaces=sfp-sfpplus1 area=backbone cost=500   &lt;-- 直達萬兆被墊高！
 1  interfaces=ether5       area=backbone cost=10    &lt;-- 誘引導向受控節點</div>

<p>「導航軟體只認數字小的路！」予彤立刻抓住了重點，「明明前面是寬敞的高速公路，他把過路費改寫成五百塊，把旁邊那條暗巷改寫成十塊錢——我們所有的防禦回報封包就乖乖全部拐進暗巷給他偷看了！」</p>

<p>陳柏衡對著她點點頭，迅速把 <code>sfp-sfpplus1</code> 的 Cost 改回標準 <code>10</code>，並記下另一道無聲的跨三層穿透痕跡——就在剛剛那條被誘導的路由裡，竟然跑著一群標記著 <strong><code>VXLAN VNI 4096</code></strong> 的二層封裝封包。</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>生活比喻</h4><p><strong>修改 OSPF Cost</strong> 就像有人駭進你的地圖導航，把直達高架橋的通行費改成 5000 元、把巷口小路改成免費，讓你不知不覺照著他安排好的監視路線開進去。</p></div>
      <div class="note-section"><h4>RouterOS v7 CLI</h4><div class="note-cli">/routing/ospf/interface-template/print
# 稽核重點：檢查高頻寬骨幹埠是否遭異常調高 cost，迫使流量繞行低安全性節點</div></div>
      <div class="note-section"><h4>拓撲示意</h4><div class="topo-wrap"><svg viewBox="0 0 640 120" xmlns="http://www.w3.org/2000/svg"><rect x="24" y="34" width="120" height="52" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.7"/><text x="84" y="64" text-anchor="middle" fill="currentColor" font-size="12">內湖</text><rect x="235" y="14" width="170" height="38" rx="7" fill="none" stroke="currentColor" stroke-opacity="0.45" stroke-dasharray="4 3"/><text x="320" y="37" text-anchor="middle" fill="currentColor" opacity="0.65" font-size="11">10G 直達 (cost=500)</text><rect x="235" y="68" width="170" height="38" rx="7" fill="none" stroke="#d97757" stroke-width="1.8"/><text x="320" y="91" text-anchor="middle" fill="#d97757" font-size="11" font-weight="700">受控節點 (cost=10)</text><rect x="496" y="34" width="120" height="52" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.7"/><text x="556" y="64" text-anchor="middle" fill="currentColor" font-size="12">桃園</text><line x1="144" y1="50" x2="235" y2="33" stroke="currentColor" opacity="0.4" stroke-dasharray="4 3"/><line x1="144" y1="70" x2="235" y2="87" stroke="#d97757" stroke-width="1.9"/><line x1="405" y1="33" x2="496" y2="50" stroke="currentColor" opacity="0.4" stroke-dasharray="4 3"/><line x1="405" y1="87" x2="496" y2="70" stroke="#d97757" stroke-width="1.9"/></svg><div class="topo-caption">圖 39-1：刻意拉高直連鏈路 Cost，誘使防禦與稽核流量繞道受控節點。</div></div></div>
    `
  };

  C[40] = {
    num: 40,
    timeline: "2026 年 12 月 23 日 · 14:35 · 內湖維運中心 · VXLAN 大二層穿透",
    wordCount: "220",
    readMinutes: "2",
    html: `
<p>「<strong>VXLAN</strong> 是現代資料中心最喜歡用的『超級電梯』。」陳柏衡一邊調出 <code>/interface/vxlan/print</code>，一邊替予彤畫出它的結構，「傳統 VLAN 最多只能切四千多個房間，而且不能跨過三層路由器；VXLAN 把整個二層乙太網包進普通的 UDP（預設 4789 埠）裡，就能輕鬆跨越三層網路，把台灣南北兩座機房拉成同一間超大的虛擬辦公室——甚至可搭配我們後來會用到的 <strong>EVPN</strong>（AFI 25 / SAFI 70）自動學 MAC。」</p>

<div class="cli-block"><span class="log-meta">[admin@KHH-PORT-02] &gt; /interface/vxlan/print detail</span> 0 R name="vxlan-4096" vni=4096 port=4789 mtu=1450 dont-fragment=disabled</div>

<p>阿凱指著 <code>vni=4096</code> 哼了一聲：「難怪卷一我們擋了那麼多 VLAN 標籤，它還是像幽靈一樣從高雄冒到台北！」</p>

<p>就在此時，林予彤在盤點表上又揪出另一條完全不需要我們自己手動設防火牆穿透的秘密通道——這回連 <code>vxlan</code> 都不用，用的竟然是 MikroTik 主打給家庭用戶手機連回家的 <strong>Back To Home（BTH）</strong>。</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>生活比喻</h4><p><strong>VXLAN</strong> 就像把整個辦公室的區網卡塞進標準快遞箱（UDP 4789），寄過好幾個縣市的大馬路（L3 路由）後拆開，對面電腦仍感覺像插在同一個延長線上。</p></div>
      <div class="note-section"><h4>RouterOS v7 CLI</h4><div class="note-cli">/interface/vxlan/print detail
# RouterOS v7 亦支援 MP-BGP EVPN (RFC 7432/8365, VXLAN 封裝) 作為控制平面</div></div>
      <div class="note-section"><h4>拓撲示意</h4><div class="topo-wrap"><svg viewBox="0 0 640 115" xmlns="http://www.w3.org/2000/svg"><rect x="24" y="28" width="150" height="58" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.7"/><text x="99" y="54" text-anchor="middle" fill="currentColor" font-size="11.5">高雄 L2 域</text><text x="99" y="72" text-anchor="middle" fill="#d97757" font-size="10">VNI 4096</text><rect x="234" y="28" width="172" height="58" rx="8" fill="none" stroke="#d97757" stroke-width="1.6" stroke-dasharray="5 3"/><text x="320" y="54" text-anchor="middle" fill="#d97757" font-size="11.5" font-weight="700">L3 骨幹 UDP 4789</text><text x="320" y="72" text-anchor="middle" fill="currentColor" opacity="0.68" font-size="9.5">無聲穿透三層路由器</text><rect x="466" y="28" width="150" height="58" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.7"/><text x="541" y="54" text-anchor="middle" fill="currentColor" font-size="11.5">台北 L2 域</text><text x="541" y="72" text-anchor="middle" fill="#d97757" font-size="10">VNI 4096</text><line x1="174" y1="57" x2="234" y2="57" stroke="#d97757" stroke-width="1.8"/><line x1="406" y1="57" x2="466" y2="57" stroke="#d97757" stroke-width="1.8"/></svg><div class="topo-caption">圖 40-1：VXLAN 透過 UDP 封裝將南北兩端縫合成單一大二層滲透域。</div></div></div>
    `
  };

  C[41] = {
    num: 41,
    timeline: "2026 年 12 月 23 日 · 15:25 · 內湖維運中心 · BTH 雲端通道",
    wordCount: "210",
    readMinutes: "2",
    html: `
<p>「<strong>Back To Home（BTH）</strong>？那不是給工程師出門在外用手機 App 連回家看 NAS 的功能嗎？」阿凱瞪著 <code>RB5009</code> 的設定檔差點笑出來，「誰會把企業邊緣骨幹的 <code>back-to-home-vpn</code> 打開啊？」</p>

<div class="cli-block"><span class="log-meta">[admin@NEI-EDGE-07] &gt; /ip/cloud/print where back-to-home-vpn</span> back-to-home-vpn: enabled
/ip/cloud/back-to-home-users/print
 0  name="mobile-maint" allow-lan=yes comment="tmp-2026"</div>

<p>「只有<strong>想靠官方中繼伺服器免費穿過嚴格企業防火牆</strong>的人。」陳柏衡神色冷冽，「別忘記 BTH 只支援 <code>ARM / ARM64 / TILE</code> 架構——我們的 <code>RB5009</code> 正好完全命中！就算這台機器藏在十層 NAT 後面，只要有人偷偷加了一組 <code>back-to-home-users</code> 並開了 <code>allow-lan=yes</code>，對方在咖啡店拿著手機都能直接借官方中繼站走進我們內網。」</p>

<p>林予彤立刻把 <code>back-to-home-vpn: enabled</code> 用紅筆圈起來：「難怪剛才有些連線連公網入口都找不到。」陳柏衡點點頭，先在北區清查腳本補上 BTH 檢測項目，並準備處理下一條藏在跨國專線裡的 <strong>L2TPv3</strong>。</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>生活比喻</h4><p><strong>Back To Home</strong> 本來是給屋主用的遠端對講機雲端轉接；如果被多發了一支子機給陌生人，他就能繞過社區警衛直接透過官方總機撥進你家客廳。</p></div>
      <div class="note-section"><h4>RouterOS v7 CLI</h4><div class="note-cli">/ip/cloud/print
/ip/cloud/back-to-home-users/print
# 企業邊緣與關鍵基礎設施應明確停用：
/ip/cloud/set back-to-home-vpn=revoked-and-disabled</div></div>
      <div class="note-section"><h4>拓撲示意</h4><div class="topo-wrap"><svg viewBox="0 0 640 110" xmlns="http://www.w3.org/2000/svg"><rect x="24" y="28" width="160" height="54" rx="8" fill="none" stroke="#d97757"/><text x="104" y="59" text-anchor="middle" fill="#d97757" font-size="11.5">偽裝行動端</text><rect x="240" y="28" width="160" height="54" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.7"/><text x="320" y="54" text-anchor="middle" fill="currentColor" font-size="11.5">官方 BTH 中繼</text><text x="320" y="71" text-anchor="middle" fill="currentColor" opacity="0.65" font-size="9.5">繞過嚴格入站 NAT</text><rect x="456" y="28" width="160" height="54" rx="8" fill="none" stroke="#d97757" stroke-width="1.6"/><text x="536" y="54" text-anchor="middle" fill="#d97757" font-size="11.5" font-weight="700">RB5009 (ARM64)</text><text x="536" y="71" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="9.5">allow-lan=yes</text><line x1="184" y1="55" x2="240" y2="55" stroke="#d97757" stroke-width="1.7"/><line x1="400" y1="55" x2="456" y2="55" stroke="#d97757" stroke-width="1.7"/></svg><div class="topo-caption">圖 41-1：ARM64 裝置上的 BTH 若未管控，可能成為隱蔽的雲端控制通道。</div></div></div>
    `
  };

  C[42] = {
    num: 42,
    timeline: "2026 年 12 月 23 日 · 16:40 · 內湖維運中心 · 跨國二層專線",
    wordCount: "170",
    readMinutes: "2",
    html: `
<p>南港轉接點與海外匿名中繼站之間，還牽著一條低調到幾乎看不見的 <strong>L2TPv3（<code>l2tp-ether</code>）</strong>電路，上面沒有複雜的驗證流程，只靜靜掛著一組神秘的 <code>Circuit ID</code>：<code>880819</code>。</p>

<div class="cli-block"><span class="log-meta">[admin@NKG-AGG-03] &gt; /interface/l2tp-ether/print detail</span> 0 R name="l2tp-c819" connect-to=192.0.2.88 l2tp-proto-version=l2tpv3-ip
    circuit-id="880819" session-id=819 peer-session-id=819</div>

<p>「<strong><code>880819</code></strong>……」予彤看著螢幕嘆了口氣，「這個人對二零二一年八月十九號真的執著到骨子裡。」</p>

<p>「<code>L2TPv3</code> 拿掉舊版繁瑣的 PPP 層後，直接拿來模擬一條跨國私有二層專線。」陳柏衡剛想順手啟動流量取樣追蹤這條電路往海外送去哪裡，大廳裡所有的防火牆狀態燈卻突然齊刷刷閃起紅橘色——<strong>Connection Tracking Table（連線追蹤表）正在被瘋狂灌爆</strong>。</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>生活比喻</h4><p><strong>L2TPv3 電路</strong>就像電信業者拉了一條跨國「無聲專線」，透過固定 <code>Circuit ID</code> 把兩頭的網路孔直接焊在一起。</p></div>
      <div class="note-section"><h4>RouterOS v7 CLI</h4><div class="note-cli">/interface/l2tp-ether/print detail
# 稽核重點：檢查非核准的 l2tpv3-ip / l2tpv3-udp 跨區虛擬二層電路</div></div>
      <div class="note-section"><h4>拓撲示意</h4><div class="topo-wrap"><svg viewBox="0 0 640 110" xmlns="http://www.w3.org/2000/svg"><rect x="24" y="28" width="160" height="54" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.7"/><text x="104" y="59" text-anchor="middle" fill="currentColor" font-size="11.5">NKG-AGG-03</text><rect x="240" y="28" width="160" height="54" rx="8" fill="none" stroke="#d97757" stroke-width="1.6" stroke-dasharray="5 3"/><text x="320" y="54" text-anchor="middle" fill="#d97757" font-size="11.5" font-weight="700">L2TPv3 (CID 880819)</text><text x="320" y="71" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="9.5">模擬私有二層專線</text><rect x="456" y="28" width="160" height="54" rx="8" fill="none" stroke="#d97757"/><text x="536" y="59" text-anchor="middle" fill="#d97757" font-size="11.5">192.0.2.88</text><line x1="184" y1="55" x2="240" y2="55" stroke="#d97757" stroke-width="1.7"/><line x1="400" y1="55" x2="456" y2="55" stroke="#d97757" stroke-width="1.7"/></svg><div class="topo-caption">圖 42-1：L2TPv3 以 IP 協定直接封裝二層框架建立跨區私有專線。</div></div></div>
    `
  };
})();
