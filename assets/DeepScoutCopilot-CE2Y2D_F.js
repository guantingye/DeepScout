import{r as d,u as Y,j as e}from"./index-BA1yXuvC.js";import{COMPANIES as j,PRESET_IDS as _}from"./companies-Cra_LAtR.js";const W={en:{wordmark:"DEEPSCOUT",kicker:"AI SCOUTING COPILOT",feeds:"SIGNAL FEEDS",feedList:["FUNDING","PATENTS","NEWS","TEAM"],inputLabel:"Company, technology, or thesis to scout",placeholder:"e.g. solid-state cooling for AI data centers",scan:"Scan signals",presets:"Try a scouted company",states:"Show designed states",stLow:"Low-confidence query",stNone:"Insufficient signal",stErr:"Feed timeout",scanning1:"SCANNING SIGNAL SOURCES",scanning2:"RESOLVING STRUCTURED BRIEF",idleTitle:"Turn a fuzzy name into a decision-ready brief",idleBody:"DeepScout reads funding, patents, news, and team signals, then resolves them into a structured brief — each field carries its source and a confidence read, and anything it can't verify is flagged for a human.",snapshot:"SNAPSHOT",stage:"Stage",sector:"Sector",founded:"Founded",hq:"HQ",team:"Team",summary:"SIGNAL SUMMARY",evidence:"STRUCTURED EVIDENCE",source:"Source",conf:"Confidence",open:"Open questions",unverified:"UNVERIFIED",conflicting:"CONFLICTING SIGNAL",verifiedByYou:"Verified by you",verify:"Mark verified",reco:"RECOMMENDED NEXT MOVE",call:"Worth a call",monitor:"Monitor",pass:"Pass for now",hitl:"This brief is a starting point. The decision stays with the analyst.",aVerify:"Verify a field",aFlag:"Flag inaccuracy",aRescan:"Re-scan",flagged:"Flagged for human review",lowTitle:"Thin public signal",lowBody:"Not enough corroborated public data to write a confident brief. What exists is shown below and marked unverified — treat as a lead, not a conclusion.",noneTitle:"Insufficient signal — no brief written",noneBody:"DeepScout found too little corroborated data to answer responsibly, so it will not fabricate a brief. Narrow the query, or route to manual research.",errTitle:"A signal source timed out",errBody:"The news feed did not respond, so this brief would be incomplete. Retry the scan, or narrow the query to sources that are responding.",retry:"Retry scan",conf_high:"High",conf_med:"Medium",conf_low:"Low",read:"signal"},zh:{wordmark:"DEEPSCOUT",kicker:"AI 情報偵搜副駕",feeds:"訊號源",feedList:["融資","專利","新聞","團隊"],inputLabel:"要偵搜的公司、技術或命題",placeholder:"例如：AI 資料中心的固態散熱",scan:"掃描訊號",presets:"試搜一家新創",states:"檢視狀態設計",stLow:"低信心查詢",stNone:"訊號不足",stErr:"訊號源逾時",scanning1:"掃描訊號源中",scanning2:"解析結構化 brief 中",idleTitle:"把模糊的名字，變成可決策的 brief",idleBody:"DeepScout 讀取融資、專利、新聞與團隊訊號，解析成一份結構化 brief——每個欄位都附來源與信心判讀，無法驗證的一律標記交由人工確認。",snapshot:"快照",stage:"階段",sector:"領域",founded:"成立",hq:"總部",team:"團隊",summary:"訊號摘要",evidence:"結構化證據",source:"來源",conf:"信心",open:"待釐清",unverified:"未驗證",conflicting:"訊號衝突",verifiedByYou:"已由你確認",verify:"標記已確認",reco:"建議下一步",call:"值得深談",monitor:"持續觀察",pass:"暫不推進",hitl:"這份 brief 是起點，決策權留在分析師手上。",aVerify:"驗證欄位",aFlag:"回報不準確",aRescan:"重新掃描",flagged:"已送人工複核",lowTitle:"公開訊號稀薄",lowBody:"缺乏足夠可佐證的公開資料以寫出高信心 brief。現有內容如下並全數標記未驗證——請視為線索，而非結論。",noneTitle:"訊號不足——未產出 brief",noneBody:"DeepScout 找到的可佐證資料太少，無法負責任地作答，因此不會捏造 brief。請縮小查詢範圍，或轉交人工研究。",errTitle:"有一個訊號源逾時",errBody:"新聞源未回應，此時的 brief 會不完整。請重新掃描，或將查詢縮小到有回應的來源。",retry:"重新掃描",conf_high:"高",conf_med:"中",conf_low:"低",read:"訊號"}},H={name:null,signal:"medium",fields:[{key:"market",label:{en:"Market signal",zh:"市場訊號"},value:{en:"Active research area, fragmented players",zh:"活躍研究領域，玩家分散"},source:{en:"Aggregated news",zh:"彙整新聞"},confidence:"low"},{key:"players",label:{en:"Named players",zh:"已知玩家"},value:{en:"No single company resolved from query",zh:"查詢無法收斂到單一公司"},source:{en:"—",zh:"—"},confidence:"low"}],open:[{field:{en:"Specific company / entity",zh:"特定公司 / 主體"},note:{en:"Query is a theme, not an entity — name a company to deepen.",zh:"查詢為主題而非主體——指定公司名可深掘。"},level:"unverified"},{field:{en:"Traction & funding",zh:"驗證進度與融資"},note:{en:"Requires a named entity to retrieve.",zh:"需指定主體才能檢索。"},level:"unverified"}]},N={high:{bars:3,tone:"teal"},medium:{bars:2,tone:"amber"},low:{bars:1,tone:"rose"}},E={strong:"high",medium:"medium",weak:"low"};function C({level:x,label:g}){const f=N[x]||N.low;return e.jsx("span",{className:"ds-meter",role:"img","aria-label":g,children:[0,1,2].map(r=>e.jsx("span",{className:"ds-bar"+(r<f.bars?" is-on ds-tone-"+f.tone:"")},r))})}const X=()=>e.jsx("svg",{width:"11",height:"11",viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:e.jsx("path",{d:"M9 15l6-6M10 6h4a4 4 0 010 8h-1M14 18h-4a4 4 0 010-8h1",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round"})}),R=()=>e.jsx("svg",{width:"12",height:"12",viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:e.jsx("path",{d:"M4 12l5 5L20 6",stroke:"currentColor",strokeWidth:"2.4",strokeLinecap:"round",strokeLinejoin:"round"})}),k=()=>e.jsxs("svg",{width:"11",height:"11",viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:[e.jsx("path",{d:"M12 3l9 16H3L12 3z",stroke:"currentColor",strokeWidth:"2",strokeLinejoin:"round"}),e.jsx("path",{d:"M12 10v4",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round"}),e.jsx("circle",{cx:"12",cy:"17",r:"1",fill:"currentColor"})]}),Q=90;function J(x,g){if(!x)return null;const f=new Date(x+"T00:00:00Z").getTime();if(Number.isNaN(f))return null;const r=Math.max(0,Math.round((Date.now()-f)/864e5)),w=r>Q;let c;return g==="zh"?c=r===0?"今天擷取":r===1?"昨天擷取":r<30?r+" 天前擷取":r<365?Math.round(r/30)+" 個月前擷取":Math.round(r/365)+" 年前擷取":c=r===0?"retrieved today":r===1?"retrieved 1 day ago":r<30?"retrieved "+r+"d ago":r<365?"retrieved "+Math.round(r/30)+"mo ago":"retrieved "+Math.round(r/365)+"y ago",{text:c,stale:w}}function ee({lang:x}={}){const[g,f]=d.useState("en"),r=x??g,w=x!=null,[c,T]=d.useState("idle"),[i,B]=d.useState(null),[L,D]=d.useState(""),[O,I]=d.useState({}),[q,z]=d.useState(!1),[u,U]=d.useState(!1),v=d.useRef([]),a=W[r];d.useEffect(()=>{var m;const s=window.matchMedia("(prefers-reduced-motion: reduce)"),n=()=>U(s.matches);return n(),(m=s.addEventListener)==null||m.call(s,"change",n),()=>{var l;return(l=s.removeEventListener)==null?void 0:l.call(s,"change",n)}},[]);const M=()=>{v.current.forEach(clearTimeout),v.current=[]};d.useEffect(()=>()=>M(),[]);const p=d.useCallback(s=>{M(),I({}),z(!1),B(s),T("scanning");const n=u?0:1650;v.current.push(setTimeout(()=>T("result"),n))},[u]),[S]=Y();d.useEffect(()=>{const s=S.get("company"),n=S.get("state");s&&j[s]?p(s):n&&["low","insufficient","error"].includes(n)&&p(n)},[S]);const F=()=>p(L.trim()?"freeform":"low"),P=s=>s==="call"?"ds-v-call":s==="monitor"?"ds-v-monitor":"ds-v-pass",G=s=>s==="call"?a.call:s==="monitor"?a.monitor:a.pass,V=()=>{z(!0);const s=setTimeout(()=>z(!1),2400);v.current.push(s)},b=i&&j[i],o=b?j[i]:i==="freeform"||i==="low"?H:null,t=s=>s&&typeof s=="object"?s[r]:s;return e.jsxs("div",{className:"ds-root","data-reduced":u?"1":"0",children:[e.jsx("style",{children:K}),e.jsxs("header",{className:"ds-head",children:[e.jsxs("div",{className:"ds-brand",children:[e.jsx("span",{className:"ds-dot","aria-hidden":"true"}),e.jsx("span",{className:"ds-wm",children:a.wordmark}),e.jsx("span",{className:"ds-kick",children:a.kicker})]}),e.jsxs("div",{className:"ds-head-right",children:[e.jsxs("div",{className:"ds-feeds","aria-hidden":"true",children:[e.jsx("span",{className:"ds-feeds-l",children:a.feeds}),a.feedList.map(s=>e.jsx("span",{className:"ds-feed-tag",children:s},s))]}),!w&&e.jsxs("div",{className:"ds-lang",role:"group","aria-label":"Language",children:[e.jsx("button",{className:"ds-lang-b"+(r==="en"?" is-active":""),onClick:()=>f("en"),"aria-pressed":r==="en",children:"EN"}),e.jsx("button",{className:"ds-lang-b"+(r==="zh"?" is-active":""),onClick:()=>f("zh"),"aria-pressed":r==="zh",children:"繁中"})]})]})]}),e.jsxs("section",{className:"ds-console",children:[e.jsx("label",{className:"ds-in-label",htmlFor:"ds-q",children:a.inputLabel}),e.jsxs("div",{className:"ds-in-row",children:[e.jsx("input",{id:"ds-q",className:"ds-input",value:L,onChange:s=>D(s.target.value),onKeyDown:s=>s.key==="Enter"&&F(),placeholder:a.placeholder,spellCheck:"false"}),e.jsx("button",{className:"ds-scan",onClick:F,children:a.scan})]}),e.jsxs("div",{className:"ds-chips",children:[e.jsx("span",{className:"ds-chips-l",children:a.presets}),_.map(s=>{const n=j[s];return e.jsxs("button",{className:"ds-chip"+(i===s?" is-active":""),onClick:()=>p(s),children:[n.name,e.jsx(C,{level:E[n.signal],label:n.name+" signal "+(N[E[n.signal]]?n.signal:"")})]},s)})]}),e.jsxs("div",{className:"ds-states",children:[e.jsx("span",{className:"ds-states-l",children:a.states}),e.jsx("button",{className:"ds-state-b"+(i==="low"?" is-active":""),onClick:()=>p("low"),children:a.stLow}),e.jsx("button",{className:"ds-state-b"+(i==="insufficient"?" is-active":""),onClick:()=>p("insufficient"),children:a.stNone}),e.jsx("button",{className:"ds-state-b"+(i==="error"?" is-active":""),onClick:()=>p("error"),children:a.stErr})]})]}),e.jsxs("section",{className:"ds-out","aria-live":"polite",children:[c==="idle"&&e.jsxs("div",{className:"ds-idle",children:[e.jsx("h2",{className:"ds-idle-t",children:a.idleTitle}),e.jsx("p",{className:"ds-idle-b",children:a.idleBody})]}),c==="scanning"&&e.jsxs("div",{className:"ds-scanning","aria-hidden":"true",children:[e.jsxs("div",{className:"ds-scan-line",children:["◇ ",a.scanning1,e.jsx("span",{className:"ds-ell"})]}),e.jsx("div",{className:"ds-scan-feeds",children:a.feedList.map((s,n)=>e.jsxs("div",{className:"ds-scan-feed"+(i==="error"&&n===2?" is-fail":""),style:{animationDelay:u?"0s":n*.16+"s"},children:[e.jsx("span",{className:"ds-scan-feed-n",children:s}),e.jsx("span",{className:"ds-scan-feed-s",children:i==="error"&&n===2?"TIMEOUT":"LOCKED"})]},s))}),e.jsxs("div",{className:"ds-scan-line ds-scan-line-2",children:["◇ ",a.scanning2,e.jsx("span",{className:"ds-ell"})]})]}),c==="result"&&i==="insufficient"&&e.jsxs("div",{className:"ds-guard ds-guard-none",children:[e.jsx("div",{className:"ds-guard-ico",children:e.jsx(k,{})}),e.jsx("h2",{className:"ds-guard-t",children:a.noneTitle}),e.jsx("p",{className:"ds-guard-b",children:a.noneBody})]}),c==="result"&&i==="error"&&e.jsxs("div",{className:"ds-guard ds-guard-err",children:[e.jsx("div",{className:"ds-guard-ico",children:e.jsx(k,{})}),e.jsx("h2",{className:"ds-guard-t",children:a.errTitle}),e.jsx("p",{className:"ds-guard-b",children:a.errBody}),e.jsx("button",{className:"ds-retry",onClick:()=>p("error"),children:a.retry})]}),c==="result"&&o&&e.jsxs("article",{className:"ds-brief",children:[(i==="low"||i==="freeform")&&e.jsxs("div",{className:"ds-low-banner",children:[e.jsxs("div",{className:"ds-low-t",children:[e.jsx(k,{})," ",a.lowTitle]}),e.jsx("p",{className:"ds-low-b",children:a.lowBody})]}),b&&e.jsxs("div",{className:"ds-snap",children:[e.jsxs("div",{className:"ds-snap-head",children:[e.jsxs("div",{children:[e.jsx("div",{className:"ds-eyebrow",children:a.snapshot}),e.jsx("h2",{className:"ds-name",children:o.name}),e.jsx("p",{className:"ds-tag",children:t(o.tagline)})]}),e.jsxs("div",{className:"ds-signal",children:[e.jsx("span",{className:"ds-signal-l",children:r==="en"?"SIGNAL":"訊號"}),e.jsx(C,{level:E[o.signal],label:"overall signal "+o.signal})]})]}),e.jsxs("dl",{className:"ds-snap-grid",children:[e.jsxs("div",{children:[e.jsx("dt",{children:a.stage}),e.jsx("dd",{children:t(o.snapshot.stage)})]}),e.jsxs("div",{children:[e.jsx("dt",{children:a.sector}),e.jsx("dd",{children:t(o.snapshot.sector)})]}),e.jsxs("div",{children:[e.jsx("dt",{children:a.founded}),e.jsx("dd",{children:o.snapshot.founded})]}),e.jsxs("div",{children:[e.jsx("dt",{children:a.hq}),e.jsx("dd",{children:t(o.snapshot.hq)})]}),e.jsxs("div",{children:[e.jsx("dt",{children:a.team}),e.jsx("dd",{children:o.snapshot.team})]})]})]}),b&&e.jsxs("div",{className:"ds-block",children:[e.jsx("div",{className:"ds-eyebrow",children:a.summary}),e.jsx("p",{className:"ds-summary",children:t(o.summary)})]}),e.jsxs("div",{className:"ds-block",children:[e.jsx("div",{className:"ds-eyebrow",children:a.evidence}),e.jsx("div",{className:"ds-fields",children:o.fields.map(s=>{var h,y,A;const n=(h=s.source)!=null&&h.label?t(s.source.label):t(s.source),m=(y=s.source)==null?void 0:y.url,l=J((A=s.source)==null?void 0:A.retrievedAt,r);return e.jsxs("div",{className:"ds-field",children:[e.jsxs("div",{className:"ds-field-top",children:[e.jsx("span",{className:"ds-field-label",children:t(s.label)}),e.jsxs("span",{className:"ds-field-conf",children:[e.jsx(C,{level:s.confidence,label:a.conf+": "+a["conf_"+s.confidence]}),e.jsx("span",{className:"ds-conf-txt ds-tone-txt-"+N[s.confidence].tone,children:a["conf_"+s.confidence]})]})]}),e.jsx("div",{className:"ds-field-val",children:t(s.value)}),e.jsxs("div",{className:"ds-field-src",children:[e.jsx(X,{}),a.source,":"," ",m?e.jsx("a",{className:"ds-field-src-link",href:m,target:"_blank",rel:"noopener noreferrer",children:n}):n,l&&e.jsxs("span",{className:"ds-field-time"+(l.stale?" is-stale":""),children:[" · ",l.text]})]})]},s.key)})})]}),e.jsxs("div",{className:"ds-block",children:[e.jsx("div",{className:"ds-eyebrow",children:a.open}),e.jsx("div",{className:"ds-open",children:o.open.map((s,n)=>{const m="open-"+n,l=O[m],h=s.level==="conflicting"?"rose":"amber";return e.jsxs("div",{className:"ds-open-row ds-tone-edge-"+(l?"teal":h),children:[e.jsxs("div",{className:"ds-open-main",children:[e.jsxs("div",{className:"ds-open-top",children:[e.jsx("span",{className:"ds-open-field",children:t(s.field)}),l?e.jsxs("span",{className:"ds-flag ds-flag-ok",children:[e.jsx(R,{})," ",a.verifiedByYou]}):e.jsxs("span",{className:"ds-flag ds-flag-"+h,children:[e.jsx(k,{})," ",s.level==="conflicting"?a.conflicting:a.unverified]})]}),e.jsx("p",{className:"ds-open-note",children:t(s.note)})]}),!l&&e.jsx("button",{className:"ds-open-verify",onClick:()=>I(y=>({...y,[m]:!0})),children:a.verify})]},m)})})]}),b&&e.jsxs("div",{className:"ds-reco "+P(o.reco.verdict),children:[e.jsxs("div",{className:"ds-reco-head",children:[e.jsx("span",{className:"ds-eyebrow ds-reco-eye",children:a.reco}),e.jsx("span",{className:"ds-verdict",children:G(o.reco.verdict)})]}),e.jsx("p",{className:"ds-reco-body",children:t(o.reco.rationale)})]}),e.jsxs("div",{className:"ds-hitl",children:[e.jsx("p",{className:"ds-hitl-note",children:a.hitl}),e.jsxs("div",{className:"ds-hitl-actions",children:[e.jsx("button",{className:"ds-act",onClick:()=>{const s=document.querySelector(".ds-open-verify");s&&s.focus()},children:a.aVerify}),e.jsx("button",{className:"ds-act",onClick:V,children:a.aFlag}),e.jsx("button",{className:"ds-act ds-act-primary",onClick:()=>p(i),children:a.aRescan})]}),q&&e.jsxs("div",{className:"ds-toast",role:"status",children:[e.jsx(R,{})," ",a.flagged]})]})]})]})]})}const K=`
@import url('https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;1,6..72,400&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&display=swap');

.ds-root{
  --bg:#0A0E14; --panel:#10151F; --panel-2:#141B28; --panel-3:#182234;
  --line:rgba(255,255,255,.07); --line-2:rgba(255,255,255,.12);
  --ink:#E9EEF6; --ink-2:#9BA9BC; --ink-3:#66748A;
  --teal:#34D8C4; --teal-dim:#123f39; --teal-soft:rgba(52,216,196,.12);
  --amber:#F2A93C; --amber-dim:#3f3010; --amber-soft:rgba(242,169,60,.12);
  --rose:#E27A72; --rose-dim:#3f201d; --rose-soft:rgba(226,122,114,.12);
  --serif:'Newsreader','Noto Serif TC',Georgia,'Times New Roman',serif;
  --sans:'Inter','PingFang TC','Noto Sans TC',system-ui,-apple-system,'Segoe UI',sans-serif;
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

@media (pointer: coarse){
  .ds-chip{padding:14px 15px;}
  .ds-state-b{padding:15px 14px;}
  .ds-lang-b{padding:14px 13px;}
}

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
.ds-field-src{display:flex; align-items:center; flex-wrap:wrap; gap:0 5px; font-family:var(--mono); font-size:10.5px;
  letter-spacing:.03em; color:var(--ink-3); line-height:1.6;}
.ds-field-src svg{color:var(--teal); flex-shrink:0;}
.ds-field-src-link{color:var(--ink-2); text-decoration:underline; text-decoration-color:var(--line-2); text-underline-offset:2px; transition:color .14s ease;}
.ds-field-src-link:hover{color:var(--teal); text-decoration-color:var(--teal);}
.ds-field-time{color:var(--ink-3);}
.ds-field-time.is-stale{color:var(--amber);}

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
`;export{ee as default};
