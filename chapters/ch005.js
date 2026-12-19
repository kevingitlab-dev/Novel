window.NOVEL_CHAPTERS[5] = {
  num: 5,
  timeline: "2026 年 12 月 20 日 · 00:12 · 內湖維運中心 · 帶外探針解析",
  wordCount: "2,050",
  readMinutes: "5",
  html: `
<p>時鐘跨過午夜十二點時，會議室門外傳來輪班保全輕輕拉過伸縮帶的聲響。日期從十二月十九日悄悄翻到二十日，一整座內湖大樓只剩這間玻璃窗還亮著一盞不刺眼的桌燈。</p>

<p>桌上的兩個便當盒早就收拾乾淨了。陳柏衡打開終端機，把剛才掃出來的 <code>/tool/netwatch/print detail</code> 完整展開在兩人面前。一共四筆探針，前三筆都是寫得清楚明白的內部閘道與公網 DNS 基準檢測；唯獨第四筆，靜靜擠在最下面。</p>

<div class="cli-block"><span class="log-meta">[admin@NEI-EDGE-07] &gt; /tool/netwatch/print detail where interval=4s</span> 3   ;;; wan-latency-baseline
     host=203.0.113.88 type=icmp interval=4s timeout=1s
     packet-count=2 packet-interval=500ms thr-loss-percent=60%
     status=up since=2026-12-14 01:58:19
     up-script="/ip/firewall/mangle/enable [find comment=\"qos-ext\"]"
     down-script="/system/script/run sync-fallback"</div>

<p>林予彤盯著 <code>since=2026-12-14 01:58:19</code> 那行時間戳記，立刻翻開筆記本對照前一頁，手指猛然停住。</p>

<p>「一點五十八分十九秒……柏衡哥，剛才那筆 <code>mac-telnet</code> 登入，是 <strong>2026 年 12 月 14 日 01:57:04</strong>！」</p>

<p>一分十五秒。足夠那個看不見的訪客從側門走進來，掛好 <code>eoip-diag07</code>、寫好兩條 Mangle 規則，最後再釘下這顆每四秒跳動一次的心跳探針。</p>

<p>「Netwatch 平常是拿來做什麼的？」予彤問得很快，卻沒有亂了條理。</p>

<p>「本來是好東西。」陳柏衡指著前三筆正常紀錄，「路由器定時往某個指標 IP 送出 Ping（ICMP 檢測），如果連續掉包或斷線，就自動切換備援線路，或者發一則通知給我們，這叫『帶外監控』的自動化觸手。尤其到了 RouterOS v7，Netwatch 重寫過以後功能更細，連丟包門檻 <code>thr-loss-percent</code> 跟發包數量都能精確調整。」</p>

<p>「可是這裡的 <code>down-script</code> 不是寄通知。」予彤唸出那一行字，「是叫這台機器自己去跑一個叫 <code>sync-fallback</code> 的腳本。」</p>

<p>「而且它用的對象是一個沒登記在我們任何文件裡的公網 IP，<code>203.0.113.88</code>。」陳柏衡沒有直接執行 <code>sync-fallback</code>，只用 <code>/system/script/print detail</code> 把內容唯讀印出來看了一眼。</p>

<div class="cli-block"><span class="log-meta">[admin@NEI-EDGE-07] &gt; /system/script/print detail where name=sync-fallback</span> 1   name="sync-fallback" owner="svc-audit" policy=read,write,test
     source={
       /ip/firewall/mangle/disable [find comment="qos-ext"];
       :local t [/system/clock/get time];
       :log debug ("hb-miss " . $t);
       /interface/eoip/set [find name="eoip-diag07"] disabled=no;
     }</div>

<p>林予彤安靜看了三秒，忽然感覺背脊上輕輕過了一陣涼意。</p>

<p>「我懂了……」她低聲說，「這根本不是拿來監控網路有沒有壞掉的。這是對方設的<strong>死人開關</strong>。」</p>

<p>陳柏衡挑了挑眉：「說說看。」</p>

<p>「對方在外面架著 <code>203.0.113.88</code>，讓這台機器每四秒去敲一次門。平常它回說『在』，這條線路就保持著安安靜靜的偽裝狀態；如果哪天我們突然把它的外連剪斷、或者想偷偷把 <code>eoip-diag07</code> 關起來，只要探針沒聽到回音，機器就會自己幫它把通道再打開一次。」</p>

<p>「而且更陰險的是，<code>up-script</code> 和 <code>down-script</code> 都在暗處互相切換。」陳柏衡補充道，「平常 <code>sync-fallback</code> 用 <code>:log debug</code> 寫日誌，而預設 Syslog 根本不留 <code>debug</code> 等級，值班台永遠看不見半行字。甚至——如果你現在手賤把 <code>203.0.113.88</code> 封死，等於直接告訴對方：『內湖七號站發現你了。』」</p>

<p>林予彤不自覺往椅背靠了一點，看著螢幕裡安靜閃爍的游標：「那我們什麼都不能動？」</p>

<p>「不能硬剪，但可以先記住它的節拍，再往更深的地方摸。」陳柏衡站起來伸展了一下略顯僵硬的肩膀，順手從背包裡翻出兩顆剛才在超商買的飯糰——一顆明太子、一顆鮪魚——放了一顆在予彤桌上，「先填肚子，跨夜班最忌諱空胃熬。」</p>

<p>「你背包簡直像便利商店耶。」林予彤笑了笑，撕開明太子飯糰的包裝，「對了，昨天在 B2 撿到的那張藍標籤……你還沒交給內控組當證物對吧？」</p>

<p>會議室裡突然安靜了一小會兒。陳柏衡正低頭撕著塑膠膜，動作慢了半拍。</p>

<p>「嗯。」他沒打算拿漂亮話搪塞她，「五年前桃園中繼站出事後，顧老師曾經要我去調一份備援交換器的暫存紀錄。我那時候太聽主管的話，先照程序填單等核准；等兩週後單子簽下來，機器早被廠商換新清空了。」</p>

<p>林予彤停住咀嚼，靜靜聽著。</p>

<p>「這次我也怕自己想太多，怕只是因為看見熟悉的標籤字跡就先入為主。」陳柏衡抬起眼，眼神清亮而疲憊，「在還沒拿到第二份鐵證之前，我想先確定自己追的是事實，不是五年前沒放下的影子。」</p>

<p>女孩沒有說「你一定沒錯」那種廉價安慰。她把咬了一口的飯糰放在餐巾紙上，認真點點頭：「那我陪你對帳。反正你剛剛說過，機器不會說謊，只是大家常懶得把整張表格看完。」</p>

<p>陳柏衡看著她認真的樣子，緊繃了一整個晚上的眉眼鬆開了些許：「顧老師要是聽到你這句，大概會直接免掉你的實習考核。」</p>

<p>「真的假的？他很嚴格嗎？」</p>

<p>「嚴格到我們以前做 VLAN 實驗少寫一個 <code>comment</code>，他會叫我們隔天早上用純手工把整份設定重新背一遍。」陳柏衡的視線落在那盞柔和的桌燈上，聲音不知不覺放輕了幾分，「我記得二零一九年夏天，我們在桃園機房搬一整座機櫃。凌晨兩點，我因為太累，偷懶把兩條管理線貼成一樣的顏色，心想反正隔天白天再補就好。顧老師走過來摸著線槽沒罵人，只把總電源旁邊的折疊椅拉過來陪我坐著，讓我一條一條重新測、重新打標籤、重新貼平。那天我們忙到早上六點半，出去吃涼麵的時候他跟我說：『柏衡，機房裡偷懶省下的三分鐘，將來都是你自己用三天都還不清的債。』」</p>

<p>林予彤靜靜捧著杯子，沒有打斷他。她這才明白，為什麼陳柏衡寧可熬到凌晨兩點也不肯重開機、為什麼他在蘇志偉要求先交差時還是把結案單壓了下來。那些看似固執的習慣，其實是一個人用很長的時間從另一個人身上接下來、捨不得弄丟的規矩。</p>

<p>「他還有一件事很討厭，」陳柏衡輕輕笑了一下，笑意卻很快收斂下來，「不管多小的管理 VLAN，只要沒在白板上標清楚去向，誰都不能通電。」</p>

<p>話剛說到這裡，陳柏衡的視線忽然凝固在半空中，慢慢轉回桌上的筆電。</p>

<p>「怎麼了？」予彤立刻順著他的目光看過去。</p>

<p>「我們剛才看了 <code>eoip-diag07</code>、看了 <code>mangle</code>、看了 <code>netwatch</code>。」陳柏衡敲下兩下鍵盤，調出剛才被忽略的一項背景計數——<code>203.0.113.88</code> 的 ICMP 檢測並不是直接從 <code>ether1</code> 公網口出去的。在封包追蹤的來源介面欄裡，寫的是一個他們從今晚開始就沒核對過的邏輯編號：</p>

<div class="cli-block"><span class="log-meta">檢視 Bridge VLAN Filtering 靜態與動態標籤狀態</span>[admin@NEI-EDGE-07] &gt; /interface/bridge/vlan/print detail where bridge=br-core
 0   bridge=br-core vlan-ids=10 tagged=br-core,ether1,sfp-sfpplus1 untagged=ether2,ether3
 1   bridge=br-core vlan-ids=99 tagged=br-core,ether1,sfp-sfpplus1,ether5
     untagged="" current-tagged=br-core,ether1,sfp-sfpplus1,ether5,eoip-diag07</div>

<p>陳柏衡用食指點著最後一行最右側那個字眼，嗓音低了下去。</p>

<p>「<code>VLAN 99</code>。那是我們全館最底層的<strong>管理 VLAN</strong>。」</p>

<p>林予彤眨了眨眼，馬上想起他剛才講過的話：「可是 <code>tagged</code> 列表裡面明明沒有寫 <code>eoip-diag07</code> 啊？為什麼 <code>current-tagged</code> 多出來了？」</p>

<p>「它被動態透傳了。」陳柏衡盯著那行不該出現的標籤，把飯糰的包裝袋摺整齊放回桌邊，「有人在 Bridge VLAN Filtering 底下開了一道縫——我們剛才以為只在對付一台被入侵的邊緣站，其實它早就偷偷摸進了只有管理員才能搭的那班電梯。」</p>

<p>午夜零點三十九分。阿凱推開會議室玻璃門回來交班時，看見的是一個已經寫滿了三層箭頭的玻璃白板、兩個吃了一半的便利商店飯糰，還有兩個坐在一起安靜盯著同一行藍色終端機文字的人。</p>

<p>「喂，」阿凱把剛熱好的罐裝黑咖啡放進陳柏衡手邊，「你們兩個不用換氣的喔？我剛在樓下聽到南港轉接點也傳了兩則奇怪的 <code>debug</code> 紀錄，要不要順便看？」</p>

<p>陳柏衡接過熱咖啡，把目光從 <code>VLAN 99</code> 移向阿凱，語氣異常沉穩：「要。而且天亮前，我得去把所有帶 <code>99</code> 的標籤清單重拉一次。」</p>
  `,
  noteHtml: `
    <div class="note-section">
      <h4>給一般讀者｜一分鐘生活比喻</h4>
      <p><strong>Netwatch（帶外監控探針）</strong>就像保全每晚定時打去總部的「平安電話」。本來用意很善良——電話沒通就自動切換備援路線。但如果被動過手腳，它就變成電影裡的<strong>「死人開關」</strong>：每隔四秒鐘問一次主機「你還在嗎？」，只要管理員貿然切斷外連，它就會立刻執行預先藏好的腳本，悄悄把後門再打開。</p>
      <p>而 <strong>管理 VLAN（如 VLAN 99）</strong>，則像是同棟大樓裡只有工程部刷卡才能搭的「專用電梯樓層」。一般住戶的封包不該被允許混進這台電梯。</p>
    </div>

    <div class="note-section">
      <h4>給網路工程師｜本回關鍵 CLI 與原理解析</h4>
      <div class="note-cli"># RouterOS v7 進階 ICMP Netwatch 檢測與腳本檢查
/tool/netwatch/print detail
/system/script/print detail where name=sync-fallback

# 核對靜態設定 vs. 動態運行中的 Bridge VLAN Filtering
/interface/bridge/vlan/print detail where bridge=br-core</div>
      <p><strong>關鍵排查細節：</strong></p>
      <p>1. RouterOS v7 重寫了 Netwatch，支援 <code>type=icmp</code>、<code>packet-count</code>、<code>packet-interval</code> 與 <code>thr-loss-percent</code>（預設 85%）。務必連同 <code>up-script</code>、<code>down-script</code> 與 <code>/system/scheduler</code> 一起稽核。</p>
      <p>2. <code>:log debug</code> 在未修改 logging rules 前不會送往遠端預設 Syslog，因此極適合用來藏匿異常切換事件。</p>
      <p>3. 比較 <code>/interface/bridge/vlan/print detail</code> 內的靜態欄位（<code>tagged=</code>）與動態實際欄位（<code>current-tagged=</code>），能立刻揪出被動態加入或 PVID/VLAN 誤配導致的意外透傳。</p>
    </div>

    <div class="note-section">
      <h4>本回小拓撲圖｜Netwatch 死人開關與 VLAN 99 透傳</h4>
      <div class="topo-wrap">
        <svg viewBox="0 0 680 212" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Netwatch ICMP 探針與管理 VLAN 99 動態透傳圖">
          <defs>
            <marker id="arr5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" opacity="0.75"/>
            </marker>
          </defs>
          <rect x="24" y="34" width="180" height="66" rx="8" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.72" stroke-width="1.5"/>
          <text x="114" y="59" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="700">NEI-EDGE-07 Netwatch</text>
          <text x="114" y="77" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="10.5">type=icmp · interval=4s</text>
          <text x="114" y="92" text-anchor="middle" fill="#d97757" font-size="10">thr-loss-percent=60%</text>

          <rect x="272" y="34" width="150" height="66" rx="8" fill="none" stroke="#d97757" stroke-width="1.7"/>
          <text x="347" y="60" text-anchor="middle" fill="#d97757" font-size="12.5" font-weight="700">未知外部控端</text>
          <text x="347" y="79" text-anchor="middle" fill="currentColor" opacity="0.78" font-size="11">203.0.113.88</text>
          <text x="347" y="93" text-anchor="middle" fill="currentColor" opacity="0.58" font-size="9.5">RFC 5737 保留範例</text>

          <rect x="24" y="130" width="246" height="58" rx="8" fill="none" stroke="#d97757" stroke-width="1.5" stroke-dasharray="5 3"/>
          <text x="147" y="155" text-anchor="middle" fill="#d97757" font-size="12" font-weight="700">down-script → sync-fallback</text>
          <text x="147" y="174" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="10.5">自動重啟 eoip-diag07 + 僅寫 debug 日誌</text>

          <rect x="466" y="34" width="190" height="154" rx="10" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-opacity="0.75" stroke-width="1.6"/>
          <text x="561" y="62" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="700">Bridge VLAN 99</text>
          <text x="561" y="80" text-anchor="middle" fill="currentColor" opacity="0.65" font-size="10.5">（管理專用網段）</text>
          <rect x="488" y="96" width="146" height="30" rx="5" fill="none" stroke="currentColor" stroke-opacity="0.45"/>
          <text x="561" y="115" text-anchor="middle" fill="currentColor" font-size="10.5">ether1, sfp+, ether5</text>
          <rect x="488" y="138" width="146" height="32" rx="5" fill="none" stroke="#d97757" stroke-dasharray="4 3"/>
          <text x="561" y="158" text-anchor="middle" fill="#d97757" font-size="10.5">current: +eoip-diag07</text>

          <line x1="204" y1="67" x2="272" y2="67" stroke="#d97757" stroke-width="1.7" marker-end="url(#arr5)"/>
          <line x1="114" y1="100" x2="114" y2="130" stroke="#d97757" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#arr5)"/>
          <line x1="270" y1="159" x2="488" y2="154" stroke="#d97757" stroke-width="1.5" stroke-dasharray="5 3" marker-end="url(#arr5)"/>
        </svg>
        <div class="topo-caption">圖 5-1：探針一斷就觸發重開隧道的「死人開關」，並牽扯出管理 <code>VLAN 99</code> 被異常透傳——接續第 6 回〈標籤交會〉。</div>
      </div>
    </div>

    <div class="note-section">
      <h4>機房實況彩蛋</h4>
      <p>排查可疑 RouterOS 設備時，千萬別只看 <code>/ip/firewall</code> 與 <code>/ip/route</code>；<code>/tool/netwatch</code>、<code>/system/scheduler</code> 與 <code>/system/script</code> 三個角落最容易被自動化惡意腳本寄生，有時還會順便把權限設在舊帳號名下混淆稽核。</p>
    </div>
  `
};
