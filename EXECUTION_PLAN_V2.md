# DeepScout — 執行計畫 V2（真實資料 × 自然語言 × 國際級細節）

> V1 交付了可運作的完整站點。V2 的目標只有一句話：**把「像 AI 做的作品」變成「像資深 PM 做的產品」**——真實資料、母語級文案、經得起手機實測的 RWD，以及讓招聘方停下來的細節。

---

## 0. TL;DR

| 工作流 | 內容 | 關鍵產出 |
|---|---|---|
| **WS-A** 文案自然化 | 全站繁中重寫為母語級自然語言，附風格守則 | 文案風格指南 + 全站改稿 |
| **WS-B** 真實資料庫 | 12–16 家真實深科技新創，附來源與時效戳，取代虛構公司 | `src/data/` 資料層 + `docs/data-sources.md` |
| **WS-C** RWD 深化 | 修復實測發現的裁切問題、觸控目標、CJK 字體設計 | 360–1440px 零裁切 + Noto Serif TC |
| **WS-D** UIUX 細節 | ⌘K 搜尋、時效戳記上線、跨章深連結、捲動顯現 | 「Roadmap 第一名項目真的 shipped」的敘事閉環 |
| **WS-E** 工程衛生 | README、驗證腳本、原始檔歸檔、正式網域 | 一鍵回歸測試 + 可部署狀態 |

估時合計約 **5.5–7 個工作天**。模組表現層維持 V1 原則：**結構不動，只做資料外移與斷點修復**。

---

## 1. V1 現況實測（本計畫的證據基礎）

寫這份計畫前先對現有站點做了實機掃描，V2 的每個工作流都對應一項實測發現，不是憑感覺開需求：

| # | 實測發現 | 證據 | 對應工作流 |
|---|---|---|---|
| 1 | 繁中文案破折號「——」全站共 **51 處**（shell 16 + 模組 35），且大量「提供：」「唯有…才有意義」句式，是典型翻譯腔／簡報腔 | grep 統計 | WS-A |
| 2 | 公司資料為虛構，且散落在 4 個檔案內（Copilot 的 `COMPANIES`、Graph 的 `NODES/LINKS`、ComponentLab 樣本文字 2 處、homeCopy 誠實聲明） | grep 影響範圍掃描 | WS-B |
| 3 | 360px 下 `/risks` 風險矩陣**真裁切**（`rg-root` overflow:hidden 吃掉 47px 內容、tooltip 突出至 413px）；`/roadmap` 時間軸可捲動但**無捲動提示**（內容 696px 塞在 282px 容器） | Playwright 逐頁溢出掃描 | WS-C |
| 4 | 中文標題實際渲染字體為 `Newsreader → Georgia → Times` 後備，**CJK 字形直接掉到系統字體**，中文排版從未被設計過 | computed style 檢查 | WS-C |
| 5 | 專案根目錄仍有 8 份原始 `.jsx` 副本；`sitemap.xml`/`robots.txt` 是佔位網域；無 README | 檔案樹 | WS-E |
| 6 | 每個章節頁有「PageFrame 導讀」+「模組自身標題」雙重開場，資訊重複、視覺層級打架 | V1 截圖走查 | WS-D |

---

## 2. WS-A：繁中文案自然化

### 2.1 問題定性
V1 的中文是「先寫英文、再翻中文」的產物。翻譯腔的具體症狀：破折號濫用、冒號式條列開場（「DeepScout 提供：」）、歐化句式（「唯有影響產品才有意義」）、每句都想收在一個金句上。母語者一讀就知道是 AI 寫的。

### 2.2 風格守則（寫進 `docs/copy-style-guide.md`，之後所有文案 PR 都對照）

