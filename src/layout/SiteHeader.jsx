import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { NavLink, useLocation } from "react-router-dom";
import { PiList, PiX, PiArrowUpRight } from "react-icons/pi";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import { SHELL } from "../i18n/shellCopy.js";
import { CHAPTERS, GROUPS } from "../pages/chapters.js";
import CommandPalette from "./CommandPalette.jsx";

const GROUP_ORDER = ["product", "research", "strategy", "system"];

function groupChapters(groupId) {
  return CHAPTERS.filter((c) => c.group === groupId);
}

export default function SiteHeader() {
  const { lang, setLang } = useLanguage();
  const t = SHELL[lang];
  const location = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const drawerRef = useRef(null);
  const openerRef = useRef(null);

  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!drawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const firstLink = drawerRef.current?.querySelector("a,button");
    firstLink?.focus();

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setDrawerOpen(false);
        openerRef.current?.focus();
        return;
      }
      if (e.key !== "Tab" || !drawerRef.current) return;
      const focusables = drawerRef.current.querySelectorAll("a,button");
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerOpen]);

  return (
    <header className="site-head">
      <style>{CSS}</style>

      <div className="site-head-row">
        <NavLink to="/" className="site-brand">
          <span className="site-dot" aria-hidden="true" />
          <span className="site-wm">{t.wordmark}</span>
          <span className="site-kick">{t.kicker}</span>
        </NavLink>

        <nav className="site-nav" aria-label={t.caseStudy}>
          {GROUP_ORDER.map((g, gi) => (
            <div className="site-nav-group" key={g}>
              {gi > 0 && <span className="site-nav-divider" aria-hidden="true" />}
              {groupChapters(g).map((c) => (
                <NavLink
                  key={c.id}
                  to={c.path}
                  className={({ isActive }) => "site-nav-link" + (isActive ? " is-active" : "")}
                >
                  {c.navLabel[lang]}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>

        <div className="site-head-right">
          <CommandPalette />
          <NavLink to="/copilot" className="site-demo-cta">
            {t.viewDemo}
            <PiArrowUpRight aria-hidden="true" />
          </NavLink>
          <div className="site-lang" role="group" aria-label={t.langLabel}>
            <button
              className={"site-lang-b" + (lang === "en" ? " is-active" : "")}
              onClick={() => setLang("en")}
              aria-pressed={lang === "en"}
            >
              EN
            </button>
            <button
              className={"site-lang-b" + (lang === "zh" ? " is-active" : "")}
              onClick={() => setLang("zh")}
              aria-pressed={lang === "zh"}
            >
              繁中
            </button>
          </div>
          <button
            ref={openerRef}
            className="site-burger"
            onClick={() => setDrawerOpen(true)}
            aria-label={t.menuOpen}
            aria-expanded={drawerOpen}
          >
            <PiList aria-hidden="true" />
          </button>
        </div>
      </div>

      {drawerOpen &&
        createPortal(
          <div className="site-drawer-scrim" onClick={() => setDrawerOpen(false)}>
            <div
              className="site-drawer"
              ref={drawerRef}
              role="dialog"
              aria-modal="true"
              aria-label={t.caseStudy}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="site-drawer-head">
                <span className="site-wm">{t.wordmark}</span>
                <button className="site-drawer-close" onClick={() => setDrawerOpen(false)} aria-label={t.menuClose}>
                  <PiX aria-hidden="true" />
                </button>
              </div>
              <NavLink to="/" className="site-drawer-home" end>
                {t.home}
              </NavLink>
              {GROUP_ORDER.map((g) => (
                <div className="site-drawer-group" key={g}>
                  <span className="site-nav-group-l">{GROUPS[g][lang]}</span>
                  {groupChapters(g).map((c) => (
                    <NavLink
                      key={c.id}
                      to={c.path}
                      className={({ isActive }) => "site-drawer-link" + (isActive ? " is-active" : "")}
                    >
                      <span className="site-drawer-link-num">{c.num}</span>
                      {c.title[lang]}
                    </NavLink>
                  ))}
                </div>
              ))}
            </div>
          </div>,
          document.body
        )}
    </header>
  );
}

const CSS = `
.site-head{
  position:sticky; top:0; z-index:40;
  background:rgba(10,14,20,.86); backdrop-filter:blur(10px); -webkit-backdrop-filter:blur(10px);
  border-bottom:1px solid var(--line);
}
.site-head-row{
  max-width:var(--shell-max); margin:0 auto;
  display:flex; align-items:center; gap:20px;
  padding:14px 24px;
}
.site-brand{display:flex; align-items:center; gap:10px; text-decoration:none; color:inherit; flex-shrink:0;}
.site-dot{width:8px; height:8px; border-radius:50%; background:var(--teal); box-shadow:0 0 0 4px var(--teal-soft); animation:siteDotPulse 2.4s ease-in-out infinite;}
.site-wm{font-family:var(--mono); font-weight:600; letter-spacing:.2em; font-size:13px;}
.site-kick{font-family:var(--mono); font-size:9.5px; letter-spacing:.16em; color:var(--ink-3); display:none;}

.site-nav{
  display:flex; align-items:center; gap:2px; flex:1 1 auto; min-width:0;
  overflow-x:auto; overflow-y:hidden; scrollbar-width:none; -ms-overflow-style:none;
  mask-image:linear-gradient(to right, transparent, black 20px, black calc(100% - 20px), transparent);
  -webkit-mask-image:linear-gradient(to right, transparent, black 20px, black calc(100% - 20px), transparent);
}
.site-nav::-webkit-scrollbar{display:none;}
.site-nav-group{display:flex; align-items:center; gap:2px; flex-shrink:0;}
.site-nav-divider{width:1px; height:14px; background:var(--line-2); margin:0 6px; flex-shrink:0;}
.site-nav-link{
  font-family:var(--sans); font-size:12.5px; color:var(--ink-2); text-decoration:none;
  padding:6px 8px; border-radius:20px; border:1px solid transparent; white-space:nowrap;
  transition:border-color .16s ease, color .16s ease, background .16s ease;
}
.site-nav-link:hover{color:var(--ink); border-color:var(--line-2);}
.site-nav-link.is-active{color:var(--teal); background:var(--teal-soft); border-color:rgba(52,216,196,.35);}

.site-head-right{display:flex; align-items:center; gap:12px; flex-shrink:0;}
.site-demo-cta{
  display:none; align-items:center; gap:6px; font-family:var(--mono); font-size:11px; letter-spacing:.06em;
  color:#04120f; background:var(--teal); padding:8px 14px; border-radius:20px; text-decoration:none;
  white-space:nowrap; transition:filter .12s ease;
}
.site-demo-cta:hover{filter:brightness(1.08);}
.site-demo-cta svg{width:12px; height:12px;}
.site-lang{display:flex; border:1px solid var(--line-2); border-radius:20px; overflow:hidden; flex-shrink:0;}
.site-lang-b{padding:6px 11px; font-size:11px; letter-spacing:.06em; color:var(--ink-2); font-family:var(--mono); background:none; border:none; cursor:pointer;}
.site-lang-b.is-active{background:var(--teal-soft); color:var(--teal);}
.site-burger{
  display:flex; align-items:center; justify-content:center; width:36px; height:36px;
  border:1px solid var(--line-2); border-radius:10px; background:none; color:var(--ink); cursor:pointer;
}
.site-burger svg{width:18px; height:18px;}

@media (pointer: coarse){
  .site-lang-b{padding:14px 13px;}
  .site-burger{width:44px; height:44px;}
}

.site-nav{display:none;}
@media (min-width: 980px){
  .site-kick{display:inline;}
  .site-demo-cta{display:inline-flex;}
  .site-burger{display:none;}
  .site-nav{display:flex;}
}

.site-drawer-scrim{
  position:fixed; inset:0; z-index:60; background:rgba(6,9,13,.7);
  animation:siteFade .18s ease both;
}
.site-drawer{
  position:absolute; top:0; right:0; bottom:0; width:min(360px, 88vw);
  background:var(--panel); border-left:1px solid var(--line-2);
  display:flex; flex-direction:column; padding:18px 20px 28px; overflow-y:auto;
  animation:siteSlideIn .22s cubic-bezier(.16,1,.3,1) both;
}
.site-drawer-head{display:flex; align-items:center; justify-content:space-between; margin-bottom:18px;}
.site-drawer-close{
  width:32px; height:32px; display:flex; align-items:center; justify-content:center;
  border:1px solid var(--line-2); border-radius:8px; background:none; color:var(--ink); cursor:pointer;
}
.site-drawer-close svg{width:16px; height:16px;}
.site-drawer-home{
  font-family:var(--serif); font-size:16px; color:var(--ink); text-decoration:none;
  padding:10px 0; border-bottom:1px solid var(--line); margin-bottom:14px;
}
.site-drawer-group{margin-bottom:16px;}
.site-nav-group-l{font-family:var(--mono); font-size:9px; letter-spacing:.16em; color:var(--ink-3); text-transform:uppercase; white-space:nowrap;}
.site-drawer-group .site-nav-group-l{display:block; margin-bottom:8px;}
.site-drawer-link{
  display:flex; align-items:center; gap:10px; font-size:14px; color:var(--ink-2); text-decoration:none;
  padding:9px 4px; border-radius:8px; transition:color .14s ease, background .14s ease;
}
.site-drawer-link:hover{color:var(--ink); background:var(--panel-2);}
.site-drawer-link.is-active{color:var(--teal);}
.site-drawer-link-num{font-family:var(--mono); font-size:10px; color:var(--ink-3); width:18px; flex-shrink:0;}
.site-drawer-link.is-active .site-drawer-link-num{color:var(--teal);}

@keyframes siteDotPulse{0%,100%{box-shadow:0 0 0 4px var(--teal-soft);} 50%{box-shadow:0 0 0 7px rgba(52,216,196,.05);}}
@keyframes siteFade{from{opacity:0;} to{opacity:1;}}
@keyframes siteSlideIn{from{transform:translateX(24px); opacity:0;} to{transform:translateX(0); opacity:1;}}

@media (prefers-reduced-motion: reduce){
  .site-dot{animation:none;}
  .site-drawer-scrim, .site-drawer{animation:none;}
}
`;
