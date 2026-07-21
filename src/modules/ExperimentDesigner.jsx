import React, { useState, useEffect, useMemo } from "react";

/**
 * DeepScout — Experiment / A-B Test Designer (portfolio artifact)
 * Self-contained. Drop into any React 18 app. No external deps.
 *
 * Frames the AI-safety of an experiment: a primary metric proves the win, while
 * guardrail metrics watch the failure modes a generative feature can hide —
 * decision-quality drop, over-trust, fabrication-acceptance (tied to the Risk Register).
 *
 * Signature 1: MDE slider live-computes sample size per arm + duration (2-sample power).
 * Signature 2: Run → SVG point+95%CI effect plot, guardrail check, nuanced verdict.
 */

/* fixed design assumptions (illustrative) */
const BASE_MIN = 42;      // baseline time-to-brief (minutes)
const SD_MIN = 12;        // std dev (minutes)
const Z_A = 1.96;         // alpha 0.05 two-sided
const Z_B = 0.84;         // power 0.80
const THRU = 20;          // briefs/week available to the experiment
const K = 2 * Math.pow(Z_A + Z_B, 2); // 15.68

/* simulated realized outcome (deterministic) */
const RESULT = {
  a: { mean: 42, ci: [39, 45] },
  b: { mean: 26, ci: [23.5, 28.5] },
  effect: -16, effectCi: [-19, -13], p: "< 0.01",
};
const GUARDS = [
  { id: "quality", base: 88, obs: 90, margin: 3, dir: "drop", unit: "%" },
  { id: "overtrust", base: 6, obs: 9, margin: 5, dir: "rise", unit: "%" },
  { id: "fabricate", base: 3, obs: 3.5, margin: 1, dir: "rise", unit: "%" },
];

