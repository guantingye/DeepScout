import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";

/**
 * Deep-Tech Knowledge Graph (portfolio artifact)
 * Self-contained. Drop into any React 18 app. No external deps — the force
 * simulation (repulsion + springs + centering + damping + alpha cooling) is
 * hand-rolled, converges, then sleeps; dragging reheats it.
 *
 * World-consistent with DeepScout: the three scouted companies from the Copilot
 * appear with dashed amber rings. Signature interaction: Find connection —
 * pick two entities, BFS resolves the shortest path, the chain lights up and
 * the panel narrates it ("shared investor, 2 hops").
 *
 * Data is fictional. Pinch-zoom is not implemented — zoom buttons serve touch.
 */

/* --------------------------------- data ----------------------------------- */
const NODES = [
  { id: "helion", type: "company", name: "Helion Lattice", scouted: true, signal: "strong", blurb: { en: "Phase-change thermal lattices for dense AI clusters.", zh: "面向高密度 AI 叢集的相變散熱晶格。" } },
  { id: "meridian", type: "company", name: "Meridian Photonics", scouted: true, signal: "medium", blurb: { en: "Co-packaged optical interconnects, pre-commercial.", zh: "共封裝光學互連，商業化前期。" } },
  { id: "nucortex", type: "company", name: "NuCortex", scouted: true, signal: "strong", blurb: { en: "Neuromorphic vision chips for on-device inference.", zh: "裝置端推論的神經形態視覺晶片。" } },
  { id: "cirrus", type: "company", name: "Cirrus Interconnect", blurb: { en: "Optical I/O chiplets for accelerator fabrics.", zh: "加速器互連用的光學 I/O 小晶片。" } },
  { id: "formosa", type: "company", name: "Formosa AdvPack", blurb: { en: "Advanced-packaging OSAT for heterogeneous chips.", zh: "異質整合先進封裝 OSAT。" } },
  { id: "tidal", type: "company", name: "TidalWafer", blurb: { en: "Specialty foundry for photonic + neuromorphic runs.", zh: "光子與神經形態製程的特殊晶圓代工。" } },
  { id: "lumen", type: "company", name: "Lumen Edge", blurb: { en: "Edge-inference modules for industrial vision.", zh: "工業視覺的邊緣推論模組。" } },
  { id: "aegis", type: "company", name: "Aegis Sensing", blurb: { en: "Event-based cameras for high-speed perception.", zh: "高速感知的事件相機。" } },
  { id: "thermo", type: "company", name: "ThermoVolt", blurb: { en: "Thermal-interface materials for chip packaging.", zh: "晶片封裝用的熱介面材料。" } },

  { id: "cathay", type: "investor", name: "Cathay Deep Ventures", blurb: { en: "Deep-tech fund; thermal + neuromorphic theses.", zh: "深科技基金；散熱與神經形態命題。" } },
  { id: "hsinchu", type: "investor", name: "Hsinchu Frontier Fund", blurb: { en: "Photonics-focused early-stage capital.", zh: "聚焦光子的早期資本。" } },
  { id: "pacific", type: "investor", name: "Pacific Hardtech", blurb: { en: "Hardware infrastructure growth fund.", zh: "硬體基礎設施成長基金。" } },
  { id: "kite", type: "investor", name: "Kite Sovereign", blurb: { en: "Sovereign fund, edge-AI mandate.", zh: "主權基金，邊緣 AI 授權範圍。" } },

  { id: "t_pcm", type: "tech", name: "Phase-Change Materials", blurb: { en: "Materials that absorb heat through phase transitions.", zh: "藉相變吸熱的材料。" } },
  { id: "t_cpo", type: "tech", name: "Co-Packaged Optics", blurb: { en: "Optics integrated beside the compute die.", zh: "與運算晶粒共封裝的光學。" } },
  { id: "t_sipho", type: "tech", name: "Silicon Photonics", blurb: { en: "Photonic circuits on silicon processes.", zh: "矽製程上的光子電路。" } },
  { id: "t_neuro", type: "tech", name: "Neuromorphic Computing", blurb: { en: "Spiking, event-driven compute architectures.", zh: "脈衝式、事件驅動的運算架構。" } },
  { id: "t_evt", type: "tech", name: "Event-Based Vision", blurb: { en: "Sensors that report change, not frames.", zh: "回報變化而非影格的感測。" } },
  { id: "t_pkg", type: "tech", name: "Advanced Packaging", blurb: { en: "2.5D/3D integration of heterogeneous dies.", zh: "異質晶粒的 2.5D/3D 整合。" } },

  { id: "l_photon", type: "lab", name: "Formosa Photonics Institute", blurb: { en: "Public photonics research institute.", zh: "公立光子研究機構。" } },
  { id: "l_neuro", type: "lab", name: "Neural Systems Lab", blurb: { en: "University neuromorphic-engineering group.", zh: "大學神經形態工程實驗室。" } },
  { id: "l_matter", type: "lab", name: "Materials Frontier Center", blurb: { en: "Advanced-materials research centre.", zh: "先進材料研究中心。" } },
  { id: "l_deep", type: "lab", name: "Industrial Deep-Tech Institute", blurb: { en: "Applied research + industry transfer institute.", zh: "應用研究與產業移轉機構。" } },
];

