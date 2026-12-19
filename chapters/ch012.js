window.NOVEL_CHAPTERS[12] = {
  num: 12,
  timeline: "2026 年 12 月 20 日 · 10:32 · 內湖維運中心 · 二層拓撲奪權",
  wordCount: "850",
  readMinutes: "4",
  html: `
<p>上午十點三十二分，內湖維運中心的大螢幕像被風掃過的麥田，原本安靜的綠色欄位在短短幾秒鐘內閃過一排橘黃色警告：<code>br-core: RSTP Root Bridge changed</code>，緊接著是南港、桃園兩個站點相繼丟出短暫的三百毫秒抖動。</p>

<p>林予彤差點以為自己看錯：「怎麼突然都在抖？不是剛把 <code>ether4</code> 隔離掉了嗎？」</p>

<p>「這不是風暴，是<strong>奪權</strong>。」陳柏衡雙手飛快敲上指令，把 <code>/interface/bridge/monitor br-core once</code> 叫到眼前。</p>

<div class="cli-block"><span class="log-meta">[admin@NEI-EDGE-07] &gt; /interface/bridge/monitor br-core once</span>                  state: enabled
    current-mac-address: DC:2C:6E:51:A4:09
            root-bridge: no
         root-bridge-id: 0x0000.D4:CA:6D:8F:12:4C
         root-path-cost: 20000
              root-port: eoip-diag07
             port-count: 10</div>

<p>看到 <code>root-bridge-id: 0x0000.D4:CA:6D:8F:12:4C</code> 那一刻，陳柏衡跟阿凱同時冷靜下來，臉色卻都難看極了。</p>

<p>「<code>0x0000</code>！」阿凱嘶了一口氣，「他把優先權直接拉到最低的零，從 <code>eoip-diag07</code> 搶走了整座二層網路的 Root Bridge（根橋）寶座！」</p>

<p>林予彤抓緊筆，連忙問：「等等，Root Bridge 又是什麼？搶走它會怎樣？」</p>

<p>「你可以把 <strong>RSTP（快速生成樹協定）</strong>想成一堆路口的交通警察，為了怕網路線不小心接成一個圓圈、讓廣播封包在裡面無限打轉塞死，所有交換器會先投票選出一位『總指揮（Root Bridge）』，再規定其他路口以他為中心排成一棵沒有迴圈的樹。」陳柏衡指著螢幕上那串 <code>0x0000</code>，「投票規則很單純：<strong>誰的數字越小，誰就當老大</strong>。預設值是 <code>0x8000</code>（32768），核心機房平常會設 <code>0x1000</code>。」</p>

<p>「結果有人把自己的數字寫成 <code>0x0000</code>，強迫大家重新站隊？」予彤眼睛亮了起來，「就像有人突然舉著比校長更大的牌子衝進操場，全校學生都得重新排隊！」</p>

<p>「而且重新排隊的瞬間，會觸發 <strong>TCN（拓撲變更通知）</strong>。」陳柏衡點出關鍵，「所有交換器為了安全，會在那一秒把原本記好的 MAC 地址表清掉重學。全網瞬間變慢、一堆無關緊要的監視器與警報器叮咚亂叫——<strong>所有人都在忙著找哪條線鬆了，剛好沒人有空去看 <code>ether7</code> 那條側錄線被誰悄悄收尾了</strong>。」</p>

<p>果然，螢幕左上角的監控牆開始響起其他科室打進來的內線電話，黃振豪在遠處大喊著「是誰動到核心交換器了！」，整個大廳在三十秒內陷入一片躁動。</p>

<p>「柏衡，要不要立刻把 <code>NEI-EDGE-07</code> 的 RSTP 優先權壓下去，或是在 <code>eoip-diag07</code> 開 <code>edge=yes</code> 跟 <code>bpdu-guard=yes</code>？」阿凱的手已經放在鍵盤上。</p>

<p>「先對所有不該參選的邊緣與隧道埠啟用 <code>bpdu-guard</code> 思路沒錯，但記住：<strong>如果 <code>eoip-diag07</code> 開了 <code>bpdu-guard</code>，它收到對方送來的 BPDU 會直接把整個埠關成 disabled，那條線會瞬間斷掉、觸發 <code>Netwatch</code></strong>。」陳柏衡語速極快卻絲毫不亂，「我們先在內湖七號站與南港的核心層把 <code>root-bridge</code> 搶回來，同時只讓真正屬於核心光纖的 <code>sfp-sfpplus1</code> 走生成樹，不要讓外部隧道影響我們的根橋判定。」</p>

<p>剛說完，螢幕右下角突然彈出一則來自 RouterOS 系統狀態列的黃色提示，連一向沉著的陳柏衡都停住手多看了三秒。</p>

<p>原本只是檢查系統健全度的 <code>NEI-EDGE-07</code>，在剛才那陣劇烈晃動之後，系統模式狀態悄悄翻了一行字。</p>

<p><code>/system/device-mode/print</code> —— <code>flagged: yes</code>。</p>

<p>「等一下，」阿凱湊近螢幕，聲音突然變得乾澀，「Device Mode 被標記了？」</p>

<p>柏衡緩緩點頭：「機器自己拉了最後一道防線。」</p>
  `,
  noteHtml: `
    <div class="note-section">
      <h4>給一般讀者｜一分鐘生活比喻</h4>
      <p><strong>RSTP（快速生成樹協定）</strong>就像學校為了避免走廊打結，選出一位「總隊長（Root Bridge）」，所有人以他為起點排隊。投票規則是「號碼越小越優先」。如果有人拿著 <code>0x0000</code> 號牌子闖進來搶當總隊長，全場就會被迫重新整隊，趁這陣混亂偷做小動作。</p>
    </div>
    <div class="note-section">
      <h4>給網路工程師｜本回關鍵 CLI 與原理解析</h4>
      <div class="note-cli"># 檢查目前的 RSTP Root Bridge 與優先權
/interface/bridge/monitor br-core once
/interface/bridge/print where name=br-core

# 保護接入埠免受惡意 BPDU 奪權（確認非核心上行埠後再套用）
/interface/bridge/port set [find interface=ether2] edge=yes bpdu-guard=yes

# 提醒：核心交換器應明確設定低優先權（如 priority=0x1000）鎖定合法根橋</div>
      <p><strong>實戰細節：</strong>RouterOS 的 <code>edge=yes</code> + <code>bpdu-guard=yes</code> 只要在邊緣埠收到任何 BPDU，就會立即關閉該埠避免拓撲被劫持；但若是用來釣魚觀察的異常隧道，盲目套用會觸發狀態切換。</p>
    </div>
    <div class="note-section">
      <h4>本回小拓撲圖｜RSTP Root Bridge 0x0000 奪權戰</h4>
      <div class="topo-wrap">
        <svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="RSTP Root Bridge 優先權奪權示意圖">
          <defs><marker id="arr12" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" opacity="0.75"/></marker></defs>
          <rect x="24" y="54" width="166" height="76" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.55" stroke-width="1.5"/>
          <text x="107" y="84" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="600">原核心 Root Bridge</text>
          <text x="107" y="106" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="10.5">priority: 0x1000</text>
          <rect x="256" y="42" width="170" height="100" rx="10" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.8" stroke-width="1.7"/>
          <text x="341" y="76" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">NEI-EDGE-07</text>
          <text x="341" y="98" text-anchor="middle" fill="#d97757" font-size="10.5">TCN 重算 / 清空學習表</text>
          <text x="341" y="118" text-anchor="middle" fill="currentColor" opacity="0.68" font-size="10">全網短暫抖動</text>
          <rect x="492" y="54" width="164" height="76" rx="8" fill="none" stroke="#d97757" stroke-width="1.8"/>
          <text x="574" y="80" text-anchor="middle" fill="#d97757" font-size="12.5" font-weight="700">偽造 BPDU 奪權源</text>
          <text x="574" y="100" text-anchor="middle" fill="currentColor" opacity="0.78" font-size="10.5">0x0000.D4:CA:6D:8F:12:4C</text>
          <text x="574" y="118" text-anchor="middle" fill="#d97757" font-size="9.5">優先權壓制全網</text>
          <line x1="256" y1="92" x2="190" y2="92" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.4" stroke-dasharray="4 3" marker-end="url(#arr12)"/>
          <line x1="492" y1="92" x2="426" y2="92" stroke="#d97757" stroke-width="1.9" marker-end="url(#arr12)"/>
        </svg>
        <div class="topo-caption">圖 12-1：從 <code>eoip-diag07</code> 注入的 <code>0x0000</code> BPDU 奪走根橋身分，強迫交換器重新收斂以掩護撤離。</div>
      </div>
    </div>
    <div class="note-section">
      <h4>機房實況彩蛋</h4>
      <p>許多工程師會順手幫所有接入埠留預設 <code>bpdu-guard=no</code>，直到某天有人帶一台小交換器插上辦公室網路線，整層樓的網路就在三秒鐘內陷入「鬼打牆」重算。</p>
    </div>
  `
};
