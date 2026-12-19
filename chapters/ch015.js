window.NOVEL_CHAPTERS[15] = {
  num: 15,
  timeline: "2026 年 12 月 20 日 · 14:25 · 內湖維運中心 · 區網中間人攔截",
  wordCount: "700",
  readMinutes: "4",
  html: `
<p>「<strong>ARP</strong> 是什麼？」林予彤一邊盯著剛彈出來的 TLS 憑證警告截圖，一邊把筆記本翻到乾淨的一頁。</p>

<p>「教室點名。」陳柏衡剛拉開終端機，頭也不抬地給了她最俐落的比喻，「老師在講台上喊：『請問座號 <code>10.10.10.5</code> 是哪位？』坐在教室裡的人誰舉手，老師就把作業交給誰。而 <code>proxy-arp</code> 這個設定，就像你旁邊坐了一個太熱心——或者不懷好意——的班長，不管老師喊哪個網段以外的座號，他都搶著舉手說：『<strong>你交給我就好，我幫你轉交！</strong>』」</p>

<p>阿凱抓過滑鼠點開內湖內部工作網段的介面設定，氣得直搖頭：「誰把 <code>vlan10-ops</code> 的 ARP 改成 <code>proxy-arp</code> 的？我記得我們根本沒跑舊版 L2TP 撥接啊！」</p>

<div class="cli-block"><span class="log-meta">[admin@NEI-EDGE-07] &gt; /interface/vlan/print detail where name=vlan10-ops</span> 0 R name="vlan10-ops" mtu=1500 arp=proxy-arp vlan-id=10 interface=br-core

[admin@NEI-EDGE-07] &gt; /ip/arp/print where interface=vlan10-ops
 4  D  10.10.10.22  D4:CA:6D:8F:12:4C  vlan10-ops
 5  D  10.10.10.5   D4:CA:6D:8F:12:4C  vlan10-ops   &lt;-- 同一個 MAC 冒認多個 IP！</div>

<p>「兩個不同的 IP，對應到同一個 MAC 位址——而且又是 <code>D4:CA:6D:8F:12:4C</code>！」予彤繃直背脊，指尖停在螢幕邊緣，「這就是中間人劫持？我們內部員工以為自己正在連去派工伺服器 <code>10.10.10.5</code>，結果資料全先繞過了那個幽靈設備的手上？」</p>

<p>「沒錯。」陳柏衡立刻確認剛才那台顯示憑證異常的派工平板，「還好派工系統強制走了內部 HTTPS 憑證校驗，一發現對方拿不出合法證書立刻跳出紅警告，不然我們的維運帳號密碼剛才就被整包抄走了。」</p>

<p>「先別讓員工繼續連。」阿凱直接打開 <code>vlan10-ops</code> 的選項，問柏衡要不要先改成 <code>arp=reply-only</code> 加上靜態 ARP 綁定？</p>

<p>「先切回正常的 <code>arp=enabled</code> 並把那台幽靈對應踢掉、通知內湖同仁重新確認憑證警告，別貿然開 <code>reply-only</code> 免得還沒建好靜態表的正常辦公機斷網。」陳柏衡頓了一下，目光順勢掠過系統版本資訊，「而且我們已經升上 RouterOS <code>7.25</code> 了，等這一輪止血完畢，卷四重構時可以把新版支援的 <strong>Dynamic ARP Inspection（DAI）</strong> 跟 <strong>IP Source Guard</strong> 全套掛上去，從根源徹底堵死偽造 ARP。」</p>

<p>剛說完這句話，牆上監控看板的總頻寬長條圖猛然往上衝了一大截——不是丟包，也不是斷線，而是某條內湖往南港的內部骨幹通道在三秒鐘內暴漲到 <code>940 Mbps</code>，像有一輛卡車突然橫衝進了原本冷清的市區大道。</p>

<p>林予彤差點從椅子上跳起來：「發生什麼事了？又有人發動攻擊了？」</p>

<p>「看工具欄。」陳柏衡指著系統背景程序清單上突然閃出的一條熟悉名字——<strong>Bandwidth Test（頻寬測試工具）</strong>。</p>

<p>「他開了我們自己的內建測速砲。」阿凱苦笑一聲，「而且還是往自己人身上打。他在製造一場更大的煙霧。」</p>
  `,
  noteHtml: `
    <div class="note-section">
      <h4>給一般讀者｜一分鐘生活比喻</h4>
      <p><strong>ARP 欺騙／Proxy-ARP</strong> 就像在教室裡搶答座號：當同學喊「誰是 10 號？我要還他錢」，中間人搶先大喊「我是 10 號，你先給我！」再轉手交給真正的 10 號，順便把信封拆開偷看一遍。HTTPS 憑證之所以重要，正是因為它能揪出「這個人長得不像真的 10 號」。</p>
    </div>
    <div class="note-section">
      <h4>給網路工程師｜本回關鍵 CLI 與防禦演進</h4>
      <div class="note-cli"># 排查同一 MAC 佔用多個 IP 與異常 proxy-arp 設定
/interface/vlan/print detail where arp=proxy-arp
/ip/arp/print where interface=vlan10-ops

# RouterOS 7.25+ 防禦利器：
# 可於 Bridge 層配合 dhcp-snooping 啟用 Dynamic ARP Inspection 與 IP Source Guard</div>
      <p><strong>實戰叮嚀：</strong>將介面改為 <code>arp=reply-only</code> 前，必須確定所有合法裝置皆已建立靜態 ARP 或經由 DHCP Server 的 <code>add-arp=yes</code> 自動註冊，否則會導致區域網路集體無法連線。</p>
    </div>
    <div class="note-section">
      <h4>本回小拓撲圖｜Proxy-ARP 濫用與冒認攔截</h4>
      <div class="topo-wrap">
        <svg viewBox="0 0 680 178" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Proxy-ARP 與 ARP 冒認中間人攔截示意圖">
          <defs><marker id="arr15" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" opacity="0.75"/></marker></defs>
          <rect x="24" y="54" width="150" height="70" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.6" stroke-width="1.5"/>
          <text x="99" y="84" text-anchor="middle" fill="currentColor" font-size="12" font-weight="600">內部派工平板</text>
          <text x="99" y="104" text-anchor="middle" fill="currentColor" opacity="0.65" font-size="10">尋找 10.10.10.5</text>
          <rect x="248" y="26" width="184" height="62" rx="8" fill="none" stroke="#d97757" stroke-width="1.8"/>
          <text x="340" y="52" text-anchor="middle" fill="#d97757" font-size="12" font-weight="700">冒認節點 (MITM)</text>
          <text x="340" y="72" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="10">D4:CA:6D:8F:12:4C</text>
          <rect x="248" y="114" width="184" height="44" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-opacity="0.5" stroke-dasharray="4 3"/>
          <text x="340" y="140" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="10.5">原路徑（arp=proxy-arp 混淆）</text>
          <rect x="506" y="54" width="150" height="70" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.65" stroke-width="1.5"/>
          <text x="581" y="84" text-anchor="middle" fill="currentColor" font-size="12" font-weight="600">派工伺服器</text>
          <text x="581" y="104" text-anchor="middle" fill="currentColor" opacity="0.65" font-size="10">10.10.10.5 (TLS 阻攔)</text>
          <line x1="174" y1="78" x2="248" y2="57" stroke="#d97757" stroke-width="1.8" marker-end="url(#arr15)"/>
          <line x1="432" y1="57" x2="506" y2="78" stroke="#d97757" stroke-width="1.8" stroke-dasharray="5 3" marker-end="url(#arr15)"/>
        </svg>
        <div class="topo-caption">圖 15-1：<code>proxy-arp</code> 配合同 MAC 冒認劫持流量；所幸內部 HTTPS 憑證校驗及時跳出警告阻斷帳密外洩。</div>
      </div>
    </div>
    <div class="note-section">
      <h4>機房實況彩蛋</h4>
      <p>許多工程師開 <code>proxy-arp</code> 只是為了「懶得多寫一條 VPN 靜態路由」，結果留給區域網路中間人攻擊極大的操作空間。永遠優先用精準路由解決互通問題。</p>
    </div>
  `
};
