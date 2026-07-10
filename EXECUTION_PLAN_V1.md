# DeepScout｜深科技 / 新創 Scouting Copilot — 執行計畫 V1

> 目標：將 8 個已建構完成的自含式 React 模組，串接成一個可直接上線、國際專業等級的 SaaS MVP 案例作品——含首頁、分頁瀏覽、全域中英切換，並嚴格保持既有模組的結構與設計語言。

---

## 0. TL;DR

| 項目 | 決策 |
|---|---|
| 技術棧 | Vite + React 18 + react-router-dom v6 + react-icons |
| 架構模式 | App Shell（導覽/語言/版型）＋ 8 個模組頁 ＋ 1 個敘事首頁 |
| 模組改動原則 | **零重寫**。每模組僅加 3–4 行：接受可選 `lang` prop（controlled/uncontrolled 模式），其餘一律不動 |
| 語言切換 | 全域 `LanguageContext`（EN / 繁中），localStorage 持久化，向下注入所有模組 |
| Icon 政策 | Shell 層一律用 `react-icons`（建議 Phosphor `react-icons/pi` 細線系）；模組內既有手繪 SVG icon 屬設計資產，保留 |
| 部署 | 靜態建置 → Vercel（含 SPA rewrite），亦相容 Netlify / GitHub Pages |

---

## 1. 目標與成功定義

### 1.1 作品定位
一句話：**把散落在融資、專利、新聞、團隊背景裡的雜訊，AI 自動收斂成一份「結構化、附信心標記、可決策」的 scouting brief。**

這不只是 UI demo，而是一份完整的 AI 產品設計案例（case study）：
產品定義 → 使用者研究 → 風險治理 → 優先級策略 → 實驗驗證 → 設計系統，
以「可互動的活文件」形式呈現，證明每個研究產出都落地為 shipped 的產品行為。

### 1.2 成功標準（作品層級）
- 招聘方 / 評審在 **3 分鐘內**能理解產品定位並操作核心 demo（輸入 → 掃描 → brief → 驗證）。
- 每個分頁都回答一個 PM 問題，且與 Copilot 的 shipped 行為互相引用（● 標記）。
- EN / 繁中 全站一鍵切換，無任何殘留單語內容。
- Lighthouse：Performance ≥ 90、Accessibility ≥ 95、Best Practices ≥ 95。
- 手機（375px）至桌面（1440px+）全響應式，`prefers-reduced-motion` 全站尊重。

---

## 2. 現況盤點（模組審計）

8 個模組皆為：自含式（無外部依賴）、default export、無 props、內部 `useState("en")` 管理語言、`<style>` 內嵌 CSS、類名前綴互不衝突。

| 模組 | CSS 前綴 | 內容定位 | 招牌互動 |
|---|---|---|---|
| `DeepScoutCopilot` | `ds-` | **核心產品 demo**：掃描 → 結構化 brief → 信心/來源 → HITL | 模擬掃描串流、UNVERIFIED/CONFLICTING 旗標、拒答與逾時狀態 |
| `PersonaJobsSwitcher` | `pj-` | 三 persona × JTBD | 「一份 brief、三種讀法」——切換 persona 重新強調 brief 區塊 |
| `AnalystJourneyMap` | `jm-` | 分析師旅程（現況 vs 未來） | 情緒訊號波形雙曲線，選 stage 畫出 lift |
| `RiskGuardrailRegister` | `rg-` | AI 風險 × 護欄登錄 | Guardrails 開關讓風險節點在矩陣上從 inherent 移到 residual |
| `PrioritizationRoadmap` | `pr-` | RICE ↔ Impact/Effort 雙鏡頭 + 7 個決策閘門 | 切換評分鏡頭即時重排 backlog |
| `ExperimentDesigner` | `ex-` | A/B 實驗設計 + guardrail metrics | MDE 滑桿即時算樣本數；Run 產出 95% CI 效果圖 |
| `DeepTechKnowledgeGraph` | `kg-` | 深科技領域知識圖譜（力導向） | Find connection：BFS 最短路徑點亮敘事 |
| `ComponentLab` | `cl-` | 設計系統源頭：tokens + WCAG 對比實算 + 全狀態矩陣 | a11y 檢視層、斷點預覽 |

共用設計語言（即全站 tokens 的唯一真相來源，出自 ComponentLab）：
- 背景 `#0A0E14`／面板 `#10151F` 系列
- 語意色：teal `#34D8C4`（訊號）、amber `#F2A93C`(結構/警示)、rose `#E27A72`（風險）
- 字體：Newsreader（display serif）＋ Inter（body）＋ JetBrains Mono（labels/data）

