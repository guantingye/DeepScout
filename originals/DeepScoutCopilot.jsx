import React, { useState, useEffect, useRef, useCallback } from "react";

/**
 * DeepScout — AI Scouting Copilot (portfolio artifact)
 * Self-contained. Drop into any React 18 app. No external deps.
 *
 * Demonstrates AI-product-design patterns for deep-tech scouting:
 *  - simulated signal-decode streaming
 *  - structured brief output with per-field source + confidence
 *  - honest uncertainty: UNVERIFIED / CONFLICTING flags
 *  - human-in-the-loop: verify a field, flag inaccuracy, re-scan
 *  - designed AI states: high / low confidence, insufficient-signal refusal, feed timeout
 *
 * Deployable "simulated" build (static-host safe). To go live later,
 * replace runScan's freeform branch with a call to a serverless proxy.
 */

/* ----------------------------- bilingual copy ----------------------------- */
const COPY = {
  en: {
    wordmark: "DEEPSCOUT",
    kicker: "AI SCOUTING COPILOT",
    feeds: "SIGNAL FEEDS",
    feedList: ["FUNDING", "PATENTS", "NEWS", "TEAM"],
    inputLabel: "Company, technology, or thesis to scout",
    placeholder: "e.g. solid-state cooling for AI data centers",
    scan: "Scan signals",
    presets: "Try a scouted company",
    states: "Show designed states",
    stLow: "Low-confidence query",
    stNone: "Insufficient signal",
    stErr: "Feed timeout",
    scanning1: "SCANNING SIGNAL SOURCES",
    scanning2: "RESOLVING STRUCTURED BRIEF",
    idleTitle: "Turn a fuzzy name into a decision-ready brief",
    idleBody:
      "DeepScout reads funding, patents, news, and team signals, then resolves them into a structured brief — each field carries its source and a confidence read, and anything it can't verify is flagged for a human.",
    snapshot: "SNAPSHOT",
    stage: "Stage",
    sector: "Sector",
    founded: "Founded",
    hq: "HQ",
    team: "Team",
    summary: "SIGNAL SUMMARY",
    evidence: "STRUCTURED EVIDENCE",
    source: "Source",
    conf: "Confidence",
    open: "Open questions",
    unverified: "UNVERIFIED",
    conflicting: "CONFLICTING SIGNAL",
    verifiedByYou: "Verified by you",
    verify: "Mark verified",
    reco: "RECOMMENDED NEXT MOVE",
    call: "Worth a call",
    monitor: "Monitor",
    pass: "Pass for now",
    hitl: "This brief is a starting point. The decision stays with the analyst.",
    aVerify: "Verify a field",
    aFlag: "Flag inaccuracy",
    aRescan: "Re-scan",
    flagged: "Flagged for human review",
    lowTitle: "Thin public signal",
    lowBody:
      "Not enough corroborated public data to write a confident brief. What exists is shown below and marked unverified — treat as a lead, not a conclusion.",
    noneTitle: "Insufficient signal — no brief written",
    noneBody:
      "DeepScout found too little corroborated data to answer responsibly, so it will not fabricate a brief. Narrow the query, or route to manual research.",
    errTitle: "A signal source timed out",
    errBody:
      "The news feed did not respond, so this brief would be incomplete. Retry the scan, or narrow the query to sources that are responding.",
    retry: "Retry scan",
    conf_high: "High",
    conf_med: "Medium",
    conf_low: "Low",
    read: "signal",
  },
  zh: {
    wordmark: "DEEPSCOUT",
    kicker: "AI 情報偵搜副駕",
    feeds: "訊號源",
    feedList: ["融資", "專利", "新聞", "團隊"],
    inputLabel: "要偵搜的公司、技術或命題",
    placeholder: "例如：AI 資料中心的固態散熱",
    scan: "掃描訊號",
    presets: "試搜一家新創",
    states: "檢視狀態設計",
    stLow: "低信心查詢",
    stNone: "訊號不足",
    stErr: "訊號源逾時",
    scanning1: "掃描訊號源中",
    scanning2: "解析結構化 brief 中",
    idleTitle: "把模糊的名字，變成可決策的 brief",
    idleBody:
      "DeepScout 讀取融資、專利、新聞與團隊訊號，解析成一份結構化 brief——每個欄位都附來源與信心判讀，無法驗證的一律標記交由人工確認。",
    snapshot: "快照",
    stage: "階段",
    sector: "領域",
    founded: "成立",
    hq: "總部",
    team: "團隊",
    summary: "訊號摘要",
    evidence: "結構化證據",
    source: "來源",
    conf: "信心",
    open: "待釐清",
    unverified: "未驗證",
    conflicting: "訊號衝突",
    verifiedByYou: "已由你確認",
    verify: "標記已確認",
    reco: "建議下一步",
    call: "值得深談",
    monitor: "持續觀察",
    pass: "暫不推進",
    hitl: "這份 brief 是起點，決策權留在分析師手上。",
    aVerify: "驗證欄位",
    aFlag: "回報不準確",
    aRescan: "重新掃描",
    flagged: "已送人工複核",
    lowTitle: "公開訊號稀薄",
    lowBody:
      "缺乏足夠可佐證的公開資料以寫出高信心 brief。現有內容如下並全數標記未驗證——請視為線索，而非結論。",
    noneTitle: "訊號不足——未產出 brief",
    noneBody:
      "DeepScout 找到的可佐證資料太少，無法負責任地作答，因此不會捏造 brief。請縮小查詢範圍，或轉交人工研究。",
    errTitle: "有一個訊號源逾時",
    errBody:
      "新聞源未回應，此時的 brief 會不完整。請重新掃描，或將查詢縮小到有回應的來源。",
    retry: "重新掃描",
    conf_high: "高",
    conf_med: "中",
    conf_low: "低",
    read: "訊號",
  },
};

