import React, { useState, useEffect } from "react";

/**
 * DeepScout — Analyst Journey (Current → Future) portfolio artifact
 * Self-contained. Drop into any React 18 app. No external deps.
 *
 * Signature: emotion as a signal waveform. Two overlaid curves — the analyst's
 * current-state confidence/anxiety vs the same journey with DeepScout — make the
 * product's value the visible gap between the lines. Selecting a stage draws its
 * emotional "lift" (same visual grammar as the Risk Register shift vector).
 *
 * The future curve is deliberately only modestly lifted at "Assess": judgment stays
 * human. World-consistent with the Copilot; moves marked ● are shipped there.
 */

const STAGES = [
  {
    id: "intake", num: "01", name: { en: "Intake", zh: "接案" },
    doing: { en: "A company name or thesis lands — 'scout this.'", zh: "「偵搜這家」——一個公司名或命題落到桌上。" },
    cur: { e: 20, label: { en: "Ready", zh: "準備好" }, pain: { en: "Clear task, but the clock starts now.", zh: "任務明確，但計時開始了。" } },
    fut: { e: 30, label: { en: "Oriented", zh: "找到方向" }, gain: { en: "A single starting point, not twelve tabs.", zh: "單一起點，而非十二個分頁。" } },
    move: { t: { en: "One console to start from — name in, scan out.", zh: "從單一 console 起步——輸入名字、掃出訊號。" }, seen: true },
    metric: { en: "Time-to-first-signal", zh: "取得首個訊號的時間" },
  },
  {
    id: "gather", num: "02", name: { en: "Gather", zh: "蒐集" },
    doing: { en: "Pull funding, patents, news, and team from everywhere.", zh: "從四處撈出融資、專利、新聞與團隊。" },
    cur: { e: -55, label: { en: "Drowning", zh: "滅頂" }, pain: { en: "Twelve tabs, conflicting facts, nothing consolidated.", zh: "十二個分頁、彼此矛盾的事實、毫無整合。" } },
    fut: { e: 25, label: { en: "In control", zh: "掌控中" }, gain: { en: "Sources arrive consolidated, each one labelled.", zh: "來源整合後抵達，逐一標註。" } },
    move: { t: { en: "Signals are collected and consolidated automatically.", zh: "訊號被自動蒐集並整合。" }, seen: true },
    metric: { en: "Signal coverage · time-to-consolidate", zh: "訊號覆蓋 · 整合所需時間" },
  },
  {
    id: "assess", num: "03", name: { en: "Assess", zh: "評估" },
    doing: { en: "Judge what's real, see through hype, find the gaps.", zh: "判斷什麼是真的、看穿聲量、找出缺口。" },
    cur: { e: -70, label: { en: "Anxious", zh: "焦慮" }, pain: { en: "Fear of trusting a confident-but-wrong picture.", zh: "害怕相信一張很有把握卻是錯的畫面。" } },
    fut: { e: 12, label: { en: "Grounded", zh: "踏實" }, gain: { en: "I see exactly what to double-check — judgment stays mine.", zh: "我清楚知道要複查什麼——判斷仍是我的。" } },
    move: { t: { en: "Confidence, sources, and UNVERIFIED flags surface the shaky parts.", zh: "信心、來源與未驗證旗標，讓不穩的部分現形。" }, seen: true },
    metric: { en: "Unverified-fields-reviewed · false-trust rate", zh: "未驗證欄位檢視率 · 錯信率" },
  },
  {
    id: "synth", num: "04", name: { en: "Synthesize", zh: "綜整" },
    doing: { en: "Turn signals into a brief and a recommendation.", zh: "把訊號變成 brief 與建議。" },
    cur: { e: -22, label: { en: "Pressured", zh: "被追著" }, pain: { en: "Assembling structure by hand, under a deadline.", zh: "在期限下徒手拼裝結構。" } },
    fut: { e: 40, label: { en: "Fluent", zh: "流暢" }, gain: { en: "Structure is given; my time goes to judgment.", zh: "結構已備；我的時間花在判斷上。" } },
    move: { t: { en: "A structured brief drafts the skeleton — I edit, not author from scratch.", zh: "結構化 brief 先起草骨架——我是編輯，而非從零撰寫。" }, seen: true },
    metric: { en: "Time-to-brief · edit-vs-author ratio", zh: "產出 brief 的時間 · 編輯 vs 撰寫比" },
  },
  {
    id: "decide", num: "05", name: { en: "Decide", zh: "決策" },
    doing: { en: "Hand up a go / monitor / pass call.", zh: "交出 go / 觀察 / pass 的判斷。" },
    cur: { e: -35, label: { en: "Exposed", zh: "沒有底氣" }, pain: { en: "Recommending something I couldn't fully verify.", zh: "建議一件我無法完全查證的事。" } },
    fut: { e: 45, label: { en: "Defensible", zh: "站得住" }, gain: { en: "I hand up a call I can stand behind — gaps and all.", zh: "我交出一個連缺口都能挺住的判斷。" } },
    move: { t: { en: "The brief shows the recommendation plus what's still unverified.", zh: "brief 同時呈現建議與仍未驗證之處。" }, seen: true },
    metric: { en: "Brief-to-decision · decision-confidence", zh: "brief 轉決策 · 決策信心" },
  },
];

