import React, { useState, useEffect, useMemo } from "react";

/**
 * DeepScout — Prioritization & Decision-Gate Roadmap (portfolio artifact)
 * Self-contained. Drop into any React 18 app. No external deps.
 *
 * Section A signature: the same backlog re-sorts when you switch the scoring lens
 * (RICE ↔ Impact/Effort), and each item shows its rank in the OTHER model — making
 * "priority is a lens, not a fact" a visible, defensible PM stance.
 *
 * Section B: a staged rollout with 7 named decision gates (ties to the page's
 * "7 decision gates"), each with entry criteria, a go/hold/kill rule, and the
 * evidence it depends on — cross-referencing the Metric Tree and Risk Register.
 */

const BACKLOG = [
  { id: "portfolio", name: { en: "Portfolio prioritization view", zh: "組合優先級視圖" }, theme: { en: "BUYER", zh: "採購者" },
    desc: { en: "Rank and compare many companies at once for the innovation lead.", zh: "讓創新主管一次排序、比較多家公司。" },
    reach: 90, impactR: 2, conf: 80, effortM: 4, impactIE: 5, effortIE: 4 },
  { id: "coverage", name: { en: "Coverage-density disclosure", zh: "覆蓋密度揭露" }, theme: { en: "FAIRNESS", zh: "公平" },
    desc: { en: "Show data density; separate 'low signal' from 'low coverage'.", zh: "顯示資料密度；區分「低訊號」與「低覆蓋」。" },
    reach: 60, impactR: 2, conf: 75, effortM: 2, impactIE: 4, effortIE: 2 },
  { id: "multilingual", name: { en: "Multilingual source ingestion", zh: "多語來源攝取" }, theme: { en: "COVERAGE", zh: "覆蓋" },
    desc: { en: "Widen coverage beyond English-language sources.", zh: "把覆蓋擴大到英文以外的來源。" },
    reach: 55, impactR: 3, conf: 60, effortM: 8, impactIE: 5, effortIE: 5 },
  { id: "freshness", name: { en: "Freshness timestamps + age-decay", zh: "時效戳記 + 年齡衰減" }, theme: { en: "DATA", zh: "資料" },
    desc: { en: "Recency per field; confidence decays as data ages.", zh: "逐欄時效；信心隨資料年齡衰減。" },
    reach: 70, impactR: 1, conf: 90, effortM: 1.5, impactIE: 4, effortIE: 1, shipped: true },
  { id: "reply", name: { en: "Right-of-reply correction path", zh: "回覆更正路徑" }, theme: { en: "SUBJECT", zh: "被偵搜對象" },
    desc: { en: "Let scouted startups correct the record on their brief.", zh: "讓被偵搜的新創更正自己 brief 上的紀錄。" },
    reach: 25, impactR: 1, conf: 65, effortM: 5, impactIE: 3, effortIE: 4 },
  { id: "alerts", name: { en: "Automated re-scan & signal alerts", zh: "自動重掃與訊號提醒" }, theme: { en: "MONITORING", zh: "監測" },
    desc: { en: "Alert on funding or team changes for 'monitor' companies.", zh: "對「觀察中」公司在融資或團隊變動時提醒。" },
    reach: 65, impactR: 2, conf: 70, effortM: 3, impactIE: 4, effortIE: 3 },
];

const STAGES_B = [
  { id: "concept", name: { en: "Concept", zh: "概念" }, a: 0, b: 2 / 7 },
  { id: "pilot", name: { en: "Pilot", zh: "試點" }, a: 2 / 7, b: 4 / 7 },
  { id: "limited", name: { en: "Limited GA", zh: "限量上線" }, a: 4 / 7, b: 6 / 7 },
  { id: "ga", name: { en: "GA · Scale", zh: "正式 · 擴張" }, a: 6 / 7, b: 1 },
];