/* ------------------------------- demo data -------------------------------- */
const COMPANIES = {
  helion: {
    name: "Helion Lattice",
    signal: "strong",
    tagline: {
      en: "Solid-state thermal management that cuts cooling energy for dense AI clusters.",
      zh: "固態散熱技術，降低高密度 AI 叢集的冷卻能耗。",
    },
    snapshot: {
      stage: "Series A",
      sector: { en: "Advanced Materials / DC Infra", zh: "先進材料 / 資料中心基建" },
      founded: "2022",
      hq: { en: "Cambridge, UK", zh: "英國 劍橋" },
      team: "~28",
    },
    summary: {
      en: "Thermal is a hard ceiling for AI data-center density. Helion's phase-change lattice targets that bottleneck directly, backed by a credible materials team and defensible IP. The open risk is unit economics at rack scale.",
      zh: "散熱是 AI 資料中心密度的硬天花板。Helion 的相變晶格直指此瓶頸，背後有可信的材料團隊與可守的 IP。未解風險是機櫃規模下的單位經濟。",
    },
    fields: [
      { key: "funding", label: { en: "Funding", zh: "融資" }, value: { en: "$24M Series A", zh: "2,400 萬美元 A 輪" }, source: { en: "Regulatory filing + press", zh: "監管申報 + 新聞" }, confidence: "high" },
      { key: "moat", label: { en: "Technology / moat", zh: "技術 / 護城河" }, value: { en: "Phase-change lattice · 4 patents filed", zh: "相變晶格 · 4 件專利申請" }, source: { en: "Patent database", zh: "專利資料庫" }, confidence: "high" },
      { key: "team", label: { en: "Team", zh: "團隊" }, value: { en: "2 founders ex-semiconductor lab · 6 materials PhDs", zh: "2 位創辦人出身半導體實驗室 · 6 位材料博士" }, source: { en: "LinkedIn + company", zh: "LinkedIn + 官方" }, confidence: "high" },
      { key: "traction", label: { en: "Traction", zh: "驗證進度" }, value: { en: "3 paid pilots with DC operators", zh: "與 3 家資料中心營運商付費試點" }, source: { en: "Press coverage", zh: "新聞報導" }, confidence: "medium" },
    ],
    open: [{ field: { en: "Unit economics at rack scale", zh: "機櫃規模的單位經濟" }, note: { en: "No public margin data; ask directly.", zh: "無公開毛利數據；建議直接詢問。" }, level: "unverified" }],
    reco: { verdict: "call", rationale: { en: "Real bottleneck, strong team, defensible IP. Verify margins before deep diligence.", zh: "真實瓶頸、強團隊、可守 IP。深度盡調前先確認毛利。" } },
  },
  meridian: {
    name: "Meridian Photonics",
    signal: "medium",
    tagline: {
      en: "Optical interconnects to move data between AI accelerators at lower power than copper.",
      zh: "以光學互連在 AI 加速器間傳輸資料，功耗低於銅線。",
    },
    snapshot: {
      stage: "Seed",
      sector: { en: "Silicon Photonics / Interconnect", zh: "矽光子 / 互連" },
      founded: "2023",
      hq: { en: "Eindhoven, NL", zh: "荷蘭 恩荷芬" },
      team: "~11",
    },
    summary: {
      en: "Co-packaged optics is a large future market, but Meridian is pre-commercial: a lab prototype and a strong-adjacent founder, without a proven foundry path. Promising space, too early to price.",
      zh: "共封裝光學是龐大的未來市場，但 Meridian 仍屬商業化前期：實驗室原型加上背景相近的創辦人，尚無明確的晶圓代工路徑。前景可期，但估值仍過早。",
    },
    fields: [
      { key: "funding", label: { en: "Funding", zh: "融資" }, value: { en: "€5.5M seed", zh: "550 萬歐元種子輪" }, source: { en: "News", zh: "新聞" }, confidence: "medium" },
      { key: "team", label: { en: "Team", zh: "團隊" }, value: { en: "Founder ex-photonics institute", zh: "創辦人出身光子研究機構" }, source: { en: "LinkedIn", zh: "LinkedIn" }, confidence: "medium" },
      { key: "moat", label: { en: "Technology", zh: "技術" }, value: { en: "Co-packaged optics · 1 patent", zh: "共封裝光學 · 1 件專利" }, source: { en: "Patent database", zh: "專利資料庫" }, confidence: "medium" },
      { key: "traction", label: { en: "Traction", zh: "驗證進度" }, value: { en: "Lab prototype, no commercial pilots", zh: "實驗室原型，尚無商業試點" }, source: { en: "Company", zh: "官方" }, confidence: "low" },
    ],
    open: [{ field: { en: "Manufacturability / foundry partner", zh: "可製造性 / 晶圓代工夥伴" }, note: { en: "No disclosed foundry relationship.", zh: "未揭露晶圓代工合作關係。" }, level: "unverified" }],
    reco: { verdict: "monitor", rationale: { en: "Revisit at prototype-to-pilot. Set a signal alert on a foundry deal.", zh: "待原型轉試點時再看。針對晶圓代工合作設定訊號提醒。" } },
  },
  nucortex: {
    name: "NuCortex",
    signal: "strong",
    tagline: {
      en: "Neuromorphic chips that run vision models on-device at a fraction of GPU power.",
      zh: "神經形態晶片，以遠低於 GPU 的功耗在裝置端執行視覺模型。",
    },
    snapshot: {
      stage: "Series B",
      sector: { en: "Neuromorphic / Edge AI", zh: "神經形態 / 邊緣 AI" },
      founded: "2020",
      hq: { en: "Zürich, CH", zh: "瑞士 蘇黎世" },
      team: "~64",
    },
    summary: {
      en: "NuCortex shows category-leader signals: deep IP, real design wins, and Series-B backing. One caveat — a conflicting signal on a key departure — should be resolved before diligence, not after.",
      zh: "NuCortex 展現領頭羊訊號：深厚 IP、真實 design win、B 輪加持。唯一警訊——一則關鍵人事異動的衝突訊號——應在盡調前釐清，而非之後。",
    },
    fields: [
      { key: "funding", label: { en: "Funding", zh: "融資" }, value: { en: "$61M total · $40M Series B", zh: "累計 6,100 萬美元 · B 輪 4,000 萬" }, source: { en: "Regulatory filing", zh: "監管申報" }, confidence: "high" },
      { key: "moat", label: { en: "Technology / moat", zh: "技術 / 護城河" }, value: { en: "Event-based SNN accelerator · 11 patents", zh: "事件驅動 SNN 加速器 · 11 件專利" }, source: { en: "Patent database", zh: "專利資料庫" }, confidence: "high" },
      { key: "traction", label: { en: "Traction", zh: "驗證進度" }, value: { en: "Design wins with 2 industrial OEMs", zh: "與 2 家工業 OEM 取得 design win" }, source: { en: "Press coverage", zh: "新聞報導" }, confidence: "medium" },
    ],
    open: [{ field: { en: "Team stability", zh: "團隊穩定性" }, note: { en: "Unconfirmed rumor of a key-engineer departure; one source only.", zh: "傳出關鍵工程師離職，僅單一來源、未經證實。" }, level: "conflicting" }],
    reco: { verdict: "call", rationale: { en: "Category leader worth engaging. Confirm team stability before deep diligence.", zh: "值得接觸的領頭羊。深度盡調前先確認團隊穩定性。" } },
  },
};

