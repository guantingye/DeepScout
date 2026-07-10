import { lazy } from "react";

/**
 * Single source of truth for every chapter page. SiteHeader, HomePage's
 * chapter index, and ChapterPager all derive from this list — add a
 * chapter once, here, and it appears everywhere.
 */
export const GROUPS = {
  product: { en: "Product", zh: "產品" },
  research: { en: "Research", zh: "研究" },
  strategy: { en: "Strategy", zh: "策略" },
  system: { en: "System", zh: "系統" },
};

export const CHAPTERS = [
  {
    id: "copilot",
    path: "/copilot",
    num: "01",
    group: "product",
    navLabel: { en: "Copilot", zh: "偵搜副駕" },
    title: { en: "The Copilot", zh: "偵搜副駕" },
    lede: {
      en: "Turn a fuzzy company name into a structured, sourced, confidence-scored brief — live.",
      zh: "輸入一個模糊的公司名，馬上生出一份結構化、附來源、標好信心的 brief。",
    },
    brief: {
      en: "This is the shipped core loop: scan signals, resolve a structured brief, flag what's unverified, hand the decision to a human. Every other chapter in this case study explains a decision that shows up here.",
      zh: "這是產品已經上線的核心迴圈：掃描訊號、解析成結構化 brief、標出未驗證的部分、把決策權交還給人。這份案例其他章節談的，都是最後會落在這裡的設計決策。",
    },
    load: () => import("../modules/DeepScoutCopilot.jsx"),
  },
  {
    id: "personas",
    path: "/personas",
    num: "02",
    group: "research",
    navLabel: { en: "Personas", zh: "使用者" },
    title: { en: "Personas & Jobs to Be Done", zh: "使用者與待辦任務" },
    lede: {
      en: "Three people read the same brief differently — analyst, innovation lead, and the startup being scouted.",
      zh: "同一份 brief，分析師、創新主管、被偵搜的新創，三種人各讀出不同的重點。",
    },
    brief: {
      en: "Research personas only matter if they change what ships. Switching persona re-emphasises the same compact brief, then traces each job-to-be-done back to a design decision live in the Copilot.",
      zh: "人物誌研究如果沒有改變產品，就只是裝飾。切換 persona，同一份精簡 brief 會重新強調不同重點；每個待辦任務背後，都對得上 Copilot 裡真正上線的設計決策。",
    },
    load: () => import("../modules/PersonaJobsSwitcher.jsx"),
  },
  {
    id: "journey",
    path: "/journey",
    num: "03",
    group: "research",
    navLabel: { en: "Journey", zh: "旅程" },
    title: { en: "Analyst Journey", zh: "分析師旅程" },
    lede: {
      en: "Emotion as a signal waveform — where DeepScout closes the gap between anxious and grounded.",
      zh: "把情緒畫成一條訊號波形，看 DeepScout 在哪裡拉近了焦慮和踏實之間的落差。",
    },
    brief: {
      en: "Two overlaid curves compare the analyst's confidence across a scouting task, with and without DeepScout. The lift at Assess is deliberately modest: judgment stays human.",
      zh: "兩條疊在一起的曲線，比較分析師在偵搜任務中有沒有用 DeepScout 的信心變化。「評估」階段的提升被刻意壓低：判斷這件事，還是留給人來做。",
    },
    load: () => import("../modules/AnalystJourneyMap.jsx"),
  },
  {
    id: "risks",
    path: "/risks",
    num: "04",
    group: "strategy",
    navLabel: { en: "Risks", zh: "風險" },
    title: { en: "Risk & Guardrail Register", zh: "風險與護欄登錄" },
    lede: {
      en: "Every risk a generative feature can hide, mapped to the control that measurably reduces it.",
      zh: "生成式功能可能藏著的每一種風險，都對應一個真能量出效果的護欄。",
    },
    brief: {
      en: "Toggle guardrails on and watch each risk move from its inherent position to its residual one on a likelihood × impact matrix — controls as a visible action, not a claim.",
      zh: "打開護欄開關，看每個風險節點怎麼在「機率 × 衝擊」矩陣上，從固有位置移到殘餘位置。控制措施是看得見的動作，不是一句嘴上說說。",
    },
    load: () => import("../modules/RiskGuardrailRegister.jsx"),
  },
  {
    id: "roadmap",
    path: "/roadmap",
    num: "05",
    group: "strategy",
    navLabel: { en: "Roadmap", zh: "路徑" },
    title: { en: "Prioritization & Decision Gates", zh: "優先級與決策閘門" },
    lede: {
      en: "Priority is a lens, not a fact — the same backlog re-sorts under RICE vs. Impact/Effort.",
      zh: "優先級是一種視角，不是一個事實。同一份 backlog，換一套鏡片（RICE 或 Impact/Effort）排序就會不一樣。",
    },
    brief: {
      en: "Section A makes prioritization a defensible, lens-dependent stance. Section B stages the rollout through seven named decision gates, each tied to the evidence it depends on.",
      zh: "第一節讓優先級判斷變成一個立場，會隨鏡片切換、但站得住腳；第二節用七個具名決策閘門分階段上線，每一關都對應著它需要的證據。",
    },
    load: () => import("../modules/PrioritizationRoadmap.jsx"),
  },
  {
    id: "experiment",
    path: "/experiment",
    num: "06",
    group: "strategy",
    navLabel: { en: "Experiment", zh: "實驗" },
    title: { en: "Experiment Design", zh: "實驗設計" },
    lede: {
      en: "Proving the AI helped — and watching the ways it could quietly hurt.",
      zh: "證明 AI 真的有幫助，同時盯緊它可能悄悄造成傷害的地方。",
    },
    brief: {
      en: "An MDE slider live-computes sample size and duration; running the test plots a 95% CI effect alongside guardrail metrics that catch quiet over-trust or fabrication-acceptance.",
      zh: "拖動 MDE 滑桿，樣本數與所需天數即時算出來；跑完測試會畫出 95% 信賴區間的效果圖，同時監控會不會悄悄過度信任、或接受了捏造內容的護欄指標。",
    },
    load: () => import("../modules/ExperimentDesigner.jsx"),
  },
  {
    id: "graph",
    path: "/graph",
    num: "07",
    group: "system",
    navLabel: { en: "Graph", zh: "圖譜" },
    title: { en: "Deep-Tech Knowledge Graph", zh: "深科技知識圖譜" },
    lede: {
      en: "The scouted companies don't exist in isolation — trace the shared investor two hops away.",
      zh: "被偵搜的公司從來不是孤立存在的，往外追兩步，常常會挖到同一個投資人。",
    },
    brief: {
      en: "A hand-rolled force simulation maps companies, investors, and technologies. Pick two entities and Find Connection resolves the shortest path between them.",
      zh: "手刻的力導向模擬，呈現公司、投資人與技術之間的關聯。選兩個節點，按下 Find Connection，會解出並點亮兩者之間的最短路徑。",
    },
    load: () => import("../modules/DeepTechKnowledgeGraph.jsx"),
  },
  {
    id: "design-system",
    path: "/design-system",
    num: "08",
    group: "system",
    navLabel: { en: "System", zh: "系統" },
    title: { en: "Component Lab", zh: "元件實驗室" },
    lede: {
      en: "The design system every other chapter is built from — tokens with live-computed contrast ratios.",
      zh: "其他每一章都是從這套設計系統長出來的，對比度也是即時算給你看，不是隨口說說。",
    },
    brief: {
      en: "Colors, type, spacing, and an all-states component matrix, checked for honesty: every contrast ratio here is computed live against WCAG, not asserted.",
      zh: "色彩、字級、間距，加上涵蓋全狀態的元件矩陣，都經過誠實查核：每個對比度都是即時對照 WCAG 算出來的，不是憑空宣稱。",
    },
    load: () => import("../modules/ComponentLab.jsx"),
  },
];

export const CHAPTER_COMPONENTS = Object.fromEntries(
  CHAPTERS.map((c) => [c.id, lazy(c.load)])
);

export function chapterByPath(path) {
  return CHAPTERS.find((c) => c.path === path);
}

export function chapterIndex(id) {
  return CHAPTERS.findIndex((c) => c.id === id);
}
