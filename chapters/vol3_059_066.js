(function () {
  const C = window.NOVEL_CHAPTERS;

  C[59] = {
    num: 59,
    timeline: "2026 年 12 月 24 日 · 16:40 · 桃園現場視訊 · 指示燈的詛咒",
    wordCount: "200",
    readMinutes: "2",
    html: `
<p>視訊畫面裡，桃園外圍站的鐵灰色 <code>RB5009</code> 電源藍燈死死亮著，其餘連接埠漆黑一片，唯獨第二格 <strong><code>ether2</code> 的綠燈呈現一種病態的微弱暗綠</strong>——不閃、不熄、ping 不到、WinBox Neighbors 也完全一片空白。</p>

<p>「幹……最經典的 RB5009 早期魔咒！」阿凱一眼認出那個燈號，「整台機器卡死在開機半路上了！重插電源線都救不回來！」</p>

<p>林予彤看著畫面裡那盞微弱到幾乎讓人不安的綠光，小聲問：「壞掉了嗎？主板燒掉了？」</p>

<p>「未必。」陳柏衡盯著畫面裡還緊緊插在 <code>ether1</code> 和 <code>ether2</code> 上的兩條粗線，眉心微微一動，「先別報廢。<strong>叫他把電表拿出來——我要看這是不是 CPU 引腳電位被殘餘電壓拉低了</strong>。」</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>生活比喻</h4><p><strong>開機卡死微亮 <code>ether2</code></strong> 就像人剛起床還半夢半醒時，耳邊一直響著誤按的門鈴，結果卡在床邊發呆、整個人醒不過來。</p></div>
      <div class="note-section"><h4>硬體彩蛋</h4><p>此症狀為早期批次 RB5009 與社群論壇真實記錄過的經典開機死鎖現象（solid blue power + dim static green <code>ether2</code> LED）。</p></div>
      <div class="note-section"><h4>拓撲示意</h4><div class="topo-wrap"><svg viewBox="0 0 640 100" xmlns="http://www.w3.org/2000/svg"><rect x="110" y="20" width="420" height="60" rx="9" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.8" stroke-width="1.6"/><circle cx="150" cy="50" r="9" fill="#4f94cd"/><text x="150" y="72" text-anchor="middle" fill="currentColor" font-size="9">PWR</text><rect x="200" y="36" width="30" height="26" rx="4" fill="none" stroke="currentColor" stroke-opacity="0.5"/><rect x="242" y="36" width="30" height="26" rx="4" fill="rgba(76,175,80,0.28)" stroke="#66bb6a" stroke-width="1.6"/><text x="257" y="74" text-anchor="middle" fill="#66bb6a" font-size="9.5" font-weight="700">ether2 微亮</text><rect x="284" y="36" width="30" height="26" rx="4" fill="none" stroke="currentColor" stroke-opacity="0.35"/><rect x="326" y="36" width="30" height="26" rx="4" fill="none" stroke="currentColor" stroke-opacity="0.35"/><rect x="368" y="36" width="30" height="26" rx="4" fill="none" stroke="currentColor" stroke-opacity="0.35"/><text x="458" y="54" text-anchor="middle" fill="#d97757" font-size="11.5" font-weight="700">系統卡死無回應</text></svg><div class="topo-caption">圖 59-1：藍燈恆亮搭配 <code>ether2</code> 暗淡靜態綠燈，標誌 RB5009 陷入引導掛起。</div></div></div>
    `
  };

  C[60] = {
    num: 60,
    timeline: "2026 年 12 月 24 日 · 16:55 · 桃園現場視訊 · 引腳電位衝突",
    wordCount: "240",
    readMinutes: "2",
    html: `
<p>電表探針輕輕碰上接口金屬殼時，螢幕上跳出了一個不該存在的小電壓——殘餘電位。</p>

<p>「問題就在這裡！」陳柏衡解釋給予彤聽，「<strong>Armada 7040 CPU</strong> 剛通電那一毫秒，會先偷看主板上的 <strong>Bootstrap（引導選擇接腳）</strong>現在是高電位還是低電位，藉此決定『今天要乖乖從硬碟開機，還是原地等工程師送救援系統（Netinstall）過來』。平常這一切都正常；可是當 <code>ether1</code> 或 <code>ether2</code> 網路線上殘留著一點怪電壓，硬是把接腳往下拉低時，CPU 就以為『啊，主人叫我進 Netinstall 等待模式』——於是它就永遠卡死在門口發呆了！」</p>

<p>阿凱聽懂了對手的算盤，背脊微涼：「Null 想用這招把我們數百台邊緣 RB5009 同時變成磚頭？因為沒人拔掉網路線的話，<strong>就算你遠端把總電源斷開重開一百次，殘餘電位還是把它拉回死鎖！</strong>」</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>生活比喻</h4><p><strong>Bootstrap 引腳衝突</strong>就像電梯開機時如果有人一直壓著維修鈕，電梯每次重啟都以為自己正在檢修中，永遠停在一樓不動。</p></div>
      <div class="note-section"><h4>拓撲示意</h4><div class="topo-wrap"><svg viewBox="0 0 640 110" xmlns="http://www.w3.org/2000/svg"><rect x="24" y="28" width="160" height="54" rx="8" fill="none" stroke="#d97757" stroke-width="1.6"/><text x="104" y="52" text-anchor="middle" fill="#d97757" font-size="11.5" font-weight="700">網路線殘餘電位</text><text x="104" y="69" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="9.5">ether1 / ether2 干擾</text><rect x="240" y="28" width="160" height="54" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.75"/><text x="320" y="52" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="700">Bootstrap 引腳</text><text x="320" y="69" text-anchor="middle" fill="#d97757" font-size="9.5">被拉低 (LOW)</text><rect x="456" y="28" width="160" height="54" rx="8" fill="none" stroke="#d97757" stroke-dasharray="5 3"/><text x="536" y="52" text-anchor="middle" fill="#d97757" font-size="11.5" font-weight="700">誤入 Netinstall</text><text x="536" y="69" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="9.5">原地掛死不進系統</text><line x1="184" y1="55" x2="240" y2="55" stroke="#d97757" stroke-width="1.8"/><line x1="400" y1="55" x2="456" y2="55" stroke="#d97757" stroke-width="1.8"/></svg><div class="topo-caption">圖 60-1：殘餘電壓干擾 Bootstrap 接腳取樣，讓 CPU 陷入開機等待死鎖。</div></div></div>
    `
  };

  C[61] = {
    num: 61,
    timeline: "2026 年 12 月 24 日 · 17:12 · 桃園現場視訊 · 拔線放電冷重啟",
    wordCount: "190",
    readMinutes: "2",
    html: `
<p>「拔光。」陳柏衡對著視訊螢幕只說了兩個字，「<strong>所有網路線、SFP+ 光模組、USB 裝置，連電源線一起全部拔掉，等足十秒鐘放完電。</strong>」</p>

<p>現場駐點人員照做，機櫃裡只剩下空調吹過鐵板的微弱呼嘯。十秒過後，只單獨插上電源線——這次 <code>ether2</code> 沒有再發病似的亮著微綠；幾秒鐘後，熟悉的嗶嗶兩聲開機提示音透過手機麥克風清脆傳了回來！</p>

<div class="cli-block"><span class="log-meta">[admin@TYN-BR-02] &gt; 立即升級 RouterBOOT 韌體</span>/system/routerboard/print
/system/routerboard/upgrade</div>

<p>林予彤長舒一口氣：「原來不是報廢，只要拔光放電就好！」但陳柏衡神色依然嚴謹——如果不把開機選擇鎖死在內建 NAND，下一次遠端波湧來襲時，它一樣會再摔進同一個坑裡。</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>生活比喻</h4><p><strong>拔線冷重啟</strong>就像幫卡死的家電徹底斷電排乾靜電，清零所有誤導感測器的殘餘訊號後再重新醒來。</p></div>
      <div class="note-section"><h4>RouterOS v7 CLI</h4><div class="note-cli"># 升級 RouterOS 後別忘了同步更新 RouterBOOT 韌體（兩者版本分開！）
/system/routerboard/print
/system/routerboard/upgrade</div></div>
      <div class="note-section"><h4>機房彩蛋</h4><p>許多工程師升完 RouterOS 主程式就收工，卻忘了執行 <code>/system/routerboard/upgrade</code> 再重啟，導致舊版 bootloader bug 一直留著。</p></div>
    `
  };

  C[62] = {
    num: 62,
    timeline: "2026 年 12 月 24 日 · 17:25 · 內湖維運中心 · 鎖定 NAND 引導",
    wordCount: "190",
    readMinutes: "2",
    html: `
<p>機器一恢復連線，陳柏衡立刻敲下那一行能在後續暴風雨中救回無數設備命脈的指令：</p>

<div class="cli-block"><span class="log-meta">[admin@TYN-BR-02] &gt; 鎖定開機來源為內建 NAND</span>/system/routerboard/settings/set boot-device=nand-only
/system/routerboard/settings/set cpu-frequency=1400MHz</div>

<p>「原本出廠預設是 <code>nand-if-fail-then-ethernet</code>，只要啟動有一絲遲疑或接腳受擾，它就跑去網路上傻等救援伺服器。」柏衡替予彤畫上重點，「改成 <strong><code>nand-only</code></strong> 之後，它只認自己肚子裡的 NAND，外線怎麼雜訊干擾都不會誤轉彎；順便把動態降頻鎖定在滿血 <code>1400MHz</code>，避免等一下高負載時抽風。」</p>

<p>然而阿凱在旁邊同步用 SSH 和 WinBox 同時連上另一台待測機器按下 <code>/system/reboot</code>，下一秒螢幕居然又卡死在半路——另一個隱藏的 <strong>RouterOS v7 雙重管理死鎖</strong>撞上了他的手。</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>生活比喻</h4><p><strong><code>boot-device=nand-only</code></strong> 就像規定鬧鐘一響只能直接起床走進客廳，禁止先跑去門口等陌生郵差。</p></div>
      <div class="note-section"><h4>RouterOS v7 CLI</h4><div class="note-cli">/system/routerboard/settings/set boot-device=nand-only
# 注意：未來若真需執行 Netinstall 救援，仍可透過長按實體 Reset 按鈕強制進入乙太網路引導</div></div>
      <div class="note-section"><h4>拓撲示意</h4><div class="topo-wrap"><svg viewBox="0 0 640 100" xmlns="http://www.w3.org/2000/svg"><rect x="30" y="24" width="240" height="52" rx="8" fill="none" stroke="#d97757" stroke-dasharray="4 3"/><text x="150" y="54" text-anchor="middle" fill="#d97757" font-size="11">原預設：nand-if-fail-then-ethernet</text><rect x="350" y="24" width="260" height="52" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.8" stroke-width="1.6"/><text x="480" y="54" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="700">鎖定後：nand-only（抗誤引導）</text><line x1="270" y1="50" x2="350" y2="50" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.8"/></svg><div class="topo-caption">圖 62-1：改設 <code>nand-only</code> 徹底關閉日常電位波動誤觸 Netboot 的風險。</div></div></div>
    `
  };

  C[63] = {
    num: 63,
    timeline: "2026 年 12 月 24 日 · 17:50 · 內湖維運中心 · 雙重管理死鎖",
    wordCount: "190",
    readMinutes: "2",
    html: `
<p>「欸！我明明只是想重開一下測試機，WinBox 還掛在旁邊看日誌、SSH 按下 <code>reboot</code>，怎麼整台又掛死了？！」阿凱拍著額頭喊道。</p>

<p>陳柏衡看一眼日誌時間軸，立刻想起早期 <code>RB5009UPr+S+</code> 社群回報過的真實缺陷（<code>v7.5</code> 時代最著名的懸案）：<strong>SSH 與 WinBox 同時在線執行軟體重啟，偶爾會讓核心調度進程互鎖卡死</strong>，最後還是只能跑去機房拔電源線。</p>

<p>「以後遠端維護寫進 SOP：重開機前先關閉多餘的 WinBox 會話，且永遠要確保系統是修補過的新版韌體。」柏衡一邊替阿凱做紀錄，一邊注意到另一組更狡猾的攻擊曲線正在 <code>NEI-EDGE-07</code> 的 <code>10G → 1G</code> 轉發口悄然展開——<strong>微爆發（Micro-burst）丟包</strong>。</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>生活比喻</h4><p><strong>雙重管理死鎖</strong>就像兩位廚師同時衝進廚房關總瓦斯和改菜單，兩手卡死在開關上，誰也沒完成關機。</p></div>
      <div class="note-section"><h4>真實紀錄彩蛋</h4><p>來源筆記本中明確收錄了 <code>RB5009UPr+S+ - Hang on reboot when connected via SSH and Winbox</code> 實案；高風險遠端重啟前關閉冗餘管理連線是穩健習慣。</p></div>
    `
  };

  C[64] = {
    num: 64,
    timeline: "2026 年 12 月 24 日 · 18:45 · 內湖維運中心 · 1.33ms 微爆發丟包",
    wordCount: "220",
    readMinutes: "2",
    html: `
<p>明明每秒平均流量只有四百兆，可 TCP 下載速度卻像漏氣的輪胎一樣，從 <code>950 Mbps</code> 狠狠砸跌到 <code>320 Mbps</code>！連平時極度依賴 UDP 的語音監控卻絲毫不受影響——林予彤愣愣問：「為什麼平均流量根本沒滿，速度卻腰斬了一大半？」</p>

<div class="cli-block"><span class="log-meta">RB5009 (Marvell 88E6393X) 2 Mbit 共享 Buffer 飽和試算</span>2.5G / 10G 入 → 1G 出，僅需約 1.33 ms 即填滿 2 Mbit 緩衝區
→ 觸發 Tail Drop（尾部丟包）→ TCP 壅塞視窗折半崩盤 (950 → ~300–500 Mbps)</div>

<p>「這叫<strong>微爆發（Micro-burst）</strong>！」陳柏衡在白板上畫了一個小水桶，「平均一分鐘只倒一公升水進去，看似很安全；但如果對手把那一公升在 <strong><code>1.33 毫秒</code></strong> 內一次全潑進容量只有 <strong><code>2 Mbit</code></strong> 的小緩衝水桶裡，水就瞬間溢出來掉地上了！對面只要每幾秒潑一次，我們這邊的 TCP 就會不停誤以為網路大塞車而自動減速。」</p>

<p>「難怪之前阿凱想換上 <strong><code>CRS310-8G+2S+IN</code></strong>……」予彤翻開硬體表格，「那顆 Prestera 晶片有 <strong><code>24 Mbit</code></strong> 緩衝區，是 RB5009 的整整十二倍！」</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>生活比喻</h4><p><strong>2 Mbit Buffer Tail Drop</strong> 就像水桶雖小但水管平均流量不大，平常看似沒問題；偏偏有人每隔幾秒就「嘩啦」倒進一大盆水，水滿溢出瞬間 TCP 就嚇得不敢開快了。</p></div>
      <div class="note-section"><h4>緩解方案</h4><div class="note-cli"># 1. 適度啟用 Flow Control（RX/TX Pause Frame）或調高 pfifo-limit (300–500)
# 2. 若涉及多埠 10G/2.5G → 1G 非對稱混速，將交換任務交由 24 Mbit 緩衝之 CRS305 / CRS310 承擔</div></div>
      <div class="note-section"><h4>拓撲示意</h4><div class="topo-wrap"><svg viewBox="0 0 640 110" xmlns="http://www.w3.org/2000/svg"><rect x="24" y="28" width="150" height="54" rx="8" fill="none" stroke="#d97757"/><text x="99" y="52" text-anchor="middle" fill="#d97757" font-size="11.5">10G / 2.5G 突發</text><text x="99" y="69" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="9.5">1.33 ms 微爆發</text><rect x="240" y="24" width="160" height="62" rx="8" fill="none" stroke="#d97757" stroke-width="1.8"/><text x="320" y="50" text-anchor="middle" fill="#d97757" font-size="12" font-weight="700">2 Mbit Buffer</text><text x="320" y="70" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="10">溢位 → Tail Drop</text><rect x="466" y="28" width="150" height="54" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.7"/><text x="541" y="52" text-anchor="middle" fill="currentColor" font-size="11.5">1G 出口</text><text x="541" y="69" text-anchor="middle" fill="#d97757" font-size="9.5">TCP 跌至 ~350 Mbps</text><line x1="174" y1="55" x2="240" y2="55" stroke="#d97757" stroke-width="1.8"/><line x1="400" y1="55" x2="466" y2="55" stroke="#d97757" stroke-width="1.8"/></svg><div class="topo-caption">圖 64-1：RB5009 2 Mbit 共享緩衝區在混速突發下僅 1.33 ms 即引發 Tail Drop。</div></div></div>
    `
  };

  C[65] = {
    num: 65,
    timeline: "2026 年 12 月 24 日 · 19:20 · 內湖維運中心 · 單核窒息日誌",
    wordCount: "220",
    readMinutes: "2",
    html: `
<p>監控總覽明明冷靜地寫著 <strong><code>cpu-load: 25%</code></strong>，可台中一處走光纖撥接的備援點卻毫無預警地斷線了——陳柏衡打開 <code>/tool/profile cpu=all</code>，當場抓到了那個「會說謊的平均值」。</p>

<div class="cli-block"><span class="log-meta">[admin@TCH-EDGE-11] &gt; /tool/profile cpu=all</span>  NAME       CPU0     CPU1    CPU2    CPU3
  pppoe      99.0%     0.0%    0.0%    0.0%   &lt;-- 總平均只有 25%，Core 0 已完全窒息！
[log] pppoe-out1: rcvd LCP TermReq id=0x3</div>

<p>「四個人裡有一個人快暈倒了，另外三個人坐在旁邊納涼，平均起來大家看起來好像還挺輕鬆！」林予彤一眼就懂了為什麼總 CPU 只顯示百分之二十五，「因為 <strong>PPPoE 撥接是單線程</strong>，全部壓在 <strong>Core 0</strong> 身上？」</p>

<p>「沒錯。」陳柏衡指著最後那行真實到不能再真實的斷線日誌 <code>rcvd LCP TermReq id=0x3</code>，「只要持續高頻上傳把 Core 0 塞死，連 LCP 心跳封包都來不及回應，電信端 vBNG 就會把你當成死機踢掉。我們得立刻啟用 <strong>FastTrack</strong> 搭配 RFC 4638 減壓，但——」</p>

<p>他停住手指，聲音微沉：「開了 FastTrack，封包又會繞過我們的深度檢測防火牆。」</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>生活比喻</h4><p><strong>單核窒息</strong>就像一間四個人的辦公室，所有電話全部只轉接給坐在 0 號位的人，經理在外面看平均忙碌度只有 25%，卻不知 0 號位早就累癱斷線了。</p></div>
      <div class="note-section"><h4>RouterOS v7 CLI</h4><div class="note-cli">/tool/profile cpu=all
# 緩解 PPPoE 單核負擔：啟用 FastTrack + 鎖定 cpu-frequency=1400MHz + cpu-flow-control=no</div></div>
      <div class="note-section"><h4>拓撲示意</h4><div class="topo-wrap"><svg viewBox="0 0 640 110" xmlns="http://www.w3.org/2000/svg"><rect x="40" y="24" width="120" height="60" rx="7" fill="rgba(217,119,87,0.18)" stroke="#d97757" stroke-width="1.8"/><text x="100" y="50" text-anchor="middle" fill="#d97757" font-size="12" font-weight="700">CPU 0: 99%</text><text x="100" y="69" text-anchor="middle" fill="currentColor" opacity="0.8" font-size="9.5">PPPoE 塞爆</text><rect x="184" y="24" width="120" height="60" rx="7" fill="none" stroke="currentColor" stroke-opacity="0.45"/><text x="244" y="58" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="12">CPU 1: 0%</text><rect x="328" y="24" width="120" height="60" rx="7" fill="none" stroke="currentColor" stroke-opacity="0.45"/><text x="388" y="58" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="12">CPU 2: 0%</text><rect x="472" y="24" width="120" height="60" rx="7" fill="none" stroke="currentColor" stroke-opacity="0.45"/><text x="532" y="58" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="12">CPU 3: 0%</text></svg><div class="topo-caption">圖 65-1：總平均負載僅 25%，實則單核 100% 觸發 <code>rcvd LCP TermReq id=0x3</code> 斷線。</div></div></div>
    `
  };

  C[66] = {
    num: 66,
    timeline: "2026 年 12 月 24 日 · 20:05 · 內湖維運中心 · 速度與安全抉擇",
    wordCount: "160",
    readMinutes: "2",
    html: `
<p><strong>FastTrack</strong> 是 RouterOS 的招牌神器：一按下去，Core 0 負載從 <code>99%</code> 瞬間狂瀉到 <strong><code>11%</code></strong>，網頁秒開、撥接穩得像石頭。代價只有一個——已建立的連線會直接跳過 <code>mangle</code>、<code>queue</code> 以及完整狀態檢測。</p>

<p>「這就是維運永遠逃不掉的兩難。」陳柏衡沒有全部一刀切，而是只針對合法內網業務前綴開放 FastTrack，同時明確排除所有涉及 <code>198.51.100.0/24</code>、<code>203.0.113.0/24</code> 與 <code>AS65530</code> 網段的連線，逼可疑封包乖乖排隊受檢。</p>

<p>林予彤在筆記本上重重記下一句話：<em>「給自己人開 VIP 快速通關，把可疑行李全趕回慢車道逐一 X 光檢查。」</em></p>
    `,
    noteHtml: `
      <div class="note-section"><h4>生活比喻</h4><p><strong>選擇性 FastTrack</strong> 就像機場的自動通關閘門：驗證無誤的常客走快速通道省人力，可疑名單一律導回人工檢查台慢慢掃描。</p></div>
      <div class="note-section"><h4>RouterOS v7 CLI</h4><div class="note-cli"># 將惡意或需 DPI 監控的位址排除於 fasttrack-connection 規則之外
/ip/firewall/filter/add chain=forward action=fasttrack-connection \
  connection-state=established,related dst-address-list=!NO-FASTTRACK hw-offload=yes</div></div>
      <div class="note-section"><h4>工程提醒</h4><p>FastTrack 與 IPsec Policy 流量、部分 Simple Queue / Mangle 衝突，務必在測試後再套用排除清單。</p></div>
    `
  };
})();
