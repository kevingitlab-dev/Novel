window.NOVEL_CHAPTERS[14] = {
  num: 14,
  timeline: "2026 年 12 月 20 日 · 13:10 · 內湖維運中心 · Syslog 規則解剖",
  wordCount: "700",
  readMinutes: "4",
  html: `
<p>午餐隨便啃了兩口超商捲餅，三個人又圍回了螢幕前。陳柏衡把 <code>TYN-BR-02</code> 與 <code>NEI-EDGE-07</code> 的日誌規則左右並排打開。外表上看起來完全正常，甚至都有乖乖設定遠端 Syslog 傳回內湖總部——唯一讓人起雞皮疙瘩的，是藏在規則最尾端的那一段 <code>regex</code>。</p>

<div class="cli-block"><span class="log-meta">[admin@TYN-BR-02] &gt; /system/logging/print detail</span> 0   topics=info,!debug action=memory prefix=""
 1   topics=error action=remote-siem prefix="TYN"
 2   topics=system,firewall action=remote-siem prefix="TYN"
     regex="^(?!.*(eoip|mac-telnet|flagged|svc-audit|sync-fallback)).*$"</div>

<p>林予彤盯著那一串滿是括號、驚嘆號和星號的符號，眉頭打成一個結：「……這看起來好像外星文。」</p>

<p>「這叫<strong>正則表示式（Regex）裡的負向先行斷言</strong>。」陳柏衡指尖劃過中間那五個單字，「翻成白話文就是：『<strong>只要這條紀錄裡面沒出現 eoip、mac-telnet、flagged、svc-audit、sync-fallback 這五個詞，才准寄給總部的 Syslog 伺服器</strong>』。換句話說，只要一出現這幾個字，紀錄就在路由器本地端被靜音攔截了。」</p>

<p>「等一下！」阿凱瞪大眼睛，「這不就是寫給監視器看的『黑名單馬賽克』？正常警報照樣寄出去，唯獨關於兇手的每個畫面全都被剪掉了！」</p>

<p>「更聰明的是，一般人巡檢 Syslog 伺服器時，會先確認『這台設備今天有沒有持續傳日誌進來？』——有！每分鐘都還在正常報 NTP 對時、介面上下線、管理員登入，所以大家不會起疑心，覺得日誌鏈路健康得很。」陳柏衡把這條規則寫進北區 24 站唯讀掃描的新比對特徵裡，結果一跑出來，原本亮琥珀色的七座分站裡，又有<strong>四座</strong>直接翻成了暗紅。</p>

<p>連原本以為安全的台中外圍轉接點，剛剛也在盤點表裡亮起了同樣的 <code>regex</code> 標籤。</p>

<p>林予彤沉默了一會兒，在筆記本上把剛才的線索串成一條直線：<em>「假裝風暴掩護（Ch.1）→ 藏進虛擬隧道（Ch.2）→ 從 MAC 側門進去（Ch.3）→ 用 Mangle 偷轉封包（Ch.4）→ 用黑洞吞稽核（Ch.7）→ 用 Regex 把日誌剪掉（Ch.14）。」</em>寫完她輕輕吸氣：「柏衡哥，這個人根本是照著我們維運團隊的檢查流程，一步一步把每個盲點都堵起來的。」</p>

<p>「所以他才那麼難抓。」陳柏衡並沒有因為對手老練而焦躁，反而把視線移回內湖總部的內網 ARP 清單。就在剛才這幾分鐘裡，大廳裡負責處理內部派工系統的平板忽然顯示了一次短暫的憑證警告——不是外部網站，而是連向內湖自己的一台監控伺服器。</p>

<p>「有人在同一個區域網路裡，偷偷換了閘道的臉。」柏衡把視線轉向阿凱，「查一下 <code>vlan10-ops</code> 的 <code>arp</code> 模式。」</p>

<p>不到十秒鐘，螢幕上跳出了一個最容易被初學者誤當成「救命仙丹」的設定字眼：<code>arp=proxy-arp</code>。</p>
  `,
  noteHtml: `
    <div class="note-section">
      <h4>給一般讀者｜一分鐘生活比喻</h4>
      <p><strong>Syslog 正則過濾（Regex）</strong>就像一間公司把監視器畫面定時上傳總公司備份，看似完全正常；但有人偷偷改了濾鏡，規定「只要畫面裡出現某五個人的名字，就自動剪掉不准上傳」。總公司每天都看得到辦公室畫面，卻永遠不知道真正關鍵的那五秒已經蒸發了。</p>
    </div>
    <div class="note-section">
      <h4>給網路工程師｜本回關鍵 CLI 與原理解析</h4>
      <div class="note-cli"># 稽核所有日誌轉送規則是否有異常 regex 排除條件
/system/logging/print detail
/system/logging/action/print detail

# 安全建議：重要稽核主機應同時比對「異常消失的事件」
# 並保留最小限度的獨立 Syslog 收集與變更通知</div>
      <p><strong>防禦要點：</strong><code>/system/logging</code> 的 <code>regex</code> 欄位非常強大（支援過濾雜訊訊息），但也因此容易被惡意濫用為精準隱蔽工具。日常稽核自動化腳本必須檢查 <code>regex!=&quot;&quot;</code> 的任何規則。</p>
    </div>
    <div class="note-section">
      <h4>本回小拓撲圖｜Syslog Regex 靜音過濾鏈</h4>
      <div class="topo-wrap">
        <svg viewBox="0 0 680 178" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Syslog 遠端規則遭 Regex 抹除關鍵事件示意圖">
          <defs><marker id="arr14" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" opacity="0.75"/></marker></defs>
          <rect x="24" y="34" width="160" height="46" rx="7" fill="none" stroke="currentColor" stroke-opacity="0.6"/>
          <text x="104" y="61" text-anchor="middle" fill="currentColor" font-size="11.5">例行事件 / NTP / 登入</text>
          <rect x="24" y="98" width="160" height="46" rx="7" fill="none" stroke="#d97757" stroke-width="1.6"/>
          <text x="104" y="125" text-anchor="middle" fill="#d97757" font-size="11">eoip / flagged / mac-telnet</text>
          <rect x="248" y="34" width="184" height="110" rx="10" fill="currentColor" fill-opacity="0.06" stroke="#d97757" stroke-width="1.7"/>
          <text x="340" y="68" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="700">/system/logging</text>
          <text x="340" y="92" text-anchor="middle" fill="#d97757" font-size="10.5">regex 排除關鍵字</text>
          <text x="340" y="114" text-anchor="middle" fill="currentColor" opacity="0.68" font-size="10">僅放行無害日誌</text>
          <rect x="494" y="34" width="162" height="46" rx="7" fill="none" stroke="currentColor" stroke-opacity="0.65"/>
          <text x="575" y="61" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="600">SIEM 遠端日誌庫</text>
          <rect x="494" y="98" width="162" height="46" rx="7" fill="none" stroke="#d97757" stroke-dasharray="5 3"/>
          <text x="575" y="125" text-anchor="middle" fill="#d97757" font-size="11">靜默消失（無痕）</text>
          <line x1="184" y1="57" x2="248" y2="57" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.5" marker-end="url(#arr14)"/>
          <line x1="184" y1="121" x2="248" y2="121" stroke="#d97757" stroke-width="1.7" marker-end="url(#arr14)"/>
          <line x1="432" y1="57" x2="494" y2="57" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.5" marker-end="url(#arr14)"/>
          <line x1="432" y1="121" x2="494" y2="121" stroke="#d97757" stroke-width="1.6" stroke-dasharray="5 3" marker-end="url(#arr14)"/>
        </svg>
        <div class="topo-caption">圖 14-1：SIEM 仍持續收到心跳日誌，讓人誤以為稽核鏈路正常，關鍵入侵證據卻早已在本地被正則濾除。</div>
      </div>
    </div>
    <div class="note-section">
      <h4>機房實況彩蛋</h4>
      <p>許多資安演練發現：「監控系統沒有收到告警」最常見的兩個原因，一是設備斷線了，二是有人幫你寫了一條過於貼心的過濾條件。<strong>註：</strong>RouterOS 實際內建的 POSIX/簡化 regex 引擎不支援所有 PCRE 負向先行語法，真實環境中常搭配多條規則分流或自訂 action/腳本達成同等排除效果。</p>
    </div>
  `
};