const FREEFORM = {
  name: null,
  signal: "medium",
  fields: [
    { key: "market", label: { en: "Market signal", zh: "市場訊號" }, value: { en: "Active research area, fragmented players", zh: "活躍研究領域，玩家分散" }, source: { en: "Aggregated news", zh: "彙整新聞" }, confidence: "low" },
    { key: "players", label: { en: "Named players", zh: "已知玩家" }, value: { en: "No single company resolved from query", zh: "查詢無法收斂到單一公司" }, source: { en: "—", zh: "—" }, confidence: "low" },
  ],
  open: [
    { field: { en: "Specific company / entity", zh: "特定公司 / 主體" }, note: { en: "Query is a theme, not an entity — name a company to deepen.", zh: "查詢為主題而非主體——指定公司名可深掘。" }, level: "unverified" },
    { field: { en: "Traction & funding", zh: "驗證進度與融資" }, note: { en: "Requires a named entity to retrieve.", zh: "需指定主體才能檢索。" }, level: "unverified" },
  ],
};

/* ------------------------------- primitives ------------------------------- */
const LEVELS = { high: { bars: 3, tone: "teal" }, medium: { bars: 2, tone: "amber" }, low: { bars: 1, tone: "rose" } };
const SIGNAL = { strong: "high", medium: "medium", weak: "low" };

function Meter({ level, label }) {
  const cfg = LEVELS[level] || LEVELS.low;
  return (
    <span className="ds-meter" role="img" aria-label={label}>
      {[0, 1, 2].map((i) => (
        <span key={i} className={"ds-bar" + (i < cfg.bars ? " is-on ds-tone-" + cfg.tone : "")} />
      ))}
    </span>
  );
}

const IconSource = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M9 15l6-6M10 6h4a4 4 0 010 8h-1M14 18h-4a4 4 0 010-8h1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);
const IconCheck = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M4 12l5 5L20 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const IconAlert = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 3l9 16H3L12 3z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    <path d="M12 10v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <circle cx="12" cy="17" r="1" fill="currentColor" />
  </svg>
);

