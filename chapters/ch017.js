window.NOVEL_CHAPTERS[17] = {
  num: 17,
  timeline: "2026 年 12 月 20 日 · 15:20 · 內湖維運中心 · 內部快閃記憶體盤點",
  wordCount: "800",
  readMinutes: "4",
  html: `
<p><code>RB5009UG+S+IN</code> 的機身裡只有 <code>1 GB</code> 的內建 NAND 快閃記憶體，沒有可隨手抽換的硬碟插槽。陳柏衡平時連自動備份都會規定值班人員定期搬走，不准檔案堆積在機器的肚子裡——因為老手都清楚，一旦 NAND 寫滿或反覆高頻磨損毀損，整台設備連同內嵌的 <strong>RouterOS L5 授權</strong>都可能跟著報銷。</p>

<p>螢幕上剛展開的 <code>/file/print</code> 清單，正安靜躺著一個讓人越看越不舒服的名字：</p>

<div class="cli-block"><span class="log-meta">[admin@NEI-EDGE-07] &gt; /file/print detail</span> #  NAME                        TYPE      SIZE      CREATION-TIME
 0  skins                       directory           2025-04-12 10:12:04
 1  auto-before-reset.backup    backup    148.2KiB  2025-04-12 10:12:19
 2  .cache_diag                 directory           2026-12-14 01:58:02
 3  .cache_diag/sys_idx.tar.bin file      18.4MiB   2026-12-20 14:50:11</div>

<p>「<code>.cache_diag/sys_idx.tar.bin</code>，<code>18.4 MiB</code>。」林予彤念出最後那一行的建立時間，「<strong>2026 年 12 月 20 日 14:50:11</strong>——剛好就是剛才 <code>940 Mbps</code> 頻寬爆衝那一分鐘！」</p>

<p>「而且它前面加了個點號 <code>.</code>。」陳柏衡點了點那個細小的標點，「在許多終端介面和簡易腳本裡，點號開頭的目錄容易被看成系統快取或暫存垃圾，眼睛滑過去就忽略了；再把副檔名寫成 <code>.tar.bin</code>，連 WinBox 一般備份篩選都不會特別把它排在一起。」</p>

<p>阿凱伸長脖子看螢幕：「柏衡，這裡頭該不會是……」</p>

<p>「暫時別在路由器本體上亂解壓，也別直接刪。」陳柏衡先把那顆 <code>18.4 MiB</code> 的檔案唯讀拉回隔離分析機，算好 SHA-256 雜湊值存檔，隨後才打開離線的十六進位檢視器。「先看檔頭魔術位元組（Magic Bytes）。」</p>

<p>螢幕跳出一串乾淨俐落的十六進位數字：<code>1F 8B 08</code>——根本不是什麼無害的二進位診斷檔，而是標準的 <strong>gzip 壓縮封存檔</strong>，裡頭包著好幾個精簡後的靜態 Linux 執行檔，還有幾支尚未啟動的設定檔草稿！</p>

<p>「這台路由器不是開了 <code>container: yes</code> 嗎？」予彤突然想起來第 13 回那份 <code>/system/device-mode/print</code>，眼神發亮，「<code>sys_idx.tar.bin</code> 該不會就是一個準備丟進 <strong>RouterOS Container</strong> 裡偷偷跑的迷你 Docker 映像？！」</p>

<p>「猜得很準。」陳柏衡把隔離機螢幕往她那邊偏了一點，「裡頭藏了一支輕量化的 ARM64 代理轉發程式，還帶著一組我們還沒見過的加密設定模板。好消息是它還沒啟動——它只先被當作『行李』偷偷寄存在內建快閃空間裡。」</p>

<p>「壞消息呢？」阿凱已經學會聽柏衡的語氣了。</p>

<p>「壞消息是，<code>.cache_diag</code> 這個資料夾早在 <strong>12 月 14 日凌晨一點五十八分</strong>就建好了，比今天的 <code>sys_idx.tar.bin</code> 早了整整六天。」陳柏衡敲開資料夾裡的隱藏目錄檢視，「有人早就把地基打好，而且不只是內湖七號站——我更在意南港那台有實體 Console 埠的 <code>CCR2004</code>，開機時到底有沒有寫進什麼我們從 SSH 永遠看不到的引導訊息。」</p>

<p>他拿起椅背上的深藍風衣外套，順手把桌子邊那條灰白色的 USB 轉 RJ45 <strong>RS232 序列埠轉接線</strong>丟進背包：「阿凱，留著看住大廳監控，予彤跟我跑一趟南港轉接點。」</p>

<p>林予彤眼睛睜大：「我也可以跟去機房現場？」</p>

<p>「光靠終端機看螢幕，永遠少一隻眼睛。」陳柏衡拉上背包拉鍊，順便從口袋掏出那只裝著 <code>TY-RELAY</code> 標籤的小夾鏈袋確認了一遍，「而且記得多帶一件外套——南港那間地下機房，比內湖還冷兩度。」</p>
  `,
  noteHtml: `
    <div class="note-section">
      <h4>給一般讀者｜一分鐘生活比喻</h4>
      <p><strong>Internal Flash（內建快閃記憶體）</strong>就像手機或行車記錄器的內建硬碟，空間本來就很小（RB5009 只有 1 GB）。如果有人把偽裝成「系統快取資料夾（<code>.cache_diag</code>）」的大檔案偷塞進去，平常不仔細翻抽屜根本找不到；更糟的是，裡面還可能藏著準備隨時展開的「迷你寄生程式」。</p>
    </div>
    <div class="note-section">
      <h4>給網路工程師｜本回關鍵 CLI 與硬體風險提醒</h4>
      <div class="note-cli"># 稽核內建 NAND 是否出現異常隱藏目錄與大檔案
/file/print detail
/system/resource/print   # 留意 free-hdd-space 是否異常縮水</div>
      <p><strong>RB5009 重要硬體限制：</strong>如 NotebookLM 來源所提醒，RB5009 的 <code>1 GB NAND</code> 與 RouterOS <strong>L5 授權</strong>綁定在一起；若在內建 NAND 上跑高頻寫入的 Docker Container 或記錄檔，極可能寫爆或磨損快閃記憶體導致整機與授權損毀。實務上應將容器與日誌掛載至外接 USB 3.0 SATA SSD（並慎防未授權開啟 <code>container</code> device-mode）。</p>
    </div>
    <div class="note-section">
      <h4>本回小拓撲圖｜NAND 隱藏檔與 Container 伏筆</h4>
      <div class="topo-wrap">
        <svg viewBox="0 0 680 178" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="RB5009 1GB NAND 隱藏檔案與未啟動容器結構圖">
          <defs><marker id="arr17" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" opacity="0.75"/></marker></defs>
          <rect x="24" y="34" width="184" height="110" rx="9" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.78" stroke-width="1.6"/>
          <text x="116" y="64" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">RB5009 1GB NAND</text>
          <text x="116" y="88" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="10.5">系統映像 + RouterOS L5 授權</text>
          <text x="116" y="110" text-anchor="middle" fill="#d97757" font-size="10.5">可用空間異常減少 18.4 MiB</text>
          <rect x="266" y="34" width="192" height="110" rx="9" fill="none" stroke="#d97757" stroke-width="1.7" stroke-dasharray="5 3"/>
          <text x="362" y="64" text-anchor="middle" fill="#d97757" font-size="12" font-weight="700">.cache_diag/ (12/14 建立)</text>
          <text x="362" y="88" text-anchor="middle" fill="currentColor" opacity="0.82" font-size="10.5">sys_idx.tar.bin</text>
          <text x="362" y="110" text-anchor="middle" fill="currentColor" opacity="0.68" font-size="10">Magic: 1F 8B 08 (gzip)</text>
          <rect x="514" y="48" width="142" height="82" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.65"/>
          <text x="585" y="80" text-anchor="middle" fill="currentColor" font-size="12" font-weight="600">ARM64 容器籌碼</text>
          <text x="585" y="102" text-anchor="middle" fill="#d97757" font-size="10">卷三第 68 回正式現身</text>
          <line x1="208" y1="89" x2="266" y2="89" stroke="#d97757" stroke-width="1.8" marker-end="url(#arr17)"/>
          <line x1="458" y1="89" x2="514" y2="89" stroke="#d97757" stroke-width="1.6" stroke-dasharray="5 3" marker-end="url(#arr17)"/>
        </svg>
        <div class="topo-caption">圖 17-1：偽裝成快取檔案的 18.4 MiB gzip 映像潛伏於 RB5009 內建快閃區，靜待 <code>container</code> 指令啟動。</div>
      </div>
    </div>
    <div class="note-section">
      <h4>機房實況彩蛋</h4>
      <p>千萬不要用副檔名判斷一個檔案的內容。資安鑑識第一步永遠是先離線計算雜湊（SHA-256），再用 File Header / Magic Bytes 確認真實格式（如 <code>1F 8B</code> 代表 gzip、<code>7F 45 4C 46</code> 代表 ELF 執行檔）。</p>
    </div>
  `
};