const COPY = {
  en: {
    module: "EXPERIMENT DESIGN",
    title: "Prove the AI helped — and guard the ways it could quietly hurt.",
    lede: "Speed is easy to celebrate and easy to fake. This experiment tests whether DeepScout's AI-drafted brief actually helps analysts — with guardrail metrics watching the failure modes a generative feature can hide: lower decision quality, and quiet over-trust.",
    hypL: "HYPOTHESIS", ifL: "IF", thenL: "THEN", becL: "BECAUSE", withoutL: "WITHOUT",
    hypIf: "we give analysts an AI-drafted, sourced, flag-marked brief",
    hypThen: "time-to-defensible-brief drops",
    hypBec: "structure and sourcing remove manual assembly",
    hypWithout: "reducing decision quality or increasing over-trust",
    varL: "VARIANTS",
    vA: "Control (A)", vAd: "Current manual workflow — the analyst researches and writes the brief.",
    vB: "Treatment (B)", vBd: "DeepScout AI-drafted structured brief with sources and UNVERIFIED flags.",
    metL: "METRICS",
    primaryL: "PRIMARY", primaryN: "Time-to-defensible-brief", lower: "lower is better",
    guardL: "GUARDRAILS · must not regress",
    gName: { quality: "Brief acceptance rate", overtrust: "Over-trust rate (unreviewed unverified fields)", fabricate: "Fabrication-acceptance rate" },
    gDir: { drop: "must not drop", rise: "must not rise" },
    aiNote: "The guardrails are the AI-safety of the test: a generative feature can win on speed while raising over-trust or letting unverified facts through. Tied to the Risk Register.",
    sizeL: "SAMPLE SIZE",
    assume: "ASSUMPTIONS", baseA: "Baseline", sd: "Std dev", alpha: "α", power: "Power", thru: "Throughput", perWk: "/wk",
    mdeL: "Minimum detectable effect",
    perArm: "per arm", total: "total", dur: "est. duration", wk: "wk",
    runL: "Run experiment (simulated)", replayL: "Replay",
    resL: "RESULT · primary metric", ctrl: "Control", treat: "Treatment", minU: "min",
    effectL: "Effect", ci95: "95% CI",
    guardResL: "GUARDRAIL CHECK", within: "within margin", watch: "watch", breach: "breach", marginW: "margin",
    verdictL: "DECISION", verdict: "Ship · with monitoring",
    verdictBody: "Primary improved significantly and quality held. Over-trust rose slightly but stayed within margin — ship, and keep the automation-bias guardrail on watch.",
    foot: "Effect and guardrail figures are illustrative. Decision rule: ship only if the primary wins AND every guardrail holds.",
  },
  zh: {
    module: "實驗設計",
    title: "檢驗 AI 是否有效，也留意它可能帶來的風險。",
    lede: "速度容易慶祝、也容易造假。這個實驗要檢驗 DeepScout 的 AI 起草 brief 是不是真的幫到了分析師，同時用 guardrail 指標盯住生成式功能可能藏起來的失效：決策品質下降，還有悄悄發生的 over-trust。",
    hypL: "假說", ifL: "若", thenL: "則", becL: "因為", withoutL: "且不",
    hypIf: "給分析師一份 AI 起草、附來源、標記旗標的 brief",
    hypThen: "產出可守 brief 的時間會下降",
    hypBec: "結構與來源省去了手動拼裝",
    hypWithout: "降低決策品質或提高 over-trust",
    varL: "變體",
    vA: "對照組 (A)", vAd: "現行手動流程——分析師自行研究並撰寫 brief。",
    vB: "實驗組 (B)", vBd: "DeepScout AI 起草的結構化 brief，附來源與未驗證旗標。",
    metL: "指標",
    primaryL: "主要指標", primaryN: "產出可守 brief 的時間", lower: "越低越好",
    guardL: "防護欄指標 · 不得退步",
    gName: { quality: "brief 採用率", overtrust: "over-trust 率（未檢視的未驗證欄位）", fabricate: "捏造採納率" },
    gDir: { drop: "不得下降", rise: "不得上升" },
    aiNote: "guardrail 就是這個實驗的「AI 安全」：生成式功能可能贏了速度，卻拉高 over-trust 或讓未驗證事實混入。扣回風險登錄。",
    sizeL: "樣本量",
    assume: "假設", baseA: "基準", sd: "標準差", alpha: "α", power: "檢定力", thru: "產能", perWk: "/週",
    mdeL: "最小可偵測效果",
    perArm: "每組", total: "總計", dur: "預估時程", wk: "週",
    runL: "執行實驗（模擬）", replayL: "重播",
    resL: "模擬結果 · 主要指標", ctrl: "對照組", treat: "實驗組", minU: "分",
    effectL: "效果", ci95: "95% 信賴區間",
    guardResL: "防護欄檢查", within: "在容許範圍內", watch: "留意", breach: "越界", marginW: "容許",
    verdictL: "示意決策", verdict: "可進入下一階段 · 持續監測",
    verdictBody: "在這組模擬數據中，主要指標改善，品質指標維持；過度信任率略升，但仍在設定的容許範圍內。依這套判斷規則，可進入下一階段並持續監測自動化偏誤。",
    foot: "效果與 guardrail 數字為示意。上線的規則很單純：主要指標要贏，而且每道防護欄都得守住，兩個條件缺一不可。",
  },
};

const sampleN = (mdePct) => {
  const delta = (mdePct / 100) * BASE_MIN;
  return Math.ceil((K * SD_MIN * SD_MIN) / (delta * delta));
};

/* CI plot geometry */
const W = 1000, H = 150, PADL = 46, PADR = 40;
const XMIN = 15, XMAX = 50, PW = W - PADL - PADR;
const xF = (v) => PADL + ((v - XMIN) / (XMAX - XMIN)) * PW;