1. **中文不是英文的翻譯**。en 與 zh 各自母語撰寫，允許兩邊句構、比喻完全不同，只要求資訊等價。
2. **破折號配額**：每個畫面最多 1 處「——」。多數場合改用句號拆句，或「，」順接。
3. **禁用句式黑名單**：「X 提供：」「唯有…才…」「絕不」「賦能」「打造極致」「不可協商」等簡報腔與翻譯腔。
4. **動詞開頭、主詞明確**，少用「進行」「透過」。「把」字句每段至多一次。
5. **行話保留英文**：brief、go/no-go、RICE、pipeline、design win 不硬翻；中英之間保留半形空格（盤古之白），全站已大致遵守、改稿時複查。
6. **驗收方式＝朗讀測試**：唸出來像對同事講話才算過。每頁改完由母語視角通讀一次。

### 2.3 改稿示例（取自目前線上實際文案）

| 現況（V1） | 改後（V2 方向） |
|---|---|
| 「研究人物誌唯有影響產品才有意義。切換 persona 會重新強調同一份精簡 brief，並把每個待辦任務對應回 Copilot 裡實際上線的設計決策。」 | 「人物誌如果沒有改變產品，就只是裝飾。這一章可以切換三種角色，看同一份 brief 被讀出三種重點；每個任務背後，都對得上 Copilot 裡真正上線的設計。」 |
| 「DeepScout 提供：訊噪比與組合視角，決定稀缺的注意力該放在哪裡。」 | 「DeepScout 給他的是訊噪比和全局視角，幫他決定注意力該花在哪。」 |
| 「以訊號波形呈現情緒——DeepScout 如何拉近焦慮與踏實之間的落差。」 | 「把分析師的情緒畫成一條訊號波形，看 DeepScout 在哪些階段接住了焦慮。」 |
| 「人在迴圈中 · 不可協商」 | 「這一步不能跳過」 |

### 2.4 範圍與順序
`shellCopy.js` → `homeCopy.js` → `chapters.js`（title/lede/brief 共 8 組）→ 8 個模組的 COPY dict（合計約 400 條字串）。模組 COPY 屬資料非結構，改字串不違反「模組不動」原則。英文同步做一次順稿（V1 英文品質尚可，僅微調）。

---

## 3. WS-B：真實新創資料庫（本版核心）

### 3.1 選商標準
1. **公開資訊充足**：融資輪次有可靠報導或申報、專利可查、團隊背景公開。
2. **對齊四大訊號源敘事**（融資／專利／新聞／團隊）與既有世界觀的三個技術域（散熱、光子互連、神經形態），再擴充 1–2 個相鄰域拉開產業光譜。
3. **輪次分佈**：Seed 到 Series D、含上市公司，撐起「不同訊號強度」的產品敘事。
4. **刻意納入 2 家「真實存在爭議訊號」的公司**：讓 UNVERIFIED / CONFLICTING 旗標用真資料成立，這比虛構更有說服力。

### 3.2 候選池（實作期逐一驗證來源後定稿 12–16 家）

| 領域 | 候選 | 階段參考 | 備註 |
|---|---|---|---|
| 資料中心散熱 | Frore Systems（US·固態主動散熱）、Iceotope（UK·精準液冷）、Submer（ES·浸沒式）、Corintis（CH·EPFL spinout 微流體）、JetCool（US·MIT spinout，2024 被 Flex 收購） | Seed–C | Frore 是原虛構 Helion Lattice 的真實對應；JetCool 的收購事件本身是有價值的訊號案例 |
| 光子互連／運算 | Ayar Labs（US·光學 I/O chiplet）、Lightmatter（US·光子運算）、Celestial AI（US·Photonic Fabric）、Black Semiconductor（DE·石墨烯光子） | A–D | Ayar 投資人含 Intel Capital / NVIDIA / AMD Ventures，圖譜關係豐富 |
| 神經形態／邊緣 AI | SynSense（CH/CN）、Innatera（NL·TU Delft spinout）、Prophesee（FR·事件相機）、BrainChip（AU·ASX 上市）、Axelera AI（NL） | A–上市 | **Prophesee 2024 年進入司法重整**＝真實的 CONFLICTING 案例；**BrainChip 營收質疑有公開報導**＝真實的 hype-vs-signal 案例 |
| 相鄰深科技（擴充光譜） | PsiQuantum（US/AU·光量子）、Xanadu（CA·量子）、Commonwealth Fusion（US·聚變）、Proxima Fusion（DE·仿星器） | A–D | PsiQuantum 時程質疑亦有公開討論，可作第三個不確定案例備選 |

