import React, { useState, useEffect, useMemo, useRef, useCallback } from "react";
import { Link } from "react-router-dom";

/**
 * DeepScout — AI Risk & Guardrail Register (portfolio artifact)
 * Self-contained. Drop into any React 18 app. No external deps.
 *
 * Signature interaction: a Guardrails toggle moves every risk node across a
 * likelihood × impact matrix from its INHERENT position to its RESIDUAL position
 * (post-guardrail), recolouring by severity — making "controls that measurably
 * reduce risk" a visible action rather than a claim.
 *
 * World-consistent with the DeepScout Copilot: guardrails marked ● are the ones
 * actually shipped in that artifact (refusal, UNVERIFIED flags, human verify…).
 */

/* ------------------------------- demo data -------------------------------- */
const RISKS = [
  {
    id: "fabrication",
    cat: "model",
    name: { en: "Fabricated facts about a company", zh: "捏造公司事實" },
    failure: {
      en: "The model asserts a funding round, patent, or metric that does not exist, with fluent confidence.",
      zh: "模型以流暢的語氣，斷言一筆不存在的融資、專利或數據。",
    },
    manifest: {
      en: "A brief field reads as fact when no source supports it — the most damaging failure for a decision tool.",
      zh: "某個 brief 欄位在毫無來源支撐下被當成事實——這是決策工具最傷的失效。",
    },
    inherent: { l: 82, i: 88 },
    residual: { l: 20, i: 52 },
    guardrails: [
      { t: { en: "Every field requires a cited source", zh: "每個欄位都必須附引用來源" }, seen: true },
      { t: { en: "Uncorroborated fields are flagged UNVERIFIED, never stated as fact", zh: "未佐證欄位標記為未驗證，絕不當作事實" }, seen: true },
      { t: { en: "Refuse to write a brief when signal is insufficient", zh: "訊號不足時拒絕產出 brief" }, seen: true },
      { t: { en: "Confidence gating: low-confidence claims are visually demoted", zh: "信心門檻：低信心主張在視覺上降級" }, seen: true },
    ],
    residualNote: { en: "Residual is a subtle over-statement in a medium-confidence field, caught by human verify.", zh: "殘餘為中信心欄位的輕微誇大，由人工驗證攔截。" },
    monitor: { en: "Post-hoc fabrication-audit rate · unverified-flag honesty", zh: "事後捏造稽核率 · 未驗證旗標誠實率" },
    copilotLink: { href: "/copilot?state=insufficient", label: { en: "See the refusal in the Copilot", zh: "去 Copilot 看拒答狀態" } },
  },
  {
    id: "automation",
    cat: "human",
    name: { en: "Analyst over-trusts the brief", zh: "分析師過度信任 brief" },
    failure: {
      en: "A confident-looking summary is treated as ground truth and the recommendation is acted on without checks.",
      zh: "看起來很有把握的摘要被當成事實，未經查核就依建議行動。",
    },
    manifest: {
      en: "'Worth a call' is acted on while the UNVERIFIED fields go unread — the core danger of any decision copilot.",
      zh: "在未讀未驗證欄位下就對「值得深談」採取行動——這是決策副駕最核心的危險。",
    },
    inherent: { l: 88, i: 78 },
    residual: { l: 52, i: 50 },
    guardrails: [
      { t: { en: "Human-in-the-loop verify step before a field counts as confirmed", zh: "欄位須經人工驗證步驟才算確認" }, seen: true },
      { t: { en: "'The decision stays with the analyst' stated in the interface", zh: "介面明寫「決策權留在分析師」" }, seen: true },
      { t: { en: "Unverified fields are foregrounded, not buried", zh: "未驗證欄位被前景化，而非隱藏" }, seen: true },
      { t: { en: "Recommendation framed as a starting point, not a verdict", zh: "建議定位為起點，而非定論" }, seen: true },
    ],
    residualNote: { en: "A behavioural risk design can only reduce, not remove — hence medium residual.", zh: "設計只能降低、無法消除的行為風險——故殘餘為中。" },
    monitor: { en: "Verify-before-decision rate · % briefs with unverified fields reviewed", zh: "決策前驗證率 · 已檢視未驗證欄位的 brief 佔比" },
    copilotLink: { href: "/copilot?company=frore", label: { en: "See the verify step in a real brief", zh: "去 Copilot 看真實 brief 裡的驗證步驟" } },
  },
  {
    id: "hype",
    cat: "data",
    name: { en: "Press hype inflates traction", zh: "新聞聲量灌水驗證進度" },
    failure: {
      en: "PR-driven coverage makes a company look more proven than its real traction.",
      zh: "公關驅動的報導，讓公司看起來比實際驗證進度更成熟。",
    },
    manifest: {
      en: "A traction field overstates maturity because a press splash outweighs harder evidence.",
      zh: "因一則新聞聲量蓋過更硬的證據，驗證欄位高估了成熟度。",
    },
    inherent: { l: 80, i: 50 },
    residual: { l: 50, i: 20 },
    guardrails: [
      { t: { en: "PR and self-published sources are down-weighted", zh: "公關與自媒體來源降權" }, seen: false },
      { t: { en: "Traction claims require ≥2 independent source types", zh: "驗證主張需 ≥2 種獨立來源類型" }, seen: false },
      { t: { en: "Source type is shown on every field", zh: "每個欄位顯示來源類型" }, seen: true },
    ],
    residualNote: { en: "An early PR narrative on a genuinely thin company, softened by low confidence.", zh: "真實單薄公司的早期公關敘事，以低信心緩解。" },
    monitor: { en: "Source-diversity ratio · PR-only field share", zh: "來源多樣性比 · 純公關欄位佔比" },
    copilotLink: { href: "/copilot?company=brainchip", label: { en: "See a real hype-vs-signal case", zh: "去 Copilot 看真實的聲量 vs 訊號案例" } },
  },
  {
    id: "stale",
    cat: "data",
    name: { en: "Out-of-date signals", zh: "過期訊號" },
    failure: {
      en: "Funding, team, or status data is old, so the brief describes a company that no longer exists as shown.",
      zh: "融資、團隊或狀態資料過時，brief 描述的公司已非現況。",
    },
    manifest: {
      en: "A closed round reads as current, or a departed founder still appears active.",
      zh: "已結束的輪次被當成現行，或已離職的創辦人仍顯示在職。",
    },
    inherent: { l: 50, i: 52 },
    residual: { l: 22, i: 22 },
    guardrails: [
      { t: { en: "Confidence decays with data age", zh: "信心隨資料年齡衰減" }, seen: false },
      { t: { en: "Freshness tracked per field, re-scanned when stale", zh: "逐欄追蹤時效，過期即重新掃描" }, seen: false },
      { t: { en: "Source shown so recency can be judged", zh: "顯示來源以便判斷時效" }, seen: true },
    ],
    residualNote: { en: "Low once age-decay and re-scan are enforced.", zh: "加入資料時效衰減與重新掃描後，預期可降低過期訊號的風險，但仍取決於來源更新速度與掃描頻率。" },
    monitor: { en: "Median data-age at brief time · stale-field rate", zh: "brief 產出時的資料年齡中位數 · 過期欄位率" },
    copilotLink: { href: "/copilot?company=celestialai", label: { en: "See a real case: acquired mid-case-study", zh: "去 Copilot 看真實案例：撰寫期間被收購" } },
  },
  {
    id: "leak",
    cat: "security",
    name: { en: "Cross-tenant or private-note leakage", zh: "跨租戶或私人筆記外洩" },
    failure: {
      en: "A query, thesis, or private note surfaces where it shouldn't — across tenants or sessions.",
      zh: "查詢、命題或私人筆記出現在不該出現之處——跨租戶或跨工作階段。",
    },
    manifest: {
      en: "One team's confidential scouting thesis bleeds into another team's results.",
      zh: "某團隊的機密偵搜命題滲入另一團隊的結果。",
    },
    inherent: { l: 20, i: 84 },
    residual: { l: 20, i: 50 },
    guardrails: [
      { t: { en: "Tenant-scoped memory; no cross-session retention of private notes", zh: "記憶以租戶為界；不跨階段保留私人筆記" }, seen: false },
      { t: { en: "Access controls on every retrieval", zh: "每次檢索都有存取控管" }, seen: false },
      { t: { en: "Secret and PII redaction before the model sees inputs", zh: "在模型讀取輸入前先遮蔽機密與個資" }, seen: false },
    ],
    residualNote: { en: "Low likelihood by architecture; impact capped by redaction and scoping.", zh: "架構上機率低；影響由遮蔽與分域封頂。" },
    monitor: { en: "Access-audit pass rate · redaction coverage", zh: "存取稽核通過率 · 遮蔽覆蓋率" },
  },
  {
    id: "coverage",
    cat: "fairness",
    name: { en: "Under-covered markets read as low signal", zh: "低覆蓋市場被讀成低訊號" },
    failure: {
      en: "Sparse data for a region, language, or founder profile produces a systematically thinner brief.",
      zh: "某地區、語言或創辦人樣態的資料稀疏，系統性產出較單薄的 brief。",
    },
    manifest: {
      en: "A strong company in an under-indexed market reads as 'low signal' purely from data scarcity — a missed opportunity and a fairness problem.",
      zh: "低索引市場中的強公司，僅因資料稀缺被讀成「低訊號」——既是錯失機會，也是公平問題。",
    },
    inherent: { l: 50, i: 84 },
    residual: { l: 50, i: 54 },
    guardrails: [
      { t: { en: "Distinguish 'low signal' from 'low coverage' explicitly", zh: "明確區分「低訊號」與「低覆蓋」" }, seen: false },
      { t: { en: "Show data-density for the region and sector", zh: "顯示該地區與領域的資料密度" }, seen: false },
      { t: { en: "Multilingual source ingestion to widen coverage", zh: "多語來源攝取以擴大覆蓋" }, seen: false },
    ],
    residualNote: { en: "Hard to fully remove; transparency turns a silent bias into a visible caveat.", zh: "難以完全消除；透明化把沉默偏誤變成可見的警示。" },
    monitor: { en: "Coverage-density disclosure rate · signal-vs-coverage disambiguation", zh: "覆蓋密度揭露率 · 訊號與覆蓋的區辨率" },
  },
];

