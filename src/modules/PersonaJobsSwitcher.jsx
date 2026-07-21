import React, { useState, useEffect, useRef } from "react";

/**
 * DeepScout — Personas & Jobs To Be Done (portfolio artifact)
 * Self-contained. Drop into any React 18 app. No external deps.
 *
 * Signature: "one brief, three reads." Switching persona re-emphasises zones of a
 * compact DeepScout brief and maps each persona's job to the design decision that
 * serves it — tying research personas to shipped product behaviour, not decoration.
 *
 * World-consistent with the DeepScout Copilot; decisions marked ● are shipped there.
 */

const ZONE_ORDER = ["snapshot", "signal", "evidence", "open", "reco", "coverage"];

const PERSONAS = [
  {
    id: "analyst",
    mono: "A",
    role: { en: "PRIMARY USER", zh: "主要使用者" },
    name: { en: "The Analyst", zh: "分析師" },
    who: { en: "Runs scouting research; turns a name into a recommendation under deadline.", zh: "執行偵搜研究；在期限內把一個名字變成建議。" },
    story: {
      when: { en: "When I'm handed a company name and a tight deadline", zh: "當我拿到一個公司名和很趕的期限" },
      want: { en: "I want a structured, sourced brief with the gaps clearly marked", zh: "我要一份結構化、附來源、且清楚標出缺口的 brief" },
      so: { en: "so I can hand up a defensible recommendation without missing something", zh: "好讓我交出一份守得住、且沒有遺漏的建議" },
    },
    jtbd: {
      f: { en: "Turn a company name into a defensible brief, fast.", zh: "快速把公司名變成守得住的 brief。" },
      e: { en: "Confidence that I didn't miss or misjudge.", zh: "確信自己沒漏看、沒誤判。" },
      s: { en: "Look rigorous to the innovation lead I report to.", zh: "在我彙報的創新主管面前顯得嚴謹。" },
    },
    pains: [
      { en: "Twelve tabs open, no single picture.", zh: "開了十二個分頁，拼不出一張全貌。" },
      { en: "A confident summary that turns out wrong.", zh: "一份很有把握、結果卻是錯的摘要。" },
      { en: "Redoing verification others already did.", zh: "重做別人已經做過的查證。" },
    ],
    gains: [
      { en: "Every field carries its source.", zh: "每個欄位都附來源。" },
      { en: "Gaps are visible, not hidden.", zh: "缺口是可見的，不被隱藏。" },
      { en: "Hours back on every brief.", zh: "減少每份 brief 的資料整理時間。" },
    ],
    quote: { en: "I don't need it to be sure. I need it to tell me what it's sure about.", zh: "我不需要它有把握。我需要它告訴我它對哪些事有把握。" },
    zones: { snapshot: "secondary", signal: "dim", evidence: "primary", open: "primary", reco: "dim", coverage: "dim" },
    reads: { en: "Evidence and gaps first — what's sourced, and what still needs a human.", zh: "先看證據與缺口——哪些有來源、哪些仍需人工。" },
    decisions: [
      { t: { en: "Every field shows source + confidence", zh: "每欄顯示來源＋信心" }, seen: true },
      { t: { en: "Unverified fields foregrounded, never stated as fact", zh: "未驗證欄位前景化，絕不當事實" }, seen: true },
      { t: { en: "Human verify step to confirm a field", zh: "以人工驗證步驟確認欄位" }, seen: true },
      { t: { en: "Refuse to write a brief when signal is insufficient", zh: "訊號不足時拒答" }, seen: true },
    ],
    metric: { en: "Time-to-defensible-brief · unverified-fields-reviewed rate", zh: "產出可守 brief 的時間 · 未驗證欄位檢視率" },
  },
  {
    id: "lead",
    mono: "L",
    role: { en: "BUYER · CHAMPION", zh: "採購者 · 擁護者" },
    name: { en: "The Innovation Lead", zh: "創新主管" },
    who: { en: "Owns the scouting budget; decides where the team spends attention.", zh: "掌管偵搜預算；決定團隊把注意力放哪。" },
    story: {
      when: { en: "When my team surfaces forty companies a quarter", zh: "當我的團隊一季浮出四十家公司" },
      want: { en: "I want each one distilled to a clear signal and a next move", zh: "我要每一家都被濃縮成清楚的訊號與下一步" },
      so: { en: "so I can spend scarce attention on the few that matter", zh: "好讓我把稀缺的注意力放在真正重要的少數" },
    },
    jtbd: {
      f: { en: "Decide where to allocate attention and budget.", zh: "決定注意力與預算配置到哪。" },
      e: { en: "Not miss the big one; not waste the team.", zh: "不錯過那家大的；不浪費團隊。" },
      s: { en: "Defend the allocation to leadership.", zh: "向高層說明並捍衛這樣的配置。" },
    },
    pains: [
      { en: "Everything the team finds looks interesting.", zh: "團隊找到的每一家看起來都很有趣。" },
      { en: "No consistent bar across companies.", zh: "各公司之間沒有一致的標準。" },
      { en: "Hype-driven FOMO drives bad calls.", zh: "聲量驅動的 FOMO 導致誤判。" },
    ],
    gains: [
      { en: "A comparable signal read on each.", zh: "每一家都有可比較的訊號判讀。" },
      { en: "A clear next move, not just data.", zh: "一個明確的下一步，而非一堆資料。" },
      { en: "Consistency I can defend.", zh: "我能捍衛的一致性。" },
    ],
    quote: { en: "Everything looks interesting. I'm paid to decide what's worth a call.", zh: "每一家都看起來很有趣。我的工作，是決定哪一家值得深談。" },
    zones: { snapshot: "secondary", signal: "primary", evidence: "dim", open: "dim", reco: "primary", coverage: "dim" },
    reads: { en: "The signal and the recommendation — is this worth scarce attention?", zh: "看訊號與建議——這值得稀缺的注意力嗎？" },
    decisions: [
      { t: { en: "Recommendation framed as a starting point, not a verdict", zh: "建議定位為起點，非定論" }, seen: true },
      { t: { en: "An overall signal read on every brief", zh: "每份 brief 都有整體訊號判讀" }, seen: true },
      { t: { en: "A one-line 'so what' summary up top", zh: "頂部一句「所以呢」摘要" }, seen: true },
      { t: { en: "Portfolio prioritization view", zh: "組合優先級視圖" }, seen: false },
    ],
    metric: { en: "Brief-to-decision rate · false-positive 'worth a call' rate", zh: "brief 轉決策率 · 「值得深談」偽陽性率" },
  },
  {
    id: "startup",
    mono: "S",
    role: { en: "SUBJECT", zh: "被偵搜對象" },
    name: { en: "The Scouted Startup", zh: "被偵搜的新創" },
    who: { en: "Being evaluated from public data — often without knowing it.", zh: "正被以公開資料評估——且往往不自知。" },
    story: {
      when: { en: "When an investor scouts my company from public data", zh: "當投資人以公開資料偵搜我的公司" },
      want: { en: "I want the picture to reflect real traction and recent milestones", zh: "我要那張畫面反映真實的驗證進度與近期里程碑" },
      so: { en: "so I'm judged on reality, not on what happens to be indexed", zh: "好讓我被以現實評判，而非以剛好被索引到的東西" },
    },
    jtbd: {
      f: { en: "Be found and represented accurately.", zh: "被找到，且被準確地呈現。" },
      e: { en: "Not be dismissed unfairly.", zh: "不因不公平而被略過。" },
      s: { en: "Hold credibility with investors.", zh: "在投資人面前維持可信度。" },
    },
    pains: [
      { en: "Judged on stale or wrong data.", zh: "被過時或錯誤的資料評判。" },
      { en: "An under-indexed region reads as weak.", zh: "低索引的地區被讀成弱。" },
      { en: "No way to correct the record.", zh: "沒有辦法更正紀錄。" },
    ],
    gains: [
      { en: "An accurate, fresh representation.", zh: "一份準確、即時的呈現。" },
      { en: "Coverage scarcity shown, not mistaken for weakness.", zh: "覆蓋稀缺被標示，而非被誤認為弱。" },
      { en: "A path to correct the record.", zh: "一條更正紀錄的路徑。" },
    ],
    quote: { en: "Being invisible in the data isn't the same as being weak.", zh: "在資料裡隱形，不等於實力薄弱。" },
    zones: { snapshot: "dim", signal: "secondary", evidence: "primary", open: "dim", reco: "dim", coverage: "primary" },
    reads: { en: "How accurately and fairly they're represented — coverage, not just signal.", zh: "自己被呈現得多準確、多公平——覆蓋，而不只是訊號。" },
    decisions: [
      { t: { en: "Distinguish 'low signal' from 'low coverage'", zh: "區分「低訊號」與「低覆蓋」" }, seen: false },
      { t: { en: "Data-density shown for region and sector", zh: "顯示地區與領域的資料密度" }, seen: false },
      { t: { en: "Multilingual sources to widen coverage", zh: "多語來源以擴大覆蓋" }, seen: false },
      { t: { en: "A right-of-reply correction path", zh: "一條回覆更正的路徑" }, seen: false },
    ],
    metric: { en: "Representation-accuracy (sampled) · coverage-density disclosed", zh: "呈現準確率（抽樣）· 覆蓋密度揭露" },
  },
];