const LINKS = [
  { s: "cathay", t: "helion", rel: "invests" },
  { s: "cathay", t: "nucortex", rel: "invests" },
  { s: "hsinchu", t: "meridian", rel: "invests" },
  { s: "hsinchu", t: "cirrus", rel: "invests" },
  { s: "pacific", t: "formosa", rel: "invests" },
  { s: "pacific", t: "tidal", rel: "invests" },
  { s: "pacific", t: "helion", rel: "invests" },
  { s: "kite", t: "lumen", rel: "invests" },
  { s: "kite", t: "nucortex", rel: "invests" },

  { s: "helion", t: "t_pcm", rel: "builds_on" },
  { s: "thermo", t: "t_pcm", rel: "builds_on" },
  { s: "meridian", t: "t_cpo", rel: "builds_on" },
  { s: "cirrus", t: "t_cpo", rel: "builds_on" },
  { s: "t_cpo", t: "t_sipho", rel: "builds_on" },
  { s: "nucortex", t: "t_neuro", rel: "builds_on" },
  { s: "aegis", t: "t_evt", rel: "builds_on" },
  { s: "formosa", t: "t_pkg", rel: "builds_on" },
  { s: "lumen", t: "t_evt", rel: "builds_on" },

  { s: "meridian", t: "l_photon", rel: "spinout" },
  { s: "cirrus", t: "l_photon", rel: "spinout" },
  { s: "nucortex", t: "l_neuro", rel: "spinout" },
  { s: "helion", t: "l_matter", rel: "spinout" },

  { s: "l_photon", t: "t_sipho", rel: "researches" },
  { s: "l_neuro", t: "t_neuro", rel: "researches" },
  { s: "l_matter", t: "t_pcm", rel: "researches" },
  { s: "l_deep", t: "t_pkg", rel: "researches" },

  { s: "tidal", t: "meridian", rel: "supplies" },
  { s: "tidal", t: "nucortex", rel: "supplies" },
  { s: "formosa", t: "cirrus", rel: "supplies" },
  { s: "thermo", t: "formosa", rel: "supplies" },
  { s: "nucortex", t: "lumen", rel: "supplies" },
  { s: "nucortex", t: "aegis", rel: "partner" },
];

const TYPE_META = {
  company: { color: "#34D8C4", label: { en: "Company", zh: "公司" } },
  investor: { color: "#F2A93C", label: { en: "Investor", zh: "投資人" } },
  tech: { color: "#A78BFA", label: { en: "Technology", zh: "技術" } },
  lab: { color: "#E9EEF6", label: { en: "Research lab", zh: "研究機構" } },
};
const REL = {
  invests: { en: "invests in", zh: "投資" },
  builds_on: { en: "builds on", zh: "建立於" },
  spinout: { en: "spun out of", zh: "衍生自" },
  researches: { en: "researches", zh: "研究" },
  supplies: { en: "supplies", zh: "供應" },
  partner: { en: "partners with", zh: "合作" },
};

const COPY = {
  en: {
    module: "ECOSYSTEM KNOWLEDGE GRAPH",
    title: "A scout's question is rarely \"what is this company\" — it's \"how is it connected.\"",
    lede: "A living map of a deep-tech ecosystem: drag it, filter it, and ask it for the shortest path between any two entities. The physics is hand-rolled — no graph library.",
    pathBtn: "Find connection", pathOn: "Pick two nodes", pathA: "Start: ", pathPick2: " → now pick the end",
    clear: "Clear", reset: "Reset view",
    hint: "Drag background to pan · drag a node to move it · click a node to inspect",
    selL: "SELECTED", connL: "CONNECTIONS", scoutedTag: "SCOUTED · brief in Copilot",
    pathL: "SHORTEST PATH", hops: "hops", via: "One chain connects them:",
    noPath: "No path between these two in the current map.",
    legendL: "TYPES", ringNote: "dashed ring = scouted in the Copilot",
    stats: (n, m) => n + " entities · " + m + " relationships",
    emptyPanel: "Click any node to inspect it — or use Find connection to trace how two entities relate.",
    signalL: "SIGNAL",
    foot: "Force layout, pan/zoom, and pathfinding are implemented from scratch (~90 lines of physics). Data is fictional; the three dashed-ring companies are the ones scouted in the DeepScout Copilot.",
  },
  zh: {
    module: "生態系知識圖譜",
    title: "Scout 的問題很少是「這家公司是什麼」——而是「它跟誰連在一起」。",
    lede: "一張活的深科技生態地圖：可以拖曳、篩選，並詢問任兩個實體之間的最短路徑。物理引擎為手刻——未使用任何圖形函式庫。",
    pathBtn: "尋找關聯", pathOn: "點選兩個節點", pathA: "起點：", pathPick2: " → 再選終點",
    clear: "清除", reset: "重置視圖",
    hint: "拖曳背景平移 · 拖曳節點移動 · 點擊節點檢視",
    selL: "已選取", connL: "連結", scoutedTag: "已偵搜 · Copilot 有 brief",
    pathL: "最短路徑", hops: "hops", via: "一條鏈把它們連起來：",
    noPath: "目前地圖中，這兩者之間沒有路徑。",
    legendL: "類型", ringNote: "虛線環＝Copilot 中被偵搜的公司",
    stats: (n, m) => n + " 個實體 · " + m + " 條關係",
    emptyPanel: "點擊任一節點即可檢視——或用「尋找關聯」追出兩個實體如何相連。",
    signalL: "訊號",
    foot: "力導向佈局、平移縮放與路徑搜尋皆為手刻（物理約 90 行）。資料為虛構；三個虛線環公司即 DeepScout Copilot 中被偵搜的對象。",
  },
};