已知待整理項（不影響架構）：
- 8 個模組各自 `@import` 同一份 Google Fonts —— shell 統一在 `index.html` 以 `<link rel="preconnect">` + `<link>` 載入一次（模組內 @import 保留亦無害，瀏覽器會去重；V1 不動模組）。
- 規格敘述提到「5 家虛構新創」，Copilot 內建 3 家 preset（Helion Lattice / Meridian Photonics / NuCortex），知識圖譜另有 6 家虛構公司構成同一世界觀。**V1 決策：維持 3 家 preset 不動**（尊重模組現狀），首頁文案以「3 家深度偵搜 + 圖譜生態系」表述。

---

## 3. 資訊架構與導覽

### 3.1 站點地圖（敘事順序 = PM 案例的說故事順序）

```
/                    首頁 Overview — 定位、核心迴圈、North Star、章節索引
├─ /copilot          01 · Product Demo      ← DeepScoutCopilot（主打）
├─ /personas         02 · Users & Jobs      ← PersonaJobsSwitcher
├─ /journey          03 · Analyst Journey   ← AnalystJourneyMap
├─ /risks            04 · Risk & Guardrails ← RiskGuardrailRegister
├─ /roadmap          05 · Prioritization    ← PrioritizationRoadmap
├─ /experiment       06 · Experiment Design ← ExperimentDesigner
├─ /graph            07 · Knowledge Graph   ← DeepTechKnowledgeGraph
└─ /design-system    08 · Component Lab     ← ComponentLab
```

### 3.2 導覽設計
- **頂部固定導覽列**：左＝DEEPSCOUT wordmark（點擊回首頁）；中＝章節分頁（桌面完整顯示、平板收合為分組下拉、手機為全屏 drawer）；右＝EN/繁中 切換（全站唯一語言開關）。
- 章節在導覽中分四組，對應案例的四個論證層：
  **Product**（Copilot）｜**Research**（Personas・Journey）｜**Strategy**（Risks・Roadmap・Experiment）｜**System**（Graph・Component Lab）
- 每個模組頁底部放「上一章 / 下一章」翻頁器，支持線性閱讀動線。
- 路由採 `BrowserRouter` + 部署層 SPA rewrite；每頁更新 `document.title` 與 meta description（雙語）。

### 3.3 模組頁版型（統一外框，內容零改動）
每頁 = `PageFrame`（章節編號 + 頁標題 + 一段 PM 導讀文案，說明「這一章回答什麼問題、如何連回 Copilot」）+ 模組本體 + 翻頁器。模組本體原樣渲染，僅由 shell 傳入 `lang`。

---

## 4. 技術架構

### 4.1 技術選型與理由
| 選擇 | 理由 |
|---|---|
| Vite + React 18 | 模組註解自述「Drop into any React 18 app」；Vite 建置快、靜態輸出直接上線 |
| react-router-dom v6 | 分頁瀏覽需真實 URL（可分享、可深連結，作品集必要） |
| react-icons（Phosphor 系 `pi`） | 使用者規範：禁用粗內建 icon，shell 層 icon 一律 react-icons 細線風格，與模組手繪 2px stroke SVG 同調 |
| **不引入** UI framework / Tailwind / i18next | 模組全部自含 CSS 與雙語 COPY dict；shell 遵循相同 idiom（CSS 變數 + COPY 物件），保持 Clean Code 的一致性原則 |
| React.lazy + Suspense | 8 個模組按路由 code-split，首頁極輕；Suspense fallback 用 DeepScout 掃描動畫語言 |

### 4.2 專案結構

```
deepscout/
├─ index.html                     # 字體 preconnect+link、meta/OG、favicon
├─ vite.config.js
├─ vercel.json                    # SPA rewrite
├─ package.json
├─ public/
│  └─ og-cover.png / favicon.svg
├─ src/
│  ├─ main.jsx                    # ReactDOM + Router + LanguageProvider
│  ├─ App.jsx                     # 路由表 + Layout + lazy 模組頁
│  ├─ styles/
│  │  └─ global.css               # reset、:root tokens（抄自 ComponentLab）、shell 專用樣式
│  ├─ i18n/
│  │  ├─ LanguageContext.jsx      # {lang, setLang} + localStorage('ds-lang')
│  │  └─ shellCopy.js             # 首頁/導覽/頁框雙語文案（沿用模組 COPY 結構）
│  ├─ layout/
│  │  ├─ SiteHeader.jsx           # wordmark + 分組導覽 + 語言切換 + 手機 drawer
│  │  ├─ SiteFooter.jsx           # 作者/角色/聲明（fictional data disclaimer）
│  │  ├─ PageFrame.jsx            # 章節編號/標題/導讀 統一外框
│  │  └─ ChapterPager.jsx         # 上一章/下一章
│  ├─ pages/
│  │  ├─ HomePage.jsx             # 敘事首頁（見 §7）
│  │  └─ chapters.js              # 章節註冊表：{path, num, title, lede, Component}
│  └─ modules/                    # ★ 8 個既有模組原檔搬入，僅做 §5 的最小注入
│     ├─ DeepScoutCopilot.jsx
│     ├─ PersonaJobsSwitcher.jsx
│     ├─ AnalystJourneyMap.jsx
│     ├─ RiskGuardrailRegister.jsx
│     ├─ PrioritizationRoadmap.jsx
│     ├─ ExperimentDesigner.jsx
│     ├─ DeepTechKnowledgeGraph.jsx
│     └─ ComponentLab.jsx
└─ EXECUTION_PLAN_V1.md
```