const GATES = [
  { id: "g1", stage: "concept", name: { en: "Problem validated", zh: "問題已驗證" },
    criteria: [{ en: "Analyst pain confirmed across discovery interviews", zh: "透過探索訪談確認分析師痛點" }, { en: "Opportunity brief signed off by the innovation lead", zh: "機會 brief 經創新主管簽核" }],
    rule: { en: "Go to concept build · else reframe the problem", zh: "進入概念開發 · 否則重構問題" },
    evidence: { en: "Discovery research · persona job stories", zh: "探索研究 · persona job story" } },
  { id: "g2", stage: "concept", name: { en: "Model feasibility", zh: "模型可行性" },
    criteria: [{ en: "Structured brief hits the quality bar on a gold test set", zh: "結構化 brief 在黃金測試集達品質門檻" }, { en: "Core guardrails prototyped: source-required, refusal", zh: "核心防護欄已原型：來源必填、拒答" }],
    rule: { en: "Go to pilot · else iterate model & prompts", zh: "進入試點 · 否則迭代模型與提示" },
    evidence: { en: "Offline eval · Risk Register (fabrication guardrail)", zh: "離線評估 · 風險登錄（捏造防護欄）" } },
  { id: "g3", stage: "pilot", name: { en: "Value in pilot", zh: "試點價值" },
    criteria: [{ en: "Pilot analysts hit the time-to-brief target", zh: "試點分析師達成產出 brief 時間目標" }, { en: "Brief acceptance rate above threshold", zh: "brief 採用率高於門檻" }],
    rule: { en: "Expand to limited launch · iterate · or kill", zh: "擴大至限量上線 · 迭代 · 或終止" },
    evidence: { en: "Metric tree: time-to-brief, acceptance", zh: "指標樹：產出時間、採用率" } },
  { id: "g4", stage: "pilot", name: { en: "Risk & guardrails cleared", zh: "風險與防護欄過關" },
    criteria: [{ en: "Fabrication-audit rate below threshold", zh: "捏造稽核率低於門檻" }, { en: "Privacy & redaction checks pass", zh: "隱私與遮蔽檢查通過" }],
    rule: { en: "Limited launch · else hold for guardrail work", zh: "限量上線 · 否則暫緩以補防護欄" },
    evidence: { en: "Risk Register residuals · security audit", zh: "風險登錄殘餘值 · 安全稽核" } },
  { id: "g5", stage: "limited", name: { en: "Adoption signal", zh: "採用訊號" },
    criteria: [{ en: "Weekly active analysts trending up", zh: "每週活躍分析師呈上升" }, { en: "Verify-before-decision rate stays healthy", zh: "決策前驗證率維持健康" }],
    rule: { en: "Go to GA · else diagnose adoption", zh: "進入 GA · 否則診斷採用問題" },
    evidence: { en: "Metric tree · automation-bias metric", zh: "指標樹 · 自動化偏誤指標" } },
  { id: "g6", stage: "limited", name: { en: "Reliability & cost", zh: "可靠性與成本" },
    criteria: [{ en: "Latency & uptime within SLO", zh: "延遲與可用性在 SLO 內" }, { en: "Cost-per-brief within budget", zh: "每份 brief 成本在預算內" }],
    rule: { en: "GA · else optimize before scale", zh: "GA · 否則先優化再擴張" },
    evidence: { en: "Ops metrics · cost model", zh: "維運指標 · 成本模型" } },
  { id: "g7", stage: "ga", name: { en: "Sustained value", zh: "持續價值" },
    criteria: [{ en: "North Star (decisions improved / week) trending up", zh: "北極星（每週被改善的決策數）呈上升" }, { en: "Retention holds; no rising residual risk", zh: "留存穩定；殘餘風險未上升" }],
    rule: { en: "Invest & expand · else sunset gracefully", zh: "投資並擴張 · 否則優雅退場" },
    evidence: { en: "North Star · retention · Risk Register trend", zh: "北極星 · 留存 · 風險登錄趨勢" } },
];