/* ------------------------------- simulation -------------------------------- */
const W = 1000, H = 640;
const REST = { invests: 115, builds_on: 95, spinout: 125, researches: 115, supplies: 105, partner: 100 };

function initNodes() {
  const bands = { investor: [0.5, 0.16], company: [0.5, 0.5], tech: [0.5, 0.84], lab: [0.14, 0.5] };
  return NODES.map((n, i) => {
    const [bx, by] = bands[n.type];
    return { ...n, x: bx * W + (Math.random() - 0.5) * 260 + (i % 5) * 8, y: by * H + (Math.random() - 0.5) * 140, vx: 0, vy: 0 };
  });
}

function tick(nodes, byId, alpha) {
  const REPULSE = 2600, SPRING = 0.05, CENTER = 0.008, DAMP = 0.85, VMAX = 7;
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const a = nodes[i], b = nodes[j];
      let dx = a.x - b.x, dy = a.y - b.y;
      let d2 = dx * dx + dy * dy;
      if (d2 < 64) d2 = 64;
      const f = (REPULSE / d2) * alpha;
      const d = Math.sqrt(d2);
      dx /= d; dy /= d;
      a.vx += dx * f; a.vy += dy * f;
      b.vx -= dx * f; b.vy -= dy * f;
    }
  }
  for (const lk of LINKS) {
    const a = byId[lk.s], b = byId[lk.t];
    let dx = b.x - a.x, dy = b.y - a.y;
    const d = Math.max(Math.sqrt(dx * dx + dy * dy), 1);
    const f = SPRING * (d - REST[lk.rel]) * alpha;
    dx /= d; dy /= d;
    a.vx += dx * f; a.vy += dy * f;
    b.vx -= dx * f; b.vy -= dy * f;
  }
  for (const n of nodes) {
    n.vx += (W / 2 - n.x) * CENTER * alpha;
    n.vy += (H / 2 - n.y) * CENTER * alpha;
    n.vx = Math.max(-VMAX, Math.min(VMAX, n.vx)) * DAMP;
    n.vy = Math.max(-VMAX, Math.min(VMAX, n.vy)) * DAMP;
    if (n.id !== tick.dragId) { n.x += n.vx; n.y += n.vy; }
    n.x = Math.max(34, Math.min(W - 34, n.x));
    n.y = Math.max(30, Math.min(H - 34, n.y));
  }
}

/* --------------------------------- shapes ---------------------------------- */
function NodeShape({ type, color }) {
  if (type === "company") return <circle r="13" fill={color + "29"} stroke={color} strokeWidth="1.8" />;
  if (type === "investor") return <rect x="-10" y="-10" width="20" height="20" transform="rotate(45)" fill={color + "29"} stroke={color} strokeWidth="1.8" />;
  if (type === "tech") {
    const pts = Array.from({ length: 6 }, (_, i) => { const a = (Math.PI / 3) * i - Math.PI / 6; return (13 * Math.cos(a)).toFixed(1) + "," + (13 * Math.sin(a)).toFixed(1); }).join(" ");
    return <polygon points={pts} fill={color + "29"} stroke={color} strokeWidth="1.8" />;
  }
  return <rect x="-11" y="-11" width="22" height="22" rx="4" fill="rgba(233,238,246,.10)" stroke={color} strokeWidth="1.6" />;
}