const COPY = {
  en: {
    module: "RISK & GUARDRAIL REGISTER",
    title: "Every AI risk maps to a guardrail that moves it",
    lede: "A decision copilot is a probabilistic system. This register names how DeepScout can fail and the designed control that pushes each risk out of the danger zone. Toggle the guardrails to see the shift.",
    guardrails: "Guardrails",
    off: "OFF",
    on: "ON",
    statHigh: "High-severity risks",
    statRed: "Residual vs inherent risk",
    likelihood: "LIKELIHOOD",
    impact: "IMPACT",
    lo: "LOW",
    md: "MED",
    hi: "HIGH",
    prompt: "Select a risk node",
    failLbl: "FAILURE MODE",
    manLbl: "IN DEEPSCOUT",
    gLbl: "GUARDRAILS",
    resLbl: "RESIDUAL",
    monLbl: "MONITOR",
    sevLbl: "Severity",
    shipped: "Shipped in Copilot",
    shippedNote: "● marks guardrails already shipped in the DeepScout Copilot.",
    reg: "FULL REGISTER",
    inh: "Inherent",
    res: "Residual",
    cat: { model: "MODEL", data: "DATA", human: "HUMAN", security: "SECURITY", fairness: "FAIRNESS" },
    tier: { critical: "CRITICAL", high: "HIGH", medium: "MEDIUM", low: "LOW" },
  },
  zh: {
    module: "風險與防護欄登錄",
    title: "對照 AI 風險與相應的控制措施",
    lede: "DeepScout 的輸出帶有不確定性。這份登錄整理可能的失效方式與對應控制；切換防護欄後，可以比較各項風險在模型中的固有位置與預期殘餘位置。",
    guardrails: "防護欄",
    off: "關",
    on: "開",
    statHigh: "高嚴重度風險",
    statRed: "殘餘 vs 固有風險",
    likelihood: "發生機率",
    impact: "衝擊",
    lo: "低",
    md: "中",
    hi: "高",
    prompt: "點選一個風險節點",
    failLbl: "失效模式",
    manLbl: "在 DEEPSCOUT 中",
    gLbl: "防護欄",
    resLbl: "殘餘風險",
    monLbl: "監測指標",
    sevLbl: "嚴重度",
    shipped: "Copilot 原型已呈現",
    shippedNote: "● 代表這項防護欄已呈現在 Copilot 原型的介面或操作流程中。",
    reg: "完整登錄",
    inh: "固有",
    res: "殘餘",
    cat: { model: "模型", data: "資料", human: "人為", security: "安全", fairness: "公平" },
    tier: { critical: "極高", high: "高", medium: "中", low: "低" },
  },
};