const COPY = {
  en: {
    module: "PRIORITIZATION & DECISION GATES",
    title: "What to build, and the gates it must pass to ship.",
    lede: "Two decisions sit behind every launch: which opportunity earns the next sprint, and what must be true before it moves stage. Switch the scoring lens to watch priority change; open a gate to see its entry criteria and go / hold / kill rule.",
    secA: "BACKLOG · SCORED",
    rice: "RICE", ie: "Impact / Effort",
    riceF: "(Reach × Impact × Confidence) ÷ Effort", ieF: "Impact ÷ Effort",
    reach: "REACH", impact: "IMPACT", conf: "CONF", effort: "EFFORT",
    score: "SCORE", other: { rice: "RICE", ie: "I/E" }, robust: "Robust bet", shipped: "Shipped in Copilot",
    quad: { quick: "Quick win", big: "Big bet", money: "Money pit", fill: "Fill-in", consider: "Consider" },
    secB: "ROLLOUT · 7 DECISION GATES",
    scrollHint: "← swipe to see all 7 gates →",
    gate: "GATE", criteriaL: "ENTRY CRITERIA", ruleL: "DECISION", evidenceL: "EVIDENCE",
    foot: "Priority is model-dependent by design; robust bets rank top-3 under both lenses. Gates cross-reference the Metric Tree and Risk Register. Freshness timestamps ranked here didn't stay a backlog item — it shipped in the Copilot.",
  },
  zh: {
    module: "優先級與決策關卡",
    title: "該做什麼，以及它得過哪些關才能出。",
    lede: "每次上線背後有兩個決策：哪個機會值得下一個 sprint，以及在進到下一階段前什麼必須成立。切換評分鏡片，看優先級如何改變；打開任一關卡，看它的 entry criteria 與 go / hold / kill 規則。",
    secA: "BACKLOG · 已評分",
    rice: "RICE", ie: "影響 / 投入",
    riceF: "（觸及 × 影響 × 信心）÷ 投入", ieF: "影響 ÷ 投入",
    reach: "觸及", impact: "影響", conf: "信心", effort: "投入",
    score: "分數", other: { rice: "RICE", ie: "影/投" }, robust: "穩健之選", shipped: "Copilot 已上線",
    quad: { quick: "速贏", big: "大注", money: "錢坑", fill: "填空", consider: "斟酌" },
    secB: "推出 · 7 道決策關卡",
    scrollHint: "← 左右滑動看完整 7 道關卡 →",
    gate: "關卡", criteriaL: "進入條件", ruleL: "決策", evidenceL: "依據",
    foot: "優先級本來就取決於用哪套模型；穩健之選在兩套鏡片下都排進前三。關卡交叉引用指標樹與風險登錄。時效戳記這項沒有一直躺在 backlog 裡——它已經做進 Copilot 了。",
  },
};

const riceOf = (b) => (b.reach * b.impactR * (b.conf / 100)) / b.effortM;
const ieOf = (b) => b.impactIE / b.effortIE;
const quadOf = (b) => {
  const hi = b.impactIE >= 4, lo = b.impactIE <= 2, effHi = b.effortIE >= 4, effLo = b.effortIE <= 2;
  if (hi && effLo) return "quick";
  if (hi && effHi) return "big";
  if (lo && effHi) return "money";
  if (b.impactIE <= 3 && effLo) return "fill";
  return "consider";
};

