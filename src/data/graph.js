import { COMPANIES } from "./companies.js";

/**
 * Knowledge-graph node data for the 14 real companies in companies.js, plus
 * the real investors, technologies, research origins, and two acquirers
 * that connect them. Every edge below is a documented, public relationship
 * (see docs/data-sources.md) — nothing here is invented to make the graph
 * look denser than the research supports.
 *
 * DeepTechKnowledgeGraph.jsx imports { NODES, LINKS } from this file. The
 * force simulation, rendering, and interaction in that module are untouched;
 * only the data feeding them moved out.
 */

const INVESTORS = {
  "intel-capital": { en: "Intel's strategic venture arm; backed Ayar Labs alongside AMD and NVIDIA.", zh: "Intel 策略創投部門，與 AMD、NVIDIA 同輪投資 Ayar Labs。" },
  nvidia: { en: "Strategic investment in optical I/O for its own AI accelerator roadmap.", zh: "策略性投資光學 I/O，呼應自身 AI 加速器技術路線。" },
  "amd-ventures": { en: "AMD's venture arm; co-invested with two direct competitors in the same round.", zh: "AMD 創投部門，與兩家直接競爭對手同輪出資。" },
  fidelity: { en: "Asset manager; led or joined multiple deep-tech mega-rounds in this dataset.", zh: "資產管理公司，在這份資料庫中多次領投或參與深科技巨額輪次。" },
  "qualcomm-ventures": { en: "Qualcomm's venture arm, backing thermal infrastructure for edge and AI hardware.", zh: "Qualcomm 創投部門，投資邊緣與 AI 硬體所需的散熱基礎建設。" },
  blueyard: { en: "Deep-tech focused early-stage fund; led Corintis's Series A.", zh: "聚焦深科技的早期基金，領投 Corintis A 輪。" },
  "t-rowe-price": { en: "Public-markets asset manager leading a private round — a signal of late-stage conviction.", zh: "公開市場資產管理機構領投私募輪，是後期信心的訊號。" },
  blackrock: { en: "Asset manager; led rounds in both PsiQuantum and (via funds) PsiQuantum's peers.", zh: "資產管理機構，領投包含 PsiQuantum 在內的多筆巨額輪次。" },
  temasek: { en: "Singaporean sovereign fund with positions across photonics and quantum computing.", zh: "新加坡主權基金，橫跨光子技術與量子運算領域佈局。" },
  "invest-nl": { en: "Dutch state-backed deep-tech investor, active in the Netherlands' chip cluster.", zh: "荷蘭國家級深科技投資機構，活躍於荷蘭半導體聚落。" },
  "samsung-catalyst": { en: "Samsung's strategic fund, investing in both edge-AI and interconnect plays.", zh: "三星策略基金，同時投資邊緣 AI 與互連技術。" },
  "cherry-ventures": { en: "European early-stage fund; co-led Proxima Fusion's Series A.", zh: "歐洲早期基金，共同領投 Proxima Fusion A 輪。" },
  balderton: { en: "European growth fund; co-led Proxima Fusion's Series A.", zh: "歐洲成長期基金，共同領投 Proxima Fusion A 輪。" },
  "porsche-ventures": { en: "Automotive-strategic fund backing graphene chip manufacturing.", zh: "汽車產業策略基金，投資石墨烯晶片製造。" },
};

const TECHS = {
  t_solidstate: { name: "Solid-State Active Cooling", en: "Fan-free cooling using piezoelectric or MEMS-driven airflow.", zh: "以壓電或 MEMS 驅動氣流的無風扇散熱技術。" },
  t_microfluidic: { name: "Microfluidic Cooling", en: "Coolant channels etched directly into the chip package.", zh: "直接刻入晶片封裝的冷卻液通道。" },
  t_liquidcool: { name: "Direct-to-Chip Liquid Cooling", en: "Liquid cooling applied at the die level rather than the rack.", zh: "在晶粒層級而非機櫃層級施作的液冷技術。" },
  t_sipho: { name: "Silicon Photonics", en: "Photonic circuits fabricated on standard silicon processes.", zh: "以標準矽製程製造的光子電路。" },
  t_cpo: { name: "Co-Packaged / In-Package Optics", en: "Optical I/O integrated beside or inside the compute die.", zh: "與運算晶粒共封裝或內建的光學 I/O。" },
  t_neuro: { name: "Neuromorphic Computing", en: "Spiking, event-driven compute architectures modeled on biological neurons.", zh: "模仿生物神經元的脈衝、事件驅動運算架構。" },
  t_evt: { name: "Event-Based Vision", en: "Sensors that report per-pixel change instead of full frames.", zh: "回報逐像素變化而非完整影格的感測技術。" },
  t_stellarator: { name: "Stellarator Fusion", en: "Twisted-coil magnetic confinement for fusion plasma.", zh: "以扭曲線圈磁場侷限電漿的核融合技術。" },
  t_graphene: { name: "Graphene Photonics", en: "Graphene layers integrated onto chips for optical signaling.", zh: "整合進晶片、用於光學傳訊的石墨烯層。" },
  t_quantum: { name: "Photonic Quantum Computing", en: "Qubits encoded in photons on a silicon-photonic platform.", zh: "以矽光子平台承載光子量子位元的運算技術。" },
};