/* ------------------------------- helpers ---------------------------------- */
const score = (p) => (p.l * p.i) / 100;
const toneOf = (s) => (s >= 45 ? "rose" : s >= 20 ? "amber" : "teal");
const tierOf = (s) => (s >= 45 ? "critical" : s >= 30 ? "high" : s >= 15 ? "medium" : "low");
const CAT_TONE = { model: "teal", data: "amber", human: "teal", security: "rose", fairness: "amber" };

/* small severity meter (3 bars) driven by tier */
const TIER_BARS = { critical: 3, high: 3, medium: 2, low: 1 };
const TIER_TONE = { critical: "rose", high: "rose", medium: "amber", low: "teal" };
function TierMeter({ tier, label }) {
  const bars = TIER_BARS[tier];
  const tone = TIER_TONE[tier];
  return (
    <span className="rg-meter" role="img" aria-label={label}>
      {[0, 1, 2].map((n) => (
        <span key={n} className={"rg-bar" + (n < bars ? " on rg-t-" + tone : "")} />
      ))}
    </span>
  );
}

const IconShield = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 3l7 3v5c0 4.4-3 8.3-7 10-4-1.7-7-5.6-7-10V6l7-3z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const IconArrowUpRight = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M7 17L17 7M9 7h8v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* ------------------------------- component -------------------------------- */
export default function RiskGuardrailRegister({ lang: langProp } = {}) {
  const [langState, setLang] = useState("en");
  const lang = langProp ?? langState;
  const controlled = langProp != null;
  const [on, setOn] = useState(false); // guardrails engaged
  const [sel, setSel] = useState("automation");
  const [hover, setHover] = useState(null);
  const [reduced, setReduced] = useState(false);
  const t = COPY[lang];

  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    const set = () => setReduced(m.matches);
    set();
    m.addEventListener?.("change", set);
    return () => m.removeEventListener?.("change", set);
  }, []);

  const pos = useCallback((r) => (on ? r.residual : r.inherent), [on]);
  const l = (v) => (v && typeof v === "object" && !("l" in v) ? v[lang] : v);

  const stats = useMemo(() => {
    const sumI = RISKS.reduce((a, r) => a + score(r.inherent), 0);
    const sumR = RISKS.reduce((a, r) => a + score(r.residual), 0);
    const reduction = Math.round((1 - sumR / sumI) * 100);
    const highNow = RISKS.filter((r) => score(pos(r)) >= 30).length;
    const highOff = RISKS.filter((r) => score(r.inherent) >= 30).length;
    return { reduction, highNow, highOff };
  }, [pos]);

  const selRisk = RISKS.find((r) => r.id === sel);
  const selTier = { inh: tierOf(score(selRisk.inherent)), res: tierOf(score(selRisk.residual)) };

  return (
    <div className="rg-root" data-reduced={reduced ? "1" : "0"}>
      <style>{CSS}</style>

      <header className="rg-head">
        <div className="rg-brand">
          <span className="rg-dot" aria-hidden="true" />
          <span className="rg-wm">DEEPSCOUT</span>
          <span className="rg-mod">{t.module}</span>
        </div>
        {!controlled && (
          <div className="rg-lang" role="group" aria-label="Language">
            <button className={"rg-lang-b" + (lang === "en" ? " on" : "")} onClick={() => setLang("en")} aria-pressed={lang === "en"}>EN</button>
            <button className={"rg-lang-b" + (lang === "zh" ? " on" : "")} onClick={() => setLang("zh")} aria-pressed={lang === "zh"}>繁中</button>
          </div>
        )}
      </header>

      <div className="rg-intro">
        <h2 className="rg-title">{t.title}</h2>
        <p className="rg-lede">{t.lede}</p>
      </div>

      {/* control bar */}
      <div className="rg-controls">
        <button
          className={"rg-switch" + (on ? " engaged" : "")}
          role="switch"
          aria-checked={on}
          onClick={() => setOn((v) => !v)}
        >
          <span className="rg-switch-l">{t.guardrails}</span>
          <span className="rg-track"><span className="rg-knob" /></span>
          <span className="rg-switch-s">{on ? t.on : t.off}</span>
        </button>

        <div className="rg-stats">
          <div className="rg-stat">
            <span className="rg-stat-n" data-tone={stats.highNow > 0 ? "rose" : "teal"}>{stats.highNow}</span>
            <span className="rg-stat-l">{t.statHigh}<em> · {t.inh} {stats.highOff}</em></span>
          </div>
          <div className="rg-stat">
            <span className="rg-stat-n" data-tone="teal">↓{stats.reduction}%</span>
            <span className="rg-stat-l">{t.statRed}</span>
          </div>
        </div>
      </div>

      {/* matrix + detail */}
      <div className="rg-grid">
        <div className="rg-matrix-wrap">
          <div className="rg-axis-y">
            <span>{t.impact}</span>
            <div className="rg-axis-ticks"><i>{t.hi}</i><i>{t.md}</i><i>{t.lo}</i></div>
          </div>

          <div className="rg-plot" role="group" aria-label="Risk matrix">
            <div className="rg-plot-bg" aria-hidden="true" />
            <div className="rg-plot-lines" aria-hidden="true">
              <span /><span /><span /><span />
            </div>

            {/* shift vector + ghost for selected */}
            {selRisk && (
              <svg className="rg-vec" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                <defs>
                  <marker id="rgArrow" markerWidth="5" markerHeight="5" refX="3" refY="2.5" orient="auto">
                    <path d="M0,0 L5,2.5 L0,5 Z" fill="var(--teal)" />
                  </marker>
                </defs>
                <line
                  x1={selRisk.inherent.l} y1={100 - selRisk.inherent.i}
                  x2={selRisk.residual.l} y2={100 - selRisk.residual.i}
                  className="rg-vec-line" markerEnd="url(#rgArrow)"
                />
                <circle
                  cx={on ? selRisk.inherent.l : selRisk.residual.l}
                  cy={on ? 100 - selRisk.inherent.i : 100 - selRisk.residual.i}
                  r="1.6" className="rg-ghost"
                />
              </svg>
            )}

            {RISKS.map((r) => {
              const p = pos(r);
              const tone = toneOf(score(p));
              const isSel = sel === r.id;
              const showLabel = isSel || hover === r.id;
              return (
                <button
                  key={r.id}
                  className={"rg-node rg-t-" + tone + (isSel ? " sel" : "")}
                  style={{ left: p.l + "%", top: 100 - p.i + "%" }}
                  onClick={() => setSel(r.id)}
                  onMouseEnter={() => setHover(r.id)}
                  onMouseLeave={() => setHover(null)}
                  aria-pressed={isSel}
                  aria-label={l(r.name) + " — " + t.likelihood + " " + Math.round(p.l) + ", " + t.impact + " " + Math.round(p.i)}
                >
                  <span className="rg-node-dot" />
                  {showLabel && <span className="rg-node-tip">{l(r.name)}</span>}
                </button>
              );
            })}
          </div>

          <div className="rg-axis-x">
            <div className="rg-axis-ticks x"><i>{t.lo}</i><i>{t.md}</i><i>{t.hi}</i></div>
            <span>{t.likelihood}</span>
          </div>
        </div>

        {/* detail panel */}
        <aside className="rg-detail">
          {selRisk && (
            <div className="rg-detail-in" key={selRisk.id}>
              <div className="rg-detail-tags">
                <span className="rg-cat"><span className={"rg-cat-dot rg-t-" + CAT_TONE[selRisk.cat]} />{t.cat[selRisk.cat]}</span>
                <span className="rg-sev">
                  {t.sevLbl}: <b className={"rg-t-txt-" + TIER_TONE[selTier.inh]}>{t.tier[selTier.inh]}</b>
                  <span className="rg-arrow">→</span>
                  <b className={"rg-t-txt-" + TIER_TONE[selTier.res]}>{t.tier[selTier.res]}</b>
                </span>
              </div>

              <h3 className="rg-detail-name">{l(selRisk.name)}</h3>

              <div className="rg-seg">
                <div className="rg-seg-l">{t.failLbl}</div>
                <p className="rg-seg-b">{l(selRisk.failure)}</p>
              </div>
              <div className="rg-seg">
                <div className="rg-seg-l">{t.manLbl}</div>
                <p className="rg-seg-b rg-seg-man">{l(selRisk.manifest)}</p>
              </div>

              <div className="rg-seg">
                <div className="rg-seg-l">{t.gLbl}</div>
                <ul className="rg-guards">
                  {selRisk.guardrails.map((g, i) => (
                    <li key={i} className="rg-guard">
                      <IconShield />
                      <span className="rg-guard-t">{l(g.t)}</span>
                      {g.seen && <span className="rg-shipped">●&nbsp;{t.shipped}</span>}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rg-seg rg-res-box">
                <div className="rg-seg-l">{t.resLbl}</div>
                <p className="rg-seg-b">{l(selRisk.residualNote)}</p>
                <div className="rg-mon"><span className="rg-mon-l">{t.monLbl}</span>{l(selRisk.monitor)}</div>
              </div>

              {selRisk.copilotLink && (
                <Link to={selRisk.copilotLink.href} className="rg-copilot-link">
                  {l(selRisk.copilotLink.label)}
                  <IconArrowUpRight />
                </Link>
              )}
            </div>
          )}
        </aside>
      </div>

      {/* full register */}
      <div className="rg-reg">
        <div className="rg-reg-h">{t.reg}</div>
        <div className="rg-reg-list">
          {RISKS.map((r) => {
            const ti = tierOf(score(r.inherent));
            const tr = tierOf(score(r.residual));
            return (
              <button
                key={r.id}
                className={"rg-reg-row" + (sel === r.id ? " sel" : "")}
                onClick={() => setSel(r.id)}
                aria-pressed={sel === r.id}
              >
                <span className="rg-reg-cat"><span className={"rg-cat-dot rg-t-" + CAT_TONE[r.cat]} />{t.cat[r.cat]}</span>
                <span className="rg-reg-name">{l(r.name)}</span>
                <span className="rg-reg-shift">
                  <span className="rg-reg-tier"><TierMeter tier={ti} label={t.inh + " " + t.tier[ti]} /><em>{t.tier[ti]}</em></span>
                  <span className="rg-reg-ar">→</span>
                  <span className="rg-reg-tier"><TierMeter tier={tr} label={t.res + " " + t.tier[tr]} /><em>{t.tier[tr]}</em></span>
                </span>
                <span className="rg-reg-g">{r.guardrails.length} <span className="rg-reg-g-l">guardrails</span></span>
              </button>
            );
          })}
        </div>
        <p className="rg-foot">{t.shippedNote}</p>
      </div>
    </div>
  );
}

/* --------------------------------- styles --------------------------------- */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;1,6..72,400&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&display=swap');

.rg-root{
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
  max-width:960px; margin:0 auto; color:var(--ink); font-family:var(--sans);
  background:radial-gradient(120% 90% at 85% -10%, #141b2a 0%, var(--bg) 55%);
  border:1px solid var(--line-2); border-radius:20px; overflow:hidden;
  box-shadow:0 24px 70px -30px rgba(0,0,0,.8);
}
.rg-root *{box-sizing:border-box;}
.rg-root button{font-family:var(--mono); cursor:pointer; border:none; background:none; color:inherit;}
.rg-root :focus-visible{outline:2px solid var(--teal); outline-offset:2px; border-radius:4px;}

.rg-t-teal{--tone:var(--teal); --tone-soft:var(--teal-soft);}
.rg-t-amber{--tone:var(--amber); --tone-soft:var(--amber-soft);}
.rg-t-rose{--tone:var(--rose); --tone-soft:var(--rose-soft);}
.rg-t-txt-teal{color:var(--teal);} .rg-t-txt-amber{color:var(--amber);} .rg-t-txt-rose{color:var(--rose);}

/* header */
.rg-head{display:flex; align-items:center; justify-content:space-between; gap:16px;
  padding:16px 22px; border-bottom:1px solid var(--line); flex-wrap:wrap;}
.rg-brand{display:flex; align-items:center; gap:12px; flex-wrap:wrap;}
.rg-dot{width:9px; height:9px; border-radius:50%; background:var(--amber);
  box-shadow:0 0 0 4px var(--amber-soft); animation:rgPulse 2.4s ease-in-out infinite;}
.rg-wm{font-family:var(--mono); font-weight:600; letter-spacing:.22em; font-size:14px;}
.rg-mod{font-family:var(--mono); font-size:10.5px; letter-spacing:.2em; color:var(--ink-3);}
.rg-lang{display:flex; border:1px solid var(--line-2); border-radius:20px; overflow:hidden;}
.rg-lang-b{padding:5px 11px; font-size:11px; letter-spacing:.08em; color:var(--ink-2);}
.rg-lang-b.on{background:var(--teal-soft); color:var(--teal);}

/* intro */
.rg-intro{padding:24px 22px 4px;}
.rg-title{font-family:var(--serif); font-weight:500; font-size:27px; line-height:1.15; margin:0 0 12px; max-width:26ch;}
.rg-lede{color:var(--ink-2); font-size:14.5px; line-height:1.62; margin:0; max-width:70ch;}

/* controls */
.rg-controls{display:flex; align-items:center; justify-content:space-between; gap:20px;
  padding:20px 22px; flex-wrap:wrap;}
.rg-switch{display:inline-flex; align-items:center; gap:12px; padding:10px 16px 10px 18px;
  border:1px solid var(--line-2); border-radius:40px; background:var(--panel); transition:border-color .2s ease;}
.rg-switch.engaged{border-color:rgba(52,216,196,.4); background:var(--teal-soft);}
@media (pointer: coarse){
  .rg-switch{padding:13px 16px 13px 18px;}
}
.rg-switch-l{font-family:var(--mono); font-size:11px; letter-spacing:.16em; text-transform:uppercase; color:var(--ink);}
.rg-track{width:42px; height:22px; border-radius:20px; background:rgba(255,255,255,.1);
  position:relative; transition:background .2s ease;}
.rg-switch.engaged .rg-track{background:var(--teal);}
.rg-knob{position:absolute; top:2px; left:2px; width:18px; height:18px; border-radius:50%;
  background:var(--ink-2); transition:transform .24s cubic-bezier(.2,.8,.2,1), background .2s ease;}
.rg-switch.engaged .rg-knob{transform:translateX(20px); background:#04120f;}
.rg-switch-s{font-family:var(--mono); font-size:11px; letter-spacing:.14em; color:var(--ink-3); min-width:26px;}
.rg-switch.engaged .rg-switch-s{color:var(--teal);}

.rg-stats{display:flex; gap:26px;}
.rg-stat{display:flex; flex-direction:column; gap:3px; text-align:right;}
.rg-stat-n{font-family:var(--serif); font-weight:500; font-size:30px; line-height:1; transition:color .3s ease;}
.rg-stat-n[data-tone="rose"]{color:var(--rose);}
.rg-stat-n[data-tone="teal"]{color:var(--teal);}
.rg-stat-l{font-family:var(--mono); font-size:9.5px; letter-spacing:.12em; color:var(--ink-3); text-transform:uppercase;}
.rg-stat-l em{color:var(--ink-3); opacity:.7; font-style:normal;}

/* matrix layout */
.rg-grid{display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1.05fr); gap:22px; padding:4px 22px 8px; align-items:start;}
.rg-matrix-wrap{display:grid; grid-template-columns:26px 1fr; grid-template-rows:1fr 26px; gap:8px;}
.rg-axis-y{grid-column:1; grid-row:1; display:flex; flex-direction:column; align-items:center; justify-content:space-between;}
.rg-axis-y > span{writing-mode:vertical-rl; transform:rotate(180deg); font-family:var(--mono);
  font-size:9.5px; letter-spacing:.18em; color:var(--ink-3);}
.rg-axis-ticks{display:flex; flex-direction:column; justify-content:space-between; height:100%;
  position:absolute;}
.rg-axis-y{position:relative;}
.rg-axis-y .rg-axis-ticks{right:0; top:0;}
.rg-axis-ticks i{font-family:var(--mono); font-size:8.5px; letter-spacing:.1em; color:var(--ink-3); font-style:normal;}
.rg-axis-ticks.x{flex-direction:row; width:100%; position:static;}

.rg-plot{grid-column:2; grid-row:1; position:relative; aspect-ratio:1/.82; min-height:260px;
  border:1px solid var(--line-2); border-radius:var(--r); overflow:hidden;}
.rg-plot-bg{position:absolute; inset:0;
  background:
    radial-gradient(120% 120% at 100% 0%, var(--rose-soft) 0%, transparent 42%),
    radial-gradient(120% 120% at 0% 100%, var(--teal-soft) 0%, transparent 45%),
    linear-gradient(135deg, rgba(52,216,196,.03), rgba(226,122,114,.05));}
.rg-plot-lines{position:absolute; inset:0;}
.rg-plot-lines span{position:absolute; background:var(--line);}
.rg-plot-lines span:nth-child(1){left:33.33%; top:0; bottom:0; width:1px;}
.rg-plot-lines span:nth-child(2){left:66.66%; top:0; bottom:0; width:1px;}
.rg-plot-lines span:nth-child(3){top:33.33%; left:0; right:0; height:1px;}
.rg-plot-lines span:nth-child(4){top:66.66%; left:0; right:0; height:1px;}

.rg-vec{position:absolute; inset:0; width:100%; height:100%; pointer-events:none; overflow:visible;}
.rg-vec-line{stroke:var(--teal); stroke-width:.5; stroke-dasharray:2 2; opacity:.55;
  transition:opacity .3s ease;}
.rg-ghost{fill:none; stroke:var(--ink-3); stroke-width:.5; stroke-dasharray:1.5 1.5; opacity:.7;}

.rg-node{position:absolute; width:26px; height:26px; transform:translate(-50%,-50%);
  transition:left .6s cubic-bezier(.4,0,.2,1), top .6s cubic-bezier(.4,0,.2,1);
  display:flex; align-items:center; justify-content:center; z-index:2;}
.rg-node-dot{width:13px; height:13px; border-radius:50%; background:var(--tone);
  box-shadow:0 0 0 4px var(--tone-soft); transition:background .5s ease, box-shadow .3s ease, transform .2s ease;}
.rg-node:hover .rg-node-dot{transform:scale(1.15);}
.rg-node.sel{z-index:5;}
.rg-node.sel .rg-node-dot{box-shadow:0 0 0 5px var(--tone-soft), 0 0 0 6px var(--tone); transform:scale(1.1);}
.rg-node-tip{position:absolute; bottom:calc(100% + 4px); left:50%; transform:translateX(-50%);
  white-space:nowrap; font-family:var(--sans); font-size:11px; color:var(--ink);
  background:var(--panel-2); border:1px solid var(--line-2); border-radius:6px; padding:4px 9px;
  box-shadow:0 8px 20px -8px rgba(0,0,0,.7); z-index:6;}

.rg-axis-x{grid-column:2; grid-row:2; display:flex; flex-direction:column; align-items:center; gap:3px;}
.rg-axis-x > span{font-family:var(--mono); font-size:9.5px; letter-spacing:.18em; color:var(--ink-3);}

/* detail */
.rg-detail{background:var(--panel); border:1px solid var(--line-2); border-radius:var(--r);
  padding:18px 19px; min-height:260px;}
.rg-detail-in{animation:rgFade .32s ease both;}
.rg-detail-tags{display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap; margin-bottom:12px;}
.rg-cat{display:inline-flex; align-items:center; gap:7px; font-family:var(--mono); font-size:10px;
  letter-spacing:.14em; color:var(--ink-2); border:1px solid var(--line-2); border-radius:20px; padding:4px 10px;}
.rg-cat-dot{width:6px; height:6px; border-radius:50%; background:var(--tone);}
.rg-sev{font-family:var(--mono); font-size:10px; letter-spacing:.08em; color:var(--ink-3); display:inline-flex; align-items:center; gap:6px;}
.rg-sev b{font-weight:600;}
.rg-arrow{color:var(--ink-3);}
.rg-detail-name{font-family:var(--serif); font-weight:500; font-size:22px; line-height:1.2; margin:0 0 16px;}
.rg-seg{margin-bottom:15px;}
.rg-seg-l{font-family:var(--mono); font-size:9.5px; letter-spacing:.16em; color:var(--amber); text-transform:uppercase; margin-bottom:7px;}
.rg-seg-b{margin:0; font-size:13.5px; line-height:1.55; color:var(--ink-2);}
.rg-seg-man{color:var(--ink); font-family:var(--serif); font-size:15px; line-height:1.5;}
.rg-guards{list-style:none; margin:0; padding:0; display:flex; flex-direction:column; gap:8px;}
.rg-guard{display:flex; align-items:flex-start; gap:9px; font-size:13px; line-height:1.45; color:var(--ink);}
.rg-guard svg{color:var(--teal); flex-shrink:0; margin-top:2px;}
.rg-guard-t{flex:1;}
.rg-shipped{font-family:var(--mono); font-size:8.5px; letter-spacing:.08em; color:var(--teal);
  background:var(--teal-soft); border-radius:20px; padding:2px 8px; white-space:nowrap; align-self:flex-start; margin-top:1px;}
.rg-res-box{background:var(--panel-2); border:1px solid var(--line); border-radius:var(--r-sm); padding:13px 14px; margin-bottom:0;}
.rg-res-box .rg-seg-b{color:var(--ink);}
.rg-mon{margin-top:11px; font-family:var(--mono); font-size:11px; letter-spacing:.02em; color:var(--ink-3); line-height:1.5;}
.rg-copilot-link{
  display:flex; align-items:center; justify-content:center; gap:7px; margin-top:14px;
  padding:11px 16px; border:1px solid rgba(52,216,196,.35); border-radius:20px;
  font-family:var(--mono); font-size:11.5px; letter-spacing:.03em; color:var(--teal);
  text-decoration:none; transition:background .16s ease, border-color .16s ease;
}
.rg-copilot-link:hover{background:var(--teal-soft); border-color:var(--teal);}
.rg-copilot-link svg{width:12px; height:12px; flex-shrink:0;}
.rg-mon-l{display:block; font-size:9px; letter-spacing:.16em; color:var(--ink-3); opacity:.7; margin-bottom:3px;}

/* register */
.rg-reg{padding:14px 22px 24px;}
.rg-reg-h{font-family:var(--mono); font-size:10px; letter-spacing:.22em; color:var(--amber); text-transform:uppercase; margin:10px 0 12px;}
.rg-reg-list{border:1px solid var(--line); border-radius:var(--r); overflow:hidden;}
.rg-reg-row{display:grid; grid-template-columns:112px 1fr auto auto; gap:16px; align-items:center; width:100%; text-align:left;
  padding:13px 16px; border-bottom:1px solid var(--line); background:var(--panel); transition:background .16s ease;}
.rg-reg-row:last-child{border-bottom:none;}
.rg-reg-row:hover{background:var(--panel-2);}
.rg-reg-row.sel{background:var(--panel-2); box-shadow:inset 3px 0 0 var(--teal);}
.rg-reg-cat{display:inline-flex; align-items:center; gap:7px; font-family:var(--mono); font-size:9.5px; letter-spacing:.1em; color:var(--ink-2);}
.rg-reg-name{font-family:var(--sans); font-size:13.5px; color:var(--ink);}
.rg-reg-shift{display:inline-flex; align-items:center; gap:10px;}
.rg-reg-tier{display:inline-flex; align-items:center; gap:6px;}
.rg-reg-tier em{font-family:var(--mono); font-size:9px; letter-spacing:.08em; color:var(--ink-3); font-style:normal; min-width:44px;}
.rg-reg-ar{color:var(--ink-3); font-family:var(--mono); font-size:11px;}
.rg-reg-g{font-family:var(--mono); font-size:12px; color:var(--ink); white-space:nowrap;}
.rg-reg-g-l{font-size:9px; letter-spacing:.1em; color:var(--ink-3);}
.rg-foot{margin:14px 0 0; font-family:var(--mono); font-size:10.5px; letter-spacing:.04em; color:var(--ink-3);}

/* meter */
.rg-meter{display:inline-flex; align-items:flex-end; gap:2px; height:11px;}
.rg-bar{width:3px; border-radius:1px; background:rgba(255,255,255,.14);}
.rg-bar:nth-child(1){height:5px;} .rg-bar:nth-child(2){height:8px;} .rg-bar:nth-child(3){height:11px;}
.rg-bar.on.rg-t-teal{background:var(--teal);} .rg-bar.on.rg-t-amber{background:var(--amber);} .rg-bar.on.rg-t-rose{background:var(--rose);}

@keyframes rgPulse{0%,100%{box-shadow:0 0 0 4px var(--amber-soft);} 50%{box-shadow:0 0 0 7px rgba(242,169,60,.05);}}
@keyframes rgFade{from{opacity:0; transform:translateY(6px);} to{opacity:1; transform:translateY(0);}}

/* responsive */
/* dense two-pane matrix stacks at lg: below ~900px the side-by-side plot gets
   too narrow and node tooltips crowd, so tablet portrait gets a full-width plot. */
@media (max-width:900px){
  .rg-grid{grid-template-columns:1fr; gap:26px;}
  .rg-plot{min-height:0;}
  .rg-matrix-wrap{grid-template-columns:20px 1fr;}
}
@media (max-width:768px){
  .rg-controls{gap:16px;}
  .rg-stats{gap:20px;}
  .rg-title{font-size:23px;}
  .rg-reg-row{grid-template-columns:1fr auto; gap:10px 12px; row-gap:8px;}
  .rg-reg-cat{order:1;} .rg-reg-g{order:2; text-align:right;}
  .rg-reg-name{order:3; grid-column:1 / -1;}
  .rg-reg-shift{order:4; grid-column:1 / -1;}
}
@media (max-width:460px){
  .rg-stat-n{font-size:24px;}
  .rg-reg-tier em{min-width:0;}
}

/* reduced motion */
.rg-root[data-reduced="1"] .rg-dot{animation:none;}
.rg-root[data-reduced="1"] .rg-node{transition:none;}
.rg-root[data-reduced="1"] .rg-knob{transition:none;}
.rg-root[data-reduced="1"] .rg-detail-in{animation:none;}
`;