`chapters.js` 是唯一的章節真相來源：導覽列、首頁索引卡、翻頁器、路由表全部由它 derive——新增章節只改一處（Clean Code：single source of truth）。

---

## 5. 全域中英切換設計（對模組的唯一改動）

### 5.1 模式：controlled / uncontrolled lang prop
每個模組現況為 `const [lang, setLang] = useState("en")` + 自帶 EN/繁中 切換鈕。改法（每模組僅此一處、3–4 行）：

```jsx
// 改動前
export default function DeepScoutCopilot() {
  const [lang, setLang] = useState("en");

// 改動後
export default function DeepScoutCopilot({ lang: langProp }) {
  const [langState, setLang] = useState("en");
  const lang = langProp ?? langState;        // controlled 優先，保留獨立運作能力
  const controlled = langProp != null;
```

- 模組內建的語言切換鈕以 `{!controlled && <語言鈕/>}` 隱藏（站內由 shell 統一控制；單獨拆出模組使用時行為與現在完全相同）。
- **除此之外模組一行都不改**：COPY dict、資料、CSS、互動全部原樣。

### 5.2 Shell 層
```jsx
const LanguageContext = createContext({ lang: "en", setLang: () => {} });
```
- 初始值：`localStorage('ds-lang')` → 無則以 `navigator.language` 判斷（zh 開頭 → `zh`）→ fallback `en`。
- 切換時同步 `<html lang>`（`en` / `zh-Hant`），利於 SEO 與螢幕閱讀器。
- Shell 自身文案走 `shellCopy.js`，結構與模組 COPY dict 完全一致（`{ en: {...}, zh: {...} }`），維持全案同一 i18n idiom。

---

## 6. 設計同調性守則

### 6.1 Tokens（唯一真相 = ComponentLab）
`global.css` 的 `:root` 直接採用模組既有變數值（`--bg #0A0E14`、`--teal #34D8C4`、`--amber #F2A93C`、`--rose #E27A72`、Newsreader/Inter/JetBrains Mono、radius 6/9/14/20、duration 120/240/400ms）。Shell 不得發明新色票、新字體。

### 6.2 Icon 政策
- **嚴禁**任何 emoji / 系統內建粗 icon。
- Shell 層（導覽、首頁、翻頁器、外部連結）一律 `react-icons`，指定 **Phosphor（`react-icons/pi`）** 單一系列，線性、與模組內 2px stroke 手繪 SVG 視覺同重量。
- 模組內既有手繪 SVG（IconSource/IconCheck/IconAlert…）是設計資產，不替換。

### 6.3 圖片政策
- 全站以「暗色訊號 console」氛圍為主，**預設不依賴照片**；深度、質感由既有的 radial gradient、noise、動效承擔（快、穩、無授權風險）。
- 若首頁 hero 需要影像質感，僅允許：Unsplash 授權之抽象科技材質（電路/光纖/晶圓微距），以 `--bg` 深色疊層壓至 ≤ 20% 可見度作背景紋理，附 `loading="lazy"` 與純色 fallback。不放人物照、不放假公司 logo。

### 6.4 動效與可及性
- 沿用模組動效語彙：staggered reveal、shine sweep、fade-up；duration 用 token。
- 全站尊重 `prefers-reduced-motion`（模組已內建，shell 比照）。
- 焦點樣式沿用 `outline: 2px solid var(--teal)`；導覽 drawer 有 focus trap；`aria-current` 標記當前分頁。

---

## 7. 首頁規格（唯一新建的內容頁）

敘事流（由上而下，每節都有雙語文案）：

