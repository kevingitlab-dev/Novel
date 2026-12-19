window.NOVEL_CHAPTERS[21] = {
  num: 21,
  timeline: "2026 年 12 月 20 日 · 20:40 · 內湖維運中心 · 離線鑑識沙盒",
  wordCount: "900",
  readMinutes: "4",
  html: `
<p>隔離分析機沒有接任何一條內網線，只有螢幕在暗下來的辦公室裡泛著柔和的藍白光。那顆叫 <code>tyn_core_mig_20210818.backup</code> 的檔案，靜靜躺在唯讀映像區裡——建立時間是五年前桃園中繼站出事的前一夜，<code>2021 年 8 月 18 日 23:14</code>。</p>

<p>「先說清楚，這跟平常我們用的 <code>.rsc</code> 純文字匯出檔不一樣。」陳柏衡一邊敲著離線鑑識腳本，一邊向坐在旁邊的林予彤拆解，「<code>.rsc</code> 打開就像記事本，人看得懂，但為了安全通常不會把敏感密碼明碼寫死（除非加了 <code>show-sensitive</code>）；而 <strong><code>.backup</code> 是完整的二進位快照</strong>，裡面連機器當年的 MAC 位址、憑證私鑰、還有所有帳號密碼雜湊全都整包塞進去。」</p>

<p>「那它不是應該有加密嗎？」予彤問。</p>

<p>「在較新的 RouterOS 裡，匯出時可以選 <code>aes-sha256</code> 加密，理論上只要密碼夠長夠亂，外面的人拿去算到下輩子也解不開。」陳柏衡停住手指，將檔頭十六進位檢視器放大給她看，「偏偏五年前很多維運團隊怕忘記密碼，要嘛根本沒勾加密，要嘛——用一組全組人猜得到的慣用字串。」</p>

<p>他先試了幾個當年公司公告過的舊規範密碼，全都回報驗證失敗。阿凱站在一旁雙手抱胸：「要不要直接試剛剛桃園 MACsec 裡那串 <code>TYN-2021-0819</code>？」</p>

<p>「那是出事當天才發生，前一夜的檔案應該不會用 <code>0819</code>。」柏衡沉默兩秒，指尖緩緩敲出一組只有當年參與桃園機房遷移的人才會記得的專案簡稱，加上年份月份：<code>TY-MIG-202108</code>。</p>

<p>一秒。兩秒。隔離終端機安靜跳出一行綠色字樣：<code>Header decrypted · Integrity OK</code>。</p>

<p>陳柏衡沒有慶幸，只是安靜盯著那行綠字。林予彤幾乎屏住呼吸，看著裡面解開來的舊帳號清單、舊介面對應表，還有當時所有路由規則的原始快照。</p>

<div class="cli-block"><span class="log-meta">離線解析結果：tyn_core_mig_20210818.backup（片段）</span>[user]
  admin        group=full   comment="chief"
  ku_tingan    group=full   comment="TY-lead"
  svc-audit    group=read   comment="annual-check-2021"
  dev-null     group=full   comment="shadow-staging / temp"   &lt;-- 未見於官方資產表</div>

<p>阿凱差點叫出聲：「<code>dev-null</code>？！等一下，這個名字——」</p>

<p>「五年前的遷移名單裡沒有這個帳號。」陳柏衡眼神驟然收緊，立刻把那段設定前後十行全數拉開。果然，就在 <code>2021 年 8 月 18 日</code> 那天晚上，有人先在桃園中繼站悄悄掛上了 <code>dev-null</code>，而在舊版 <code>svc-audit</code> 原本真的只有 <code>read</code> 唯讀權限！後來卻不知被誰一路提權成 <code>full</code>、搬進了北區與全台各地的基礎範本裡，一睡睡了整整五年。</p>

<p>予彤盯著 <code>ku_tingan</code> 那一行，輕聲唸出：「顧老師的名字還在上面……而且是 <code>2021.08.18</code> 晚上的最後一份備份。他是不是本來想保留這份檔案追查 <code>dev-null</code>？」</p>

<p>「八成是。」陳柏衡緩緩吐氣，手指輕輕撫過口袋裡那只裝著舊標籤的夾鏈袋。五年前那十二分鐘的空白，第一次長出了一個清晰的輪廓——不是老化電源模組，而是一個叫 <strong><code>dev-null</code></strong> 的影子帳號，在遷移夜裡把自己寫進了核心模板裡。</p>

<p>「還有一件事。」阿凱的手機忽然亮了一下，是剛才蘇志偉發來的轉寄附件：外部舊維運廠商聽說總部在查歷史備份，熱心地回傳了一包名叫 <code>tyn_clean_ref.rsc</code> 的純文字腳本，說是「當年參考用的乾淨範例，貼上去就能對照檢查」。</p>

<p>「別直接貼。」柏衡立刻出聲提醒，語氣緊繃起來，「也別直接用 <code>cat</code> 打開就以為自己看到了全部內容。」</p>
  `,
  noteHtml: `
    <div class="note-section">
      <h4>給一般讀者｜一分鐘生活比喻</h4>
      <p><strong><code>.backup</code> 與 <code>.rsc</code> 的差別</strong>：<code>.backup</code> 像把整間房子連同保險箱、鑰匙、門鎖通通打包搬家的「加密貨櫃」，平常只適合原機還原；<code>.rsc</code> 則像一張「純文字裝修清單」，人眼可以直接讀懂每一項裝修步驟。而如果加密貨櫃偏偏用大家猜得到的簡單密碼鎖起來，裡頭藏著五年前的舊帳號名冊也會一覽無遺。</p>
    </div>
    <div class="note-section">
      <h4>給網路工程師｜本回關鍵 CLI 與安全實務</h4>
      <div class="note-cli"># 建立安全加密備份（避免使用弱密碼或無加密）
/system/backup/save name=safe-20261220 encryption=aes-sha256 password=&lt;high-entropy-secret&gt;

# 跨機種檢視與版控請改用純文字匯出（預設不輸出敏感密碼）
/export file=audit-20261220.rsc</div>
      <p><strong>安全提醒：</strong>在 RouterOS v7 中，除非明確加上 <code>show-sensitive</code>，否則 <code>/export</code> 會隱藏金鑰與密碼；而 <code>.backup</code> 始終包含金鑰與憑證，一旦外流且密碼強度不足，攻擊者即可離線解析內部憑證與舊帳號結構。</p>
    </div>
    <div class="note-section">
      <h4>本回小拓撲圖｜五年前備份檔揭開的時間鏈</h4>
      <div class="topo-wrap">
        <svg viewBox="0 0 680 175" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="2021 年備份檔與 dev-null / svc-audit 關聯圖">
          <defs><marker id="arr21" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" opacity="0.75"/></marker></defs>
          <rect x="24" y="42" width="174" height="90" rx="8" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.78" stroke-width="1.6"/>
          <text x="111" y="70" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">2021-08-18 23:14</text>
          <text x="111" y="92" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="10.5">tyn_core_mig.backup</text>
          <text x="111" y="114" text-anchor="middle" fill="#d97757" font-size="10">svc-audit 原為 read</text>
          <rect x="252" y="42" width="176" height="90" rx="8" fill="none" stroke="#d97757" stroke-width="1.7" stroke-dasharray="5 3"/>
          <text x="340" y="70" text-anchor="middle" fill="#d97757" font-size="12.5" font-weight="700">dev-null (full)</text>
          <text x="340" y="92" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="10.5">shadow-staging / temp</text>
          <text x="340" y="114" text-anchor="middle" fill="currentColor" opacity="0.65" font-size="10">隔日爆發 12 分鐘斷線</text>
          <rect x="484" y="42" width="172" height="90" rx="8" fill="none" stroke="#d97757" stroke-width="1.7"/>
          <text x="570" y="70" text-anchor="middle" fill="#d97757" font-size="12.5" font-weight="700">2026 現況殘留</text>
          <text x="570" y="92" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="10.5">svc-audit → full</text>
          <text x="570" y="114" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="10">潛伏全台舊模板</text>
          <line x1="198" y1="87" x2="252" y2="87" stroke="#d97757" stroke-width="1.8" marker-end="url(#arr21)"/>
          <line x1="428" y1="87" x2="484" y2="87" stroke="#d97757" stroke-width="1.8" marker-end="url(#arr21)"/>
        </svg>
        <div class="topo-caption">圖 21-1：從 2021 年遷移前夜備份檔確認 <code>svc-audit</code> 遭提權與神秘 <code>dev-null</code> 帳號的存在。</div>
      </div>
    </div>
    <div class="note-section">
      <h4>機房實況彩蛋</h4>
      <p>許多團隊習慣把 <code>.backup</code> 隨手留在設備檔案列表或寄到信箱當備份；最安全的原則是「定期離線加密保存＋密碼與設備管理系統分離＋不把 <code>.backup</code> 交給外部未稽核窗口」。</p>
    </div>
  `
};
