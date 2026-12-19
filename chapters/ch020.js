window.NOVEL_CHAPTERS[20] = {
  num: 20,
  timeline: "2026 年 12 月 20 日 · 18:10 · 內湖維運中心 · 遠端 PoE-Out 誘爆事件",
  wordCount: "700",
  readMinutes: "4",
  html: `
<p>這一次亮起紅燈的設備不在地下機房，而是設在新北某處山坡轉播櫃裡的 <code>RB5009UPr+S+IN</code>。阿凱一聽型號尾端那兩個字母 <code>UPr</code>，臉就沉了半截：「糟了，那是<strong>全埠支援 PoE-Out 供電</strong>的版本。它下面直接掛著兩台無線中繼基地台跟一台環境溫濕度監控交換器。」</p>

<p>「所以網路線不只能傳資料，還能送電？」林予彤連忙在筆記本旁畫了一條閃電符號。</p>

<p>「對，這叫 <strong>PoE（乙太網路供電）</strong>。好處是像這種戶外桿箱或天花板，不必再另外拉插座。」阿凱已經敲開遠端供電控制欄，「壞處是——如果有人拿到這台路由器的管理腳本權限，他不用派人去現場剪電線，坐在幾百公里外就能對著下游設備<strong>一鍵斷電再通電</strong>。」</p>

<div class="cli-block"><span class="log-meta">[admin@NTPC-HILL-04] &gt; /interface/ethernet/poe/print detail</span> 2   name="ether3" poe-out=auto-on poe-priority=10
     power-cycle-ping-enabled=yes
     power-cycle-ping-address=203.0.113.88
     power-cycle-ping-timeout=15s

[admin@NTPC-HILL-04] &gt; /system/scheduler/print where name~"poe"
 0   name="poe-keep" interval=1m on-event="/interface/ethernet/poe/power-cycle ether3"</div>

<p>林予彤盯著 <code>power-cycle-ping-address=203.0.113.88</code>，立刻認出那個熟悉到令人發寒的保留 IP：「又是昨晚那個 <code>Netwatch</code> 的死人開關！」</p>

<p>「而且它不只用來重開機而已。」陳柏衡伸手點住 <code>power-cycle-ping-timeout=15s</code>，神色嚴峻，「下游那台無線基地台跟環境監控器正常開機要將近四十秒；現在有人寫死『每十五秒 Ping 不到外部 <code>203.0.113.88</code> 就自動切電重開』，等於把它推進了一場永遠醒不過來的<strong>斷電迴圈</strong>。只要這幾次重啟把溫濕度警報切斷、讓監視器空白兩分鐘，現場就算有人推開鐵箱門動了手腳也不會有人收到警告。」</p>

<p>「立刻停掉 <code>poe-keep</code> 排程，再把 <code>power-cycle-ping-enabled</code> 改回 <code>no</code>。」柏衡果斷下令，「這是我們目前遇到最接近實體破壞的一次測試。記下時間點——他剛才在測試『<strong>遠端操控電源循環</strong>』需要幾秒才會觸發我們的簡訊告警。」</p>

<p>阿凱飛快執行停用指令並驗證 <code>ether3</code> 電壓重新穩定輸出 <code>48.2V</code>，約莫四十秒後，下游無線基地台總算穩穩亮起綠燈。</p>

<p>但就在大家剛吐出一口氣時，蘇志偉抱著一份剛列印出來的公文走進大廳，臉色卻比剛才開完部長室簡報還要難看。</p>

<p>「柏衡，我剛剛在內部稽核信箱裡，收到一份來自資安通報窗口的奇怪通知。」蘇志偉把一張折過半的影印紙放在桌上，聲音壓得極低，「昨天下午有一台離線備份機，自動同步了一包早期遺留的 <code>.backup</code> 加密備份檔到外部顧問名單的暫存區。我們現在得搞清楚——那包檔案裡到底鎖著誰的密碼。」</p>

<p>陳柏衡接過影印紙，視線停在檔案建立日期那一行，喉頭微微發緊。</p>

<p><code>tyn_core_mig_20210818.backup</code>。</p>

<p>二零二一年八月十八日——<strong>桃園中繼站出事的前一天</strong>。</p>
  `,
  noteHtml: `
    <div class="note-section">
      <h4>給一般讀者｜一分鐘生活比喻</h4>
      <p><strong>PoE（網路線供電）</strong>讓監控攝影機或基地台不必另外找牆壁插座，插一條網路線就能同時上網跟吃電。方便歸方便，如果管理這條電源的腳本落入他人手裡，對方就像遠端握著整排設備的電源開關，想讓你每隔十五秒跳電一次都可以。</p>
    </div>
    <div class="note-section">
      <h4>給網路工程師｜本回關鍵 CLI 與原理解析</h4>
      <div class="note-cli"># 稽核 PoE-Out 自動重啟監視設定與排程（如 RB5009UPr+S+IN）
/interface/ethernet/poe/print detail
/system/scheduler/print detail

# 安全防範：確認 power-cycle-ping-address 應指向可靠的下游設備 IP，
# 而非外部不明主機；並鎖死非授權管理與排程權限</div>
      <p><strong>實務陷阱：</strong><code>power-cycle-ping-timeout</code> 若設得比對端設備正常開機時間還短（例如設備開機要 45 秒、卻設 15 秒），就會引發無限重開機地獄，甚至造成快閃記憶體損毀。</p>
    </div>
    <div class="note-section">
      <h4>本回小拓撲圖｜PoE-Out 遠端斷電循環攻擊</h4>
      <div class="topo-wrap">
        <svg viewBox="0 0 680 175" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="RB5009UPr PoE-Out 遠端斷電重啟循環示意圖">
          <defs><marker id="arr20" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" opacity="0.75"/></marker></defs>
          <rect x="24" y="48" width="166" height="78" rx="8" fill="none" stroke="#d97757" stroke-width="1.6"/>
          <text x="107" y="80" text-anchor="middle" fill="#d97757" font-size="12" font-weight="700">外部探針失聯觸發</text>
          <text x="107" y="102" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="10.5">203.0.113.88 (15s)</text>
          <rect x="252" y="34" width="180" height="106" rx="10" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.82" stroke-width="1.7"/>
          <text x="342" y="66" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">RB5009UPr+S+IN</text>
          <text x="342" y="88" text-anchor="middle" fill="#d97757" font-size="10.5">poe-out ether3 (48V)</text>
          <text x="342" y="110" text-anchor="middle" fill="currentColor" opacity="0.68" font-size="10">排程 poe-keep 反覆切電</text>
          <rect x="494" y="48" width="162" height="78" rx="8" fill="none" stroke="#d97757" stroke-width="1.7" stroke-dasharray="5 3"/>
          <text x="575" y="80" text-anchor="middle" fill="#d97757" font-size="12" font-weight="700">下游基地台／感測器</text>
          <text x="575" y="102" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="10">陷入重啟盲窗（40s 未起）</text>
          <line x1="190" y1="87" x2="252" y2="87" stroke="#d97757" stroke-width="1.8" marker-end="url(#arr20)"/>
          <line x1="432" y1="87" x2="494" y2="87" stroke="#d97757" stroke-width="1.9" stroke-dasharray="5 3" marker-end="url(#arr20)"/>
        </svg>
        <div class="topo-caption">圖 20-1：透過 PoE-Out Ping Watchdog 與惡意排程，將「單純網路設定」升級為對實體供電設備的干擾控制。</div>
      </div>
    </div>
    <div class="note-section">
      <h4>機房實況彩蛋</h4>
      <p>許多管理員喜歡在遠端站點開 <code>power-cycle-ping-enabled</code> 當救命機制；提醒務必區分「<code>UPr</code>（有 PoE-Out）」與標準「<code>UG</code>（僅 ether1 PoE-In）」兩款外觀幾乎相同的 RB5009，配線與排障時別拿錯機型。</p>
    </div>
  `
};
