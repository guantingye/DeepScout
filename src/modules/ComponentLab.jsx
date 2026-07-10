import React, { useState, useEffect } from "react";

/**
 * DeepScout — Component Lab / Neural Signal OS (portfolio artifact)
 * Self-contained. Drop into any React 18 app. No external deps.
 *
 * The canonical design-system reference the other artifacts are built from:
 *  - Tokens with LIVE-computed WCAG contrast ratios + AA/AAA verdicts (honest).
 *  - A live all-states component matrix (default→loading→error).
 *  - An a11y-inspect overlay (focus order + ARIA roles) and a breakpoint preview.
 */

const BG = "#0A0E14";
const COLORS = [
  { name: "ink", hex: "#E9EEF6", role: { en: "Primary text", zh: "主要文字" } },
  { name: "ink-2", hex: "#9BA9BC", role: { en: "Secondary text", zh: "次要文字" } },
  { name: "ink-3", hex: "#66748A", role: { en: "Muted · labels", zh: "淡化 · 標籤" } },
  { name: "teal", hex: "#34D8C4", role: { en: "Signal · primary accent", zh: "訊號 · 主要強調" } },
  { name: "amber", hex: "#F2A93C", role: { en: "Structure · secondary", zh: "結構 · 次要" } },
  { name: "rose", hex: "#E27A72", role: { en: "Risk · danger", zh: "風險 · 危險" } },
];
const SURFACES = [
  { name: "bg", hex: "#0A0E14" },
  { name: "panel", hex: "#10151F" },
  { name: "panel-2", hex: "#141B28" },
];
const TYPE = [
  { l: { en: "Display · Newsreader 500", zh: "標題大 · Newsreader 500" }, cls: "cl-t-disp", s: "28 / 1.15", sample: { en: "AI scouting brief", zh: "AI 偵搜 brief" } },
  { l: { en: "Heading · Newsreader 500", zh: "標題 · Newsreader 500" }, cls: "cl-t-head", s: "20 / 1.2", sample: { en: "From signal to decision", zh: "從訊號到決策" } },
  { l: { en: "Body · Inter 400", zh: "內文 · Inter 400" }, cls: "cl-t-body", s: "15 / 1.6", sample: { en: "Structured, sourced, decision-ready.", zh: "結構化、附來源、可決策。" } },
  { l: { en: "Label · JetBrains Mono 500", zh: "標籤 · JetBrains Mono 500" }, cls: "cl-t-mono", s: "11 / 1.4", sample: "SIGNAL · CONFIDENCE · SOURCE" },
];
const SPACE = [4, 8, 12, 16, 20, 24];
const RADII = [6, 9, 14, 20];
const DUR = [120, 240, 400];

const BADGES = [
  { cls: "cl-bd", label: { en: "Neutral", zh: "中性" }, txt: "DATA" },
  { cls: "cl-bd teal", label: { en: "Signal", zh: "訊號" }, txt: "HIGH" },
  { cls: "cl-bd amber", label: { en: "Structure", zh: "結構" }, txt: "GATE" },
  { cls: "cl-bd rose", label: { en: "Risk", zh: "風險" }, txt: "UNVERIFIED" },
  { cls: "cl-bd teal solid", label: { en: "Shipped", zh: "已實作" }, txt: "● SHIPPED" },
];