const COPY = {
  en: {
    module: "USERS & JOBS",
    title: "One brief. Three people. Three different jobs.",
    lede: "DeepScout has one primary user, one buyer, and one subject — and they read the same brief for different reasons. Switch between them to see the job, and the design decision that serves it.",
    when: "WHEN", want: "I WANT", so: "SO I CAN",
    jtbd: "JOBS TO BE DONE", f: "FUNCTIONAL", e: "EMOTIONAL", s: "SOCIAL",
    pains: "PAINS", gains: "GAINS",
    zoneTitle: "THE SAME BRIEF — THEIR READ",
    lgP: "primary read", lgS: "secondary", lgD: "dim",
    reads: "READS FOR",
    decisions: "DESIGN DECISIONS THAT SERVE THEM",
    shipped: "Shipped",
    metric: "SUCCESS SIGNAL",
    z: { snapshot: "SNAPSHOT", signal: "SIGNAL", evidence: "EVIDENCE", open: "GAPS", reco: "NEXT MOVE", coverage: "COVERAGE" },
    foot: "● marks decisions already shipped in the DeepScout Copilot.",
  },
  zh: {
    module: "使用者與工作",
    title: "同一份 brief。三種人。三種不同的工作。",
    lede: "DeepScout 有一位主要使用者、一位採購者、一位被偵搜對象，三個人各自帶著不同的理由讀同一份 brief。切換角色，能看到各自要完成的工作，以及對應這份工作的設計決策。",
    when: "當", want: "我想要", so: "好讓我能",
    jtbd: "待完成的工作", f: "功能面", e: "情緒面", s: "社會面",
    pains: "痛點", gains: "獲得",
    zoneTitle: "同一份 BRIEF —— 他們的讀法",
    lgP: "主要讀取", lgS: "次要", lgD: "淡化",
    reads: "讀取重點",
    decisions: "服務這個角色的設計決策",
    shipped: "原型已呈現",
    metric: "成功訊號",
    z: { snapshot: "快照", signal: "訊號", evidence: "證據", open: "缺口", reco: "下一步", coverage: "覆蓋" },
    foot: "● 代表這項設計已呈現在 DeepScout Copilot 互動原型中。",
  },
};