/* -------------------------------- component -------------------------------- */
export default function DeepTechKnowledgeGraph() {
  const [lang, setLang] = useState("en");
  const [, setFrame] = useState(0);
  const [vb, setVb] = useState({ x: 0, y: 0, w: W, h: H });
  const [selId, setSelId] = useState("helion");
  const [hoverId, setHoverId] = useState(null);
  const [hidden, setHidden] = useState(new Set());
  const [pathMode, setPathMode] = useState(false);
  const [pathA, setPathA] = useState(null);
  const [path, setPath] = useState(null); // {nodes:[], links:Set, hops}
  const [reduced, setReduced] = useState(false);

  const svgRef = useRef(null);
  const nodesRef = useRef(null);
  const byIdRef = useRef(null);
  const alphaRef = useRef(1);
  const rafRef = useRef(null);
  const interact = useRef({ mode: null, id: null, sx: 0, sy: 0, vb0: null });

  const t = COPY[lang];
  const l = (v) => (v && typeof v === "object" ? v[lang] : v);

  if (!nodesRef.current) {
    nodesRef.current = initNodes();
    byIdRef.current = Object.fromEntries(nodesRef.current.map((n) => [n.id, n]));
  }

  const adj = useMemo(() => {
    const m = {};
    NODES.forEach((n) => (m[n.id] = []));
    LINKS.forEach((lk, i) => { m[lk.s].push({ o: lk.t, i }); m[lk.t].push({ o: lk.s, i }); });
    return m;
  }, []);
  const neighbors = useMemo(() => {
    const m = {};
    NODES.forEach((n) => (m[n.id] = new Set([n.id])));
    LINKS.forEach((lk) => { m[lk.s].add(lk.t); m[lk.t].add(lk.s); });
    return m;
  }, []);

  /* reduced-motion + boot */
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    const set = () => setReduced(m.matches);
    set();
    m.addEventListener?.("change", set);
    return () => m.removeEventListener?.("change", set);
  }, []);

  const loop = useCallback(() => {
    const nodes = nodesRef.current, byId = byIdRef.current;
    tick(nodes, byId, alphaRef.current);
    alphaRef.current *= 0.986;
    setFrame((f) => f + 1);
    if (alphaRef.current > 0.02 || interact.current.mode === "drag") rafRef.current = requestAnimationFrame(loop);
    else rafRef.current = null;
  }, []);
  const reheat = useCallback((a = 0.5) => {
    alphaRef.current = Math.max(alphaRef.current, a);
    if (!rafRef.current) rafRef.current = requestAnimationFrame(loop);
  }, [loop]);

  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (m.matches) {
      let a = 1;
      for (let i = 0; i < 420; i++) { tick(nodesRef.current, byIdRef.current, a); a *= 0.988; }
      alphaRef.current = 0;
      setFrame((f) => f + 1);
    } else {
      alphaRef.current = 1;
      rafRef.current = requestAnimationFrame(loop);
    }
    return () => rafRef.current && cancelAnimationFrame(rafRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* coordinate helpers */
  const toSvg = (cx, cy) => {
    const r = svgRef.current.getBoundingClientRect();
    return { x: vb.x + ((cx - r.left) / r.width) * vb.w, y: vb.y + ((cy - r.top) / r.height) * vb.h };
  };

  /* wheel zoom (native, non-passive) */
  useEffect(() => {
    const el = svgRef.current;
    if (!el) return;
    const onWheel = (e) => {
      e.preventDefault();
      const f = e.deltaY > 0 ? 1.12 : 0.9;
      setVb((v) => {
        const w = Math.max(300, Math.min(1700, v.w * f));
        const h = w * (H / W);
        const r = el.getBoundingClientRect();
        const px = v.x + ((e.clientX - r.left) / r.width) * v.w;
        const py = v.y + ((e.clientY - r.top) / r.height) * v.h;
        return { x: px - ((px - v.x) * w) / v.w, y: py - ((py - v.y) * h) / v.h, w, h };
      });
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  const zoomBtn = (f) => setVb((v) => {
    const w = Math.max(300, Math.min(1700, v.w * f));
    const h = w * (H / W);
    const cx = v.x + v.w / 2, cy = v.y + v.h / 2;
    return { x: cx - w / 2, y: cy - h / 2, w, h };
  });
  const resetView = () => setVb({ x: 0, y: 0, w: W, h: H });

  /* pointer interactions */
  const onBgDown = (e) => {
    interact.current = { mode: "pan", sx: e.clientX, sy: e.clientY, vb0: vb };
  };
  const onNodeDown = (e, id) => {
    e.stopPropagation();
    interact.current = { mode: "drag", id };
    tick.dragId = id;
    if (!reduced) reheat(0.45);
  };
  useEffect(() => {
    const move = (e) => {
      const it = interact.current;
      if (it.mode === "pan") {
        const r = svgRef.current.getBoundingClientRect();
        const dx = ((e.clientX - it.sx) / r.width) * it.vb0.w;
        const dy = ((e.clientY - it.sy) / r.height) * it.vb0.h;
        setVb({ ...it.vb0, x: it.vb0.x - dx, y: it.vb0.y - dy });
      } else if (it.mode === "drag") {
        const p = toSvg(e.clientX, e.clientY);
        const n = byIdRef.current[it.id];
        n.x = Math.max(34, Math.min(W - 34, p.x));
        n.y = Math.max(30, Math.min(H - 34, p.y));
        n.vx = 0; n.vy = 0;
        if (reduced) setFrame((f) => f + 1);
      }
    };
    const up = () => {
      if (interact.current.mode === "drag") { tick.dragId = null; if (!reduced) reheat(0.3); }
      interact.current = { mode: null };
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    return () => { window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [vb, reduced]);

  /* path finding */
  const findPath = (a, b) => {
    const prev = { [a]: null }, q = [a];
    while (q.length) {
      const c = q.shift();
      if (c === b) break;
      for (const { o } of adj[c]) if (!(o in prev)) { prev[o] = c; q.push(o); }
    }
    if (!(b in prev)) return null;
    const seq = [];
    for (let c = b; c !== null; c = prev[c]) seq.unshift(c);
    const linkSet = new Set(), chain = [];
    for (let i = 0; i < seq.length - 1; i++) {
      const li = LINKS.findIndex((lk) => (lk.s === seq[i] && lk.t === seq[i + 1]) || (lk.t === seq[i] && lk.s === seq[i + 1]));
      linkSet.add(li);
      const lk = LINKS[li];
      chain.push({ from: seq[i], to: seq[i + 1], rel: lk.rel, fwd: lk.s === seq[i] });
    }
    return { nodes: seq, links: linkSet, hops: seq.length - 1, chain };
  };

  const onNodeClick = (id) => {
    if (pathMode) {
      if (!pathA) { setPathA(id); setPath(null); }
      else if (id !== pathA) {
        const p = findPath(pathA, id);
        setPath(p || { none: true, nodes: [pathA, id], links: new Set(), chain: [] });
        setPathA(null);
        setPathMode(false);
      }
    } else setSelId(id);
  };
  const togglePathMode = () => {
    if (pathMode) { setPathMode(false); setPathA(null); }
    else { setPathMode(true); setPathA(null); setPath(null); }
  };
  const clearPath = () => { setPath(null); setPathA(null); setPathMode(false); };

  /* highlight logic */
  const focusSet = hoverId ? neighbors[hoverId] : null;
  const nodeState = (n) => {
    if (hidden.has(n.type)) return "hidden";
    if (path && !path.none) return path.nodes.includes(n.id) ? "path" : "faded";
    if (focusSet) return focusSet.has(n.id) ? "focus" : "faded";
    return "base";
  };
  const linkState = (lk, i) => {
    if (hidden.has(byIdRef.current[lk.s].type) || hidden.has(byIdRef.current[lk.t].type)) return "hidden";
    if (path && !path.none) return path.links.has(i) ? "path" : "faded";
    if (focusSet) return focusSet.has(lk.s) && focusSet.has(lk.t) && (lk.s === hoverId || lk.t === hoverId) ? "focus" : "faded";
    return "base";
  };

  const sel = byIdRef.current[selId];
  const selConns = adj[selId].map(({ o, i }) => ({ other: byIdRef.current[o], lk: LINKS[i] }));
  const nodes = nodesRef.current;

  return (
    <div className="kg-root" data-reduced={reduced ? "1" : "0"}>
      <style>{CSS}</style>

      <header className="kg-head">
        <div className="kg-brand">
          <span className="kg-dot" aria-hidden="true" />
          <span className="kg-wm">DEEPSCOUT</span>
          <span className="kg-mod">{t.module}</span>
        </div>
        <div className="kg-lang" role="group" aria-label="Language">
          <button className={"kg-lang-b" + (lang === "en" ? " on" : "")} onClick={() => setLang("en")} aria-pressed={lang === "en"}>EN</button>
          <button className={"kg-lang-b" + (lang === "zh" ? " on" : "")} onClick={() => setLang("zh")} aria-pressed={lang === "zh"}>繁中</button>
        </div>
      </header>

      <div className="kg-intro">
        <h2 className="kg-title">{t.title}</h2>
        <p className="kg-lede">{t.lede}</p>
      </div>

      {/* toolbar */}
      <div className="kg-toolbar">
        <div className="kg-tools-l">
          <button className={"kg-path-btn" + (pathMode ? " on" : "")} onClick={togglePathMode} aria-pressed={pathMode}>
            ◇ {pathMode ? (pathA ? t.pathA + byIdRef.current[pathA].name + t.pathPick2 : t.pathOn) : t.pathBtn}
          </button>
          {(path || pathA) && <button className="kg-clear" onClick={clearPath}>✕ {t.clear}</button>}
        </div>
        <div className="kg-legend" aria-label={t.legendL}>
          {Object.entries(TYPE_META).map(([k, m]) => (
            <button key={k} className={"kg-leg" + (hidden.has(k) ? " off" : "")}
              onClick={() => setHidden((s) => { const n = new Set(s); n.has(k) ? n.delete(k) : n.add(k); return n; })}
              aria-pressed={!hidden.has(k)}>
              <i style={{ background: m.color }} className={"kg-leg-i kg-leg-" + k} />{l(m.label)}
            </button>
          ))}
        </div>
      </div>

      <div className="kg-body">
        {/* canvas */}
        <div className="kg-canvas-wrap">
          <svg ref={svgRef} className={"kg-canvas" + (pathMode ? " picking" : "")}
            viewBox={vb.x + " " + vb.y + " " + vb.w + " " + vb.h}
            onPointerDown={onBgDown} role="application" aria-label="Ecosystem graph">
            {LINKS.map((lk, i) => {
              const st = linkState(lk, i);
              if (st === "hidden") return null;
              const a = byIdRef.current[lk.s], b = byIdRef.current[lk.t];
              return <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} className={"kg-link st-" + st} />;
            })}
            {nodes.map((n) => {
              const st = nodeState(n);
              if (st === "hidden") return null;
              const meta = TYPE_META[n.type];
              const isSel = selId === n.id && !path;
              const isPathEnd = (pathA === n.id) || (path && !path.none && (path.nodes[0] === n.id || path.nodes[path.nodes.length - 1] === n.id));
              return (
                <g key={n.id} transform={"translate(" + n.x + "," + n.y + ")"}
                  className={"kg-node st-" + st + (isSel ? " sel" : "")}
                  onPointerDown={(e) => onNodeDown(e, n.id)}
                  onClick={() => onNodeClick(n.id)}
                  onMouseEnter={() => setHoverId(n.id)}
                  onMouseLeave={() => setHoverId(null)}
                  tabIndex={0}
                  onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), onNodeClick(n.id))}
                  aria-label={n.name + " · " + l(meta.label)}>
                  {n.scouted && <circle r="19" className="kg-scout-ring" />}
                  {(isSel || isPathEnd) && <circle r="22" className="kg-sel-ring" style={{ stroke: meta.color }} />}
                  <NodeShape type={n.type} color={meta.color} />
                  <text y="30" className="kg-label" textAnchor="middle">{n.name}</text>
                </g>
              );
            })}
          </svg>

          <div className="kg-zoom">
            <button onClick={() => zoomBtn(0.82)} aria-label="Zoom in">＋</button>
            <button onClick={() => zoomBtn(1.22)} aria-label="Zoom out">−</button>
            <button onClick={resetView} aria-label={t.reset}>⌂</button>
          </div>
          <span className="kg-hint">{t.hint}</span>
          <span className="kg-stats">{t.stats(NODES.length, LINKS.length)}{path && !path.none ? " · " + path.hops + " " + t.hops : ""}</span>
        </div>

        {/* panel */}
        <aside className="kg-panel">
          {path ? (
            path.none ? (
              <p className="kg-empty">{t.noPath}</p>
            ) : (
              <div className="kg-path-panel" key={path.nodes.join("-")}>
                <div className="kg-eyebrow">{t.pathL} · {path.hops} {t.hops}</div>
                <p className="kg-via">{t.via}</p>
                <div className="kg-chain">
                  {path.chain.map((c, i) => (
                    <React.Fragment key={i}>
                      {i === 0 && <button className="kg-chain-node" onClick={() => { setSelId(c.from); setPath(null); }}>{byIdRef.current[c.from].name}</button>}
                      <span className="kg-chain-rel">{c.fwd ? "—" + l(REL[c.rel]) + "→" : "←" + l(REL[c.rel]) + "—"}</span>
                      <button className="kg-chain-node" onClick={() => { setSelId(c.to); setPath(null); }}>{byIdRef.current[c.to].name}</button>
                    </React.Fragment>
                  ))}
                </div>
              </div>
            )
          ) : sel ? (
            <div className="kg-sel-panel" key={sel.id}>
              <div className="kg-sel-tags">
                <span className="kg-type-tag"><i style={{ background: TYPE_META[sel.type].color }} />{l(TYPE_META[sel.type].label)}</span>
                {sel.scouted && <span className="kg-scout-tag">◎ {t.scoutedTag}</span>}
              </div>
              <h3 className="kg-sel-name">{sel.name}</h3>
              <p className="kg-sel-blurb">{l(sel.blurb)}</p>
              {sel.signal && (
                <div className="kg-signal"><span>{t.signalL}</span>
                  <i className={"kg-sig-bar" + (1 <= (sel.signal === "strong" ? 3 : 2) ? " on" : "")} />
                  <i className={"kg-sig-bar" + (2 <= (sel.signal === "strong" ? 3 : 2) ? " on" : "")} />
                  <i className={"kg-sig-bar" + (3 <= (sel.signal === "strong" ? 3 : 2) ? " on" : "")} />
                </div>
              )}
              <div className="kg-eyebrow">{t.connL} · {selConns.length}</div>
              <ul className="kg-conns">
                {selConns.map(({ other, lk }, i) => (
                  <li key={i}>
                    <button className="kg-conn" onClick={() => setSelId(other.id)}>
                      <i className="kg-conn-dot" style={{ background: TYPE_META[other.type].color }} />
                      <span className="kg-conn-name">{other.name}</span>
                      <span className="kg-conn-rel">{lk.s === sel.id ? l(REL[lk.rel]) + " →" : "← " + l(REL[lk.rel])}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <p className="kg-empty">{t.emptyPanel}</p>
          )}
          <p className="kg-ring-note">◎ {t.ringNote}</p>
        </aside>
      </div>

      <p className="kg-foot">{t.foot}</p>
    </div>
  );
}

/* --------------------------------- styles --------------------------------- */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&display=swap');

.kg-root{
  --bg:#0A0E14; --panel:#10151F; --panel-2:#141B28;
  --line:rgba(255,255,255,.07); --line-2:rgba(255,255,255,.12);
  --ink:#E9EEF6; --ink-2:#9BA9BC; --ink-3:#66748A;
  --teal:#34D8C4; --teal-soft:rgba(52,216,196,.12);
  --amber:#F2A93C; --amber-soft:rgba(242,169,60,.12);
  --vio:#A78BFA;
  --serif:'Newsreader',Georgia,serif; --sans:'Inter',system-ui,-apple-system,sans-serif;
  --mono:'JetBrains Mono',ui-monospace,Menlo,monospace;
  --r:14px; --r-sm:9px;
  max-width:1080px; margin:0 auto; color:var(--ink); font-family:var(--sans);
  background:radial-gradient(120% 90% at 80% -10%, #131a29 0%, var(--bg) 56%);
  border:1px solid var(--line-2); border-radius:20px; overflow:hidden;
  box-shadow:0 24px 70px -30px rgba(0,0,0,.8);
}
.kg-root *{box-sizing:border-box;}
.kg-root button{font-family:var(--mono); cursor:pointer; border:none; background:none; color:inherit;}
.kg-root ul{margin:0; padding:0; list-style:none;}
.kg-root :focus-visible{outline:2px solid var(--teal); outline-offset:2px; border-radius:6px;}

.kg-head{display:flex; align-items:center; justify-content:space-between; gap:16px; padding:16px 22px; border-bottom:1px solid var(--line); flex-wrap:wrap;}
.kg-brand{display:flex; align-items:center; gap:12px; flex-wrap:wrap;}
.kg-dot{width:9px; height:9px; border-radius:50%; background:var(--teal); box-shadow:0 0 0 4px var(--teal-soft); animation:kgPulse 2.4s ease-in-out infinite;}
.kg-wm{font-family:var(--mono); font-weight:600; letter-spacing:.22em; font-size:14px;}
.kg-mod{font-family:var(--mono); font-size:10.5px; letter-spacing:.18em; color:var(--ink-3);}
.kg-lang{display:flex; border:1px solid var(--line-2); border-radius:20px; overflow:hidden;}
.kg-lang-b{padding:5px 11px; font-size:11px; letter-spacing:.08em; color:var(--ink-2);}
.kg-lang-b.on{background:var(--teal-soft); color:var(--teal);}

.kg-intro{padding:24px 22px 6px;}
.kg-title{font-family:var(--serif); font-weight:500; font-size:25px; line-height:1.2; margin:0 0 12px; max-width:32ch;}
.kg-lede{color:var(--ink-2); font-size:14.5px; line-height:1.62; margin:0; max-width:74ch;}
.kg-eyebrow{font-family:var(--mono); font-size:10px; letter-spacing:.2em; color:var(--amber); text-transform:uppercase; margin-bottom:10px;}

.kg-toolbar{display:flex; align-items:center; justify-content:space-between; gap:14px; padding:16px 22px 10px; flex-wrap:wrap;}
.kg-tools-l{display:flex; align-items:center; gap:9px; flex-wrap:wrap;}
.kg-path-btn{padding:9px 16px; border-radius:22px; border:1px solid var(--line-2); font-size:11.5px; letter-spacing:.05em; color:var(--ink-2); transition:all .16s ease;}
.kg-path-btn:hover{border-color:var(--teal); color:var(--teal);}
.kg-path-btn.on{border-color:var(--teal); color:var(--teal); background:var(--teal-soft);}
.kg-clear{padding:9px 13px; border-radius:22px; border:1px dashed var(--line-2); font-size:10.5px; color:var(--ink-3);}
.kg-clear:hover{color:var(--ink-2); border-color:var(--ink-3);}
.kg-legend{display:flex; gap:7px; flex-wrap:wrap;}
.kg-leg{display:inline-flex; align-items:center; gap:7px; padding:7px 12px; border-radius:20px; border:1px solid var(--line-2); font-size:10.5px; letter-spacing:.03em; color:var(--ink-2); transition:opacity .16s ease;}
.kg-leg-i{width:9px; height:9px; flex-shrink:0;}
.kg-leg-company .kg-leg-i, .kg-leg-i.kg-leg-company{border-radius:50%;}
.kg-leg-investor{transform:rotate(45deg); border-radius:1px;}
.kg-leg-tech{clip-path:polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%);}
.kg-leg-lab{border-radius:2px;}
.kg-leg.off{opacity:.35;}

.kg-body{display:grid; grid-template-columns:1fr 288px; gap:16px; padding:0 22px;}
.kg-canvas-wrap{position:relative; border:1px solid var(--line-2); border-radius:var(--r); overflow:hidden;
  background:radial-gradient(90% 90% at 50% 40%, #0f1522 0%, #0A0E14 75%);}
.kg-canvas{display:block; width:100%; height:auto; aspect-ratio:1000/640; touch-action:none; cursor:grab;}
.kg-canvas:active{cursor:grabbing;}
.kg-canvas.picking{cursor:crosshair;}

.kg-link{stroke:rgba(255,255,255,.13); stroke-width:1.2; transition:stroke .2s ease, opacity .2s ease;}
.kg-link.st-faded{opacity:.18;}
.kg-link.st-focus{stroke:rgba(52,216,196,.55); stroke-width:1.6;}
.kg-link.st-path{stroke:var(--teal); stroke-width:2.4; stroke-dasharray:7 5; animation:kgFlow 1.1s linear infinite;}

.kg-node{cursor:pointer;}
.kg-node.st-faded{opacity:.22;}
.kg-node.st-path{opacity:1;}
.kg-label{fill:var(--ink-2); font-family:var(--sans); font-size:11px; paint-order:stroke; stroke:#0A0E14; stroke-width:3px; pointer-events:none;}
.kg-node.st-focus .kg-label, .kg-node.sel .kg-label, .kg-node.st-path .kg-label{fill:var(--ink);}
.kg-scout-ring{fill:none; stroke:var(--amber); stroke-width:1.3; stroke-dasharray:4 4; opacity:.85;}
.kg-sel-ring{fill:none; stroke-width:1.6; opacity:.6;}

.kg-zoom{position:absolute; top:12px; right:12px; display:flex; flex-direction:column; gap:6px;}
.kg-zoom button{width:32px; height:32px; border-radius:8px; border:1px solid var(--line-2); background:rgba(16,21,31,.85); color:var(--ink-2); font-size:15px; line-height:1; backdrop-filter:blur(4px);}
.kg-zoom button:hover{color:var(--teal); border-color:var(--teal);}
.kg-hint{position:absolute; left:12px; bottom:10px; font-family:var(--mono); font-size:9px; letter-spacing:.05em; color:var(--ink-3);}
.kg-stats{position:absolute; right:12px; bottom:10px; font-family:var(--mono); font-size:9px; letter-spacing:.05em; color:var(--ink-3);}

.kg-panel{border:1px solid var(--line-2); border-radius:var(--r); background:var(--panel); padding:16px 17px; min-height:200px; display:flex; flex-direction:column;}
.kg-sel-panel, .kg-path-panel{animation:kgFade .28s ease both; flex:1;}
.kg-sel-tags{display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:10px;}
.kg-type-tag{display:inline-flex; align-items:center; gap:7px; font-family:var(--mono); font-size:9.5px; letter-spacing:.12em; color:var(--ink-2); border:1px solid var(--line-2); border-radius:20px; padding:4px 10px; text-transform:uppercase;}
.kg-type-tag i{width:8px; height:8px; border-radius:50%;}
.kg-scout-tag{font-family:var(--mono); font-size:8.5px; letter-spacing:.06em; color:var(--amber); background:var(--amber-soft); border-radius:20px; padding:3px 9px;}
.kg-sel-name{font-family:var(--serif); font-weight:500; font-size:21px; line-height:1.2; margin:0 0 8px;}
.kg-sel-blurb{margin:0 0 12px; font-size:13px; line-height:1.55; color:var(--ink-2);}
.kg-signal{display:flex; align-items:flex-end; gap:3px; margin-bottom:16px;}
.kg-signal span{font-family:var(--mono); font-size:8.5px; letter-spacing:.12em; color:var(--ink-3); margin-right:7px;}
.kg-sig-bar{width:4px; border-radius:1px; background:rgba(255,255,255,.14); display:inline-block;}
.kg-sig-bar:nth-of-type(1){height:6px;} .kg-sig-bar:nth-of-type(2){height:10px;} .kg-sig-bar:nth-of-type(3){height:14px;}
.kg-sig-bar.on{background:var(--teal);}
.kg-conns{display:flex; flex-direction:column; gap:6px; overflow-y:auto; max-height:250px;}
.kg-conn{width:100%; display:grid; grid-template-columns:auto 1fr auto; gap:9px; align-items:center; text-align:left; padding:9px 11px; border-radius:var(--r-sm); border:1px solid var(--line); background:var(--panel-2); transition:border-color .14s ease;}
.kg-conn:hover{border-color:var(--teal);}
.kg-conn-dot{width:8px; height:8px; border-radius:50%; flex-shrink:0;}
.kg-conn-name{font-family:var(--sans); font-size:12.5px; color:var(--ink); overflow:hidden; text-overflow:ellipsis; white-space:nowrap;}
.kg-conn-rel{font-family:var(--mono); font-size:8.5px; letter-spacing:.03em; color:var(--ink-3); white-space:nowrap;}

.kg-via{margin:0 0 12px; font-size:13px; color:var(--ink-2);}
.kg-chain{display:flex; flex-wrap:wrap; align-items:center; gap:7px;}
.kg-chain-node{font-family:var(--sans); font-size:12.5px; font-weight:500; color:var(--ink); border:1px solid rgba(52,216,196,.4); background:var(--teal-soft); border-radius:20px; padding:6px 12px;}
.kg-chain-node:hover{border-color:var(--teal);}
.kg-chain-rel{font-family:var(--mono); font-size:9.5px; letter-spacing:.02em; color:var(--teal); white-space:nowrap;}
.kg-empty{margin:0; font-size:13px; line-height:1.6; color:var(--ink-3); flex:1;}
.kg-ring-note{margin:14px 0 0; padding-top:12px; border-top:1px solid var(--line); font-family:var(--mono); font-size:9px; letter-spacing:.05em; color:var(--ink-3);}

.kg-foot{margin:0; padding:18px 22px 24px; font-family:var(--mono); font-size:10.5px; letter-spacing:.03em; color:var(--ink-3); line-height:1.5;}

@keyframes kgPulse{0%,100%{box-shadow:0 0 0 4px var(--teal-soft);} 50%{box-shadow:0 0 0 7px rgba(52,216,196,.05);}}
@keyframes kgFlow{to{stroke-dashoffset:-12;}}
@keyframes kgFade{from{opacity:0; transform:translateY(6px);} to{opacity:1; transform:translateY(0);}}

@media (max-width:860px){
  .kg-body{grid-template-columns:1fr;}
  .kg-title{font-size:21px;}
  .kg-canvas{aspect-ratio:1000/720;}
  .kg-conns{max-height:200px;}
}

.kg-root[data-reduced="1"] .kg-dot{animation:none;}
.kg-root[data-reduced="1"] .kg-link.st-path{animation:none;}
.kg-root[data-reduced="1"] .kg-sel-panel,
.kg-root[data-reduced="1"] .kg-path-panel{animation:none;}
`;