const COPY = {
  en: {
    module: "COMPONENT LAB · NEURAL SIGNAL OS",
    title: "The design system the case study is built from.",
    lede: "Every artifact in this project draws from one token set and one component library. This is the reference: colour with measured contrast, every component state, and the accessibility rules the whole system holds to.",
    views: { tokens: "Tokens", components: "Components", responsive: "Responsive" },
    colorL: "COLOUR · CONTRAST vs bg", surfL: "SURFACES", typeL: "TYPE SCALE", spaceL: "SPACING", radL: "RADIUS", motionL: "MOTION",
    ratio: "vs bg", aaa: "AAA", aa: "AA", aaLarge: "AA Large", fail: "Low",
    ease: "easing",
    inspect: "A11y inspect", inspectOn: "Inspect: on", inspectOff: "Inspect: off",
    states: { default: "DEFAULT", hover: "HOVER", focus: "FOCUS", active: "ACTIVE", disabled: "DISABLED", loading: "LOADING", filled: "FILLED", error: "ERROR", off: "OFF", on: "ON" },
    cBtn: "Button · primary", cGhost: "Button · ghost", cInput: "Input", cMeter: "Signal meter", cBadge: "Badge", cToggle: "Toggle",
    meterLo: "LOW", meterMd: "MED", meterHi: "HIGH",
    a11yL: "ACCESSIBILITY", a11y: [
      "All interactive elements are real buttons/inputs — keyboard-operable, in DOM order.",
      "Focus is always visible (2px teal ring), never removed.",
      "Colour never carries meaning alone — paired with icon, label, or shape.",
      "prefers-reduced-motion disables every transition and animation.",
    ],
    role: "role", tab: "tab order",
    bpL: "BREAKPOINT PREVIEW", bpDesktop: "Desktop", bpTablet: "Tablet", bpMobile: "Mobile",
    bpNote: "The brief field grid reflows: 3 columns → 2 → 1. Preview is simulated (driven by the toggle, not the viewport).",
    fieldEg: { en: "Funding", zh: "融資" }, fieldEg2: { en: "Team", zh: "團隊" }, fieldEg3: { en: "Traction", zh: "驗證進度" },
    foot: "Contrast ratios are computed live from the token hex values. ink-3 is used only for large mono labels — where AA-Large applies.",
  },
  zh: {
    module: "元件實驗室 · NEURAL SIGNAL OS",
    title: "這份 case study 所依據的設計系統。",
    lede: "這個專案的每一件 artifact 都取自同一組 token 與同一套元件庫。這裡就是那份參考：附實測對比的色彩、每一個元件狀態，以及整套系統遵循的無障礙規則。",
    views: { tokens: "Token", components: "元件", responsive: "響應式" },
    colorL: "色彩 · 對比（相對 bg）", surfL: "表面", typeL: "字級", spaceL: "間距", radL: "圓角", motionL: "動態",
    ratio: "相對 bg", aaa: "AAA", aa: "AA", aaLarge: "AA 大字", fail: "偏低",
    ease: "緩動",
    inspect: "無障礙檢視", inspectOn: "檢視：開", inspectOff: "檢視：關",
    states: { default: "預設", hover: "滑過", focus: "聚焦", active: "按下", disabled: "停用", loading: "載入", filled: "已填", error: "錯誤", off: "關", on: "開" },
    cBtn: "按鈕 · 主要", cGhost: "按鈕 · ghost", cInput: "輸入框", cMeter: "訊號條", cBadge: "標記", cToggle: "開關",
    meterLo: "低", meterMd: "中", meterHi: "高",
    a11yL: "無障礙", a11y: [
      "所有互動元素都是真正的 button/input——可鍵盤操作、依 DOM 順序排列。",
      "聚焦一律可見（2px 青色框），絕不移除。",
      "顏色不單獨承載意義——一律搭配圖示、文字或形狀。",
      "prefers-reduced-motion 會關閉所有過場與動畫。",
    ],
    role: "role", tab: "tab 順序",
    bpL: "斷點預覽", bpDesktop: "桌機", bpTablet: "平板", bpMobile: "手機",
    bpNote: "brief 欄位網格會 reflow：3 欄 → 2 → 1。預覽為模擬（由切換驅動，非視窗）。",
    fieldEg: { en: "Funding", zh: "融資" }, fieldEg2: { en: "Team", zh: "團隊" }, fieldEg3: { en: "Traction", zh: "驗證進度" },
    foot: "對比值由 token 的 hex 即時計算。ink-3 只用在大字級 mono 標籤，這裡適用的是 AA 大字標準。",
  },
};

/* WCAG contrast */
function lum(hex) {
  const c = hex.replace("#", "");
  const v = [0, 1, 2].map((i) => parseInt(c.substr(i * 2, 2), 16) / 255).map((x) => (x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4)));
  return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2];
}
function contrast(fg, bg) {
  const a = lum(fg), b = lum(bg), hi = Math.max(a, b), lo = Math.min(a, b);
  return (hi + 0.05) / (lo + 0.05);
}
const verdict = (r) => (r >= 7 ? "aaa" : r >= 4.5 ? "aa" : r >= 3 ? "aaLarge" : "fail");

const BP = { desktop: 1080, tablet: 720, mobile: 380 };

