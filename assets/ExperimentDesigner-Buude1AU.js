import{r as n,j as e}from"./index-BA1yXuvC.js";const j=42,h=12,M=1.96,D=.84,y=20,U=2*Math.pow(M+D,2),s={a:{mean:42,ci:[39,45]},b:{mean:26,ci:[23.5,28.5]},effect:-16,effectCi:[-19,-13],p:"< 0.01"},w=[{id:"quality",base:88,obs:90,margin:3,dir:"drop",unit:"%"},{id:"overtrust",base:6,obs:9,margin:5,dir:"rise",unit:"%"},{id:"fabricate",base:3,obs:3.5,margin:1,dir:"rise",unit:"%"}],d={en:{module:"EXPERIMENT DESIGN",title:"Prove the AI helped — and guard the ways it could quietly hurt.",lede:"Speed is easy to celebrate and easy to fake. This experiment tests whether DeepScout's AI-drafted brief actually helps analysts — with guardrail metrics watching the failure modes a generative feature can hide: lower decision quality, and quiet over-trust.",hypL:"HYPOTHESIS",ifL:"IF",thenL:"THEN",becL:"BECAUSE",withoutL:"WITHOUT",hypIf:"we give analysts an AI-drafted, sourced, flag-marked brief",hypThen:"time-to-defensible-brief drops",hypBec:"structure and sourcing remove manual assembly",hypWithout:"reducing decision quality or increasing over-trust",varL:"VARIANTS",vA:"Control (A)",vAd:"Current manual workflow — the analyst researches and writes the brief.",vB:"Treatment (B)",vBd:"DeepScout AI-drafted structured brief with sources and UNVERIFIED flags.",metL:"METRICS",primaryL:"PRIMARY",primaryN:"Time-to-defensible-brief",lower:"lower is better",guardL:"GUARDRAILS · must not regress",gName:{quality:"Brief acceptance rate",overtrust:"Over-trust rate (unreviewed unverified fields)",fabricate:"Fabrication-acceptance rate"},gDir:{drop:"must not drop",rise:"must not rise"},aiNote:"The guardrails are the AI-safety of the test: a generative feature can win on speed while raising over-trust or letting unverified facts through. Tied to the Risk Register.",sizeL:"SAMPLE SIZE",assume:"ASSUMPTIONS",baseA:"Baseline",sd:"Std dev",alpha:"α",power:"Power",thru:"Throughput",perWk:"/wk",mdeL:"Minimum detectable effect",perArm:"per arm",total:"total",dur:"est. duration",wk:"wk",runL:"Run experiment (simulated)",replayL:"Replay",resL:"RESULT · primary metric",ctrl:"Control",treat:"Treatment",minU:"min",effectL:"Effect",ci95:"95% CI",guardResL:"GUARDRAIL CHECK",within:"within margin",watch:"watch",breach:"breach",marginW:"margin",verdictL:"DECISION",verdict:"Ship · with monitoring",verdictBody:"Primary improved significantly and quality held. Over-trust rose slightly but stayed within margin — ship, and keep the automation-bias guardrail on watch.",foot:"Effect and guardrail figures are illustrative. Decision rule: ship only if the primary wins AND every guardrail holds."},zh:{module:"實驗設計",title:"證明 AI 有幫上忙——同時守住它可能悄悄造成的傷害。",lede:"速度容易慶祝、也容易造假。這個實驗要檢驗 DeepScout 的 AI 起草 brief 是不是真的幫到了分析師，同時用 guardrail 指標盯住生成式功能可能藏起來的失效：決策品質下降，還有悄悄發生的 over-trust。",hypL:"假說",ifL:"若",thenL:"則",becL:"因為",withoutL:"且不",hypIf:"給分析師一份 AI 起草、附來源、標記旗標的 brief",hypThen:"產出可守 brief 的時間會下降",hypBec:"結構與來源省去了手動拼裝",hypWithout:"降低決策品質或提高 over-trust",varL:"變體",vA:"對照組 (A)",vAd:"現行手動流程——分析師自行研究並撰寫 brief。",vB:"實驗組 (B)",vBd:"DeepScout AI 起草的結構化 brief，附來源與未驗證旗標。",metL:"指標",primaryL:"主要指標",primaryN:"產出可守 brief 的時間",lower:"越低越好",guardL:"防護欄指標 · 不得退步",gName:{quality:"brief 採用率",overtrust:"over-trust 率（未檢視的未驗證欄位）",fabricate:"捏造採納率"},gDir:{drop:"不得下降",rise:"不得上升"},aiNote:"guardrail 就是這個實驗的「AI 安全」：生成式功能可能贏了速度，卻拉高 over-trust 或讓未驗證事實混入。扣回風險登錄。",sizeL:"樣本量",assume:"假設",baseA:"基準",sd:"標準差",alpha:"α",power:"檢定力",thru:"產能",perWk:"/週",mdeL:"最小可偵測效果",perArm:"每組",total:"總計",dur:"預估時程",wk:"週",runL:"執行實驗（模擬）",replayL:"重播",resL:"結果 · 主要指標",ctrl:"對照組",treat:"實驗組",minU:"分",effectL:"效果",ci95:"95% 信賴區間",guardResL:"防護欄檢查",within:"在容許範圍內",watch:"留意",breach:"越界",marginW:"容許",verdictL:"決策",verdict:"上線 · 但持續監測",verdictBody:"主要指標顯著改善、品質維持。over-trust 略升但仍在容許範圍內——上線，並持續盯住自動化偏誤這道防護欄。",foot:"效果與 guardrail 數字為示意。上線的規則很單純：主要指標要贏，而且每道防護欄都得守住，兩個條件缺一不可。"}},P=l=>{const p=l/100*j;return Math.ceil(U*h*h/(p*p))},f=1e3,F=150,k=46,L=40,N=15,W=50,q=f-k-L,i=l=>k+(l-N)/(W-N)*q;function H({lang:l}={}){const[p,g]=n.useState("en"),o=l??p,z=l!=null,[x,A]=n.useState(20),[S,I]=n.useState(!1),[E,u]=n.useState(0),[R,B]=n.useState(!1),a=d[o],v=r=>r&&typeof r=="object"?r[o]:r;n.useEffect(()=>{var c;const r=window.matchMedia("(prefers-reduced-motion: reduce)"),t=()=>B(r.matches);return t(),(c=r.addEventListener)==null||c.call(r,"change",t),()=>{var b;return(b=r.removeEventListener)==null?void 0:b.call(r,"change",t)}},[]);const m=n.useMemo(()=>P(x),[x]),C=Math.ceil(2*m/y),T=r=>{const t=r.dir==="rise"?r.obs-r.base:r.base-r.obs;return t>r.margin?"breach":t>r.margin*.5?"watch":"within"};return e.jsxs("div",{className:"ex-root","data-reduced":R?"1":"0",children:[e.jsx("style",{children:O}),e.jsxs("header",{className:"ex-head",children:[e.jsxs("div",{className:"ex-brand",children:[e.jsx("span",{className:"ex-dot","aria-hidden":"true"}),e.jsx("span",{className:"ex-wm",children:"DEEPSCOUT"}),e.jsx("span",{className:"ex-mod",children:a.module})]}),!z&&e.jsxs("div",{className:"ex-lang",role:"group","aria-label":"Language",children:[e.jsx("button",{className:"ex-lang-b"+(o==="en"?" on":""),onClick:()=>g("en"),"aria-pressed":o==="en",children:"EN"}),e.jsx("button",{className:"ex-lang-b"+(o==="zh"?" on":""),onClick:()=>g("zh"),"aria-pressed":o==="zh",children:"繁中"})]})]}),e.jsxs("div",{className:"ex-intro",children:[e.jsx("h2",{className:"ex-title",children:a.title}),e.jsx("p",{className:"ex-lede",children:a.lede})]}),e.jsxs("div",{className:"ex-hyp",children:[e.jsx("span",{className:"ex-eyebrow",children:a.hypL}),e.jsxs("p",{className:"ex-hyp-p",children:[e.jsx("span",{className:"ex-cl",children:a.ifL})," ",a.hypIf," ",e.jsx("span",{className:"ex-cl ex-cl-then",children:a.thenL})," ",a.hypThen," ",e.jsx("span",{className:"ex-cl ex-cl-bec",children:a.becL})," ",a.hypBec," ",e.jsx("span",{className:"ex-cl ex-cl-wo",children:a.withoutL})," ",a.hypWithout,"."]})]}),e.jsxs("div",{className:"ex-sec",children:[e.jsx("span",{className:"ex-eyebrow",children:a.varL}),e.jsxs("div",{className:"ex-vars",children:[e.jsxs("div",{className:"ex-var ctrl",children:[e.jsx("div",{className:"ex-var-t",children:a.vA}),e.jsx("p",{children:v({en:d.en.vAd,zh:d.zh.vAd})})]}),e.jsxs("div",{className:"ex-var treat",children:[e.jsx("div",{className:"ex-var-t",children:a.vB}),e.jsx("p",{children:v({en:d.en.vBd,zh:d.zh.vBd})})]})]})]}),e.jsxs("div",{className:"ex-sec",children:[e.jsx("span",{className:"ex-eyebrow",children:a.metL}),e.jsxs("div",{className:"ex-primary",children:[e.jsx("div",{className:"ex-primary-l",children:a.primaryL}),e.jsxs("div",{className:"ex-primary-main",children:[e.jsx("span",{className:"ex-primary-n",children:a.primaryN}),e.jsxs("span",{className:"ex-dirn",children:["↓ ",a.lower]})]})]}),e.jsx("div",{className:"ex-guard-l",children:a.guardL}),e.jsx("div",{className:"ex-guards",children:w.map(r=>e.jsxs("div",{className:"ex-guard",children:[e.jsx("span",{className:"ex-guard-n",children:a.gName[r.id]}),e.jsxs("span",{className:"ex-guard-d",children:[r.dir==="rise"?"↑":"↓"," ",a.gDir[r.dir]]})]},r.id))}),e.jsx("p",{className:"ex-ai-note",children:a.aiNote})]}),e.jsxs("div",{className:"ex-sec",children:[e.jsx("span",{className:"ex-eyebrow",children:a.sizeL}),e.jsxs("div",{className:"ex-assume",children:[e.jsx("span",{className:"ex-assume-l",children:a.assume}),e.jsxs("span",{className:"ex-chip",children:[e.jsx("i",{children:a.baseA}),j," ",a.minU]}),e.jsxs("span",{className:"ex-chip",children:[e.jsx("i",{children:a.sd}),h," ",a.minU]}),e.jsxs("span",{className:"ex-chip",children:[e.jsx("i",{children:a.alpha}),"0.05"]}),e.jsxs("span",{className:"ex-chip",children:[e.jsx("i",{children:a.power}),"80%"]}),e.jsxs("span",{className:"ex-chip",children:[e.jsx("i",{children:a.thru}),y,a.perWk]})]}),e.jsxs("div",{className:"ex-mde",children:[e.jsxs("div",{className:"ex-mde-top",children:[e.jsx("label",{htmlFor:"ex-mde-r",className:"ex-mde-l",children:a.mdeL}),e.jsxs("span",{className:"ex-mde-v",children:[x,"%"]})]}),e.jsx("input",{id:"ex-mde-r",className:"ex-range",type:"range",min:"5",max:"40",step:"5",value:x,onChange:r=>A(Number(r.target.value)),"aria-valuetext":x+"% minimum detectable effect"})]}),e.jsxs("div",{className:"ex-size-out",children:[e.jsxs("div",{className:"ex-so",children:[e.jsx("span",{className:"ex-so-n",children:m}),e.jsx("span",{className:"ex-so-l",children:a.perArm})]}),e.jsxs("div",{className:"ex-so",children:[e.jsx("span",{className:"ex-so-n",children:m*2}),e.jsx("span",{className:"ex-so-l",children:a.total})]}),e.jsxs("div",{className:"ex-so",children:[e.jsxs("span",{className:"ex-so-n",children:[C," ",a.wk]}),e.jsx("span",{className:"ex-so-l",children:a.dur})]})]})]}),e.jsx("div",{className:"ex-sec ex-run-sec",children:S?e.jsxs("div",{className:"ex-results",children:[e.jsxs("div",{className:"ex-res-head",children:[e.jsx("span",{className:"ex-eyebrow",children:a.resL}),e.jsxs("button",{className:"ex-replay",onClick:()=>u(r=>r+1),children:["↻ ",a.replayL]})]}),e.jsxs("div",{className:"ex-legend",children:[e.jsxs("span",{className:"ex-lg",children:[e.jsx("i",{className:"ex-lg-d ctrl"}),a.ctrl]}),e.jsxs("span",{className:"ex-lg",children:[e.jsx("i",{className:"ex-lg-d treat"}),a.treat]})]}),e.jsxs("svg",{viewBox:"0 0 "+f+" "+F,className:"ex-plot",preserveAspectRatio:"xMidYMid meet",role:"img","aria-label":"Point estimates with 95% confidence intervals: control 42 minutes, treatment 26 minutes",children:[[20,30,40,50].map(r=>e.jsxs("g",{children:[e.jsx("line",{x1:i(r),y1:28,x2:i(r),y2:118,className:"ex-tick"}),e.jsx("text",{x:i(r),y:134,className:"ex-tick-l",textAnchor:"middle",children:r})]},r)),e.jsx("text",{x:22,y:52,className:"ex-row-l",children:"A"}),e.jsx("line",{x1:i(s.a.ci[0]),y1:48,x2:i(s.a.ci[1]),y2:48,className:"ex-ci ctrl"}),e.jsx("line",{x1:i(s.a.ci[0]),y1:42,x2:i(s.a.ci[0]),y2:54,className:"ex-cap ctrl"}),e.jsx("line",{x1:i(s.a.ci[1]),y1:42,x2:i(s.a.ci[1]),y2:54,className:"ex-cap ctrl"}),e.jsx("circle",{cx:i(s.a.mean),cy:48,r:6,className:"ex-pt ctrl"}),e.jsx("text",{x:22,y:98,className:"ex-row-l",children:"B"}),e.jsx("line",{x1:i(s.b.ci[0]),y1:94,x2:i(s.b.ci[1]),y2:94,className:"ex-ci treat"}),e.jsx("line",{x1:i(s.b.ci[0]),y1:88,x2:i(s.b.ci[0]),y2:100,className:"ex-cap treat"}),e.jsx("line",{x1:i(s.b.ci[1]),y1:88,x2:i(s.b.ci[1]),y2:100,className:"ex-cap treat"}),e.jsx("circle",{cx:i(s.b.mean),cy:94,r:6,className:"ex-pt treat"}),e.jsx("text",{x:f-L,y:134,className:"ex-tick-l",textAnchor:"end",children:a.minU})]}),e.jsxs("div",{className:"ex-effect",children:[e.jsx("span",{className:"ex-effect-l",children:a.effectL}),e.jsxs("span",{className:"ex-effect-n",children:[s.effect," ",a.minU]}),e.jsxs("span",{className:"ex-effect-ci",children:[a.ci95," ",s.effectCi[0]," … ",s.effectCi[1]," · p ",s.p]})]}),e.jsxs("div",{className:"ex-guard-res",children:[e.jsx("div",{className:"ex-guard-res-l",children:a.guardResL}),w.map(r=>{const t=T(r),c=(r.obs-r.base).toFixed(r.unit==="%"&&!Number.isInteger(r.obs-r.base)?1:0);return e.jsxs("div",{className:"ex-gr ex-gr-"+t,children:[e.jsx("span",{className:"ex-gr-ic","aria-hidden":"true",children:t==="breach"?"✕":t==="watch"?"!":"✓"}),e.jsx("span",{className:"ex-gr-n",children:a.gName[r.id]}),e.jsxs("span",{className:"ex-gr-nums",children:[r.base,r.unit," → ",r.obs,r.unit," ",e.jsxs("em",{children:["(",c>0?"+":"",c,r.unit,")"]})]}),e.jsxs("span",{className:"ex-gr-tag",children:[t==="breach"?a.breach:t==="watch"?a.watch:a.within," · ",a.marginW," ±",r.margin,r.unit]})]},r.id)})]}),e.jsxs("div",{className:"ex-verdict",children:[e.jsxs("div",{className:"ex-verdict-head",children:[e.jsx("span",{className:"ex-eyebrow ex-verdict-eye",children:a.verdictL}),e.jsx("span",{className:"ex-verdict-n",children:a.verdict})]}),e.jsx("p",{className:"ex-verdict-b",children:a.verdictBody})]})]},E):e.jsxs("button",{className:"ex-run",onClick:()=>{I(!0),u(r=>r+1)},children:["▸ ",a.runL]})}),e.jsx("p",{className:"ex-foot",children:a.foot})]})}const O=`
@import url('https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;1,6..72,400&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&display=swap');

.ex-root{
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
  background:radial-gradient(120% 90% at 18% -10%, #131a29 0%, var(--bg) 56%);
  border:1px solid var(--line-2); border-radius:20px; overflow:hidden;
  box-shadow:0 24px 70px -30px rgba(0,0,0,.8);
}
.ex-root *{box-sizing:border-box;}
.ex-root button{font-family:var(--mono); cursor:pointer; border:none; background:none; color:inherit;}
.ex-root :focus-visible{outline:2px solid var(--teal); outline-offset:2px; border-radius:6px;}

.ex-head{display:flex; align-items:center; justify-content:space-between; gap:16px; padding:16px 22px; border-bottom:1px solid var(--line); flex-wrap:wrap;}
.ex-brand{display:flex; align-items:center; gap:12px; flex-wrap:wrap;}
.ex-dot{width:9px; height:9px; border-radius:50%; background:var(--teal); box-shadow:0 0 0 4px var(--teal-soft); animation:exPulse 2.4s ease-in-out infinite;}
.ex-wm{font-family:var(--mono); font-weight:600; letter-spacing:.22em; font-size:14px;}
.ex-mod{font-family:var(--mono); font-size:10.5px; letter-spacing:.2em; color:var(--ink-3);}
.ex-lang{display:flex; border:1px solid var(--line-2); border-radius:20px; overflow:hidden;}
.ex-lang-b{padding:5px 11px; font-size:11px; letter-spacing:.08em; color:var(--ink-2);}
.ex-lang-b.on{background:var(--teal-soft); color:var(--teal);}

.ex-intro{padding:24px 22px 6px;}
.ex-title{font-family:var(--serif); font-weight:500; font-size:26px; line-height:1.16; margin:0 0 12px; max-width:28ch;}
.ex-lede{color:var(--ink-2); font-size:14.5px; line-height:1.62; margin:0; max-width:72ch;}

.ex-eyebrow{font-family:var(--mono); font-size:10px; letter-spacing:.2em; color:var(--amber); text-transform:uppercase;}

.ex-hyp{margin:18px 22px 4px; padding:16px 18px; border-radius:var(--r); border:1px solid var(--line-2); background:var(--panel);}
.ex-hyp-p{margin:10px 0 0; font-family:var(--serif); font-size:18px; line-height:1.6; color:var(--ink);}
.ex-cl{font-family:var(--mono); font-size:10px; letter-spacing:.12em; color:var(--ink-3); text-transform:uppercase; padding:0 2px;}
.ex-cl-then{color:var(--teal);}
.ex-cl-bec{color:var(--ink-2);}
.ex-cl-wo{color:var(--rose);}

.ex-sec{padding:20px 22px 4px;}
.ex-vars{display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-top:11px;}
.ex-var{padding:14px 16px; border-radius:var(--r-sm); border:1px solid var(--line-2); background:var(--panel);}
.ex-var.ctrl{border-left:3px solid var(--ink-3);}
.ex-var.treat{border-left:3px solid var(--teal);}
.ex-var-t{font-family:var(--mono); font-size:11px; letter-spacing:.1em; margin-bottom:7px;}
.ex-var.ctrl .ex-var-t{color:var(--ink-2);}
.ex-var.treat .ex-var-t{color:var(--teal);}
.ex-var p{margin:0; font-size:13px; line-height:1.5; color:var(--ink-2);}

.ex-primary{display:flex; align-items:center; gap:16px; margin-top:11px; padding:14px 16px; border-radius:var(--r-sm);
  background:var(--teal-soft); border:1px solid rgba(52,216,196,.3); flex-wrap:wrap;}
.ex-primary-l{font-family:var(--mono); font-size:9.5px; letter-spacing:.14em; color:var(--teal);}
.ex-primary-main{display:flex; align-items:baseline; gap:12px; flex-wrap:wrap;}
.ex-primary-n{font-family:var(--serif); font-size:19px; color:var(--ink);}
.ex-dirn{font-family:var(--mono); font-size:11px; color:var(--teal);}
.ex-guard-l,.ex-guard-res-l{font-family:var(--mono); font-size:9.5px; letter-spacing:.14em; color:var(--ink-3); text-transform:uppercase; margin:16px 0 10px;}
.ex-guards{display:flex; flex-direction:column; gap:8px;}
.ex-guard{display:flex; align-items:center; justify-content:space-between; gap:12px; padding:11px 15px;
  border-radius:var(--r-sm); background:var(--panel); border:1px solid var(--line-2); border-left:3px solid var(--amber);}
.ex-guard-n{font-size:13px; color:var(--ink);}
.ex-guard-d{font-family:var(--mono); font-size:10.5px; letter-spacing:.04em; color:var(--amber); white-space:nowrap;}
.ex-ai-note{margin:14px 0 0; font-size:12.5px; line-height:1.55; color:var(--ink-3); border-left:2px solid var(--line-2); padding-left:12px; max-width:70ch;}

.ex-assume{display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin-top:11px;}
.ex-assume-l{font-family:var(--mono); font-size:9px; letter-spacing:.14em; color:var(--ink-3); text-transform:uppercase;}
.ex-chip{display:inline-flex; align-items:center; gap:6px; padding:6px 11px; border-radius:20px; background:var(--panel-2);
  border:1px solid var(--line); font-family:var(--mono); font-size:11px; color:var(--ink);}
.ex-chip i{font-size:9px; letter-spacing:.06em; color:var(--ink-3); font-style:normal;}

.ex-mde{margin-top:18px;}
.ex-mde-top{display:flex; align-items:baseline; justify-content:space-between; margin-bottom:9px;}
.ex-mde-l{font-family:var(--mono); font-size:11px; letter-spacing:.06em; color:var(--ink-2);}
.ex-mde-v{font-family:var(--serif); font-size:22px; font-weight:500; color:var(--teal);}
.ex-range{-webkit-appearance:none; appearance:none; width:100%; height:4px; border-radius:4px;
  background:linear-gradient(90deg, var(--teal) 0%, var(--teal-dim, #123f39) 100%); background:var(--panel-2); outline:none;}
.ex-range::-webkit-slider-runnable-track{height:4px; border-radius:4px; background:var(--line-2);}
.ex-range::-moz-range-track{height:4px; border-radius:4px; background:var(--line-2);}
.ex-range::-webkit-slider-thumb{-webkit-appearance:none; appearance:none; width:18px; height:18px; margin-top:-7px; border-radius:50%;
  background:var(--teal); border:2px solid #04120f; cursor:pointer; box-shadow:0 0 0 4px var(--teal-soft);}
.ex-range::-moz-range-thumb{width:18px; height:18px; border-radius:50%; background:var(--teal); border:2px solid #04120f; cursor:pointer;}

.ex-size-out{display:grid; grid-template-columns:repeat(3,1fr); gap:10px; margin-top:18px;}
.ex-so{display:flex; flex-direction:column; gap:4px; padding:14px 16px; border-radius:var(--r-sm); background:var(--panel); border:1px solid var(--line-2);}
.ex-so-n{font-family:var(--serif); font-weight:500; font-size:26px; line-height:1; color:var(--ink);}
.ex-so-l{font-family:var(--mono); font-size:9.5px; letter-spacing:.1em; color:var(--ink-3); text-transform:uppercase;}

.ex-run-sec{padding-top:18px;}
.ex-run{display:block; width:100%; padding:16px; border-radius:var(--r); background:var(--teal); color:#04120f;
  font-weight:600; letter-spacing:.08em; font-size:13px; transition:filter .12s ease, transform .12s ease;}
.ex-run:hover{filter:brightness(1.08);} .ex-run:active{transform:translateY(1px);}
.ex-results{animation:exFade .35s ease both;}
.ex-res-head{display:flex; align-items:center; justify-content:space-between; gap:12px;}
.ex-replay{font-size:11px; letter-spacing:.06em; color:var(--ink-2); border:1px solid var(--line-2); border-radius:20px; padding:6px 13px;}
.ex-replay:hover{border-color:var(--teal); color:var(--teal);}
.ex-legend{display:flex; gap:18px; margin:12px 0 4px;}
.ex-lg{display:inline-flex; align-items:center; gap:7px; font-family:var(--mono); font-size:10.5px; letter-spacing:.06em; color:var(--ink-2);}
.ex-lg-d{width:9px; height:9px; border-radius:50%;}
.ex-lg-d.ctrl{background:var(--ink-3);} .ex-lg-d.treat{background:var(--teal);}

.ex-plot{width:100%; height:auto; display:block; overflow:visible; margin-top:4px;}
.ex-tick{stroke:var(--line); stroke-width:1;}
.ex-tick-l{fill:var(--ink-3); font-family:var(--mono); font-size:12px;}
.ex-row-l{fill:var(--ink-2); font-family:var(--mono); font-size:14px; font-weight:500;}
.ex-ci{stroke-width:2.5; animation:exGrow .5s ease both;} .ex-ci.ctrl{stroke:var(--ink-3);} .ex-ci.treat{stroke:var(--teal);}
.ex-cap{stroke-width:2;} .ex-cap.ctrl{stroke:var(--ink-3);} .ex-cap.treat{stroke:var(--teal);}
.ex-pt{stroke:#0A0E14; stroke-width:2;} .ex-pt.ctrl{fill:var(--ink-2);} .ex-pt.treat{fill:var(--teal);}

.ex-effect{display:flex; align-items:baseline; gap:12px; flex-wrap:wrap; margin-top:8px; padding:13px 16px;
  border-radius:var(--r-sm); background:var(--panel); border:1px solid var(--line-2);}
.ex-effect-l{font-family:var(--mono); font-size:9.5px; letter-spacing:.14em; color:var(--ink-3); text-transform:uppercase;}
.ex-effect-n{font-family:var(--serif); font-weight:500; font-size:24px; color:var(--teal); line-height:1;}
.ex-effect-ci{font-family:var(--mono); font-size:11px; letter-spacing:.02em; color:var(--ink-2);}

.ex-guard-res{margin-top:16px;}
.ex-gr{display:grid; grid-template-columns:auto 1fr auto auto; gap:12px; align-items:center; padding:11px 15px;
  border-radius:var(--r-sm); background:var(--panel); border:1px solid var(--line-2); margin-bottom:8px;}
.ex-gr-ic{width:20px; height:20px; border-radius:50%; display:flex; align-items:center; justify-content:center;
  font-size:11px; font-weight:700; flex-shrink:0;}
.ex-gr-within .ex-gr-ic{color:var(--teal); background:var(--teal-soft);}
.ex-gr-watch .ex-gr-ic{color:var(--amber); background:var(--amber-soft);}
.ex-gr-breach .ex-gr-ic{color:var(--rose); background:var(--rose-soft);}
.ex-gr-within{border-left:3px solid var(--teal);}
.ex-gr-watch{border-left:3px solid var(--amber);}
.ex-gr-breach{border-left:3px solid var(--rose);}
.ex-gr-n{font-size:13px; color:var(--ink); min-width:0;}
.ex-gr-nums{font-family:var(--mono); font-size:11.5px; color:var(--ink-2); white-space:nowrap;}
.ex-gr-nums em{color:var(--ink-3); font-style:normal;}
.ex-gr-tag{font-family:var(--mono); font-size:9px; letter-spacing:.06em; color:var(--ink-3); white-space:nowrap;}

.ex-verdict{margin-top:16px; padding:17px 19px; border-radius:var(--r); background:linear-gradient(180deg,var(--teal-soft),transparent); border:1px solid rgba(52,216,196,.3);}
.ex-verdict-head{display:flex; align-items:center; gap:14px; margin-bottom:9px; flex-wrap:wrap;}
.ex-verdict-eye{color:var(--teal);}
.ex-verdict-n{font-family:var(--serif); font-weight:500; font-size:22px; color:var(--teal); line-height:1;}
.ex-verdict-b{margin:0; font-size:14px; line-height:1.55; color:var(--ink-2); max-width:70ch;}

.ex-foot{margin:0; padding:18px 22px 24px; font-family:var(--mono); font-size:10.5px; letter-spacing:.03em; color:var(--ink-3); line-height:1.5;}

@keyframes exPulse{0%,100%{box-shadow:0 0 0 4px var(--teal-soft);} 50%{box-shadow:0 0 0 7px rgba(52,216,196,.05);}}
@keyframes exFade{from{opacity:0; transform:translateY(8px);} to{opacity:1; transform:translateY(0);}}
@keyframes exGrow{from{opacity:0;} to{opacity:1;}}

@media (max-width:780px){
  .ex-title{font-size:22px;}
  .ex-vars{grid-template-columns:1fr;}
  .ex-size-out{grid-template-columns:1fr;}
  .ex-gr{grid-template-columns:auto 1fr; gap:6px 10px;}
  .ex-gr-nums,.ex-gr-tag{grid-column:2; text-align:left;}
}

.ex-root[data-reduced="1"] .ex-dot{animation:none;}
.ex-root[data-reduced="1"] .ex-results,
.ex-root[data-reduced="1"] .ex-ci{animation:none; opacity:1;}
`;export{H as default};
