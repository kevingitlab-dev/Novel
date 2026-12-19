(function () {
  const C = window.NOVEL_CHAPTERS;

  C[85] = {
    num: 85,
    timeline: "2026 年 12 月 25 日 · 04:05 · 內湖維運中心 · 憑證鏈吊銷",
    wordCount: "140",
    readMinutes: "2",
    html: `
<p>除了對稱金鑰，Null 手上還握著幾張早期外包專案核發的用戶端憑證。陳柏衡立刻登入 <strong>User Manager</strong> 與內部憑證授權中心（CA），發布最新的 <strong>CRL（憑證吊銷清單）</strong>，一次性作廢所有來路不明的舊 EAP 認證憑證。</p>

<div class="cli-block"><span class="log-meta">[admin@NEI-CA] &gt; /certificate/issued-revoke</span>/certificate/revoke [find common-name~"audit-legacy"]
/certificate/create-crl name=ca-core</div>

<p>「這就像把舊員工離職前忘記收回的門禁感應卡，全部寫進警衛室的黑名單牆。」予彤一邊記筆記一邊點頭，「就算卡片本人還在對方口袋裡，逼逼兩聲也只會跳紅燈。」</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>生活比喻</h4><p><strong>CRL（憑證吊銷清單）</strong>就像飯店的作廢房卡公告——卡本身印得再真，只要卡號上了吊銷黑名單，房門一樣打不開。</p></div>
    `
  };

  C[86] = {
    num: 86,
    timeline: "2026 年 12 月 25 日 · 04:30 · 內湖維運中心 · 自癒拓撲啟動",
    wordCount: "140",
    readMinutes: "2",
    html: `
<p>換上全新的金鑰與乾淨的韌體後，陳柏衡正式把對手用來困住他們的武器倒轉過來——用標準、透明且受控的 <strong>WireGuard + OSPF Underlay + iBGP 自癒組網</strong>，接管剛復原的全台骨幹！</p>

<p>阿凱站在監控牆前拔掉一條測試用主光纖的瞬間，備援 WireGuard 隧道在數百毫秒內無聲接棒，大廳裡沒有任何一台監控終端閃過紅字。「以前是他在用這套組網躲我們，現在換我們用它讓整張網自己癒合。」</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>工程備註</h4><p>正規 WireGuard 多點動態路由一樣遵循「獨立 PtP 介面＋明確 Allowed-IPs＋OSPF PTP」原則，杜絕任何重疊網段衝突。</p></div>
    `
  };

  C[87] = {
    num: 87,
    timeline: "2026 年 12 月 25 日 · 04:50 · 內湖維運中心 · 數據面零感知",
    wordCount: "100",
    readMinutes: "2",
    html: `
<p>為了徹底落實從卷一堅持到現在的「<strong>Data Plane 零感知切換</strong>」，陳柏衡與團隊將所有核心站點統一升級為 <strong>Loopback /32 + BFD（200ms）+ OSPF Underlay + iBGP（<code>nexthop-choice=force-self</code>）</strong> 的標準雙層分離架構。</p>

<div class="cli-block"><span class="log-meta">標準雙層分離核心範本（OSPF Underlay + iBGP Overlay）</span>/routing/bgp/connection/add name="ibgp-core" instance=bgp-main \
  local.role=ibgp-rr nexthop-choice=force-self multihop=yes use-bfd=yes</div>

<p>「這一次，」林予彤望著平穩到像鏡面一樣的延遲曲線輕聲說，「不管底層哪條電信線施工斷掉，使用者的螢幕大概連眨都不會眨一下吧。」</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>生活比喻</h4><p><strong>數據面徹底分離</strong>就像高鐵調度與車廂運行各自獨立：就算某一條鐵軌臨時維修，調度中心會把整列高鐵平滑切換到平行軌道上，乘客手裡的咖啡甚至不會晃出來。</p></div>
    `
  };

  C[88] = {
    num: 88,
    timeline: "2026 年 12 月 25 日 · 05:15 · 內湖維運中心 · VXLAN 隔離陷阱",
    wordCount: "120",
    readMinutes: "2",
    html: `
<p>「還剩幾條殘留的暗網控制封包在敲門。」阿凱盯著流量分析畫面喊道。</p>

<p>陳柏衡沒有立刻把它們全數丟進黑洞，而是打開一座密閉的 <strong>EVPN-VXLAN 隔離沙盒網段</strong>，把最後這批垂死掙扎的攻擊封包溫柔地「請進」玻璃罩裡採樣分析——像昆蟲學家把最後一隻螢火蟲收進透明標本瓶，只為看清它飛來的方向。</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>工程備註</h4><p>RouterOS v7 支援基於 VXLAN 封裝之 MP-BGP EVPN（AFI 25 / SAFI 70），可靈活建置邏輯完全隔離的取證網段。</p></div>
    `
  };

  C[89] = {
    num: 89,
    timeline: "2026 年 12 月 25 日 · 05:35 · 內湖維運中心 · 反向鎖定實體座標",
    wordCount: "230",
    readMinutes: "2",
    html: `
<p>沙盒裡捕獲到的最後幾十筆控制訊號，終於吐出了關鍵破綻：對端 Endpoint 的變更日誌加上上游 ISP 鄭國榮協助調出的 <strong>BGP AS-Path</strong> 與最後一跳實體光電交換紀錄，經過交叉三角比對後，穩穩收斂成了一串精準到街道門牌的地址——</p>

<p><strong>桃園龜山與林口交界處，一座五年前就已經退租除役、卻始終沒切斷備援電力與暗纖租約的廢棄舊機房。</strong></p>

<p>「離二零二一年桃園中繼站不到四公里。」林予彤看著地圖上那兩個幾乎貼在一起的紅藍圓點，忍不住握緊了拳頭。蘇志偉已經把全套數位證據鏈移交給刑事局科技偵查隊聯絡官，警方的行動車隊正迎著聖誕節黎明前的冷雨駛上國道一號。</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>生活比喻</h4><p><strong>AS-Path 與 Endpoint 反向追蹤</strong>就像翻開包裹背後每一間轉運站的郵戳，一路往回對回最源頭那間沒貼招牌的地下寄件倉庫。</p></div>
    `
  };

  C[90] = {
    num: 90,
    timeline: "2026 年 12 月 25 日 · 06:18 · 桃園龜山廢棄機房 · 實體圍捕",
    wordCount: "700",
    readMinutes: "2",
    html: `
<p>清晨六點十八分，灰藍色的晨光剛滲進工業區積水的柏油路面。無標誌的警用廂型車靜靜停在一棟外牆剝落的灰水泥舊大樓鐵捲門外。陳柏衡穿著厚外套、跟著科技偵查隊人員和隨隊證據鑑識官走進散發著淡淡霉味與機油氣息的二樓隔間時，聽見了那陣再熟悉不過的低沉風扇聲。</p>

<p>門推開的瞬間，沒有電影裡的槍戰，也沒有炸毀硬碟的火花。只有四座用角鋼拼起來的簡陋機櫃、兩台已經燙得發紅的 <code>CCR2004</code>、數十條還插在牆上舊暗纖盤裡的黃色單模跳線，以及一張摺疊桌前安靜坐著的瘦削男子。</p>

<p>男子沒逃，只緩緩轉過半張臉，把最後一隻手指從鍵盤 Enter 鍵旁移開，順手端起桌上早就冷掉的烏龍茶。</p>

<p>陳柏衡停在門口兩步處，整個人像被冬風釘住——</p>

<p>那張臉比五年前消瘦許多，眼窩深陷，卻不是顧廷安。是當年跟著顧廷安一起做桃園中繼站遷移、負責底層韌體與金鑰的學弟——<strong>周承軒</strong>。</p>

<p>「好久不見，柏衡學長。」周承軒——也就是 <strong><code>Null</code></strong>——平靜地開口，嗓音乾啞得像好幾天沒睡，「我算過了，你會先看到 <code>ether4</code> 的氾濫，會發現 <code>eoip-diag07</code>，甚至會去翻南港的序列埠……我唯一沒算到的是，你居然在 2 Mbit Buffer 跟 <code>0x819</code> 之前就鎖住 <code>CRS317</code> 了。」</p>

<p>「為什麼是你？」陳柏衡盯著桌上那只同樣邊緣發黃的舊藍底標籤盒，「五年前桃園出事，顧老師查出 <code>dev-null</code> 後選擇扛下責任離開，他沒有把你交出去！你卻跟外面那些『現在蒐集、未來解密』的買家勾在一起，打算把全台邊緣節點一次打死？」</p>

<p>周承軒嘴邊泛起一絲極淡、近乎苦澀的弧度。警員已經上前為他戴上手銬、同時小心封存整座機櫃準備斷線取證。「他們付得起五年前高層欠顧老師和這行人的公道。至於那個舊帳號……學長，<strong>你真以為 <code>KTA_2021_0819</code> 是我寫進去的嗎？</strong>」</p>

<p>他在被帶過陳柏衡身旁的那一秒，壓低聲音只說了最後一句：</p>

<p>「<em>去問問你口袋裡那張 <code>TY-RELAY</code> 標籤背面吧。真正還沒收斂完的……是第二層。</em>」</p>

<p>鐵門外傳來遠處晨班貨車低沉的喇叭聲。警方帶走了周承軒，現場技術人員開始拍照存證。陳柏衡站在這座安靜下來的廢棄機房裡，緩緩把手伸進外套內袋，第二次摸出那張已經陪了他一整週的透明夾鏈袋。</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>關鍵劇情揭露</h4><p><strong>Null 的真實身分與動機（C：雙層交織）</strong>：表面與境外「現在蒐集、未來解密」勢力合作提供資料與癱瘓架構；裡層則是五年前桃園中繼站遷移團隊的後輩<strong>周承軒</strong>，出於執念與怨恨挪用了舊模板。而他留下的最後一句話，將「<strong>顧廷安真正的角色</strong>」與「<strong>第二層未收斂拓撲</strong>」留給了第 94–100 回與續作伏筆！</p></div>
    `
  };

  C[91] = {
    num: 91,
    timeline: "2026 年 12 月 25 日 · 06:55 · 內湖維運中心 · 邊界鎖死",
    wordCount: "130",
    readMinutes: "2",
    html: `
<p>嫌犯落網並不代表所有殘留程式都會自己睡著。陳柏衡坐在警車後座遠端指揮阿凱與予彤，搶在對端殘留排程再次反撲前，在所有非信任邊界層全面落下最嚴格的轉發封鎖。</p>

<div class="cli-block"><span class="log-meta">[admin@NEI-CCR2116] &gt; 邊界 forward 鎖死</span>/ip/firewall/filter/add chain=forward in-interface-list=UNTRUSTED action=drop comment="LOCKDOWN-FINAL"</div>

<p>「所有非授權的過境轉發，一律在邊界當場止步。」林予彤看著監控圖上逐一熄滅的零星紅點，緊緊咬了幾小時的牙關終於稍微鬆開。</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>工程備註</h4><p>在進行最後收網時，先確保白名單管理連線與 <code>established,related</code> 已置於前方，再部署 <code>action=drop chain=forward</code> 鎖死非信任網段。</p></div>
    `
  };

  C[92] = {
    num: 92,
    timeline: "2026 年 12 月 25 日 · 07:12 · 內湖維運中心 · BGP 黑洞宣告",
    wordCount: "120",
    readMinutes: "2",
    html: `
<p>為了徹底封死周承軒預留在海外跳板機的最後一條逃逸出口，陳柏衡與電信 NOC 窗口鄭國榮同步啟動了 <strong>RTBH（遠端觸發黑洞）</strong>——向上游 ISP 宣告帶有標準 <strong>BGP Community（<code>no-export</code> 與 Blackhole Well-Known Community <code>65535:666</code>）</strong> 的路由，在骨幹入口就把惡意流量就地蒸發。</p>

<div class="cli-block"><span class="log-meta">RouterOS v7 BGP Blackhole Community 宣告規則（已修正原大綱 BCommunity 筆誤）</span>/routing/filter/rule
add chain=isp-out rule="if (dst == 198.51.100.200/32) { set bgp-communities 65535:666,no-export; accept }"</div>

<p>「連最後一滴髒水都被擋在國門外面了。」鄭國榮在電話那頭笑著說，「柏衡，這下真該請我們全組吃頓熱的了吧？」</p>
    `,
    noteHtml: `
      <div class="note-section"><h4>生活比喻</h4><p><strong>BGP Blackhole Community（65535:666）</strong>就像直接打電話給總局郵政中心說：「寄到這個問題地址的垃圾郵件，直接在總局銷毀就好，別再送來我家信箱塞爆門口了！」</p></div>
      <div class="note-section"><h4>筆誤校準說明</h4><p>原故事大綱寫為 <code>BCommunity</code>，本文已依 RFC 7999 / <code>manual.mikrotik.com</code> 校準為標準 <strong>BGP Community</strong>（<code>65535:666</code> BLACKHOLE 與 <code>no-export</code>）。</p></div>
    `
  };
})();
