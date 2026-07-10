import{r as p,j as e}from"./index-a93_j1rs.js";const z="#0A0E14",A=[{name:"ink",hex:"#E9EEF6",role:{en:"Primary text",zh:"主要文字"}},{name:"ink-2",hex:"#9BA9BC",role:{en:"Secondary text",zh:"次要文字"}},{name:"ink-3",hex:"#66748A",role:{en:"Muted · labels",zh:"淡化 · 標籤"}},{name:"teal",hex:"#34D8C4",role:{en:"Signal · primary accent",zh:"訊號 · 主要強調"}},{name:"amber",hex:"#F2A93C",role:{en:"Structure · secondary",zh:"結構 · 次要"}},{name:"rose",hex:"#E27A72",role:{en:"Risk · danger",zh:"風險 · 危險"}}],E=[{name:"bg",hex:"#0A0E14"},{name:"panel",hex:"#10151F"},{name:"panel-2",hex:"#141B28"}],S=[{l:{en:"Display · Newsreader 500",zh:"標題大 · Newsreader 500"},cls:"cl-t-disp",s:"28 / 1.15",sample:{en:"AI scouting brief",zh:"AI 偵搜 brief"}},{l:{en:"Heading · Newsreader 500",zh:"標題 · Newsreader 500"},cls:"cl-t-head",s:"20 / 1.2",sample:{en:"From signal to decision",zh:"從訊號到決策"}},{l:{en:"Body · Inter 400",zh:"內文 · Inter 400"},cls:"cl-t-body",s:"15 / 1.6",sample:{en:"Structured, sourced, decision-ready.",zh:"結構化、附來源、可決策。"}},{l:{en:"Label · JetBrains Mono 500",zh:"標籤 · JetBrains Mono 500"},cls:"cl-t-mono",s:"11 / 1.4",sample:"SIGNAL · CONFIDENCE · SOURCE"}],L=[4,8,12,16,20,24],C=[6,9,14,20],I=[120,240,400],T=[{cls:"cl-bd",label:{en:"Neutral",zh:"中性"},txt:"DATA"},{cls:"cl-bd teal",label:{en:"Signal",zh:"訊號"},txt:"HIGH"},{cls:"cl-bd amber",label:{en:"Structure",zh:"結構"},txt:"GATE"},{cls:"cl-bd rose",label:{en:"Risk",zh:"風險"},txt:"UNVERIFIED"},{cls:"cl-bd teal solid",label:{en:"Shipped",zh:"已實作"},txt:"● SHIPPED"}],O={en:{module:"COMPONENT LAB · NEURAL SIGNAL OS",title:"The design system the case study is built from.",lede:"Every artifact in this project draws from one token set and one component library. This is the reference: colour with measured contrast, every component state, and the accessibility rules the whole system holds to.",views:{tokens:"Tokens",components:"Components",responsive:"Responsive"},colorL:"COLOUR · CONTRAST vs bg",surfL:"SURFACES",typeL:"TYPE SCALE",spaceL:"SPACING",radL:"RADIUS",motionL:"MOTION",ratio:"vs bg",aaa:"AAA",aa:"AA",aaLarge:"AA Large",fail:"Low",ease:"easing",inspect:"A11y inspect",inspectOn:"Inspect: on",inspectOff:"Inspect: off",states:{default:"DEFAULT",hover:"HOVER",focus:"FOCUS",active:"ACTIVE",disabled:"DISABLED",loading:"LOADING",filled:"FILLED",error:"ERROR",off:"OFF",on:"ON"},cBtn:"Button · primary",cGhost:"Button · ghost",cInput:"Input",cMeter:"Signal meter",cBadge:"Badge",cToggle:"Toggle",meterLo:"LOW",meterMd:"MED",meterHi:"HIGH",a11yL:"ACCESSIBILITY",a11y:["All interactive elements are real buttons/inputs — keyboard-operable, in DOM order.","Focus is always visible (2px teal ring), never removed.","Colour never carries meaning alone — paired with icon, label, or shape.","prefers-reduced-motion disables every transition and animation."],role:"role",tab:"tab order",bpL:"BREAKPOINT PREVIEW",bpDesktop:"Desktop",bpTablet:"Tablet",bpMobile:"Mobile",bpNote:"The brief field grid reflows: 3 columns → 2 → 1. Preview is simulated (driven by the toggle, not the viewport).",fieldEg:{en:"Funding",zh:"融資"},fieldEg2:{en:"Team",zh:"團隊"},fieldEg3:{en:"Traction",zh:"驗證進度"},foot:"Contrast ratios are computed live from the token hex values. ink-3 is used only for large mono labels — where AA-Large applies."},zh:{module:"元件實驗室 · NEURAL SIGNAL OS",title:"這份 case study 所依據的設計系統。",lede:"這個專案的每一件 artifact 都取自同一組 token 與同一套元件庫。這裡就是那份參考：附實測對比的色彩、每一個元件狀態，以及整套系統遵循的無障礙規則。",views:{tokens:"Token",components:"元件",responsive:"響應式"},colorL:"色彩 · 對比（相對 bg）",surfL:"表面",typeL:"字級",spaceL:"間距",radL:"圓角",motionL:"動態",ratio:"相對 bg",aaa:"AAA",aa:"AA",aaLarge:"AA 大字",fail:"偏低",ease:"緩動",inspect:"無障礙檢視",inspectOn:"檢視：開",inspectOff:"檢視：關",states:{default:"預設",hover:"滑過",focus:"聚焦",active:"按下",disabled:"停用",loading:"載入",filled:"已填",error:"錯誤",off:"關",on:"開"},cBtn:"按鈕 · 主要",cGhost:"按鈕 · ghost",cInput:"輸入框",cMeter:"訊號條",cBadge:"標記",cToggle:"開關",meterLo:"低",meterMd:"中",meterHi:"高",a11yL:"無障礙",a11y:["所有互動元素都是真正的 button/input——可鍵盤操作、依 DOM 順序排列。","聚焦一律可見（2px 青色框），絕不移除。","顏色不單獨承載意義——一律搭配圖示、文字或形狀。","prefers-reduced-motion 會關閉所有過場與動畫。"],role:"role",tab:"tab 順序",bpL:"斷點預覽",bpDesktop:"桌機",bpTablet:"平板",bpMobile:"手機",bpNote:"brief 欄位網格會 reflow：3 欄 → 2 → 1。預覽為模擬（由切換驅動，非視窗）。",fieldEg:{en:"Funding",zh:"融資"},fieldEg2:{en:"Team",zh:"團隊"},fieldEg3:{en:"Traction",zh:"驗證進度"},foot:"對比值由 token 的 hex 即時計算。ink-3 只用在大字級 mono 標籤，這裡適用的是 AA 大字標準。"}};function y(n){const m=n.replace("#",""),c=[0,1,2].map(o=>parseInt(m.substr(o*2,2),16)/255).map(o=>o<=.03928?o/12.92:Math.pow((o+.055)/1.055,2.4));return .2126*c[0]+.7152*c[1]+.0722*c[2]}function B(n,m){const c=y(n),o=y(m),g=Math.max(c,o),d=Math.min(c,o);return(g+.05)/(d+.05)}const M=n=>n>=7?"aaa":n>=4.5?"aa":n>=3?"aaLarge":"fail",v={desktop:1080,tablet:720,mobile:380};function D({lang:n}={}){const[m,c]=p.useState("en"),o=n??m,g=n!=null,[d,j]=p.useState("tokens"),[i,N]=p.useState(!1),[x,k]=p.useState("desktop"),[u,w]=p.useState(!1),l=O[o],b=a=>a&&typeof a=="object"?a[o]:a;p.useEffect(()=>{var t;const a=window.matchMedia("(prefers-reduced-motion: reduce)"),r=()=>w(a.matches);return r(),(t=a.addEventListener)==null||t.call(a,"change",r),()=>{var f;return(f=a.removeEventListener)==null?void 0:f.call(a,"change",r)}},[]);const h=({level:a})=>{const r=a==="high"?3:a==="med"?2:1,t=a==="high"?"teal":a==="med"?"amber":"rose";return e.jsx("span",{className:"cl-meter",role:"img","aria-label":"signal "+a,children:[0,1,2].map(f=>e.jsx("span",{className:"cl-mbar"+(f<r?" on t-"+t:"")},f))})},s=({label:a,children:r,role:t})=>e.jsxs("div",{className:"cl-spec",children:[e.jsxs("div",{className:"cl-spec-stage",children:[r,i&&t&&e.jsx("span",{className:"cl-a11y-role",children:t})]}),e.jsx("span",{className:"cl-spec-l",children:a})]});return e.jsxs("div",{className:"cl-root","data-reduced":u?"1":"0","data-inspect":i?"1":"0",children:[e.jsx("style",{children:R}),e.jsxs("header",{className:"cl-head",children:[e.jsxs("div",{className:"cl-brand",children:[e.jsx("span",{className:"cl-dot","aria-hidden":"true"}),e.jsx("span",{className:"cl-wm",children:"DEEPSCOUT"}),e.jsx("span",{className:"cl-mod",children:l.module})]}),!g&&e.jsxs("div",{className:"cl-lang",role:"group","aria-label":"Language",children:[e.jsx("button",{className:"cl-lang-b"+(o==="en"?" on":""),onClick:()=>c("en"),"aria-pressed":o==="en",children:"EN"}),e.jsx("button",{className:"cl-lang-b"+(o==="zh"?" on":""),onClick:()=>c("zh"),"aria-pressed":o==="zh",children:"繁中"})]})]}),e.jsxs("div",{className:"cl-intro",children:[e.jsx("h2",{className:"cl-title",children:l.title}),e.jsx("p",{className:"cl-lede",children:l.lede})]}),e.jsx("div",{className:"cl-views",role:"tablist","aria-label":"Views",children:["tokens","components","responsive"].map(a=>e.jsx("button",{role:"tab","aria-selected":d===a,className:"cl-view-b"+(d===a?" on":""),onClick:()=>j(a),children:l.views[a]},a))}),d==="tokens"&&e.jsxs("div",{className:"cl-panel",children:[e.jsxs("div",{className:"cl-block",children:[e.jsx("div",{className:"cl-eyebrow",children:l.colorL}),e.jsx("div",{className:"cl-colors",children:A.map(a=>{const r=B(a.hex,z),t=M(r);return e.jsxs("div",{className:"cl-color",children:[e.jsx("div",{className:"cl-color-chip",style:{background:a.hex},children:e.jsx("span",{style:{color:a.hex},children:"Aa"})}),e.jsxs("div",{className:"cl-color-info",children:[e.jsx("div",{className:"cl-color-name",children:a.name}),e.jsx("div",{className:"cl-color-hex",children:a.hex}),e.jsx("div",{className:"cl-color-role",children:b(a.role)}),e.jsxs("div",{className:"cl-color-ct",children:[e.jsxs("span",{className:"cl-ct-r",children:[r.toFixed(2),":1"]}),e.jsx("span",{className:"cl-ct-v v-"+t,children:l[t]})]})]})]},a.name)})}),e.jsx("div",{className:"cl-eyebrow cl-eyebrow-sub",children:l.surfL}),e.jsx("div",{className:"cl-surfaces",children:E.map(a=>e.jsxs("div",{className:"cl-surf",style:{background:a.hex},children:[e.jsx("span",{className:"cl-surf-n",children:a.name}),e.jsx("span",{className:"cl-surf-h",children:a.hex})]},a.name))})]}),e.jsxs("div",{className:"cl-block",children:[e.jsx("div",{className:"cl-eyebrow",children:l.typeL}),e.jsx("div",{className:"cl-types",children:S.map((a,r)=>e.jsxs("div",{className:"cl-type-row",children:[e.jsxs("div",{className:"cl-type-meta",children:[e.jsx("span",{className:"cl-type-l",children:b(a.l)}),e.jsx("span",{className:"cl-type-s",children:a.s})]}),e.jsx("div",{className:"cl-type-sample "+a.cls,children:b(a.sample)})]},r))})]}),e.jsxs("div",{className:"cl-block cl-block-split",children:[e.jsxs("div",{children:[e.jsx("div",{className:"cl-eyebrow",children:l.spaceL}),e.jsx("div",{className:"cl-space",children:L.map(a=>e.jsxs("div",{className:"cl-space-item",children:[e.jsx("span",{className:"cl-space-bar",style:{width:a,height:a}}),e.jsx("span",{className:"cl-space-l",children:a})]},a))}),e.jsx("div",{className:"cl-eyebrow cl-eyebrow-sub",children:l.radL}),e.jsx("div",{className:"cl-radii",children:C.map(a=>e.jsx("div",{className:"cl-rad",style:{borderRadius:a},children:e.jsx("span",{children:a})},a))})]}),e.jsxs("div",{children:[e.jsx("div",{className:"cl-eyebrow",children:l.motionL}),e.jsxs("div",{className:"cl-motion",children:[I.map(a=>e.jsxs("div",{className:"cl-motion-row",children:[e.jsxs("span",{className:"cl-motion-d",children:[a,"ms"]}),e.jsx("span",{className:"cl-motion-track",children:e.jsx("span",{className:"cl-motion-dot",style:{animationDuration:u?"0s":a+"ms"}})})]},a)),e.jsxs("div",{className:"cl-motion-ease",children:[e.jsx("span",{children:l.ease}),e.jsx("code",{children:"cubic-bezier(.2,.8,.2,1)"})]})]})]})]})]}),d==="components"&&e.jsxs("div",{className:"cl-panel",children:[e.jsx("div",{className:"cl-comp-bar",children:e.jsxs("button",{className:"cl-inspect"+(i?" on":""),onClick:()=>N(a=>!a),"aria-pressed":i,children:[e.jsx("span",{className:"cl-inspect-dot"}),i?l.inspectOn:l.inspectOff]})}),e.jsxs("div",{className:"cl-comp",children:[e.jsxs("div",{className:"cl-comp-l",children:[l.cBtn,i&&e.jsxs("span",{className:"cl-a11y-tab",children:["1 · ",l.tab]})]}),e.jsxs("div",{className:"cl-specs",children:[e.jsx(s,{label:l.states.default,role:i?"button":null,children:e.jsx("button",{className:"cl-btn",children:"Scan"})}),e.jsx(s,{label:l.states.hover,children:e.jsx("button",{className:"cl-btn is-hover",children:"Scan"})}),e.jsx(s,{label:l.states.focus,children:e.jsx("button",{className:"cl-btn is-focus",children:"Scan"})}),e.jsx(s,{label:l.states.active,children:e.jsx("button",{className:"cl-btn is-active",children:"Scan"})}),e.jsx(s,{label:l.states.disabled,children:e.jsx("button",{className:"cl-btn",disabled:!0,children:"Scan"})}),e.jsx(s,{label:l.states.loading,children:e.jsxs("button",{className:"cl-btn is-loading",children:[e.jsx("span",{className:"cl-spin"}),"Scan"]})})]})]}),e.jsxs("div",{className:"cl-comp",children:[e.jsx("div",{className:"cl-comp-l",children:l.cGhost}),e.jsxs("div",{className:"cl-specs",children:[e.jsx(s,{label:l.states.default,children:e.jsx("button",{className:"cl-btn ghost",children:"Verify"})}),e.jsx(s,{label:l.states.hover,children:e.jsx("button",{className:"cl-btn ghost is-hover",children:"Verify"})}),e.jsx(s,{label:l.states.focus,children:e.jsx("button",{className:"cl-btn ghost is-focus",children:"Verify"})}),e.jsx(s,{label:l.states.active,children:e.jsx("button",{className:"cl-btn ghost is-active",children:"Verify"})}),e.jsx(s,{label:l.states.disabled,children:e.jsx("button",{className:"cl-btn ghost",disabled:!0,children:"Verify"})})]})]}),e.jsxs("div",{className:"cl-comp",children:[e.jsxs("div",{className:"cl-comp-l",children:[l.cInput,i&&e.jsxs("span",{className:"cl-a11y-tab",children:["2 · ",l.tab]})]}),e.jsxs("div",{className:"cl-specs cl-specs-wide",children:[e.jsx(s,{label:l.states.default,role:i?"textbox":null,children:e.jsx("input",{className:"cl-input",placeholder:"Company…",readOnly:!0})}),e.jsx(s,{label:l.states.focus,children:e.jsxs("span",{className:"cl-input is-focus",children:["Frore Systems",e.jsx("span",{className:"cl-caret"})]})}),e.jsx(s,{label:l.states.error,children:e.jsxs("span",{className:"cl-input is-error",children:["·····",e.jsx("span",{className:"cl-input-err",children:"Required"})]})}),e.jsx(s,{label:l.states.disabled,children:e.jsx("input",{className:"cl-input",placeholder:"Company…",disabled:!0})})]})]}),e.jsxs("div",{className:"cl-comp",children:[e.jsx("div",{className:"cl-comp-l",children:l.cMeter}),e.jsxs("div",{className:"cl-specs",children:[e.jsx(s,{label:l.meterHi,children:e.jsx(h,{level:"high"})}),e.jsx(s,{label:l.meterMd,children:e.jsx(h,{level:"med"})}),e.jsx(s,{label:l.meterLo,children:e.jsx(h,{level:"low"})})]})]}),e.jsxs("div",{className:"cl-comp",children:[e.jsx("div",{className:"cl-comp-l",children:l.cBadge}),e.jsx("div",{className:"cl-specs",children:T.map((a,r)=>e.jsx(s,{label:b(a.label),children:e.jsx("span",{className:a.cls,children:a.txt})},r))})]}),e.jsxs("div",{className:"cl-comp",children:[e.jsxs("div",{className:"cl-comp-l",children:[l.cToggle,i&&e.jsxs("span",{className:"cl-a11y-tab",children:["3 · ",l.tab]})]}),e.jsxs("div",{className:"cl-specs",children:[e.jsx(s,{label:l.states.off,role:i?"switch":null,children:e.jsx("span",{className:"cl-sw",children:e.jsx("span",{className:"cl-sw-k"})})}),e.jsx(s,{label:l.states.on,children:e.jsx("span",{className:"cl-sw on",children:e.jsx("span",{className:"cl-sw-k"})})}),e.jsx(s,{label:l.states.focus,children:e.jsx("span",{className:"cl-sw is-focus",children:e.jsx("span",{className:"cl-sw-k"})})}),e.jsx(s,{label:l.states.disabled,children:e.jsx("span",{className:"cl-sw is-disabled",children:e.jsx("span",{className:"cl-sw-k"})})})]})]}),e.jsxs("div",{className:"cl-a11y",children:[e.jsx("div",{className:"cl-eyebrow",children:l.a11yL}),e.jsx("ul",{children:l.a11y.map((a,r)=>e.jsxs("li",{children:[e.jsx("span",{className:"cl-a11y-mk",children:"✓"}),a]},r))})]})]}),d==="responsive"&&e.jsxs("div",{className:"cl-panel",children:[e.jsxs("div",{className:"cl-bp-bar",children:[e.jsx("div",{className:"cl-eyebrow",children:l.bpL}),e.jsx("div",{className:"cl-bp-toggle",role:"group","aria-label":"Breakpoint",children:["desktop","tablet","mobile"].map(a=>e.jsxs("button",{className:"cl-bp-b"+(x===a?" on":""),onClick:()=>k(a),"aria-pressed":x===a,children:[l["bp"+a.charAt(0).toUpperCase()+a.slice(1)],e.jsxs("i",{children:[v[a],"px"]})]},a))})]}),e.jsx("div",{className:"cl-bp-frame-wrap",children:e.jsxs("div",{className:"cl-bp-frame",style:{maxWidth:v[x]},children:[e.jsxs("div",{className:"cl-bp-topbar",children:[e.jsx("span",{className:"cl-bp-dot"}),e.jsx("span",{className:"cl-bp-dot"}),e.jsx("span",{className:"cl-bp-dot"}),e.jsxs("span",{className:"cl-bp-w",children:[v[x],"px"]})]}),e.jsxs("div",{className:"cl-bp-content bp-"+x,children:[e.jsx("div",{className:"cl-bp-title",children:"Frore Systems"}),e.jsx("div",{className:"cl-bp-grid",children:[l.fieldEg,l.fieldEg2,l.fieldEg3].map((a,r)=>e.jsxs("div",{className:"cl-bp-field",children:[e.jsxs("div",{className:"cl-bp-field-top",children:[e.jsx("span",{children:b(a)}),e.jsx(h,{level:r===2?"med":"high"})]}),e.jsx("div",{className:"cl-bp-field-v",children:r===0?"$24M Series A":r===1?"28 · 6 PhDs":"3 paid pilots"})]},r))})]})]})}),e.jsx("p",{className:"cl-bp-note",children:l.bpNote})]}),e.jsx("p",{className:"cl-foot",children:l.foot})]})}const R=`
@import url('https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&display=swap');

.cl-root{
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
  background:radial-gradient(120% 90% at 50% -10%, #131a29 0%, var(--bg) 58%);
  border:1px solid var(--line-2); border-radius:20px; overflow:hidden;
  box-shadow:0 24px 70px -30px rgba(0,0,0,.8);
}
.cl-root *{box-sizing:border-box;}
.cl-root button{font-family:var(--mono); cursor:pointer; border:none; background:none; color:inherit;}
.cl-root ul{margin:0; padding:0; list-style:none;}
.cl-root :focus-visible{outline:2px solid var(--teal); outline-offset:2px; border-radius:6px;}
.t-teal{background:var(--teal)!important;} .t-amber{background:var(--amber)!important;} .t-rose{background:var(--rose)!important;}

.cl-head{display:flex; align-items:center; justify-content:space-between; gap:16px; padding:16px 22px; border-bottom:1px solid var(--line); flex-wrap:wrap;}
.cl-brand{display:flex; align-items:center; gap:12px; flex-wrap:wrap;}
.cl-dot{width:9px; height:9px; border-radius:50%; background:var(--teal); box-shadow:0 0 0 4px var(--teal-soft); animation:clPulse 2.4s ease-in-out infinite;}
.cl-wm{font-family:var(--mono); font-weight:600; letter-spacing:.22em; font-size:14px;}
.cl-mod{font-family:var(--mono); font-size:10px; letter-spacing:.18em; color:var(--ink-3);}
.cl-lang{display:flex; border:1px solid var(--line-2); border-radius:20px; overflow:hidden;}
.cl-lang-b{padding:5px 11px; font-size:11px; letter-spacing:.08em; color:var(--ink-2);}
.cl-lang-b.on{background:var(--teal-soft); color:var(--teal);}

.cl-intro{padding:24px 22px 6px;}
.cl-title{font-family:var(--serif); font-weight:500; font-size:26px; line-height:1.16; margin:0 0 12px; max-width:26ch;}
.cl-lede{color:var(--ink-2); font-size:14.5px; line-height:1.62; margin:0; max-width:72ch;}

.cl-views{display:flex; gap:8px; padding:18px 22px 4px;}
.cl-view-b{padding:9px 18px; font-size:12px; letter-spacing:.06em; color:var(--ink-2); border:1px solid var(--line-2); border-radius:22px; transition:all .16s ease;}
.cl-view-b:hover{border-color:rgba(52,216,196,.4);}
.cl-view-b.on{background:var(--teal-soft); color:var(--teal); border-color:var(--teal);}

.cl-panel{padding:16px 22px 4px; animation:clFade .3s ease both;}
.cl-eyebrow{font-family:var(--mono); font-size:10px; letter-spacing:.2em; color:var(--amber); text-transform:uppercase; margin-bottom:12px;}
.cl-eyebrow-sub{margin-top:22px;}
.cl-block{margin-bottom:26px;}
.cl-block-split{display:grid; grid-template-columns:1fr 1fr; gap:26px;}

/* colours */
.cl-colors{display:grid; grid-template-columns:repeat(3,1fr); gap:10px;}
.cl-color{display:flex; gap:12px; padding:12px; border:1px solid var(--line-2); border-radius:var(--r-sm); background:var(--panel);}
.cl-color-chip{width:52px; height:52px; border-radius:8px; flex-shrink:0; display:flex; align-items:center; justify-content:center;}
.cl-color-chip span{font-family:var(--serif); font-size:20px; filter:invert(1) grayscale(1) contrast(9);}
.cl-color-info{min-width:0;}
.cl-color-name{font-family:var(--mono); font-size:12px; color:var(--ink); font-weight:500;}
.cl-color-hex{font-family:var(--mono); font-size:10.5px; color:var(--ink-3); margin:1px 0 3px;}
.cl-color-role{font-size:11px; color:var(--ink-2); line-height:1.3; margin-bottom:6px;}
.cl-color-ct{display:flex; align-items:center; gap:7px;}
.cl-ct-r{font-family:var(--mono); font-size:11px; color:var(--ink);}
.cl-ct-v{font-family:var(--mono); font-size:8.5px; letter-spacing:.06em; padding:2px 7px; border-radius:20px;}
.cl-ct-v.v-aaa{color:var(--teal); background:var(--teal-soft);}
.cl-ct-v.v-aa{color:var(--teal); background:var(--teal-soft);}
.cl-ct-v.v-aaLarge{color:var(--amber); background:var(--amber-soft);}
.cl-ct-v.v-fail{color:var(--rose); background:var(--rose-soft);}
.cl-surfaces{display:grid; grid-template-columns:repeat(3,1fr); gap:10px;}
.cl-surf{padding:16px; border-radius:var(--r-sm); border:1px solid var(--line-2); display:flex; flex-direction:column; gap:3px;}
.cl-surf-n{font-family:var(--mono); font-size:11px; color:var(--ink);}
.cl-surf-h{font-family:var(--mono); font-size:10px; color:var(--ink-3);}

/* type */
.cl-types{display:flex; flex-direction:column; gap:14px;}
.cl-type-row{display:grid; grid-template-columns:180px 1fr; gap:16px; align-items:baseline; padding-bottom:14px; border-bottom:1px solid var(--line);}
.cl-type-meta{display:flex; flex-direction:column; gap:3px;}
.cl-type-l{font-family:var(--mono); font-size:10px; letter-spacing:.06em; color:var(--ink-2);}
.cl-type-s{font-family:var(--mono); font-size:9.5px; color:var(--ink-3);}
.cl-t-disp{font-family:var(--serif); font-weight:500; font-size:28px; color:var(--ink);}
.cl-t-head{font-family:var(--serif); font-weight:500; font-size:20px; color:var(--ink);}
.cl-t-body{font-family:var(--sans); font-size:15px; color:var(--ink); line-height:1.6;}
.cl-t-mono{font-family:var(--mono); font-size:11px; letter-spacing:.1em; color:var(--ink-2);}

/* spacing/radius/motion */
.cl-space{display:flex; align-items:flex-end; gap:14px;}
.cl-space-item{display:flex; flex-direction:column; align-items:center; gap:7px;}
.cl-space-bar{background:var(--teal); border-radius:2px; display:block;}
.cl-space-l{font-family:var(--mono); font-size:9.5px; color:var(--ink-3);}
.cl-radii{display:flex; gap:12px;}
.cl-rad{width:52px; height:52px; border:1px solid var(--teal); background:var(--teal-soft); display:flex; align-items:center; justify-content:center;}
.cl-rad span{font-family:var(--mono); font-size:10px; color:var(--teal);}
.cl-motion{display:flex; flex-direction:column; gap:12px;}
.cl-motion-row{display:flex; align-items:center; gap:12px;}
.cl-motion-d{font-family:var(--mono); font-size:11px; color:var(--ink-2); width:52px;}
.cl-motion-track{flex:1; height:24px; border-radius:20px; background:var(--panel-2); border:1px solid var(--line); position:relative; overflow:hidden;}
.cl-motion-dot{position:absolute; top:50%; left:6px; width:12px; height:12px; margin-top:-6px; border-radius:50%; background:var(--teal); animation:clSlide 2s cubic-bezier(.2,.8,.2,1) infinite alternate;}
.cl-motion-ease{display:flex; align-items:center; gap:10px; margin-top:4px;}
.cl-motion-ease span{font-family:var(--mono); font-size:9.5px; letter-spacing:.1em; color:var(--ink-3); text-transform:uppercase;}
.cl-motion-ease code{font-family:var(--mono); font-size:11px; color:var(--ink-2);}

/* components */
.cl-comp-bar{display:flex; justify-content:flex-end; margin-bottom:12px;}
.cl-inspect{display:inline-flex; align-items:center; gap:9px; padding:8px 15px; border-radius:22px; border:1px solid var(--line-2); font-size:11px; letter-spacing:.06em; color:var(--ink-2); transition:all .16s ease;}
.cl-inspect.on{border-color:var(--teal); color:var(--teal); background:var(--teal-soft);}
.cl-inspect-dot{width:8px; height:8px; border-radius:50%; background:var(--ink-3);}
.cl-inspect.on .cl-inspect-dot{background:var(--teal); box-shadow:0 0 0 3px var(--teal-soft);}
.cl-comp{padding:16px 0; border-top:1px solid var(--line);}
.cl-comp-l{font-family:var(--mono); font-size:10.5px; letter-spacing:.12em; color:var(--ink-2); text-transform:uppercase; margin-bottom:14px; display:flex; align-items:center; gap:10px;}
.cl-a11y-tab{font-family:var(--mono); font-size:8.5px; letter-spacing:.06em; color:var(--teal); background:var(--teal-soft); border-radius:20px; padding:2px 8px;}
.cl-specs{display:flex; flex-wrap:wrap; gap:18px;}
.cl-specs-wide .cl-spec{min-width:150px;}
.cl-spec{display:flex; flex-direction:column; align-items:center; gap:9px;}
.cl-spec-stage{min-height:44px; display:flex; align-items:center; justify-content:center; position:relative;}
.cl-spec-l{font-family:var(--mono); font-size:8.5px; letter-spacing:.1em; color:var(--ink-3);}
.cl-a11y-role{position:absolute; top:-9px; right:-6px; font-family:var(--mono); font-size:7.5px; letter-spacing:.04em; color:var(--amber); background:var(--amber-soft); border:1px solid rgba(242,169,60,.3); border-radius:4px; padding:1px 5px; white-space:nowrap;}

.cl-btn{background:var(--teal); color:#04120f; font-weight:600; letter-spacing:.05em; font-size:12px; padding:10px 18px; border-radius:var(--r-sm); display:inline-flex; align-items:center; gap:8px; transition:filter .12s ease, transform .12s ease;}
.cl-btn:hover,.cl-btn.is-hover{filter:brightness(1.1);}
.cl-btn:active,.cl-btn.is-active{transform:translateY(1px); filter:brightness(.92);}
.cl-btn.is-focus{outline:2px solid var(--teal); outline-offset:2px;}
.cl-btn:disabled,.cl-btn[disabled]{opacity:.4; cursor:not-allowed; filter:none;}
.cl-btn.is-loading{color:rgba(4,18,15,.6);}
.cl-btn.ghost{background:transparent; color:var(--ink); border:1px solid var(--line-2);}
.cl-btn.ghost:hover,.cl-btn.ghost.is-hover{border-color:var(--teal); color:var(--teal); background:var(--teal-soft); filter:none;}
.cl-btn.ghost.is-active{background:rgba(52,216,196,.08);}
.cl-btn.ghost:disabled{opacity:.4;}
.cl-spin{width:12px; height:12px; border-radius:50%; border:2px solid rgba(4,18,15,.3); border-top-color:#04120f; animation:clSpin .7s linear infinite;}

.cl-input{background:var(--panel); border:1px solid var(--line-2); border-radius:var(--r-sm); padding:9px 13px; color:var(--ink); font-family:var(--sans); font-size:13px; min-width:130px; display:inline-flex; align-items:center;}
.cl-input::placeholder{color:var(--ink-3);}
.cl-input.is-focus{border-color:var(--teal); box-shadow:0 0 0 3px var(--teal-soft); color:var(--ink);}
.cl-input.is-error{border-color:var(--rose); box-shadow:0 0 0 3px var(--rose-soft); position:relative; gap:8px;}
.cl-input-err{font-family:var(--mono); font-size:9px; color:var(--rose); letter-spacing:.04em;}
.cl-input:disabled{opacity:.45;}
.cl-caret{width:1.5px; height:15px; background:var(--teal); margin-left:2px; animation:clBlink 1s steps(2) infinite;}

.cl-meter{display:inline-flex; align-items:flex-end; gap:2px; height:14px;}
.cl-mbar{width:4px; border-radius:1px; background:rgba(255,255,255,.14);}
.cl-mbar:nth-child(1){height:6px;} .cl-mbar:nth-child(2){height:10px;} .cl-mbar:nth-child(3){height:14px;}

.cl-bd{font-family:var(--mono); font-size:9.5px; letter-spacing:.08em; padding:4px 10px; border-radius:20px; color:var(--ink-2); border:1px solid var(--line-2);}
.cl-bd.teal{color:var(--teal); background:var(--teal-soft); border-color:transparent;}
.cl-bd.amber{color:var(--amber); background:var(--amber-soft); border-color:transparent;}
.cl-bd.rose{color:var(--rose); background:var(--rose-soft); border-color:transparent;}
.cl-bd.teal.solid{color:#04120f; background:var(--teal); border-color:transparent; font-weight:600;}

.cl-sw{width:42px; height:22px; border-radius:20px; background:rgba(255,255,255,.1); position:relative; display:inline-block;}
.cl-sw-k{position:absolute; top:2px; left:2px; width:18px; height:18px; border-radius:50%; background:var(--ink-2); transition:transform .24s cubic-bezier(.2,.8,.2,1);}
.cl-sw.on{background:var(--teal);}
.cl-sw.on .cl-sw-k{transform:translateX(20px); background:#04120f;}
.cl-sw.is-focus{outline:2px solid var(--teal); outline-offset:2px;}
.cl-sw.is-disabled{opacity:.4;}

.cl-a11y{padding:18px 0 4px; border-top:1px solid var(--line); margin-top:8px;}
.cl-a11y ul{display:flex; flex-direction:column; gap:9px;}
.cl-a11y li{display:flex; align-items:flex-start; gap:10px; font-size:13px; line-height:1.5; color:var(--ink-2);}
.cl-a11y-mk{color:var(--teal); font-size:12px; margin-top:2px; flex-shrink:0;}

/* responsive view */
.cl-bp-bar{display:flex; align-items:center; justify-content:space-between; gap:14px; flex-wrap:wrap; margin-bottom:18px;}
.cl-bp-toggle{display:flex; gap:8px;}
.cl-bp-b{display:inline-flex; align-items:center; gap:8px; padding:8px 14px; border-radius:22px; border:1px solid var(--line-2); font-size:11.5px; letter-spacing:.04em; color:var(--ink-2); transition:all .16s ease;}
.cl-bp-b i{font-family:var(--mono); font-size:9px; color:var(--ink-3); font-style:normal;}
.cl-bp-b.on{border-color:var(--teal); color:var(--teal); background:var(--teal-soft);}
.cl-bp-b.on i{color:var(--teal);}
.cl-bp-frame-wrap{display:flex; justify-content:center; padding:6px 0;}
.cl-bp-frame{width:100%; border:1px solid var(--line-2); border-radius:var(--r); overflow:hidden; background:var(--panel); transition:max-width .4s cubic-bezier(.2,.8,.2,1);}
.cl-bp-topbar{display:flex; align-items:center; gap:6px; padding:9px 14px; border-bottom:1px solid var(--line); background:var(--panel-2);}
.cl-bp-dot{width:8px; height:8px; border-radius:50%; background:var(--line-2);}
.cl-bp-w{margin-left:auto; font-family:var(--mono); font-size:10px; color:var(--ink-3);}
.cl-bp-content{padding:18px;}
.cl-bp-title{font-family:var(--serif); font-weight:500; font-size:20px; margin-bottom:14px;}
.cl-bp-grid{display:grid; gap:10px;}
.cl-bp-content.bp-desktop .cl-bp-grid{grid-template-columns:repeat(3,1fr);}
.cl-bp-content.bp-tablet .cl-bp-grid{grid-template-columns:repeat(2,1fr);}
.cl-bp-content.bp-mobile .cl-bp-grid{grid-template-columns:1fr;}
.cl-bp-field{padding:13px 14px; border-radius:var(--r-sm); background:var(--panel-2); border:1px solid var(--line-2);}
.cl-bp-field-top{display:flex; align-items:center; justify-content:space-between; gap:10px; margin-bottom:8px;}
.cl-bp-field-top span{font-family:var(--mono); font-size:10px; letter-spacing:.08em; color:var(--ink-3); text-transform:uppercase;}
.cl-bp-field-v{font-size:13.5px; color:var(--ink);}
.cl-bp-note{margin:14px 0 0; font-family:var(--mono); font-size:10.5px; letter-spacing:.03em; color:var(--ink-3); line-height:1.5;}

.cl-foot{margin:0; padding:18px 22px 24px; font-family:var(--mono); font-size:10.5px; letter-spacing:.03em; color:var(--ink-3); line-height:1.5;}

@keyframes clPulse{0%,100%{box-shadow:0 0 0 4px var(--teal-soft);} 50%{box-shadow:0 0 0 7px rgba(52,216,196,.05);}}
@keyframes clFade{from{opacity:0; transform:translateY(8px);} to{opacity:1; transform:translateY(0);}}
@keyframes clSpin{to{transform:rotate(360deg);}}
@keyframes clSlide{to{left:calc(100% - 18px);}}
@keyframes clBlink{50%{opacity:0;}}

@media (max-width:780px){
  .cl-title{font-size:22px;}
  .cl-colors,.cl-surfaces{grid-template-columns:1fr;}
  .cl-block-split{grid-template-columns:1fr; gap:22px;}
  .cl-type-row{grid-template-columns:1fr; gap:6px;}
}

.cl-root[data-reduced="1"] .cl-dot,
.cl-root[data-reduced="1"] .cl-spin,
.cl-root[data-reduced="1"] .cl-motion-dot,
.cl-root[data-reduced="1"] .cl-caret{animation:none;}
.cl-root[data-reduced="1"] .cl-panel{animation:none;}
.cl-root[data-reduced="1"] .cl-sw-k,
.cl-root[data-reduced="1"] .cl-bp-frame{transition:none;}
`;export{D as default};
