import React from "react";
import { Link } from "react-router-dom";
import { PiArrowLeft, PiArrowRight, PiSquaresFour } from "react-icons/pi";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import { SHELL } from "../i18n/shellCopy.js";
import { CHAPTERS, chapterIndex } from "../pages/chapters.js";

export default function ChapterPager({ currentId }) {
  const { lang } = useLanguage();
  const t = SHELL[lang];
  const idx = chapterIndex(currentId);
  const prev = idx > 0 ? CHAPTERS[idx - 1] : null;
  const next = idx < CHAPTERS.length - 1 ? CHAPTERS[idx + 1] : null;

  return (
    <nav className="pager" aria-label={t.caseStudy}>
      <style>{CSS}</style>

      {prev ? (
        <Link to={prev.path} className="pager-side pager-prev">
          <PiArrowLeft aria-hidden="true" />
          <span className="pager-side-text">
            <span className="pager-side-l">{t.prev}</span>
            <span className="pager-side-t">
              {prev.num} · {prev.title[lang]}
            </span>
          </span>
        </Link>
      ) : (
        <span className="pager-side pager-empty" />
      )}

      <Link to="/#chapters" className="pager-index">
        <PiSquaresFour aria-hidden="true" />
        {t.backToChapters}
      </Link>

      {next ? (
        <Link to={next.path} className="pager-side pager-next">
          <span className="pager-side-text">
            <span className="pager-side-l">{t.next}</span>
            <span className="pager-side-t">
              {next.num} · {next.title[lang]}
            </span>
          </span>
          <PiArrowRight aria-hidden="true" />
        </Link>
      ) : (
        <span className="pager-side pager-empty" />
      )}
    </nav>
  );
}

const CSS = `
.pager{
  max-width:var(--shell-max); margin:44px auto 0; padding:24px 24px 0;
  display:flex; align-items:center; justify-content:space-between; gap:16px;
  border-top:1px solid var(--line); flex-wrap:wrap;
}
.pager-side{
  display:flex; align-items:center; gap:10px; text-decoration:none; color:var(--ink-2);
  padding:10px 6px; max-width:36%; transition:color .16s ease;
}
.pager-side svg{width:16px; height:16px; flex-shrink:0; color:var(--ink-3); transition:color .16s ease;}
.pager-side:hover{color:var(--teal);}
.pager-side:hover svg{color:var(--teal);}
.pager-next{margin-left:auto; text-align:right;}
.pager-side-text{display:flex; flex-direction:column; gap:3px; min-width:0;}
.pager-next .pager-side-text{align-items:flex-end;}
.pager-side-l{font-family:var(--mono); font-size:9.5px; letter-spacing:.14em; color:var(--ink-3); text-transform:uppercase;}
.pager-side-t{font-family:var(--serif); font-size:14.5px; color:inherit; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;}
.pager-empty{flex:1;}
.pager-index{
  display:flex; align-items:center; gap:7px; font-family:var(--mono); font-size:11px; letter-spacing:.08em;
  color:var(--ink-2); text-decoration:none; border:1px solid var(--line-2); border-radius:20px; padding:9px 16px;
  white-space:nowrap; transition:all .16s ease; flex-shrink:0;
}
.pager-index svg{width:14px; height:14px;}
.pager-index:hover{color:var(--teal); border-color:rgba(52,216,196,.4); background:var(--teal-soft);}

@media (max-width: 768px){
  .pager{flex-direction:column; align-items:stretch;}
  .pager-side{max-width:100%;}
  .pager-next{margin-left:0; text-align:left;}
  .pager-next .pager-side-text{align-items:flex-start;}
  .pager-index{order:-1; align-self:flex-start;}
}
`;
