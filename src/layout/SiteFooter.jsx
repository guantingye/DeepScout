import React from "react";
import { NavLink } from "react-router-dom";
import { PiArrowUp, PiGithubLogo, PiLinkedinLogo, PiEnvelope } from "react-icons/pi";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import { SHELL } from "../i18n/shellCopy.js";
import { CHAPTERS, GROUPS } from "../pages/chapters.js";

const GROUP_ORDER = ["product", "research", "strategy", "system"];

// Social links render only when set to a real URL — leave one null to hide its
// icon rather than ship a broken placeholder link.
const AUTHOR = {
  name: "DeepScout",
  github: "https://github.com/guantingye/DeepScout",
  linkedin: null,
  email: null,
};

export default function SiteFooter() {
  const { lang } = useLanguage();
  const t = SHELL[lang];

  return (
    <footer className="site-foot">
      <style>{CSS}</style>
      <div className="site-foot-inner">
        <div className="site-foot-top">
          <div className="site-foot-brand">
            <div className="site-foot-wm">
              <span className="site-dot" aria-hidden="true" />
              {t.wordmark}
            </div>
            <p className="site-foot-role">{t.footerRole}</p>
          </div>

          <nav className="site-foot-nav" aria-label={t.caseStudy}>
            {GROUP_ORDER.map((g) => (
              <div className="site-foot-group" key={g}>
                <span className="site-foot-group-l">{GROUPS[g][lang]}</span>
                {CHAPTERS.filter((c) => c.group === g).map((c) => (
                  <NavLink key={c.id} to={c.path} className="site-foot-link">
                    {c.title[lang]}
                  </NavLink>
                ))}
              </div>
            ))}
          </nav>
        </div>

        <div className="site-foot-disclaimer">
          <p>{t.footerDisclaimer}</p>
        </div>

        <div className="site-foot-bottom">
          <div className="site-foot-author">
            <span className="site-foot-author-l">{t.footerBuiltBy}</span>
            <span className="site-foot-author-n">{AUTHOR.name}</span>
            {AUTHOR.github && (
              <a href={AUTHOR.github} className="site-foot-author-ic" aria-label="GitHub" target="_blank" rel="noopener noreferrer"><PiGithubLogo aria-hidden="true" /></a>
            )}
            {AUTHOR.linkedin && (
              <a href={AUTHOR.linkedin} className="site-foot-author-ic" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer"><PiLinkedinLogo aria-hidden="true" /></a>
            )}
            {AUTHOR.email && (
              <a href={AUTHOR.email} className="site-foot-author-ic" aria-label="Email"><PiEnvelope aria-hidden="true" /></a>
            )}
          </div>
          <div className="site-foot-bottom-r">
            <span className="site-foot-built">{t.footerBuiltWith}</span>
            <a
              className="site-foot-top-link"
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              {t.footerBackToTop}
              <PiArrowUp aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

const CSS = `
.site-foot{border-top:1px solid var(--line); margin-top:auto; background:var(--panel);}
.site-foot-inner{max-width:var(--shell-max); margin:0 auto; padding:44px 24px 28px;}
.site-foot-top{display:flex; justify-content:space-between; gap:40px; flex-wrap:wrap; padding-bottom:28px; border-bottom:1px solid var(--line);}
.site-foot-brand{max-width:280px;}
.site-foot-wm{display:flex; align-items:center; gap:9px; font-family:var(--mono); font-weight:600; letter-spacing:.2em; font-size:13px; margin-bottom:10px;}
.site-dot{width:8px; height:8px; border-radius:50%; background:var(--teal); box-shadow:0 0 0 4px var(--teal-soft); flex-shrink:0;}
.site-foot-role{margin:0; font-size:13px; color:var(--ink-2); line-height:1.6;}

.site-foot-nav{display:flex; gap:36px; flex-wrap:wrap;}
.site-foot-group{display:flex; flex-direction:column; gap:8px; min-width:120px;}
.site-foot-group-l{font-family:var(--mono); font-size:9.5px; letter-spacing:.16em; color:var(--ink-3); text-transform:uppercase; margin-bottom:2px;}
.site-foot-link{font-size:13px; color:var(--ink-2); text-decoration:none; transition:color .14s ease;}
.site-foot-link:hover{color:var(--teal);}

.site-foot-disclaimer{padding:22px 0; border-bottom:1px solid var(--line);}
.site-foot-disclaimer p{margin:0; font-size:12px; line-height:1.7; color:var(--ink-2); max-width:76ch; font-style:italic;}

.site-foot-bottom{display:flex; justify-content:space-between; align-items:center; gap:16px; padding-top:18px; flex-wrap:wrap;}
.site-foot-bottom-r{display:flex; align-items:center; gap:20px; flex-wrap:wrap;}
.site-foot-author{display:flex; align-items:center; gap:10px; flex-wrap:wrap;}
.site-foot-author-l{font-family:var(--mono); font-size:10.5px; letter-spacing:.08em; color:var(--ink-3);}
.site-foot-author-n{font-size:13px; color:var(--ink-2); font-weight:500;}
.site-foot-author-ic{display:flex; align-items:center; justify-content:center; width:26px; height:26px;
  border:1px solid var(--line-2); border-radius:50%; color:var(--ink-3); transition:all .16s ease;}
.site-foot-author-ic:hover{color:var(--teal); border-color:var(--teal);}
.site-foot-author-ic svg{width:13px; height:13px;}
.site-foot-built{font-family:var(--mono); font-size:10.5px; letter-spacing:.08em; color:var(--ink-3);}
.site-foot-top-link{display:inline-flex; align-items:center; gap:6px; font-family:var(--mono); font-size:10.5px; letter-spacing:.08em; color:var(--ink-2); text-decoration:none;}
.site-foot-top-link:hover{color:var(--teal);}
.site-foot-top-link svg{width:11px; height:11px;}
`;