const COPY = {
  en: {
    module: "ANALYST JOURNEY",
    title: "Map the felt experience — and design for the dip.",
    lede: "A workflow is a line of steps; the experience is a curve of confidence and anxiety. This maps the analyst's scouting journey as felt emotion — current state against the same journey with DeepScout — so design targets exactly where it hurts.",
    cur: "Current", fut: "With DeepScout",
    yHi: "CONFIDENT", yMid: "NEUTRAL", yLo: "FRUSTRATED",
    lift: "lift",
    doingL: "WHAT THEY'RE DOING",
    curL: "CURRENT", futL: "WITH DEEPSCOUT",
    moveL: "DEEPSCOUT MOVE", shipped: "Shipped",
    metricL: "STAGE SIGNAL",
    foot: "● marks the Copilot behaviour that delivers each move. The future curve stays modest at Assess — judgment stays human.",
  },
  zh: {
    module: "分析師旅程",
    title: "把使用者實際感受到的體驗畫出來，針對那個低谷設計。",
    lede: "工作流是一串步驟，體驗卻是一條信心與焦慮交織的曲線。這裡把分析師的偵搜旅程畫成情緒起伏：現況和用了 DeepScout 之後的同一段旅程放在一起比較，讓設計精準對準最痛的地方。",
    cur: "現況", fut: "使用 DeepScout",
    yHi: "有把握", yMid: "中性", yLo: "受挫",
    lift: "提升",
    doingL: "他們正在做什麼",
    curL: "現況", futL: "使用 DEEPSCOUT",
    moveL: "DEEPSCOUT 的介入", shipped: "已實作",
    metricL: "階段訊號",
    foot: "● 代表這個介入已經是 Copilot 裡實際的行為。未來曲線在「評估」階段刻意收著，判斷這件事，還是留給人。",
  },
};

/* geometry */
const W = 1000, H = 360, PADL = 96, PADR = 30, PADT = 34, PADB = 30;
const PW = W - PADL - PADR, PH = H - PADT - PADB, MIDY = PADT + PH / 2, BOTTOM = PADT + PH;
const xOf = (i) => PADL + PW * (i / (STAGES.length - 1));
const yOf = (e) => MIDY - (e / 100) * (PH / 2);

function smoothPath(pts) {
  if (pts.length < 2) return "";
  let d = "M " + pts[0].x.toFixed(1) + " " + pts[0].y.toFixed(1);
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    const c1x = p1.x + (p2.x - p0.x) / 6, c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6, c2y = p2.y - (p3.y - p1.y) / 6;
    d += " C " + c1x.toFixed(1) + " " + c1y.toFixed(1) + " " + c2x.toFixed(1) + " " + c2y.toFixed(1) + " " + p2.x.toFixed(1) + " " + p2.y.toFixed(1);
  }
  return d;
}