/* ------------------------------- component -------------------------------- */
export default function DeepScoutCopilot() {
  const [lang, setLang] = useState("en");
  const [status, setStatus] = useState("idle"); // idle | scanning | result
  const [active, setActive] = useState(null); // helion|meridian|nucortex|freeform|low|insufficient|error
  const [query, setQuery] = useState("");
  const [verified, setVerified] = useState({});
  const [flashFlag, setFlashFlag] = useState(false);
  const [reduced, setReduced] = useState(false);
  const timers = useRef([]);
  const t = COPY[lang];

  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    const set = () => setReduced(m.matches);
    set();
    m.addEventListener?.("change", set);
    return () => m.removeEventListener?.("change", set);
  }, []);

  const clearTimers = () => { timers.current.forEach(clearTimeout); timers.current = []; };
  useEffect(() => () => clearTimers(), []);

  const runScan = useCallback(
    (key) => {
      clearTimers();
      setVerified({});
      setFlashFlag(false);
      setActive(key);
      setStatus("scanning");
      const dur = reduced ? 0 : 1650;
      timers.current.push(setTimeout(() => setStatus("result"), dur));
    },
    [reduced]
  );

  const onSubmit = () => runScan(query.trim() ? "freeform" : "low");

  const verdictClass = (v) => (v === "call" ? "ds-v-call" : v === "monitor" ? "ds-v-monitor" : "ds-v-pass");
  const verdictLabel = (v) => (v === "call" ? t.call : v === "monitor" ? t.monitor : t.pass);

  const flag = () => {
    setFlashFlag(true);
    const id = setTimeout(() => setFlashFlag(false), 2400);
    timers.current.push(id);
  };

  const isCompany = active && COMPANIES[active];
  const data = isCompany ? COMPANIES[active] : active === "freeform" || active === "low" ? FREEFORM : null;
  const l = (v) => (v && typeof v === "object" ? v[lang] : v);

  return (
    <div className="ds-root" data-reduced={reduced ? "1" : "0"}>
      <style>{CSS}</style>

      {/* console header */}
      <header className="ds-head">
        <div className="ds-brand">
          <span className="ds-dot" aria-hidden="true" />
          <span className="ds-wm">{t.wordmark}</span>
          <span className="ds-kick">{t.kicker}</span>
        </div>
        <div className="ds-head-right">
          <div className="ds-feeds" aria-hidden="true">
            <span className="ds-feeds-l">{t.feeds}</span>
            {t.feedList.map((f) => <span key={f} className="ds-feed-tag">{f}</span>)}
          </div>
          <div className="ds-lang" role="group" aria-label="Language">
            <button className={"ds-lang-b" + (lang === "en" ? " is-active" : "")} onClick={() => setLang("en")} aria-pressed={lang === "en"}>EN</button>
            <button className={"ds-lang-b" + (lang === "zh" ? " is-active" : "")} onClick={() => setLang("zh")} aria-pressed={lang === "zh"}>繁中</button>
          </div>
        </div>
      </header>

      {/* query console */}
      <section className="ds-console">
        <label className="ds-in-label" htmlFor="ds-q">{t.inputLabel}</label>
        <div className="ds-in-row">
          <input
            id="ds-q"
            className="ds-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && onSubmit()}
            placeholder={t.placeholder}
            spellCheck="false"
          />
          <button className="ds-scan" onClick={onSubmit}>{t.scan}</button>
        </div>

        <div className="ds-chips">
          <span className="ds-chips-l">{t.presets}</span>
          {Object.entries(COMPANIES).map(([k, c]) => (
            <button key={k} className={"ds-chip" + (active === k ? " is-active" : "")} onClick={() => runScan(k)}>
              {c.name}
              <Meter level={SIGNAL[c.signal]} label={c.name + " signal " + (LEVELS[SIGNAL[c.signal]] ? c.signal : "")} />
            </button>
          ))}
        </div>

        <div className="ds-states">
          <span className="ds-states-l">{t.states}</span>
          <button className={"ds-state-b" + (active === "low" ? " is-active" : "")} onClick={() => runScan("low")}>{t.stLow}</button>
          <button className={"ds-state-b" + (active === "insufficient" ? " is-active" : "")} onClick={() => runScan("insufficient")}>{t.stNone}</button>
          <button className={"ds-state-b" + (active === "error" ? " is-active" : "")} onClick={() => runScan("error")}>{t.stErr}</button>
        </div>
      </section>

      {/* output */}
      <section className="ds-out" aria-live="polite">
        {status === "idle" && (
          <div className="ds-idle">
            <h3 className="ds-idle-t">{t.idleTitle}</h3>
            <p className="ds-idle-b">{t.idleBody}</p>
          </div>
        )}

        {status === "scanning" && (
          <div className="ds-scanning" aria-hidden="true">
            <div className="ds-scan-line">◇ {t.scanning1}<span className="ds-ell" /></div>
            <div className="ds-scan-feeds">
              {t.feedList.map((f, i) => (
                <div key={f} className={"ds-scan-feed" + (active === "error" && i === 2 ? " is-fail" : "")} style={{ animationDelay: reduced ? "0s" : i * 0.16 + "s" }}>
                  <span className="ds-scan-feed-n">{f}</span>
                  <span className="ds-scan-feed-s">{active === "error" && i === 2 ? "TIMEOUT" : "LOCKED"}</span>
                </div>
              ))}
            </div>
            <div className="ds-scan-line ds-scan-line-2">◇ {t.scanning2}<span className="ds-ell" /></div>
          </div>
        )}

        {status === "result" && active === "insufficient" && (
          <div className="ds-guard ds-guard-none">
            <div className="ds-guard-ico"><IconAlert /></div>
            <h3 className="ds-guard-t">{t.noneTitle}</h3>
            <p className="ds-guard-b">{t.noneBody}</p>
          </div>
        )}

        {status === "result" && active === "error" && (
          <div className="ds-guard ds-guard-err">
            <div className="ds-guard-ico"><IconAlert /></div>
            <h3 className="ds-guard-t">{t.errTitle}</h3>
            <p className="ds-guard-b">{t.errBody}</p>
            <button className="ds-retry" onClick={() => runScan("error")}>{t.retry}</button>
          </div>
        )}

        {status === "result" && data && (
          <article className="ds-brief">
            {/* low-confidence banner */}
            {(active === "low" || active === "freeform") && (
              <div className="ds-low-banner">
                <div className="ds-low-t"><IconAlert /> {t.lowTitle}</div>
                <p className="ds-low-b">{t.lowBody}</p>
              </div>
            )}

            {/* snapshot */}
            {isCompany && (
              <div className="ds-snap">
                <div className="ds-snap-head">
                  <div>
                    <div className="ds-eyebrow">{t.snapshot}</div>
                    <h3 className="ds-name">{data.name}</h3>
                    <p className="ds-tag">{l(data.tagline)}</p>
                  </div>
                  <div className="ds-signal">
                    <span className="ds-signal-l">{lang === "en" ? "SIGNAL" : "訊號"}</span>
                    <Meter level={SIGNAL[data.signal]} label={"overall signal " + data.signal} />
                  </div>
                </div>
                <dl className="ds-snap-grid">
                  <div><dt>{t.stage}</dt><dd>{data.snapshot.stage}</dd></div>
                  <div><dt>{t.sector}</dt><dd>{l(data.snapshot.sector)}</dd></div>
                  <div><dt>{t.founded}</dt><dd>{data.snapshot.founded}</dd></div>
                  <div><dt>{t.hq}</dt><dd>{l(data.snapshot.hq)}</dd></div>
                  <div><dt>{t.team}</dt><dd>{data.snapshot.team}</dd></div>
                </dl>
              </div>
            )}

            {/* summary */}
            {isCompany && (
              <div className="ds-block">
                <div className="ds-eyebrow">{t.summary}</div>
                <p className="ds-summary">{l(data.summary)}</p>
              </div>
            )}

            {/* evidence */}
            <div className="ds-block">
              <div className="ds-eyebrow">{t.evidence}</div>
              <div className="ds-fields">
                {data.fields.map((f) => (
                  <div key={f.key} className="ds-field">
                    <div className="ds-field-top">
                      <span className="ds-field-label">{l(f.label)}</span>
                      <span className="ds-field-conf">
                        <Meter level={f.confidence} label={t.conf + ": " + t["conf_" + f.confidence]} />
                        <span className={"ds-conf-txt ds-tone-txt-" + LEVELS[f.confidence].tone}>{t["conf_" + f.confidence]}</span>
                      </span>
                    </div>
                    <div className="ds-field-val">{l(f.value)}</div>
                    <div className="ds-field-src"><IconSource /> {t.source}: {l(f.source)}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* open questions / unverified */}
            <div className="ds-block">
              <div className="ds-eyebrow">{t.open}</div>
              <div className="ds-open">
                {data.open.map((o, i) => {
                  const key = "open-" + i;
                  const isV = verified[key];
                  const tone = o.level === "conflicting" ? "rose" : "amber";
                  return (
                    <div key={key} className={"ds-open-row ds-tone-edge-" + (isV ? "teal" : tone)}>
                      <div className="ds-open-main">
                        <div className="ds-open-top">
                          <span className="ds-open-field">{l(o.field)}</span>
                          {isV ? (
                            <span className="ds-flag ds-flag-ok"><IconCheck /> {t.verifiedByYou}</span>
                          ) : (
                            <span className={"ds-flag ds-flag-" + tone}><IconAlert /> {o.level === "conflicting" ? t.conflicting : t.unverified}</span>
                          )}
                        </div>
                        <p className="ds-open-note">{l(o.note)}</p>
                      </div>
                      {!isV && (
                        <button className="ds-open-verify" onClick={() => setVerified((s) => ({ ...s, [key]: true }))}>{t.verify}</button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* recommendation */}
            {isCompany && (
              <div className={"ds-reco " + verdictClass(data.reco.verdict)}>
                <div className="ds-reco-head">
                  <span className="ds-eyebrow ds-reco-eye">{t.reco}</span>
                  <span className="ds-verdict">{verdictLabel(data.reco.verdict)}</span>
                </div>
                <p className="ds-reco-body">{l(data.reco.rationale)}</p>
              </div>
            )}

            {/* human-in-the-loop bar */}
            <div className="ds-hitl">
              <p className="ds-hitl-note">{t.hitl}</p>
              <div className="ds-hitl-actions">
                <button className="ds-act" onClick={() => {
                  const el = document.querySelector(".ds-open-verify");
                  el ? el.focus() : null;
                }}>{t.aVerify}</button>
                <button className="ds-act" onClick={flag}>{t.aFlag}</button>
                <button className="ds-act ds-act-primary" onClick={() => runScan(active)}>{t.aRescan}</button>
              </div>
              {flashFlag && <div className="ds-toast" role="status"><IconCheck /> {t.flagged}</div>}
            </div>
          </article>
        )}
      </section>
    </div>
  );
}

/* --------------------------------- styles --------------------------------- */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;1,6..72,400&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&display=swap');

.ds-root{
  --bg:#0A0E14; --panel:#10151F; --panel-2:#141B28; --panel-3:#182234;
  --line:rgba(255,255,255,.07); --line-2:rgba(255,255,255,.12);
  --ink:#E9EEF6; --ink-2:#9BA9BC; --ink-3:#66748A;
  --teal:#34D8C4; --teal-dim:#123f39; --teal-soft:rgba(52,216,196,.12);
  --amber:#F2A93C; --amber-dim:#3f3010; --amber-soft:rgba(242,169,60,.12);
  --rose:#E27A72; --rose-dim:#3f201d; --rose-soft:rgba(226,122,114,.12);
  --serif:'Newsreader',Georgia,'Times New Roman',serif;
  --sans:'Inter',system-ui,-apple-system,'Segoe UI',sans-serif;
  --mono:'JetBrains Mono',ui-monospace,'SFMono-Regular',Menlo,monospace;
  --r:14px; --r-sm:9px;
  max-width:920px; margin:0 auto; color:var(--ink); font-family:var(--sans);
  background:radial-gradient(120% 90% at 15% -10%, #121a29 0%, var(--bg) 55%);
  border:1px solid var(--line-2); border-radius:20px; overflow:hidden;
  box-shadow:0 24px 70px -30px rgba(0,0,0,.8);
}
.ds-root *{box-sizing:border-box;}
.ds-root button{font-family:var(--mono); cursor:pointer; border:none; background:none; color:inherit;}
.ds-root :focus-visible{outline:2px solid var(--teal); outline-offset:2px; border-radius:4px;}

/* header */
.ds-head{display:flex; align-items:center; justify-content:space-between; gap:16px;
  padding:16px 22px; border-bottom:1px solid var(--line); flex-wrap:wrap;}
.ds-brand{display:flex; align-items:center; gap:12px;}
.ds-dot{width:9px; height:9px; border-radius:50%; background:var(--teal);
  box-shadow:0 0 0 4px var(--teal-soft); animation:dsPulse 2.4s ease-in-out infinite;}
.ds-wm{font-family:var(--mono); font-weight:600; letter-spacing:.22em; font-size:14px;}
.ds-kick{font-family:var(--mono); font-size:10.5px; letter-spacing:.2em; color:var(--ink-3);}
.ds-head-right{display:flex; align-items:center; gap:18px; flex-wrap:wrap;}
.ds-feeds{display:flex; align-items:center; gap:7px;}
.ds-feeds-l{font-family:var(--mono); font-size:9.5px; letter-spacing:.18em; color:var(--ink-3); margin-right:2px;}
.ds-feed-tag{font-family:var(--mono); font-size:9.5px; letter-spacing:.1em; color:var(--ink-2);
  padding:3px 7px; border:1px solid var(--line-2); border-radius:20px;}
.ds-lang{display:flex; border:1px solid var(--line-2); border-radius:20px; overflow:hidden;}
.ds-lang-b{padding:5px 11px; font-size:11px; letter-spacing:.08em; color:var(--ink-2);}
.ds-lang-b.is-active{background:var(--teal-soft); color:var(--teal);}

/* console */
.ds-console{padding:22px; border-bottom:1px solid var(--line);}
.ds-in-label{display:block; font-family:var(--mono); font-size:10.5px; letter-spacing:.16em;
  color:var(--ink-3); text-transform:uppercase; margin-bottom:10px;}
.ds-in-row{display:flex; gap:10px;}
.ds-input{flex:1; min-width:0; background:var(--panel); border:1px solid var(--line-2);
  border-radius:var(--r-sm); padding:13px 15px; color:var(--ink); font-family:var(--sans);
  font-size:15px;}
.ds-input::placeholder{color:var(--ink-3);}
.ds-input:focus{border-color:var(--teal); box-shadow:0 0 0 3px var(--teal-soft); outline:none;}
.ds-scan{background:var(--teal); color:#04120f; font-weight:600; letter-spacing:.06em;
  padding:0 20px; border-radius:var(--r-sm); font-size:12.5px; white-space:nowrap;
  transition:transform .12s ease, filter .12s ease;}
.ds-scan:hover{filter:brightness(1.08);}
.ds-scan:active{transform:translateY(1px);}

.ds-chips,.ds-states{display:flex; align-items:center; gap:9px; flex-wrap:wrap; margin-top:16px;}
.ds-chips-l,.ds-states-l{font-family:var(--mono); font-size:9.5px; letter-spacing:.16em;
  color:var(--ink-3); text-transform:uppercase; width:100%; margin-bottom:-4px;}
.ds-chip{display:inline-flex; align-items:center; gap:9px; padding:8px 13px; border-radius:20px;
  border:1px solid var(--line-2); background:var(--panel); color:var(--ink);
  font-family:var(--sans); font-size:13px; transition:border-color .16s ease, background .16s ease;}
.ds-chip:hover{border-color:var(--teal); background:var(--panel-2);}
.ds-chip.is-active{border-color:var(--teal); background:var(--teal-soft);}
.ds-state-b{padding:7px 12px; border-radius:20px; border:1px dashed var(--line-2);
  color:var(--ink-2); font-size:11px; letter-spacing:.04em; transition:all .16s ease;}
.ds-state-b:hover{border-color:var(--amber); color:var(--amber);}
.ds-state-b.is-active{border-style:solid; border-color:var(--amber); background:var(--amber-soft); color:var(--amber);}

/* meter */
.ds-meter{display:inline-flex; align-items:flex-end; gap:2px; height:12px;}
.ds-bar{width:3px; border-radius:1px; background:rgba(255,255,255,.14);}
.ds-bar:nth-child(1){height:5px;} .ds-bar:nth-child(2){height:8px;} .ds-bar:nth-child(3){height:11px;}
.ds-bar.is-on.ds-tone-teal{background:var(--teal);}
.ds-bar.is-on.ds-tone-amber{background:var(--amber);}
.ds-bar.is-on.ds-tone-rose{background:var(--rose);}
.ds-tone-txt-teal{color:var(--teal);} .ds-tone-txt-amber{color:var(--amber);} .ds-tone-txt-rose{color:var(--rose);}

/* output shell */
.ds-out{padding:22px;}
.ds-eyebrow{font-family:var(--mono); font-size:10px; letter-spacing:.22em; color:var(--amber);
  text-transform:uppercase; margin-bottom:10px;}

/* idle */
.ds-idle{padding:26px 4px;}
.ds-idle-t{font-family:var(--serif); font-weight:500; font-size:26px; line-height:1.18; margin:0 0 12px;}
.ds-idle-b{color:var(--ink-2); font-size:15px; line-height:1.62; max-width:60ch; margin:0;}

/* scanning */
.ds-scanning{padding:20px 4px;}
.ds-scan-line{font-family:var(--mono); font-size:12px; letter-spacing:.12em; color:var(--teal);}
.ds-scan-line-2{color:var(--ink-3); margin-top:16px;}
.ds-ell::after{content:'...'; animation:dsEll 1.2s steps(4,end) infinite; margin-left:2px;}
.ds-scan-feeds{display:grid; grid-template-columns:repeat(4,1fr); gap:8px; margin-top:14px;}
.ds-scan-feed{border:1px solid var(--line-2); border-radius:var(--r-sm); padding:11px 12px;
  background:var(--panel); opacity:0; animation:dsFeedIn .45s ease forwards; position:relative; overflow:hidden;}
.ds-scan-feed::after{content:''; position:absolute; inset:0;
  background:linear-gradient(90deg,transparent, var(--teal-soft), transparent);
  transform:translateX(-100%); animation:dsShine 1.4s ease-in-out infinite;}
.ds-scan-feed-n{display:block; font-family:var(--mono); font-size:11px; letter-spacing:.1em; color:var(--ink);}
.ds-scan-feed-s{display:block; font-family:var(--mono); font-size:9px; letter-spacing:.16em; color:var(--teal); margin-top:4px;}
.ds-scan-feed.is-fail{border-color:var(--rose);}
.ds-scan-feed.is-fail::after{display:none;}
.ds-scan-feed.is-fail .ds-scan-feed-s{color:var(--rose);}

/* brief */
.ds-brief{animation:dsFade .4s ease both;}
.ds-block{padding:20px 0; border-top:1px solid var(--line);}
.ds-block:first-child{border-top:none;}

.ds-snap-head{display:flex; justify-content:space-between; align-items:flex-start; gap:20px; padding-bottom:16px;}
.ds-name{font-family:var(--serif); font-weight:500; font-size:30px; line-height:1.1; margin:6px 0 8px;}
.ds-tag{color:var(--ink-2); font-size:14.5px; line-height:1.5; margin:0; max-width:52ch;}
.ds-signal{display:flex; flex-direction:column; align-items:flex-end; gap:6px; flex-shrink:0;}
.ds-signal-l{font-family:var(--mono); font-size:9.5px; letter-spacing:.18em; color:var(--ink-3);}
.ds-snap-grid{display:grid; grid-template-columns:repeat(5,1fr); gap:1px; margin:0;
  background:var(--line); border:1px solid var(--line); border-radius:var(--r-sm); overflow:hidden;}
.ds-snap-grid > div{background:var(--panel); padding:12px 13px;}
.ds-snap-grid dt{font-family:var(--mono); font-size:9.5px; letter-spacing:.12em; color:var(--ink-3);
  text-transform:uppercase; margin-bottom:5px;}
.ds-snap-grid dd{margin:0; font-size:13px; color:var(--ink); line-height:1.35;}

.ds-summary{font-family:var(--serif); font-size:18px; line-height:1.55; color:var(--ink); margin:0; max-width:64ch;}

.ds-fields{display:grid; grid-template-columns:1fr 1fr; gap:10px;}
.ds-field{background:var(--panel); border:1px solid var(--line-2); border-radius:var(--r-sm); padding:14px 15px;}
.ds-field-top{display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:9px;}
.ds-field-label{font-family:var(--mono); font-size:10px; letter-spacing:.12em; color:var(--ink-3); text-transform:uppercase;}
.ds-field-conf{display:inline-flex; align-items:center; gap:6px;}
.ds-conf-txt{font-family:var(--mono); font-size:10px; letter-spacing:.08em;}
.ds-field-val{font-size:14.5px; line-height:1.45; color:var(--ink); margin-bottom:10px;}
.ds-field-src{display:flex; align-items:center; gap:6px; font-family:var(--mono); font-size:10.5px;
  letter-spacing:.03em; color:var(--ink-3);}
.ds-field-src svg{color:var(--teal); flex-shrink:0;}

/* open / unverified */
.ds-open{display:flex; flex-direction:column; gap:9px;}
.ds-open-row{display:flex; align-items:flex-start; justify-content:space-between; gap:14px;
  background:var(--panel); border:1px solid var(--line-2); border-left-width:3px; border-radius:var(--r-sm); padding:13px 15px;}
.ds-tone-edge-amber{border-left-color:var(--amber);}
.ds-tone-edge-rose{border-left-color:var(--rose);}
.ds-tone-edge-teal{border-left-color:var(--teal);}
.ds-open-top{display:flex; align-items:center; gap:10px; flex-wrap:wrap; margin-bottom:5px;}
.ds-open-field{font-size:14px; font-weight:500; color:var(--ink);}
.ds-open-note{margin:0; font-size:13px; line-height:1.5; color:var(--ink-2);}
.ds-flag{display:inline-flex; align-items:center; gap:5px; font-family:var(--mono); font-size:9.5px;
  letter-spacing:.12em; padding:3px 8px; border-radius:20px;}
.ds-flag-amber{color:var(--amber); background:var(--amber-soft);}
.ds-flag-rose{color:var(--rose); background:var(--rose-soft);}
.ds-flag-ok{color:var(--teal); background:var(--teal-soft);}
.ds-open-verify{flex-shrink:0; font-size:10.5px; letter-spacing:.06em; color:var(--ink);
  border:1px solid var(--line-2); border-radius:20px; padding:7px 12px; transition:all .16s ease;}
.ds-open-verify:hover{border-color:var(--teal); color:var(--teal); background:var(--teal-soft);}

/* recommendation */
.ds-reco{margin-top:20px; border-radius:var(--r); padding:18px 20px; border:1px solid var(--line-2);}
.ds-v-call{background:linear-gradient(180deg,var(--teal-soft),transparent); border-color:rgba(52,216,196,.3);}
.ds-v-monitor{background:linear-gradient(180deg,var(--amber-soft),transparent); border-color:rgba(242,169,60,.3);}
.ds-v-pass{background:var(--panel);}
.ds-reco-head{display:flex; align-items:center; gap:14px; margin-bottom:9px;}
.ds-reco-eye{margin-bottom:0;}
.ds-verdict{font-family:var(--serif); font-weight:500; font-size:22px; line-height:1;}
.ds-v-call .ds-verdict{color:var(--teal);}
.ds-v-monitor .ds-verdict{color:var(--amber);}
.ds-v-pass .ds-verdict{color:var(--ink-2);}
.ds-reco-body{margin:0; font-size:14.5px; line-height:1.55; color:var(--ink-2); max-width:64ch;}

/* hitl */
.ds-hitl{margin-top:20px; padding-top:18px; border-top:1px solid var(--line);
  display:flex; align-items:center; justify-content:space-between; gap:16px; flex-wrap:wrap; position:relative;}
.ds-hitl-note{margin:0; font-size:12.5px; color:var(--ink-3); font-style:italic; max-width:44ch;}
.ds-hitl-actions{display:flex; gap:8px; flex-wrap:wrap;}
.ds-act{font-size:11px; letter-spacing:.06em; color:var(--ink-2); border:1px solid var(--line-2);
  border-radius:20px; padding:8px 14px; transition:all .16s ease;}
.ds-act:hover{border-color:var(--ink-2); color:var(--ink);}
.ds-act-primary{color:var(--teal); border-color:rgba(52,216,196,.4);}
.ds-act-primary:hover{background:var(--teal-soft);}
.ds-toast{position:absolute; right:0; bottom:-38px; display:inline-flex; align-items:center; gap:7px;
  font-family:var(--mono); font-size:11px; letter-spacing:.06em; color:var(--teal);
  background:var(--teal-soft); border:1px solid rgba(52,216,196,.35); border-radius:20px; padding:7px 13px;
  animation:dsFade .3s ease both;}

/* low banner */
.ds-low-banner{background:var(--amber-soft); border:1px solid rgba(242,169,60,.32);
  border-radius:var(--r); padding:15px 17px; margin-bottom:20px;}
.ds-low-t{display:flex; align-items:center; gap:8px; font-family:var(--mono); font-size:11px;
  letter-spacing:.14em; color:var(--amber); text-transform:uppercase; margin-bottom:7px;}
.ds-low-b{margin:0; font-size:13.5px; line-height:1.55; color:var(--ink-2); max-width:64ch;}

/* guard states (refusal / error) */
.ds-guard{text-align:center; padding:44px 26px; border-radius:var(--r); animation:dsFade .4s ease both;}
.ds-guard-none{background:var(--amber-soft); border:1px solid rgba(242,169,60,.28);}
.ds-guard-err{background:var(--rose-soft); border:1px solid rgba(226,122,114,.3);}
.ds-guard-ico{width:44px; height:44px; margin:0 auto 16px; border-radius:50%;
  display:flex; align-items:center; justify-content:center; border:1px solid currentColor;}
.ds-guard-none .ds-guard-ico{color:var(--amber);}
.ds-guard-err .ds-guard-ico{color:var(--rose);}
.ds-guard-ico svg{width:18px; height:18px;}
.ds-guard-t{font-family:var(--serif); font-weight:500; font-size:22px; margin:0 0 10px; color:var(--ink);}
.ds-guard-b{margin:0 auto; font-size:14px; line-height:1.6; color:var(--ink-2); max-width:52ch;}
.ds-retry{margin-top:20px; background:var(--rose); color:#160b0a; font-weight:600; letter-spacing:.06em;
  padding:11px 22px; border-radius:var(--r-sm); font-size:12px;}
.ds-retry:hover{filter:brightness(1.08);}

/* animation */
@keyframes dsPulse{0%,100%{box-shadow:0 0 0 4px var(--teal-soft);} 50%{box-shadow:0 0 0 7px rgba(52,216,196,.05);}}
@keyframes dsEll{0%{opacity:.3;} 50%{opacity:1;} 100%{opacity:.3;}}
@keyframes dsFeedIn{from{opacity:0; transform:translateY(6px);} to{opacity:1; transform:translateY(0);}}
@keyframes dsShine{0%{transform:translateX(-100%);} 60%,100%{transform:translateX(100%);}}
@keyframes dsFade{from{opacity:0; transform:translateY(8px);} to{opacity:1; transform:translateY(0);}}

/* responsive */
@media (max-width:720px){
  .ds-feeds{display:none;}
  .ds-snap-head{flex-direction:column; gap:12px;}
  .ds-signal{align-items:flex-start;}
  .ds-snap-grid{grid-template-columns:repeat(2,1fr);}
  .ds-fields{grid-template-columns:1fr;}
  .ds-name{font-size:25px;}
  .ds-idle-t{font-size:22px;}
  .ds-scan-feeds{grid-template-columns:repeat(2,1fr);}
  .ds-hitl{flex-direction:column; align-items:flex-start;}
}

/* reduced motion */
.ds-root[data-reduced="1"] .ds-dot,
.ds-root[data-reduced="1"] .ds-scan-feed::after,
.ds-root[data-reduced="1"] .ds-ell::after{animation:none;}
.ds-root[data-reduced="1"] .ds-brief,
.ds-root[data-reduced="1"] .ds-guard,
.ds-root[data-reduced="1"] .ds-scan-feed,
.ds-root[data-reduced="1"] .ds-toast{animation:none; opacity:1; transform:none;}
`;