/* ------------------------------- component -------------------------------- */
export default function PersonaJobsSwitcher({ lang: langProp } = {}) {
  const [langState, setLang] = useState("en");
  const lang = langProp ?? langState;
  const controlled = langProp != null;
  const [sel, setSel] = useState("analyst");
  const [reduced, setReduced] = useState(false);
  const tabRefs = useRef([]);
  const t = COPY[lang];
  const p = PERSONAS.find((x) => x.id === sel);
  const l = (v) => (v && typeof v === "object" ? v[lang] : v);

  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    const set = () => setReduced(m.matches);
    set();
    m.addEventListener?.("change", set);
    return () => m.removeEventListener?.("change", set);
  }, []);

  const onTabKey = (e, idx) => {
    const n = PERSONAS.length;
    let next = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (idx + 1) % n;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (idx - 1 + n) % n;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = n - 1;
    if (next !== null) {
      e.preventDefault();
      setSel(PERSONAS[next].id);
      tabRefs.current[next]?.focus();
    }
  };

  return (
    <div className="pj-root" data-reduced={reduced ? "1" : "0"}>
      <style>{CSS}</style>

      <header className="pj-head">
        <div className="pj-brand">
          <span className="pj-dot" aria-hidden="true" />
          <span className="pj-wm">DEEPSCOUT</span>
          <span className="pj-mod">{t.module}</span>
        </div>
        {!controlled && (
          <div className="pj-lang" role="group" aria-label="Language">
            <button className={"pj-lang-b" + (lang === "en" ? " on" : "")} onClick={() => setLang("en")} aria-pressed={lang === "en"}>EN</button>
            <button className={"pj-lang-b" + (lang === "zh" ? " on" : "")} onClick={() => setLang("zh")} aria-pressed={lang === "zh"}>繁中</button>
          </div>
        )}
      </header>

      <div className="pj-intro">
        <h2 className="pj-title">{t.title}</h2>
        <p className="pj-lede">{t.lede}</p>
      </div>

      {/* persona selector */}
      <div className="pj-tabs" role="tablist" aria-label="Personas">
        {PERSONAS.map((x, idx) => (
          <button
            key={x.id}
            ref={(el) => (tabRefs.current[idx] = el)}
            role="tab"
            id={"pj-tab-" + x.id}
            aria-selected={sel === x.id}
            aria-controls="pj-panel"
            tabIndex={sel === x.id ? 0 : -1}
            className={"pj-tab" + (sel === x.id ? " on" : "")}
            onClick={() => setSel(x.id)}
            onKeyDown={(e) => onTabKey(e, idx)}
          >
            <span className="pj-mono" aria-hidden="true">{x.mono}</span>
            <span className="pj-tab-txt">
              <span className="pj-role">{l(x.role)}</span>
              <span className="pj-name">{l(x.name)}</span>
            </span>
          </button>
        ))}
      </div>

      <div className="pj-panel" role="tabpanel" id="pj-panel" aria-labelledby={"pj-tab-" + sel}>
        <div className="pj-body" key={sel}>
          {/* left: who + jobs */}
          <div className="pj-left">
            <p className="pj-who">{l(p.who)}</p>

            <div className="pj-story">
              <div className="pj-story-row"><span className="pj-clause">{t.when}</span><span className="pj-clause-t">{l(p.story.when)}</span></div>
              <div className="pj-story-row"><span className="pj-clause pj-clause-want">{t.want}</span><span className="pj-clause-t">{l(p.story.want)}</span></div>
              <div className="pj-story-row"><span className="pj-clause pj-clause-so">{t.so}</span><span className="pj-clause-t">{l(p.story.so)}</span></div>
            </div>

            <div className="pj-jtbd">
              <div className="pj-jtbd-l">{t.jtbd}</div>
              <div className="pj-jtbd-grid">
                <div className="pj-jtbd-item"><span className="pj-jtbd-tag">{t.f}</span>{l(p.jtbd.f)}</div>
                <div className="pj-jtbd-item"><span className="pj-jtbd-tag">{t.e}</span>{l(p.jtbd.e)}</div>
                <div className="pj-jtbd-item"><span className="pj-jtbd-tag">{t.s}</span>{l(p.jtbd.s)}</div>
              </div>
            </div>

            <div className="pj-pg">
              <div className="pj-pg-col">
                <div className="pj-pg-l pj-pg-l-pain">{t.pains}</div>
                <ul>{p.pains.map((x, i) => <li key={i}><span className="pj-pg-mk pain">−</span>{l(x)}</li>)}</ul>
              </div>
              <div className="pj-pg-col">
                <div className="pj-pg-l pj-pg-l-gain">{t.gains}</div>
                <ul>{p.gains.map((x, i) => <li key={i}><span className="pj-pg-mk gain">+</span>{l(x)}</li>)}</ul>
              </div>
            </div>

            <blockquote className="pj-quote">{l(p.quote)}</blockquote>
          </div>

          {/* right: how the brief serves this job */}
          <aside className="pj-right">
            <div className="pj-zone-head">
              <span className="pj-zone-title">{t.zoneTitle}</span>
              <div className="pj-legend" aria-hidden="true">
                <span><i className="pj-lg pj-lg-p" />{t.lgP}</span>
                <span><i className="pj-lg pj-lg-s" />{t.lgS}</span>
                <span><i className="pj-lg pj-lg-d" />{t.lgD}</span>
              </div>
            </div>

            <div className="pj-zones">
              {ZONE_ORDER.map((z) => (
                <div key={z} className={"pj-zone lvl-" + p.zones[z]}>
                  <span className="pj-zone-dot" />
                  <span className="pj-zone-l">{t.z[z]}</span>
                </div>
              ))}
            </div>

            <div className="pj-reads">
              <span className="pj-reads-l">{t.reads}</span>
              {l(p.reads)}
            </div>

            <div className="pj-dec">
              <div className="pj-dec-l">{t.decisions}</div>
              <ul>
                {p.decisions.map((d, i) => (
                  <li key={i}>
                    <span className={"pj-dec-mk" + (d.seen ? " ok" : "")} aria-hidden="true">{d.seen ? "●" : "○"}</span>
                    <span className="pj-dec-t">{l(d.t)}</span>
                    {d.seen && <span className="pj-ship">{t.shipped}</span>}
                  </li>
                ))}
              </ul>
            </div>

            <div className="pj-metric">
              <span className="pj-metric-l">{t.metric}</span>
              {l(p.metric)}
            </div>
          </aside>
        </div>
      </div>

      <p className="pj-foot">{t.foot}</p>
    </div>
  );
}

