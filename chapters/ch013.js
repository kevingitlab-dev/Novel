window.NOVEL_CHAPTERS[13] = {
  num: 13,
  timeline: "2026 年 12 月 20 日 · 11:05 · 內湖維運中心 · B2 機房與監控室",
  wordCount: "750",
  readMinutes: "4",
  html: `
<p>上午十一點零五分，大廳裡的躁動稍微壓下來了。陳柏衡讓黃振豪先安撫各科室回報「例行二層收斂測試」，自己則盯著 <code>NEI-EDGE-07</code> 終端機上那短短十幾行卻格外刺眼的狀態資訊。</p>

<div class="cli-block"><span class="log-meta">[admin@NEI-EDGE-07] &gt; /system/device-mode/print</span>       mode: enterprise
    flagged: yes
   flagging-enabled: yes
   scheduler: yes
       socks: no
       fetch: yes
        pptp: no
        l2tp: no
  bandwidth-test: yes
     traffic-gen: no
         sniffer: yes
       container: yes</div>

<p>林予彤站在一旁，目光順著每一行掃下去：「<code>flagged: yes</code>……什麼意思？這台路由器被誰舉發了？」</p>

<p>「你可以把它想成大樓門禁系統偵測到不尋常的撬鎖行為，自己拉下的<strong>紅色警戒鎖</strong>。」陳柏衡解釋，「RouterOS v7 後來加進了 <strong>Device Mode</strong> 這套安全機制，專門防止設備被入侵後變成攻擊跳板。一旦系統自己抓到可疑改動或未授權行為，就會把狀態標成 <code>flagged</code>——而且最厲害的是，<strong>遠端敲任何軟體指令都解不開這個標記</strong>。」</p>

<p>「啊？為什麼？」</p>

<p>「因為系統逼你證明『你是一個真的站在機櫃旁邊的人類』，不是千里之外的駭客。」陳柏衡指著下方另外一欄 <code>container: yes</code> 與 <code>bandwidth-test: yes</code>，「你必須走到那台鐵灰盒子前面，親手按下實體的 Reset／Mode 按鈕，或者直接拔插電源做冷重啟（Cold Reboot），才能在倒數視窗內確認變更。普通的 <code>/system/reboot</code> 軟體重啟反而會自動取消。」</p>

<p>阿凱這時也湊過來看了一眼，忽然吸了口氣：「等等，柏衡……你有沒有注意到上面寫著 <code>container: yes</code>？」</p>

<p>「我注意到了。」陳柏衡的臉色比剛才更冷，「我們內湖這批邊緣站，照標準佈署模板根本不會開 <code>container</code>——誰在這台只有 1 GB NAND 快閃記憶體的小盒子裡開了容器權限？」</p>

<p>這簡直是把一個大伏筆直接釘在牆上了。林予彤立刻在紅筆頁重重記下 <code>container=yes</code> 與 <code>bandwidth-test=yes</code>，一邊嘀咕：「等一下，如果 <code>flagged: yes</code> 是系統偵測異常才會亮，那是不是表示剛才對方在撤退的時候，試圖改動過什麼高風險權限？」</p>

<p>「八成是這樣。」陳柏衡調出北區那三座「暗紅」站點同步檢查 <code>/system/device-mode/print</code>。結果南港沒亮，桃園外圍備援站卻也悄悄亮起了一模一樣的 <code>flagged: yes</code>——而且是在昨天深夜，沒有任何一位值班工程師通報過。</p>

<p>「等等！」阿凱猛然轉身，「如果桃園昨晚就 <code>flagged</code> 了，那我們遠端集中監控中心（SIEM）為什麼一整晚完全沒跳通知？！」</p>

<p>三個人同時沉默了一秒。</p>

<p>「日誌規則。」陳柏衡幾乎不用思考，手指直接敲向 <code>/system/logging/print detail</code>，「昨天我們只看了記憶體緩衝跟南港的黑洞路由，還沒檢查每一台機器『到底把哪些日誌送出去了』。」</p>

<p>果然，當日誌規則展開在螢幕正中央時，林予彤看著那一行長長怪怪的英文符號，輕輕閉緊了嘴唇：有一條遠端 Syslog 規則，正用一段狡猾的<strong>正則表示式</strong>，精準抹掉所有跟 <code>flagged</code>、<code>eoip</code> 與 <code>mac-telnet</code> 有關的字眼。</p>
  `,
  noteHtml: `
    <div class="note-section">
      <h4>給一般讀者｜一分鐘生活比喻</h4>
      <p><strong>Device Mode（設備模式）</strong>就像銀行金庫的「雙重實體鎖」。就算小偷猜到了電腦密碼，系統偵測到異常舉動後會掛上 <code>flagged</code> 紅旗，強制要求「本人必須站在機器面前按實體按鈕或拔插電源」才能解除——遠端駭客再厲害也伸不進這隻手。</p>
    </div>
    <div class="note-section">
      <h4>給網路工程師｜本回關鍵 CLI 與原理解析</h4>
      <div class="note-cli"># 檢視目前 Device Mode 限制與 flagged 狀態
/system/device-mode/print

# 註：套用任何 /system/device-mode/update 變更時，
# 必須在倒數時間內「按下實體 Reset/Mode 鈕」或「斷電冷重啟」確認；
# 單純執行 /system/reboot 會取消變更而非確認！</div>
      <p><strong>安全觀念：</strong><code>bandwidth-test</code>、<code>fetch</code>、<code>sniffer</code> 與 <code>container</code> 在正式機房邊緣設備上若非必要皆應關閉，以縮小被劫持後的攻擊面（MTCSE 強化重點）。</p>
    </div>
    <div class="note-section">
      <h4>本回小拓撲圖｜Device Mode 實體確認防線</h4>
      <div class="topo-wrap">
        <svg viewBox="0 0 680 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="RouterOS v7 Device Mode Flagged 與實體確認機制">
          <defs><marker id="arr13" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" opacity="0.75"/></marker></defs>
          <rect x="24" y="48" width="168" height="82" rx="8" fill="none" stroke="#d97757" stroke-width="1.7"/>
          <text x="108" y="78" text-anchor="middle" fill="#d97757" font-size="12.5" font-weight="700">異常修改 / 入侵跡象</text>
          <text x="108" y="100" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="10.5">遠端指令無法解鎖</text>
          <text x="108" y="118" text-anchor="middle" fill="currentColor" opacity="0.6" font-size="9.5">軟體 reboot → 取消更新</text>
          <rect x="252" y="34" width="176" height="110" rx="10" fill="currentColor" fill-opacity="0.06" stroke="#d97757" stroke-width="1.8"/>
          <text x="340" y="66" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">Device Mode</text>
          <text x="340" y="90" text-anchor="middle" fill="#d97757" font-size="12" font-weight="700">flagged: yes</text>
          <text x="340" y="112" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="10">container=yes (可疑)</text>
          <text x="340" y="128" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="10">bandwidth-test=yes</text>
          <rect x="488" y="48" width="168" height="82" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.6"/>
          <text x="572" y="78" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="700">必須實體到場確認</text>
          <text x="572" y="100" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="10.5">Reset / Mode 鈕</text>
          <text x="572" y="118" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="10.5">或拔電冷重啟</text>
          <line x1="192" y1="89" x2="252" y2="89" stroke="#d97757" stroke-width="1.8" marker-end="url(#arr13)"/>
          <line x1="428" y1="89" x2="488" y2="89" stroke="currentColor" stroke-opacity="0.75" stroke-width="1.6" stroke-dasharray="5 3" marker-end="url(#arr13)"/>
        </svg>
        <div class="topo-caption">圖 13-1：<code>flagged: yes</code> 是 RouterOS v7 逼出「實體稽核需求」的關鍵警戒燈號。</div>
      </div>
    </div>
    <div class="note-section">
      <h4>機房實況彩蛋</h4>
      <p>在遠端代管機房遇到需要解封 <code>device-mode</code> 時，記得不要手滑按軟體 reboot——許多菜鳥工程師重開了三次才發現狀態都沒變，最後還是得拜託機房現場幫忙拔插電源。</p>
    </div>
  `
};
