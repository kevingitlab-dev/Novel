window.NOVEL_CHAPTERS[18] = {
  num: 18,
  timeline: "2026 年 12 月 20 日 · 16:35 · 南港轉接點 B2 機房 · 序列埠直連",
  wordCount: "950",
  readMinutes: "4",
  html: `
<p>台北東區午後飄起細霧，計程車轉進南港軟體園區旁那棟外觀不起眼的灰色電信大樓地下室。林予彤披著陳柏衡出門前多塞給她的深藍防風薄外套——袖口略長，折了兩圈還蓋到手背——跟在他身後刷開厚重的防火鐵門。</p>

<p>這裡果然比內湖更冷，冷通道裡一排排 <code>CCR2004-16G-2S+</code> 和 <code>CRS317</code> 交換機低沉運轉著，氣流聲厚得像站在火車月台旁邊。</p>

<p>「予彤，先問你一個硬體考題。」陳柏衡走到第四排機櫃前拉出折疊托架，拍拍手裡的淡藍 RJ45 扁平線與 USB 轉 RS232 轉接頭，「為什麼我們不留在內湖測 <code>RB5009</code>，偏偏要大老遠跑來南港接這台 <code>CCR2004</code>？」</p>

<p>林予彤湊近 <code>CCR2004</code> 面板看了一秒，眼睛立刻睜大：「它最左邊多了一個寫著 <code>CONSOLE</code> 的孔！<code>RB5009</code> 面板上沒有這個孔對不對？」</p>

<p>「對，滿分。」陳柏衡難得笑得很明顯，「很多人沒摸過實體機器，看小說或抄筆記會以為每台 MikroTik 都能隨便插上 RS232 序列線看開機畫面。其實 <code>RB5009</code> 沒有內建獨立 RJ45 Serial Console；像 <code>CCR</code> 這種高階機架式核心路由器，才留著這條救命的實體臍帶。」</p>

<p>他把序列線穩穩插進 <code>CCR2004</code> 的 <code>CONSOLE</code> 孔，另一端接上筆電，開啟終端機軟體並設好經典參數：<strong><code>115200 8N1</code></strong>（每秒 115200 位元、8 個資料位元、無同位檢查、1 個停止位元、無硬體流量控制）。</p>

<div class="cli-block"><span class="log-meta">Serial Console (/dev/ttyUSB0 · 115200 8N1 · Null Modem 唯讀監看)</span>RouterBOOT booter 7.20.4
CPU frequency: 1700 MHz
  Memory size: 4096 MiB
...
Press any key within 2 seconds to enter setup..
Loading kernel... OK
[hook-pre] aux_cfg=0x19 · wait=120ms · flag=0x819</div>

<p>林予彤湊近螢幕，等畫面安靜滾回正常登入提示字元，才輕聲問：「最後那一行是什麼？為什麼正常開機紀錄裡從來沒見過？」</p>

<p>「因為正常開機紀錄是從 RouterOS 核心啟動之後才開始寫入記憶體的。」陳柏衡盯著那行剛透過事先安排好的「低負載備援切換＋單台冷機驗證」抓到的微弱引導印記，神色前所未有地凝重，「這一行 <code>[hook-pre] aux_cfg=0x19</code>，是在<strong>連作業系統都還沒完全醒來、SSH 跟 IP 根本不存在的時候</strong>就悄悄吐出來的。」</p>

<p>「等一下……<code>flag=0x819</code>？」予彤的筆尖頓在紙上，聲音輕輕發緊，「八一九？又是 <code>08/19</code>？」</p>

<p>柏衡沒有馬上說話，伸手去摸機櫃側面那條貼著冰涼金屬的線束。五年前桃園中繼站的舊報告又一次浮上心頭：十二分鐘裡，所有遠端連線都斷了，卻沒人保留當時 Serial Console 上的哪怕一行字。</p>

<p>「我們現在接上來的這條序列線，是透過 <code>CCR2004</code> 最底層的 UART 硬體電路直接聽它說話。」陳柏衡收起折疊托架，語氣低卻篤定，「這表示對方不只在 RouterOS 設定層動過手腳——他連<strong>更底下的引導區（RouterBOOT）或預載映像檔</strong>，都有可能埋了一顆定時或條件觸發的小釘子。」</p>

<p>剛走出南港地下室、還沒來得及叫車，予彤的手機先響了。螢幕上是阿凱傳來的緊急語音訊息，只短促說了一句：<em>「你們先看內湖群組！南港以外的站點，<code>/ip/firewall/raw</code> 裡面抓到一堆 <code>notrack</code>！」</em></p>

<p>風從南港園區的騎樓灌進來，林予彤下意識拉緊身上那件還帶著陳柏衡淡淡洗衣精氣味的深藍外套，回頭看了眼大樓地下入口的監視紅燈。</p>

<p>「柏衡哥，」她小聲說，「我覺得我們好像越來越不像在抓一個駭客……反而像在讀一本五年前就寫好目錄的書。」</p>

<p>陳柏衡沒有否認，只把雙手插回西裝褲袋裡，抬手攔下一輛亮著空車黃燈的計程車。</p>

<p>「那就把它一頁一頁翻完。」</p>
  `,
  noteHtml: `
    <div class="note-section">
      <h4>給一般讀者｜一分鐘生活比喻</h4>
      <p><strong>Serial Console（序列埠主控台）</strong>就像汽車引擎蓋底下的「診斷插頭」。平常開車你只要看儀表板（SSH／WinBox），但如果電腦還沒開機、或系統已經卡死連不上網路，工程師唯一能直接聽見機器「起床時在嘟囔什麼」的方法，就是拿實體線插進 Console 孔。</p>
    </div>
    <div class="note-section">
      <h4>給網路工程師｜本回關鍵硬體與序列參數</h4>
      <div class="note-cli"># MikroTik RouterOS 常見 Serial Console 連線參數
Baud Rate : 115200
Data Bits : 8
Parity    : None
Stop Bits : 1
Flow Ctrl : None   (即俗稱 115200 8N1)</div>
      <p><strong>硬體真實性校準：</strong><code>RB5009UG+S+IN</code> 並未配備獨立 RJ45 Serial Console 埠；若要直接透過實體 RJ45 Console（Null Modem / rollover + RS232 轉接線）監看 RouterBOOT 早期引導輸出，需使用 <code>CCR2004</code>、<code>CCR2116</code>、<code>CRS317</code> 等配備 Console 埠的機型。</p>
    </div>
    <div class="note-section">
      <h4>本回小拓撲圖｜Serial Console 直聽引導層訊息</h4>
      <div class="topo-wrap">
        <svg viewBox="0 0 680 175" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="CCR2004 Serial Console RS232 抓取早期開機訊息示意圖">
          <defs><marker id="arr18" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" opacity="0.75"/></marker></defs>
          <rect x="24" y="48" width="166" height="78" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.65" stroke-width="1.5"/>
          <text x="107" y="80" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="600">工程筆電</text>
          <text x="107" y="102" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="10.5">USB-RS232 · 115200 8N1</text>
          <rect x="256" y="34" width="192" height="106" rx="10" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.82" stroke-width="1.7"/>
          <text x="352" y="64" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">CCR2004-16G-2S+</text>
          <text x="352" y="86" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="10.5">RouterBOOT 7.20.4 (UART)</text>
          <text x="352" y="110" text-anchor="middle" fill="#d97757" font-size="10.5">[hook-pre] flag=0x819</text>
          <rect x="508" y="48" width="148" height="78" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.45" stroke-dasharray="4 3"/>
          <text x="582" y="80" text-anchor="middle" fill="currentColor" font-size="12" font-weight="600">SSH / Syslog</text>
          <text x="582" y="102" text-anchor="middle" fill="currentColor" opacity="0.6" font-size="10">尚未啟動 · 完全盲區</text>
          <line x1="256" y1="87" x2="190" y2="87" stroke="#d97757" stroke-width="1.9" marker-end="url(#arr18)"/>
          <line x1="448" y1="87" x2="508" y2="87" stroke="currentColor" opacity="0.4" stroke-width="1.4" stroke-dasharray="4 3"/>
        </svg>
        <div class="topo-caption">圖 18-1：在作業系統與網路堆疊載入前，唯獨透過實體 Serial Console 才能捕獲底層異常引導訊息。</div>
      </div>
    </div>
    <div class="note-section">
      <h4>機房實況彩蛋</h4>
      <p>每位老資格網工的背包底層永遠少不了一條 FTDI 晶片（比容易藍屏的雜牌晶片穩得多）的 USB 轉 RS232 線，以及 RJ45 轉 DB9 序列頭。它一年可能用不到三次，但用上的那一次往往價值連城。</p>
    </div>
  `
};
