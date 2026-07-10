import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  PiArrowUpRight,
  PiArrowRight,
  PiArrowDown,
  PiPencilSimpleLine,
  PiBroadcast,
  PiFileText,
  PiWarningCircle,
  PiUserCheck,
  PiFlagCheckered,
  PiMagnifyingGlass,
  PiChartLineUp,
  PiBuildings,
  PiTarget,
  PiShieldCheck,
} from "react-icons/pi";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import { SHELL } from "../i18n/shellCopy.js";
import { HOME } from "./homeCopy.js";
import { CHAPTERS, GROUPS } from "./chapters.js";

const GROUP_ORDER = ["product", "research", "strategy", "system"];

const LOOP_ICONS = [PiPencilSimpleLine, PiBroadcast, PiFileText, PiWarningCircle, PiUserCheck, PiFlagCheckered];
const PERSONA_ICONS = [PiMagnifyingGlass, PiChartLineUp, PiBuildings];

/* One-time stagger-in as each section scrolls into view — a directed reveal
   rather than a long, flat document. Respects prefers-reduced-motion via the
   global transition kill-switch in global.css. */
function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, className: "hm-reveal" + (visible ? " is-visible" : "") };
}

export default function HomePage() {
  const { lang } = useLanguage();
  const t = SHELL[lang];
  const h = HOME[lang];
  const loopReveal = useReveal();
  const personaReveal = useReveal();
  const starReveal = useReveal();
  const chaptersReveal = useReveal();
  const honestyReveal = useReveal();

  useEffect(() => {
    document.title = `${t.wordmark} — ${t.kicker}`;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", h.heroBody);
  }, [t, h]);

  return (
    <div className="home">
      <style>{CSS}</style>

      {/* ---------------------------------------------------------------- Hero */}
      <section className="hm-hero">
        <div className="hm-hero-atmos" aria-hidden="true">
          <span className="hm-ring hm-ring-1" />
          <span className="hm-ring hm-ring-2" />
          <span className="hm-ring hm-ring-3" />
          <span className="hm-hero-dot" />
        </div>
        <div className="hm-hero-inner">
          <span className="hm-kicker">{h.heroKicker}</span>
          <h1 className="hm-hero-title">{h.heroTitle}</h1>
          <p className="hm-hero-body">{h.heroBody}</p>
          <div className="hm-hero-ctas">
            <Link to="/copilot" className="hm-cta-primary">
              {h.ctaPrimary}
              <PiArrowUpRight aria-hidden="true" />
            </Link>
            <a
              href="#chapters"
              className="hm-cta-secondary"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("chapters")?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
            >
              {h.ctaSecondary}
            </a>
          </div>
          <p className="hm-proof">{h.proofStrip}</p>
        </div>
      </section>

      {/* ------------------------------------------------------------ Core loop */}
      <section ref={loopReveal.ref} className={"hm-section hm-loop " + loopReveal.className}>
        <div className="hm-section-head">
          <span className="hm-eyebrow">{h.loopKicker}</span>
          <h2 className="hm-section-title">{h.loopTitle}</h2>
          <p className="hm-section-body">{h.loopBody}</p>
        </div>

        <ol className="hm-loop-row">
          {h.loopSteps.map((step, i) => {
            const Icon = LOOP_ICONS[i];
            const isHuman = i === 4;
            return (
              <li key={step.n} className={"hm-loop-step" + (isHuman ? " is-human" : "")}>
                <div className="hm-loop-card">
                  <div className="hm-loop-top">
                    <span className="hm-loop-num">{step.n}</span>
                    <Icon className="hm-loop-icon" aria-hidden="true" />
                  </div>
                  <h3 className="hm-loop-t">{step.t}</h3>
                  <p className="hm-loop-b">{step.b}</p>
                  {isHuman && <span className="hm-loop-tag">{h.loopHumanTag}</span>}
                </div>
                {i < h.loopSteps.length - 1 && (
                  <span className="hm-loop-arrow" aria-hidden="true">
                    <PiArrowRight className="hm-loop-arrow-h" />
                    <PiArrowDown className="hm-loop-arrow-v" />
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </section>

      {/* ------------------------------------------------------------- Personas */}
      <section ref={personaReveal.ref} className={"hm-section hm-personas " + personaReveal.className}>
        <div className="hm-section-head">
          <span className="hm-eyebrow">{h.personaKicker}</span>
          <h2 className="hm-section-title">{h.personaTitle}</h2>
          <p className="hm-section-body">{h.personaBody}</p>
        </div>

        <div className="hm-persona-grid">
          {h.personas.map((p, i) => {
            const Icon = PERSONA_ICONS[i];
            return (
              <article className="hm-persona-card" key={p.name}>
                <div className="hm-persona-top">
                  <Icon className="hm-persona-icon" aria-hidden="true" />
                  <span className="hm-persona-role">{p.role}</span>
                </div>
                <h3 className="hm-persona-name">{p.name}</h3>
                <p className="hm-persona-pain">{p.pain}</p>
                <p className="hm-persona-gain">{p.gain}</p>
              </article>
            );
          })}
        </div>

        <Link to="/personas" className="hm-inline-link">
          {h.personaCta}
          <PiArrowRight aria-hidden="true" />
        </Link>
      </section>

      {/* --------------------------------------------------------- North Star */}
      <section ref={starReveal.ref} className={"hm-section hm-star " + starReveal.className}>
        <div className="hm-star-card">
          <span className="hm-eyebrow hm-eyebrow-center">
            <PiTarget aria-hidden="true" /> {h.starKicker}
          </span>
          <p className="hm-star-title">
            {h.starTitle}
            <br />
            <em>{h.starSub}</em>
          </p>

          <div className="hm-metric-cols">
            <div className="hm-metric-col hm-metric-col-input">
              <span className="hm-metric-label">
                <PiChartLineUp aria-hidden="true" /> {h.inputLabel}
              </span>
              <ul className="hm-metric-list">
                {h.inputMetrics.map((m) => (
                  <li key={m.t}>
                    <span className="hm-metric-t">{m.t}</span>
                    <span className="hm-metric-b">{m.b}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="hm-metric-col hm-metric-col-guard">
              <span className="hm-metric-label">
                <PiShieldCheck aria-hidden="true" /> {h.guardLabel}
              </span>
              <ul className="hm-metric-list">
                {h.guardMetrics.map((m) => (
                  <li key={m.t}>
                    <span className="hm-metric-t">{m.t}</span>
                    <span className="hm-metric-b">{m.b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------- Chapters */}
      <section ref={chaptersReveal.ref} className={"hm-section hm-chapters " + chaptersReveal.className} id="chapters">
        <div className="hm-section-head">
          <span className="hm-eyebrow">{h.chaptersKicker}</span>
          <h2 className="hm-section-title">{h.chaptersTitle}</h2>
          <p className="hm-section-body">{h.chaptersBody}</p>
        </div>

        <div className="hm-chapter-grid">
          {GROUP_ORDER.flatMap((g) => CHAPTERS.filter((c) => c.group === g)).map((c) => (
            <Link to={c.path} className="hm-chapter-card" key={c.id}>
              <div className="hm-chapter-top">
                <span className="hm-chapter-num">{c.num}</span>
                <span className="hm-chapter-group">{GROUPS[c.group][lang]}</span>
              </div>
              <h3 className="hm-chapter-title">{c.title[lang]}</h3>
              <p className="hm-chapter-lede">{c.lede[lang]}</p>
              <span className="hm-chapter-go" aria-hidden="true">
                <PiArrowUpRight />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ----------------------------------------------------------- Honesty */}
      <section ref={honestyReveal.ref} className={"hm-section hm-honesty " + honestyReveal.className}>
        <div className="hm-honesty-card">
          <span className="hm-eyebrow">{h.honestyKicker}</span>
          <h2 className="hm-honesty-title">{h.honestyTitle}</h2>
          <p className="hm-honesty-body">{h.honestyBody}</p>
        </div>
      </section>
    </div>
  );
}

const CSS = `
.home{max-width:var(--shell-max); margin:0 auto; padding:0 24px;}

/* ---------------------------------------------------------------- hero */
.hm-hero{
  position:relative; overflow:hidden; text-align:center;
  padding:96px 20px 64px; margin:0 -24px 8px;
  background:radial-gradient(120% 90% at 50% -10%, #131a29 0%, var(--bg) 62%);
}
.hm-hero-atmos{position:absolute; inset:0; display:flex; align-items:center; justify-content:center; pointer-events:none;}
.hm-ring{position:absolute; border:1px solid rgba(52,216,196,.16); border-radius:50%;
  width:220px; height:220px; animation:hmPing 3.6s ease-out infinite;}
.hm-ring-2{width:220px; height:220px; animation-delay:1.1s;}
.hm-ring-3{width:220px; height:220px; animation-delay:2.2s;}
.hm-hero-dot{width:9px; height:9px; border-radius:50%; background:var(--teal); box-shadow:0 0 0 4px var(--teal-soft);}
.hm-hero-inner{position:relative; max-width:760px; margin:0 auto;}
.hm-kicker{display:inline-block; font-family:var(--mono); font-size:11px; letter-spacing:.28em; color:var(--teal); margin-bottom:22px;}
.hm-hero-title{font-family:var(--serif); font-weight:500; font-size:clamp(34px,5.6vw,60px); line-height:1.12; margin:0 0 22px; color:var(--ink);}
.hm-hero-body{font-size:16.5px; line-height:1.7; color:var(--ink-2); max-width:64ch; margin:0 auto 34px;}
.hm-hero-ctas{display:flex; align-items:center; justify-content:center; gap:14px; flex-wrap:wrap; margin-bottom:22px;}
.hm-cta-primary{
  display:inline-flex; align-items:center; gap:8px; font-family:var(--mono); font-size:13px; letter-spacing:.05em;
  color:#04120f; background:var(--teal); padding:13px 24px; border-radius:26px; text-decoration:none;
  transition:filter .14s ease, transform .14s ease;
}
.hm-cta-primary:hover{filter:brightness(1.08); transform:translateY(-1px);}
.hm-cta-primary svg{width:15px; height:15px;}
.hm-cta-secondary{
  font-family:var(--mono); font-size:13px; letter-spacing:.05em; color:var(--ink-2);
  padding:13px 22px; border-radius:26px; border:1px solid var(--line-2); text-decoration:none;
  transition:all .14s ease;
}
.hm-cta-secondary:hover{color:var(--ink); border-color:var(--ink-2);}
.hm-proof{font-family:var(--mono); font-size:11px; letter-spacing:.04em; color:var(--ink-3); margin:0;}

/* --------------------------------------------------------- shared section */
.hm-section{padding:76px 0; border-top:1px solid var(--line);}
.hm-reveal{opacity:0; transform:translateY(22px); transition:opacity .7s ease, transform .7s ease;}
.hm-reveal.is-visible{opacity:1; transform:translateY(0);}
.hm-section-head{max-width:640px; margin:0 auto 44px; text-align:center;}
.hm-eyebrow{
  display:inline-flex; align-items:center; gap:7px; font-family:var(--mono); font-size:10.5px;
  letter-spacing:.24em; color:var(--amber); text-transform:uppercase; margin-bottom:14px;
}
.hm-eyebrow svg{width:12px; height:12px;}
.hm-section-title{font-family:var(--serif); font-weight:500; font-size:clamp(24px,3.2vw,34px); line-height:1.22; margin:0 0 14px; color:var(--ink);}
.hm-section-body{font-size:14.5px; line-height:1.7; color:var(--ink-2); margin:0;}

/* ------------------------------------------------------------- core loop */
.hm-loop-row{display:flex; flex-direction:column; gap:0; list-style:none; margin:0; padding:0;}
.hm-loop-step{display:flex; flex-direction:column; align-items:center;}
.hm-loop-card{
  background:var(--panel); border:1px solid var(--line-2); border-radius:var(--r); padding:18px 16px;
  display:flex; flex-direction:column; gap:8px; height:100%; transition:border-color .16s ease;
}
.hm-loop-step.is-human .hm-loop-card{border-color:rgba(242,169,60,.4); background:linear-gradient(180deg,var(--amber-soft),transparent);}
.hm-loop-top{display:flex; align-items:center; justify-content:space-between;}
.hm-loop-num{font-family:var(--mono); font-size:11px; color:var(--ink-3); letter-spacing:.08em;}
.hm-loop-icon{width:16px; height:16px; color:var(--teal); flex-shrink:0;}
.is-human .hm-loop-icon{color:var(--amber);}
.hm-loop-t{font-family:var(--serif); font-size:15.5px; font-weight:500; margin:0; color:var(--ink); line-height:1.3;}
.hm-loop-b{font-size:12px; line-height:1.55; color:var(--ink-2); margin:0; flex:1;}
.hm-loop-tag{
  align-self:flex-start; font-family:var(--mono); font-size:9px; letter-spacing:.08em; color:var(--amber);
  background:var(--amber-soft); border:1px solid rgba(242,169,60,.35); border-radius:20px; padding:4px 8px; margin-top:2px;
}
.hm-loop-arrow{display:flex; align-items:center; justify-content:center; color:var(--ink-3); flex-shrink:0; padding:10px 0; width:100%;}
.hm-loop-arrow-h{display:none;}
.hm-loop-arrow-v{display:block; width:14px; height:14px;}

/* ------------------------------------------------------------- personas */
.hm-persona-grid{display:grid; grid-template-columns:repeat(3,1fr); gap:16px; margin-bottom:28px;}
.hm-persona-card{
  background:var(--panel); border:1px solid var(--line-2); border-radius:var(--r); padding:24px 22px;
  transition:border-color .16s ease, transform .16s ease;
}
.hm-persona-card:hover{border-color:rgba(52,216,196,.35); transform:translateY(-2px);}
.hm-persona-top{display:flex; align-items:center; gap:10px; margin-bottom:14px;}
.hm-persona-icon{width:18px; height:18px; color:var(--teal); flex-shrink:0;}
.hm-persona-role{font-family:var(--mono); font-size:9.5px; letter-spacing:.16em; color:var(--ink-3); text-transform:uppercase;}
.hm-persona-name{font-family:var(--serif); font-weight:500; font-size:20px; margin:0 0 12px; color:var(--ink);}
.hm-persona-pain{font-size:13px; line-height:1.6; color:var(--rose); margin:0 0 8px;}
.hm-persona-gain{font-size:13px; line-height:1.6; color:var(--ink-2); margin:0;}

.hm-inline-link{
  display:flex; align-items:center; justify-content:center; gap:7px; font-family:var(--mono); font-size:12px;
  letter-spacing:.05em; color:var(--teal); text-decoration:none; width:fit-content; margin:0 auto;
}
.hm-inline-link svg{width:13px; height:13px; transition:transform .16s ease;}
.hm-inline-link:hover svg{transform:translateX(3px);}

/* ------------------------------------------------------------- north star */
.hm-star-card{
  max-width:880px; margin:0 auto; text-align:center; background:var(--panel); border:1px solid var(--line-2);
  border-radius:var(--r-lg); padding:48px 40px;
}
.hm-eyebrow-center{justify-content:center; width:100%;}
.hm-star-title{font-family:var(--serif); font-style:italic; font-size:clamp(19px,2.6vw,25px); line-height:1.5;
  color:var(--ink); max-width:56ch; margin:0 auto 40px;}
.hm-star-title em{color:var(--teal); font-style:italic;}

.hm-metric-cols{display:grid; grid-template-columns:1fr 1fr; gap:1px; background:var(--line);
  border:1px solid var(--line); border-radius:var(--r-sm); overflow:hidden; text-align:left;}
.hm-metric-col{background:var(--panel-2); padding:22px 24px;}
.hm-metric-label{
  display:inline-flex; align-items:center; gap:7px; font-family:var(--mono); font-size:10px; letter-spacing:.14em;
  text-transform:uppercase; margin-bottom:14px;
}
.hm-metric-col-input .hm-metric-label{color:var(--teal);}
.hm-metric-col-guard .hm-metric-label{color:var(--rose);}
.hm-metric-label svg{width:13px; height:13px;}
.hm-metric-list{list-style:none; margin:0; padding:0; display:flex; flex-direction:column; gap:11px;}
.hm-metric-list li{display:flex; flex-direction:column; gap:2px;}
.hm-metric-t{font-size:13.5px; font-weight:500; color:var(--ink);}
.hm-metric-b{font-size:12px; line-height:1.5; color:var(--ink-2);}

/* ------------------------------------------------------------- chapters */
.hm-chapter-grid{display:grid; grid-template-columns:repeat(4,1fr); gap:14px;}
.hm-chapter-card{
  position:relative; display:block; background:var(--panel); border:1px solid var(--line-2); border-radius:var(--r);
  padding:20px 20px 26px; text-decoration:none; transition:border-color .16s ease, transform .16s ease;
}
.hm-chapter-card:hover{border-color:rgba(52,216,196,.4); transform:translateY(-2px);}
.hm-chapter-top{display:flex; align-items:center; justify-content:space-between; margin-bottom:14px;}
.hm-chapter-num{font-family:var(--mono); font-size:11px; color:var(--teal);}
.hm-chapter-group{font-family:var(--mono); font-size:9px; letter-spacing:.12em; color:var(--ink-3); text-transform:uppercase;}
.hm-chapter-title{font-family:var(--serif); font-weight:500; font-size:16.5px; line-height:1.3; margin:0 0 10px; color:var(--ink);}
.hm-chapter-lede{font-size:12.5px; line-height:1.55; color:var(--ink-2); margin:0;}
.hm-chapter-go{position:absolute; right:16px; bottom:16px; width:24px; height:24px; border-radius:50%;
  display:flex; align-items:center; justify-content:center; border:1px solid var(--line-2); color:var(--ink-3);
  opacity:0; transform:translate(-3px,3px); transition:all .16s ease;}
.hm-chapter-go svg{width:11px; height:11px;}
.hm-chapter-card:hover .hm-chapter-go{opacity:1; transform:translate(0,0); border-color:var(--teal); color:var(--teal);}

/* -------------------------------------------------------------- honesty */
.hm-honesty{padding-bottom:96px;}
.hm-honesty-card{
  max-width:820px; margin:0 auto; text-align:center; padding:36px 8px 0; border-top:1px dashed var(--line-2);
}
.hm-honesty-title{font-family:var(--serif); font-style:italic; font-weight:500; font-size:clamp(19px,2.6vw,24px);
  line-height:1.4; color:var(--ink); margin:0 0 16px;}
.hm-honesty-body{font-size:13.5px; line-height:1.75; color:var(--ink-2); margin:0;}

/* ------------------------------------------------------------ animation */
@keyframes hmPing{
  0%{ transform:scale(.55); opacity:.85; }
  80%{ transform:scale(1.9); opacity:0; }
  100%{ transform:scale(1.9); opacity:0; }
}

/* ------------------------------------------------------------ responsive */
/* loop: mobile-first vertical stack (base rules above) → tablet 3-col grid → desktop 6-up row */
@media (min-width: 640px){
  .hm-loop-row{display:grid; grid-template-columns:repeat(3,1fr); gap:16px 14px;}
  .hm-loop-step{display:block;}
  .hm-loop-arrow{display:none;}
}
@media (min-width: 981px){
  .hm-loop-row{display:flex; flex-direction:row; align-items:stretch; gap:0;}
  .hm-loop-step{display:flex; flex-direction:row; align-items:stretch; flex:1; min-width:0;}
  .hm-loop-card{flex:1; min-width:0;}
  .hm-loop-arrow{display:flex; width:26px; flex:0 0 auto; padding:0;}
  .hm-loop-arrow-h{display:block;}
  .hm-loop-arrow-v{display:none;}
}

@media (max-width: 980px){
  .hm-persona-grid{grid-template-columns:1fr 1fr;}
  .hm-chapter-grid{grid-template-columns:repeat(2,1fr);}
}
@media (max-width: 720px){
  .home{padding:0 16px;}
  .hm-hero{padding:72px 16px 48px; margin:0 -16px 8px;}
  .hm-section{padding:56px 0;}
  .hm-persona-grid{grid-template-columns:1fr;}
  .hm-metric-cols{grid-template-columns:1fr;}
  .hm-chapter-grid{grid-template-columns:1fr;}
  .hm-star-card{padding:36px 22px;}
}

@media (prefers-reduced-motion: reduce){
  .hm-ring{animation:none; opacity:0;}
}
`;
