(function () {
  const C = window.NOVEL_CHAPTERS;

  C[67] = {
    num: 67,
    timeline: "2026 年 12 月 24 日 · 21:00 · 內湖維運中心 · 硬體密碼引擎",
    wordCount: "170",
    readMinutes: "2",
    html: `
<p>在進一步追查暗網加密效能時，陳柏衡注意到 RB5009 內建的 <strong>SafeXcel（EIP-97 系列硬體加速引擎）</strong> 在處理特定長度封包（<code>hw-aead</code>）時，偶爾出現令人費解的微秒級時序差異——恰好能成為時序側信道分析的突破口。</p>

<div class="cli-block"><span class="log-meta">[admin@NEI-EDGE-07] &gt; /ip/ipsec/installed-sa/print detail</span> 0  H  enc-algorithm=aes-gcm enc-key-size=256   (H = SafeXcel 硬體加密加速)</div>

<p>「Null 不只想現在偷看，他還利用這種舊型封包填充與時序差異，把高價值金鑰資訊悄悄錄回海外儲存陣列——這就是資安圈最頭痛的 <strong>『現在蒐集、未來解密（Harvest Now, Decrypt Later）』</strong>。」柏衡眉心沉了下來，提醒阿凱把「未來導入 <strong>RFC 8784 PPK 後量子預共享金鑰</strong> 與 <strong>QKD</strong> 整合概念」排進卷四重構白皮書。</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>生活比喻</h4><p><strong>現在蒐集、未來解密</strong>就像小偷現在打不開你的保險箱，就先整箱搬回家藏著，等十年後發明萬能開鎖工具（量子電腦）再打開。</p></div>
      <div class="note-section"><h4>NotebookLM 新技術呼應</h4><p>RouterOS v7.21+ 已開始導入 <strong>QKD / IPsec PPK（Post-Quantum Pre-shared Key, RFC 8784）</strong>概念，用以補強傳統 ECDH/RSA 金鑰交換對量子威脅的脆弱性。</p></div>
    `
  };

  C[68] = {
    num: 68,
    timeline: "2026 年 12 月 24 日 · 21:45 · 內湖維運中心 · 容器後門甦醒",
    wordCount: "190",
    readMinutes: "2",
    html: `
<p>幾分鐘後，卷一第 17 回悄悄躺進 <code>NEI-EDGE-07</code> 內建快閃區的 <strong><code>.cache_diag/sys_idx.tar.bin</code></strong>，終於自己醒了過來。</p>

<div class="cli-block"><span class="log-meta">[admin@NEI-EDGE-07] &gt; /container/print</span> 0 R name="idx-worker" interface=veth-shadow root-dir=.cache_diag/ctr
    status=running logging=yes</div>

<p>「它真的在路由器裡面跑起了一座輕量級 <strong>Docker Container</strong>！」阿凱幾乎跳起來，「而且你看它的 <code>veth-shadow</code> 虛擬網卡，直接橋接在我們之前清查過的內網區裡！」</p>

<p>林予彤盯著 <code>logging=yes</code> 與 <code>root-dir=.cache_diag/ctr</code>，臉色陡然發白：「等等！柏衡哥，你說過 <strong>RB5009 只有 1 GB 內建 NAND，而且 L5 授權綁在裡面</strong>……如果它故意開著高頻日誌寫入，它是不是打算直接把這台路由器的硬碟寫到永久報廢？！」</p>

<p>陳柏衡沒有浪費半秒，立刻通知南港與內湖現場：「啟動 <strong>CRS317 二層硬體隔離</strong>，先把這條失控節點從核心光纖網路上切出來！」</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>生活比喻</h4><p><strong>RouterOS Container 後門</strong>就像房子裡面偷偷蓋了一間違建小工作室，裡面裝了小型發電機與碎紙機——如果不把這個違建搬到外接倉庫（USB SSD），它很快就會把房子原本的地基（1 GB NAND）磨穿。</p></div>
      <div class="note-section"><h4>RouterOS v7 CLI</h4><div class="note-cli">/container/print
/interface/veth/print
# RouterOS 7.25 強化：需 container device-mode 才允許啟用 swap；
# 且卡住容器 shell 時可按 Ctrl-] 跳脫</div></div>
    `
  };

  C[69] = {
    num: 69,
    timeline: "2026 年 12 月 24 日 · 22:05 · 內湖與南港 · 核心光纖硬體隔離",
    wordCount: "120",
    readMinutes: "2",
    html: `
<p>陳柏衡直接登入核心匯聚層 <strong><code>CRS317-1G-16S+RM</code></strong>，在交換晶片硬體層一刀落下——不刪帳號、不重開機，直接把連往異常節點的那一條 10G SFP+ 光口鎖進獨立隔離 VLAN 並關閉 <code>l3-hw-offloading</code>。</p>

<div class="cli-block"><span class="log-meta">[admin@NKG-CRS317-CORE] &gt; 二層硬體隔離執行</span>/interface/ethernet/switch/port/set sfp-sfpplus4 l3-hw-offloading=no
/interface/bridge/port/set [find interface=sfp-sfpplus4] pvid=999 comment="QUARANTINE"</div>

<p>「這叫『用硬體切斷硬體』。」阿凱看著監控表上瞬間停止擴散的異常封包，終於狠狠鬆了口氣，「既然軟體防火牆被 L3HW 繞過去，我們就在 CRS317 的矽晶片門口把閘門直接拉下來。」</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>生活比喻</h4><p>當壞人找到繞過警衛的地下道時，最穩當的方法不是再多請一個警衛，而是直接把那段隧道口的鐵捲門在硬體層放下來。</p></div>
      <div class="note-section"><h4>工程備註</h4><p>利用 CRS317 等核心交換機的獨立隔離 VLAN（Quarantine VLAN）進行二層圍堵，可同時保留異常設備的現場狀態以供鑑識，避免證據消失。</p></div>
    `
  };

  C[70] = {
    num: 70,
    timeline: "2026 年 12 月 24 日 · 22:30 · 內湖維運中心 · 快閃寫入耗盡",
    wordCount: "130",
    readMinutes: "2",
    html: `
<p>隔離完不到三分鐘，被圈禁起來的那台 <code>idx-worker</code> 容器立刻啟動了最後一招魚死網破——<strong>高頻寫爆 NAND 快閃記憶體</strong>。</p>

<div class="cli-block"><span class="log-meta">[admin@NEI-EDGE-07] &gt; /system/resource/print（異常觀察）</span>       free-hdd-space: 12.4MiB   (每秒瘋狂寫入隨機亂數日誌！)
    bad-blocks: 0.4% → 1.1%</div>

<p>「<code>bad-blocks</code> 在漲！」林予彤看著那個跳動的百分比，手心全是冷汗，「再寫下去，它連同 <code>RouterOS L5</code> 授權都會被永遠磨毀變磚！」</p>

<p>「搶停容器！」陳柏衡果斷執行 <code>/container/stop [find name="idx-worker"]</code> 並透過 <code>/system/device-mode</code> 排隊收回容器權限。<code>free-hdd-space</code> 總算停在了危險的 <code>9.8 MiB</code>——差一點點，這台從第 1 回陪他們到現在的 <code>NEI-EDGE-07</code> 就永遠醒不過來了。</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>生活比喻</h4><p><strong>NAND 寫入耗盡</strong>就像把一本筆記本同一頁不停用橡皮擦反覆擦寫一萬次，最後整張紙破掉再也寫不上字——而且你的大門鑰匙（L5 授權）就畫在那張紙上。</p></div>
      <div class="note-section"><h4>RB5009 重要守則</h4><p>所有會高頻寫入的 Docker Container、代理快取或長期日誌，<strong>一律改掛載至外接 USB 3.0 SATA SSD</strong>，切勿寫入內建 1 GB NAND！</p></div>
    `
  };

  C[71] = {
    num: 71,
    timeline: "2026 年 12 月 24 日 · 23:05 · 內湖測試區 · Proxmox 蜜罐誘捕",
    wordCount: "170",
    readMinutes: "2",
    html: `
<p>硬體隔離攔住了毀滅，卻也差點失去對方的下一步指令。陳柏衡早就在內湖獨立的 <strong>Proxmox VE</strong> 虛擬機叢集上預先架好了一座高仿真 <strong>Cowrie Honeypot（SSH/Telnet 誘餌蜜罐）</strong>——偽裝成另一台還沒被隔離、開著 <code>svc-audit</code> 的邊緣節點。</p>

<p>十五分鐘後，魚真的上鉤了。</p>

<div class="cli-block"><span class="log-meta">Cowrie Honeypot 捕獲之指令序列（隔離環境錄製）</span>&gt; /system/routerboard/settings/set boot-device=ethernet
&gt; :execute script="/interface/ethernet/poe/power-cycle [find]"
&gt; /system/reboot   # payload-tag: TYN-2021-FINAL</div>

<p>「抓住他的底牌了！」阿凱激動得握緊拳頭，「他準備一口氣改寫全台邊緣站點的 <code>boot-device</code>，再搭配供電波動，把所有 RB5009 同時打入開機死鎖！」</p>

<p>而在對照那台已經死鎖的桃園舊樣本機時，陳柏衡把焊接好的 <strong>10-pin JTAG 排針</strong>推上了防靜電工作台。</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>生活比喻</h4><p><strong>Cowrie Honeypot（蜜罐）</strong>就像警方佈置的假銀行金庫，讓小偷安心進來展示他帶了哪些破鎖工具，把作案手法一次錄個清清楚楚。</p></div>
      <div class="note-section"><h4>工程備註</h4><p>誘餌環境必須透過獨立 VLAN 與實體防火牆徹底隔離於生產網之外，僅開放最小限度之監看出口。</p></div>
    `
  };

  C[72] = {
    num: 72,
    timeline: "2026 年 12 月 24 日 · 23:45 · 內湖 B2 焊接室 · JTAG 針腳對決",
    wordCount: "200",
    readMinutes: "2",
    html: `
<p>烙鐵頭冒出一縷淡淡的松香白煙，阿凱穩穩地將排針焊上了那塊送回內湖鑑識的死鎖主板 <strong><code>10-pin JTAG Header</code></strong>。接上邏輯分析儀與 OpenOCD 除錯器後，陳柏衡繞過了已經卡死的作業系統，直接從物理晶片層讀出了還殘留在 RAM 記憶體裡的一小段明文緩衝。</p>

<div class="cli-block"><span class="log-meta">JTAG 記憶體轉儲切片（唯讀鑑識）</span>0x084F2100: "trigger_time=2026-12-25 00:30:00 +0800"
0x084F2140: "key_ref=KTA_2021_0819_BACKDOOR"</div>

<p>林予彤盯著螢幕上那三個縮寫字母：<strong><code>KTA</code></strong>。</p>

<p>「<code>Ku Ting-An</code>……顧廷安？！」她的聲音輕輕發抖。</p>

<p>陳柏衡沒有立刻說話，喉頭像被什麼輕輕堵住了半秒。他不相信師父會去毀掉自己親手蓋起來的國家網路——可 <code>trigger_time=2026-12-25 00:30:00</code> 就在四十五分鐘後，而且這份程式碼用的確實是只有顧廷安習慣寫的那套縮寫命名！</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>生活比喻</h4><p><strong>JTAG 針腳除錯</strong>就像醫生在病人昏迷不醒時直接接上腦波儀，不經過語言回答也能直接讀取記憶體裡最後殘留的畫面。</p></div>
      <div class="note-section"><h4>關鍵提醒</h4><p>JTAG 屬於底層物理鑑識手段，僅限已下線之鑑識樣本板操作，須嚴格遵守防靜電與低壓準位（如 1.8V / 3.3V）匹配規範以免燒毀晶片。</p></div>
    `
  };

  C[73] = {
    num: 73,
    timeline: "2026 年 12 月 25 日 · 00:08 · 內湖 B2 機房 · 過熱降頻危機",
    wordCount: "170",
    readMinutes: "2",
    html: `
<p>聖誕節剛跨過午夜，原本低沉穩定的機房空調轟鳴突然「喀」一聲斷了——有人切斷了 B2 備援空調控制迴路！</p>

<p>不過短短十分鐘，冷通道溫度計從 <code>19°C</code> 飆過 <code>34°C</code>，無風扇鋁合金散熱的 <code>RB5009</code> 晶片內部溫度一路衝破了 <strong><code>75°C</code></strong> 警戒線！</p>

<div class="cli-block"><span class="log-meta">[admin@NEI-EDGE-07] &gt; /system/health/print</span>  cpu-temperature: 78C   (觸發 Thermal Throttling 自動降頻！)
  cpu-frequency:   1400MHz → 700MHz   (延遲大幅抖動)</div>

<p>「熱得像烤箱一樣！」林予彤幫阿凱扛著兩台工業循環扇衝進通道口，長髮全被熱氣吹亂。陳柏衡一邊通知大樓總務緊急手動復歸空調斷路器，一邊盯著另一條警告燈號——就在溫度飆升的同一分鐘，供電監控也開始劇烈晃動起來。</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>生活比喻</h4><p><strong>過熱降頻（Thermal Throttling）</strong>就像長跑選手發燒到 40 度時，大腦為了保護身體不受傷，強迫雙腳自動放慢一半速度，延遲立刻劇烈抖動。</p></div>
      <div class="note-section"><h4>RouterOS v7 CLI</h4><div class="note-cli">/system/health/print
# 建議對核心設備設定溫度監控告警，避免無風扇機型在空調故障後悄悄降頻雪崩</div></div>
    `
  };

  C[74] = {
    num: 74,
    timeline: "2026 年 12 月 25 日 · 00:22 · 內湖 B2 機房 · PoE 電壓波動",
    wordCount: "200",
    readMinutes: "2",
    html: `
<p><code>RB5009</code> 最強悍的硬體特色之一，是它的 <strong>三路電壓優先權（3-way Voltage Priority）</strong>：<code>PoE-In</code>（ether1）、<code>DC Jack</code> 與側面 <code>2-Pin 端子台</code>（皆支援 24–57V DC），能在<strong>微秒級內無重啟切換到最高電壓那一路</strong>。</p>

<p>但此刻對手正是利用這份設計，遠端讓上游 PoE 供電交換器在 <code>48V</code> 與 <code>24V</code> 之間瘋狂跳動，逼得部分沒有接穩 <code>2-Pin</code> 備援電源的舊站點主板不斷觸發電源保護與重置邏輯！</p>

<p>「快把內湖跟南港備援櫃的 <code>2-Pin</code> 獨立直流鎖到 <strong><code>52V</code></strong>！」阿凱擦著汗在排插旁喊著，「只要我們自己的直流電壓高於對方製造的 PoE-In 波動，它就再也搶不走電源主導權！」</p>

<p>然而看了一眼牆上紅字時鐘——<code>00:29:50</code>。</p>
<p>他們已經來不及逐一去鎖全台兩百座邊緣站點了。</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>生活比喻</h4><p><strong>三路電壓優先權</strong>就像三條水壓不同的水管同時接進屋子，哪一條水壓最高就自動喝那一條，平時停一條完全無感；但如果有人故意讓最高壓那條忽高忽低亂跳，就會造成整棟屋子水壓不穩。</p></div>
      <div class="note-section"><h4>RB5009 硬體特性</h4><p><code>PoE-In (ether1)</code>、<code>DC Jack</code>、側面 <code>2-Pin 端子台</code> 皆支援 24–57V DC；自動無縫選擇最高電壓來源。</p></div>
    `
  };

  C[75] = {
    num: 75,
    timeline: "2026 年 12 月 25 日 · 00:30 · 內湖維運中心 · 卷三終章",
    wordCount: "600",
    readMinutes: "2",
    html: `
<p><strong><code>2026 年 12 月 25 日，00:30:00</code>。</strong></p>

<p>聖誕節的第一個半小時，整座內湖維運中心的三面監控大牆在短短八秒鐘之內，像是有人關掉了一整座城市的聖誕燈火般，由一片溫潤的綠，無聲無息地一片一片翻成刺眼的灰白與深紅。</p>

<p>桃園外圍、新竹竹科邊緣、台中十一號站、台南轉接、高雄港區……螢幕右上角的在線節點統計瘋狂墜落：<code>214 → 178 → 121 → 64 → 28</code>。</p>

<p>所有事先沒有來得及鎖定 <code>nand-only</code>、又沒切斷外線殘餘電位干擾的早期批次 <code>RB5009</code>，在這一秒鐘同時接收到 <code>Null</code> 下達的最後指令——<strong><code>ether2</code> 微亮綠燈，全數觸發 Bootstrap 死鎖！</strong></p>

<p>內線電話瞬間響成一片海嘯。蘇志偉衝出副理室抓起紅色直通電話，聲音第一次微微發抖：「柏衡！部長室和交控中心剛剛全線斷回報了！到底還剩幾台活著？」</p>

<p>大廳裡空氣冷得像冰。阿凱呆站在控制台前看著滿牆灰燈，手裡那支剛剛還燙著的電表差點滑掉；林予彤雙手緊緊抓著點陣筆記本，指關節發白，卻強忍著沒有慌亂哭出來，抬頭看向那個始終沒退後一步的男人。</p>

<p>陳柏衡沒有坐著發呆。他的背脊挺得像一根釘進機房地板的鋼柱，視線迅速掃過僅存亮著綠燈的二十八台核心 <code>CCR2004</code>、<code>CCR2116</code> 與內湖主控 <code>CRS317</code>。</p>

<p>「核心骨幹還活著，只有邊緣墜落了。」柏衡聲音平穩到奇異，像暴雨中心唯一不會晃動的燈塔，「阿凱，搬出我們預備的三台 <strong>Netinstall PXE/TFTP 救援筆電</strong>，把 FTDI 序列線全裝箱，通知各區駐點組立刻出發！予彤，你留在大廳跟我守住內湖核心 BGP 與 <code>/ip/firewall/raw</code>，準備接住接下來第一波——<strong>全網 BGP 劫持</strong>。」</p>

<p>林予彤用力點了一下頭，把長髮重新俐落紮緊，握緊桌上那支藍筆和陳柏衡昨天還給她的紅標籤機。</p>

<p>「收到，柏衡哥。」</p>

<p>聖誕夜的雨徹底轉急，打在玻璃帷幕上沙沙作響。在滿牆失落的灰燈底下，他們只有不到一小時的窗口——<strong>必須從底層串口與實體按鈕開始，把這張碎掉的網路，一片一片親手重刷回來。</strong></p>
    `,
    noteHtml: `
      <div class="note-section"><h4>卷三總結｜從矽晶片到實體熔斷</h4><p>卷三〈硬體陷阱〉（第 51–75 回）完整串聯了 <code>RB5009</code> 與 <code>CRS317</code> 的底層物理實戰：10G 互連瓶頸、L3HW 256 筆 TCAM 溢位、三角路由與 Transit /30、<code>2.5G-baseX</code>、<code>extra-nic</code> 擴充 <code>ether9</code>、<code>ether2</code> 微亮 Bootstrap 死鎖、SSH+WinBox 重啟掛起、<code>2Mbit</code> Buffer 1.33 ms Tail Drop、PPPoE 單核 <code>LCP TermReq</code>、Container 寫爆 NAND、JTAG 與過熱降頻。</p></div>
      <div class="note-section"><h4>最終戰役預告</h4><div class="topo-wrap"><svg viewBox="0 0 640 120" xmlns="http://www.w3.org/2000/svg"><rect x="24" y="26" width="180" height="68" rx="8" fill="none" stroke="#d97757" stroke-width="1.8"/><text x="114" y="54" text-anchor="middle" fill="#d97757" font-size="12" font-weight="700">邊緣 RB5009 陷落</text><text x="114" y="75" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="10">186 / 214 節點死鎖</text><rect x="230" y="26" width="180" height="68" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.82" stroke-width="1.7"/><text x="320" y="54" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">核心 CCR / CRS317</text><text x="320" y="75" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="10">28 座主站屹立不搖</text><rect x="436" y="26" width="180" height="68" rx="8" fill="none" stroke="#d97757" stroke-dasharray="5 3"/><text x="526" y="54" text-anchor="middle" fill="#d97757" font-size="12" font-weight="700">卷四：終極重構</text><text x="526" y="75" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="10">Netinstall / BGP / PPK</text><line x1="204" y1="60" x2="230" y2="60" stroke="#d97757" stroke-width="1.8"/><line x1="410" y1="60" x2="436" y2="60" stroke="currentColor" stroke-opacity="0.75" stroke-width="1.8"/></svg><div class="topo-caption">圖 75-1：卷三終章全台 186 座邊緣陷落，卷四〈終極重構〉（第 76–100 回）正式吹響反擊號角。</div></div></div>
    `
  };
})();