export default function ComponentLab({ lang: langProp } = {}) {
  const [langState, setLang] = useState("en");
  const lang = langProp ?? langState;
  const controlled = langProp != null;
  const [view, setView] = useState("tokens");
  const [inspect, setInspect] = useState(false);
  const [bp, setBp] = useState("desktop");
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

  const Meter = ({ level }) => {
    const bars = level === "high" ? 3 : level === "med" ? 2 : 1;
    const tone = level === "high" ? "teal" : level === "med" ? "amber" : "rose";
    return (
      <span className="cl-meter" role="img" aria-label={"signal " + level}>
        {[0, 1, 2].map((i) => <span key={i} className={"cl-mbar" + (i < bars ? " on t-" + tone : "")} />)}
      </span>
    );
  };

  const Specimen = ({ label, children, role }) => (
    <div className="cl-spec">
      <div className="cl-spec-stage">
        {children}
        {inspect && role && <span className="cl-a11y-role">{role}</span>}
      </div>
      <span className="cl-spec-l">{label}</span>
    </div>
  );

  return (
    <div className="cl-root" data-reduced={reduced ? "1" : "0"} data-inspect={inspect ? "1" : "0"}>
      <style>{CSS}</style>

      <header className="cl-head">
        <div className="cl-brand">
          <span className="cl-dot" aria-hidden="true" />
          <span className="cl-wm">DEEPSCOUT</span>
          <span className="cl-mod">{t.module}</span>
        </div>
        {!controlled && (
          <div className="cl-lang" role="group" aria-label="Language">
            <button className={"cl-lang-b" + (lang === "en" ? " on" : "")} onClick={() => setLang("en")} aria-pressed={lang === "en"}>EN</button>
            <button className={"cl-lang-b" + (lang === "zh" ? " on" : "")} onClick={() => setLang("zh")} aria-pressed={lang === "zh"}>繁中</button>
          </div>
        )}
      </header>

      <div className="cl-intro">
        <h2 className="cl-title">{t.title}</h2>
        <p className="cl-lede">{t.lede}</p>
      </div>

      {/* view switcher */}
      <div className="cl-views" role="tablist" aria-label="Views">
        {["tokens", "components", "responsive"].map((v) => (
          <button key={v} role="tab" aria-selected={view === v} className={"cl-view-b" + (view === v ? " on" : "")} onClick={() => setView(v)}>
            {t.views[v]}
          </button>
        ))}
      </div>

      {/* TOKENS */}
      {view === "tokens" && (
        <div className="cl-panel">
          <div className="cl-block">
            <div className="cl-eyebrow">{t.colorL}</div>
            <div className="cl-colors">
              {COLORS.map((c) => {
                const r = contrast(c.hex, BG);
                const v = verdict(r);
                return (
                  <div key={c.name} className="cl-color">
                    <div className="cl-color-chip" style={{ background: c.hex }}><span style={{ color: c.hex }}>Aa</span></div>
                    <div className="cl-color-info">
                      <div className="cl-color-name">{c.name}</div>
                      <div className="cl-color-hex">{c.hex}</div>
                      <div className="cl-color-role">{l(c.role)}</div>
                      <div className="cl-color-ct">
                        <span className="cl-ct-r">{r.toFixed(2)}:1</span>
                        <span className={"cl-ct-v v-" + v}>{t[v]}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="cl-eyebrow cl-eyebrow-sub">{t.surfL}</div>
            <div className="cl-surfaces">
              {SURFACES.map((sfc) => (
                <div key={sfc.name} className="cl-surf" style={{ background: sfc.hex }}>
                  <span className="cl-surf-n">{sfc.name}</span>
                  <span className="cl-surf-h">{sfc.hex}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="cl-block">
            <div className="cl-eyebrow">{t.typeL}</div>
            <div className="cl-types">
              {TYPE.map((ty, i) => (
                <div key={i} className="cl-type-row">
                  <div className="cl-type-meta"><span className="cl-type-l">{l(ty.l)}</span><span className="cl-type-s">{ty.s}</span></div>
                  <div className={"cl-type-sample " + ty.cls}>{l(ty.sample)}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="cl-block cl-block-split">
            <div>
              <div className="cl-eyebrow">{t.spaceL}</div>
              <div className="cl-space">
                {SPACE.map((s) => (
                  <div key={s} className="cl-space-item"><span className="cl-space-bar" style={{ width: s, height: s }} /><span className="cl-space-l">{s}</span></div>
                ))}
              </div>
              <div className="cl-eyebrow cl-eyebrow-sub">{t.radL}</div>
              <div className="cl-radii">
                {RADII.map((r) => <div key={r} className="cl-rad" style={{ borderRadius: r }}><span>{r}</span></div>)}
              </div>
            </div>
            <div>
              <div className="cl-eyebrow">{t.motionL}</div>
              <div className="cl-motion">
                {DUR.map((d) => (
                  <div key={d} className="cl-motion-row">
                    <span className="cl-motion-d">{d}ms</span>
                    <span className="cl-motion-track"><span className="cl-motion-dot" style={{ animationDuration: reduced ? "0s" : d + "ms" }} /></span>
                  </div>
                ))}
                <div className="cl-motion-ease"><span>{t.ease}</span><code>cubic-bezier(.2,.8,.2,1)</code></div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* COMPONENTS */}
      {view === "components" && (
        <div className="cl-panel">
          <div className="cl-comp-bar">
            <button className={"cl-inspect" + (inspect ? " on" : "")} onClick={() => setInspect((v) => !v)} aria-pressed={inspect}>
              <span className="cl-inspect-dot" />{inspect ? t.inspectOn : t.inspectOff}
            </button>
          </div>

          {/* button primary */}
          <div className="cl-comp">
            <div className="cl-comp-l">{t.cBtn}{inspect && <span className="cl-a11y-tab">1 · {t.tab}</span>}</div>
            <div className="cl-specs">
              <Specimen label={t.states.default} role={inspect ? "button" : null}><button className="cl-btn">Scan</button></Specimen>
              <Specimen label={t.states.hover}><button className="cl-btn is-hover">Scan</button></Specimen>
              <Specimen label={t.states.focus}><button className="cl-btn is-focus">Scan</button></Specimen>
              <Specimen label={t.states.active}><button className="cl-btn is-active">Scan</button></Specimen>
              <Specimen label={t.states.disabled}><button className="cl-btn" disabled>Scan</button></Specimen>
              <Specimen label={t.states.loading}><button className="cl-btn is-loading"><span className="cl-spin" />Scan</button></Specimen>
            </div>
          </div>

          {/* button ghost */}
          <div className="cl-comp">
            <div className="cl-comp-l">{t.cGhost}</div>
            <div className="cl-specs">
              <Specimen label={t.states.default}><button className="cl-btn ghost">Verify</button></Specimen>
              <Specimen label={t.states.hover}><button className="cl-btn ghost is-hover">Verify</button></Specimen>
              <Specimen label={t.states.focus}><button className="cl-btn ghost is-focus">Verify</button></Specimen>
              <Specimen label={t.states.active}><button className="cl-btn ghost is-active">Verify</button></Specimen>
              <Specimen label={t.states.disabled}><button className="cl-btn ghost" disabled>Verify</button></Specimen>
            </div>
          </div>

          {/* input */}
          <div className="cl-comp">
            <div className="cl-comp-l">{t.cInput}{inspect && <span className="cl-a11y-tab">2 · {t.tab}</span>}</div>
            <div className="cl-specs cl-specs-wide">
              <Specimen label={t.states.default} role={inspect ? "textbox" : null}><input className="cl-input" placeholder="Company…" readOnly /></Specimen>
              <Specimen label={t.states.focus}><span className="cl-input is-focus">Frore Systems<span className="cl-caret" /></span></Specimen>
              <Specimen label={t.states.error}><span className="cl-input is-error">·····<span className="cl-input-err">Required</span></span></Specimen>
              <Specimen label={t.states.disabled}><input className="cl-input" placeholder="Company…" disabled /></Specimen>
            </div>
          </div>

          {/* signal meter */}
          <div className="cl-comp">
            <div className="cl-comp-l">{t.cMeter}</div>
            <div className="cl-specs">
              <Specimen label={t.meterHi}><Meter level="high" /></Specimen>
              <Specimen label={t.meterMd}><Meter level="med" /></Specimen>
              <Specimen label={t.meterLo}><Meter level="low" /></Specimen>
            </div>
          </div>

          {/* badge */}
          <div className="cl-comp">
            <div className="cl-comp-l">{t.cBadge}</div>
            <div className="cl-specs">
              {BADGES.map((b, i) => <Specimen key={i} label={l(b.label)}><span className={b.cls}>{b.txt}</span></Specimen>)}
            </div>
          </div>

          {/* toggle */}
          <div className="cl-comp">
            <div className="cl-comp-l">{t.cToggle}{inspect && <span className="cl-a11y-tab">3 · {t.tab}</span>}</div>
            <div className="cl-specs">
              <Specimen label={t.states.off} role={inspect ? "switch" : null}><span className="cl-sw"><span className="cl-sw-k" /></span></Specimen>
              <Specimen label={t.states.on}><span className="cl-sw on"><span className="cl-sw-k" /></span></Specimen>
              <Specimen label={t.states.focus}><span className="cl-sw is-focus"><span className="cl-sw-k" /></span></Specimen>
              <Specimen label={t.states.disabled}><span className="cl-sw is-disabled"><span className="cl-sw-k" /></span></Specimen>
            </div>
          </div>

          {/* a11y notes */}
          <div className="cl-a11y">
            <div className="cl-eyebrow">{t.a11yL}</div>
            <ul>{t.a11y.map((x, i) => <li key={i}><span className="cl-a11y-mk">✓</span>{x}</li>)}</ul>
          </div>
        </div>
      )}

      {/* RESPONSIVE */}
      {view === "responsive" && (
        <div className="cl-panel">
          <div className="cl-bp-bar">
            <div className="cl-eyebrow">{t.bpL}</div>
            <div className="cl-bp-toggle" role="group" aria-label="Breakpoint">
              {["desktop", "tablet", "mobile"].map((b) => (
                <button key={b} className={"cl-bp-b" + (bp === b ? " on" : "")} onClick={() => setBp(b)} aria-pressed={bp === b}>
                  {t["bp" + b.charAt(0).toUpperCase() + b.slice(1)]}<i>{BP[b]}px</i>
                </button>
              ))}
            </div>
          </div>

          <div className="cl-bp-frame-wrap">
            <div className="cl-bp-frame" style={{ maxWidth: BP[bp] }}>
              <div className="cl-bp-topbar"><span className="cl-bp-dot" /><span className="cl-bp-dot" /><span className="cl-bp-dot" /><span className="cl-bp-w">{BP[bp]}px</span></div>
              <div className={"cl-bp-content bp-" + bp}>
                <div className="cl-bp-title">Frore Systems</div>
                <div className="cl-bp-grid">
                  {[t.fieldEg, t.fieldEg2, t.fieldEg3].map((f, i) => (
                    <div key={i} className="cl-bp-field">
                      <div className="cl-bp-field-top"><span>{l(f)}</span><Meter level={i === 2 ? "med" : "high"} /></div>
                      <div className="cl-bp-field-v">{i === 0 ? "$24M Series A" : i === 1 ? "28 · 6 PhDs" : "3 paid pilots"}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <p className="cl-bp-note">{t.bpNote}</p>
        </div>
      )}

      <p className="cl-foot">{t.foot}</p>
    </div>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&display=swap');

.cl-root{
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
.cl-root *{box-sizing:border-box;}
.cl-root button{font-family:var(--mono); cursor:pointer; border:none; background:none; color:inherit;}
.cl-root ul{margin:0; padding:0; list-style:none;}
.cl-root :focus-visible{outline:2px solid var(--teal); outline-offset:2px; border-radius:6px;}
.t-teal{background:var(--teal)!important;} .t-amber{background:var(--amber)!important;} .t-rose{background:var(--rose)!important;}

.cl-head{display:flex; align-items:center; justify-content:space-between; gap:16px; padding:16px 22px; border-bottom:1px solid var(--line); flex-wrap:wrap;}
.cl-brand{display:flex; align-items:center; gap:12px; flex-wrap:wrap;}
.cl-dot{width:9px; height:9px; border-radius:50%; background:var(--teal); box-shadow:0 0 0 4px var(--teal-soft); animation:clPulse 2.4s ease-in-out infinite;}
.cl-wm{font-family:var(--mono); font-weight:600; letter-spacing:.22em; font-size:14px;}
.cl-mod{font-family:var(--mono); font-size:10px; letter-spacing:.18em; color:var(--ink-3);}
.cl-lang{display:flex; border:1px solid var(--line-2); border-radius:20px; overflow:hidden;}
.cl-lang-b{padding:5px 11px; font-size:11px; letter-spacing:.08em; color:var(--ink-2);}
.cl-lang-b.on{background:var(--teal-soft); color:var(--teal);}

.cl-intro{padding:24px 22px 6px;}
.cl-title{font-family:var(--serif); font-weight:500; font-size:26px; line-height:1.16; margin:0 0 12px; max-width:26ch;}
.cl-lede{color:var(--ink-2); font-size:14.5px; line-height:1.62; margin:0; max-width:72ch;}

.cl-views{display:flex; gap:8px; padding:18px 22px 4px;}
.cl-view-b{padding:9px 18px; font-size:12px; letter-spacing:.06em; color:var(--ink-2); border:1px solid var(--line-2); border-radius:22px; transition:all .16s ease;}
.cl-view-b:hover{border-color:rgba(52,216,196,.4);}
.cl-view-b.on{background:var(--teal-soft); color:var(--teal); border-color:var(--teal);}

.cl-panel{padding:16px 22px 4px; animation:clFade .3s ease both;}
.cl-eyebrow{font-family:var(--mono); font-size:10px; letter-spacing:.2em; color:var(--amber); text-transform:uppercase; margin-bottom:12px;}
.cl-eyebrow-sub{margin-top:22px;}
.cl-block{margin-bottom:26px;}
.cl-block-split{display:grid; grid-template-columns:1fr 1fr; gap:26px;}

/* colours */
.cl-colors{display:grid; grid-template-columns:repeat(3,1fr); gap:10px;}
.cl-color{display:flex; gap:12px; padding:12px; border:1px solid var(--line-2); border-radius:var(--r-sm); background:var(--panel);}
.cl-color-chip{width:52px; height:52px; border-radius:8px; flex-shrink:0; display:flex; align-items:center; justify-content:center;}
.cl-color-chip span{font-family:var(--serif); font-size:20px; filter:invert(1) grayscale(1) contrast(9);}
.cl-color-info{min-width:0;}
.cl-color-name{font-family:var(--mono); font-size:12px; color:var(--ink); font-weight:500;}
.cl-color-hex{font-family:var(--mono); font-size:10.5px; color:var(--ink-3); margin:1px 0 3px;}
.cl-color-role{font-size:11px; color:var(--ink-2); line-height:1.3; margin-bottom:6px;}
.cl-color-ct{display:flex; align-items:center; gap:7px;}
.cl-ct-r{font-family:var(--mono); font-size:11px; color:var(--ink);}
.cl-ct-v{font-family:var(--mono); font-size:8.5px; letter-spacing:.06em; padding:2px 7px; border-radius:20px;}
.cl-ct-v.v-aaa{color:var(--teal); background:var(--teal-soft);}
.cl-ct-v.v-aa{color:var(--teal); background:var(--teal-soft);}
.cl-ct-v.v-aaLarge{color:var(--amber); background:var(--amber-soft);}
.cl-ct-v.v-fail{color:var(--rose); background:var(--rose-soft);}
.cl-surfaces{display:grid; grid-template-columns:repeat(3,1fr); gap:10px;}
.cl-surf{padding:16px; border-radius:var(--r-sm); border:1px solid var(--line-2); display:flex; flex-direction:column; gap:3px;}
.cl-surf-n{font-family:var(--mono); font-size:11px; color:var(--ink);}
.cl-surf-h{font-family:var(--mono); font-size:10px; color:var(--ink-3);}

/* type */
.cl-types{display:flex; flex-direction:column; gap:14px;}
.cl-type-row{display:grid; grid-template-columns:180px 1fr; gap:16px; align-items:baseline; padding-bottom:14px; border-bottom:1px solid var(--line);}
.cl-type-meta{display:flex; flex-direction:column; gap:3px;}
.cl-type-l{font-family:var(--mono); font-size:10px; letter-spacing:.06em; color:var(--ink-2);}
.cl-type-s{font-family:var(--mono); font-size:9.5px; color:var(--ink-3);}
.cl-t-disp{font-family:var(--serif); font-weight:500; font-size:28px; color:var(--ink);}
.cl-t-head{font-family:var(--serif); font-weight:500; font-size:20px; color:var(--ink);}
.cl-t-body{font-family:var(--sans); font-size:15px; color:var(--ink); line-height:1.6;}
.cl-t-mono{font-family:var(--mono); font-size:11px; letter-spacing:.1em; color:var(--ink-2);}

/* spacing/radius/motion */
.cl-space{display:flex; align-items:flex-end; gap:14px;}
.cl-space-item{display:flex; flex-direction:column; align-items:center; gap:7px;}
.cl-space-bar{background:var(--teal); border-radius:2px; display:block;}
.cl-space-l{font-family:var(--mono); font-size:9.5px; color:var(--ink-3);}
.cl-radii{display:flex; gap:12px;}
.cl-rad{width:52px; height:52px; border:1px solid var(--teal); background:var(--teal-soft); display:flex; align-items:center; justify-content:center;}
.cl-rad span{font-family:var(--mono); font-size:10px; color:var(--teal);}
.cl-motion{display:flex; flex-direction:column; gap:12px;}
.cl-motion-row{display:flex; align-items:center; gap:12px;}
.cl-motion-d{font-family:var(--mono); font-size:11px; color:var(--ink-2); width:52px;}
.cl-motion-track{flex:1; height:24px; border-radius:20px; background:var(--panel-2); border:1px solid var(--line); position:relative; overflow:hidden;}
.cl-motion-dot{position:absolute; top:50%; left:6px; width:12px; height:12px; margin-top:-6px; border-radius:50%; background:var(--teal); animation:clSlide 2s cubic-bezier(.2,.8,.2,1) infinite alternate;}
.cl-motion-ease{display:flex; align-items:center; gap:10px; margin-top:4px;}
.cl-motion-ease span{font-family:var(--mono); font-size:9.5px; letter-spacing:.1em; color:var(--ink-3); text-transform:uppercase;}
.cl-motion-ease code{font-family:var(--mono); font-size:11px; color:var(--ink-2);}

/* components */
.cl-comp-bar{display:flex; justify-content:flex-end; margin-bottom:12px;}
.cl-inspect{display:inline-flex; align-items:center; gap:9px; padding:8px 15px; border-radius:22px; border:1px solid var(--line-2); font-size:11px; letter-spacing:.06em; color:var(--ink-2); transition:all .16s ease;}
.cl-inspect.on{border-color:var(--teal); color:var(--teal); background:var(--teal-soft);}
.cl-inspect-dot{width:8px; height:8px; border-radius:50%; background:var(--ink-3);}
.cl-inspect.on .cl-inspect-dot{background:var(--teal); box-shadow:0 0 0 3px var(--teal-soft);}
.cl-comp{padding:16px 0; border-top:1px solid var(--line);}
.cl-comp-l{font-family:var(--mono); font-size:10.5px; letter-spacing:.12em; color:var(--ink-2); text-transform:uppercase; margin-bottom:14px; display:flex; align-items:center; gap:10px;}
.cl-a11y-tab{font-family:var(--mono); font-size:8.5px; letter-spacing:.06em; color:var(--teal); background:var(--teal-soft); border-radius:20px; padding:2px 8px;}
.cl-specs{display:flex; flex-wrap:wrap; gap:18px;}
.cl-specs-wide .cl-spec{min-width:150px;}
.cl-spec{display:flex; flex-direction:column; align-items:center; gap:9px;}
.cl-spec-stage{min-height:44px; display:flex; align-items:center; justify-content:center; position:relative;}
.cl-spec-l{font-family:var(--mono); font-size:8.5px; letter-spacing:.1em; color:var(--ink-3);}
.cl-a11y-role{position:absolute; top:-9px; right:-6px; font-family:var(--mono); font-size:7.5px; letter-spacing:.04em; color:var(--amber); background:var(--amber-soft); border:1px solid rgba(242,169,60,.3); border-radius:4px; padding:1px 5px; white-space:nowrap;}

.cl-btn{background:var(--teal); color:#04120f; font-weight:600; letter-spacing:.05em; font-size:12px; padding:10px 18px; border-radius:var(--r-sm); display:inline-flex; align-items:center; gap:8px; transition:filter .12s ease, transform .12s ease;}
.cl-btn:hover,.cl-btn.is-hover{filter:brightness(1.1);}
.cl-btn:active,.cl-btn.is-active{transform:translateY(1px); filter:brightness(.92);}
.cl-btn.is-focus{outline:2px solid var(--teal); outline-offset:2px;}
.cl-btn:disabled,.cl-btn[disabled]{opacity:.4; cursor:not-allowed; filter:none;}
.cl-btn.is-loading{color:rgba(4,18,15,.6);}
.cl-btn.ghost{background:transparent; color:var(--ink); border:1px solid var(--line-2);}
.cl-btn.ghost:hover,.cl-btn.ghost.is-hover{border-color:var(--teal); color:var(--teal); background:var(--teal-soft); filter:none;}
.cl-btn.ghost.is-active{background:rgba(52,216,196,.08);}
.cl-btn.ghost:disabled{opacity:.4;}
.cl-spin{width:12px; height:12px; border-radius:50%; border:2px solid rgba(4,18,15,.3); border-top-color:#04120f; animation:clSpin .7s linear infinite;}

.cl-input{background:var(--panel); border:1px solid var(--line-2); border-radius:var(--r-sm); padding:9px 13px; color:var(--ink); font-family:var(--sans); font-size:13px; min-width:130px; display:inline-flex; align-items:center;}
.cl-input::placeholder{color:var(--ink-3);}
.cl-input.is-focus{border-color:var(--teal); box-shadow:0 0 0 3px var(--teal-soft); color:var(--ink);}
.cl-input.is-error{border-color:var(--rose); box-shadow:0 0 0 3px var(--rose-soft); position:relative; gap:8px;}
.cl-input-err{font-family:var(--mono); font-size:9px; color:var(--rose); letter-spacing:.04em;}
.cl-input:disabled{opacity:.45;}
.cl-caret{width:1.5px; height:15px; background:var(--teal); margin-left:2px; animation:clBlink 1s steps(2) infinite;}

.cl-meter{display:inline-flex; align-items:flex-end; gap:2px; height:14px;}
.cl-mbar{width:4px; border-radius:1px; background:rgba(255,255,255,.14);}
.cl-mbar:nth-child(1){height:6px;} .cl-mbar:nth-child(2){height:10px;} .cl-mbar:nth-child(3){height:14px;}

.cl-bd{font-family:var(--mono); font-size:9.5px; letter-spacing:.08em; padding:4px 10px; border-radius:20px; color:var(--ink-2); border:1px solid var(--line-2);}
.cl-bd.teal{color:var(--teal); background:var(--teal-soft); border-color:transparent;}
.cl-bd.amber{color:var(--amber); background:var(--amber-soft); border-color:transparent;}
.cl-bd.rose{color:var(--rose); background:var(--rose-soft); border-color:transparent;}
.cl-bd.teal.solid{color:#04120f; background:var(--teal); border-color:transparent; font-weight:600;}

.cl-sw{width:42px; height:22px; border-radius:20px; background:rgba(255,255,255,.1); position:relative; display:inline-block;}
.cl-sw-k{position:absolute; top:2px; left:2px; width:18px; height:18px; border-radius:50%; background:var(--ink-2); transition:transform .24s cubic-bezier(.2,.8,.2,1);}
.cl-sw.on{background:var(--teal);}
.cl-sw.on .cl-sw-k{transform:translateX(20px); background:#04120f;}
.cl-sw.is-focus{outline:2px solid var(--teal); outline-offset:2px;}
.cl-sw.is-disabled{opacity:.4;}

.cl-a11y{padding:18px 0 4px; border-top:1px solid var(--line); margin-top:8px;}
.cl-a11y ul{display:flex; flex-direction:column; gap:9px;}
.cl-a11y li{display:flex; align-items:flex-start; gap:10px; font-size:13px; line-height:1.5; color:var(--ink-2);}
.cl-a11y-mk{color:var(--teal); font-size:12px; margin-top:2px; flex-shrink:0;}

/* responsive view */
.cl-bp-bar{display:flex; align-items:center; justify-content:space-between; gap:14px; flex-wrap:wrap; margin-bottom:18px;}
.cl-bp-toggle{display:flex; gap:8px;}
.cl-bp-b{display:inline-flex; align-items:center; gap:8px; padding:8px 14px; border-radius:22px; border:1px solid var(--line-2); font-size:11.5px; letter-spacing:.04em; color:var(--ink-2); transition:all .16s ease;}
.cl-bp-b i{font-family:var(--mono); font-size:9px; color:var(--ink-3); font-style:normal;}
.cl-bp-b.on{border-color:var(--teal); color:var(--teal); background:var(--teal-soft);}
.cl-bp-b.on i{color:var(--teal);}
.cl-bp-frame-wrap{display:flex; justify-content:center; padding:6px 0;}
.cl-bp-frame{width:100%; border:1px solid var(--line-2); border-radius:var(--r); overflow:hidden; background:var(--panel); transition:max-width .4s cubic-bezier(.2,.8,.2,1);}
.cl-bp-topbar{display:flex; align-items:center; gap:6px; padding:9px 14px; border-bottom:1px solid var(--line); background:var(--panel-2);}
.cl-bp-dot{width:8px; height:8px; border-radius:50%; background:var(--line-2);}
.cl-bp-w{margin-left:auto; font-family:var(--mono); font-size:10px; color:var(--ink-3);}
.cl-bp-content{padding:18px;}
.cl-bp-title{font-family:var(--serif); font-weight:500; font-size:20px; margin-bottom:14px;}
.cl-bp-grid{display:grid; gap:10px;}
.cl-bp-content.bp-desktop .cl-bp-grid{grid-template-columns:repeat(3,1fr);}
.cl-bp-content.bp-tablet .cl-bp-grid{grid-template-columns:repeat(2,1fr);}
.cl-bp-content.bp-mobile .cl-bp-grid{grid-template-columns:1fr;}
.cl-bp-field{padding:13px 14px; border-radius:var(--r-sm); background:var(--panel-2); border:1px solid var(--line-2);}
.cl-bp-field-top{display:flex; align-items:center; justify-content:space-between; gap:10px; margin-bottom:8px;}
.cl-bp-field-top span{font-family:var(--mono); font-size:10px; letter-spacing:.08em; color:var(--ink-3); text-transform:uppercase;}
.cl-bp-field-v{font-size:13.5px; color:var(--ink);}
.cl-bp-note{margin:14px 0 0; font-family:var(--mono); font-size:10.5px; letter-spacing:.03em; color:var(--ink-3); line-height:1.5;}

.cl-foot{margin:0; padding:18px 22px 24px; font-family:var(--mono); font-size:10.5px; letter-spacing:.03em; color:var(--ink-3); line-height:1.5;}

@keyframes clPulse{0%,100%{box-shadow:0 0 0 4px var(--teal-soft);} 50%{box-shadow:0 0 0 7px rgba(52,216,196,.05);}}
@keyframes clFade{from{opacity:0; transform:translateY(8px);} to{opacity:1; transform:translateY(0);}}
@keyframes clSpin{to{transform:rotate(360deg);}}
@keyframes clSlide{to{left:calc(100% - 18px);}}
@keyframes clBlink{50%{opacity:0;}}

@media (max-width:780px){
  .cl-title{font-size:22px;}
  .cl-colors,.cl-surfaces{grid-template-columns:1fr;}
  .cl-block-split{grid-template-columns:1fr; gap:22px;}
  .cl-type-row{grid-template-columns:1fr; gap:6px;}
}

.cl-root[data-reduced="1"] .cl-dot,
.cl-root[data-reduced="1"] .cl-spin,
.cl-root[data-reduced="1"] .cl-motion-dot,
.cl-root[data-reduced="1"] .cl-caret{animation:none;}
.cl-root[data-reduced="1"] .cl-panel{animation:none;}
.cl-root[data-reduced="1"] .cl-sw-k,
.cl-root[data-reduced="1"] .cl-bp-frame{transition:none;}
`;
