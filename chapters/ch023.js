window.NOVEL_CHAPTERS[23] = {
  num: 23,
  timeline: "2026 年 12 月 21 日 · 00:08 · 內湖 B2 光纖交接盤 · 物理光訊號異常",
  wordCount: "900",
  readMinutes: "4",
  html: `
<p>午夜剛過八分，三個人站在 B2 機房靠西側那面冰冷的灰色光纖配線箱（ODF）前。阿凱手裡拎著那支陪伴他八年的紅光筆（VFL，視覺故障定位儀）跟數位光功率計，頭燈照亮了一排排整齊盤成圓圈的黃色單模光纖。</p>

<p>剛才在監控室裡，陳柏衡用 <code>/interface/ethernet/monitor sfp-sfpplus1 once</code> 抓下來的 DDM（數位診斷監控）讀數，清楚得像一份驗光報告：</p>

<div class="cli-block"><span class="log-meta">[admin@NEI-EDGE-07] &gt; /interface/ethernet/monitor sfp-sfpplus1 once</span>           status: link-ok
       sfp-rx-power: -8.6 dBm   (正常基準：-5.3 dBm · 驟降 3.3 dB)
       sfp-tx-power: -4.1 dBm   (與昨日一致)
    sfp-temperature: 43 C
     sfp-rx-loss: no</div>

<p>林予彤捧著筆記本，盯著「<code>-5.3 → -8.6 dBm</code>」的數字疑惑地問：「只掉了 <code>3.3</code>？不是還是 <code>link-ok</code> 嗎？為什麼阿凱哥剛剛說少了一半的光？」</p>

<p>「因為光功率用的 <strong>dBm</strong> 是對數單位。」陳柏衡一邊替阿凱扶著鐵盤側門，一邊順口拆解，「在對數的世界裡，每少 <strong>3 dB</strong> 就大約代表能量被硬生生切掉了一半。我們的發送端 <code>TX</code> 完全沒變，模組溫度也沒飄，可是收到的光卻像被誰攔路對半砍了一刀——這最常見的只有兩種可能：光纖被壓彎漏光，或者中間多了一個<strong>被動式光纖分光器（Optical Splitter）</strong>。」</p>

<p>「就像拿著水管送水，半路有人接了個三通閥偷偷分走一半？」予彤秒懂。</p>

<p>「沒錯。而且最麻煩的是光線照樣通、網路一秒都不斷，平常只看 <code>link-ok</code> 的人永遠發現不了。」</p>

<p>阿凱蹲在配線盤最底層，拿放大鏡沿著內湖往桃園那條編號 <code>F-07A</code> 的黃色纖芯一路摸進去。三十秒後，他的呼吸突然停了一下，輕聲喚了兩人一聲：「……過來看看。」</p>

<p>手電筒光束穩穩停在盤底一團黑色防塵海綿後方。那裡原本只該有一條乾淨的單模熔接保護套管，此刻卻多了一個比口香糖還小的銀灰色塑膠方塊，細如髮絲的第三條暗灰光纖從方塊側邊溜出，沿著機房地板鐵架邊緣一路通往樓梯井側邊的舊弱電間。</p>

<p><strong>50:50 無源分光竊聽器。</strong>不用插電、不會發熱、沒有任何 IP 或 MAC 位址。</p>

<p>「這根本沒辦法在 RouterOS 裡面抓到，」林予彤愣愣望著那只小到幾乎能藏進手心裡的灰盒子，「要不是 DDM 顯示 RX 掉了 3.3 dB……」</p>

<p>「物理層永遠不會陪軟體一起說謊。」陳柏衡沒有立刻伸手碰那個分光器——上頭可能還留著指紋，而且一旦拔動，接在弱電間另一頭的人馬上就知道露餡了。他迅速用手機開啟閃光燈拍下原狀、記錄時間與座標，壓低聲音對阿凱說：「拍照留存，通知保全調閱這兩週進出 B2 跟樓梯弱電間的門禁刷卡紀錄——先別拆，讓它繼續睡著，明天交給專案安檢人員一起採證。」</p>

<p>走出 B2 時，走廊監視器紅點輕輕閃了一瞬。阿凱一路氣得小聲碎念著到底是哪家承包商進出機房沒搜包，陳柏衡卻安靜下來，眼神在剛才拍照時掃過的一行細字上停了下來——那只分光器背面，竟用極細的銀色筆標著三個字元：<code>G-82</code>。</p>

<p>回到大廳，陳柏衡把電腦桌上的 <code>/ip/pool</code> 盤點結果拉到最前面時，他突然明白為什麼這兩週的門禁可能只是其中一塊拼圖——有人在實體層偷偷聽光，在二層偷架隧道，此刻又悄悄在三層把自己家門口的 <strong>IP 地址池</strong>往外撐大了一整圈。</p>
  `,
  noteHtml: `
    <div class="note-section">
      <h4>給一般讀者｜一分鐘生活比喻</h4>
      <p><strong>SFP+ DDM 與 3 dB 法則</strong>：光纖就像傳送光訊號的水管。<code>dBm</code> 是一個特別的刻度，每下降 <strong>3 dB</strong> 就表示亮度少了一半。如果兩頭機器都沒壞、燈號也照常綠著（<code>link-ok</code>），亮度卻莫名其妙剛好掉了一半——多半代表半路被人接了一個「三通分流器」，把另一半的光悄悄引去偷看了。</p>
    </div>
    <div class="note-section">
      <h4>給網路工程師｜本回關鍵 CLI 與光學監控</h4>
      <div class="note-cli"># 讀取光模組即時 DDM（數位診斷監控）數據
/interface/ethernet/monitor sfp-sfpplus1 once

# 建議對所有重要主幹光口建立 RX Power 基線告警（例如偏移超過 ±2 dB 立即通知）</div>
      <p><strong>現場排查原則：</strong>被動式分光竊聽（Optical Tap）不需要電力也不出現在任何網路掃描中。結合<strong>持續追蹤 <code>sfp-rx-power</code> 基線變化</strong>與<strong>機房實體盤點／門禁稽核</strong>，是防範物理層竊聽唯一可靠的辦法。</p>
    </div>
    <div class="note-section">
      <h4>本回小拓撲圖｜50:50 無源光纖分光竊聽</h4>
      <div class="topo-wrap">
        <svg viewBox="0 0 680 178" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="SFP+ DDM 光功率下降 3.3 dB 揭示光纖分光竊聽圖">
          <defs><marker id="arr23" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" opacity="0.75"/></marker></defs>
          <rect x="24" y="42" width="150" height="72" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.65"/>
          <text x="99" y="72" text-anchor="middle" fill="currentColor" font-size="12" font-weight="600">對端發送 TX</text>
          <text x="99" y="94" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="10.5">-4.1 dBm（正常）</text>
          <rect x="248" y="34" width="166" height="88" rx="8" fill="none" stroke="#d97757" stroke-width="1.8"/>
          <text x="331" y="64" text-anchor="middle" fill="#d97757" font-size="12.5" font-weight="700">ODF 微型分光器</text>
          <text x="331" y="86" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="10.5">50:50 被動分流 (-3.3 dB)</text>
          <text x="331" y="106" text-anchor="middle" fill="currentColor" opacity="0.6" font-size="9.5">免電 · 無 IP/MAC</text>
          <rect x="492" y="20" width="164" height="58" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.65"/>
          <text x="574" y="45" text-anchor="middle" fill="currentColor" font-size="12" font-weight="600">sfp-sfpplus1 RX</text>
          <text x="574" y="64" text-anchor="middle" fill="#d97757" font-size="10.5">-8.6 dBm（仍 link-ok）</text>
          <rect x="492" y="98" width="164" height="58" rx="8" fill="none" stroke="#d97757" stroke-dasharray="5 3" stroke-width="1.6"/>
          <text x="574" y="123" text-anchor="middle" fill="#d97757" font-size="12" font-weight="700">側錄光芯</text>
          <text x="574" y="142" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="10">通往弱電間盲區</text>
          <line x1="174" y1="78" x2="248" y2="78" stroke="currentColor" stroke-opacity="0.75" stroke-width="1.7" marker-end="url(#arr23)"/>
          <line x1="414" y1="62" x2="492" y2="49" stroke="currentColor" stroke-opacity="0.75" stroke-width="1.6" marker-end="url(#arr23)"/>
          <line x1="414" y1="96" x2="492" y2="127" stroke="#d97757" stroke-width="1.8" stroke-dasharray="5 3" marker-end="url(#arr23)"/>
        </svg>
        <div class="topo-caption">圖 23-1：DDM 接收功率異常驟降 3.3 dB（光能量減半），成功在物理層抓出免供電光纖竊聽點。</div>
      </div>
    </div>
    <div class="note-section">
      <h4>機房實況彩蛋</h4>
      <p>除了分光器，過度彎折光纖（Macro-bending）也能在不剪斷線的情況下竊聽訊號。定期觀察 DDM 長期趨勢曲線（即使仍在 <code>link-ok</code> 範圍內），是高機密機房的基本功。</p>
    </div>
  `
};