export default function PrioritizationRoadmap({ lang: langProp } = {}) {
  const [langState, setLang] = useState("en");
  const lang = langProp ?? langState;
  const controlled = langProp != null;
  const [model, setModel] = useState("rice");
  const [gate, setGate] = useState("g2");
  const [reduced, setReduced] = useState(false);
  const t = COPY[lang];
  const l = (v) => (v && typeof v === "object" ? v[lang] : v);

  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    const set = () => setReduced(m.matches);
    set();
    m.addEventListener?.("change", set);
    return () => m.removeEventListener?.("change", set);
  }, []);

  const ranks = useMemo(() => {
    const scored = BACKLOG.map((b) => ({ ...b, rice: riceOf(b), ie: ieOf(b), quad: quadOf(b) }));
    const byRice = [...scored].sort((a, b) => b.rice - a.rice);
    const byIe = [...scored].sort((a, b) => b.ie - a.ie);
    const riceRank = {}, ieRank = {};
    byRice.forEach((b, i) => (riceRank[b.id] = i + 1));
    byIe.forEach((b, i) => (ieRank[b.id] = i + 1));
    return { byRice, byIe, riceRank, ieRank };
  }, []);

  const active = model === "rice" ? ranks.byRice : ranks.byIe;
  const g = GATES.find((x) => x.id === gate);
  const gStage = STAGES_B.find((s) => s.id === g.stage);

  return (
    <div className="pr-root" data-reduced={reduced ? "1" : "0"}>
      <style>{CSS}</style>

      <header className="pr-head">
        <div className="pr-brand">
          <span className="pr-dot" aria-hidden="true" />
          <span className="pr-wm">DEEPSCOUT</span>
          <span className="pr-mod">{t.module}</span>
        </div>
        {!controlled && (
          <div className="pr-lang" role="group" aria-label="Language">
            <button className={"pr-lang-b" + (lang === "en" ? " on" : "")} onClick={() => setLang("en")} aria-pressed={lang === "en"}>EN</button>
            <button className={"pr-lang-b" + (lang === "zh" ? " on" : "")} onClick={() => setLang("zh")} aria-pressed={lang === "zh"}>繁中</button>
          </div>
        )}
      </header>

      <div className="pr-intro">
        <h2 className="pr-title">{t.title}</h2>
        <p className="pr-lede">{t.lede}</p>
      </div>

      {/* Section A: prioritization */}
      <section className="pr-sec">
        <div className="pr-sec-head">
          <span className="pr-sec-l">{t.secA}</span>
          <div className="pr-toggle" role="group" aria-label="Scoring model">
            <button className={"pr-toggle-b" + (model === "rice" ? " on" : "")} onClick={() => setModel("rice")} aria-pressed={model === "rice"}>{t.rice}</button>
            <button className={"pr-toggle-b" + (model === "ie" ? " on" : "")} onClick={() => setModel("ie")} aria-pressed={model === "ie"}>{t.ie}</button>
          </div>
        </div>
        <div className="pr-formula">{model === "rice" ? t.riceF : t.ieF}</div>

        <ol className="pr-list" key={model}>
          {active.map((b, i) => {
            const robust = ranks.riceRank[b.id] <= 3 && ranks.ieRank[b.id] <= 3;
            const otherRank = model === "rice" ? ranks.ieRank[b.id] : ranks.riceRank[b.id];
            const otherLbl = model === "rice" ? t.other.ie : t.other.rice;
            return (
              <li key={b.id} className="pr-item" style={{ animationDelay: reduced ? "0s" : i * 0.05 + "s" }}>
                <span className="pr-rank">{i + 1}</span>
                <div className="pr-item-main">
                  <div className="pr-item-top">
                    <span className="pr-item-name">{l(b.name)}</span>
                    <span className="pr-theme">{l(b.theme)}</span>
                    {robust && <span className="pr-robust">● {t.robust}</span>}
                    {b.shipped && <span className="pr-shipped">● {t.shipped}</span>}
                  </div>
                  <p className="pr-item-desc">{l(b.desc)}</p>
                </div>

                <div className="pr-break">
                  {model === "rice" ? (
                    <>
                      <span className="pr-b"><i>{t.reach}</i>{b.reach}</span>
                      <span className="pr-b"><i>{t.impact}</i>{b.impactR}</span>
                      <span className="pr-b"><i>{t.conf}</i>{b.conf}%</span>
                      <span className="pr-b"><i>{t.effort}</i>{b.effortM}m</span>
                    </>
                  ) : (
                    <>
                      <span className="pr-b"><i>{t.impact}</i>{b.impactIE}/5</span>
                      <span className="pr-b"><i>{t.effort}</i>{b.effortIE}/5</span>
                      <span className={"pr-quad q-" + b.quad}>{t.quad[b.quad]}</span>
                    </>
                  )}
                </div>

                <div className="pr-score">
                  <span className="pr-score-n">{model === "rice" ? Math.round(b.rice) : b.ie.toFixed(1)}</span>
                  <span className="pr-score-o">{otherLbl} #{otherRank}</span>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      {/* Section B: roadmap gates */}
      <section className="pr-sec pr-sec-b">
        <div className="pr-sec-head"><span className="pr-sec-l">{t.secB}</span></div>

        <div className="pr-track-wrap">
          <div className="pr-track">
            <div className="pr-stages-b" aria-hidden="true">
              {STAGES_B.map((s) => (
                <div key={s.id} className="pr-stage-b" style={{ left: s.a * 100 + "%", width: (s.b - s.a) * 100 + "%" }}>
                  <span className="pr-stage-b-l">{l(s.name)}</span>
                </div>
              ))}
            </div>
            <div className="pr-line" aria-hidden="true" />
            {GATES.map((x, i) => (
              <button key={x.id} className={"pr-gate" + (gate === x.id ? " on" : "")} style={{ left: ((i + 0.5) / 7) * 100 + "%" }}
                onClick={() => setGate(x.id)} aria-pressed={gate === x.id} aria-label={"Gate " + (i + 1) + ": " + l(x.name)}>
                <span className="pr-gate-mark" aria-hidden="true" />
                <span className="pr-gate-id">G{i + 1}</span>
              </button>
            ))}
          </div>
        </div>
        <p className="pr-scroll-hint" aria-hidden="true">{t.scrollHint}</p>

        <div className="pr-gate-detail" key={g.id}>
          <div className="pr-gate-tags">
            <span className="pr-gate-stage">{l(gStage.name)}</span>
            <span className="pr-gate-num">{t.gate} G{GATES.findIndex((x) => x.id === g.id) + 1}</span>
          </div>
          <h3 className="pr-gate-name">{l(g.name)}</h3>

          <div className="pr-gate-grid">
            <div className="pr-gate-crit">
              <div className="pr-gd-l">{t.criteriaL}</div>
              <ul>
                {g.criteria.map((c, i) => (
                  <li key={i}><span className="pr-check" aria-hidden="true">✓</span>{l(c)}</li>
                ))}
              </ul>
            </div>
            <div className="pr-gate-side">
              <div className="pr-gd-block">
                <div className="pr-gd-l">{t.ruleL}</div>
                <p className="pr-rule">{l(g.rule)}</p>
              </div>
              <div className="pr-gd-block">
                <div className="pr-gd-l">{t.evidenceL}</div>
                <p className="pr-evidence">{l(g.evidence)}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <p className="pr-foot">{t.foot}</p>
    </div>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;1,6..72,400&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&display=swap');

.pr-root{
  --bg:#0A0E14; --panel:#10151F; --panel-2:#141B28;
  --line:rgba(255,255,255,.07); --line-2:rgba(255,255,255,.12);
  --ink:#E9EEF6; --ink-2:#9BA9BC; --ink-3:#66748A;
  --teal:#34D8C4; --teal-soft:rgba(52,216,196,.12);
  --amber:#F2A93C; --amber-soft:rgba(242,169,60,.12);
  --rose:#E27A72; --rose-soft:rgba(226,122,114,.12);
  --serif:'Newsreader','Noto Serif TC',Georgia,'Times New Roman',serif;
  --sans:'Inter','PingFang TC','Noto Sans TC',system-ui,-apple-system,'Segoe UI',sans-serif;
  --mono:'JetBrains Mono',ui-monospace,'SFMono-Regular',Menlo,monospace;
  --r:14px; --r-sm:9px;
  max-width:980px; margin:0 auto; color:var(--ink); font-family:var(--sans);
  background:radial-gradient(120% 90% at 82% -10%, #141b2a 0%, var(--bg) 56%);
  border:1px solid var(--line-2); border-radius:20px; overflow:hidden;
  box-shadow:0 24px 70px -30px rgba(0,0,0,.8);
}
.pr-root *{box-sizing:border-box;}
.pr-root button{font-family:var(--mono); cursor:pointer; border:none; background:none; color:inherit;}
.pr-root :focus-visible{outline:2px solid var(--teal); outline-offset:2px; border-radius:6px;}
.pr-root ol,.pr-root ul{margin:0; padding:0; list-style:none;}

.pr-head{display:flex; align-items:center; justify-content:space-between; gap:16px; padding:16px 22px; border-bottom:1px solid var(--line); flex-wrap:wrap;}
.pr-brand{display:flex; align-items:center; gap:12px; flex-wrap:wrap;}
.pr-dot{width:9px; height:9px; border-radius:50%; background:var(--amber); box-shadow:0 0 0 4px var(--amber-soft); animation:prPulse 2.4s ease-in-out infinite;}
.pr-wm{font-family:var(--mono); font-weight:600; letter-spacing:.22em; font-size:14px;}
.pr-mod{font-family:var(--mono); font-size:10.5px; letter-spacing:.2em; color:var(--ink-3);}
.pr-lang{display:flex; border:1px solid var(--line-2); border-radius:20px; overflow:hidden;}
.pr-lang-b{padding:5px 11px; font-size:11px; letter-spacing:.08em; color:var(--ink-2);}
.pr-lang-b.on{background:var(--teal-soft); color:var(--teal);}

.pr-intro{padding:24px 22px 6px;}
.pr-title{font-family:var(--serif); font-weight:500; font-size:27px; line-height:1.15; margin:0 0 12px; max-width:26ch;}
.pr-lede{color:var(--ink-2); font-size:14.5px; line-height:1.62; margin:0; max-width:72ch;}

.pr-sec{padding:20px 22px 4px;}
.pr-sec-b{padding-top:10px;}
.pr-sec-head{display:flex; align-items:center; justify-content:space-between; gap:14px; margin-bottom:8px; flex-wrap:wrap;}
.pr-sec-l{font-family:var(--mono); font-size:10.5px; letter-spacing:.2em; color:var(--amber); text-transform:uppercase;}
.pr-toggle{display:flex; border:1px solid var(--line-2); border-radius:22px; overflow:hidden;}
.pr-toggle-b{padding:7px 15px; font-size:11px; letter-spacing:.06em; color:var(--ink-2); transition:all .16s ease;}
.pr-toggle-b.on{background:var(--teal-soft); color:var(--teal);}
.pr-formula{font-family:var(--mono); font-size:11px; letter-spacing:.04em; color:var(--ink-3); margin-bottom:14px;}

.pr-list{display:flex; flex-direction:column; gap:8px;}
.pr-item{display:grid; grid-template-columns:34px 1fr auto auto; gap:16px; align-items:center;
  background:var(--panel); border:1px solid var(--line-2); border-radius:var(--r); padding:14px 16px;
  animation:prRise .32s ease both;}
.pr-rank{font-family:var(--serif); font-weight:500; font-size:22px; color:var(--ink-3); text-align:center;}
.pr-item:first-child .pr-rank{color:var(--teal);}
.pr-item-main{min-width:0;}
.pr-item-top{display:flex; align-items:center; gap:10px; flex-wrap:wrap; margin-bottom:4px;}
.pr-item-name{font-family:var(--sans); font-size:14.5px; font-weight:500; color:var(--ink);}
.pr-theme{font-family:var(--mono); font-size:8.5px; letter-spacing:.12em; color:var(--ink-3); border:1px solid var(--line-2); border-radius:20px; padding:2px 8px;}
.pr-robust{font-family:var(--mono); font-size:8.5px; letter-spacing:.08em; color:var(--teal); background:var(--teal-soft); border-radius:20px; padding:2px 9px;}
.pr-shipped{font-family:var(--mono); font-size:8.5px; letter-spacing:.08em; color:var(--teal); background:var(--teal-soft); border-radius:20px; padding:2px 9px;}
.pr-item-desc{margin:0; font-size:12.5px; line-height:1.45; color:var(--ink-3);}

.pr-break{display:flex; align-items:center; gap:7px;}
.pr-b{display:flex; flex-direction:column; gap:2px; align-items:center; min-width:44px; padding:6px 8px; border-radius:var(--r-sm); background:var(--panel-2); border:1px solid var(--line);}
.pr-b i{font-family:var(--mono); font-size:8px; letter-spacing:.1em; color:var(--ink-3); font-style:normal;}
.pr-b{font-family:var(--mono); font-size:12.5px; color:var(--ink);}
.pr-quad{font-family:var(--mono); font-size:9.5px; letter-spacing:.06em; padding:6px 10px; border-radius:20px; white-space:nowrap;}
.pr-quad.q-quick{color:var(--teal); background:var(--teal-soft);}
.pr-quad.q-big{color:var(--amber); background:var(--amber-soft);}
.pr-quad.q-money{color:var(--rose); background:var(--rose-soft);}
.pr-quad.q-fill{color:var(--ink-2); background:var(--panel-2); border:1px solid var(--line-2);}
.pr-quad.q-consider{color:var(--ink-3); background:var(--panel-2); border:1px solid var(--line-2);}

.pr-score{display:flex; flex-direction:column; align-items:flex-end; gap:3px; min-width:70px;}
.pr-score-n{font-family:var(--serif); font-weight:500; font-size:26px; line-height:1; color:var(--ink);}
.pr-item:first-child .pr-score-n{color:var(--teal);}
.pr-score-o{font-family:var(--mono); font-size:9px; letter-spacing:.08em; color:var(--ink-3);}

/* roadmap track */
.pr-track-wrap{overflow-x:auto; padding:26px 0 8px; -webkit-overflow-scrolling:touch;}
.pr-scroll-hint{display:none; font-family:var(--mono); font-size:10px; letter-spacing:.06em; color:var(--ink-3); text-align:center; margin:-6px 0 6px;}
.pr-track{position:relative; min-width:680px; height:104px; margin:0 8px;}
.pr-stages-b{position:absolute; top:0; left:0; right:0; height:24px;}
.pr-stage-b{position:absolute; top:0; height:24px; display:flex; align-items:center; justify-content:center;
  border-left:1px solid var(--line); }
.pr-stage-b:first-child{border-left:none;}
.pr-stage-b-l{font-family:var(--mono); font-size:10px; letter-spacing:.14em; color:var(--ink-2); text-transform:uppercase;}
.pr-line{position:absolute; top:60px; left:2%; right:2%; height:2px;
  background:linear-gradient(90deg, var(--teal), var(--amber));}
.pr-gate{position:absolute; top:47px; transform:translateX(-50%); display:flex; flex-direction:column; align-items:center; gap:9px;}
@media (pointer: coarse){
  .pr-gate{padding:11px 16px; top:36px;}
}
.pr-gate-mark{width:15px; height:15px; background:var(--panel); border:2px solid var(--ink-3); transform:rotate(45deg);
  transition:border-color .18s ease, background .18s ease, box-shadow .18s ease;}
.pr-gate:hover .pr-gate-mark{border-color:var(--teal);}
.pr-gate.on .pr-gate-mark{border-color:var(--teal); background:var(--teal); box-shadow:0 0 0 4px var(--teal-soft);}
.pr-gate-id{font-family:var(--mono); font-size:10px; letter-spacing:.08em; color:var(--ink-3);}
.pr-gate.on .pr-gate-id{color:var(--teal);}

.pr-gate-detail{padding:6px 22px 4px; animation:prFade .3s ease both;}
.pr-gate-tags{display:flex; align-items:center; gap:10px; margin-bottom:8px;}
.pr-gate-stage{font-family:var(--mono); font-size:9.5px; letter-spacing:.14em; color:var(--teal); background:var(--teal-soft); border-radius:20px; padding:4px 11px; text-transform:uppercase;}
.pr-gate-num{font-family:var(--mono); font-size:9.5px; letter-spacing:.12em; color:var(--ink-3);}
.pr-gate-name{font-family:var(--serif); font-weight:500; font-size:23px; line-height:1.2; margin:0 0 16px;}
.pr-gate-grid{display:grid; grid-template-columns:1.2fr 1fr; gap:16px;}
.pr-gd-l{font-family:var(--mono); font-size:9.5px; letter-spacing:.16em; color:var(--amber); text-transform:uppercase; margin-bottom:9px;}
.pr-gate-crit ul{display:flex; flex-direction:column; gap:9px;}
.pr-gate-crit li{display:flex; align-items:flex-start; gap:10px; font-size:13.5px; line-height:1.45; color:var(--ink);}
.pr-check{color:var(--teal); font-size:12px; margin-top:1px; flex-shrink:0;}
.pr-gate-side{display:flex; flex-direction:column; gap:14px;}
.pr-gd-block{background:var(--panel); border:1px solid var(--line-2); border-radius:var(--r-sm); padding:13px 15px;}
.pr-rule{margin:0; font-size:13.5px; line-height:1.5; color:var(--ink); font-weight:500;}
.pr-evidence{margin:0; font-family:var(--mono); font-size:11.5px; letter-spacing:.02em; line-height:1.5; color:var(--ink-2);}

.pr-foot{margin:0; padding:18px 22px 24px; font-family:var(--mono); font-size:10.5px; letter-spacing:.03em; color:var(--ink-3); line-height:1.5;}

@keyframes prPulse{0%,100%{box-shadow:0 0 0 4px var(--amber-soft);} 50%{box-shadow:0 0 0 7px rgba(242,169,60,.05);}}
@keyframes prRise{from{opacity:0; transform:translateY(7px);} to{opacity:1; transform:translateY(0);}}
@keyframes prFade{from{opacity:0; transform:translateY(6px);} to{opacity:1; transform:translateY(0);}}

@media (max-width:780px){
  .pr-title{font-size:22px;}
  .pr-item{grid-template-columns:30px 1fr; gap:10px 12px;}
  .pr-break{grid-column:1 / -1; flex-wrap:wrap;}
  .pr-score{grid-column:1 / -1; flex-direction:row; align-items:baseline; justify-content:space-between; min-width:0;}
  .pr-gate-grid{grid-template-columns:1fr;}
  .pr-track-wrap{
    mask-image:linear-gradient(to right, transparent, black 18px, black calc(100% - 18px), transparent);
    -webkit-mask-image:linear-gradient(to right, transparent, black 18px, black calc(100% - 18px), transparent);
  }
  .pr-scroll-hint{display:block;}
}

.pr-root[data-reduced="1"] .pr-dot{animation:none;}
.pr-root[data-reduced="1"] .pr-item,
.pr-root[data-reduced="1"] .pr-gate-detail{animation:none; opacity:1; transform:none;}
`;
