import React, { Suspense, useEffect } from "react";
import { PiCircleDashed } from "react-icons/pi";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import { SHELL } from "../i18n/shellCopy.js";
import { GROUPS, CHAPTER_COMPONENTS } from "../pages/chapters.js";
import ChapterPager from "./ChapterPager.jsx";

function ModuleLoading({ label }) {
  return (
    <div className="mod-loading" role="status" aria-live="polite">
      <style>{LOADING_CSS}</style>
      <PiCircleDashed className="mod-loading-ic" aria-hidden="true" />
      <span className="mod-loading-t">{label}</span>
      <span className="mod-loading-ell" aria-hidden="true" />
    </div>
  );
}

export default function PageFrame({ chapter }) {
  const { lang } = useLanguage();
  const t = SHELL[lang];
  const Component = CHAPTER_COMPONENTS[chapter.id];

  useEffect(() => {
    document.title = `${chapter.title[lang]} · ${t.wordmark} — ${t.kicker}`;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", chapter.brief[lang]);
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [chapter, lang, t]);

  return (
    <article className="page-frame" id="top">
      <style>{CSS}</style>

      <header className="pf-head">
        <div className="pf-eyebrow">
          <span className="pf-num">{chapter.num}</span>
          <span className="pf-eyebrow-sep" aria-hidden="true" />
          <span className="pf-group">{t.chapterLabel} · {GROUPS[chapter.group][lang]}</span>
        </div>
        <h1 className="pf-title">{chapter.title[lang]}</h1>

        <div className="pf-note">
          <span className="pf-note-label">{t.analystNote}</span>
          <p className="pf-note-lede">{chapter.lede[lang]}</p>
          <p className="pf-note-brief">{chapter.brief[lang]}</p>
        </div>
      </header>

      <div className="pf-stage">
        <Suspense fallback={<ModuleLoading label={t.loading} />}>
          <Component lang={lang} />
        </Suspense>
      </div>

      <ChapterPager currentId={chapter.id} />
    </article>
  );
}

const CSS = `
.page-frame{max-width:var(--shell-max); margin:0 auto; padding:48px 24px 8px;}
.pf-head{max-width:760px; margin:0 auto 40px;}
.pf-eyebrow{display:flex; align-items:center; gap:10px; margin-bottom:16px;}
.pf-num{font-family:var(--mono); font-size:12px; letter-spacing:.1em; color:var(--teal);}
.pf-eyebrow-sep{width:22px; height:1px; background:var(--line-2);}
.pf-group{font-family:var(--mono); font-size:10.5px; letter-spacing:.18em; color:var(--ink-3); text-transform:uppercase;}
.pf-title{font-family:var(--serif); font-weight:500; font-size:clamp(30px,4.4vw,44px); line-height:1.1; margin:0 0 22px; color:var(--ink);}

.pf-note{
  position:relative; max-width:70ch; padding:14px 20px 16px 22px;
  border-left:2px solid var(--amber); background:linear-gradient(90deg, var(--amber-soft), transparent 65%);
  border-radius:0 var(--r-sm) var(--r-sm) 0;
}
.pf-note-label{
  display:block; font-family:var(--mono); font-size:9.5px; letter-spacing:.2em; color:var(--amber);
  text-transform:uppercase; margin-bottom:8px;
}
.pf-note-lede{font-family:var(--serif); font-style:italic; font-size:16.5px; line-height:1.5; color:var(--ink); margin:0 0 8px;}
.pf-note-brief{font-size:13.5px; line-height:1.65; color:var(--ink-2); margin:0;}

.pf-stage{display:flex; justify-content:center;}

@media (max-width: 720px){
  .page-frame{padding:36px 16px 8px;}
}
`;

const LOADING_CSS = `
.mod-loading{
  max-width:920px; width:100%; margin:0 auto; display:flex; align-items:center; gap:12px;
  padding:60px 24px; justify-content:center; border:1px solid var(--line-2); border-radius:20px;
  background:radial-gradient(120% 90% at 15% -10%, #121a29 0%, var(--bg) 55%);
  color:var(--ink-3); font-family:var(--mono); font-size:12px; letter-spacing:.14em;
}
.mod-loading-ic{width:16px; height:16px; color:var(--teal); animation:modSpin 1.1s linear infinite;}
.mod-loading-ell::after{content:'...'; animation:modEll 1.2s steps(4,end) infinite;}
@keyframes modSpin{to{transform:rotate(360deg);}}
@keyframes modEll{0%{opacity:.3;} 50%{opacity:1;} 100%{opacity:.3;}}
@media (prefers-reduced-motion: reduce){
  .mod-loading-ic{animation:none;}
  .mod-loading-ell::after{animation:none;}
}
`;
