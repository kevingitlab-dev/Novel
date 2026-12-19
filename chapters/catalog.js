window.NOVEL_META = {
  title: "黑盒拓撲：零日路由",
  subtitle: "Topology Zero: The Blackbox Protocol",
  tagline: "在數據面不能中斷的夜裡，每一筆多出來的封包，都是有人正在說話。",
  totalChapters: 100,
  characters: [
    {
      name: "陳柏衡",
      role: "資深核心網路架構師 · 38 歲",
      desc: "台北內湖國家骨幹維運中心核心架構師。對指示燈節奏、封包時序與 RouterOS 底層脾氣有著近乎直覺的敏感度。五年前桃園中繼站那場被草草結案的十二分鐘斷線事故，讓他在面對任何「說不通的丟包」時絕不輕易放手。"
    },
    {
      name: "林予彤",
      role: "實習維運工程師 · 23 歲",
      desc: "資管系剛畢業、輪班第三週。隨身帶著點陣線圈筆記本與三色筆：黑筆記現象、藍筆記指令、紅筆記還沒想通的疑問。擅長用日常經驗拆解抽象協定，也是這條漫長防線上最安靜卻敏銳的觀察者。"
    },
    {
      name: "周明凱（阿凱）",
      role: "駐點機房與硬體工程師 · 34 歲",
      desc: "口袋裡永遠塞著標籤機與絕緣起子。從光纖熔接、SFP+ 光功率量測、PoE 供電到電位檢測與 JTAG 焊接，他負責把螢幕上冰冷的猜測拉回燙手的機殼與實體接腳。"
    },
    {
      name: "蘇志偉",
      role: "維運中心副理 · 46 歲",
      desc: "背負 SLA、跨部會簡報與零中斷指標的主管。不是阻礙真相的壞人，卻時刻提醒著所有人：「就算屋子裡進了小偷，總開關也不能隨便拉掉。」"
    },
    {
      name: "顧廷安",
      role: "前首席架構師 · 師父（伏筆角色）",
      desc: "陳柏衡的啟蒙師父。五年前桃園中繼站事故後離職失聯，只在機櫃深處留下幾張褪色的藍底白字標籤與一句話：「真正的故障不會吵鬧，它會把聲音藏進大家都懶得看的噪音裡。」"
    },
    {
      name: "Null / 周承軒",
      role: "神秘對手 · 前桃園遷移專案後輩",
      desc: "將隱形疊加網嵌入全台數百台邊緣設備的幕後架構師。表層與境外「現在蒐集、未來解密」勢力合作，裡層則牽連著 2021 年桃園中繼站舊事故與顧廷安的往事。"
    },
    {
      name: "鄭國榮",
      role: "電信 NOC 窗口 · 跨網協調聯絡官",
      desc: "卷四關鍵外援。在 BGP 前綴劫持、RTBH 黑洞 Community（65535:666）宣告與 AS-Path 反向實體定位中提供核心協助。"
    }
  ],
  glossary: [
    {
      term: "Data Plane（數據面）",
      chapter: 1,
      simple: "真正承載使用者上網、刷卡、看影片、銀行交易的那條「高速公路車流」。維運團隊再怎麼查案，都不能把整條高速公路封死。",
      tech: "轉發封包的實際資料路徑（與負責計算路由及管理控制的 Control Plane / Management Plane 相對）。"
    },
    {
      term: "MAC Address（實體位址）",
      chapter: 1,
      simple: "每張網路卡出廠時的「身份證字號」，同一區網的設備靠它互相認人。",
      tech: "48 位元的 Layer 2 資料鏈結層位址（如 DC:2C:6E:xx:xx:xx），交換晶片透過學習來源 MAC 建立 FDB/Bridge Host 對應表。"
    },
    {
      term: "Broadcast Storm / MAC Flooding（廣播風暴與 MAC 氾濫）",
      chapter: 1,
      simple: "有人拿著幾千張假身份證衝進辦公室瘋狂大喊「誰在這裡？」，櫃台記不下所有人，只好每次有人找人就用全館擴音喊一遍，結果大家講話都聽不清。",
      tech: "偽造大量來源 MAC 灌爆二層學習表後，觸發 Unknown Unicast Flooding，使正常單播流量被迫向所有 Bridge Port 泛洪，導致頻寬擠壓與間歇丟包。"
    },
    {
      term: "Packet Loss（丟包率）",
      chapter: 1,
      simple: "寄出 100 封信，有幾封在路上不見了。掉 3% 看影片也許有緩衝感受不到，但對即時交易或醫療資料來說就是警報。",
      tech: "網路封包在佇列溢出、Buffer Tail Drop 或鏈路異常時未能抵達目的地之比例，常伴隨延遲抖動（Jitter）與 TCP 重傳。"
    },
    {
      term: "FastPath",
      chapter: 1,
      simple: "設備為了跑得更快而開的「免檢查直通車道」。一旦啟用深度監看工具（如 Torch），封包得先停下來被點名檢查，速度就會暫時受影響。",
      tech: "RouterOS 繞過完整防火牆與連線追蹤流程的軟體加速路徑；執行 /tool/torch 等封包分析工具時會暫時停用 IP FastPath。"
    },
    {
      term: "EoIP（Ethernet over IP）",
      chapter: 2,
      simple: "像在兩棟不同大樓的辦公室地板下偷偷鋪一條任意門，讓遠方的網路線感覺像直接插在同一個房間。",
      tech: "MikroTik 專屬的二層隧道協定（基於 GRE / IP 協定號 47），可將兩個站點的 L2 廣播域橋接起來；無法交由交換晶片硬體卸載（無 H 旗標）。"
    },
    {
      term: "Split Horizon（水平分割 / Horizon）",
      chapter: 2,
      simple: "規定坐在同一組座位的人不能把聽到的訊息再傳回給彼此，避免一句話在房間裡無限迴音。",
      tech: "Bridge Port 設定相同 horizon 值時，這些埠之間不會互相轉發封包，常用於 VPLS/EoIP 多點橋接防止二層迴圈。"
    },
    {
      term: "MAC-Telnet / MAC-WinBox / MNDP",
      chapter: 3,
      simple: "正門裝了刷卡機（IP 防火牆），但後門只要你在地下室大喊對方的硬體編號就能開門；MNDP 則是設備自己發傳單告訴鄰居自己住哪。",
      tech: "MikroTik 的二層管理與鄰居探索協定，僅受 /tool/mac-server 與 /ip/neighbor/discovery-settings 的 allowed/discover-interface-list 控管，不受一般 IP 層限制。"
    },
    {
      term: "Packet Flow Diagram / Mangle",
      chapter: 4,
      simple: "封包進入路由器就像旅客過機場安檢；Mangle 是安檢台旁能替行李貼暗號、甚至直接改送其他登機門的關卡，路牌（路由表）不一定看得出來。",
      tech: "RouterOS 封包處理流程中，prerouting 鏈的 /ip/firewall/mangle 位於 Routing Decision 之前；其中 action=route 可不經路由表直接指定下一跳。"
    },
    {
      term: "Netwatch（帶外監控探針）",
      chapter: 5,
      simple: "定時打去遠方確認對方還在不在的「平安電話」；若掛載惡意 down-script，就會變成一斷線就自動重開後門的死人開關。",
      tech: "RouterOS v7 /tool/netwatch 支援 type=icmp、packet-count 與 thr-loss-percent 門檻，狀態轉換時會觸發 up-script / down-script。"
    },
    {
      term: "VLAN（虛擬區域網路）",
      chapter: 5,
      simple: "同棟大樓共用電梯，但用不同顏色的刷卡樓層把一般住戶與工程專用道（如管理 VLAN 99）分開，避免彼此偷聽或誤闖。",
      tech: "依據 IEEE 802.1Q 標籤在同一實體網路切分多個獨立二層廣播域；需定期比對 tagged 與 current-tagged 狀態避免動態透傳。"
    },
    {
      term: "Blackhole / Null Route（黑洞路由）",
      chapter: 7,
      simple: "郵局分揀台旁放了一個沒有底的碎紙桶，精準標註只吞掉寄往稽核組的信，連退信都不會發。",
      tech: "RouterOS v7 使用 blackhole=yes 屬性配合 /32 精準前綴（LPM 優先），靜默丟棄特定目的地封包而不回傳 ICMP unreachable。"
    },
    {
      term: "MACsec（IEEE 802.1AE）",
      chapter: 8,
      simple: "直接套在實體網路線這一層的防彈裝甲車，連一般 VPN 藏不住的車牌也能加密；但如果把鑰匙設成生日日期一樣不安全。",
      tech: "資料鏈結層加密協定（AES-GCM-128/256）；父介面加入前不得隸屬 Bridge，且應避免使用可預測靜態 CAK/CKN。"
    },
    {
      term: "DHCP Option 82",
      chapter: 10,
      simple: "設備上網拿位址時附上的「機櫃門牌備註欄」，若過度暴露大樓與機櫃編號且未限制信任邊界，會變成室內尋寶圖。",
      tech: "RouterOS v7 透過 dhcp-snooping 與 dhcp-agent-circuit-id / remote-id 模板及 option82-policy（drop/keep/replace）管理中繼位置資訊。"
    },
    {
      term: "Switch Chip Port Mirroring（晶片鏡像）",
      chapter: 11,
      simple: "藏在影印機底下的微型翻拍器，直接把流量複製一份送往側錄口，完全不會驚動機器大腦（CPU）。",
      tech: "RB5009 的 Marvell 88E6393X 支援 mirror-ingress / mirror-egress / mirror-egress-target 等硬體線速方向鏡像，目標埠需保持 Link Up。"
    },
    {
      term: "RSTP / Root Bridge（快速生成樹根橋）",
      chapter: 12,
      simple: "一群路口選出號碼最小的總指揮避免繞圈打結；若有人舉 0x0000 號牌搶走總指揮，全場會被迫重新整隊失憶。",
      tech: "Rapid Spanning Tree Protocol（IEEE 802.1w）透過優先權（預設 0x8000）選出根橋；異常 BPDU 可引發 TCN 沖刷 MAC 表，應視情況啟用 bpdu-guard。"
    },
    {
      term: "Device Mode（設備模式 / Flagged）",
      chapter: 13,
      simple: "偵測到撬鎖行為就自動掛上的雙重實體鎖，逼迫真人必須走到機櫃面前按 Reset 或拔電重開才能解除。",
      tech: "RouterOS v7 /system/device-mode 限制 container、bandwidth-test 等高風險功能；flagged=yes 或變更需實體按鍵／冷重啟確認，軟體 reboot 會取消變更。"
    },
    {
      term: "Syslog Regex 過濾",
      chapter: 14,
      simple: "替監視器上傳畫面偷偷加了一層黑名單馬賽克，平常看起來正常運作，真正關鍵的那幾秒卻自動蒸發。",
      tech: "/system/logging 規則若被濫用條件過濾敏感關鍵字（如 eoip、flagged），遠端 SIEM 將無法收到告警。"
    },
    {
      term: "Proxy-ARP（代理 ARP）",
      chapter: 15,
      simple: "在教室點名時搶先替別人舉手喊「交給我轉交」，讓中間人有機會攔截對話。",
      tech: "開啟 arp=proxy-arp 會使路由器替其他網段回應 ARP 查詢；建議改採明確路由與 RouterOS 7.25+ Dynamic ARP Inspection 防護。"
    },
    {
      term: "Serial Console（115200 8N1）",
      chapter: 18,
      simple: "直接插在機器上的硬體診斷線，連作業系統還沒醒來時嘟囔的開機訊息都聽得一清二楚。",
      tech: "透過 UART/RS232（CCR2004 等具備獨立 Console 埠之機型，RB5009 無內建 RJ45 Console）監看 RouterBOOT 早期引導輸出。"
    },
    {
      term: "Firewall RAW / notrack",
      chapter: 19,
      simple: "在訪客登記櫃台前面偷開一道 VIP 小門，拿到通行條的流量完全不會出現在訪客名單裡。",
      tech: "/ip/firewall/raw 位於 Connection Tracking 之前；action=notrack 會讓封包標記為 untracked，繞過狀態追蹤。"
    },
    {
      term: "PoE-Out（乙太網路供電）",
      chapter: 20,
      simple: "一條網路線同時送資料又送電；若權限失守，對方能遠端幫你的戶外基地台反覆拉總電閘。",
      tech: "RB5009UPr+S+IN 支援全埠 PoE-Out 與 power-cycle-ping-enabled，逾時設過短易陷入無限斷電循環。"
    },
    {
      term: "ANSI Escape 隱藏字元陷阱",
      chapter: 22,
      simple: "在看似無害的純文字便條裡夾帶隱形墨水控制碼，人眼掃過沒事，貼進終端機卻會自動執行暗藏指令。",
      tech: "以 0x1B [2K / [1A / [8m 等控制碼抹除或隱藏終端機顯示內容；審查外部 .rsc 應使用 cat -v 或 hexdump。"
    },
    {
      term: "SFP+ DDM / dBm 光功率",
      chapter: 23,
      simple: "光纖亮度每掉 3 dB 就少了一半光能量。兩頭都寫著正常連線，亮度卻憑空減半，多半是半路被接了三通分光偷聽。",
      tech: "/interface/ethernet/monitor sfp-sfpplus1 once 讀取 DDM 數值，監控 sfp-rx-power 基線變化可揭露被動式光纖分光竊聽。"
    },
    {
      term: "Overlay（疊加網路）",
      chapter: 25,
      simple: "不拆掉原本的高速公路，直接在現有網路之上用軟體隧道再編織一張隱形的第二層交通網。",
      tech: "利用 EoIP、WireGuard、VXLAN 等封裝技術於既有 Underlay 之上建立獨立的邏輯拓撲與路由層。"
    },
    {
      term: "WireGuard / Roaming / Keepalive",
      chapter: 27,
      simple: "只要雙方認識彼此的簽名暗號（公鑰），就算對方常常搬家沒有固定門牌，也能靠定時寄明信片維持聯絡。",
      tech: "極簡高效之 L3 VPN 協定；支援無固定 endpoint 之公鑰漫遊與 persistent-keepalive 維持 NAT 映射。"
    },
    {
      term: "BFD（雙向轉發檢測）",
      chapter: 33,
      simple: "兩人改成每秒確認五次對講機嘟嘟聲，不到零點六秒沒回應就自動切換備援，不必乾等四十秒。",
      tech: "透過毫秒級偵測（如 min-tx/min-rx=200ms, multiplier=3）加速 OSPF / BGP 故障收斂。"
    },
    {
      term: "OSPF（Underlay 動態路由）",
      chapter: 34,
      simple: "讓所有車站自動交換「鐵軌連通地圖」，哪條斷了立刻算出新的繞路方案。",
      tech: "RouterOS v7 採 Instance / Area / Interface-Template 三物件架構；最佳實踐為只宣告 Loopback 與 PtP 互連。"
    },
    {
      term: "VXLAN / EVPN",
      chapter: 40,
      simple: "把整層辦公室區網打包裝進快遞箱（UDP 4789），跨過好幾個縣市後拆開仍像同一間辦公室。",
      tech: "RFC 7348/7432；透過 UDP 封裝實現跨 L3 之 L2 延伸，可搭配 MP-BGP EVPN（AFI 25 / SAFI 70）管理控制平面。"
    },
    {
      term: "BGP / Route Reflector / Blackhole Community",
      chapter: 48,
      simple: "大型跨國郵政調度中心：用 RR 統一轉發路線公告，遇到攻擊則用 65535:666 黑洞暗號請上游直接銷毀垃圾信。",
      tech: "路徑向量路由協定；v7 /routing/filter/rule 預設結尾 reject，支援 bgp-communities includes 與 nexthop-choice=force-self。"
    },
    {
      term: "L3 HW Offloading 與 256 TCAM 上限",
      chapter: 53,
      simple: "讓交換晶片自己開地下快軌轉發（CRS317 超強）；但小站 RB5009 地下室只有 256 個停車格，硬開反而塞爆。",
      tech: "CRS3xx（Prestera DX）支援完整線速 L3HW（H 旗標）；RB5009（88E6393X）僅 256 筆共用 TCAM，建議關閉 L3HW。"
    },
    {
      term: "Transit VLAN /30（對稱中繼）",
      chapter: 56,
      simple: "兩台核心設備之間只拉一條雙向必經天橋，消滅去回不同路造成的防火牆誤殺。",
      tech: "解決三角／非對稱路由觸發 Stateful Firewall Drop Invalid 的標準架構解法。"
    },
    {
      term: "2 Mbit Buffer / 1.33 ms Tail Drop",
      chapter: 64,
      simple: "小水桶平常夠用，但遇到高速突發像一整盆水 1.33 毫秒內灌進來就會滿溢掉包，讓 TCP 速度腰斬。",
      tech: "RB5009 88E6393X 混速轉發（10G/2.5G → 1G）易引發尾部丟包；高併發混速場景建議交由 24 Mbit 緩衝之 CRS310。"
    },
    {
      term: "Netinstall 與 Backup RouterBOOT",
      chapter: 81,
      simple: "機器中毒或連預設範本都被偷換時的「救護輸血車＋唯讀備用開機鬧鐘」。",
      tech: "透過 BOOTP/TFTP 繞過破損 RouterOS 徹底重刷乾淨映像至 NAND，長按實體 Reset 鍵可載入唯讀 Backup Bootloader。"
    },
    {
      term: "IPsec PPK / QKD（後量子補強）",
      chapter: 84,
      simple: "防止敵人「現在把密文偷錄回家，等未來量子電腦出來再慢慢拆開」的雙重預共享鎖。",
      tech: "RFC 8784 Post-Quantum Pre-shared Key，搭配 RouterOS 7.21+ QKD 整合概念強化 IKEv2。"
    },
    {
      term: "Zero-Trust（零信任）",
      chapter: 97,
      simple: "不再預設「站在大樓裡的都是好人」，每一扇門、每一次連線都要驗證身分、最小授權。",
      tech: "綜合 MTCSE 規範：2FA SSH、關閉非必要 L2 管理服務、DAI、IP Source Guard、嚴格 RAW/Filter 邊界隔離。"
    }
  ],
  volumes: [
    {
      id: 1,
      title: "卷一：鏈路層暗流",
      range: "第 1–25 回",
      theme: "實體與 L2/L3 偵測 —— 從異常丟包與燈號起步，挖出設備深處的幽靈通道。"
    },
    {
      id: 2,
      title: "卷二：暗網隧道與路由收斂",
      range: "第 26–50 回",
      theme: "VPN 隧道與暗網組網 —— 解析 WireGuard、EoIP、OSPF/BGP 與隱蔽指揮架構。"
    },
    {
      id: 3,
      title: "卷三：硬體陷阱",
      range: "第 51–75 回",
      theme: "交換晶片與硬體死鎖 —— 深入 Marvell 晶片、L3HW 邊界、引腳電位與物理層對抗。"
    },
    {
      id: 4,
      title: "卷四：終極重構",
      range: "第 76–100 回",
      theme: "BGP 劫持與全網自癒 —— Netinstall 救援、反向追蹤、後量子防線與零信任重生。"
    }
  ],
  chapters: [
    { num: 1, vol: 1, title: "廣播風暴", desc: "深夜機房的 MAC Address Flooding 告警與不尋常的丟包率。" },
    { num: 2, vol: 1, title: "隱藏介面", desc: "Bridge Port 列表中出現未在實體拓撲登記的幽靈介面。" },
    { num: 3, vol: 1, title: "管理埠入侵", desc: "利用 Winbox MAC-Telnet 側信道繞過 IP 認證的入侵痕跡。" },
    { num: 4, vol: 1, title: "封包追蹤", desc: "剖析 RouterOS Packet Flow Diagram 時發現被 Mangle 攔截的私密封包。" },
    { num: 5, vol: 1, title: "帶外監控", desc: "Netwatch 探針觸發對未知公網 IP 的頻繁 ICMP 檢測。" },
    { num: 6, vol: 1, title: "標籤交會", desc: "Bridge VLAN Filtering 設定中被惡意透傳的 Tagged 管理 VLAN。" },
    { num: 7, vol: 1, title: "靜態路由陷阱", desc: "靜態路由被指向 Null Route（黑洞），導致特定稽核流量憑空蒸發。" },
    { num: 8, vol: 1, title: "MACsec 破譯", desc: "物理鏈路層加密（MACsec）金鑰導出的瑕疵與竊聽點。" },
    { num: 9, vol: 1, title: "帶內管理洩漏", desc: "Untagged CPU Port 暴露導致攻擊者取得底層二層存取權。" },
    { num: 10, vol: 1, title: "DHCP Option 82", desc: "攻擊者透過 Option 82 實現機房內部設備的實體地理定位。" },
    { num: 11, vol: 1, title: "晶片鏡像", desc: "利用 Switch Chip Port Mirroring 在不經 CPU 的情況下悄悄側錄流量。" },
    { num: 12, vol: 1, title: "二層環路", desc: "故意引發 RSTP Root Bridge 奪權戰，強迫網路拓撲重新計算。" },
    { num: 13, vol: 1, title: "被標記的設備", desc: "系統跳出 Device Mode: Flagged 警告，提示硬體狀態曾遭篡改。" },
    { num: 14, vol: 1, title: "日誌消失之謎", desc: "Syslog 遠端傳送規則被寫入正則過濾，特徵日誌遭到即時抹除。" },
    { num: 15, vol: 1, title: "ARP 欺騙", desc: "利用 Proxy-ARP 設定進行區域網路中間人劫持。" },
    { num: 16, vol: 1, title: "頻寬衝擊", desc: "利用 Bandwidth Test 工具打出巨量流量遮蔽真實竊密行為。" },
    { num: 17, vol: 1, title: "隱藏檔", desc: "在 RouterOS Internal Flash 的 Files 目錄中發現異常檔案。" },
    { num: 18, vol: 1, title: "序列埠監聽", desc: "透過 Null Modem Cable 與實體 Serial Console 抓取隱蔽引導訊息。" },
    { num: 19, vol: 1, title: "RAW 規則繞過", desc: "防火牆 /ip/firewall/raw 中被設定 notrack，避開狀態連線追蹤。" },
    { num: 20, vol: 1, title: "PoE 誘爆", desc: "透過 PoE-Out 腳本控制引發遠端設備異常重啟。" },
    { num: 21, vol: 1, title: "備份檔解密", desc: "對取得的 .backup 加密二進位檔案進行離線密碼學分析。" },
    { num: 22, vol: 1, title: "匯出腳本誘餌", desc: ".rsc 匯出檔中隱藏不可見字元（ANSI Escape）誘使誤執行惡意指令。" },
    { num: 23, vol: 1, title: "光訊號異常", desc: "SFP+ 模組 DDM 顯示 RX 光功率異常下降，揭示光纖分光竊聽。" },
    { num: 24, vol: 1, title: "網段擴張", desc: "IP Pool 被靜態延伸，未知客戶端悄悄取得內網核心存取權。" },
    { num: 25, vol: 1, title: "第一張拓撲圖", desc: "整合所有線索，繪製覆蓋全台的「影之 Overlay 網路」第一階段全貌。" },

    { num: 26, vol: 2, title: "策略路由偽裝", desc: "利用 Mangle Mark Routing 將竊密 UDP 流量偽裝為普通 HTTP 出口流量。" },
    { num: 27, vol: 2, title: "幽靈對等體", desc: "WireGuard Peer 在無公網 IP 環境下憑空完成握手。" },
    { num: 28, vol: 2, title: "動態端點", desc: "利用 /ip/cloud（MikroTik DDNS）實現 C2 伺服器 IP 的隱蔽追蹤。" },
    { num: 29, vol: 2, title: "四重隧道", desc: "雙 WAN 介面建立 2×2 全網狀（Full-Mesh）WireGuard 隧道陣列。" },
    { num: 30, vol: 2, title: "二層折衷", desc: "在 WireGuard 上疊加 EoIP 隧道以透傳二層廣播封包的代價。" },
    { num: 31, vol: 2, title: "MTU 碎片地獄", desc: "多重封裝導致 MTU 爆表，利用 TCP MSS Clamping 觸發碎裂危機。" },
    { num: 32, vol: 2, title: "黑盒閘道", desc: "利用 Loopback 虛擬 IP 實現 Data Plane 與控制平面的徹底隔離。" },
    { num: 33, vol: 2, title: "動態心跳", desc: "部署 BFD 實現 200 毫秒級別的隧道鏈路切換。" },
    { num: 34, vol: 2, title: "鄰居建立", desc: "在 WireGuard 介面上運行 OSPF PTP 模式，自動分發暗網路由表。" },
    { num: 35, vol: 2, title: "非廣播陷阱", desc: "OSPF NBMA 模式下靜態鄰居的誘捕與反偵查。" },
    { num: 36, vol: 2, title: "區域毒化", desc: "OSPF Area Range 路由彙整黑洞導致分支機構網路瞬間孤立。" },
    { num: 37, vol: 2, title: "等價多路徑", desc: "ECMP 將竊密數據切割走不同 WAN 出口，躲避深度封包檢測。" },
    { num: 38, vol: 2, title: "路由標記綁定", desc: "透過 Mangle 綁定實體 WAN 出口，強迫加密封包按預定路線出海。" },
    { num: 39, vol: 2, title: "次優路徑陷阱", desc: "修改 OSPF Cost 值，誘導防禦流量導向受控節點。" },
    { num: 40, vol: 2, title: "VXLAN 跨越", desc: "透過 VXLAN 穿透三層路由器，在大二層網段中無聲滲透。" },
    { num: 41, vol: 2, title: "Back To Home", desc: "破解基於 RouterOS BTH 雲端隧道的秘密控制通道。" },
    { num: 42, vol: 2, title: "L2TPv3 電路", desc: "利用 L2TPv3 Circuit ID 建立跨國私有二層專線。" },
    { num: 43, vol: 2, title: "追蹤表飽和攻擊", desc: "發送突發流量耗盡 Connection Tracking Table，迫使防火牆失靈。" },
    { num: 44, vol: 2, title: "靜態網關漂移", desc: "使用 Netwatch 自動化腳本在偵測監控時動態更換網關。" },
    { num: 45, vol: 2, title: "暗網控制器現身", desc: "鎖定跨國 Overlay 網路的 Central C2 核心伺服器位置。" },
    { num: 46, vol: 2, title: "封包重排災難", desc: "隧道亂序導致控制鏈路發生 TCP 吞吐量雪崩。" },
    { num: 47, vol: 2, title: "內網穿透破綻", desc: "UDP Hole Punching 在 NAT 後方留下的幾毫秒 Session 洞口被捕捉。" },
    { num: 48, vol: 2, title: "私有 AS 號戰術", desc: "暗網內部啟用私有 BGP AS 號（AS65530）進行跨洲路由分發。" },
    { num: 49, vol: 2, title: "路由反射器", desc: "攻擊 BGP Route Reflector，嘗試一次性毒化全網分支路由表。" },
    { num: 50, vol: 2, title: "收斂完成", desc: "暗網完成收斂，對手發出通牒，準備發動硬體與實體層破壞。" },

    { num: 51, vol: 3, title: "核心鋼砲", desc: "解構 RB5009UG+S+IN（Armada 7040 + 88E6393X）硬體架構。" },
    { num: 52, vol: 3, title: "匯流排瓶頸", desc: "發現 CPU 與交換晶片之間 10G 互連匯流排的物理極限與擠壓漏洞。" },
    { num: 53, vol: 3, title: "硬體卸載啟用", desc: "核心 CRS317 開啟 L3 HW Offloading 與 RB5009 256 筆 TCAM 溢位危機。" },
    { num: 54, vol: 3, title: "三角路由黑洞", desc: "非對稱／三角路由讓內網跨 VLAN 交換速度驟降。" },
    { num: 55, vol: 3, title: "狀態防火牆死鎖", desc: "單向流量導致 Connection Tracking 誤判，Drop Invalid 錯殺正常連線。" },
    { num: 56, vol: 3, title: "中繼網段修正", desc: "建立獨立中繼 VLAN（Transit VLAN /30），強迫雙向流量對稱通過。" },
    { num: 57, vol: 3, title: "非標準速率強制", desc: "關閉 SFP+ 自動協商，調用 2.5G-baseX 對接特製光模組。" },
    { num: 58, vol: 3, title: "USB 隱形網卡", desc: "載入 extra-nic-7.x-arm64.npk，透過 USB 3.0 擴充秘密 ether9 外連。" },
    { num: 59, vol: 3, title: "指示燈的詛咒", desc: "重啟後 ether2 綠燈呈微亮狀態，整機陷入開機死鎖。" },
    { num: 60, vol: 3, title: "引腳電位衝突", desc: "揭示 Bootstrap 引腳被殘餘電壓拉低，CPU 誤入 Netinstall 等待模式。" },
    { num: 61, vol: 3, title: "拔線冷重啟", desc: "全數拔線放電解除 Bootstrap 鎖死，並緊急升級 RouterBOOT 韌體。" },
    { num: 62, vol: 3, title: "NAND 引腳鎖定", desc: "設定 boot-device=nand-only，徹底杜絕電位干擾誤引導。" },
    { num: 63, vol: 3, title: "雙重管理死鎖", desc: "SSH 與 WinBox 同時執行 Reboot 導致內核掛起。" },
    { num: 64, vol: 3, title: "微爆發丟包", desc: "交換晶片 2Mbit 共享 Buffer 在 1.33 ms 內飽和引發隱蔽 Tail Drop。" },
    { num: 65, vol: 3, title: "PPPoE 單線程天花板", desc: "單核 Core 0 塞爆，總 CPU 僅 25% 卻冒出 rcvd LCP TermReq 斷線。" },
    { num: 66, vol: 3, title: "FastTrack 衝突", desc: "FastTrack 繞過深度檢測，在速度與安全之間做出抉擇。" },
    { num: 67, vol: 3, title: "硬體密碼引擎", desc: "分析 IPsec SafeXcel/EIP-97 硬體加速下的側信道與金鑰疑點。" },
    { num: 68, vol: 3, title: "Container 後門", desc: "RouterOS v7 Container 裡默默運行的輕量級惡意容器。" },
    { num: 69, vol: 3, title: "實體光纖切換", desc: "呼叫 CRS317 核心交換機進行二層硬體隔離，切斷卸載通道。" },
    { num: 70, vol: 3, title: "快閃記憶體寫入耗盡", desc: "高頻寫入 1GB NAND 試圖連同 L5 授權永久毀損路由器。" },
    { num: 71, vol: 3, title: "誘餌蜜罐", desc: "在 Proxmox VE 部署 Cowrie 蜜罐，誘捕對手的破壞指令。" },
    { num: 72, vol: 3, title: "JTAG 針腳對決", desc: "焊接主板 10-pin JTAG，從物理層讀取被鎖死設備的記憶體。" },
    { num: 73, vol: 3, title: "過熱降頻危機", desc: "機房空調被切斷，CPU 突破 75°C 自動降頻，延遲劇烈抖動。" },
    { num: 74, vol: 3, title: "PoE 供電波動", desc: "利用三路電壓優先權與 PoE-In 波動誘發主板異常重置。" },
    { num: 75, vol: 3, title: "硬體熔斷發動", desc: "全台數百台邊緣路由器同時觸發死鎖，全網瞬間陷落。" },

    { num: 76, vol: 4, title: "BGP 全網劫持", desc: "對手向電信業者發布偽造 Prefix，劫持關鍵基礎設施 IP。" },
    { num: 77, vol: 4, title: "動態過濾對抗", desc: "緊急撰寫 RouterOS v7 BGP Routing Filter 即時攔截惡意前綴。" },
    { num: 78, vol: 4, title: "RAW 防火牆清場", desc: "啟用 /ip/firewall/raw 在連線追蹤前丟棄攻擊封包。" },
    { num: 79, vol: 4, title: "品牌客製化包", desc: "發現系統 Branding .dpk 被替換，暗藏預設腳本與標記。" },
    { num: 80, vol: 4, title: "設備模式解封", desc: "執行 device-mode 更新並搭配實體按鍵／冷重啟解除 Flagged 狀態。" },
    { num: 81, vol: 4, title: "緊急救援網絡", desc: "架設專用 Netinstall 伺服器，準備批量物理重刷死鎖設備。" },
    { num: 82, vol: 4, title: "串口主控台", desc: "接上 RS232 轉接線，在 115200 8N1 波特率下執行底層修復。" },
    { num: 83, vol: 4, title: "快閃記憶體重刷", desc: "用 Netinstall 繞過受損系統，寫入乾淨映像至 NAND。" },
    { num: 84, vol: 4, title: "全網金鑰重置", desc: "一秒內輪換全網 WireGuard 金鑰並導入後量子 PPK 防護概念。" },
    { num: 85, vol: 4, title: "憑證鏈吊銷", desc: "在 User Manager 發布 CRL，切斷對手的 EAP 認證通道。" },
    { num: 86, vol: 4, title: "自癒拓撲發動", desc: "啟動 WireGuard + OSPF Underlay + iBGP 自癒組網。" },
    { num: 87, vol: 4, title: "數據面徹底分離", desc: "落實 Loopback + BFD + nexthop-choice=force-self 的零感知切換。" },
    { num: 88, vol: 4, title: "VXLAN 隔離陷阱", desc: "將殘留攻擊流量導入密閉 EVPN-VXLAN 網段採樣取證。" },
    { num: 89, vol: 4, title: "反向追蹤", desc: "結合 Endpoint 紀錄與 BGP AS-Path，鎖定真實實體位置。" },
    { num: 90, vol: 4, title: "實體圍捕", desc: "警方與安檢人員前往廢棄機房，逼近最後的實體主控節點。" },
    { num: 91, vol: 4, title: "邊界阻斷", desc: "下達嚴格 forward drop 規則鎖死非信任區域轉發鏈。" },
    { num: 92, vol: 4, title: "Blackhole 宣告", desc: "向上游 ISP 發布 BGP Community（no-export / Blackhole）封死出口。" },
    { num: 93, vol: 4, title: "10G 頻寬壓制", desc: "透過 SFP+ 10G 光口反向壓制並封鎖最後一條逃逸通道。" },
    { num: 94, vol: 4, title: "最後的後門", desc: "揭開舊版 RouterBOOT 韌體深處與五年前事故相連的觸發指令。" },
    { num: 95, vol: 4, title: "物理硬體重置", desc: "手動長按 Reset 切換備用 RouterBOOT，完成物理層徹底淨化。" },
    { num: 96, vol: 4, title: "零日補丁發布", desc: "配合官方緊急更新修補底層漏洞（呼應 CVE-2026 等風險修復）。" },
    { num: 97, vol: 4, title: "Zero-Trust 重構", desc: "依據 MTCSE 安全框架重新劃分全台基礎設施零信任隔離網域。" },
    { num: 98, vol: 4, title: "綠燈全亮", desc: "大螢幕上數百個節點的 OSPF 鄰居全數回到 Full 狀態。" },
    { num: 99, vol: 4, title: "最後一個數據包", desc: "終端機印出最後一行 TCP FIN-ACK，舊暗網宣告終止。" },
    { num: 100, vol: 4, title: "預設閘道", desc: "陳柏衡關上 WinBox，把一串未解密的舊鑰匙與標籤機留給了下一步。" }
  ]
};

window.NOVEL_CHAPTERS = window.NOVEL_CHAPTERS || {};