1. **Hero**：kicker `AI SCOUTING COPILOT` ＋ 一句話定位（serif 大標）＋ 兩顆 CTA（「進入 Live Demo」→ /copilot；「閱讀完整案例」→ 平滑捲動到章節索引）。背景延用 Copilot 的 radial gradient + 訊號脈動點。
2. **Core Loop 帶**：`輸入題目 → 掃描訊號源 → 結構化 brief → 標記不確定 → 人工驗證 → 決策` 六步橫向流程（手機直排），mono 標籤 + 細線 icon，第 5 步「人工驗證」以 amber 強調——這是本案例的立場。
3. **Persona 摘要**：三張卡（分析師＝primary、創新主管、被 scout 的新創），各一句 pain → 一句產品回應，卡片連到 /personas。
4. **North Star & Metrics 帶**：North Star（每週被改善的分析師決策數）置中，Input metrics（coverage、signal-to-noise、time-to-brief、採用率）與 Guardrail metrics（false-positive、來源時效、unverified 誠實率）分兩列，Guardrail 列用 rose/amber 語意——呼應「誠實的 AI」主軸。
5. **章節索引**：8 張章節卡（由 `chapters.js` derive），含編號、標題、一句導讀、hover 亮 teal 邊。
6. **誠實聲明帶**：本作品所有公司與數據皆為虛構、demo 為模擬串流（與模組註解一致的誠實態度，本身就是設計主張）。

---

## 8. 品質守則

- **Clean Code**：單一真相（chapters.js、tokens）；shell 元件單一職責；沿用模組既有 idiom（COPY dict、CSS 變數、類名前綴 `site-`）；不引入模組用不到的抽象。
- **RWD 斷點**：跟隨模組現況 720px 為主斷點，shell 另處理 1024px（導覽收合）與 375px（最小支援）。
- **效能**：路由級 code-split；字體 `display=swap`；首頁無大圖阻塞；目標 FCP < 1.5s（Fast 3G 模擬 < 4s）。
- **SEO / 分享**：每頁雙語 title/description、OG cover、`<html lang>` 同步、sitemap。

---

## 9. 里程碑與工作分解

| 里程碑 | 內容 | 產出 / 驗收 |
|---|---|---|
| **M0 · 腳手架**（0.5d） | Vite 專案、路由、資料夾結構、global.css tokens、字體、react-icons | `npm run dev` 起站，空殼 9 條路由可切換 |
| **M1 · App Shell**（1d） | LanguageContext、SiteHeader（含手機 drawer）、SiteFooter、PageFrame、ChapterPager、chapters.js | 語言切換持久化；導覽全斷點可用；鍵盤可完整操作 |
| **M2 · 模組串接**（1d） | 8 模組搬入 `src/modules/`、逐一注入 lang prop、隱藏內部語言鈕、掛上 lazy 路由 | 8 頁全部渲染正確；shell 切語言 8 模組同步跟隨；模組單獨引用仍自足 |
| **M3 · 首頁**（1d） | §7 六節內容、雙語文案、章節卡、動效 | 首頁完成、EN/繁中 全對齊、reduced-motion 通過 |
| **M4 · 打磨上線**（0.5d） | meta/OG/favicon、Lighthouse 修正、375–1440px 走查、Vercel 部署 | 上線 URL；Lighthouse 達標（§1.2）；全站雙語走查清單通過 |

**總計約 4 個工作天。**

## 10. 驗收清單（Definition of Done）

- [ ] 9 個路由（首頁 + 8 章）皆可直接以 URL 進入與重新整理
- [ ] 全站語言切換：一鍵切換後首頁、導覽、8 模組、meta 全部同步，重新整理後記憶
- [ ] 8 個模組的互動與視覺和串接前逐項一致（掃描、拒答、逾時、guardrail 開關、力導圖、MDE 滑桿…）
- [ ] Shell 無任何非 react-icons 的圖示；無 emoji icon
- [ ] 375 / 768 / 1024 / 1440px 四檔走查無破版；`prefers-reduced-motion` 全站生效
- [ ] Lighthouse：Perf ≥ 90、A11y ≥ 95、BP ≥ 95
- [ ] 頁腳含虛構資料聲明（EN/繁中）

## 11. 風險與對策

| 風險 | 對策 |
|---|---|
| 模組全域樣式互染（8 份 `<style>` 同時掛載） | 前綴已互斥（審計確認）；lazy 路由使同時掛載數 ≤ 2（模組 + shell）；M2 加跨頁走查項 |
| 改模組簽名破壞其獨立性 | controlled/uncontrolled 模式保證無 prop 時行為 100% 不變；M2 對每模組做「單獨渲染」煙霧測試 |
| 「5 家新創」與現況 3 家 preset 的敘述落差 | V1 採現況（3 家 + 圖譜生態系）並統一全站文案；若要補 2 家列入 V2 backlog |
| 字體 8 次 @import 影響效能 | index.html 統一 link 載入，@import 命中快取；Lighthouse 實測把關 |
| GitHub Pages 子路徑部署破壞路由 | 首選 Vercel + rewrite；若必須 Pages 則以 `base` + 404 fallback 處理 |

## 12. V2 Backlog（不在本期範圍）

補齊 2 家虛構新創 preset、Metric Tree 獨立章節、真實 LLM 後端（serverless proxy，模組註解已預留掛點）、PDF brief 匯出、站內章節間深連結（如 Risk → Copilot 對應 guardrail 的錨點跳轉）。