const ORIGINS = {
  mit: { name: "MIT", en: "Origin of the 2015 optical-microprocessor research behind Ayar Labs and Lightmatter.", zh: "2015 年光學微處理器研究的發源地，孕育出 Ayar Labs 與 Lightmatter。" },
  epfl: { name: "EPFL", en: "Swiss Federal Institute of Technology Lausanne; Corintis's origin lab.", zh: "瑞士洛桑聯邦理工學院，Corintis 的技術發源實驗室。" },
  tudelft: { name: "TU Delft", en: "Delft University of Technology; Innatera's origin lab.", zh: "台夫特理工大學，Innatera 的技術發源實驗室。" },
  imec: { name: "imec", en: "Belgian nanoelectronics research center; Axelera AI's origin lab.", zh: "比利時奈米電子研究中心，Axelera AI 的技術發源機構。" },
  ethz: { name: "UZH / ETH Zürich", en: "Institute of Neuroinformatics; SynSense's origin lab.", zh: "神經資訊研究所，SynSense 的技術發源實驗室。" },
  mpg: { name: "Max Planck IPP", en: "Max Planck Institute for Plasma Physics; Proxima Fusion's origin lab.", zh: "馬克斯普朗克電漿物理研究院，Proxima Fusion 的技術發源機構。" },
  rwth: { name: "RWTH Aachen", en: "Aachen University / AMO research center; Black Semiconductor's origin lab.", zh: "亞琛工業大學 / AMO 研究中心，Black Semiconductor 的技術發源機構。" },
};

const ACQUIRERS = {
  flex: { name: "Flex", en: "Global manufacturing partner; acquired JetCool to expand its data-center cooling line.", zh: "全球製造服務商，收購 JetCool 以擴充資料中心散熱產品線。" },
  marvell: { name: "Marvell Technology", en: "Semiconductor company; acquired Celestial AI for ~$3.25B to accelerate its AI interconnect strategy.", zh: "半導體公司，以約 32.5 億美元收購 Celestial AI，加速其 AI 互連策略。" },
};

const TYPE_BY_GROUP = { investor: "investor", tech: "tech", lab: "lab", acquirer: "company" };

function buildNodesAndLinks() {
  const nodes = [];
  const links = [];
  const seen = new Set();

  const addNode = (id, node) => {
    if (seen.has(id)) return;
    seen.add(id);
    nodes.push({ id, ...node });
  };

  Object.entries(COMPANIES).forEach(([id, c]) => {
    addNode(id, { type: "company", name: c.name, scouted: true, signal: c.signal, blurb: c.tagline });

    (c.relations?.investors ?? []).forEach((invId) => {
      const inv = INVESTORS[invId];
      if (!inv) return;
      addNode(invId, { type: "investor", name: investorLabel(invId), blurb: inv });
      links.push({ s: invId, t: id, rel: "invests" });
    });

    (c.relations?.techs ?? []).forEach((techId) => {
      const tech = TECHS[techId];
      if (!tech) return;
      addNode(techId, { type: "tech", name: tech.name, blurb: { en: tech.en, zh: tech.zh } });
      links.push({ s: id, t: techId, rel: "builds_on" });
    });

    if (c.relations?.origin) {
      const originId = c.relations.origin;
      const origin = ORIGINS[originId];
      if (origin) {
        addNode(originId, { type: "lab", name: origin.name, blurb: { en: origin.en, zh: origin.zh } });
        links.push({ s: id, t: originId, rel: "spinout" });
        (c.relations.techs ?? []).forEach((techId) => {
          if (TECHS[techId]) links.push({ s: originId, t: techId, rel: "researches" });
        });
      }
    }

    if (c.relations?.acquiredBy) {
      const acqId = c.relations.acquiredBy;
      const acquirer = ACQUIRERS[acqId];
      if (acquirer) {
        addNode(acqId, { type: TYPE_BY_GROUP.acquirer, name: acquirer.name, blurb: { en: acquirer.en, zh: acquirer.zh } });
        links.push({ s: acqId, t: id, rel: "acquired_by" });
      }
    }
  });

  return { nodes, links };
}

function investorLabel(id) {
  const labels = {
    "intel-capital": "Intel Capital",
    nvidia: "NVIDIA",
    "amd-ventures": "AMD Ventures",
    fidelity: "Fidelity",
    "qualcomm-ventures": "Qualcomm Ventures",
    blueyard: "BlueYard Capital",
    "t-rowe-price": "T. Rowe Price",
    blackrock: "BlackRock",
    temasek: "Temasek",
    "invest-nl": "Invest-NL",
    "samsung-catalyst": "Samsung Catalyst",
    "cherry-ventures": "Cherry Ventures",
    balderton: "Balderton Capital",
    "porsche-ventures": "Porsche Ventures",
  };
  return labels[id] ?? id;
}

const { nodes: NODES, links: LINKS } = buildNodesAndLinks();
export { NODES, LINKS };