export default function ExperimentDesigner({ lang: langProp } = {}) {
  const [langState, setLang] = useState("en");
  const lang = langProp ?? langState;
  const controlled = langProp != null;
  const [mde, setMde] = useState(20);
  const [ran, setRan] = useState(false);
  const [runKey, setRunKey] = useState(0);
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

  const n = useMemo(() => sampleN(mde), [mde]);
  const weeks = Math.ceil((2 * n) / THRU);

  const guardStatus = (g) => {
    const change = g.dir === "rise" ? g.obs - g.base : g.base - g.obs;
    if (change > g.margin) return "breach";
    if (change > g.margin * 0.5) return "watch";
    return "within";
  };

  return (
    <div className="ex-root" data-reduced={reduced ? "1" : "0"}>
      <style>{CSS}</style>

      <header className="ex-head">
        <div className="ex-brand">
          <span className="ex-dot" aria-hidden="true" />
          <span className="ex-wm">DEEPSCOUT</span>
          <span className="ex-mod">{t.module}</span>
        </div>
        {!controlled && (
          <div className="ex-lang" role="group" aria-label="Language">
            <button className={"ex-lang-b" + (lang === "en" ? " on" : "")} onClick={() => setLang("en")} aria-pressed={lang === "en"}>EN</button>
            <button className={"ex-lang-b" + (lang === "zh" ? " on" : "")} onClick={() => setLang("zh")} aria-pressed={lang === "zh"}>繁中</button>
          </div>
        )}
      </header>

      <div className="ex-intro">
        <h2 className="ex-title">{t.title}</h2>
        <p className="ex-lede">{t.lede}</p>
      </div>

      {/* hypothesis */}
      <div className="ex-hyp">
        <span className="ex-eyebrow">{t.hypL}</span>
        <p className="ex-hyp-p">
          <span className="ex-cl">{t.ifL}</span> {t.hypIf}{" "}
          <span className="ex-cl ex-cl-then">{t.thenL}</span> {t.hypThen}{" "}
          <span className="ex-cl ex-cl-bec">{t.becL}</span> {t.hypBec}{" "}
          <span className="ex-cl ex-cl-wo">{t.withoutL}</span> {t.hypWithout}.
        </p>
      </div>

      {/* variants */}
      <div className="ex-sec">
        <span className="ex-eyebrow">{t.varL}</span>
        <div className="ex-vars">
          <div className="ex-var ctrl"><div className="ex-var-t">{t.vA}</div><p>{l({ en: COPY.en.vAd, zh: COPY.zh.vAd })}</p></div>
          <div className="ex-var treat"><div className="ex-var-t">{t.vB}</div><p>{l({ en: COPY.en.vBd, zh: COPY.zh.vBd })}</p></div>
        </div>
      </div>

      {/* metrics */}
      <div className="ex-sec">
        <span className="ex-eyebrow">{t.metL}</span>
        <div className="ex-primary">
          <div className="ex-primary-l">{t.primaryL}</div>
          <div className="ex-primary-main"><span className="ex-primary-n">{t.primaryN}</span><span className="ex-dirn">↓ {t.lower}</span></div>
        </div>
        <div className="ex-guard-l">{t.guardL}</div>
        <div className="ex-guards">
          {GUARDS.map((g) => (
            <div key={g.id} className="ex-guard">
              <span className="ex-guard-n">{t.gName[g.id]}</span>
              <span className="ex-guard-d">{g.dir === "rise" ? "↑" : "↓"} {t.gDir[g.dir]}</span>
            </div>
          ))}
        </div>
        <p className="ex-ai-note">{t.aiNote}</p>
      </div>

      {/* sample size */}
      <div className="ex-sec">
        <span className="ex-eyebrow">{t.sizeL}</span>
        <div className="ex-assume">
          <span className="ex-assume-l">{t.assume}</span>
          <span className="ex-chip"><i>{t.baseA}</i>{BASE_MIN} {t.minU}</span>
          <span className="ex-chip"><i>{t.sd}</i>{SD_MIN} {t.minU}</span>
          <span className="ex-chip"><i>{t.alpha}</i>0.05</span>
          <span className="ex-chip"><i>{t.power}</i>80%</span>
          <span className="ex-chip"><i>{t.thru}</i>{THRU}{t.perWk}</span>
        </div>

        <div className="ex-mde">
          <div className="ex-mde-top">
            <label htmlFor="ex-mde-r" className="ex-mde-l">{t.mdeL}</label>
            <span className="ex-mde-v">{mde}%</span>
          </div>
          <input id="ex-mde-r" className="ex-range" type="range" min="5" max="40" step="5" value={mde}
            onChange={(e) => setMde(Number(e.target.value))}
            aria-valuetext={mde + "% minimum detectable effect"} />
        </div>

        <div className="ex-size-out">
          <div className="ex-so"><span className="ex-so-n">{n}</span><span className="ex-so-l">{t.perArm}</span></div>
          <div className="ex-so"><span className="ex-so-n">{n * 2}</span><span className="ex-so-l">{t.total}</span></div>
          <div className="ex-so"><span className="ex-so-n">{weeks} {t.wk}</span><span className="ex-so-l">{t.dur}</span></div>
        </div>
      </div>

      {/* run + results */}
      <div className="ex-sec ex-run-sec">
        {!ran ? (
          <button className="ex-run" onClick={() => { setRan(true); setRunKey((k) => k + 1); }}>▸ {t.runL}</button>
        ) : (
          <div className="ex-results" key={runKey}>
            <div className="ex-res-head">
              <span className="ex-eyebrow">{t.resL}</span>
              <button className="ex-replay" onClick={() => setRunKey((k) => k + 1)}>↻ {t.replayL}</button>
            </div>

            <div className="ex-legend">
              <span className="ex-lg"><i className="ex-lg-d ctrl" />{t.ctrl}</span>
              <span className="ex-lg"><i className="ex-lg-d treat" />{t.treat}</span>
            </div>

            <svg viewBox={"0 0 " + W + " " + H} className="ex-plot" preserveAspectRatio="xMidYMid meet" role="img"
              aria-label="Point estimates with 95% confidence intervals: control 42 minutes, treatment 26 minutes">
              {[20, 30, 40, 50].map((tick) => (
                <g key={tick}>
                  <line x1={xF(tick)} y1={28} x2={xF(tick)} y2={118} className="ex-tick" />
                  <text x={xF(tick)} y={134} className="ex-tick-l" textAnchor="middle">{tick}</text>
                </g>
              ))}
              {/* control row */}
              <text x={22} y={52} className="ex-row-l">A</text>
              <line x1={xF(RESULT.a.ci[0])} y1={48} x2={xF(RESULT.a.ci[1])} y2={48} className="ex-ci ctrl" />
              <line x1={xF(RESULT.a.ci[0])} y1={42} x2={xF(RESULT.a.ci[0])} y2={54} className="ex-cap ctrl" />
              <line x1={xF(RESULT.a.ci[1])} y1={42} x2={xF(RESULT.a.ci[1])} y2={54} className="ex-cap ctrl" />
              <circle cx={xF(RESULT.a.mean)} cy={48} r={6} className="ex-pt ctrl" />
              {/* treatment row */}
              <text x={22} y={98} className="ex-row-l">B</text>
              <line x1={xF(RESULT.b.ci[0])} y1={94} x2={xF(RESULT.b.ci[1])} y2={94} className="ex-ci treat" />
              <line x1={xF(RESULT.b.ci[0])} y1={88} x2={xF(RESULT.b.ci[0])} y2={100} className="ex-cap treat" />
              <line x1={xF(RESULT.b.ci[1])} y1={88} x2={xF(RESULT.b.ci[1])} y2={100} className="ex-cap treat" />
              <circle cx={xF(RESULT.b.mean)} cy={94} r={6} className="ex-pt treat" />
              <text x={W - PADR} y={134} className="ex-tick-l" textAnchor="end">{t.minU}</text>
            </svg>

            <div className="ex-effect">
              <span className="ex-effect-l">{t.effectL}</span>
              <span className="ex-effect-n">{RESULT.effect} {t.minU}</span>
              <span className="ex-effect-ci">{t.ci95} {RESULT.effectCi[0]} … {RESULT.effectCi[1]} · p {RESULT.p}</span>
            </div>

            {/* guardrail check */}
            <div className="ex-guard-res">
              <div className="ex-guard-res-l">{t.guardResL}</div>
              {GUARDS.map((g) => {
                const st = guardStatus(g);
                const delta = (g.obs - g.base).toFixed(g.unit === "%" && !Number.isInteger(g.obs - g.base) ? 1 : 0);
                return (
                  <div key={g.id} className={"ex-gr ex-gr-" + st}>
                    <span className="ex-gr-ic" aria-hidden="true">{st === "breach" ? "✕" : st === "watch" ? "!" : "✓"}</span>
                    <span className="ex-gr-n">{t.gName[g.id]}</span>
                    <span className="ex-gr-nums">{g.base}{g.unit} → {g.obs}{g.unit} <em>({delta > 0 ? "+" : ""}{delta}{g.unit})</em></span>
                    <span className="ex-gr-tag">{st === "breach" ? t.breach : st === "watch" ? t.watch : t.within} · {t.marginW} ±{g.margin}{g.unit}</span>
                  </div>
                );
              })}
            </div>

            {/* verdict */}
            <div className="ex-verdict">
              <div className="ex-verdict-head">
                <span className="ex-eyebrow ex-verdict-eye">{t.verdictL}</span>
                <span className="ex-verdict-n">{t.verdict}</span>
              </div>
              <p className="ex-verdict-b">{t.verdictBody}</p>
            </div>
          </div>
        )}
      </div>

      <p className="ex-foot">{t.foot}</p>
    </div>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;1,6..72,400&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&display=swap');

.ex-root{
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
  background:radial-gradient(120% 90% at 18% -10%, #131a29 0%, var(--bg) 56%);
  border:1px solid var(--line-2); border-radius:20px; overflow:hidden;
  box-shadow:0 24px 70px -30px rgba(0,0,0,.8);
}
.ex-root *{box-sizing:border-box;}
.ex-root button{font-family:var(--mono); cursor:pointer; border:none; background:none; color:inherit;}
.ex-root :focus-visible{outline:2px solid var(--teal); outline-offset:2px; border-radius:6px;}

.ex-head{display:flex; align-items:center; justify-content:space-between; gap:16px; padding:16px 22px; border-bottom:1px solid var(--line); flex-wrap:wrap;}
.ex-brand{display:flex; align-items:center; gap:12px; flex-wrap:wrap;}
.ex-dot{width:9px; height:9px; border-radius:50%; background:var(--teal); box-shadow:0 0 0 4px var(--teal-soft); animation:exPulse 2.4s ease-in-out infinite;}
.ex-wm{font-family:var(--mono); font-weight:600; letter-spacing:.22em; font-size:14px;}
.ex-mod{font-family:var(--mono); font-size:10.5px; letter-spacing:.2em; color:var(--ink-3);}
.ex-lang{display:flex; border:1px solid var(--line-2); border-radius:20px; overflow:hidden;}
.ex-lang-b{padding:5px 11px; font-size:11px; letter-spacing:.08em; color:var(--ink-2);}
.ex-lang-b.on{background:var(--teal-soft); color:var(--teal);}

.ex-intro{padding:24px 22px 6px;}
.ex-title{font-family:var(--serif); font-weight:500; font-size:26px; line-height:1.16; margin:0 0 12px; max-width:28ch;}
.ex-lede{color:var(--ink-2); font-size:14.5px; line-height:1.62; margin:0; max-width:72ch;}

.ex-eyebrow{font-family:var(--mono); font-size:10px; letter-spacing:.2em; color:var(--amber); text-transform:uppercase;}

.ex-hyp{margin:18px 22px 4px; padding:16px 18px; border-radius:var(--r); border:1px solid var(--line-2); background:var(--panel);}
.ex-hyp-p{margin:10px 0 0; font-family:var(--serif); font-size:18px; line-height:1.6; color:var(--ink);}
.ex-cl{font-family:var(--mono); font-size:10px; letter-spacing:.12em; color:var(--ink-3); text-transform:uppercase; padding:0 2px;}
.ex-cl-then{color:var(--teal);}
.ex-cl-bec{color:var(--ink-2);}
.ex-cl-wo{color:var(--rose);}

.ex-sec{padding:20px 22px 4px;}
.ex-vars{display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-top:11px;}
.ex-var{padding:14px 16px; border-radius:var(--r-sm); border:1px solid var(--line-2); background:var(--panel);}
.ex-var.ctrl{border-left:3px solid var(--ink-3);}
.ex-var.treat{border-left:3px solid var(--teal);}
.ex-var-t{font-family:var(--mono); font-size:11px; letter-spacing:.1em; margin-bottom:7px;}
.ex-var.ctrl .ex-var-t{color:var(--ink-2);}
.ex-var.treat .ex-var-t{color:var(--teal);}
.ex-var p{margin:0; font-size:13px; line-height:1.5; color:var(--ink-2);}

.ex-primary{display:flex; align-items:center; gap:16px; margin-top:11px; padding:14px 16px; border-radius:var(--r-sm);
  background:var(--teal-soft); border:1px solid rgba(52,216,196,.3); flex-wrap:wrap;}
.ex-primary-l{font-family:var(--mono); font-size:9.5px; letter-spacing:.14em; color:var(--teal);}
.ex-primary-main{display:flex; align-items:baseline; gap:12px; flex-wrap:wrap;}
.ex-primary-n{font-family:var(--serif); font-size:19px; color:var(--ink);}
.ex-dirn{font-family:var(--mono); font-size:11px; color:var(--teal);}
.ex-guard-l,.ex-guard-res-l{font-family:var(--mono); font-size:9.5px; letter-spacing:.14em; color:var(--ink-3); text-transform:uppercase; margin:16px 0 10px;}
.ex-guards{display:flex; flex-direction:column; gap:8px;}
.ex-guard{display:flex; align-items:center; justify-content:space-between; gap:12px; padding:11px 15px;
  border-radius:var(--r-sm); background:var(--panel); border:1px solid var(--line-2); border-left:3px solid var(--amber);}
.ex-guard-n{font-size:13px; color:var(--ink);}
.ex-guard-d{font-family:var(--mono); font-size:10.5px; letter-spacing:.04em; color:var(--amber); white-space:nowrap;}
.ex-ai-note{margin:14px 0 0; font-size:12.5px; line-height:1.55; color:var(--ink-3); border-left:2px solid var(--line-2); padding-left:12px; max-width:70ch;}

.ex-assume{display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin-top:11px;}
.ex-assume-l{font-family:var(--mono); font-size:9px; letter-spacing:.14em; color:var(--ink-3); text-transform:uppercase;}
.ex-chip{display:inline-flex; align-items:center; gap:6px; padding:6px 11px; border-radius:20px; background:var(--panel-2);
  border:1px solid var(--line); font-family:var(--mono); font-size:11px; color:var(--ink);}
.ex-chip i{font-size:9px; letter-spacing:.06em; color:var(--ink-3); font-style:normal;}

.ex-mde{margin-top:18px;}
.ex-mde-top{display:flex; align-items:baseline; justify-content:space-between; margin-bottom:9px;}
.ex-mde-l{font-family:var(--mono); font-size:11px; letter-spacing:.06em; color:var(--ink-2);}
.ex-mde-v{font-family:var(--serif); font-size:22px; font-weight:500; color:var(--teal);}
.ex-range{-webkit-appearance:none; appearance:none; width:100%; height:4px; border-radius:4px;
  background:linear-gradient(90deg, var(--teal) 0%, var(--teal-dim, #123f39) 100%); background:var(--panel-2); outline:none;}
.ex-range::-webkit-slider-runnable-track{height:4px; border-radius:4px; background:var(--line-2);}
.ex-range::-moz-range-track{height:4px; border-radius:4px; background:var(--line-2);}
.ex-range::-webkit-slider-thumb{-webkit-appearance:none; appearance:none; width:18px; height:18px; margin-top:-7px; border-radius:50%;
  background:var(--teal); border:2px solid #04120f; cursor:pointer; box-shadow:0 0 0 4px var(--teal-soft);}
.ex-range::-moz-range-thumb{width:18px; height:18px; border-radius:50%; background:var(--teal); border:2px solid #04120f; cursor:pointer;}

.ex-size-out{display:grid; grid-template-columns:repeat(3,1fr); gap:10px; margin-top:18px;}
.ex-so{display:flex; flex-direction:column; gap:4px; padding:14px 16px; border-radius:var(--r-sm); background:var(--panel); border:1px solid var(--line-2);}
.ex-so-n{font-family:var(--serif); font-weight:500; font-size:26px; line-height:1; color:var(--ink);}
.ex-so-l{font-family:var(--mono); font-size:9.5px; letter-spacing:.1em; color:var(--ink-3); text-transform:uppercase;}

.ex-run-sec{padding-top:18px;}
.ex-run{display:block; width:100%; padding:16px; border-radius:var(--r); background:var(--teal); color:#04120f;
  font-weight:600; letter-spacing:.08em; font-size:13px; transition:filter .12s ease, transform .12s ease;}
.ex-run:hover{filter:brightness(1.08);} .ex-run:active{transform:translateY(1px);}
.ex-results{animation:exFade .35s ease both;}
.ex-res-head{display:flex; align-items:center; justify-content:space-between; gap:12px;}
.ex-replay{font-size:11px; letter-spacing:.06em; color:var(--ink-2); border:1px solid var(--line-2); border-radius:20px; padding:6px 13px;}
.ex-replay:hover{border-color:var(--teal); color:var(--teal);}
.ex-legend{display:flex; gap:18px; margin:12px 0 4px;}
.ex-lg{display:inline-flex; align-items:center; gap:7px; font-family:var(--mono); font-size:10.5px; letter-spacing:.06em; color:var(--ink-2);}
.ex-lg-d{width:9px; height:9px; border-radius:50%;}
.ex-lg-d.ctrl{background:var(--ink-3);} .ex-lg-d.treat{background:var(--teal);}

.ex-plot{width:100%; height:auto; display:block; overflow:visible; margin-top:4px;}
.ex-tick{stroke:var(--line); stroke-width:1;}
.ex-tick-l{fill:var(--ink-3); font-family:var(--mono); font-size:12px;}
.ex-row-l{fill:var(--ink-2); font-family:var(--mono); font-size:14px; font-weight:500;}
.ex-ci{stroke-width:2.5; animation:exGrow .5s ease both;} .ex-ci.ctrl{stroke:var(--ink-3);} .ex-ci.treat{stroke:var(--teal);}
.ex-cap{stroke-width:2;} .ex-cap.ctrl{stroke:var(--ink-3);} .ex-cap.treat{stroke:var(--teal);}
.ex-pt{stroke:#0A0E14; stroke-width:2;} .ex-pt.ctrl{fill:var(--ink-2);} .ex-pt.treat{fill:var(--teal);}

.ex-effect{display:flex; align-items:baseline; gap:12px; flex-wrap:wrap; margin-top:8px; padding:13px 16px;
  border-radius:var(--r-sm); background:var(--panel); border:1px solid var(--line-2);}
.ex-effect-l{font-family:var(--mono); font-size:9.5px; letter-spacing:.14em; color:var(--ink-3); text-transform:uppercase;}
.ex-effect-n{font-family:var(--serif); font-weight:500; font-size:24px; color:var(--teal); line-height:1;}
.ex-effect-ci{font-family:var(--mono); font-size:11px; letter-spacing:.02em; color:var(--ink-2);}

.ex-guard-res{margin-top:16px;}
.ex-gr{display:grid; grid-template-columns:auto 1fr auto auto; gap:12px; align-items:center; padding:11px 15px;
  border-radius:var(--r-sm); background:var(--panel); border:1px solid var(--line-2); margin-bottom:8px;}
.ex-gr-ic{width:20px; height:20px; border-radius:50%; display:flex; align-items:center; justify-content:center;
  font-size:11px; font-weight:700; flex-shrink:0;}
.ex-gr-within .ex-gr-ic{color:var(--teal); background:var(--teal-soft);}
.ex-gr-watch .ex-gr-ic{color:var(--amber); background:var(--amber-soft);}
.ex-gr-breach .ex-gr-ic{color:var(--rose); background:var(--rose-soft);}
.ex-gr-within{border-left:3px solid var(--teal);}
.ex-gr-watch{border-left:3px solid var(--amber);}
.ex-gr-breach{border-left:3px solid var(--rose);}
.ex-gr-n{font-size:13px; color:var(--ink); min-width:0;}
.ex-gr-nums{font-family:var(--mono); font-size:11.5px; color:var(--ink-2); white-space:nowrap;}
.ex-gr-nums em{color:var(--ink-3); font-style:normal;}
.ex-gr-tag{font-family:var(--mono); font-size:9px; letter-spacing:.06em; color:var(--ink-3); white-space:nowrap;}

.ex-verdict{margin-top:16px; padding:17px 19px; border-radius:var(--r); background:linear-gradient(180deg,var(--teal-soft),transparent); border:1px solid rgba(52,216,196,.3);}
.ex-verdict-head{display:flex; align-items:center; gap:14px; margin-bottom:9px; flex-wrap:wrap;}
.ex-verdict-eye{color:var(--teal);}
.ex-verdict-n{font-family:var(--serif); font-weight:500; font-size:22px; color:var(--teal); line-height:1;}
.ex-verdict-b{margin:0; font-size:14px; line-height:1.55; color:var(--ink-2); max-width:70ch;}

.ex-foot{margin:0; padding:18px 22px 24px; font-family:var(--mono); font-size:10.5px; letter-spacing:.03em; color:var(--ink-3); line-height:1.5;}

@keyframes exPulse{0%,100%{box-shadow:0 0 0 4px var(--teal-soft);} 50%{box-shadow:0 0 0 7px rgba(52,216,196,.05);}}
@keyframes exFade{from{opacity:0; transform:translateY(8px);} to{opacity:1; transform:translateY(0);}}
@keyframes exGrow{from{opacity:0;} to{opacity:1;}}

@media (max-width:780px){
  .ex-title{font-size:22px;}
  .ex-vars{grid-template-columns:1fr;}
  .ex-size-out{grid-template-columns:1fr;}
  .ex-gr{grid-template-columns:auto 1fr; gap:6px 10px;}
  .ex-gr-nums,.ex-gr-tag{grid-column:2; text-align:left;}
}

.ex-root[data-reduced="1"] .ex-dot{animation:none;}
.ex-root[data-reduced="1"] .ex-results,
.ex-root[data-reduced="1"] .ex-ci{animation:none; opacity:1;}
`;