### 3.3 資料架構（唯一真相 = `src/data/`）

```
src/data/
├─ companies.js      # 12–16 家完整檔案（下方 schema）
├─ investors.js      # 真實投資人節點（Intel Capital、Khosla、imec.xpand…）
├─ technologies.js   # 技術節點（CPO、事件視覺、微流體散熱…）
└─ graph.js          # 由 relations 推導出 KnowledgeGraph 的 nodes/links
docs/
└─ data-sources.md   # 每家公司 × 每個欄位的來源 URL 與擷取日期對照表
```

Schema（沿用模組既有的 `{en, zh}` 慣例，模組表現層零改動即可吃）：

```js
{
  id: "ayar-labs",
  name: "Ayar Labs",
  stage: "Series D",
  founded: "2015",
  hq: { en: "Santa Clara, US", zh: "美國聖塔克拉拉" },
  sector: { en: "...", zh: "..." },
  signal: "strong",
  tagline: { en, zh },
  summary: { en, zh },
  fields: [{
    key: "funding",
    label: { en, zh },
    value: { en, zh },
    confidence: "high",
    source: { label: { en, zh }, url: "https://…", retrievedAt: "2026-07-10" }  // ★ 新增
  }],
  open: [{ field, note, level: "unverified" | "conflicting" }],
  reco: { verdict, rationale },
  relations: { investors: ["intel-capital"], techs: ["t_cpo"], origin: "mit" },  // 圖譜由此推導
}
```

### 3.4 取得與治理協議
- **取得方式**：實作期以網路搜尋逐家研究，資料**凍結**成靜態檔（保持 V1 的 static-host 架構，不接 live API）。每個欄位必附 `source.url` + `retrievedAt`。
- **敘事誠實**：掃描動畫維持前端模擬，但語言改為「**重播已封存的掃描**」；「訊號不足」「訊號源逾時」兩個 designed states 保留為 UX 展示（明確標示）。
- **名譽與法律紅線**：只陳述可公開查證的事實；爭議事件（Prophesee 重整、BrainChip 質疑）引用公開報導並標 CONFLICTING，**呈現不確定、不下結論**——這正是產品主張的示範。不使用任何公司 logo 圖檔（商標風險），維持純文字＋monogram 的 console 美學。
- **誠實聲明改寫**（homeCopy 第六節）：從「全部虛構」改為「資料取自公開來源、凍結於 2026-07；資料會過期，這正是每個欄位帶時效戳的原因」。V1 的誠實立場不但保留，而且用真資料變得更強。

### 3.5 模組接線對照（「渲染在對應模組」的具體含義）

| 模組 | 真實資料如何進入 | 改動性質 |
|---|---|---|
| **Copilot** | preset 精選 6 家晶片；新增「瀏覽全部 N 家」開啟 ⌘K 搜尋面板（見 WS-D）；每個欄位顯示來源連結＋時效戳；低信心路徑改用「真實資料稀薄」的公司 | 資料 import 改路徑 + 欄位渲染微調 |
| **KnowledgeGraph** | nodes/links 全部由 `graph.js` 推導：真實公司 × 真實投資人 × 技術 × 研究機構（imec、EPFL、TU Delft、MIT…），Find Connection 找到的每條路徑都真實可查 | 資料外移，力學與互動零改動 |
| **ComponentLab** | 2 處樣本文字改用真實公司名 | 字串替換 |
| **Roadmap** | 「時效戳記 + 年齡衰減」項目標記為 **SHIPPED ●**（因為 V2 真的把它做進 Copilot 了，見 WS-D） | 資料欄位加 status |
| **homeCopy** | 誠實聲明改寫、proof strip 數字更新 | 文案 |
| 其餘 4 模組 | 無公司引用，不動 | — |

---

## 4. WS-C：RWD 深化與 CJK 字體設計

