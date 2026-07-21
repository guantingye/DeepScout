import React, { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import { PiMagnifyingGlass, PiCommand, PiArrowRight } from "react-icons/pi";
import { useLanguage } from "../i18n/LanguageContext.jsx";
/* Company data is dynamically imported on first open (see loadSearch below),
   not at shell load — it must never join the always-loaded header bundle. */

const LEVELS = { high: { bars: 3, tone: "teal" }, medium: { bars: 2, tone: "amber" }, low: { bars: 1, tone: "rose" } };
const SIGNAL = { strong: "high", medium: "medium", weak: "low" };

function Meter({ level, label }) {
  const cfg = LEVELS[level] || LEVELS.low;
  return (
    <span className="cmdk-meter" role="img" aria-label={label}>
      {[0, 1, 2].map((i) => (
        <span key={i} className={"cmdk-mbar" + (i < cfg.bars ? " is-on cmdk-tone-" + cfg.tone : "")} />
      ))}
    </span>
  );
}

function stageLabel(stage, lang) {
  return stage && typeof stage === "object" ? stage[lang] : stage;
}

const COPY = {
  en: {
    trigger: "Search companies",
    placeholder: "Search all 14 scouted companies…",
    empty: "No company matches that query.",
    loading: "Loading company index…",
    hint: "↑↓ to navigate · ↵ to open in Copilot · esc to close",
    resultCount: (n) => n + (n === 1 ? " company" : " companies"),
  },
  zh: {
    trigger: "搜尋公司",
    placeholder: "搜尋全部 14 家被偵搜公司…",
    empty: "找不到符合的公司。",
    loading: "公司索引載入中…",
    hint: "↑↓ 切換 · ↵ 在 Copilot 開啟 · esc 關閉",
    resultCount: (n) => "共 " + n + " 家",
  },
};

export default function CommandPalette() {
  const { lang } = useLanguage();
  const t = COPY[lang];
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [search, setSearch] = useState(null); // lazily-loaded searchCompanies fn
  const inputRef = useRef(null);
  const listRef = useRef(null);

  const results = useMemo(() => (search ? search(query, lang) : []), [search, query, lang]);

  useEffect(() => {
    const onKeyDown = (e) => {
      const isCmdK = (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k";
      const isSlash = e.key === "/" && !isTypingTarget(e.target);
      if (isCmdK || isSlash) {
        e.preventDefault();
        setOpen(true);
        return;
      }
      if (e.key === "Escape" && open) setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setActive(0);
    const id = setTimeout(() => inputRef.current?.focus(), 10);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (!search) {
      import("../data/companies.js").then((mod) => setSearch(() => mod.searchCompanies));
    }
    return () => {
      clearTimeout(id);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, search]);

  useEffect(() => setActive(0), [query]);

  useEffect(() => {
    listRef.current?.children[active]?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const select = (id) => {
    setOpen(false);
    navigate("/copilot?company=" + id);
  };

  const onInputKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter" && results[active]) {
      e.preventDefault();
      select(results[active].id);
    }
  };

  return (
    <>
      <style>{CSS}</style>
      <button className="cmdk-trigger" onClick={() => setOpen(true)} aria-label={t.trigger}>
        <PiMagnifyingGlass aria-hidden="true" />
        <span className="cmdk-trigger-kbd">
          <PiCommand aria-hidden="true" />K
        </span>
      </button>

      {open &&
        createPortal(
          <div className="cmdk-scrim" onClick={() => setOpen(false)}>
            <div className="cmdk-panel" role="dialog" aria-modal="true" aria-label={t.trigger} onClick={(e) => e.stopPropagation()}>
              <div className="cmdk-input-row">
                <PiMagnifyingGlass className="cmdk-input-ic" aria-hidden="true" />
                <input
                  ref={inputRef}
                  className="cmdk-input"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={onInputKeyDown}
                  placeholder={t.placeholder}
                  spellCheck="false"
                  aria-label={t.placeholder}
                />
                <span className="cmdk-count">{t.resultCount(results.length)}</span>
              </div>

              <div className="cmdk-list" ref={listRef} role="listbox">
                {!search && <div className="cmdk-empty">{t.loading}</div>}
                {search && results.length === 0 && <div className="cmdk-empty">{t.empty}</div>}
                {results.map((c, i) => (
                  <button
                    key={c.id}
                    role="option"
                    aria-selected={i === active}
                    className={"cmdk-item" + (i === active ? " is-active" : "")}
                    onMouseEnter={() => setActive(i)}
                    onClick={() => select(c.id)}
                  >
                    <span className="cmdk-item-main">
                      <span className="cmdk-item-name">{c.name}</span>
                      <span className="cmdk-item-sector">{c.snapshot?.sector?.[lang]}</span>
                    </span>
                    <span className="cmdk-item-meta">
                      <span className="cmdk-item-stage">{stageLabel(c.snapshot?.stage, lang)}</span>
                      <Meter level={SIGNAL[c.signal]} label={"signal " + c.signal} />
                      <PiArrowRight className="cmdk-item-go" aria-hidden="true" />
                    </span>
                  </button>
                ))}
              </div>

              <div className="cmdk-foot">{t.hint}</div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}

function isTypingTarget(el) {
  const tag = el?.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || el?.isContentEditable;
}

const CSS = `
.cmdk-trigger{
  display:flex; align-items:center; gap:8px; padding:8px 10px; border-radius:20px;
  border:1px solid var(--line-2); background:none; color:var(--ink-2); cursor:pointer;
  transition:border-color .16s ease, color .16s ease;
}
.cmdk-trigger:hover{border-color:var(--teal); color:var(--teal);}
.cmdk-trigger svg{width:15px; height:15px; flex-shrink:0;}
.cmdk-trigger-kbd{display:none; align-items:center; gap:2px; font-family:var(--mono); font-size:10.5px;
  letter-spacing:.04em; color:var(--ink-3); border:1px solid var(--line-2); border-radius:5px; padding:2px 5px;}
.cmdk-trigger-kbd svg{width:10px; height:10px;}
@media (min-width:640px){ .cmdk-trigger-kbd{display:inline-flex;} }

.cmdk-scrim{
  position:fixed; inset:0; z-index:80; background:rgba(6,9,13,.72);
  display:flex; align-items:flex-start; justify-content:center; padding:12dvh 20px 20px;
  animation:cmdkFade .16s ease both;
}
.cmdk-panel{
  width:100%; max-width:560px; max-height:70dvh; display:flex; flex-direction:column;
  background:var(--panel); border:1px solid var(--line-2); border-radius:var(--r-lg);
  box-shadow:0 30px 80px -20px rgba(0,0,0,.7); overflow:hidden;
  animation:cmdkSlide .18s cubic-bezier(.16,1,.3,1) both;
}
.cmdk-input-row{display:flex; align-items:center; gap:11px; padding:16px 18px; border-bottom:1px solid var(--line);}
.cmdk-input-ic{width:17px; height:17px; color:var(--ink-3); flex-shrink:0;}
.cmdk-input{flex:1; min-width:0; background:none; border:none; color:var(--ink); font-family:var(--sans); font-size:15px;}
.cmdk-input::placeholder{color:var(--ink-3);}
.cmdk-input:focus{outline:none;}
.cmdk-count{font-family:var(--mono); font-size:10px; letter-spacing:.06em; color:var(--ink-3); white-space:nowrap; flex-shrink:0;}

.cmdk-list{overflow-y:auto; padding:8px;}
.cmdk-empty{padding:28px 16px; text-align:center; font-size:13.5px; color:var(--ink-3);}
.cmdk-item{
  width:100%; display:flex; align-items:center; justify-content:space-between; gap:14px;
  padding:11px 12px; border-radius:10px; background:none; border:none; text-align:left; cursor:pointer;
  transition:background .1s ease;
}
.cmdk-item.is-active{background:var(--teal-soft);}
.cmdk-item-main{display:flex; flex-direction:column; gap:2px; min-width:0;}
.cmdk-item-name{font-size:14px; font-weight:500; color:var(--ink); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;}
.cmdk-item-sector{font-size:11.5px; color:var(--ink-3); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;}
.cmdk-item-meta{display:flex; align-items:center; gap:10px; flex-shrink:0;}
.cmdk-item-stage{font-family:var(--mono); font-size:10px; letter-spacing:.04em; color:var(--ink-3);}
.cmdk-item-go{width:13px; height:13px; color:var(--teal); opacity:0; transform:translateX(-3px); transition:all .14s ease;}
.cmdk-item.is-active .cmdk-item-go{opacity:1; transform:translateX(0);}

.cmdk-meter{display:inline-flex; align-items:flex-end; gap:2px; height:12px;}
.cmdk-mbar{width:3px; border-radius:1px; background:rgba(255,255,255,.14);}
.cmdk-mbar:nth-child(1){height:5px;} .cmdk-mbar:nth-child(2){height:8px;} .cmdk-mbar:nth-child(3){height:11px;}
.cmdk-mbar.is-on.cmdk-tone-teal{background:var(--teal);}
.cmdk-mbar.is-on.cmdk-tone-amber{background:var(--amber);}
.cmdk-mbar.is-on.cmdk-tone-rose{background:var(--rose);}

.cmdk-foot{padding:10px 18px; border-top:1px solid var(--line); font-family:var(--mono); font-size:10px;
  letter-spacing:.04em; color:var(--ink-3); text-align:center;}

@keyframes cmdkFade{from{opacity:0;} to{opacity:1;}}
@keyframes cmdkSlide{from{opacity:0; transform:translateY(-10px) scale(.98);} to{opacity:1; transform:translateY(0) scale(1);}}

@media (prefers-reduced-motion: reduce){
  .cmdk-scrim, .cmdk-panel{animation:none;}
}
@media (max-width:640px){
  .cmdk-scrim{padding:8dvh 12px 12px;}
  .cmdk-item-sector{display:none;}
}
`;
