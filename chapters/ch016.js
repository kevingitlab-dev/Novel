window.NOVEL_CHAPTERS[16] = {
  num: 16,
  timeline: "2026 年 12 月 20 日 · 14:48 · 內湖維運中心 · 頻寬煙霧彈",
  wordCount: "650",
  readMinutes: "4",
  html: `
<p>監控牆上的藍色長條圖一路頂到 <code>940 Mbps</code> 的天花板，把原本安穩的一千兆內網通道塞得滿滿噹噹。內湖大廳的幾支電話幾乎同時響了起來，各科室回報「內網檔案下載變卡」、「報表轉圈圈」，黃振豪快步走過來探頭問到底發生什麼事。</p>

<p>「有人把 <strong>Bandwidth Test（頻寬測試工具）</strong>打開了。」陳柏衡指著螢幕右上角那行幾乎爆表的數字，語氣反而比剛才更冷靜，「這工具本來是工程師驗收新拉好光纖時，用來測試兩台 MikroTik 之間能跑多快的。但如果在正式上線的骨幹裡忘記關掉伺服器端，它就是一門免費的重機槍。」</p>

<div class="cli-block"><span class="log-meta">[admin@NKG-AGG-03] &gt; /tool/bandwidth-server/print</span>         enabled: yes
    authenticate: no
   allocate-udp-ports-from: 2000
     max-sessions: 100

[admin@NKG-AGG-03] &gt; /tool/profile cpu=all
  NAME            CPU0    CPU1    CPU2    CPU3
  btest          78.5%   12.0%    8.5%    6.0%</div>

<p>林予彤盯著 <code>authenticate: no</code> 那一行，不敢置信：「連密碼都不用？」</p>

<p>「不用。而且你看它跑的量：<code>940 Mbps</code> 裡有整整 <code>918 Mbps</code> 都是毫無意義的測試垃圾封包。」陳柏衡沒有先急著把伺服器關掉，反而先讓阿凱同步截下 <code>sfp-sfpplus1</code> 上另一條小得可憐的流量曲線，「予彤，你猜他為什麼偏偏挑下午三點前、我們剛抓出 Proxy-ARP 的時候開這門砲？」</p>

<p>「想讓我們忙著接電話、順便蓋住別的流量？」</p>

<p>「完全猜對。」陳柏衡點點頭，伸出兩根手指比出對照，「九百多兆的洪流裡，只要混進兩三兆真正要偷走的加密資料，值班人員眼睛一掃，只會說『喔，是不是有人在跑測速？』——就算有人想拿封包側錄，幾秒鐘就會把硬碟灌爆。他把『大掃除』跟『偷東西』綁在一起做了。」</p>

<p>阿凱已經手腳俐落把內湖與南港之間的非法 btest 會話確認完畢：「柏衡，要關 <code>/tool/bandwidth-server</code> 了嗎？再不停下來，三樓的財務處快要把電話打爛了。」</p>

<p>「關吧，順手把 <code>enabled=no</code> 跟防火牆阻擋 <code>TCP/UDP 2000</code> 補上去。」陳柏衡答道，視線卻始終鎖在剛才那一瞬間閃過監控欄的另外一項小變化，「等這陣浪退下來，先別慶祝——幫我立刻查南港跟內湖的 <code>/file/print</code>。」</p>

<p><code>bandwidth-server</code> 關閉的第三秒，大廳裡的 <code>940 Mbps</code> 巨浪像被拔掉插頭般瞬間退去，各科室報表恢復秒開。但正如陳柏衡預料的那樣，在剛剛那場九百兆的噪音掩護底下，內湖七號站 <code>RB5009</code> 僅有的 <code>1 GB NAND</code> 內建快閃空間，硬生生少掉了 <code>18.4 MB</code>。</p>

<p>阿凱把指令敲上去，盯著回傳的列表，臉色一下子沉到了底。</p>

<p>「……柏衡，」他轉過頭來，「這裡多了一個沒人上傳過的檔案。副檔名也不是 <code>.rsc</code>，也不是 <code>.backup</code>。」</p>
  `,
  noteHtml: `
    <div class="note-section">
      <h4>給一般讀者｜一分鐘生活比喻</h4>
      <p><strong>Bandwidth Test（頻寬測速）</strong>原本像驗收新公路時派去跑全速的測試車。若正式開通後還留著免密碼測試閘門（<code>authenticate: no</code>），攻擊者就能叫幾百台空車同時衝上高速公路塞爆車道——大家都在抱怨大塞車的時候，真正載著機密檔案的那輛黑色休旅車早就順著車流混出城了。</p>
    </div>
    <div class="note-section">
      <h4>給網路工程師｜本回關鍵 CLI 與原理解析</h4>
      <div class="note-cli"># 正式環境務必關閉 Bandwidth Server，並以防火牆阻擋 TCP/UDP 2000
/tool/bandwidth-server/set enabled=no authenticate=yes
/ip/firewall/filter/add chain=input protocol=tcp dst-port=2000 action=drop
/ip/firewall/filter/add chain=input protocol=udp dst-port=2000 action=drop

# 同步善用 /tool/profile cpu=all 確認單核負載來源</div>
      <p><strong>維運常識：</strong><code>btest</code> 非常吃 CPU 資源，在生產路由器上千萬別自己當測速端點（應該在兩台測試終端機之間使用 <code>iperf3</code> 穿越路由器量測，才會測出真實轉發能力）。</p>
    </div>
    <div class="note-section">
      <h4>本回小拓撲圖｜頻寬煙霧彈遮蔽竊密通道</h4>
      <div class="topo-wrap">
        <svg viewBox="0 0 680 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bandwidth Test 巨量流量遮蔽真實竊密示意圖">
          <defs><marker id="arr16" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" opacity="0.75"/></marker></defs>
          <rect x="24" y="34" width="170" height="50" rx="7" fill="none" stroke="currentColor" stroke-opacity="0.65"/>
          <text x="109" y="57" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="600">btest 噪音洪流</text>
          <text x="109" y="74" text-anchor="middle" fill="currentColor" opacity="0.68" font-size="10">918 Mbps (TCP/UDP 2000)</text>
          <rect x="24" y="98" width="170" height="50" rx="7" fill="none" stroke="#d97757" stroke-width="1.7"/>
          <text x="109" y="121" text-anchor="middle" fill="#d97757" font-size="11.5" font-weight="700">真實滲透與寫檔</text>
          <text x="109" y="138" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="10">僅 2–3 Mbps（混雜其中）</text>
          <rect x="256" y="34" width="170" height="114" rx="10" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.8" stroke-width="1.6"/>
          <text x="341" y="74" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">1 Gbps 骨幹鏈路</text>
          <text x="341" y="98" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="10.5">側錄硬碟瞬間爆滿</text>
          <text x="341" y="120" text-anchor="middle" fill="#d97757" font-size="10">CPU0 衝高至 78.5%</text>
          <rect x="488" y="34" width="168" height="114" rx="10" fill="none" stroke="#d97757" stroke-width="1.6" stroke-dasharray="5 3"/>
          <text x="572" y="78" text-anchor="middle" fill="#d97757" font-size="12.5" font-weight="700">內部 NAND 寫入</text>
          <text x="572" y="102" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="11">憑空多出 18.4 MB</text>
          <text x="572" y="122" text-anchor="middle" fill="currentColor" opacity="0.65" font-size="10">接續第 17 回〈隱藏檔〉</text>
          <line x1="194" y1="59" x2="256" y2="75" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.6" marker-end="url(#arr16)"/>
          <line x1="194" y1="123" x2="256" y2="108" stroke="#d97757" stroke-width="1.8" marker-end="url(#arr16)"/>
          <line x1="426" y1="92" x2="488" y2="92" stroke="#d97757" stroke-width="1.8" stroke-dasharray="5 3" marker-end="url(#arr16)"/>
        </svg>
        <div class="topo-caption">圖 16-1：利用免密碼的 Bandwidth Server 打出 918 Mbps 煙霧，掩護異常檔案悄悄寫入邊緣設備快閃空間。</div>
      </div>
    </div>
    <div class="note-section">
      <h4>機房實況彩蛋</h4>
      <p>資深網工第一時間進新環境接手時，檢查清單前十名一定包含 <code>/tool/bandwidth-server</code>、<code>/ip/socks</code>、<code>/ip/proxy</code> 與 <code>/ip/dns allow-remote-requests</code>——這幾個方便工具開著忘記關，全都是現成的踩坑熱點。</p>
    </div>
  `
};