### 4.1 實測問題修復（優先級由實測嚴重度排序）
1. **`/risks` 矩陣 360px 真裁切**：將 `rg-matrix-wrap` 改為可捲動容器（`overflow-x:auto` + 內容 min-width），或在 <720px 改為「矩陣滿版置頂、詳情下移」的重排；tooltip 改為不溢出視窗的定位策略。
2. **`/roadmap` 時間軸捲動無提示**：加左右邊緣漸隱遮罩（與 header nav 同一視覺語彙）＋首次進入時的微幅自動捲動提示（respect reduced-motion）。
3. **觸控目標**：`@media (pointer: coarse)` 下，語言鈕、preset 晶片、gate 節點等互動元素 min-height 44px。
4. **全斷點回歸矩陣**：360 / 390 / 768 / 1024 / 1280 / 1440 × 9 頁 × zh/en，納入 WS-E 的自動化驗證腳本，跑一次出全套截圖。
5. **iOS 細節**：drawer 高度改 `100dvh`；`-webkit-backdrop-filter` 已有，複查即可。

### 4.2 CJK 字體設計（中文排版第一次被當成設計對象）
- **顯示字體**：`--serif` 前插 `"Noto Serif TC"`（僅 500/600 兩字重，Google Fonts 自動 unicode-range 切片，只載用到的字塊）。中文大標從系統宋體升級為有意圖的襯線聲音，與 Newsreader 的編輯感對齊。
- **內文**：`--sans` 在 Inter 後插 `"PingFang TC"`（系統字、零成本）→ `"Noto Sans TC"`（非蘋果裝置後備）。
- **中文斷行**：標題加 `text-wrap: balance`；複查標點懸掛與孤字。
- **效能守門**：字體加重後 Lighthouse Perf 必須守住 ≥90，實測 LCP 變化，必要時 preload 首屏字體切片。

---

## 5. WS-D：國際級 UIUX 細節（保持架構，強化細節）

依「作品集敘事價值 ÷ 實作成本」排序：

1. **⌘K 公司搜尋面板**（高價值）：全站快捷鍵 ⌘K／`/`，模糊搜尋 12–16 家公司，選中即跳 Copilot 執行掃描。這是國際 SaaS 的招牌互動，也解決「20 家公司塞不進 preset 列」的真實問題。
2. **時效戳記正式上線**（高價值·低成本）：Copilot 每個欄位顯示 `retrievedAt` 相對時間（「5 天前」），過期資料自動降信心視覺。**這是 Roadmap 章 RICE 排序第一名的項目**——V2 真的把它做出來，作品集敘事從「我會排優先級」升級成「我排了，而且交付了」。這個閉環是整份作品最有力的一句話。
3. **跨章深連結**：Risk Register 裡每個「● Shipped in Copilot」徽章變成可點連結，帶 query param 直達 Copilot 並預觸發對應狀態（如 `?state=insufficient` 直接展示拒答畫面）。研究章與產品章從「互相提及」變成「互相可達」。
4. **PageFrame 導讀改版**：解決雙重開場問題。導讀改為「分析師註記」視覺（左緣 amber 細線 + mono 小標 `ANALYST'S NOTE`），定位成 PM 旁白，與模組自身的產品聲音在視覺上分層，不再打架。
5. **首頁捲動顯現**：各節進場用 IntersectionObserver 做一次性 stagger reveal（尊重 reduced-motion），首頁從「長文件」變「有導演的敘事」。
6. **頁尾作者欄**：`Designed & built by ___`＋GitHub／LinkedIn／Email 佔位——作品集必須可聯絡。
7. **Brief 列印樣式**：`/copilot` 的 brief 加 print stylesheet，Ctrl+P 出來是一份乾淨的 A4 報告。成本半天，示範「brief 是要交出去的文件」這個產品本質。
8. **OG 雙語**：`og:locale` + 隨語言切換的 description（現有 meta 邏輯延伸）。

---

## 6. WS-E：工程與部署衛生

