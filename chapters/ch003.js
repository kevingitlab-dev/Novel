window.NOVEL_CHAPTERS[3] = {
  num: 3,
  timeline: "2026 年 12 月 19 日 · 16:40 · 內湖維運中心 · 核心管理網段排查",
  wordCount: "2,500",
  readMinutes: "7",
  html: `
<p>下午四點四十，阿凱抱著一台舊筆電衝回會議室的時候，背心拉鍊只拉到一半，額頭上居然冒了一層薄汗。</p>

<p>「查到那串 <code>D4:CA:6D:8F:12:4C</code> 的 OUI 前綴了。」他把筆電直接往桌上一放，「前六碼是 RouterBOARD 的原廠段，沒錯——是另外一台 MikroTik 設備，不是什麼外包筆電。」</p>

<p>「我們自己的？」林予彤立刻問。</p>

<p>「不在內湖七號站的資產表裡，但同一個分站樓層以前配過一批舊款管理交換器。」阿凱喘了口氣，拉開椅子坐下，「最扯的是什麼？我剛才繞去看 <code>NEI-EDGE-07</code> 的 <code>/ip/service</code>，SSH 跟 WinBox 的允許清單明明寫得漂漂亮亮，只放行 <code>10.10.250.0/24</code> 這個管理網段！可是那個帳號 <code>svc-audit</code> 偏偏繞過去了。」</p>

<p>陳柏衡沒有露出意外的表情，只把螢幕上的 <code>/tool/mac-server</code> 設定調出來，轉給兩個人看。</p>

<div class="cli-block"><span class="log-meta">[admin@NEI-EDGE-07] &gt; /tool/mac-server/print</span>  allowed-interface-list: LAN

[admin@NEI-EDGE-07] &gt; /tool/mac-server/mac-winbox/print
  allowed-interface-list: LAN

[admin@NEI-EDGE-07] &gt; /ip/neighbor/discovery-settings/print
  discover-interface-list: LAN
                     mode: tx-and-rx
                 protocol: cdp,lldp,mndp

[admin@NEI-EDGE-07] &gt; /interface/list/member/print where list=LAN
 0   list=LAN  interface=br-core</div>

<p>林予彤盯著那四段輸出看了三秒，忽然抓到重點：「等一下……<code>br-core</code> 被加進 <code>LAN</code> 清單，然後 MAC Server 跟鄰居探索都開放給 <code>LAN</code>？」</p>

<p>「賓果。」陳柏衡點點頭，「前一次換機搬遷時，有人為了方便現場除錯，怕自己不小心改錯 IP 把機器鎖死在外面，就把 <code>br-core</code> 整座橋接塞進了 <code>LAN</code> 清單裡，讓現場工程師能用 MAC-WinBox 或 MAC-Telnet 直接救機。而且救完之後忘了關。」</p>

<p>他順手在予彤筆記本的空白處畫了一棟公寓大樓的簡圖：正門口站著警衛，牆上貼著大大的「IP 防火牆：非 10.10.250.0/24 禁止進入」；但在大樓後側的地下停車場，有條直通各層電梯井的維護通道，門上沒貼門牌，只要你在同一個地下室喊一聲目標機器的硬體編號，門就悄悄開了一條縫。</p>

<p>「更糟糕的還在後面。」陳柏衡把游標移到 <code>protocol: cdp,lldp,mndp</code> 那一行，「我們還開著鄰居探索。這台機器每分鐘都在區網裡廣播自己的自我介紹：我是 RB5009UG+S+IN、我叫 <code>NEI-EDGE-07</code>、我跑 RouterOS 7.25、開機幾天了、MAC 是多少——等於連門牌都自己印成傳單發給樓下。」</p>

<p>林予彤嘴角抽了一下，在筆記本上寫下：<em>「正門裝防盜門，後門開著還貼歡迎光臨」</em>。</p>

<p>「這在維運界超常見。」阿凱尷尬地咳了一聲，「老實說我自己早期接案時也常這樣，總覺得『內網嘛，不連到 WAN 就安全了』。問題是如果內網哪天混進一台不該存在的設備——或者有人從 <code>eoip-diag07</code> 這種隧道鑽進同一個二層域——那它就等於坐在我們辦公室地板上了。」</p>

<p>他頓了頓，忍不住講起前年去宜蘭山上巡一台基地台機箱的事：「那次我剛換完 IP 忘了開管理介面白名單，一按套用就把自己 SSH 踢斷了。半夜兩點半冷得要死，外面還在起霧，要不是我事前在本地端保留了 MAC-WinBox 救命，隔天早上就得扛著梯子上去按 Reset 鍵。從那之後，全組的人都不太敢把 MAC Server 徹底關光——結果省了救機的麻煩，反而替別人留了一扇永遠不鎖的側門。」</p>

<p>「這就是維運裡最經典的拉扯。」陳柏衡接話，「安全跟方便從來不在同一個天秤端。真正成熟的架構不是把所有後門封死到自己進不去，而是把後門單獨拉去一條實體隔離的帶外管理口（OOB），只有在機房插上線的人才能敲門。」</p>

<p>「等一下！」林予彤猛然抬頭，「你們說那筆登入紀錄是在 12 月 14 日凌晨一點五十七分，可是 <code>svc-audit</code> 這個帳號明明還在機器裡，它怎麼知道密碼？還是 MAC-Telnet 不用密碼？」</p>

<p>「MAC-Telnet 一樣要帳號密碼，它只是繞過了 IP 層的過濾與紀錄，不是不用驗證。」陳柏衡立刻打開 <code>/user/print</code>，眼神掃過帳號清單。</p>

<div class="cli-block"><span class="log-meta">[admin@NEI-EDGE-07] &gt; /user/print</span> #  NAME         GROUP  ADDRESS         LAST-LOGGED-IN
 0  admin        full   10.10.250.0/24  2026-12-19 14:18:02
 1  netops-bak   full   10.10.250.0/24  2026-12-11 04:02:51
 2  svc-audit    full                   2026-12-14 01:57:04</div>

<p>「你看 <code>ADDRESS</code> 那一欄。」陳柏衡用筆尖輕輕點了一下螢幕上的空白處，「<code>admin</code> 跟 <code>netops-bak</code> 都鎖了允許來源 IP，只有三年前舊專案留下的 <code>svc-audit</code> 還是空的，而且權限居然是 <code>full</code>。」</p>

<p>林予彤忽然想起自己入職第一天簽過的資訊安全切結書，上面厚厚十頁寫滿「帳號最小權限原則」、「每季定期清查閒置帳號」、「禁止共用管理密碼」。結果現實裡，真正在守護骨幹網的設備上，一個叫 <code>svc-audit</code> 的全權限帳號就這樣安安靜靜睡了整整三年——沒有任何一份稽核報表喊過一句話。</p>

<p>阿凱伸手摸了摸後頸，壓低聲音：「柏衡，三年前那批舊稽核案的帳號密碼，我記得後來是交給維運廠商窗口保管的吧？會不會有人把舊備份檔流出去了，或者更糟……連密碼都沒改過？」</p>

<p>「都有可能，還有一種可能是更久以前寫好的工具包，裡面本來就存著那組舊雜湊。」陳柏衡沒有急著定罪任何人。他把 <code>/user/print</code> 畫面截圖存進加密目錄，同時留意到另一件微妙的事——<code>svc-audit</code> 的群組明明是 <code>full</code>，照理說一般只做讀取盤點的稽核帳號頂多只需要 <code>read</code> 權限。是誰在三年前把這個帳號從 <code>read</code> 抬成了 <code>full</code>？</p>

<p>「誰他媽留了一個沒鎖 IP 的 <code>full</code> 帳號三年沒清？！」阿凱終於忍不住低聲罵了一句。</p>

<p>「別只罵現場。」蘇志偉的聲音突然從門口插進來，嚇得三個人同時轉頭。副理手裡捏著一個還沒開封的會議通知信封，眼神明顯疲憊，卻在門口把剛才最後兩句聽了個正著，「三年沒清的稽核帳號，那是當年交接文件寫『保留給年度資安抽查』的，我記得我有簽過核可。」</p>

<p>他走進會議室，沒有拍桌子，只是默默拉了張椅子坐在陳柏衡對面，視線落向螢幕上的 <code>mac-telnet</code> 紀錄。「說吧。上午你們說要再比對兩個小時，現在查出什麼？如果這件事不是單純的舊主機壞掉，我現在就得決定要不要通報上級資安小組。」</p>

<p>陳柏衡沒有隱瞞，用三分鐘把 <code>eoip-diag07</code>、遺失的 Syslog、空白 IP 限制的 <code>svc-audit</code>、以及那筆凌晨一點五十七分從 <code>D4:CA:6D:8F:12:4C</code> 闖入的 <code>mac-telnet</code> 登入完整陳述了一遍。</p>

<p>蘇志偉聽完，安靜揉了揉眉心。窗外天色已經開始泛起台北冬天特有的灰藍色暮光，遠處高架橋的車燈一盞一盞亮起。</p>

<p>「如果現在把整個機房的 MAC Server 都關掉、把 <code>svc-audit</code> 停用，會不會影響服務？」蘇志偉問。</p>

<p>「不會影響 Data Plane，」陳柏衡回答，「可是副理，我建議先做『只收緊管理邊界、不動隧道』的止血——先用雙層檢查確認所有邊緣站是不是都有同款 <code>eoip-diag</code> 或同一個 <code>mac-telnet</code> 來源，再統一處理。否則我們只關了內湖七號站，其他站點裡的那個人馬上會警覺。」</p>

<p>蘇志偉盯著他看了五秒：「柏衡，通報資安小組意味著全系統進入紅燈稽核，部長室那邊所有的年終專案會全部停擺。如果最後證明只是外包商忘記拆的舊設備，這個鍋我扛得住；但如果真的有人摸進我們骨幹網……」</p>

<p>「所以我們現在最需要的是證據，不是臆測。」陳柏衡點點頭，「給我今晚。我寫一支唯讀盤點腳本，跑過北區先鋒的二十四座邊緣站，只看三個欄位：<code>bridge port</code>、<code>mac-server</code>、還有 <code>user</code> 權限。零風險、零修改、零中斷。」</p>

<p>蘇志偉深深吸了一口氣，點頭：「好。明早八點給我數字。另外——先把 <code>NEI-EDGE-07</code> 自己的 <code>mac-server</code> 收斂到只剩帶外管理口或 <code>none</code>，別等明天它再從後門爬一次。」</p>

<p>副理離開後，林予彤才輕輕吐出憋了半天的氣，轉頭看阿凱：「副理剛剛其實人滿好的耶，我以為他會叫我們別多管閒事。」</p>

<p>「老蘇刀子嘴啦，他以前也是機房出來的，只是現在坐的位置得先算後果。」阿凱聳聳肩，隨即壓低聲音補了一句，「不過柏衡，有一件事你剛才沒跟副理講對吧？」</p>

<p>陳柏衡沒有否認，手指在鍵盤上停了半秒，轉開螢幕另一個還沒給蘇志偉看的分頁。那是剛才趁阿凱講話時，他用 SNMP 與鄰居快取反查 <code>D4:CA:6D:8F:12:4C</code> 得到的一段截圖——這組硬體位址並不只出現在內湖，在三天前的備份對照檔裡，它還曾經短暫閃現在<strong>桃園中繼站的外圍備援區</strong>，存在時間只有九秒。</p>

<p>九秒鐘，剛好夠敲進一組帳號密碼、建好一條隧道、再把 Syslog 抹乾淨。</p>

<p>陳柏衡照著剛才對蘇志偉的承諾，先替 <code>NEI-EDGE-07</code> 收緊二層管理入口：</p>

<div class="cli-block"><span class="log-meta">[admin@NEI-EDGE-07] &gt; 關閉不必要的 L2 管理面與鄰居廣播</span>/tool/mac-server/set allowed-interface-list=none
/tool/mac-server/ping/set enabled=no
/tool/mac-server/mac-winbox/set allowed-interface-list=MGMT-OOB
/ip/neighbor/discovery-settings/set discover-interface-list=MGMT-OOB protocol=lldp,mndp</div>

<p>敲完最後一行，他並沒忘記把 <code>MGMT-OOB</code> 專用實體管理介面確認清楚——老手都知道，在 RouterOS 上設定 MAC-WinBox 的允許清單時，若那個介面隸屬某座 Bridge，必須填的是 Bridge 本身而不是單獨成員埠，否則緊急救機時反而會把自己鎖在門外。</p>

<p>做完這四行後，陳柏衡順手打開 <code>NEI-EDGE-07</code> 的 <code>/ip/firewall/mangle/print</code>——他原本只是想例行確認這台邊緣站的策略路由有沒有被動過手腳，結果視窗捲到第四行時，他的手指徹底停住了。</p>

<p>那裡靜靜躺著一條沒有任何註解、計數器卻一直每隔四秒往上跳動 <code>+1</code> 的規則。</p>

<p>林予彤順著他的視線看過去，疑惑地歪了歪頭：「怎麼了？上面寫著 <code>passthrough=no</code>……這又是什麼？」</p>

<p>陳柏衡沒急著答。他看了一眼牆上時鐘，<code>17:19</code>，外頭已經徹底暗了下來。</p>

<p>「今晚大概回不了家了。」他平靜地說，「叫個便當吧，雞腿的。等吃完，我把 RouterOS 真正的封包動線圖畫給你看。」</p>
  `,
  noteHtml: `
    <div class="note-section">
      <h4>給一般讀者｜一分鐘生活比喻</h4>
      <p><strong>IP 防火牆 vs. MAC-Telnet / MAC-WinBox</strong>：就像你把公司正門（IP 位址）裝了人臉辨識與保全，規定只有特定員工能進去；卻忘了鎖地下室停車場的維護通道（L2 MAC 管理協定），還把各樓層配置圖貼在牆上（MNDP 鄰居探索）。只要對方進得了同一個區域網路，就能繞過正門所有規矩直接敲門。</p>
    </div>

    <div class="note-section">
      <h4>給網路工程師｜本回關鍵 CLI 與安全收斂</h4>
      <div class="note-cli"># 稽核二層管理面與鄰居探索是否過度暴露
/tool/mac-server/print
/tool/mac-server/mac-winbox/print
/ip/neighbor/discovery-settings/print
/user/print

# MTCSE 建議收斂方式（只放行專用管理清單 MGMT-OOB）
/tool/mac-server/set allowed-interface-list=none
/tool/mac-server/ping/set enabled=no
/tool/mac-server/mac-winbox/set allowed-interface-list=MGMT-OOB
/ip/neighbor/discovery-settings/set discover-interface-list=MGMT-OOB protocol=lldp,mndp</div>
      <p><strong>Bridge 實戰提醒：</strong>依 MikroTik 官方手冊，若要透過 Bridge 成員埠允許 MAC-WinBox 連線，<code>allowed-interface-list</code> 裡必須放入 <strong>Bridge 介面本身</strong>，而不是單獨的 <code>ether</code> 成員埠；否則會出現「明明放行了卻連不上」的錯覺。另別忘記檢查 <code>/user</code> 內的 <code>address=</code> 欄位，舊帳號留空是最常被忽略的橫向移動缺口。</p>
    </div>

    <div class="note-section">
      <h4>本回小拓撲圖｜IP 正門 vs. MAC-Telnet 側門</h4>
      <div class="topo-wrap">
        <svg viewBox="0 0 680 205" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="IP 管理正門與 MAC-Telnet 側信道對比圖">
          <defs>
            <marker id="arr3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" opacity="0.75"/>
            </marker>
          </defs>
          <rect x="24" y="28" width="166" height="58" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.55" stroke-width="1.5"/>
          <text x="107" y="53" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="600">NOC 管理跳板機</text>
          <text x="107" y="72" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="11">10.10.250.14 (SSH/WinBox)</text>

          <rect x="24" y="122" width="166" height="58" rx="8" fill="none" stroke="#d97757" stroke-width="1.7"/>
          <text x="107" y="147" text-anchor="middle" fill="#d97757" font-size="12.5" font-weight="700">未知二層鄰居節點</text>
          <text x="107" y="166" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="10.5">D4:CA:6D:8F:12:4C</text>

          <rect x="262" y="28" width="160" height="58" rx="8" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.4"/>
          <text x="342" y="52" text-anchor="middle" fill="currentColor" font-size="12" font-weight="600">L3 IP 防火牆正門</text>
          <text x="342" y="70" text-anchor="middle" fill="currentColor" opacity="0.68" font-size="10.5">僅允許 10.10.250.0/24</text>

          <rect x="262" y="122" width="160" height="58" rx="8" fill="none" stroke="#d97757" stroke-width="1.6" stroke-dasharray="5 3"/>
          <text x="342" y="146" text-anchor="middle" fill="#d97757" font-size="12" font-weight="700">L2 MAC Server 側門</text>
          <text x="342" y="164" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="10.5">br-core ∈ LAN (繞過 IP 過濾)</text>

          <rect x="488" y="52" width="168" height="106" rx="10" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-opacity="0.82" stroke-width="1.8"/>
          <text x="572" y="84" text-anchor="middle" fill="currentColor" font-size="13.5" font-weight="700">NEI-EDGE-07</text>
          <text x="572" y="106" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="11">svc-audit (full 權限)</text>
          <text x="572" y="125" text-anchor="middle" fill="#d97757" font-size="10.5">ADDRESS 欄位空白</text>
          <text x="572" y="144" text-anchor="middle" fill="currentColor" opacity="0.6" font-size="10">MNDP 洩漏機型與版本</text>

          <line x1="190" y1="57" x2="262" y2="57" stroke="currentColor" stroke-opacity="0.75" stroke-width="1.6" marker-end="url(#arr3)"/>
          <line x1="422" y1="57" x2="488" y2="85" stroke="currentColor" stroke-opacity="0.75" stroke-width="1.6" marker-end="url(#arr3)"/>
          <line x1="190" y1="151" x2="262" y2="151" stroke="#d97757" stroke-width="1.8" stroke-dasharray="6 3" marker-end="url(#arr3)"/>
          <line x1="422" y1="151" x2="488" y2="128" stroke="#d97757" stroke-width="1.8" stroke-dasharray="6 3" marker-end="url(#arr3)"/>
        </svg>
        <div class="topo-caption">圖 3-1：即使 IP 層鎖得再嚴，只要 <code>MAC-Telnet</code> 開放給包含外接網段的 <code>LAN</code> 清單，搭配未鎖來源 IP 的舊帳號，側門依然敞開。</div>
      </div>
    </div>

    <div class="note-section">
      <h4>機房實況彩蛋</h4>
      <p>許多資安稽核只拿 nmap 掃描公網與管理網段 IP，卻忘了在實體二層域裡開一次 WinBox「Neighbors」分頁——往往一秒就能把整棟樓的型號、序號、版本號跟管理 IP 看光光。</p>
    </div>
  `
};