export default function AnalystJourneyMap({ lang: langProp } = {}) {
  const [langState, setLang] = useState("en");
  const lang = langProp ?? langState;
  const controlled = langProp != null;
  const [sel, setSel] = useState(2); // Assess — the deepest dip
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

  const curPts = STAGES.map((s, i) => ({ x: xOf(i), y: yOf(s.cur.e) }));
  const futPts = STAGES.map((s, i) => ({ x: xOf(i), y: yOf(s.fut.e) }));
  const futArea = smoothPath(futPts) + " L " + xOf(STAGES.length - 1).toFixed(1) + " " + BOTTOM + " L " + xOf(0).toFixed(1) + " " + BOTTOM + " Z";
  const s = STAGES[sel];
  const gridE = [66, 0, -66];
  const gridLbl = [t.yHi, t.yMid, t.yLo];

  return (
    <div className="jm-root" data-reduced={reduced ? "1" : "0"}>
      <style>{CSS}</style>

      <header className="jm-head">
        <div className="jm-brand">
          <span className="jm-dot" aria-hidden="true" />
          <span className="jm-wm">DEEPSCOUT</span>
          <span className="jm-mod">{t.module}</span>
        </div>
        {!controlled && (
          <div className="jm-lang" role="group" aria-label="Language">
            <button className={"jm-lang-b" + (lang === "en" ? " on" : "")} onClick={() => setLang("en")} aria-pressed={lang === "en"}>EN</button>
            <button className={"jm-lang-b" + (lang === "zh" ? " on" : "")} onClick={() => setLang("zh")} aria-pressed={lang === "zh"}>繁中</button>
          </div>
        )}
      </header>

      <div className="jm-intro">
        <h2 className="jm-title">{t.title}</h2>
        <p className="jm-lede">{t.lede}</p>
      </div>

      {/* legend */}
      <div className="jm-legend">
        <span className="jm-lg"><i className="jm-lg-line cur" />{t.cur}</span>
        <span className="jm-lg"><i className="jm-lg-line fut" />{t.fut}</span>
      </div>

      {/* chart */}
      <div className="jm-chart">
        <svg viewBox={"0 0 " + W + " " + H} preserveAspectRatio="xMidYMid meet" className="jm-svg" role="img"
          aria-label="Emotion curve: analyst confidence across five stages, current versus with DeepScout">
          <defs>
            <linearGradient id="jmFut" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#34D8C4" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#34D8C4" stopOpacity="0" />
            </linearGradient>
            <marker id="jmUp" markerWidth="6" markerHeight="6" refX="3" refY="1" orient="auto">
              <path d="M3,0 L6,5 L0,5 Z" fill="#34D8C4" />
            </marker>
          </defs>

          {/* grid */}
          {gridE.map((e, gi) => (
            <g key={e}>
              <line x1={PADL} y1={yOf(e)} x2={W - PADR} y2={yOf(e)} className={"jm-grid" + (e === 0 ? " zero" : "")} />
              <text x={PADL - 12} y={yOf(e) + 3} className="jm-yl" textAnchor="end">{gridLbl[gi]}</text>
            </g>
          ))}

          {/* selected vertical guide */}
          <line x1={xOf(sel)} y1={PADT} x2={xOf(sel)} y2={BOTTOM} className="jm-guide" />

          {/* future area + lines */}
          <path d={futArea} fill="url(#jmFut)" className="jm-area" />
          <path d={smoothPath(curPts)} className="jm-line-cur" fill="none" />
          <path d={smoothPath(futPts)} className="jm-line-fut-glow" fill="none" />
          <path d={smoothPath(futPts)} className="jm-line-fut" fill="none" pathLength="1" />

          {/* stage hit bands (mouse) */}
          {STAGES.map((st, i) => (
            <rect key={"hit" + i} x={xOf(i) - PW / (STAGES.length * 2)} y={PADT} width={PW / STAGES.length} height={PH}
              fill="transparent" style={{ cursor: "pointer" }} onClick={() => setSel(i)} />
          ))}

          {/* lift bracket for selected */}
          <line x1={xOf(sel)} y1={yOf(s.cur.e)} x2={xOf(sel)} y2={yOf(s.fut.e) + 6} className="jm-lift" markerEnd="url(#jmUp)" />
          <text x={xOf(sel) + 12} y={(yOf(s.cur.e) + yOf(s.fut.e)) / 2 + 3} className="jm-lift-l">▲ {t.lift}</text>

          {/* nodes */}
          {STAGES.map((st, i) => (
            <g key={"n" + i}>
              <circle cx={xOf(i)} cy={yOf(st.cur.e)} r={i === sel ? 6 : 4.5} className={"jm-node cur" + (i === sel ? " sel" : "")} />
              <circle cx={xOf(i)} cy={yOf(st.fut.e)} r={i === sel ? 6 : 4.5} className={"jm-node fut" + (i === sel ? " sel" : "")} />
            </g>
          ))}

          {/* selected emotion labels */}
          <text x={xOf(sel)} y={yOf(s.cur.e) + 20} className="jm-emo cur" textAnchor="middle">{l(s.cur.label)}</text>
          <text x={xOf(sel)} y={yOf(s.fut.e) - 12} className="jm-emo fut" textAnchor="middle">{l(s.fut.label)}</text>
        </svg>
      </div>

      {/* stage selector */}
      <div className="jm-stages" role="group" aria-label="Journey stages">
        {STAGES.map((st, i) => (
          <button key={st.id} className={"jm-stage" + (i === sel ? " on" : "")} onClick={() => setSel(i)} aria-pressed={i === sel}>
            <span className="jm-stage-n">{st.num}</span>
            <span className="jm-stage-name">{l(st.name)}</span>
          </button>
        ))}
      </div>

      {/* detail */}
      <div className="jm-detail" key={s.id}>
        <div className="jm-doing">
          <span className="jm-doing-l">{t.doingL}</span>
          <p>{l(s.doing)}</p>
        </div>

        <div className="jm-cf">
          <div className="jm-cf-col cur">
            <div className="jm-cf-h"><span className="jm-cf-tag cur">{t.curL}</span><span className="jm-cf-emo cur">{l(s.cur.label)}</span></div>
            <p>{l(s.cur.pain)}</p>
          </div>
          <div className="jm-cf-col fut">
            <div className="jm-cf-h"><span className="jm-cf-tag fut">{t.futL}</span><span className="jm-cf-emo fut">{l(s.fut.label)}</span></div>
            <p>{l(s.fut.gain)}</p>
          </div>
        </div>

        <div className="jm-move">
          <div className="jm-move-h">
            <span className="jm-move-l">{t.moveL}</span>
            {s.move.seen && <span className="jm-ship">● {t.shipped}</span>}
          </div>
          <p>{l(s.move.t)}</p>
          <div className="jm-metric"><span className="jm-metric-l">{t.metricL}</span>{l(s.metric)}</div>
        </div>
      </div>

      <p className="jm-foot">{t.foot}</p>
    </div>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;1,6..72,400&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&display=swap');

.jm-root{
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
  background:radial-gradient(120% 90% at 50% -10%, #131a29 0%, var(--bg) 58%);
  border:1px solid var(--line-2); border-radius:20px; overflow:hidden;
  box-shadow:0 24px 70px -30px rgba(0,0,0,.8);
}
.jm-root *{box-sizing:border-box;}
.jm-root button{font-family:var(--mono); cursor:pointer; border:none; background:none; color:inherit;}
.jm-root :focus-visible{outline:2px solid var(--teal); outline-offset:2px; border-radius:6px;}

.jm-head{display:flex; align-items:center; justify-content:space-between; gap:16px; padding:16px 22px; border-bottom:1px solid var(--line); flex-wrap:wrap;}
.jm-brand{display:flex; align-items:center; gap:12px; flex-wrap:wrap;}
.jm-dot{width:9px; height:9px; border-radius:50%; background:var(--teal); box-shadow:0 0 0 4px var(--teal-soft); animation:jmPulse 2.4s ease-in-out infinite;}
.jm-wm{font-family:var(--mono); font-weight:600; letter-spacing:.22em; font-size:14px;}
.jm-mod{font-family:var(--mono); font-size:10.5px; letter-spacing:.2em; color:var(--ink-3);}
.jm-lang{display:flex; border:1px solid var(--line-2); border-radius:20px; overflow:hidden;}
.jm-lang-b{padding:5px 11px; font-size:11px; letter-spacing:.08em; color:var(--ink-2);}
.jm-lang-b.on{background:var(--teal-soft); color:var(--teal);}

.jm-intro{padding:24px 22px 6px;}
.jm-title{font-family:var(--serif); font-weight:500; font-size:27px; line-height:1.15; margin:0 0 12px; max-width:26ch;}
.jm-lede{color:var(--ink-2); font-size:14.5px; line-height:1.62; margin:0; max-width:72ch;}

.jm-legend{display:flex; gap:20px; padding:16px 22px 2px;}
.jm-lg{display:inline-flex; align-items:center; gap:8px; font-family:var(--mono); font-size:10.5px; letter-spacing:.08em; color:var(--ink-2);}
.jm-lg-line{width:22px; height:0; border-top:2px solid;}
.jm-lg-line.cur{border-color:var(--rose); border-top-style:solid;}
.jm-lg-line.fut{border-color:var(--teal);}

.jm-chart{padding:4px 16px 0;}
.jm-svg{width:100%; height:auto; display:block; overflow:visible;}
.jm-grid{stroke:var(--line); stroke-width:1;}
.jm-grid.zero{stroke:rgba(255,255,255,.14); stroke-dasharray:none;}
.jm-yl{fill:var(--ink-3); font-family:var(--mono); font-size:11px; letter-spacing:.1em;}
.jm-guide{stroke:rgba(255,255,255,.09); stroke-width:1; stroke-dasharray:3 4;}
.jm-area{opacity:1; animation:jmFadeArea 1.1s ease both;}
.jm-line-cur{stroke:var(--rose); stroke-width:2.4; opacity:.85; animation:jmFadeArea 1.1s ease both;}
.jm-line-fut-glow{stroke:var(--teal); stroke-width:7; opacity:.12; animation:jmFadeArea 1.1s ease both;}
.jm-line-fut{stroke:var(--teal); stroke-width:3; stroke-dasharray:1; stroke-dashoffset:1; animation:jmDraw 1.2s cubic-bezier(.4,0,.2,1) .1s forwards;}
.jm-node{stroke:#0A0E14; stroke-width:2; transition:r .2s ease;}
.jm-node.cur{fill:var(--rose);}
.jm-node.fut{fill:var(--teal);}
.jm-node.sel{stroke-width:2.5;}
.jm-node.cur.sel{stroke:var(--rose); fill:var(--rose);}
.jm-lift{stroke:var(--teal); stroke-width:1.6; stroke-dasharray:3 3; opacity:.7;}
.jm-lift-l{fill:var(--teal); font-family:var(--mono); font-size:11px; letter-spacing:.1em;}
.jm-emo{font-family:var(--mono); font-size:12px; letter-spacing:.06em; font-weight:500;}
.jm-emo.cur{fill:var(--rose);}
.jm-emo.fut{fill:var(--teal);}

.jm-stages{display:grid; grid-template-columns:repeat(5,1fr); gap:8px; padding:16px 22px 6px;}
.jm-stage{display:flex; flex-direction:column; gap:5px; align-items:flex-start; text-align:left; padding:11px 13px; border:1px solid var(--line-2); border-radius:var(--r-sm); background:var(--panel); transition:border-color .16s ease, background .16s ease;}
.jm-stage:hover{border-color:rgba(52,216,196,.4); background:var(--panel-2);}
.jm-stage.on{border-color:var(--teal); background:var(--teal-soft);}
.jm-stage-n{font-family:var(--mono); font-size:11px; color:var(--ink-3);}
.jm-stage.on .jm-stage-n{color:var(--teal);}
.jm-stage-name{font-family:var(--sans); font-size:13px; font-weight:500; color:var(--ink);}

.jm-detail{padding:8px 22px 4px; animation:jmFade .3s ease both;}
.jm-doing{margin-bottom:14px;}
.jm-doing-l,.jm-cf-tag,.jm-move-l,.jm-metric-l{font-family:var(--mono); font-size:9.5px; letter-spacing:.16em; text-transform:uppercase;}
.jm-doing-l{color:var(--amber); display:block; margin-bottom:7px;}
.jm-doing p{margin:0; font-family:var(--serif); font-size:18px; line-height:1.5; color:var(--ink); max-width:64ch;}

.jm-cf{display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-bottom:14px;}
.jm-cf-col{padding:14px 16px; border-radius:var(--r-sm); border:1px solid var(--line-2);}
.jm-cf-col.cur{background:var(--rose-soft); border-color:rgba(226,122,114,.28);}
.jm-cf-col.fut{background:var(--teal-soft); border-color:rgba(52,216,196,.3);}
.jm-cf-h{display:flex; align-items:center; gap:10px; margin-bottom:8px;}
.jm-cf-tag.cur{color:var(--rose);}
.jm-cf-tag.fut{color:var(--teal);}
.jm-cf-emo{font-family:var(--serif); font-size:17px; font-weight:500;}
.jm-cf-emo.cur{color:var(--rose);}
.jm-cf-emo.fut{color:var(--teal);}
.jm-cf-col p{margin:0; font-size:13.5px; line-height:1.5; color:var(--ink);}

.jm-move{padding:15px 16px; border-radius:var(--r-sm); background:var(--panel); border:1px solid var(--line); border-left:3px solid var(--teal);}
.jm-move-h{display:flex; align-items:center; justify-content:space-between; gap:12px; margin-bottom:8px;}
.jm-move-l{color:var(--teal);}
.jm-ship{font-family:var(--mono); font-size:8.5px; letter-spacing:.06em; color:var(--teal); background:var(--teal-soft); border-radius:20px; padding:2px 9px;}
.jm-move p{margin:0 0 12px; font-size:14px; line-height:1.5; color:var(--ink);}
.jm-metric{font-family:var(--mono); font-size:11px; letter-spacing:.02em; color:var(--ink-3); line-height:1.5; padding-top:11px; border-top:1px solid var(--line);}
.jm-metric-l{display:block; color:var(--ink-3); opacity:.75; margin-bottom:4px;}

.jm-foot{margin:0; padding:16px 22px 24px; font-family:var(--mono); font-size:10.5px; letter-spacing:.03em; color:var(--ink-3); line-height:1.5;}

@keyframes jmPulse{0%,100%{box-shadow:0 0 0 4px var(--teal-soft);} 50%{box-shadow:0 0 0 7px rgba(52,216,196,.05);}}
@keyframes jmDraw{to{stroke-dashoffset:0;}}
@keyframes jmFadeArea{from{opacity:0;} to{opacity:1;}}
@keyframes jmFade{from{opacity:0; transform:translateY(8px);} to{opacity:1; transform:translateY(0);}}

@media (max-width:760px){
  .jm-title{font-size:22px;}
  .jm-stages{grid-template-columns:repeat(2,1fr);}
  .jm-cf{grid-template-columns:1fr;}
}
@media (max-width:440px){
  .jm-stages{grid-template-columns:1fr;}
  .jm-legend{gap:14px;}
}

.jm-root[data-reduced="1"] .jm-dot{animation:none;}
.jm-root[data-reduced="1"] .jm-area,
.jm-root[data-reduced="1"] .jm-line-cur,
.jm-root[data-reduced="1"] .jm-line-fut-glow,
.jm-root[data-reduced="1"] .jm-detail{animation:none; opacity:1;}
.jm-root[data-reduced="1"] .jm-line-fut{animation:none; stroke-dashoffset:0;}
`;
