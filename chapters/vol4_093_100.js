(function () {
  const C = window.NOVEL_CHAPTERS;

  C[93] = {
    num: 93,
    timeline: "2026 年 12 月 25 日 · 07:28 · 內湖維運中心 · 萬兆反向壓制",
    wordCount: "130",
    readMinutes: "2",
    html: `
<p>就在桃園廢棄機房外圍一條尚未完全斷電的備用逃逸線試圖向外推送最後一包壓縮日誌時，陳柏衡協調鄭國榮與內湖主控 <code>CRS317</code> 透過受控隔離網段之 <strong>10G SFP+ 光口</strong> 進行精準的流量壓制與 RST/阻斷封鎖，硬生生將對方最後那條細弱的傳輸通道徹底切斷。</p>

<p>監控螢幕上的外連曲線在 <code>07:29:04</code> 啪地歸零——沒有任何一個位元組能再離開這座島嶼。</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>工程與法規備註</h4><p>現實網路維運反制須嚴守合法授權範圍，切勿對第三方公網目標發動未經授權之流量攻擊；小說情節中係由官方專案與電信 NOC 協調於受控隔離迴路內進行截斷阻絕。</p></div>
    `
  };

  C[94] = {
    num: 94,
    timeline: "2026 年 12 月 25 日 · 07:55 · 內湖維運中心 · 最後的後門",
    wordCount: "150",
    readMinutes: "2",
    html: `
<p>柏衡回到內湖時，陽光已經照乾了柏油路一半的水氣。但他還沒忘了周承軒在鐵門前說的那句話——他們翻開從廢棄機房帶回的硬碟映像與舊版 <strong>RouterBOOT</strong> 韌體傾印檔，果然在最底層的備用區段發現了一道隱蔽的低階觸發指令。</p>

<div class="cli-block"><span class="log-meta">舊版主 Bootloader (RouterBOOT) 鑑識摘錄</span>offset 0x1F4A0: [legacy-hook] if (magic_frame==0x0819) jump aux_init
# 主韌體遭寫入暗門；備用出廠 Backup RouterBOOT 仍保持乾淨原始狀態！</div>

<p>「所以就算重灌了 RouterOS 系統，只要舊版主 <code>RouterBOOT</code> 還留著，這道暗門依然躺在硬體最底下！」林予彤臉色微微一變。</p>

<p>陳柏衡平靜點頭：「所以最後一刀，得靠我們的拇指。」</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>生活比喻</h4><p><strong>主／備用雙 Bootloader</strong> 就像手機裡有兩套起床鬧鐘：主鬧鐘被動了手腳，只要長按實體開機暗鍵改用「出廠唯讀備用鬧鐘」叫醒機器，就能完全繞過被竄改的部分。</p></div>
    `
  };

  C[95] = {
    num: 95,
    timeline: "2026 年 12 月 25 日 · 08:20 · 內湖 B2 機房 · 物理硬體重置",
    wordCount: "170",
    readMinutes: "2",
    html: `
<p>B2 冷通道裡，空調早就完全恢復了爽冽的 <code>19°C</code>。陳柏衡與阿凱、林予彤三人站在 <code>NEI-EDGE-07</code> 這台從第 1 回陪他們熬到現在的鐵灰盒子前。拔電、用細迴紋針<strong>穩穩按住實體 Reset 按鈕</strong>、重新插電——直到面板燈號閃過代表載入「<strong>Backup RouterBOOT（備用引導韌體）</strong>」的節奏，再重新覆寫回乾淨簽章的官方主韌體。</p>

<p>這次陳柏衡把迴紋針遞給了予彤：「最後一台，換你按。」</p>

<p>她吸了一口氣，穩穩按下那顆微小的觸感開關。喀噠一聲，清脆得像替這個漫長的冬夜畫下了一個真正的句點。</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>硬體備註</h4><p>幾乎所有 MikroTik RouterBOARD 皆具備雙份引導程式（Primary 與唯讀 Backup RouterBOOT）。按住 Reset 鍵通電時會優先以 Backup Bootloader 引導，可在主韌體異常時救磚淨化。</p></div>
    `
  };

  C[96] = {
    num: 96,
    timeline: "2026 年 12 月 25 日 · 09:40 · 內湖維運中心 · 零日補丁發布",
    wordCount: "190",
    readMinutes: "2",
    html: `
<p>上午九點四十，隨著事件通報與漏洞分析報告正式提交至原廠安全團隊，MikroTik 官方與全球資安社群同步釋出了緊急安全修補更新（呼應 NotebookLM 來源中 <strong>RouterOS v7.25</strong> 所修補的 <code>CVE-2026-31431</code>、<code>CVE-2026-67280</code> 等底層與引導相關修復，以及強化後的開機失敗自動重啟保護機制）。</p>

<p>蘇志偉紅著眼眶、卻難得挺直腰板掛斷部長室的結案確認電話：「全體專案同仁記大功。對了柏衡——媒體那邊統一統一口徑為『年末例行資安演練順利完成』，真正的調查報告列為內部機密存檔。」</p>

<p>「這樣最好。」陳柏衡微笑著回答，「讓大家安心吃聖誕午餐就好。」</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>技術呼應</h4><p>依據使用者 NotebookLM 筆記本所列 RouterOS <code>7.25 [stable] (2026-10-22)</code> 更新紀錄，包含修復 <code>CVE-2026-31431</code>、<code>CVE-2026-67280</code> 以及 boot-failure auto-reboot 保護機制。</p></div>
    `
  };

  C[97] = {
    num: 97,
    timeline: "2026 年 12 月 25 日 · 13:15 · 內湖維運中心 · Zero-Trust 重構",
    wordCount: "120",
    readMinutes: "2",
    html: `
<p>午後，整組人依據 <strong>MTCSE</strong> 安全標準框架，為全台數百台基礎設施重新鋪上了一層紮實的 <strong>Zero-Trust（零信任）</strong> 護甲：</p>

<div class="cli-block"><span class="log-meta">零信任重構核心檢查清單（RouterOS v7.25）</span>1. 關閉非必要 L2 管理面 (mac-server=none, MNDP 限定 OOB)
2. 全面啟用 2-factor SSH (7.21+) 與來源 IP 白名單
3. Bridge 啟用 ingress-filtering + Dynamic ARP Inspection + IP Source Guard
4. OSPF Underlay (Loopback + PtP) + iBGP (force-self) + BFD + IPsec PPK/QKD
5. 無線與環境監控導入 WinBox 4.3+ WiFi Spectral Scan 定期排查異常射頻干擾</div>

<p>林予彤把這五條逐一抄進點陣筆記本新開的後頁，字跡比七天前剛值夜班時更加沈穩篤定。「如果七天前的我看到這五條，大概會以為是在唸咒語。」她笑著說，「現在覺得每一條背後，都有一個半夜喝冷咖啡的故事。」</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>生活比喻</h4><p><strong>Zero-Trust（零信任）</strong>就像銀行裡不再預設「只要走進大廳的都是自己人」，每一道門、每一張卡片、每一次跨區操作都要重新驗明正身。</p></div>
      <div class="note-section"><h4>RouterOS 新功能亮點</h4><p>結合 NotebookLM 筆記本：<code>2-factor SSH (7.21+)</code>、<code>Dynamic ARP Inspection / IP Source Guard (7.25)</code> 與 <code>WinBox 4.3+ WiFi Spectral Scan</code> 頻譜掃描。</p></div>
    `
  };

  C[98] = {
    num: 98,
    timeline: "2026 年 12 月 25 日 · 16:30 · 內湖維運中心 · 綠燈全亮",
    wordCount: "210",
    readMinutes: "2",
    html: `
<p>下午四點三十分，內湖維運中心的三面拼接大螢幕，終於迎來了這七天裡最平靜、也最令人想深吸一口氣的一刻。</p>

<p>從台北、桃園、新竹、台中、嘉義、台南一路排到高雄與花東——<strong>兩百一十四座節點</strong>的 OSPF 鄰居狀態，齊刷刷回歸了柔和清透的綠色 <strong><code>Full</code></strong>。沒有四秒一次的丟包毛刺、沒有異常發燙的散熱片、沒有暗淡詭異的 <code>ether2</code> 綠燈。</p>

<p>阿凱靠在椅子上伸了個震天響的懶腰：「拜託誰去幫我買兩份鹽酥雞慶祝——不要九層塔！」</p>

<p>蘇志偉站在玻璃窗前看著滿牆綠燈，轉頭對這群熬了整整一週的人輕輕鞠了半個躬：「辛苦了。大家今晚通通放假。」</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>工程備註</h4><p>監控儀表板「全綠」從來不是終點，而是持續校對基線（DDM 光功率、CPU 各核心分布、Bridge Host 數量與 Syslog 心跳完整性）的開始。</p></div>
    `
  };

  C[99] = {
    num: 99,
    timeline: "2026 年 12 月 25 日 · 17:12 · 內湖維運中心 · 最後一個數據包",
    wordCount: "340",
    readMinutes: "2",
    html: `
<p>大廳裡的人漸漸散去，黃振豪臨走前難得有點彆扭地拍了拍陳柏衡肩膀，小聲說了句「這次多虧你們壓住沒急著結案，下禮拜換我請大家吃火鍋」。阿凱也揹著他的工具包與標籤機晃出門去買宵夜兼補眠。</p>

<p>窗外台北十二月底的黃昏染上一層極柔的淡橘與冷藍。陳柏衡打開側錄視窗，看著曾經連著廢棄機房與 <code>AS65530</code> 最後一條殘餘管理 TCP 連線，安安靜靜走完了最後一次告別握手。</p>

<div class="cli-block"><span class="log-meta">Packet Capture — 最後一條殘留連線終止</span>17:12:44.018204  203.0.113.10:443  &gt; 198.51.100.200:51820  [FIN, ACK]
17:12:44.024118  198.51.100.200:51820 &gt; 203.0.113.10:443  [FIN, ACK]
17:12:44.024501  203.0.113.10:443  &gt; 198.51.100.200:51820  [ACK]   -- connection closed.</div>

<p>沒有爆炸，沒有歡呼。只有一行乾淨俐落的 <code>TCP FIN-ACK</code>——這條糾纏了五年的影之網路，在禮貌而精確的訊號交換中徹底畫上休止符。</p>

<p>林予彤站在他旁邊，靜靜看著螢幕上停格的 <code>connection closed.</code>，忽然想起這七天裡他們一起吃過的蛋餅、雞腿便當、飯糰、冬至紅豆湯圓，還有那台永遠安靜吹著冷風的 <code>NEI-EDGE-07</code>。</p>

<p>「結束了嗎？」她輕聲問。</p>

<p>陳柏衡沒有馬上答。他伸手拿起桌槽上那只藍底白字的透明夾鏈袋，把背面那層翹起的舊防水膜輕輕掀開了半公釐——<strong>裡面竟然還夾著一張薄如蟬翼、只有指尖大的微型備忘紙條。</strong></p>
    `,
    noteHtml: `
      <div class="note-section"><h4>生活比喻</h4><p><strong>TCP FIN-ACK</strong> 就像講完電話時禮貌地互道「掰掰」「好，掰掰」，確認雙方都聽到了再各自掛上話筒，乾淨俐落。</p></div>
      <div class="note-section"><h4>拓撲示意</h4><div class="topo-wrap"><svg viewBox="0 0 640 110" xmlns="http://www.w3.org/2000/svg"><rect x="30" y="28" width="140" height="52" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.75"/><text x="100" y="58" text-anchor="middle" fill="currentColor" font-size="11.5">骨幹端</text><rect x="470" y="28" width="140" height="52" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.55" stroke-dasharray="4 3"/><text x="540" y="58" text-anchor="middle" fill="currentColor" opacity="0.65" font-size="11.5">舊暗網終止</text><line x1="170" y1="42" x2="470" y2="42" stroke="currentColor" stroke-opacity="0.75" stroke-width="1.5"/><text x="320" y="37" text-anchor="middle" fill="currentColor" font-size="10">FIN-ACK →</text><line x1="470" y1="64" x2="170" y2="64" stroke="currentColor" stroke-opacity="0.75" stroke-width="1.5"/><text x="320" y="79" text-anchor="middle" fill="currentColor" font-size="10">← FIN-ACK / ACK (closed)</text></svg><div class="topo-caption">圖 99-1：最後一次 TCP FIN-ACK 四向揮手，正式關閉舊暗網連線。</div></div></div>
    `
  };

  C[100] = {
    num: 100,
    timeline: "2026 年 12 月 25 日 · 18:05 · 內湖 B2 機房 · 終章",
    wordCount: "650",
    readMinutes: "2",
    html: `
<p>那張薄薄的微型紙條上，用顧廷安那手熟悉的斜體字，靜靜寫著一串只有半截的後量子雜湊值，以及一個完全不屬於台灣本土任何已知機房網段的私有座標代碼：</p>

<div class="cli-block"><span class="log-meta">夾藏於 TY-RELAY / 2021.08 標籤背面的微型字條</span>KTA · PPK-SHA256: 9f4e•••a819  |  GW2: pending  |  "Keep the light green, Po-Heng."</div>

<p>陳柏衡安靜盯著那句 <em>Keep the light green, Po-Heng</em>，很久很久沒有說話。五年前他以為顧廷安只是累了、認輸了、悄悄離場了；直到今天他才明白，那位總愛在桃園涼麵攤前叨唸著「省三分鐘債三天」的師父，當年之所以轉身走入暗處，或許是因為他早就看見了<strong>第二層</strong>。</p>

<p>傍晚六點零五分，最後一批白班交接完畢。內湖 B2 機房裡只剩下陳柏衡與林予彤兩個人。</p>

<p>他關掉手邊筆電上的最後一個 <strong>WinBox</strong> 視窗，站在成排平穩閃爍著翠綠燈光的機櫃走道中央，把那只跟了自己五年的舊款藍色標籤機，輕輕放進林予彤手裡，又順手把那只夾鏈袋連同半截 PPK 雜湊紙條遞給了她看過一眼，才收進內袋。</p>

<p>「予彤，明天開始你的實習期正式評核過了，副理簽了轉正推薦單。」柏衡轉頭看她，語氣和平常一樣平淡，眼裡卻藏不住一點只有她看得出來的溫柔，「這只標籤機歸你。以後機櫃裡每一條線、每一個註解，別偷懶。」</p>

<p>林予彤低頭接過還帶著掌心溫度的舊藍色標籤機，手指輕輕摸過機身上早就磨褪色的漆面。她沒有哭也沒有喊口號，只悄悄印出一張全新的藍底白字貼紙，貼在自己那本寫滿了一百頁三色筆記的點陣本封面上——</p>

<p><code>0.0.0.0/0 · 預設閘道：還在對帳中</code>。</p>

<p>「那……」她抬起頭，嘴邊帶著一點俏皮又安穩的笑意，「你剛剛說的『第二層』，還有那家巷口沒加醬油膏的起司蛋餅……明年你要繼續帶我查嗎？」</p>

<p>陳柏衡微微一笑，推開厚重的防火門，讓走廊暖黃色的光落進這座再也不孤單的機房。</p>

<p>「好。明天早上，我們從新的預設閘道開始。」</p>

<p>身後數百台 <code>RB5009</code> 與 <code>CCR</code> 的指示燈靜靜明滅，像一整座沉睡又警覺的城市脈搏。第一戰已經落幕；而遠處某個尚未被點亮的未知閘道背後，另一個屬於師徒與下一代的全新故事，才剛剛準備敲響下一個封包。</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>全書完｜《黑盒拓撲：零日路由》100 回圓滿收束</h4><p>恭喜你讀完四卷 100 回！從第 1 回〈廣播風暴〉的 <code>0.0% → 5.1%</code> 丟包毛刺出發，我們一起走過了實體層、二層交換、動態路由、硬體晶片陷阱，直到最後的 <code>TCP FIN-ACK</code> 與全新的 <code>0.0.0.0/0</code> 預設閘道。</p><p><strong>續作伏筆保留：</strong>顧廷安留下的半截 <code>PPK-SHA256</code> 與 <code>GW2: pending</code>，以及接下舊藍色標籤機、從實習生蛻變為正式工程師的林予彤——若未來有續作，將正式邁入後量子 QKD／跨國骨幹與顧廷安下落之謎。</p></div>
      <div class="note-section"><h4>終章紀念圖｜全新的 Zero-Trust 防線</h4><div class="topo-wrap"><svg viewBox="0 0 640 120" xmlns="http://www.w3.org/2000/svg"><rect x="24" y="26" width="168" height="68" rx="9" fill="none" stroke="currentColor" stroke-opacity="0.8" stroke-width="1.6"/><text x="108" y="54" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">214 座骨幹節點</text><text x="108" y="75" text-anchor="middle" fill="#66bb6a" font-size="10.5">OSPF Full · Zero-Trust</text><rect x="236" y="26" width="168" height="68" rx="9" fill="none" stroke="currentColor" stroke-opacity="0.8" stroke-width="1.6"/><text x="320" y="54" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">IPsec PPK / 2FA</text><text x="320" y="75" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="10">v7.25 · 全面淨化完成</text><rect x="448" y="26" width="168" height="68" rx="9" fill="none" stroke="#d97757" stroke-dasharray="5 3"/><text x="532" y="54" text-anchor="middle" fill="#d97757" font-size="12" font-weight="700">0.0.0.0/0 · GW2</text><text x="532" y="75" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="10">KTA 續作伏筆待解</text><line x1="192" y1="60" x2="236" y2="60" stroke="#66bb6a" stroke-width="1.8"/><line x1="404" y1="60" x2="448" y2="60" stroke="#d97757" stroke-width="1.6" stroke-dasharray="4 3"/></svg><div class="topo-caption">圖 100-1：預設閘道重新亮綠，第二層故事靜候啟航。感謝閱讀！</div></div></div>
    `
  };
})();
