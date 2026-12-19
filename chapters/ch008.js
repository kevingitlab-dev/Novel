window.NOVEL_CHAPTERS[8] = {
  num: 8,
  timeline: "2026 年 12 月 20 日 · 05:10 · 內湖維運中心 · 桃園跨站加密檢視",
  wordCount: "1,150",
  readMinutes: "4",
  html: `
<p>清晨五點十分，台北的天空還沒亮，外頭高架橋上的垃圾車與早班貨車卻已經開始嗡嗡經過。會議室裡三個人各自靠在椅子上撐著眼皮，只有陳柏衡剛用溫水洗完臉回來，髮梢沾著兩滴水珠，正打開桃園外圍備援站（<code>TYN-BR-02</code>）的介面清單。</p>

<p>「正常情況下，我們跨機房的二層骨幹短鏈路會套上 <strong>MACsec（IEEE 802.1AE）</strong>。」柏衡說著，把設定檔印出來給林予彤看，「它跟大家常聽過的 VPN 不太一樣。VPN 通常只在 IP 層幫你的信封上鎖，信封外面的寄件人、收件人標籤還是看得見；MACsec 則是直接在實體網路線這一層把整個車廂包成黑箱，連 ARP 跟鄰居探索都一起鎖起來。」</p>

<p>「那不是很安全？」林予彤搓著微涼的雙手，「幹嘛還會被竊聽？」</p>

<p>「如果它照著標準用動態金鑰協商、定期換鎖，確實很硬。」陳柏衡停住游標，點在 <code>cak</code> 和 <code>ckn</code> 這兩行十六進位字串上，「但你看桃園這一條。」</p>

<div class="cli-block"><span class="log-meta">[admin@TYN-BR-02] &gt; /interface/macsec/print detail</span>Flags: R - running
 0 R name="macsec-tyn-lnk" interface=ether8 status=active
     cipher=aes-gcm-128
     cak=54594E2D323032312D30383139303030
     ckn=434F524530315F4C494E4B3030303100</div>

<p>林予彤盯了那兩串冷冰冰的英文數字兩秒，忽然感覺有點眼熟。「等一下……<code>54 59 4E 2D 32 30 32 31</code>……前面是不是 ASCII 碼？！」</p>

<p>阿凱立刻抓起手機開了個離線換算工具，一邊念一邊瞪大眼：「<code>54=T</code>、<code>59=Y</code>、<code>4E=N</code>、<code>2D=-</code>、<code>32 30 32 31=2021</code>……幹！這把鑰匙翻成文字居然是 <code>TYN-2021-0819000</code>？！」</p>

<p>會議室靜得連冷氣風扇轉動的咔嗒聲都一清二楚。陳柏衡緩緩低下頭，看了一眼自己襯衫口袋裡那只透明夾鏈袋——<code>TY-RELAY / 2021.08</code>，還有內湖七號站 <code>eoip-diag07</code> 那組偽裝 MAC 的尾數 <code>20:08:19</code>。</p>

<p>現在連桃園站的 MACsec 靜態金鑰，都把同一天釘在了十六進位碼裡：<strong>2021 年 8 月 19 日</strong>。</p>

<p>林予彤沒有急著問那個日期代表什麼。她只是安靜把三串證據並排抄在筆記本最底下，用紅筆圈了起來，再抬頭輕聲問：「柏衡哥，那一天……就是桃園中繼站斷線那十二分鐘？」</p>

<p>陳柏衡沉默兩秒，點了點頭：「對。那是我們所有舊文件裡，都只寫著『凌晨電源模組老化』的那一天。」</p>

<p>「所以當初建置這條 MACsec 的人，為了好記或者偷偷留一個後手，根本沒用亂數產生 CAK（連線關聯金鑰），而是直接把人類可讀的字串轉成十六進位貼上去。」阿凱氣得搖頭，「只要誰拿到這串舊資產編號，用同一個字串轉碼，就算兩邊貼著 AES-GCM-128 的金色貼紙，實際上跟拿透明膠帶黏信封一樣！而且更離譜的是，靜態 <code>cak/ckn</code> 從來不會自動輪換。」</p>

<p>「不止如此。」陳柏衡指著設定檔裡的 <code>interface=ether8</code>，再切回 <code>/interface/bridge/port</code>，「依 RouterOS 的規矩，加進 MACsec 的實體埠不能同時當 Bridge 成員，所以正常做法是先在 <code>ether8</code> 上長出 <code>macsec-tyn-lnk</code>，再把虛擬介面放進 Bridge。這裡表面上照做了——但對端機房卻在旁邊悄悄把 <code>ether8</code> 原生銅線的分流也留了一隻腳在明碼測試口上，導致只有一半資料走了加密通道。」</p>

<p>予彤突然想到剛才柏衡說的「透明膠帶」，苦笑了一下：「難怪我爸以前常說，最貴的鎖都敗在把備用鑰匙塞在門口地墊底下。」</p>

<p>「說得太貼切了。」阿凱忍不住笑了一聲，替緊繃到極點的空氣鬆了半口氣，「不過這把鑰匙會直接寫死 <code>2021-0819</code>……柏衡，你不覺得這已經不是隨機駭客亂試密碼了嗎？誰沒事會記得桃園中繼站五年前出事的日子？」</p>

<p>陳柏衡沒有立刻回答。他盯著螢幕上那串 <code>TYN-2021-0819000</code>，心底某個壓了五年的角落緩緩沉下去——不是恐懼，而是一種終於確認「自己五年前沒有看錯」的冷靜。</p>

<p>顧廷安不會犯用字串轉十六進位當 CAK 的低級錯誤。那如果寫這串字串的人不是顧老師……就是當年<strong>同樣站在桃園機房裡、跟顧老師或自己一起經歷過那十二分鐘的另一個人</strong>。</p>

<p>「把這段唯讀匯出也加密備份起來。」陳柏衡低聲對阿凱說，「另外，距八點跟蘇副理開會還有不到三小時。我們先去查桃園站另外一個怪地方——剛才我掃 Bridge VLAN 表的時候，它的 CPU 埠居然沒有貼標籤。」</p>

<p>「<code>untagged</code> 的 CPU Port？」阿凱眼睛一亮，「這下可好，連底層二層管理都敞開了。」</p>
  `,
  noteHtml: `
    <div class="note-section">
      <h4>給一般讀者｜一分鐘生活比喻</h4>
      <p><strong>MACsec</strong> 是裝在「網路線那一層」的防彈裝甲車，連一般 VPN 藏不住的車牌資訊也能一起加密。然而再厚的裝甲車，如果當初設密碼的人圖方便，把「機房編號＋某個紀念日」直接當成金鑰（<code>CAK</code>），就像把保險箱密碼貼在門口地墊下面，懂規則的人一秒就能打開。</p>
    </div>
    <div class="note-section">
      <h4>給網路工程師｜本回關鍵 CLI 與原理解析</h4>
      <div class="note-cli"># RouterOS v7 建立 MACsec 介面與橋接正確順序
/interface/macsec/add name=macsec1 interface=ether8 \
  cak=&lt;32-hex-cryptographically-random&gt; \
  ckn=&lt;64-hex-unique-key-name&gt;
/interface/bridge/port/add bridge=br-core interface=macsec1</div>
      <p><strong>實務規則：</strong>實體父介面（如 <code>ether8</code>）在掛載 MACsec 前<strong>不能</strong>先屬於任何 Bridge（否則會報錯 <code>Interface is already a slave</code>）。更重要的是：絕不可使用人類可讀字串轉 HEX 充當 <code>CAK</code>，必須透過 CSPRNG 產生高熵隨機金鑰並建立定期輪換機制。</p>
    </div>
    <div class="note-section">
      <h4>本回小拓撲圖｜弱金鑰 MACsec 與 2021.08.19 關聯</h4>
      <div class="topo-wrap">
        <svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="MACsec 靜態弱金鑰破解示意圖">
          <defs><marker id="arr8" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" opacity="0.75"/></marker></defs>
          <rect x="24" y="48" width="164" height="84" rx="8" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.75" stroke-width="1.6"/>
          <text x="106" y="78" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">TYN-BR-02</text>
          <text x="106" y="98" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="10.5">ether8 → macsec-tyn-lnk</text>
          <text x="106" y="116" text-anchor="middle" fill="currentColor" opacity="0.6" font-size="10">AES-GCM-128</text>
          <rect x="248" y="34" width="184" height="112" rx="8" fill="none" stroke="#d97757" stroke-width="1.7" stroke-dasharray="5 3"/>
          <text x="340" y="62" text-anchor="middle" fill="#d97757" font-size="12" font-weight="700">可預測靜態 CAK</text>
          <text x="340" y="84" text-anchor="middle" fill="currentColor" opacity="0.82" font-size="10.5">HEX → "TYN-2021-0819000"</text>
          <text x="340" y="106" text-anchor="middle" fill="currentColor" opacity="0.65" font-size="10">無動態 MKA 自動輪換</text>
          <text x="340" y="128" text-anchor="middle" fill="#d97757" font-size="10">與藍標籤日期精準重疊</text>
          <rect x="492" y="48" width="164" height="84" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.65" stroke-width="1.5"/>
          <text x="574" y="78" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="600">對端交接交換器</text>
          <text x="574" y="98" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="10.5">二層密文形同透明</text>
          <text x="574" y="116" text-anchor="middle" fill="#d97757" font-size="10">旁路明碼竊聽點</text>
          <line x1="188" y1="90" x2="248" y2="90" stroke="#d97757" stroke-width="1.8" marker-end="url(#arr8)"/>
          <line x1="432" y1="90" x2="492" y2="90" stroke="#d97757" stroke-width="1.8" stroke-dasharray="5 3" marker-end="url(#arr8)"/>
        </svg>
        <div class="topo-caption">圖 8-1：加密演算法本身夠強，但弱熵值的靜態 CAK 與重複日期字串徹底瓦解了鏈路防護。</div>
      </div>
    </div>
    <div class="note-section">
      <h4>機房實況彩蛋</h4>
      <p>資安圈有句老話：「密碼學很少死於數學被破解，多半死於工程師為了好記而寫死的測試金鑰。」在真實部署 MACsec 前，別忘了把測試時的假 CAK/CKN 徹底換掉。</p>
    </div>
  `
};
