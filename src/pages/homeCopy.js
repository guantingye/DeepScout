/**
 * Bilingual copy for the homepage only. Follows the same { en, zh } dict
 * idiom as every module's internal COPY object.
 */
export const HOME = {
  en: {
    heroKicker: "AI SCOUTING COPILOT",
    heroTitle: "Turn scattered signal into a brief you can defend.",
    heroBody:
      "DeepScout collapses the noise scattered across funding, patents, news, and team backgrounds into one structured, sourced, confidence-scored scouting brief — built for deep-tech and startup analysts working under deadline.",
    ctaPrimary: "Open the live demo",
    ctaSecondary: "Read the case study",
    proofStrip: "14 real deep-tech startups · every field sourced and dated · low-confidence and refusal states included",

    loopKicker: "CORE LOOP",
    loopTitle: "One loop, six moves, one non-negotiable step.",
    loopBody:
      "Every brief DeepScout produces travels the same loop. Step five is the one the product refuses to skip: a human verifies before anything becomes a decision.",
    loopSteps: [
      { n: "01", t: "Input the thesis", b: "A company, technology, or investment thesis — however fuzzy." },
      { n: "02", t: "Scan signal sources", b: "Funding, patents, news, and team data are pulled in parallel." },
      { n: "03", t: "Resolve structured brief", b: "Signals resolve into fields, each with a source and a confidence read." },
      { n: "04", t: "Flag uncertainty", b: "Anything unverified or conflicting is marked, never smoothed over." },
      { n: "05", t: "Human verifies", b: "An analyst checks the flagged fields. The loop will not proceed without it." },
      { n: "06", t: "Decision", b: "Call, monitor, or pass — the judgment stays with the analyst." },
    ],
    loopHumanTag: "Human-in-the-loop · non-negotiable",

    personaKicker: "WHO THIS SERVES",
    personaTitle: "One brief, three different readers.",
    personaBody: "Each reads the same brief for a different reason — and each shaped a specific design decision.",
    personas: [
      {
        role: "PRIMARY USER",
        name: "The analyst",
        pain: "Tab-hell, and the quiet fear of missing or misjudging a signal.",
        gain: "A defensible brief in minutes — not a day lost switching tabs.",
      },
      {
        role: "DECISION MAKER",
        name: "The innovation lead",
        pain: "Too many things that merely look interesting, with no way to rank them.",
        gain: "Signal-to-noise and a portfolio view of where attention should actually go.",
      },
      {
        role: "SUBJECT OF THE BRIEF",
        name: "The scouted startup",
        pain: "Being misjudged on data that's stale, or simply wrong.",
        gain: "Sourced, timestamped fields — a visible unverified flag instead of a false claim.",
      },
    ],
    personaCta: "See the full personas & jobs-to-be-done chapter",

    starKicker: "NORTH STAR",
    starTitle: "The number of analyst decisions improved every week —",
    starSub: "briefs that lead to a correct go / no-go call.",
    inputLabel: "INPUT METRICS",
    inputMetrics: [
      { t: "Coverage", b: "Share of scouted entities with a usable brief." },
      { t: "Signal-to-noise", b: "Confirmed signal per unit of raw source volume." },
      { t: "Time-to-brief", b: "Minutes from query to a decision-ready brief." },
      { t: "Brief adoption rate", b: "Share of briefs an analyst acts on." },
    ],
    guardLabel: "GUARDRAIL METRICS",
    guardMetrics: [
      { t: "False-positive rate", b: "Confident claims that turn out wrong." },
      { t: "Source freshness", b: "Age of the data behind each field." },
      { t: "Unverified-honesty rate", b: "Share of truly uncertain fields correctly flagged as such." },
    ],

    chaptersKicker: "THE FULL CASE STUDY",
    chaptersTitle: "Eight chapters, from product to system.",
    chaptersBody:
      "Each chapter is a working artifact, not a slide — and each one explains a decision that shows up live in the Copilot.",

    honestyKicker: "ON THE RECORD",
    honestyTitle: "The 14 companies here are real. The freshness problem is real too.",
    honestyBody:
      "Frore Systems, Ayar Labs, Proxima Fusion, and eleven others — plus everyone connected to them in the knowledge graph — are real, publicly documented startups, researched and dated as of July 2026 (full sourcing in data-sources.md). The scan itself still runs as a simulated, client-side replay; nothing here queries a live source. Two of these companies were acquired while this case study was being built, and one spent part of 2024 in judicial recovery before recovering. That's not staged drama — it's exactly why every field here carries a retrieval date instead of a promise that it's still true.",
  },
  zh: {
    heroKicker: "AI 情報偵搜副駕",
    heroTitle: "把散落的訊號，變成一份守得住的 brief。",
    heroBody:
      "DeepScout 把散落在融資、專利、新聞、團隊背景裡的雜訊，收斂成一份結構化、附來源、標好信心等級的 scouting brief，專門為在死線前趕工的深科技與新創分析師打造。",
    ctaPrimary: "開啟即時 Demo",
    ctaSecondary: "閱讀完整案例",
    proofStrip: "14 家真實深科技新創 · 每個欄位都附來源與時效戳 · 內建低信心與拒答狀態",

    loopKicker: "核心迴圈",
    loopTitle: "一個迴圈、六個動作，一步不可省略。",
    loopBody: "DeepScout 產出的每份 brief 都走這同一個迴圈，其中第五步是絕對不能省的：任何事情變成決策之前，一定要先有人驗證過。",
    loopSteps: [
      { n: "01", t: "輸入命題", b: "一家公司、一項技術，或一個投資命題——就算模糊也沒關係。" },
      { n: "02", t: "掃描訊號源", b: "融資、專利、新聞、團隊資料同時擷取。" },
      { n: "03", t: "解析結構化 brief", b: "訊號收斂成欄位，每一項都附上來源與信心判讀。" },
      { n: "04", t: "標記不確定", b: "未驗證或彼此矛盾的內容一律標出來，不會替你粉飾。" },
      { n: "05", t: "人工驗證", b: "分析師檢查被標記的欄位。這一步沒完成，迴圈就不會往下走。" },
      { n: "06", t: "決策", b: "深談、觀察，或暫緩——判斷權留在分析師手上。" },
    ],
    loopHumanTag: "這一步不能跳過",

    personaKicker: "服務對象",
    personaTitle: "同一份 brief，三種不同的讀法。",
    personaBody: "三種人讀同一份 brief，理由各不相同，每一種讀法背後都對應著一個具體的設計決策。",
    personas: [
      {
        role: "主要使用者",
        name: "分析師",
        pain: "開十幾個分頁還拼不出全貌，心裡最怕的是漏看或看錯一個訊號。",
        gain: "幾分鐘就能生出一份守得住的 brief，不用再耗一整天切換分頁。",
      },
      {
        role: "決策者",
        name: "創新主管",
        pain: "太多東西「看起來很有趣」，卻沒有一套排序的方法。",
        gain: "拿到的是訊噪比和全局視角，幫他決定注意力該花在哪。",
      },
      {
        role: "被偵搜對象",
        name: "被 scout 的新創",
        pain: "最怕被過時或根本錯誤的資料誤判。",
        gain: "拿到的是附來源、附時效戳的欄位，看得見的未驗證旗標，而不是一句空口斷言。",
      },
    ],
    personaCta: "查看完整的使用者與待辦任務章節",

    starKicker: "北極星指標",
    starTitle: "每週被改善的分析師決策數——",
    starSub: "能導向正確 go / no-go 判斷的 brief。",
    inputLabel: "INPUT 指標",
    inputMetrics: [
      { t: "覆蓋率", b: "有可用 brief 的偵搜對象佔比。" },
      { t: "訊噪比", b: "每單位原始來源量中，經確認的訊號比例。" },
      { t: "Time-to-brief", b: "從查詢到產出可決策 brief，中間花的分鐘數。" },
      { t: "Brief 採用率", b: "分析師實際據以行動的 brief 佔比。" },
    ],
    guardLabel: "GUARDRAIL 指標",
    guardMetrics: [
      { t: "誤判率（False-positive）", b: "看似有把握、結果卻是錯的斷言。" },
      { t: "來源時效", b: "每個欄位背後資料的新舊程度。" },
      { t: "未驗證誠實率", b: "真正不確定的欄位，有沒有被老實標成未驗證。" },
    ],

    chaptersKicker: "完整案例",
    chaptersTitle: "八個章節，從產品到系統。",
    chaptersBody: "每個章節都是可以操作的活文件，不是投影片，而且每一章談的決策，最後都能在 Copilot 裡找到對應。",

    honestyKicker: "誠實聲明",
    honestyTitle: "這裡的 14 家公司都是真的。資料會過期這件事，也是真的。",
    honestyBody:
      "Frore Systems、Ayar Labs、Proxima Fusion，加上另外 11 家，還有知識圖譜裡跟他們相連的每一個節點，都是真實存在、公開可查的新創，研究並標定日期於 2026 年 7 月（完整來源見 data-sources.md）。掃描過程本身仍是前端模擬重播，不會即時查詢任何來源。這份案例製作期間，其中兩家公司被收購了，還有一家在 2024 年一度進入司法重整、後來才恢復。這些不是安排好的戲碼——正因為資料會這樣過期，這裡的每個欄位才附時效戳，而不是打包票說它現在還成立。",
  },
};