/* --------------------------------- styles --------------------------------- */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;1,6..72,400;1,6..72,500&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&display=swap');

.pj-root{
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
  background:radial-gradient(120% 90% at 12% -10%, #131a29 0%, var(--bg) 55%);
  border:1px solid var(--line-2); border-radius:20px; overflow:hidden;
  box-shadow:0 24px 70px -30px rgba(0,0,0,.8);
}
.pj-root *{box-sizing:border-box;}
.pj-root button{font-family:var(--mono); cursor:pointer; border:none; background:none; color:inherit;}
.pj-root :focus-visible{outline:2px solid var(--teal); outline-offset:2px; border-radius:6px;}

/* header */
.pj-head{display:flex; align-items:center; justify-content:space-between; gap:16px;
  padding:16px 22px; border-bottom:1px solid var(--line); flex-wrap:wrap;}
.pj-brand{display:flex; align-items:center; gap:12px; flex-wrap:wrap;}
.pj-dot{width:9px; height:9px; border-radius:50%; background:var(--teal);
  box-shadow:0 0 0 4px var(--teal-soft); animation:pjPulse 2.4s ease-in-out infinite;}
.pj-wm{font-family:var(--mono); font-weight:600; letter-spacing:.22em; font-size:14px;}
.pj-mod{font-family:var(--mono); font-size:10.5px; letter-spacing:.2em; color:var(--ink-3);}
.pj-lang{display:flex; border:1px solid var(--line-2); border-radius:20px; overflow:hidden;}
.pj-lang-b{padding:5px 11px; font-size:11px; letter-spacing:.08em; color:var(--ink-2);}
.pj-lang-b.on{background:var(--teal-soft); color:var(--teal);}

/* intro */
.pj-intro{padding:24px 22px 6px;}
.pj-title{font-family:var(--serif); font-weight:500; font-size:27px; line-height:1.15; margin:0 0 12px; max-width:24ch;}
.pj-lede{color:var(--ink-2); font-size:14.5px; line-height:1.62; margin:0; max-width:72ch;}

/* tabs */
.pj-tabs{display:grid; grid-template-columns:repeat(3,1fr); gap:10px; padding:18px 22px 4px;}
.pj-tab{display:flex; align-items:center; gap:12px; padding:13px 15px; text-align:left;
  border:1px solid var(--line-2); border-radius:var(--r); background:var(--panel);
  transition:border-color .18s ease, background .18s ease; position:relative; overflow:hidden;}
.pj-tab:hover{border-color:rgba(52,216,196,.4); background:var(--panel-2);}
.pj-tab.on{border-color:var(--teal); background:var(--teal-soft);}
.pj-tab.on::after{content:''; position:absolute; left:15px; right:15px; bottom:0; height:2px; background:var(--teal);}
.pj-mono{width:34px; height:34px; flex-shrink:0; border:1px solid var(--line-2); border-radius:8px;
  display:flex; align-items:center; justify-content:center; font-family:var(--serif);
  font-weight:500; font-size:18px; color:var(--ink-2);}
.pj-tab.on .pj-mono{border-color:var(--teal); color:var(--teal);}
.pj-tab-txt{display:flex; flex-direction:column; gap:3px; min-width:0;}
.pj-role{font-family:var(--mono); font-size:9px; letter-spacing:.14em; color:var(--ink-3);}
.pj-tab.on .pj-role{color:var(--teal);}
.pj-name{font-family:var(--sans); font-size:14px; font-weight:500; color:var(--ink); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;}

/* panel */
.pj-panel{padding:4px 22px 8px;}
.pj-body{display:grid; grid-template-columns:1.05fr .95fr; gap:24px; animation:pjFade .3s ease both; align-items:start;}
.pj-who{font-size:13px; color:var(--ink-3); font-style:italic; margin:6px 0 16px; line-height:1.5;}

/* job story */
.pj-story{border-left:2px solid var(--teal); padding:2px 0 2px 16px; margin-bottom:20px; display:flex; flex-direction:column; gap:11px;}
.pj-story-row{display:flex; flex-direction:column; gap:4px;}
.pj-clause{font-family:var(--mono); font-size:9.5px; letter-spacing:.16em; color:var(--ink-3); text-transform:uppercase;}
.pj-clause-want{color:var(--teal);}
.pj-clause-so{color:var(--amber);}
.pj-clause-t{font-family:var(--serif); font-size:17px; line-height:1.4; color:var(--ink);}

/* jtbd */
.pj-jtbd{margin-bottom:20px;}
.pj-jtbd-l,.pj-pg-l,.pj-dec-l,.pj-zone-title,.pj-reads-l,.pj-metric-l{font-family:var(--mono); font-size:9.5px; letter-spacing:.16em; text-transform:uppercase; color:var(--amber);}
.pj-jtbd-l{margin-bottom:10px;}
.pj-jtbd-grid{display:flex; flex-direction:column; gap:8px;}
.pj-jtbd-item{font-size:13.5px; line-height:1.45; color:var(--ink); display:flex; gap:10px; align-items:baseline;}
.pj-jtbd-tag{font-family:var(--mono); font-size:8.5px; letter-spacing:.1em; color:var(--ink-3); flex-shrink:0; width:66px; padding-top:1px;}

/* pains / gains */
.pj-pg{display:grid; grid-template-columns:1fr 1fr; gap:16px; margin-bottom:20px;}
.pj-pg-l{margin-bottom:9px;}
.pj-pg-l-pain{color:var(--rose);}
.pj-pg-l-gain{color:var(--teal);}
.pj-pg-col ul{list-style:none; margin:0; padding:0; display:flex; flex-direction:column; gap:7px;}
.pj-pg-col li{font-size:13px; line-height:1.4; color:var(--ink-2); display:flex; gap:8px; align-items:baseline;}
.pj-pg-mk{font-family:var(--mono); font-weight:600; flex-shrink:0;}
.pj-pg-mk.pain{color:var(--rose);}
.pj-pg-mk.gain{color:var(--teal);}

/* quote */
.pj-quote{margin:0; border-left:2px solid var(--line-2); padding:2px 0 2px 16px;
  font-family:var(--serif); font-style:italic; font-size:17px; line-height:1.5; color:var(--ink);}

/* right panel */
.pj-right{background:var(--panel); border:1px solid var(--line-2); border-radius:var(--r); padding:18px 19px;}
.pj-zone-head{display:flex; align-items:flex-start; justify-content:space-between; gap:12px; flex-wrap:wrap; margin-bottom:12px;}
.pj-legend{display:flex; gap:11px;}
.pj-legend span{display:inline-flex; align-items:center; gap:5px; font-family:var(--mono); font-size:8.5px; letter-spacing:.06em; color:var(--ink-3);}
.pj-lg{width:7px; height:7px; border-radius:50%;}
.pj-lg-p{background:var(--teal);}
.pj-lg-s{background:var(--ink-2);}
.pj-lg-d{background:rgba(255,255,255,.14);}

.pj-zones{display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:16px;}
.pj-zone{display:flex; align-items:center; gap:9px; padding:13px 14px; border-radius:var(--r-sm);
  border:1px solid var(--line); background:var(--panel-2);
  transition:border-color .35s ease, background .35s ease, opacity .35s ease;}
.pj-zone-dot{width:7px; height:7px; border-radius:50%; background:rgba(255,255,255,.14); transition:background .35s ease, box-shadow .35s ease; flex-shrink:0;}
.pj-zone-l{font-family:var(--mono); font-size:10.5px; letter-spacing:.1em; color:var(--ink-3); transition:color .35s ease;}
.pj-zone.lvl-primary{border-color:var(--teal); background:var(--teal-soft);}
.pj-zone.lvl-primary .pj-zone-dot{background:var(--teal); box-shadow:0 0 0 3px var(--teal-soft);}
.pj-zone.lvl-primary .pj-zone-l{color:var(--teal);}
.pj-zone.lvl-secondary{border-color:var(--line-2);}
.pj-zone.lvl-secondary .pj-zone-dot{background:var(--ink-2);}
.pj-zone.lvl-secondary .pj-zone-l{color:var(--ink-2);}
.pj-zone.lvl-dim{opacity:.5;}

.pj-reads{font-size:13px; line-height:1.5; color:var(--ink); padding:12px 14px; border-radius:var(--r-sm);
  background:var(--panel-2); border:1px solid var(--line); margin-bottom:16px;}
.pj-reads-l{display:block; margin-bottom:5px;}

.pj-dec{margin-bottom:16px;}
.pj-dec-l{margin-bottom:10px;}
.pj-dec ul{list-style:none; margin:0; padding:0; display:flex; flex-direction:column; gap:8px;}
.pj-dec li{display:flex; align-items:flex-start; gap:9px; font-size:13px; line-height:1.45; color:var(--ink);}
.pj-dec-mk{color:var(--ink-3); font-size:9px; margin-top:3px; flex-shrink:0;}
.pj-dec-mk.ok{color:var(--teal);}
.pj-dec-t{flex:1;}
.pj-ship{font-family:var(--mono); font-size:8.5px; letter-spacing:.06em; color:var(--teal);
  background:var(--teal-soft); border-radius:20px; padding:2px 8px; white-space:nowrap; margin-top:1px;}

.pj-metric{font-family:var(--mono); font-size:11px; letter-spacing:.02em; color:var(--ink-2); line-height:1.5;
  padding-top:14px; border-top:1px solid var(--line);}
.pj-metric-l{display:block; margin-bottom:5px; color:var(--amber);}

.pj-foot{margin:0; padding:14px 22px 24px; font-family:var(--mono); font-size:10.5px; letter-spacing:.04em; color:var(--ink-3);}

@keyframes pjPulse{0%,100%{box-shadow:0 0 0 4px var(--teal-soft);} 50%{box-shadow:0 0 0 7px rgba(52,216,196,.05);}}
@keyframes pjFade{from{opacity:0; transform:translateY(8px);} to{opacity:1; transform:translateY(0);}}

/* responsive */
@media (max-width:780px){
  .pj-tabs{grid-template-columns:1fr;}
  .pj-body{grid-template-columns:1fr; gap:22px;}
  .pj-title{font-size:23px;}
}
@media (max-width:460px){
  .pj-pg{grid-template-columns:1fr; gap:14px;}
  .pj-zones{grid-template-columns:1fr;}
  .pj-jtbd-item{flex-direction:column; gap:2px;}
  .pj-jtbd-tag{width:auto;}
  .pj-zone-head{flex-direction:column; gap:8px;}
}

/* reduced motion */
.pj-root[data-reduced="1"] .pj-dot{animation:none;}
.pj-root[data-reduced="1"] .pj-body{animation:none;}
.pj-root[data-reduced="1"] .pj-zone,
.pj-root[data-reduced="1"] .pj-zone-dot,
.pj-root[data-reduced="1"] .pj-zone-l{transition:none;}
`;
