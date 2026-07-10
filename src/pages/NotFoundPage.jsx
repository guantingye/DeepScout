import React from "react";
import { Link } from "react-router-dom";
import { PiArrowLeft } from "react-icons/pi";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import { SHELL } from "../i18n/shellCopy.js";

export default function NotFoundPage() {
  const { lang } = useLanguage();
  const t = SHELL[lang];

  return (
    <div className="nf">
      <style>{CSS}</style>
      <span className="nf-kicker">{t.notFoundKicker}</span>
      <h1 className="nf-title">{t.notFoundTitle}</h1>
      <p className="nf-body">{t.notFoundBody}</p>
      <Link to="/" className="nf-cta">
        <PiArrowLeft aria-hidden="true" />
        {t.backHome}
      </Link>
    </div>
  );
}

const CSS = `
.nf{max-width:520px; margin:0 auto; padding:120px 24px; text-align:center;}
.nf-kicker{font-family:var(--mono); font-size:12px; letter-spacing:.3em; color:var(--rose);}
.nf-title{font-family:var(--serif); font-weight:500; font-size:32px; margin:16px 0 12px; color:var(--ink);}
.nf-body{font-size:14.5px; line-height:1.7; color:var(--ink-2); margin:0 0 28px;}
.nf-cta{
  display:inline-flex; align-items:center; gap:8px; font-family:var(--mono); font-size:12px; letter-spacing:.08em;
  color:var(--teal); border:1px solid rgba(52,216,196,.4); border-radius:20px; padding:11px 20px; text-decoration:none;
  transition:background .16s ease;
}
.nf-cta:hover{background:var(--teal-soft);}
.nf-cta svg{width:14px; height:14px;}
`;
