(function () {
  const C = window.NOVEL_CHAPTERS;

  C[51] = {
    num: 51,
    timeline: "2026 年 12 月 24 日 · 09:00 · 內湖 B2 測試室 · 核心鋼砲拆解",
    wordCount: "210",
    readMinutes: "2",
    html: `
<p>平安夜上午，陳柏衡搬來一台退役測試用的 <code>RB5009UG+S+IN</code>，在防靜電墊上卸下鋁合金外殼的四顆螺絲。沒有風扇、沒有多餘排線，整塊主機板緊實得像一塊精密金屬積木——這就是網路圈裡被戲稱為「核心鋼砲」的邊緣主力。</p>

<div class="cli-block"><span class="log-meta">RB5009UG+S+IN 硬體方塊關鍵規格</span>CPU         : Marvell Armada 7040 (88F7040 · 4-Core ARMv8 350–1400MHz)
Switch Chip : Marvell Amethyst 88E6393X
RAM / NAND  : 1 GB DDR4 / 1 GB NAND (RouterOS L5 授權綁定於此)
Ports       : ether1 (2.5G) + ether2–8 (1G) + sfp-sfpplus1 (10G SFP+)
Interconnect: CPU ↔ 88E6393X 僅單條 10 Gbps 全雙工內部匯流排</div>

<p>林予彤捧著點陣本湊近看主機板上兩顆最大的黑色方形晶片：「所以所有九個網路孔，其實都是先插在右邊這顆交換晶片（<code>88E6393X</code>）上，再靠一條單線道送回左邊的 CPU 大腦？」</p>

<p>「完全答對。」陳柏衡點點頭，「平常這條內部路寬達 10G 很夠用——但一旦 Null 刻意把流量塞滿這道脖子，我們很快就會親眼看到『紙面規格』和『物理極限』之間的差距。」</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>生活比喻</h4><p><strong>CPU 與交換晶片的架構</strong>就像大賣場的結帳區：九個收銀口（網路孔）通通接進同一條後台輸送帶（10G 內部匯流排），平時各櫃順暢，可是一旦有人同時往後台硬塞爆量貨物，輸送帶就會變成全場瓶頸。</p></div>
      <div class="note-section"><h4>拓撲示意</h4><div class="topo-wrap"><svg viewBox="0 0 640 120" xmlns="http://www.w3.org/2000/svg"><rect x="24" y="30" width="168" height="60" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.75"/><text x="108" y="57" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">Armada 7040 CPU</text><text x="108" y="75" text-anchor="middle" fill="currentColor" opacity="0.65" font-size="10">4× Cortex-A72 · 1.4GHz</text><rect x="260" y="30" width="170" height="60" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.75"/><text x="345" y="57" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">88E6393X Switch</text><text x="345" y="75" text-anchor="middle" fill="#d97757" font-size="10">2Mbit Buffer · 256 TCAM</text><rect x="490" y="20" width="126" height="80" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.6"/><text x="553" y="45" text-anchor="middle" fill="currentColor" font-size="11">1× 10G SFP+</text><text x="553" y="65" text-anchor="middle" fill="currentColor" font-size="11">1× 2.5G (e1)</text><text x="553" y="85" text-anchor="middle" fill="currentColor" font-size="11">7× 1G (e2–e8)</text><line x1="192" y1="60" x2="260" y2="60" stroke="#d97757" stroke-width="2"/><text x="226" y="52" text-anchor="middle" fill="#d97757" font-size="9.5">10G</text><line x1="430" y1="60" x2="490" y2="60" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.8"/></svg><div class="topo-caption">圖 51-1：RB5009UG+S+IN 核心架構方塊圖，所有實體埠皆匯入 88E6393X。</div></div></div>
    `
  };

  C[52] = {
    num: 52,
    timeline: "2026 年 12 月 24 日 · 10:15 · 內湖維運中心 · 匯流排擠壓",
    wordCount: "200",
    readMinutes: "2",
    html: `
<p>上午十點十五分，對手對 <code>NEI-EDGE-07</code> 發起了極其精準的「跨埠迴旋」流量：從 <code>sfp-sfpplus1</code>（10G）湧入、繞進 CPU 跑防火牆與解密、再吐回同一顆交換晶片轉給 <code>ether1</code>。外部介面表每個埠都只跑到一半，可連接 CPU 與交換晶片的那條 <strong>10G 內部匯流排</strong>，早就被來回折返的雙倍封包擠得水洩不通！</p>

<p>「這叫『一進一出吃雙倍頻寬』。」阿凱指著驟降的內網反應速度，「一條雙向各十 G 的管子，當你被迫同時跨 VLAN 路由加上軟體檢查，總體上行加上下行一瞬間就會撞上物理天花板。」</p>

<p>陳柏衡調出 <code>/interface/ethernet/switch/print</code>，卻在隔壁匯聚核心 <strong><code>CRS317</code></strong> 上發現了一個更令人背脊發涼的旗標——對手把交換晶片的 <strong>L3 HW Offloading</strong> 打開了。</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>生活比喻</h4><p><strong>10G 內部匯流排瓶頸</strong>就像一棟百貨公司只有一座通往倉庫的電梯，當貨必須同時從一樓運上去打包再運下來發貨時，實際吞吐量直接被切掉一半。</p></div>
      <div class="note-section"><h4>工程備註</h4><p>在 RB5009 上同時做跨 VLAN 路由與高流量軟體加解密（如 WireGuard）時，封包需往返 CPU 與 88E6393X，應預先評估 10G 互連線上限。</p></div>
      <div class="note-section"><h4>拓撲示意</h4><div class="topo-wrap"><svg viewBox="0 0 640 110" xmlns="http://www.w3.org/2000/svg"><rect x="30" y="28" width="160" height="54" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.7"/><text x="110" y="59" text-anchor="middle" fill="currentColor" font-size="11.5">Armada 7040 CPU</text><rect x="440" y="28" width="170" height="54" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.7"/><text x="525" y="59" text-anchor="middle" fill="currentColor" font-size="11.5">88E6393X (全埠)</text><line x1="190" y1="45" x2="440" y2="45" stroke="#d97757" stroke-width="2"/><line x1="440" y1="65" x2="190" y2="65" stroke="#d97757" stroke-width="2"/><text x="315" y="39" text-anchor="middle" fill="#d97757" font-size="10">上行 5G+ + 下行 5G+ = 塞爆單條 10G 互連</text></svg><div class="topo-caption">圖 52-1：流量來回穿越單一 CPU-Switch 互連匯流排形成隱藏瓶頸。</div></div></div>
    `
  };

  C[53] = {
    num: 53,
    timeline: "2026 年 12 月 24 日 · 11:05 · 南港與內湖雙核心 · 硬體卸載陷阱",
    wordCount: "190",
    readMinutes: "2",
    html: `
<p>許多人常把硬體加速當成萬靈丹，直到它變成繞過防線的捷徑。陳柏衡同時拉開兩台機器的設定檔——核心交換機 <strong><code>CRS317</code>（Marvell Prestera DX 晶片）</strong>，以及邊緣路由器 <strong><code>RB5009</code>（Marvell 88E6393X）</strong>。</p>

<div class="cli-block"><span class="log-meta">[admin@NKG-CRS317-CORE] &gt; /ip/route/print where hw-offloaded=yes</span> 0  DAcH  dst-address=10.10.20.0/24 gateway=vlan20  (H = 硬體晶片直接轉發，繞過 CPU 防火牆！)

[admin@NEI-EDGE-07] &gt; /interface/ethernet/switch/print detail
 0  name="switch1" type=Marvell-88E6393X l3-hw-offloading=yes   &lt;-- 錯誤！僅 256 筆共用 TCAM</div>

<p>「看清楚兩台機器的命運差別！」陳柏衡敲響白板，「在 <code>CRS317</code> 這種真正的三層核心交換機上，Null 開啟 <strong>L3 HW Offloading</strong>，惡意跨網段封包直接標上 <strong><code>H</code></strong> 旗標，在矽晶片裡線速飛過，連 CPU 防火牆的面都不用見！而在 <code>RB5009</code> 身上，<code>88E6393X</code> 的硬體路由表、ARP、FastTrack 和 ACL 全部擠在僅僅 <strong><code>256 筆</code> 共用 TCAM</strong> 裡——他故意在邊緣打開，瞬間溢位引發瘋狂抖動！」</p>

<p>林予彤在筆記本上大大劃出一條紅線：「<em>CRS317：L3HW 強到繞過防火牆。RB5009：TCAM 只有 256 筆，開了反而自爆！</em>」</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>生活比喻</h4><p><strong>L3 HW Offloading</strong> 就像在機場蓋一條「無人地下快軌」。在大型轉運站（CRS317/CRS326）快到連海關（CPU 防火牆）都攔不到；但硬塞在小型分站（RB5009，256 筆容量）只會讓月台塞爆、全員跌回人工查驗。</p></div>
      <div class="note-section"><h4>RouterOS v7 CLI</h4><div class="note-cli"># CRS317/CRS326 若需對 WAN 執行完整 NAT/Firewall，應單獨關閉該埠 L3HW：
/interface/ethernet/switch/port/set sfp-sfpplus16 l3-hw-offloading=no
# 查看路由是否已硬體卸載（尋找 H 旗標）：
/ip/route/print detail</div></div>
      <div class="note-section"><h4>拓撲示意</h4><div class="topo-wrap"><svg viewBox="0 0 640 120" xmlns="http://www.w3.org/2000/svg"><rect x="24" y="24" width="276" height="72" rx="8" fill="none" stroke="#d97757" stroke-width="1.6"/><text x="162" y="51" text-anchor="middle" fill="#d97757" font-size="12" font-weight="700">CRS317 (Prestera DX)</text><text x="162" y="72" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="10">L3HW 生效 (DAcH) → 繞過 CPU 防火牆</text><rect x="340" y="24" width="276" height="72" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.7"/><text x="478" y="51" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">RB5009 (88E6393X)</text><text x="478" y="72" text-anchor="middle" fill="#d97757" font-size="10">共用 TCAM 僅 256 筆 → 溢位抖動</text></svg><div class="topo-caption">圖 53-1：區分 CRS3xx 真正 L3HW 與 RB5009 的 256 筆 TCAM 物理上限。</div></div></div>
    `
  };

  C[54] = {
    num: 54,
    timeline: "2026 年 12 月 24 日 · 13:15 · 內湖維運中心 · 三角路由黑洞",
    wordCount: "170",
    readMinutes: "2",
    html: `
<p>內網跨 VLAN 檔案傳輸速度突然掉到了簡直像撥接時代的 <strong><code>400 Kbps</code></strong>。阿凱一開始以為又是 btest 鬧場，查完流量卻一片冷清——直到陳柏衡畫出那個致命的三角形。</p>

<p>去程：電腦 A → <code>RB5009</code> → <code>CRS317</code> → 伺服器 B。<br>回程：伺服器 B → <code>CRS317</code>（直接硬體路由捷徑！）→ 電腦 A。</p>

<p>「<strong>三角路由（非對稱路由）</strong>！」陳柏衡敲著白板說，「封包去的時候走了 RB5009 這扇門，回來的時候卻從 CRS317 的後門抄捷徑回家。結果 RB5009 只看到『有人伸手敲門（<code>SYN</code>）』，從沒看過『裡面說請進（<code>SYN-ACK</code>）』——下一秒，這台乖寶寶防火牆就把後續的資料全部當成怪東西砍掉了！」</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>生活比喻</h4><p><strong>非對稱／三角路由</strong>就像客人從正門進餐廳，卻從廚房後門溜去上菜；守在正門的警衛（狀態防火牆）永遠沒看過服務生回覆，下一秒就把客人的後續點餐當成違規直接擋掉。</p></div>
      <div class="note-section"><h4>拓撲示意</h4><div class="topo-wrap"><svg viewBox="0 0 640 130" xmlns="http://www.w3.org/2000/svg"><rect x="24" y="70" width="130" height="44" rx="7" fill="none" stroke="currentColor" stroke-opacity="0.7"/><text x="89" y="96" text-anchor="middle" fill="currentColor" font-size="11.5">PC A (VLAN10)</text><rect x="255" y="14" width="130" height="44" rx="7" fill="none" stroke="#d97757" stroke-width="1.6"/><text x="320" y="40" text-anchor="middle" fill="#d97757" font-size="11.5" font-weight="700">RB5009 防火牆</text><rect x="486" y="70" width="130" height="44" rx="7" fill="none" stroke="currentColor" stroke-opacity="0.7"/><text x="551" y="96" text-anchor="middle" fill="currentColor" font-size="11.5">Server B (VLAN20)</text><line x1="154" y1="74" x2="255" y2="38" stroke="currentColor" stroke-opacity="0.75" stroke-width="1.6"/><line x1="385" y1="38" x2="486" y2="74" stroke="currentColor" stroke-opacity="0.75" stroke-width="1.6"/><line x1="486" y1="96" x2="154" y2="96" stroke="#d97757" stroke-width="1.8" stroke-dasharray="5 3"/><text x="320" y="114" text-anchor="middle" fill="#d97757" font-size="10">CRS317 回程抄捷徑 → 觸發單向狀態誤判</text></svg><div class="topo-caption">圖 54-1：去程經防火牆、回程繞開防火牆的典型非對稱三角路由。</div></div></div>
    `
  };

  C[55] = {
    num: 55,
    timeline: "2026 年 12 月 24 日 · 13:50 · 內湖維運中心 · Drop Invalid 誤殺",
    wordCount: "140",
    readMinutes: "2",
    html: `
<p>正如剛才推演的一樣，<code>NEI-EDGE-07</code> 的標準安全規則 <code>action=drop connection-state=invalid</code> 計數器正在瘋狂往上跳，每一筆合法的跨網段業務回應全被忠心耿耿的防火牆錯殺當場。</p>

<div class="cli-block"><span class="log-meta">[admin@NEI-EDGE-07] &gt; /ip/firewall/filter/print stats where connection-state=invalid</span> 2  chain=forward action=drop connection-state=invalid packets=984210 bytes=74128940</div>

<p>「千萬別為了圖快把 <code>Drop Invalid</code> 刪掉，否則等於自廢武功。」陳柏衡攔住正要停用規則的阿凱，在紙上畫出一條乾乾淨淨的雙向走廊，「正確解法不是拿掉門衛，而是改出入口動線——<strong>建一條獨立的 <code>Transit VLAN /30</code></strong>，強迫去程回程全部乖乖通過同一個閘道！」</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>生活比喻</h4><p>警衛誤攔正常員工是因為後門沒鎖，解決辦法是「統一走正門刷卡（Transit VLAN）」，而不是直接叫警衛下班。</p></div>
      <div class="note-section"><h4>RouterOS v7 CLI</h4><div class="note-cli">/ip/firewall/filter/print stats where connection-state=invalid
# 若確有歷史非對稱需求才於 /ip/firewall/raw 指定特定網段 action=notrack</div></div>
      <div class="note-section"><h4>拓撲示意</h4><div class="topo-wrap"><svg viewBox="0 0 640 105" xmlns="http://www.w3.org/2000/svg"><rect x="24" y="26" width="168" height="52" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.7"/><text x="108" y="56" text-anchor="middle" fill="currentColor" font-size="11.5">單向 SYN / ACK</text><rect x="242" y="26" width="156" height="52" rx="8" fill="none" stroke="#d97757" stroke-width="1.6"/><text x="320" y="50" text-anchor="middle" fill="#d97757" font-size="11.5" font-weight="700">Conntrack: Invalid</text><text x="320" y="67" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="9.5">狀態不完整</text><rect x="448" y="26" width="168" height="52" rx="8" fill="none" stroke="#d97757" stroke-dasharray="4 3"/><text x="532" y="56" text-anchor="middle" fill="#d97757" font-size="11.5">98 萬筆遭誤殺</text><line x1="192" y1="52" x2="242" y2="52" stroke="#d97757" stroke-width="1.7"/><line x1="398" y1="52" x2="448" y2="52" stroke="#d97757" stroke-width="1.7"/></svg><div class="topo-caption">圖 55-1：三角路由讓合法連線落入 <code>invalid</code> 遭到狀態防火牆丟棄。</div></div></div>
    `
  };

  C[56] = {
    num: 56,
    timeline: "2026 年 12 月 24 日 · 14:30 · 內湖維運中心 · 中繼網段修正",
    wordCount: "150",
    readMinutes: "2",
    html: `
<p>陳柏衡在 <code>RB5009</code> 與 <code>CRS317</code> 之間切出了一條專屬的 <strong><code>Transit VLAN 999（10.99.99.0/30）</code></strong>，並將雙方的預設路由精準對接在這條只有兩個可用位址的細走廊上。</p>

<div class="cli-block"><span class="log-meta">建立對稱中繼走廊（Transit VLAN /30）</span>/interface/vlan/add name=vlan999-transit vlan-id=999 interface=sfp-sfpplus1
/ip/address/add address=10.99.99.1/30 interface=vlan999-transit</div>

<p>按下確認不到三秒，<code>Drop Invalid</code> 計數器徹底停住，跨 VLAN 傳輸速度重新飆回滿載的線速。林予彤開心拍了下手：「對稱回來了！」</p>

<p>陳柏衡卻還沒笑完——在檢查 <code>sfp-sfpplus1</code> 物理協商狀態時，他發現桃園另一座站點的光口居然被關掉自動協商、強行鎖在了一個平時很少人使用的非標準調變模式上：<strong><code>2.5G-baseX</code></strong>。</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>生活比喻</h4><p><strong>Transit VLAN /30</strong> 就像在總部大樓與分館之間架了一座「專屬單雙向天橋」，只有這兩台核心設備能踩上去，去跟回再也不會各走各路。</p></div>
      <div class="note-section"><h4>RouterOS v7 CLI</h4><div class="note-cli">/interface/vlan/add name=vlan999-transit vlan-id=999 interface=sfp-sfpplus1
/ip/address/add address=10.99.99.1/30 interface=vlan999-transit
# 對端 CRS317 設為 10.99.99.2/30，並將路由下一跳指向彼此</div></div>
      <div class="note-section"><h4>拓撲示意</h4><div class="topo-wrap"><svg viewBox="0 0 640 105" xmlns="http://www.w3.org/2000/svg"><rect x="24" y="26" width="160" height="52" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.75"/><text x="104" y="56" text-anchor="middle" fill="currentColor" font-size="11.5">RB5009 (.99.1/30)</text><rect x="234" y="26" width="172" height="52" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.85" stroke-width="1.6"/><text x="320" y="50" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="700">Transit VLAN 999</text><text x="320" y="67" text-anchor="middle" fill="currentColor" opacity="0.65" font-size="9.5">雙向對稱必經走廊</text><rect x="456" y="26" width="160" height="52" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.75"/><text x="536" y="56" text-anchor="middle" fill="currentColor" font-size="11.5">CRS317 (.99.2/30)</text><line x1="184" y1="52" x2="234" y2="52" stroke="currentColor" stroke-opacity="0.8" stroke-width="1.8"/><line x1="406" y1="52" x2="456" y2="52" stroke="currentColor" stroke-opacity="0.8" stroke-width="1.8"/></svg><div class="topo-caption">圖 56-1：以獨立 /30 中繼網段徹底消除三角路由與 Drop Invalid 誤殺。</div></div></div>
    `
  };

  C[57] = {
    num: 57,
    timeline: "2026 年 12 月 24 日 · 15:20 · 桃園外圍站遠端檢視 · 隱藏速率",
    wordCount: "140",
    readMinutes: "2",
    html: `
<p>一般的 SFP+ 光口只會跑 <code>1G</code> 或 <code>10G</code>，可自從 RouterOS v7.12 起，<code>RB5009</code> 悄悄藏著一項許多玩家拿來插中華電信特製 GPON 光貓棒的隱藏絕活：<strong><code>2.5G-baseX</code></strong>。</p>

<div class="cli-block"><span class="log-meta">[admin@TYN-BR-02] &gt; /interface/ethernet/print detail where name=sfp-sfpplus1</span> 0 R name="sfp-sfpplus1" auto-negotiation=no speed=2.5G-baseX</div>

<p>「這傢伙關閉自動協商，硬逼光口調變成 <code>2.5G-baseX</code> 去對接一顆未登記的特製光貓模組！」阿凱立刻對現場駐點人員發出核對指令。然而比光貓更驚人的，是陳柏衡在同台機器的 <code>USB 3.0</code> 匯流排上看到的東西——面板上明明只有八個 RJ45 孔，系統裡卻多出了一個 <strong><code>ether9</code></strong>！</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>生活比喻</h4><p><strong>關閉自動協商強制 <code>2.5G-baseX</code></strong> 就像不用標準電話對講，改把頻率鎖死在只有特製對講機才聽得懂的冷門頻道上。</p></div>
      <div class="note-section"><h4>RouterOS v7 CLI</h4><div class="note-cli">/interface/ethernet/set sfp-sfpplus1 auto-negotiation=no speed=2.5G-baseX
# RB5009 自 v7.12+ 支援此 SerDes 調變，常用於對接 2.5G GPON/XGS-PON SFP ONU 模組</div></div>
      <div class="note-section"><h4>拓撲示意</h4><div class="topo-wrap"><svg viewBox="0 0 640 105" xmlns="http://www.w3.org/2000/svg"><rect x="24" y="26" width="170" height="52" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.7"/><text x="109" y="56" text-anchor="middle" fill="currentColor" font-size="11.5">RB5009 sfp-sfpplus1</text><rect x="240" y="26" width="160" height="52" rx="8" fill="none" stroke="#d97757" stroke-width="1.6"/><text x="320" y="50" text-anchor="middle" fill="#d97757" font-size="11.5" font-weight="700">2.5G-baseX (無協商)</text><text x="320" y="67" text-anchor="middle" fill="currentColor" opacity="0.65" font-size="9.5">非標準 SerDes 鎖定</text><rect x="446" y="26" width="170" height="52" rx="8" fill="none" stroke="#d97757" stroke-dasharray="5 3"/><text x="531" y="56" text-anchor="middle" fill="#d97757" font-size="11.5">未登記光貓 ONU</text><line x1="194" y1="52" x2="240" y2="52" stroke="#d97757" stroke-width="1.7"/><line x1="400" y1="52" x2="446" y2="52" stroke="#d97757" stroke-width="1.7"/></svg><div class="topo-caption">圖 57-1：關閉自動協商鎖定 <code>2.5G-baseX</code> 對接非授權光學外連模組。</div></div></div>
    `
  };

  C[58] = {
    num: 58,
    timeline: "2026 年 12 月 24 日 · 16:05 · 桃園外圍站現場連線 · USB 隱形網卡",
    wordCount: "220",
    readMinutes: "2",
    html: `
<p>「<code>ether9</code>？」林予彤拿著從卷一就沒丟掉的 RB5009 規格紙瞪大眼，「面板上明明只有 <code>ether1</code> 到 <code>ether8</code> 啊！第九個孔從哪長出來的？」</p>

<div class="cli-block"><span class="log-meta">[admin@TYN-BR-02] &gt; /system/package/print where name~"extra-nic"</span> 3  extra-nic   7.25   arm64   (USB 3.0 擴充 Realtek RTL8156B 2.5G 驅動)
[admin@TYN-BR-02] &gt; /interface/ethernet/print where name=ether9
 8 R name="ether9" default-name="ether9" comment="usb-backhaul"</div>

<p>「就是這包 <strong><code>extra-nic-7.x-arm64.npk</code></strong>。」陳柏衡對著遠端駐點人員的視訊畫面，果然看見 RB5009 側面那個平時空著的 USB 3.0 孔裡，緊緊插著一顆指甲大小的黑色 <code>Realtek RTL8156B</code> 2.5G 網卡轉接頭，拉著一條極細的扁平網路線鑽進機櫃夾層！</p>

<p>「官方在 v7.16 之後開放的擴充驅動包，本來是給玩家多拉一條 2.5G 備援線的，沒想到被拿來長出第九條秘密外連。」陳柏衡話還沒說完，桃園站剛被駐點人員觸碰到的這台 RB5009 突然自己重開機——螢幕一片靜默，只剩機器面板上一顆讓阿凱臉色發青的燈號微弱亮著：<strong><code>ether2</code> 的暗淡綠燈</strong>。</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>生活比喻</h4><p><strong>USB 隱形網卡（<code>extra-nic.npk</code>）</strong>就像你清點一間房子確認只有八扇窗戶，卻沒注意到牆角 USB 插槽上悄悄接出了一根第九根潛望鏡。</p></div>
      <div class="note-section"><h4>RouterOS v7 CLI</h4><div class="note-cli">/system/package/print
/system/resource/usb/print
# 自 RouterOS v7.16+ 起安裝 extra-nic-7.x-arm64.npk 可驅動 RTL8156 / AX88179 等 USB 網卡</div></div>
      <div class="note-section"><h4>拓撲示意</h4><div class="topo-wrap"><svg viewBox="0 0 640 110" xmlns="http://www.w3.org/2000/svg"><rect x="24" y="26" width="180" height="58" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.75"/><text x="114" y="52" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">RB5009 機身</text><text x="114" y="70" text-anchor="middle" fill="currentColor" opacity="0.65" font-size="10">原生 ether1–ether8</text><rect x="260" y="26" width="160" height="58" rx="8" fill="none" stroke="#d97757" stroke-width="1.6"/><text x="340" y="52" text-anchor="middle" fill="#d97757" font-size="11.5" font-weight="700">USB 3.0 + extra-nic</text><text x="340" y="70" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="9.5">RTL8156B → ether9</text><rect x="476" y="26" width="140" height="58" rx="8" fill="none" stroke="#d97757" stroke-dasharray="5 3"/><text x="546" y="59" text-anchor="middle" fill="#d97757" font-size="11.5">秘密外連線</text><line x1="204" y1="55" x2="260" y2="55" stroke="#d97757" stroke-width="1.8"/><line x1="420" y1="55" x2="476" y2="55" stroke="#d97757" stroke-width="1.8"/></svg><div class="topo-caption">圖 58-1：透過合法的 <code>extra-nic</code> 驅動套件擴充未在實體拓撲清冊上的 <code>ether9</code>。</div></div></div>
    `
  };
})();
