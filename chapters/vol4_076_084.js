(function () {
  const C = window.NOVEL_CHAPTERS;

  C[76] = {
    num: 76,
    timeline: "2026 年 12 月 25 日 · 00:42 · 內湖維運中心 · BGP 全網劫持",
    wordCount: "170",
    readMinutes: "2",
    html: `
<p>邊緣陷落不到十二分鐘，對手在核心層打出了第一記重拳——他利用一個未完全收回的邊界對等會話，透過 <strong>BGP（邊界閘道協定）</strong>搶先向外部電信業者廣播了更精準的 <code>/24</code> 偽造前綴，硬生生劫持了內湖與桃園關鍵系統對外回應的 IP 段。</p>

<div class="cli-block"><span class="log-meta">電信 NOC 窗口 鄭國榮 緊急回報異常 BGP Prefix</span>正常公告：203.0.113.0/22  origin AS64512 (官方骨幹)
偽造劫持：203.0.113.0/24  origin AS65530  (最長前綴奪取全球導向！)</div>

<p>「又是 <code>/24</code> 打贏 <code>/22</code>！」林予彤立刻喊出卷一學過的最長前綴原則，一邊把電話切進電信 NOC 窗口<strong>鄭國榮</strong>的緊急會議橋接。陳柏衡雙手飛快敲開 <code>CCR2116</code> 的 BGP 過濾器規則表：「我們得在三十秒內寫出 RouterOS v7 <strong>Routing Filter</strong>，把 <code>AS65530</code> 發布的每一個假前綴攔截在邊界！」</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>生活比喻</h4><p><strong>BGP 前綴劫持</strong>就像詐騙集團去郵局貼出更詳細的假告示：「寄往這條街 1 號到 100 號的信，通通先轉送到我這裡！」郵差照著「更精準」的規則就會把整條街的信誤送到壞人手裡。</p></div>
      <div class="note-section"><h4>拓撲示意</h4><div class="topo-wrap"><svg viewBox="0 0 640 110" xmlns="http://www.w3.org/2000/svg"><rect x="24" y="28" width="150" height="54" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.7"/><text x="99" y="59" text-anchor="middle" fill="currentColor" font-size="11.5">上游電信 ISP</text><rect x="240" y="12" width="170" height="38" rx="7" fill="none" stroke="currentColor" stroke-opacity="0.5"/><text x="325" y="35" text-anchor="middle" fill="currentColor" font-size="10.5">合法 /22 (AS64512)</text><rect x="240" y="60" width="170" height="38" rx="7" fill="none" stroke="#d97757" stroke-width="1.8"/><text x="325" y="83" text-anchor="middle" fill="#d97757" font-size="10.5" font-weight="700">劫持 /24 (AS65530)</text><rect x="466" y="28" width="150" height="54" rx="8" fill="none" stroke="#d97757" stroke-dasharray="5 3"/><text x="541" y="59" text-anchor="middle" fill="#d97757" font-size="11">流量遭吸往黑洞端</text><line x1="174" y1="45" x2="240" y2="31" stroke="currentColor" opacity="0.5"/><line x1="174" y1="66" x2="240" y2="79" stroke="#d97757" stroke-width="1.8"/><line x1="410" y1="79" x2="466" y2="55" stroke="#d97757" stroke-width="1.8"/></svg><div class="topo-caption">圖 76-1：利用更精準前綴（/24 勝過 /22）發動 BGP 劫持。</div></div></div>
    `
  };

  C[77] = {
    num: 77,
    timeline: "2026 年 12 月 25 日 · 00:46 · 內湖維運中心 · 動態過濾攔截",
    wordCount: "130",
    readMinutes: "2",
    html: `
<p>在 <strong>RouterOS v7</strong> 中，路由過濾器徹底翻新為近似程式語言的 <code>if (...) { ... }</code> 布林運算語法——更棒的是，<strong>規則鏈結尾預設行為就是 <code>reject</code></strong>，任何沒有被明確寫出 <code>accept</code> 的路由通通都會被擋在門外！</p>

<div class="cli-block"><span class="log-meta">[admin@NEI-CCR2116] &gt; /routing/filter/rule/add chain=isp-in 與 bgp-clean</span>/routing/filter/rule
add chain=isp-in rule="if (bgp-as-path 65530) { reject }"
add chain=isp-in rule="if (dst in 203.0.113.0/22 && dst-len &gt; 22) { reject }"
add chain=isp-in rule="if (dst in 10.0.0.0/8 || dst in 172.16.0.0/12) { reject }"
add chain=isp-in rule="accept"</div>

<p>規則套用並配合鄭國榮在上游 ISP 端撤除異常路由後的第四秒，全球對外回應重新穩穩落回合法的 <code>AS64512</code>。予彤在筆記本旁畫了個大大的勾：<em>「預設拒絕比預設放行安全一百倍。」</em></p>
    `,
    noteHtml: `
      <div class="note-section"><h4>RouterOS v7 重要差異</h4><p>與 v6 不同，RouterOS v7 的 <code>/routing/filter/rule</code> <strong>鏈尾預設是 Reject</strong>（白名單哲學），寫規則時務必以 <code>if (...) { accept }</code> 明確放行合法前綴。</p></div>
      <div class="note-section"><h4>生活比喻</h4><p>v7 的過濾器就像嚴格的婚禮接待：沒出現在賓客名單上的，預設一律謝絕入場。</p></div>
    `
  };

  C[78] = {
    num: 78,
    timeline: "2026 年 12 月 25 日 · 01:02 · 內湖維運中心 · RAW 防火牆清場",
    wordCount: "110",
    readMinutes: "2",
    html: `
<p>截斷路由劫持後，陳柏衡立刻清理殘留在二十八座核心節點上的 <code>RAW</code> 表——先刪掉對手早期埋下的所有 <code>notrack</code> 免死金牌，再把最高優先級的阻斷規則直接釘在進入 <code>Conntrack</code> 之前。</p>

<div class="cli-block"><span class="log-meta">[admin@NEI-CCR2116] &gt; /ip/firewall/raw 清場</span>/ip/firewall/raw/remove [find action=notrack and comment="bypass-telemetry"]
/ip/firewall/raw/add chain=prerouting src-address=198.51.100.0/24 action=drop place-before=0
/ip/firewall/raw/add chain=prerouting src-address=192.0.2.88 action=drop place-before=0</div>

<p>「讓攻擊封包連進場登記的資格都沒有。」陳柏衡盯著計數器瞬間跳出數百萬筆 <code>drop</code>，核心 CPU 反而涼快地掉回了 <code>14%</code>。</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>工程備註</h4><p><code>/ip/firewall/raw</code> 丟棄發生在連線追蹤之前，是高壓 DDoS 與緊急清場時最節省 CPU 資源的防禦層級。</p></div>
    `
  };

  C[79] = {
    num: 79,
    timeline: "2026 年 12 月 25 日 · 01:28 · 內湖 B2 救援台 · 品牌客製化包",
    wordCount: "120",
    readMinutes: "2",
    html: `
<p>就在準備對一台剛拉回來的故障樣本機重設預設值時，陳柏衡發現它開機時跳出的 ASCII LOGO 居然不是經典的 MikroTik 字樣，而是被替換成了一行冷峻的字符：<code>// ZERO-DAY TOPOLOGY //</code>。</p>

<div class="cli-block"><span class="log-meta">[admin@REC-LAB-01] &gt; /system/package/print where name~"branding"</span> 4  branding-custom   7.25   arm64   (含竄改過之 default-configuration 腳本！)</div>

<p>「<strong>Branding 客製化套件（<code>.dpk</code>）</strong>！」阿凱恍然大悟，「難怪有些機器就算按了恢復原廠預設值，一重開機還是會自己把後門帳號 <code>svc-audit</code> 裝回去——<strong>他連『出廠預設劇本』都替我們換掉了！</strong>」</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>生活比喻</h4><p><strong>Branding <code>.dpk</code> 套件</strong>就像有人偷換了旅館的「退房還原清單」，讓房務員每次照規矩打掃完，都會照著假清單把竊聽器再放回桌底下。</p></div>
      <div class="note-section"><h4>防禦提醒</h4><p>遭遇疑似 <code>.dpk</code> 竄改時，單純「Reset Configuration」無法清除！必須使用 <strong>Netinstall</strong> 徹底重刷乾淨的官方映像檔。</p></div>
    `
  };

  C[80] = {
    num: 80,
    timeline: "2026 年 12 月 25 日 · 01:45 · 內湖 B2 救援台 · 設備模式解封",
    wordCount: "120",
    readMinutes: "2",
    html: `
<p>面對那些仍掛著 <code>flagged: yes</code> 與錯誤 <code>container=yes</code> 的設備，阿凱與各地駐點人員正式啟動實體解封程序：先由終端下達 <code>/system/device-mode/update</code> 收回危險權限並重置旗標，接著在倒數五分鐘視窗內，親手按下機器前側那顆小小的實體 <strong>Reset / Mode 按鈕</strong>（或拔插電源冷重啟）完成硬體確認。</p>

<div class="cli-block"><span class="log-meta">實體確認解封指令</span>/system/device-mode/update flags=no container=no bandwidth-test=no
# 提示：please activate by turning power off or pressing reset or mode button in 5m</div>

<p>每一聲清脆的「喀噠」按鈕聲響起，代表又一台機器重新回到人類雙手的掌控之下。</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>操作提醒</h4><p>提醒：執行 <code>/system/device-mode/update</code> 後，切記<strong>不可</strong>輸入軟體 <code>/system/reboot</code>，否則會直接取消更新！必須透過實體按鍵或斷電冷重啟才能生效。</p></div>
    `
  };

  C[81] = {
    num: 81,
    timeline: "2026 年 12 月 25 日 · 02:10 · 內湖與全台分區 · 救援網路啟動",
    wordCount: "160",
    readMinutes: "2",
    html: `
<p>為了對那批連系統與 <code>.dpk</code> 都遭到污染、甚至卡死在引導區的邊緣路由器進行批量重生，陳柏衡指揮團隊在每個縣市緊急拉起了隔離的 <strong>Netinstall PXE / BOOTP / TFTP 救援網段</strong>（<code>192.168.88.100/24</code>）。</p>

<p>林予彤把一台一台從全台匯回來的故障站點編號貼上藍底白字標籤，俐落地排成「待刷／進行中／已淨化」三欄：「像一座半夜急診室。」她笑得有些疲倦卻很亮。</p>

<p>「這就是我們這行的野戰醫院。」陳柏衡一邊替筆電接上獨立網線，一邊接通南港機房的實體序列控制台。</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>生活比喻</h4><p><strong>Netinstall 救援網路</strong>就像開機前的「急救輸血車」，即使機器原本的作業系統完全毀損，也能直接從網路線灌入一套全新乾淨的大腦。</p></div>
      <div class="note-section"><h4>拓撲示意</h4><div class="topo-wrap"><svg viewBox="0 0 640 105" xmlns="http://www.w3.org/2000/svg"><rect x="24" y="26" width="180" height="52" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.8"/><text x="114" y="50" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="700">Netinstall 救援機</text><text x="114" y="67" text-anchor="middle" fill="currentColor" opacity="0.65" font-size="9.5">192.168.88.100 (TFTP/BOOTP)</text><rect x="260" y="26" width="140" height="52" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.55"/><text x="330" y="56" text-anchor="middle" fill="currentColor" font-size="11">隔離交換器</text><rect x="456" y="26" width="160" height="52" rx="8" fill="none" stroke="#d97757"/><text x="536" y="50" text-anchor="middle" fill="#d97757" font-size="11.5" font-weight="700">批量重刷 RB5009</text><text x="536" y="67" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="9.5">直連 ether1 (2.5G)</text><line x1="204" y1="52" x2="260" y2="52" stroke="currentColor" stroke-opacity="0.75" stroke-width="1.7"/><line x1="400" y1="52" x2="456" y2="52" stroke="#d97757" stroke-width="1.7"/></svg><div class="topo-caption">圖 81-1：批量物理隔離與 Netinstall 救援工作站配置。</div></div></div>
    `
  };

  C[82] = {
    num: 82,
    timeline: "2026 年 12 月 25 日 · 02:35 · 南港核心機房 · 115200 8N1 搶救",
    wordCount: "90",
    readMinutes: "2",
    html: `
<p>南港機房的 <code>CCR2004</code> 前，阿凱接上 FTDI USB-RS232 轉接線，在終端機敲下 <strong><code>115200 8N1</code></strong>，按住開機前兩秒的空白鍵直入 <strong>RouterBOOT Setup</strong>。</p>

<div class="cli-block"><span class="log-meta">RouterBOOT Setup Menu (115200 8N1)</span>Select boot device:
  e - boot over Ethernet
  o - boot from NAND, if fail then Ethernet
  1 - boot Ethernet once, then NAND
&gt; pressed 'e' — waiting for Netinstall server...</div>

<p>沒有網路、沒有密碼、沒有 GUI——只有最古老卻最誠實的序列字元流，一筆一筆照著工程師的指令，把失聯的核心重新交回救援伺服器手中。</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>硬體備註</h4><p>再次對照硬體差異：具備獨立 RJ45 Console 埠的 <code>CCR/CRS</code> 系列可直接進入上述文字選單；<code>RB5009</code> 則需透過按住實體 Reset 按鈕長達 ~20 秒進入 Netinstall 等待模式。</p></div>
    `
  };

  C[83] = {
    num: 83,
    timeline: "2026 年 12 月 25 日 · 03:05 · 全台救援連線 · NAND 乾淨重刷",
    wordCount: "120",
    readMinutes: "2",
    html: `
<p>第一批受污染的邊緣與匯聚節點接連在 Netinstall 清單中亮起——先徹底格式化清理掉含有 <code>.dpk</code> 與 <code>.cache_diag</code> 殘留的 NAND 分區，再寫入經 SHA-256 校驗的官方 <strong>RouterOS v7.25</strong> 乾淨映像，<strong>不勾選保留舊設定</strong>，同步執行乾淨的最小化零信任範本匯入。</p>

<p>「從這台開始，」林予彤每貼上一張印著「已淨化 · v7.25」的藍色標籤，監控大牆上就重新亮起一盞溫潤的綠燈。</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>關鍵重點</h4><p>重灌感染或被植入 Branding <code>.dpk</code> 的設備時，應取消勾選「Keep old configuration」，並確認公式映像檔的官方雜湊簽章。</p></div>
    `
  };

  C[84] = {
    num: 84,
    timeline: "2026 年 12 月 25 日 · 03:40 · 內湖維運中心 · 全網金鑰重置與後量子防線",
    wordCount: "160",
    readMinutes: "2",
    html: `
<p>硬體重生只是第一步——陳柏衡深知五年前流出的舊金鑰與「現在蒐集、未來解密」威脅仍在虎視眈眈。透過自動化腳本，團隊在不到兩秒鐘內將全網所有 WireGuard 公私鑰與 IPsec SA 全部輪換一遍，並同步在高機密骨幹段啟用基於 <strong>RFC 8784</strong> 的 <strong>後量子預共享金鑰（PPK）</strong>實驗性防護。</p>

<div class="cli-block"><span class="log-meta">自動化輪換與 IPsec PPK 加固（呼應 RouterOS 7.21+ QKD/PPK 特性）</span>/ip/ipsec/profile/set [find name=core-ike2] ppk=yes
/ip/ipsec/peer/set [find] ppk-secret=&lt;256-bit-CSPRNG-secret&gt;
/interface/wireguard/set [find] private-key=&lt;rotated-key&gt;</div>

<p>「就算對方把今晚的流量錄回家藏十年，沒有這把獨立的高熵 PPK 金鑰，量子電腦來了也拆不開。」陳柏衡按下確認，接著轉頭盯向下一道殘留通道：<strong>憑證鏈（CRL）</strong>。</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>生活比喻</h4><p><strong>全網金鑰輪換＋PPK（後量子補強）</strong>就像搬新家不只換門鎖，還加裝了一道跟舊數學鎖完全不同原理的獨立機械密碼鎖，徹底作廢小偷過去偷拍的舊鑰匙。</p></div>
      <div class="note-section"><h4>NotebookLM 呼應</h4><p>取自筆記本 2026 年 12 月最新來源：<code>QKD Integration in RouterOS IPsec (PPK)</code>（RFC 8784），可在 <code>ML-KEM</code> 全面普及前有效緩解「現在蒐集、未來解密」風險。</p></div>
    `
  };
})();