1. **根目錄 8 份原始 `.jsx` 歸檔**至 `originals/`（保留原稿、不再與 `src/modules/` 混淆）。
2. **README.md**（雙語）：專案定位、截圖、架構圖、資料來源方法論（連到 `docs/data-sources.md`）、本地執行方式。招聘方第一眼看的是 README，不是站點。
3. **驗證腳本正式化**：把散在 scratchpad 的 Playwright 檢查收斂成 `scripts/verify.mjs`（console 錯誤 × 9 頁、360px 溢出掃描、axe 掃描、雙語切換煙霧測試），掛 `npm run verify`。每次改版一鍵回歸。
4. **部署**：Vercel 正式部署（需你的帳號授權，屬使用者操作）；上線後將 `sitemap.xml`/`robots.txt`/OG 絕對網址換成正式網域。

---

## 7. 里程碑

| 里程碑 | 內容 | 估時 | 依賴 |
|---|---|---|---|
| **V2-M0 資料研究與凍結** | 逐家搜尋驗證 → 定稿 12–16 家 → `src/data/` + `docs/data-sources.md` | 1.5–2d | 無（最長路徑，先行） |
| **V2-M1 文案自然化** | 風格指南 + shell/home/chapters/8 模組全站改稿 | 1d | 公司名單定稿（誠實聲明、proof strip 引用它） |
| **V2-M2 資料接線** | Copilot preset/欄位來源/時效戳、Graph 重建、ComponentLab、Roadmap SHIPPED 標記 | 1–1.5d | M0 |
| **V2-M3 RWD + CJK** | risks 裁切修復、roadmap 捲動提示、觸控目標、Noto Serif TC、斷點回歸 | 1d | 可與 M1 並行 |
| **V2-M4 UIUX 細節包** | ⌘K、跨章深連結、導讀改版、捲動顯現、頁尾、print、README、verify script | 1–1.5d | M2 |

## 8. 驗收清單（DoD）

- [ ] 繁中全站通過朗讀測試；「——」從 51 處降至每頁 ≤2 處；黑名單句式清零
- [ ] 12–16 家真實公司上線，每個欄位有 `source.url` + `retrievedAt`；`docs/data-sources.md` 可逐項核對
- [ ] Copilot 欄位顯示時效戳；Roadmap「時效戳記」項標 SHIPPED，兩處互相對得上
- [ ] Knowledge Graph 的每條 Find Connection 路徑真實可查（投資關係／技術／機構源流）
- [ ] 360px：`/risks` 矩陣零裁切、`/roadmap` 有捲動提示；觸控目標 ≥44px；全斷點 × 雙語截圖回歸通過
- [ ] 中文標題以 Noto Serif TC 渲染（computed style 驗證）；Lighthouse Perf ≥90 / A11y ≥95 / BP 100 / SEO 100 維持
- [ ] ⌘K 面板可鍵盤完整操作；Risk → Copilot 深連結可預觸發狀態
- [ ] README（雙語）完成；`npm run verify` 一鍵通過；`originals/` 歸檔完成

## 9. 風險與對策

| 風險 | 對策 |
|---|---|
| 真實公司資料出錯或過時 → 名譽風險 | 僅可查證事實＋中性措辭＋逐欄來源與日期；爭議只呈現「訊號衝突」不下結論；誠實聲明保留 right-of-reply 精神（對應 Roadmap 既有項目） |
| 商標／logo 侵權疑慮 | 全站不用公司 logo 圖檔，純文字 + monogram |
| CJK 字體拖慢 LCP | 限 2 字重＋unicode-range 切片＋preload 首屏切片，Lighthouse 實測守門 |
| 公司數量塞爆 preset UI | 6 家精選晶片＋⌘K 面板承載全庫 |
| 「真資料＋模擬掃描」造成誤解 | 全站語言統一為「重播已封存掃描」，designed states 明確標示為 UX 展示 |
| 改文案時誤動模組邏輯 | 只改 COPY dict 字串值；`npm run verify` 回歸把關 |

## 10. 不在本期範圍（V3 候選）

Live LLM 後端與真掃描 pipeline、自動 re-scan 排程、PDF 匯出引擎（本期先做 print CSS）、創新主管的組合排序視圖、公司資料每季更新機制。
