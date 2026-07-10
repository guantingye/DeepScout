/**
 * DeepScout — real company dataset (V2)
 * 14 real, publicly-documented deep-tech startups replace the V1 fictional
 * presets. Every field that carries a claim also carries a source and a
 * retrieval date — this file is the single source of truth the Copilot,
 * the Knowledge Graph, and Component Lab all read from.
 *
 * Schema mirrors the original COMPANIES object in DeepScoutCopilot.jsx
 * exactly (name/signal/tagline/snapshot/summary/fields/open/reco), plus
 * two additions: fields[].source is now { label, url, retrievedAt } instead
 * of a plain label, and each company carries `relations` for the graph.
 *
 * Data frozen 2026-07-10. Startups move fast — funding rounds, valuations,
 * and even independence itself (two companies below were acquired mid-2026)
 * can be stale within weeks. That is the entire point of the retrievedAt
 * stamp: treat every number here as dated evidence, not as current truth.
 */

const RETRIEVED = "2026-07-10";

export const COMPANIES = {
  frore: {
    name: "Frore Systems",
    signal: "strong",
    tagline: {
      en: "Fan-free solid-state cooling chips that pull heat out of laptops and AI servers.",
      zh: "沒有風扇的固態散熱晶片，把熱從筆電和 AI 伺服器裡抽出來。",
    },
    snapshot: {
      stage: "Series D",
      sector: { en: "Solid-State Thermal / Data Center Infra", zh: "固態散熱 · 資料中心基建" },
      founded: "2018",
      hq: { en: "San Jose, US", zh: "美國聖荷西" },
      team: "~80",
    },
    summary: {
      en: "Frore's AirJet chip replaces fans with a solid-state jet of air, and its LiquidJet variant pushes the same physics into rack-scale liquid cooling. Four funding rounds in six years and a March 2026 Series D on top of a fresh $80M Series C say the market believes it. The thing to check directly: real deployed volume versus design wins still on paper.",
      zh: "Frore 的 AirJet 晶片用固態噴流取代風扇，LiquidJet 則把同一套物理原理搬進機櫃級液冷。六年內四輪募資，2024 年才拿完 8000 萬美元 C 輪，2026 年 3 月又進了 D 輪，市場顯然買單。值得直接問清楚的是：真正量產出貨的數字，還是仍停留在紙上的 design win。",
    },
    fields: [
      { key: "funding", label: { en: "Funding", zh: "融資" }, value: { en: "$340M total · Series D closed Mar 2026", zh: "累計 3.4 億美元 · 2026 年 3 月完成 D 輪" }, confidence: "high", source: { label: { en: "Company release + Tracxn", zh: "官方新聞稿 + Tracxn" }, url: "https://www.froresystems.com/media-room/frore-systems-the-maker-of-airjet-thermal-solutions-accelerates-unleashing-the-performance-of-ai-platforms-with-80m-series-c-fundraising", retrievedAt: RETRIEVED } },
      { key: "moat", label: { en: "Technology / moat", zh: "技術 / 護城河" }, value: { en: "AirJet solid-state cooling · 69 patents filed", zh: "AirJet 固態散熱技術 · 已申請 69 件專利" }, confidence: "high", source: { label: { en: "PatentGuru filing count", zh: "PatentGuru 專利檢索" }, url: "https://www.patentguru.com/assignee/frore-systems-inc", retrievedAt: RETRIEVED } },
      { key: "team", label: { en: "Team", zh: "團隊" }, value: { en: "~80 employees, offices in US, Taiwan, South Korea", zh: "約 80 人，美國、台灣、南韓皆設點" }, confidence: "medium", source: { label: { en: "Company site + aggregated headcount trackers", zh: "官網 + 員工數彙整平台" }, url: "https://www.froresystems.com/", retrievedAt: RETRIEVED } },
      { key: "traction", label: { en: "Traction", zh: "驗證進度" }, value: { en: "Investors include Fidelity, Qualcomm Ventures, Mayfield", zh: "投資人含 Fidelity、Qualcomm Ventures、Mayfield" }, confidence: "high", source: { label: { en: "Series C press coverage", zh: "C 輪募資新聞報導" }, url: "https://siliconangle.com/2024/05/29/frore-systems-nabs-90m-solid-state-chip-cooling-technology/", retrievedAt: RETRIEVED } },
    ],
    open: [{ field: { en: "Shipped volume vs. design wins", zh: "實際出貨量 vs. 設計中標數" }, note: { en: "Public sources confirm funding and patent counts, not unit shipment volume — ask directly.", zh: "公開資料能確認募資與專利數，但確認不了實際出貨量，得直接問。" }, level: "unverified" }],
    reco: { verdict: "call", rationale: { en: "Four rounds in six years is a strong funding signal in a real bottleneck. Worth a call to pressure-test shipped volume.", zh: "六年四輪募資，瞄準一個真實瓶頸，訊號夠強。值得約一次通話，直接確認出貨量。" } },
    relations: { investors: ["fidelity", "qualcomm-ventures"], techs: ["t_solidstate"], origin: null },
  },

  corintis: {
    name: "Corintis",
    signal: "strong",
    tagline: {
      en: "Microfluidic cold plates that cool AI chips from the inside, not the outside.",
      zh: "微流體冷板技術，從晶片內部而非外部散熱。",
    },
    snapshot: {
      stage: "Series A",
      sector: { en: "Microfluidic Cooling / Data Center Infra", zh: "微流體散熱 · 資料中心基建" },
      founded: "2022",
      hq: { en: "Lausanne, CH", zh: "瑞士洛桑" },
      team: "~35",
    },
    summary: {
      en: "Corintis is an EPFL spinout etching cooling channels directly into the chip package instead of bolting a cold plate on top. Two rounds eight months apart — a $24M Series A, then a $25M extension — plus a named collaboration with Microsoft is about as strong a signal as a two-year-old company gets.",
      zh: "Corintis 是 EPFL 衍生新創，直接把散熱通道刻進晶片封裝，而不是在上面加一塊冷板。八個月內連拿兩輪——先是 2400 萬美元 A 輪，接著再追加 2500 萬——還跟微軟有明確合作案，對一家才兩年的公司來說，這訊號已經很強了。",
    },
    fields: [
      { key: "funding", label: { en: "Funding", zh: "融資" }, value: { en: "$58M total · $24M Series A + $25M extension (2025)", zh: "累計 5800 萬美元 · A 輪 2400 萬 + 2500 萬追加輪（2025）" }, confidence: "high", source: { label: { en: "Tech.eu + GlobeNewswire", zh: "Tech.eu + GlobeNewswire" }, url: "https://tech.eu/2025/09/25/corintis-lands-24m-and-microsoft-endorsement-for-chip-cooling-tech/", retrievedAt: RETRIEVED } },
      { key: "moat", label: { en: "Technology / moat", zh: "技術 / 護城河" }, value: { en: "Microfluidic cold plates etched into the die package", zh: "直接刻入晶片封裝的微流體冷板" }, confidence: "high", source: { label: { en: "Company + EPFL Innovation Park listing", zh: "官方 + EPFL 創新園區登記" }, url: "https://www.datacenterdynamics.com/en/news/corintis-raises-24m-to-support-development-of-microfluidic-cooling-systems/", retrievedAt: RETRIEVED } },
      { key: "traction", label: { en: "Traction", zh: "驗證進度" }, value: { en: "Named collaboration with Microsoft on chip cooling", zh: "與微軟有明確具名的晶片散熱合作案" }, confidence: "high", source: { label: { en: "GlobeNewswire funding announcement", zh: "GlobeNewswire 募資公告" }, url: "https://www.globenewswire.com/news-release/2025/09/25/3156314/0/en/Corintis-raises-24M-to-target-the-next-AI-bottleneck-and-collaborates-with-Microsoft-for-chip-cooling-breakthrough.html", retrievedAt: RETRIEVED } },
      { key: "team", label: { en: "Team", zh: "團隊" }, value: { en: "Founded 2022 out of EPFL, Lausanne", zh: "2022 年由 EPFL 洛桑衍生成立" }, confidence: "medium", source: { label: { en: "Vestbee + company profile", zh: "Vestbee + 公司檔案" }, url: "https://www.vestbee.com/insights/articles/corintis-secures-20-m", retrievedAt: RETRIEVED } },
    ],
    open: [{ field: { en: "Team headcount", zh: "團隊人數" }, note: { en: "No official headcount disclosed; estimate only.", zh: "官方未揭露確切人數，此為推估值。" }, level: "unverified" }],
    reco: { verdict: "call", rationale: { en: "A named hyperscaler collaboration this early is rare. Worth a call before the next round prices it out of reach.", zh: "這麼早期就有具名的大型雲端業者合作，並不常見。建議在下一輪把估值推太高之前先談。" } },
    relations: { investors: ["blueyard"], techs: ["t_microfluidic"], origin: "epfl" },
  },

  jetcool: {
    name: "JetCool Technologies",
    signal: "strong",
    tagline: {
      en: "MIT-born microconvective liquid cooling — now owned by Flex, not an independent target.",
      zh: "源自 MIT 的微對流液冷技術——現已被 Flex 收購，不再是獨立標的。",
    },
    snapshot: {
      stage: { en: "Acquired", zh: "已被收購" },
      sector: { en: "Liquid Cooling / Data Center Infra", zh: "液冷 · 資料中心基建" },
      founded: "2018",
      hq: { en: "Littleton, US", zh: "美國麻州利特頓" },
      team: "—",
    },
    summary: {
      en: "JetCool's microconvective jets were a genuinely strong scouting thesis for two years — until Flex bought the company outright in November 2024 for roughly $53M. This is what a resolved thesis looks like: the technology bet was validated, but there is no longer an independent company to scout. A brief scanned today without checking this would be actively wrong.",
      zh: "JetCool 的微對流散熱噴流技術，有兩年時間都是很扎實的偵搜命題——直到 Flex 在 2024 年 11 月以約 5300 萬美元把整家公司買下。這就是命題被解決後的樣子：技術判斷是對的，但已經沒有一家獨立公司可以偵搜了。如果今天掃描這家公司卻沒發現這件事，寫出來的 brief 會是錯的。",
    },
    fields: [
      { key: "status", label: { en: "Current status", zh: "現況" }, value: { en: "Acquired by Flex Ltd., Nov 2024, ~$53M", zh: "2024 年 11 月被 Flex 收購，金額約 5300 萬美元" }, confidence: "high", source: { label: { en: "Flex investor relations", zh: "Flex 投資人關係公告" }, url: "https://investors.flex.com/news/news-details/2024/Flex-Acquires-JetCool-to-Expand-Data-Center-and-Power-Portfolio/default.aspx", retrievedAt: RETRIEVED } },
      { key: "moat", label: { en: "Technology / moat", zh: "技術 / 護城河" }, value: { en: "Microconvective direct-to-chip liquid cooling, MIT origin", zh: "源自 MIT 的微對流直觸式晶片液冷技術" }, confidence: "high", source: { label: { en: "HPCwire acquisition coverage", zh: "HPCwire 收購報導" }, url: "https://www.hpcwire.com/off-the-wire/flex-acquires-jetcool-to-expand-data-center-and-power-portfolio/", retrievedAt: RETRIEVED } },
    ],
    open: [{ field: { en: "Post-acquisition roadmap", zh: "併購後的產品路徑" }, note: { en: "Whether JetCool's tech ships standalone or folds into Flex's line is not yet public.", zh: "JetCool 技術未來是獨立出貨還是併入 Flex 產品線，目前尚未公開。" }, level: "unverified" }],
    reco: { verdict: "pass", rationale: { en: "Thesis resolved by acquisition, not by failure. Pass as a scouting target — but log the outcome, it validates the sector.", zh: "命題是被收購解決的，不是失敗收場。作為偵搜標的可以放掉——但這個結果值得記錄，它證明了這個賽道是對的。" } },
    relations: { investors: [], techs: ["t_liquidcool"], origin: "mit", acquiredBy: "flex" },
  },

  ayarlabs: {
    name: "Ayar Labs",
    signal: "strong",
    tagline: {
      en: "Optical I/O chiplets that move data between AI chips at the speed of light.",
      zh: "光學 I/O 小晶片，讓 AI 晶片之間的資料傳輸用光速進行。",
    },
    snapshot: {
      stage: "Series D",
      sector: { en: "Silicon Photonics / Interconnect", zh: "矽光子 · 互連" },
      founded: "2015",
      hq: { en: "Santa Clara, US", zh: "美國聖塔克拉拉" },
      team: "~200",
    },
    summary: {
      en: "Ayar Labs grew out of a 2015 MIT/UC Berkeley optical-microprocessor paper, and its TeraPHY chiplet now moves 8 Tbps at 10-nanosecond latency. What separates it from most photonics startups: its December 2024 Series D was joined by AMD, Intel Capital, and NVIDIA in the same round — three chip giants that normally compete with each other, backing the same interconnect layer.",
      zh: "Ayar Labs 起源於 2015 年一篇 MIT / UC Berkeley 的光學微處理器論文，旗下 TeraPHY 晶片現在能以 10 奈秒延遲傳輸 8 Tbps 頻寬。真正讓它跟多數光子新創不同的是：2024 年 12 月的 D 輪裡，AMD、Intel Capital、NVIDIA 同時出現在同一輪——三家平常互相競爭的晶片巨頭，一起押注同一層互連技術。",
    },
    fields: [
      { key: "funding", label: { en: "Funding", zh: "融資" }, value: { en: "$370M total · $155M Series D, unicorn valuation", zh: "累計 3.7 億美元 · D 輪 1.55 億美元，估值破十億美元" }, confidence: "high", source: { label: { en: "Ayar Labs press release", zh: "Ayar Labs 官方新聞稿" }, url: "https://ayarlabs.com/news/ayar-labs-155m-series-d-to-address-ai-infrastructure-includes-amd-intel-capital-nvidia/", retrievedAt: RETRIEVED } },
      { key: "moat", label: { en: "Technology / moat", zh: "技術 / 護城河" }, value: { en: "TeraPHY optical I/O chiplet · 8 Tbps at 10ns latency", zh: "TeraPHY 光學 I/O 小晶片 · 10 奈秒延遲下達 8 Tbps" }, confidence: "high", source: { label: { en: "Company technical overview", zh: "官方技術說明" }, url: "https://ayarlabs.com/about/", retrievedAt: RETRIEVED } },
      { key: "traction", label: { en: "Traction", zh: "驗證進度" }, value: { en: "Strategic backing from AMD Ventures, Intel Capital, NVIDIA — in the same round", zh: "AMD Ventures、Intel Capital、NVIDIA 同輪策略投資" }, confidence: "high", source: { label: { en: "HPCwire + Intel Capital", zh: "HPCwire + Intel Capital" }, url: "https://www.hpcwire.com/2024/12/11/nvidia-intel-and-amd-invest-in-startup-ayar-labs/", retrievedAt: RETRIEVED } },
      { key: "team", label: { en: "Team", zh: "團隊" }, value: { en: "Founded 2015; founders include Mark Wade, Vladimir Stojanovic, Chen Sun", zh: "2015 年創立；創辦人含 Mark Wade、Vladimir Stojanovic、Chen Sun" }, confidence: "high", source: { label: { en: "Contrary Research company report", zh: "Contrary Research 公司報告" }, url: "https://research.contrary.com/company/ayar-labs", retrievedAt: RETRIEVED } },
    ],
    open: [{ field: { en: "Commercialization timeline", zh: "商業化時程" }, note: { en: "Company states commercial shipment from mid-2026; not yet independently confirmed.", zh: "官方表示 2026 年中開始商業出貨，尚未有第三方獨立確認。" }, level: "unverified" }],
    reco: { verdict: "call", rationale: { en: "Three competing chip giants co-investing is the strongest alignment signal in this dataset. Worth engaging now.", zh: "三家互相競爭的晶片巨頭同輪出資，是這份資料庫裡最強的訊號對齊案例。現在就值得接觸。" } },
    relations: { investors: ["intel-capital", "nvidia", "amd-ventures"], techs: ["t_sipho", "t_cpo"], origin: "mit" },
  },

  lightmatter: {
    name: "Lightmatter",
    signal: "strong",
    tagline: {
      en: "Photonic computing and interconnect for AI data centers, at a $4.4B valuation.",
      zh: "面向 AI 資料中心的光子運算與互連技術，估值達 44 億美元。",
    },
    snapshot: {
      stage: "Series D",
      sector: { en: "Photonic Computing / Interconnect", zh: "光子運算 · 互連" },
      founded: "2017",
      hq: { en: "Mountain View, US", zh: "美國山景城" },
      team: "~200",
    },
    summary: {
      en: "Founded by MIT researchers in 2017, Lightmatter's Passage product is a 3D-stacked photonic engine meant to connect up to millions of processors at light speed. Its October 2024 Series D nearly quadrupled the company's valuation to $4.4B in one round, led by T. Rowe Price with Fidelity and GV — public-market-grade investors, not just venture funds.",
      zh: "Lightmatter 由一群 MIT 研究者在 2017 年創立，主力產品 Passage 是一款 3D 堆疊光子引擎，目標是用光速連接最多上百萬顆處理器。2024 年 10 月的 D 輪由 T. Rowe Price 領投、Fidelity 與 GV 跟投，一輪就把估值拉高將近四倍到 44 億美元——這些是公開市場等級的投資人，不只是創投基金。",
    },
    fields: [
      { key: "funding", label: { en: "Funding", zh: "融資" }, value: { en: "$850M total · $400M Series D at $4.4B valuation", zh: "累計 8.5 億美元 · D 輪 4 億美元，估值 44 億" }, confidence: "high", source: { label: { en: "Businesswire press release", zh: "Businesswire 新聞稿" }, url: "https://www.businesswire.com/news/home/20241016498931/en/Lightmatter-Raises-$400M-Series-D-Quadruples-Valuation-to-$4.4B-as-Photonics-Leader-for-Next-Gen-AI-Data-Centers", retrievedAt: RETRIEVED } },
      { key: "moat", label: { en: "Technology / moat", zh: "技術 / 護城河" }, value: { en: "Passage — 3D-stacked photonic interconnect engine", zh: "Passage——3D 堆疊光子互連引擎" }, confidence: "high", source: { label: { en: "Company press release", zh: "官方新聞稿" }, url: "https://lightmatter.co/press-release/lightmatter-raises-400m-series-d-quadruples-valuation-to-4-4b-as-photonics-leader-for-next-gen-ai-data-centers/", retrievedAt: RETRIEVED } },
      { key: "traction", label: { en: "Traction", zh: "驗證進度" }, value: { en: "Led by T. Rowe Price; Fidelity and GV also participating", zh: "T. Rowe Price 領投，Fidelity、GV 跟投" }, confidence: "high", source: { label: { en: "Crunchbase News", zh: "Crunchbase News" }, url: "https://news.crunchbase.com/ai/photonic-startup-lightmatter-venture-round-unicorn/", retrievedAt: RETRIEVED } },
      { key: "team", label: { en: "Team", zh: "團隊" }, value: { en: "~200-person team, expanding across North America", zh: "團隊約 200 人，持續在北美擴編" }, confidence: "medium", source: { label: { en: "Company press release", zh: "官方新聞稿" }, url: "https://lightmatter.co/press-release/lightmatter-raises-400m-series-d-quadruples-valuation-to-4-4b-as-photonics-leader-for-next-gen-ai-data-centers/", retrievedAt: RETRIEVED } },
    ],
    open: [{ field: { en: "Path to first revenue-scale deployment", zh: "首個規模化營收部署的時程" }, note: { en: "Valuation and funding are well-documented; production deployment timing is not yet public.", zh: "估值與募資有充分紀錄，但正式量產部署的時程尚未公開。" }, level: "unverified" }],
    reco: { verdict: "call", rationale: { en: "Public-market-grade investors leading a private round at this stage is a strong outside signal. Call before the next markup.", zh: "這個階段還能讓公開市場等級的投資人領投私募輪，是很強的外部訊號。建議在下次估值再往上跳之前先接觸。" } },
    relations: { investors: ["t-rowe-price", "fidelity"], techs: ["t_sipho"], origin: "mit" },
  },

  celestialai: {
    name: "Celestial AI",
    signal: "strong",
    tagline: {
      en: "Photonic Fabric interconnect for AI memory — acquired by Marvell for $3.25B in Feb 2026.",
      zh: "AI 記憶體用的 Photonic Fabric 互連技術——2026 年 2 月被 Marvell 以 32.5 億美元收購。",
    },
    snapshot: {
      stage: { en: "Acquired", zh: "已被收購" },
      sector: { en: "Photonic Interconnect / AI Memory", zh: "光子互連 · AI 記憶體" },
      founded: "2020",
      hq: { en: "Santa Clara, US", zh: "美國聖塔克拉拉" },
      team: "—",
    },
    summary: {
      en: "This is the clearest illustration of why every field needs a timestamp. As of March 2025, Celestial AI had raised $520M across a Series C and C1, building toward a Photonic Fabric platform for AI memory bandwidth. Then on February 2, 2026, Marvell completed a ~$3.25B acquisition. A brief written from last year's funding news alone — without the freshness check — would confidently recommend a call on a company that no longer exists independently.",
      zh: "這是「每個欄位都需要時效戳」最清楚的例子。截至 2025 年 3 月，Celestial AI 已經完成 C 輪加 C1 輪、累計募得 5.2 億美元，主打面向 AI 記憶體頻寬的 Photonic Fabric 平台。接著 2026 年 2 月 2 日，Marvell 以約 32.5 億美元完成收購。如果 brief 只根據去年的募資新聞寫成、沒做時效檢查，會很有把握地建議去接觸一家已經不再獨立存在的公司。",
    },
    fields: [
      { key: "status", label: { en: "Current status", zh: "現況" }, value: { en: "Acquired by Marvell Technology, closed Feb 2, 2026, ~$3.25B", zh: "2026 年 2 月 2 日被 Marvell Technology 收購完成，金額約 32.5 億美元" }, confidence: "high", source: { label: { en: "Marvell investor relations (SEC 8-K)", zh: "Marvell 投資人關係公告（SEC 8-K）" }, url: "https://investor.marvell.com/news-events/press-releases/detail/1005/marvell-completes-acquisition-of-celestial-ai", retrievedAt: RETRIEVED } },
      { key: "funding", label: { en: "Funding before acquisition", zh: "收購前累計融資" }, value: { en: "$520M total · Series C ($175M) + C1 ($255M)", zh: "累計 5.2 億美元 · C 輪 1.75 億 + C1 輪 2.55 億" }, confidence: "high", source: { label: { en: "Semiconductor Today", zh: "Semiconductor Today" }, url: "https://www.semiconductor-today.com/news_items/2025/mar/celestialai-120325.shtml", retrievedAt: RETRIEVED } },
      { key: "moat", label: { en: "Technology / moat", zh: "技術 / 護城河" }, value: { en: "Photonic Fabric — optical interconnect for AI memory bandwidth", zh: "Photonic Fabric——面向 AI 記憶體頻寬的光學互連技術" }, confidence: "high", source: { label: { en: "Company blog", zh: "官方部落格" }, url: "https://www.celestial.ai/blog/celestial-ai-secures-250-million-funding-to-revolutionize-ai-infrastructure-with-its-photonic-fabric", retrievedAt: RETRIEVED } },
    ],
    open: [{ field: { en: "Product continuity under Marvell", zh: "併入 Marvell 後的產品延續性" }, note: { en: "Whether Photonic Fabric ships as a standalone Marvell product line is not yet public.", zh: "Photonic Fabric 未來是否作為 Marvell 獨立產品線出貨，尚未公開。" }, level: "unverified" }],
    reco: { verdict: "pass", rationale: { en: "No longer an independent target — thesis resolved by a $3.25B strategic acquisition. Track how Marvell integrates it instead.", zh: "已非獨立標的——命題被一筆 32.5 億美元的策略收購解決。改為追蹤 Marvell 如何整合這項技術即可。" } },
    relations: { investors: ["blackrock", "temasek"], techs: ["t_cpo"], origin: null, acquiredBy: "marvell" },
  },

  innatera: {
    name: "Innatera",
    signal: "medium",
    tagline: {
      en: "Spiking neural network chips that process sensor data 100x faster on a fraction of the power.",
      zh: "脈衝神經網路晶片，用極低功耗把感測資料處理速度拉快 100 倍。",
    },
    snapshot: {
      stage: "Series A",
      sector: { en: "Neuromorphic Computing / Edge AI", zh: "神經形態運算 · 邊緣 AI" },
      founded: "2018",
      hq: { en: "Delft, NL", zh: "荷蘭台夫特" },
      team: "~30",
    },
    summary: {
      en: "Innatera spun out of TU Delft in 2018 to build spiking neural network chips for always-on sensor processing. Its Series A closed at €15M then was extended to an oversubscribed $21M within the same year — a good early signal — but the company is still pre-scale next to peers like Axelera that have already closed larger, later rounds.",
      zh: "Innatera 2018 年從台夫特理工大學（TU Delft）衍生成立，做的是脈衝神經網路晶片，鎖定「常開」感測資料處理。A 輪先拿到 1500 萬歐元，同年再追加到超額認購的 2100 萬美元，早期訊號不錯——但跟 Axelera 這種已經拿到更大、更晚期輪次的同業比，Innatera 規模還在早期階段。",
    },
    fields: [
      { key: "funding", label: { en: "Funding", zh: "融資" }, value: { en: "$21M Series A (oversubscribed extension)", zh: "A 輪超額認購後追加至 2100 萬美元" }, confidence: "high", source: { label: { en: "European Commission EISMEA", zh: "歐盟執委會 EISMEA" }, url: "https://ec.europa.eu/newsroom/eismea/items/837657/", retrievedAt: RETRIEVED } },
      { key: "moat", label: { en: "Technology / moat", zh: "技術 / 護城河" }, value: { en: "Continuous-time analog-mixed spiking neural processor", zh: "連續時間類比混合訊號的脈衝神經處理器" }, confidence: "high", source: { label: { en: "NeuromorphicCore.ai profile", zh: "NeuromorphicCore.ai 檔案" }, url: "https://neuromorphiccore.ai/insights/innatera/", retrievedAt: RETRIEVED } },
      { key: "team", label: { en: "Team", zh: "團隊" }, value: { en: "TU Delft spinout, incorporated 2018", zh: "2018 年由台夫特理工大學衍生成立" }, confidence: "high", source: { label: { en: "Company about page", zh: "官方關於我們頁面" }, url: "https://www.innatera.com/about-us/", retrievedAt: RETRIEVED } },
    ],
    open: [{ field: { en: "Series B status", zh: "B 輪進度" }, note: { en: "No Series B announced as of retrieval date — still on Series A capital.", zh: "截至資料擷取日尚未宣布 B 輪——目前仍在 A 輪資金階段。" }, level: "unverified" }],
    reco: { verdict: "monitor", rationale: { en: "Real spinout pedigree and an oversubscribed round, but still early relative to funded peers. Set an alert on the next round.", zh: "衍生背景紮實、A 輪超額認購，但比起同業仍屬早期。針對下一輪設定訊號提醒即可。" } },
    relations: { investors: ["invest-nl"], techs: ["t_neuro"], origin: "tudelft" },
  },

  axelera: {
    name: "Axelera AI",
    signal: "strong",
    tagline: {
      en: "Edge-AI inference chips built on an imec spinout, already shipping the Metis chip family.",
      zh: "從 imec 衍生出來的邊緣 AI 推論晶片公司，Metis 晶片系列已在出貨。",
    },
    snapshot: {
      stage: "Series B",
      sector: { en: "Edge AI Inference", zh: "邊緣 AI 推論" },
      founded: "2021",
      hq: { en: "Eindhoven, NL", zh: "荷蘭恩荷芬" },
      team: "~100",
    },
    summary: {
      en: "Axelera spun out of imec in 2021 and closed Europe's largest oversubscribed Series B in fabless semiconductors — $68M, backed by EU institutional funds alongside Samsung Catalyst. Its Metis chip family is already in the field for computer vision and robotics at up to 214 TOPS. The company is reportedly now in market for a much larger round tied to European chip-sovereignty policy.",
      zh: "Axelera 2021 年從 imec 衍生成立，B 輪拿下歐洲無晶圓廠半導體業史上最大的超額認購輪——6800 萬美元，出資方包含歐盟機構基金與 Samsung Catalyst。旗下 Metis 晶片系列已經在電腦視覺與機器人應用場域實際運作，算力最高達 214 TOPS。據報導公司目前正在洽談規模更大的新一輪募資，背後也牽動歐洲晶片自主政策。",
    },
    fields: [
      { key: "funding", label: { en: "Funding", zh: "融資" }, value: { en: "$120M total · $68M Series B, Europe's largest in fabless semis", zh: "累計 1.2 億美元 · B 輪 6800 萬美元，為歐洲無晶圓廠半導體業最大單輪" }, confidence: "high", source: { label: { en: "Businesswire press release", zh: "Businesswire 新聞稿" }, url: "https://www.businesswire.com/news/home/20240627424454/en/Axelera-AI-Raises-$68-Million-Series-B-Funding-to-Accelerate-Next-Generation-Artificial-Intelligence", retrievedAt: RETRIEVED } },
      { key: "moat", label: { en: "Technology / moat", zh: "技術 / 護城河" }, value: { en: "Metis chip family — up to 214 TOPS at ~15 TOPS/W for edge inference", zh: "Metis 晶片系列——邊緣推論算力最高 214 TOPS，效能約 15 TOPS/W" }, confidence: "high", source: { label: { en: "Company technical brief", zh: "官方技術說明" }, url: "https://axelera.ai/our-story", retrievedAt: RETRIEVED } },
      { key: "traction", label: { en: "Traction", zh: "驗證進度" }, value: { en: "Reportedly in market for a €150M+ round amid EU chip-sovereignty push", zh: "據報導正在洽談逾 1.5 億歐元的新一輪，呼應歐盟晶片自主政策" }, confidence: "medium", source: { label: { en: "Tech Funding News", zh: "Tech Funding News" }, url: "https://techfundingnews.com/axelera-ai-funding-europe-chip-race/", retrievedAt: RETRIEVED } },
      { key: "team", label: { en: "Team", zh: "團隊" }, value: { en: "imec spinout, HQ at High Tech Campus Eindhoven", zh: "imec 衍生新創，總部設於恩荷芬高科技園區" }, confidence: "high", source: { label: { en: "Wikipedia + company site", zh: "維基百科 + 官網" }, url: "https://en.wikipedia.org/wiki/Axelera_AI", retrievedAt: RETRIEVED } },
    ],
    open: [{ field: { en: "Next round terms", zh: "新一輪募資條件" }, note: { en: "The €150M+ figure is reported, not yet confirmed by the company.", zh: "1.5 億歐元以上的數字為媒體報導，尚未經公司證實。" }, level: "unverified" }],
    reco: { verdict: "call", rationale: { en: "Shipping product, institutional backing, and a policy tailwind. Call now, before the next round re-prices it.", zh: "產品已出貨、機構資金到位，還有政策順風。趁下一輪重新定價前，現在就該接觸。" } },
    relations: { investors: ["samsung-catalyst"], techs: ["t_neuro"], origin: "imec" },
  },

  synsense: {
    name: "SynSense",
    signal: "medium",
    tagline: {
      en: "Ultra-low-power neuromorphic vision chips, developed in Zürich and scaled in Chengdu.",
      zh: "超低功耗神經形態視覺晶片，研發在蘇黎世，量產在成都。",
    },
    snapshot: {
      stage: "Series B",
      sector: { en: "Neuromorphic Vision", zh: "神經形態視覺" },
      founded: "2017",
      hq: { en: "Zürich, CH / Chengdu, CN", zh: "瑞士蘇黎世 / 中國成都" },
      team: "~90",
    },
    summary: {
      en: "SynSense spun out of the University of Zürich and ETH Zürich's Institute of Neuroinformatics, and its Speck chip — under 1mW, event-driven vision — is already in mass production. The dual-headquarters structure (deep R&D in Zürich, manufacturing scale in Chengdu) is a real strength for getting to volume, and a real complication for anyone trying to assess it under one regulatory or IP regime.",
      zh: "SynSense 衍生自蘇黎世大學與蘇黎世聯邦理工學院（ETH）的神經資訊研究所，旗下 Speck 晶片——功耗低於 1 毫瓦、事件驅動視覺——已進入量產階段。雙總部架構（研發深耕在蘇黎世、量產規模在成都）對衝量很有幫助，但對任何想用單一法規或智財框架去評估這家公司的人來說，也是個真實的複雜點。",
    },
    fields: [
      { key: "funding", label: { en: "Funding", zh: "融資" }, value: { en: "$86.7M total across multiple rounds since 2021", zh: "自 2021 年起多輪累計募資 8670 萬美元" }, confidence: "medium", source: { label: { en: "NeuromorphicCore.ai aggregation", zh: "NeuromorphicCore.ai 彙整" }, url: "https://neuromorphiccore.ai/insights/synsense-ag/", retrievedAt: RETRIEVED } },
      { key: "moat", label: { en: "Technology / moat", zh: "技術 / 護城河" }, value: { en: "Speck — event-driven vision processor, <1mW, in mass production", zh: "Speck——事件驅動視覺處理器，功耗低於 1mW，已量產" }, confidence: "high", source: { label: { en: "Company technical page", zh: "官方技術頁面" }, url: "https://www.synsense.ai/", retrievedAt: RETRIEVED } },
      { key: "team", label: { en: "Team", zh: "團隊" }, value: { en: "Founded 2017 as aiCTX, dual HQ Zürich / Chengdu since 2020", zh: "2017 年以 aiCTX 之名創立，2020 年起蘇黎世與成都雙總部" }, confidence: "high", source: { label: { en: "Greater Zurich Area", zh: "Greater Zurich Area" }, url: "https://www.greaterzuricharea.com/en/news/synsense-presents-new-robot-and-receives-millions-china", retrievedAt: RETRIEVED } },
    ],
    open: [{ field: { en: "Cross-border IP structure", zh: "跨國智財歸屬結構" }, note: { en: "Dual-HQ structure with Chinese state-linked investors is publicly known but its IP/governance split is not detailed in public sources.", zh: "雙總部架構與部分中國官方背景投資人的關係已公開，但智財與治理如何切分，公開資料並未詳述。" }, level: "unverified" }],
    reco: { verdict: "monitor", rationale: { en: "Real mass-production milestone, but funding is fragmented across small rounds and the cross-border structure needs its own diligence track.", zh: "量產里程碑是真的，但募資分散在多個小輪次，跨國架構也需要另外一條盡調路線。" } },
    relations: { investors: [], techs: ["t_neuro", "t_evt"], origin: "ethz" },
  },

  brainchip: {
    name: "BrainChip",
    signal: "weak",
    tagline: {
      en: "A publicly-listed neuromorphic pioneer whose revenue still lags far behind its market valuation.",
      zh: "掛牌上市的神經形態運算先驅，但營收規模與市值長期不成比例。",
    },
    snapshot: {
      stage: { en: "Public · ASX: BRN", zh: "已上市 · ASX: BRN" },
      sector: { en: "Neuromorphic Computing", zh: "神經形態運算" },
      founded: "2004",
      hq: { en: "Sydney, AU", zh: "澳洲雪梨" },
      team: "—",
    },
    summary: {
      en: "BrainChip has been public on the ASX since 2015 and its Akida processor has real design partners — Renesas, MegaChips, and reported work with Mercedes and NASA. But 2025 revenue was US$1.89M, up 374% year over year in percentage terms while remaining tiny in absolute terms, against a market valuation in the hundreds of millions. Both facts are true and public. Whether that gap is 'early commercialization curve' or 'hype ahead of substance' is exactly the judgment call a scouting brief should surface, not resolve for you.",
      zh: "BrainChip 自 2015 年起在澳洲證交所掛牌，旗下 Akida 處理器有真實的設計夥伴——Renesas、MegaChips，也有媒體報導的 Mercedes、NASA 合作案。但 2025 年營收僅 189 萬美元，年增率雖有 374%，絕對金額仍非常小，對比的卻是數億美元等級的市值。這兩件事都是真的、都公開可查。這個落差究竟是「商業化早期曲線」還是「聲量跑在實質前面」，正是一份 scouting brief 該攤開來讓人判斷的地方，而不是替你下結論。",
    },
    fields: [
      { key: "revenue", label: { en: "Revenue (FY2025)", zh: "營收（2025 財年）" }, value: { en: "US$1.89M, up 374% YoY — still small in absolute terms", zh: "189 萬美元，年增 374%——絕對金額仍偏小" }, confidence: "high", source: { label: { en: "Investor coverage, aInvest", zh: "投資人分析報導，aInvest" }, url: "https://www.ainvest.com/news/brainchip-holdings-high-risk-high-reward-play-neuromorphic-ai-2508/", retrievedAt: RETRIEVED } },
      { key: "moat", label: { en: "Technology / moat", zh: "技術 / 護城河" }, value: { en: "Akida neuromorphic processor; IP licenses with Renesas, MegaChips", zh: "Akida 神經形態處理器；已授權 Renesas、MegaChips 智財" }, confidence: "high", source: { label: { en: "Pitt Street Research report", zh: "Pitt Street Research 研究報告" }, url: "https://pittstreetresearch.com/wp-content/uploads/2025/11/BrainChipintiationreport20242562024-1.pdf", retrievedAt: RETRIEVED } },
      { key: "risk", label: { en: "Cash position", zh: "現金部位" }, value: { en: "Reported burn of ~$3.8M/quarter, per independent analysis", zh: "獨立分析估計每季燒現金約 380 萬美元" }, confidence: "medium", source: { label: { en: "Equity.Guru analysis", zh: "Equity.Guru 分析評論" }, url: "https://equity.guru/2025/11/21/brainchip-asx-brn-big-promises-marketing-slop-and-an-ai-company-that-missed-the-ai-boom/", retrievedAt: RETRIEVED } },
    ],
    open: [{ field: { en: "Revenue vs. valuation gap", zh: "營收與市值的落差" }, note: { en: "Growth rate and design-win names are real; whether they justify current valuation is genuinely contested in public commentary.", zh: "成長率與 design-win 名單都是真的；但這是否撐得起目前市值，公開輿論上確實存在爭議。" }, level: "conflicting" }],
    reco: { verdict: "monitor", rationale: { en: "Real technology, real design wins, real revenue-to-valuation gap. Monitor the next two quarters before forming a view.", zh: "技術是真的、design win 是真的、營收與市值的落差也是真的。建議再觀察兩季財報，再形成判斷。" } },
    relations: { investors: [], techs: ["t_neuro"], origin: null },
  },

  prophesee: {
    name: "Prophesee",
    signal: "medium",
    tagline: {
      en: "Event-based vision pioneer that filed for insolvency in 2024 — and kept shipping through 2025.",
      zh: "事件式視覺技術先驅，2024 年聲請破產重整——但 2025 年仍持續出貨。",
    },
    snapshot: {
      stage: { en: "Judicial recovery (2024) → operating (2025–26)", zh: "司法重整（2024）→ 持續營運中（2025–26）" },
      sector: { en: "Event-Based Vision", zh: "事件式視覺" },
      founded: "2014",
      hq: { en: "Paris, FR", zh: "法國巴黎" },
      team: "—",
    },
    summary: {
      en: "Prophesee holds 50+ patents in Metavision event-based sensing, technology genuinely ahead of frame-based cameras for high-speed perception. In October 2024 it filed for judicial recovery in France after its next funding round took longer than expected. It kept operating through the process, and by its own 2025 recap reported 10+ global events, partnerships with IDS and Tobii, and a 20,000-strong developer community. Deep IP, real financial distress, and a real recovery — all three, at once.",
      zh: "Prophesee 在 Metavision 事件式感測技術上握有超過 50 件專利，這項技術在高速感知場景確實領先傳統影格式相機。2024 年 10 月，因為下一輪募資花的時間比預期久，公司在法國聲請司法重整。重整過程中營運並未中斷，根據公司自己 2025 年的年度回顧，全年參與超過 10 場全球活動、與 IDS、Tobii 等夥伴合作，開發者社群也累積到兩萬人以上規模。深厚的智財、真實的財務壓力、真實的復甦——三件事同時成立。",
    },
    fields: [
      { key: "funding", label: { en: "Financial event", zh: "財務事件" }, value: { en: "Filed for judicial recovery in France, Oct 2024", zh: "2024 年 10 月於法國聲請司法重整" }, confidence: "high", source: { label: { en: "Image Sensors World", zh: "Image Sensors World" }, url: "http://image-sensors-world.blogspot.com/2025/01/prophesee-files-for-insolvency.html", retrievedAt: RETRIEVED } },
      { key: "moat", label: { en: "Technology / moat", zh: "技術 / 護城河" }, value: { en: "Metavision event-based sensors · 50+ international patents", zh: "Metavision 事件式感測技術 · 逾 50 件國際專利" }, confidence: "high", source: { label: { en: "Company + Tracxn profile", zh: "官方 + Tracxn 檔案" }, url: "https://tracxn.com/d/companies/prophesee/__oHdO5HtVwsDpvwkCfx_ZHQgSvM-A46jVczsQS5bFhYE", retrievedAt: RETRIEVED } },
      { key: "traction", label: { en: "Traction after recovery filing", zh: "重整聲請後的營運狀況" }, value: { en: "10+ global events, 20,000+ developer community through 2025", zh: "2025 年全年參與逾 10 場全球活動，開發者社群逾 2 萬人" }, confidence: "medium", source: { label: { en: "Prophesee 2025 year-in-review", zh: "Prophesee 2025 年度回顧" }, url: "https://www.prophesee.ai/2026/01/07/prophesee-recap-2025/", retrievedAt: RETRIEVED } },
    ],
    open: [{ field: { en: "Current financial standing", zh: "目前財務狀況" }, note: { en: "Whether the judicial recovery has formally concluded is not confirmed in public sources as of retrieval.", zh: "司法重整程序是否已正式結案，截至資料擷取日，公開來源尚無法確認。" }, level: "conflicting" }],
    reco: { verdict: "monitor", rationale: { en: "The IP is real and the recovery looks real, but a company that filed for judicial protection needs a financial-health check before any commitment.", zh: "智財是真的，復甦跡象也是真的，但一家聲請過司法保護的公司，任何進一步動作前都得先做財務體質檢查。" } },
    relations: { investors: [], techs: ["t_evt"], origin: null },
  },

  proximafusion: {
    name: "Proxima Fusion",
    signal: "strong",
    tagline: {
      en: "Europe's best-funded fusion startup, building stellarator power plants out of a Max Planck spinout.",
      zh: "歐洲資金最雄厚的核融合新創，衍生自馬克斯普朗克研究院的仿星器電廠計畫。",
    },
    snapshot: {
      stage: "Series B",
      sector: { en: "Fusion Energy / Stellarators", zh: "核融合能源 · 仿星器" },
      founded: "2023",
      hq: { en: "Munich, DE", zh: "德國慕尼黑" },
      team: "~90",
    },
    summary: {
      en: "Proxima Fusion spun out of the Max Planck Institute for Plasma Physics in 2023, building on the real Wendelstein 7-X stellarator experiment. A €130M Series A in mid-2025 was followed within about a year by a €411M round at a €2.4B valuation — with RWE and Google-linked capital in the mix, and a signed agreement with Bavaria and Max Planck to build an actual plant. This is deep-tech at a pace that is rare even in a hot funding market.",
      zh: "Proxima Fusion 2023 年從馬克斯普朗克電漿物理研究院衍生成立，技術基礎來自真實運作中的 Wendelstein 7-X 仿星器實驗。2025 年年中先拿到 1.3 億歐元 A 輪，大約一年內又追加到 4.11 億歐元、估值達 24 億歐元的新一輪——資金方包含 RWE 與與 Google 相關的資本，還跟巴伐利亞邦政府、馬克斯普朗克研究院簽了共建實體電廠的協議。即使在募資熱潮中，這種推進速度也不常見。",
    },
    fields: [
      { key: "funding", label: { en: "Funding", zh: "融資" }, value: { en: "€411M round at €2.4B valuation (2026), after €130M Series A (2025)", zh: "2026 年新輪 4.11 億歐元、估值 24 億歐元，之前為 2025 年 1.3 億歐元 A 輪" }, confidence: "high", source: { label: { en: "FinSMEs + company release", zh: "FinSMEs + 官方新聞稿" }, url: "https://www.finsmes.com/2026/07/proxima-fusion-raises-e411m-at-e2-4-billion-valuation.html", retrievedAt: RETRIEVED } },
      { key: "moat", label: { en: "Technology / moat", zh: "技術 / 護城河" }, value: { en: "Quasi-isodynamic stellarator design, built on Wendelstein 7-X results", zh: "準等動力學仿星器設計，建立於 Wendelstein 7-X 實驗成果之上" }, confidence: "high", source: { label: { en: "Wikipedia + Max Planck Society", zh: "維基百科 + 馬克斯普朗克學會" }, url: "https://www.mpg.de/26861952/proxima-fusion-raises-411-million-euros", retrievedAt: RETRIEVED } },
      { key: "traction", label: { en: "Traction", zh: "驗證進度" }, value: { en: "Signed agreement with Bavaria + Max Planck IPP to build a commercial plant", zh: "已與巴伐利亞邦、馬克斯普朗克電漿物理研究院簽署共建商業電廠協議" }, confidence: "high", source: { label: { en: "Proxima Fusion press release", zh: "Proxima Fusion 官方新聞稿" }, url: "https://www.proximafusion.com/press-news/proxima-fusion-rwe-the-free-state-of-bavaria-and-max-planck-institute-for-plasma-physics-sign-agreement-to-build-the-worlds-first-commercial-fusion-power-plant-in-europe", retrievedAt: RETRIEVED } },
      { key: "team", label: { en: "Team", zh: "團隊" }, value: { en: "Founded 2023 by ex-Max Planck IPP and MIT / X Development researchers", zh: "2023 年由前馬克斯普朗克電漿物理所與 MIT / X Development 研究者共同創立" }, confidence: "high", source: { label: { en: "Wikipedia", zh: "維基百科" }, url: "https://en.wikipedia.org/wiki/Proxima_Fusion", retrievedAt: RETRIEVED } },
    ],
    open: [{ field: { en: "First-plasma timeline", zh: "首次電漿運轉時程" }, note: { en: "Plant construction agreement is signed; a firm first-power date is not yet public.", zh: "建廠協議已簽署，但確切的首次發電時程尚未公開。" }, level: "unverified" }],
    reco: { verdict: "call", rationale: { en: "A signed plant-construction agreement this early in a fusion company's life is a strong signal. Worth engaging.", zh: "核融合公司在這麼早期就簽下建廠協議，是很強的訊號。值得接觸。" } },
    relations: { investors: ["cherry-ventures", "balderton"], techs: ["t_stellarator"], origin: "mpg" },
  },

  blacksemi: {
    name: "Black Semiconductor",
    signal: "strong",
    tagline: {
      en: "Graphene photonics that could let chips talk to each other with light instead of copper.",
      zh: "石墨烯光子技術，讓晶片之間能用光而非銅線溝通。",
    },
    snapshot: {
      stage: "Series A",
      sector: { en: "Graphene Photonics", zh: "石墨烯光子技術" },
      founded: "2020",
      hq: { en: "Aachen, DE", zh: "德國亞琛" },
      team: "~130",
    },
    summary: {
      en: "Black Semiconductor is an RWTH Aachen spinout, founded by brothers Daniel and Sebastian Schall, integrating graphene photonics directly onto standard chips. Its funding is unusual: €254.4M of it is public IPCEI grant money from the German government, alongside €25.7M in private equity from Porsche Ventures and others. It has already broken ground on a 15,000m² fab. Real government conviction, but a funding mix that is worth understanding before comparing it to a pure venture-backed peer.",
      zh: "Black Semiconductor 是 RWTH 亞琛工業大學的衍生新創，由 Schall 兄弟（Daniel 與 Sebastian）創辦，把石墨烯光子技術直接整合進標準晶片。它的資金結構比較特別：其中 2.544 億歐元是德國政府的 IPCEI 公共補助，另外還有來自 Porsche Ventures 等投資人的 2570 萬歐元私募股權。目前已經動工興建一座 1.5 萬平方公尺的晶圓廠。這是德國政府真金白銀的信心，但資金組成跟純創投支持的同業不一樣，比較之前值得先搞清楚這一點。",
    },
    fields: [
      { key: "funding", label: { en: "Funding", zh: "融資" }, value: { en: "€254.4M public IPCEI grant + €25.7M private equity", zh: "2.544 億歐元 IPCEI 公共補助 + 2570 萬歐元私募股權" }, confidence: "high", source: { label: { en: "TechCrunch + company release", zh: "TechCrunch + 官方新聞稿" }, url: "https://techcrunch.com/2024/06/12/germanys-black-semiconductor-raises-273m-for-graphene-based-chip-tech/", retrievedAt: RETRIEVED } },
      { key: "moat", label: { en: "Technology / moat", zh: "技術 / 護城河" }, value: { en: "Graphene photonics integrated onto standard 300mm wafer process", zh: "石墨烯光子技術，整合進標準 300mm 晶圓製程" }, confidence: "high", source: { label: { en: "Graphene-Info", zh: "Graphene-Info" }, url: "https://www.graphene-info.com/black-semiconductor-opens-new-headquarters-fabone-production-energy-efficient", retrievedAt: RETRIEVED } },
      { key: "traction", label: { en: "Traction", zh: "驗證進度" }, value: { en: "130+ employees; FabONE construction underway, 15,000m²", zh: "員工逾 130 人；FabONE 晶圓廠已動工，廠房 1.5 萬平方公尺" }, confidence: "high", source: { label: { en: "RWTH Aachen press release", zh: "亞琛工業大學新聞稿" }, url: "https://www.nanotechnologyworld.org/post/black-semiconductor-secures-landmark-254m-in-series-a-for-graphene-chip-innovation", retrievedAt: RETRIEVED } },
      { key: "team", label: { en: "Team", zh: "團隊" }, value: { en: "Founded 2020 by Daniel & Sebastian Schall, RWTH Aachen / AMO spinout", zh: "2020 年由 Daniel 與 Sebastian Schall 創立，源自亞琛工業大學 / AMO 研究中心" }, confidence: "high", source: { label: { en: "Company about page", zh: "官方關於我們頁面" }, url: "https://www.blacksemi.com/about-us", retrievedAt: RETRIEVED } },
    ],
    open: [{ field: { en: "Grant vs. equity dependency", zh: "補助與股權資金的依存度" }, note: { en: "The bulk of disclosed funding is a government grant tied to a national chip programme, not pure equity — worth factoring into any valuation comparison.", zh: "已揭露資金中大部分是綁定國家半導體政策的政府補助，並非純股權——拿來做估值比較時得把這點算進去。" }, level: "unverified" }],
    reco: { verdict: "call", rationale: { en: "A working fab under construction with this much government conviction behind it is worth a direct conversation.", zh: "晶圓廠已在興建、又有政府這種等級的支持，值得直接談一次。" } },
    relations: { investors: ["porsche-ventures"], techs: ["t_graphene"], origin: "rwth" },
  },

  psiquantum: {
    name: "PsiQuantum",
    signal: "medium",
    tagline: {
      en: "Silicon-photonic quantum computing, racing straight for a million qubits — and a timeline critics call aggressive.",
      zh: "矽光子量子運算公司，目標直接衝向百萬量子位元——時程被評論界認為相當激進。",
    },
    snapshot: {
      stage: "Growth (private)",
      sector: { en: "Photonic Quantum Computing", zh: "光子量子運算" },
      founded: "2016",
      hq: { en: "Palo Alto, US", zh: "美國帕羅奧圖" },
      team: "—",
    },
    summary: {
      en: "PsiQuantum closed a $1B round in September 2025 led by BlackRock and Temasek, more than doubling its valuation to $7B. It is promising utility-scale quantum computers in Brisbane by 2027 and Chicago by 2028 — skipping the intermediate-scale machines most competitors are shipping first. Independent commentary flags real execution risk in that approach: any yield or integration issue at million-qubit scale could push the whole timeline out.",
      zh: "PsiQuantum 在 2025 年 9 月完成由 BlackRock 與 Temasek 領投的 10 億美元募資，估值一舉翻倍以上來到 70 億美元。公司承諾要在 2027 年於布里斯本、2028 年於芝加哥交付實用規模的量子電腦——直接跳過多數對手會先出貨的中間規模機種。獨立評論指出這個路線有真實的執行風險：百萬量子位元規模下，任何良率或整合問題都可能讓整個時程往後推。",
    },
    fields: [
      { key: "funding", label: { en: "Funding", zh: "融資" }, value: { en: "$1B round (Sep 2025) at $7B valuation, led by BlackRock, Temasek", zh: "2025 年 9 月完成 10 億美元募資，估值 70 億美元，BlackRock、Temasek 領投" }, confidence: "high", source: { label: { en: "The Quantum Insider", zh: "The Quantum Insider" }, url: "https://thequantuminsider.com/2025/09/10/psiquantum-raises-1-billion-to-build-million-qubit-scale-fault-tolerant-quantum-computers/", retrievedAt: RETRIEVED } },
      { key: "moat", label: { en: "Technology / moat", zh: "技術 / 護城河" }, value: { en: "Silicon-photonic qubits, targeting million-qubit fault-tolerant scale directly", zh: "矽光子量子位元，目標直接做到百萬量子位元容錯規模" }, confidence: "high", source: { label: { en: "Company announcement", zh: "官方公告" }, url: "https://www.psiquantum.com/news-import/psiquantum-1b-fundraise", retrievedAt: RETRIEVED } },
      { key: "risk", label: { en: "Timeline risk", zh: "時程風險" }, value: { en: "Skips intermediate-scale milestones; independent analysts flag delay risk", zh: "跳過中間規模里程碑；獨立分析師示警延遲風險" }, confidence: "medium", source: { label: { en: "Industry analysis", zh: "產業分析評論" }, url: "https://tribecaesp.com/2025/09/psi-quantum-9-10/", retrievedAt: RETRIEVED } },
    ],
    open: [{ field: { en: "2027 Brisbane delivery", zh: "2027 布里斯本交付案" }, note: { en: "Company-stated date; independent commentary treats the timeline as at-risk given the scale of the technical jump.", zh: "為公司自行宣布的日期；獨立評論認為，考量技術跨度之大，這個時程存在延遲風險。" }, level: "conflicting" }],
    reco: { verdict: "monitor", rationale: { en: "Capital and ambition are both real. So is the execution risk in the stated timeline — track the Brisbane milestone before forming a view.", zh: "資金和企圖心都是真的，時程裡的執行風險也是真的。建議先觀察布里斯本這個里程碑，再形成判斷。" } },
    relations: { investors: ["blackrock", "temasek"], techs: ["t_quantum"], origin: null },
  },
};

/** Curated 6 for the Copilot's always-visible preset chips — spans call / pass(acquired) / conflicting so every designed state has a real example. Full roster reachable via ⌘K. */
export const PRESET_IDS = ["frore", "ayarlabs", "celestialai", "brainchip", "prophesee", "proximafusion"];

export const COMPANY_LIST = Object.keys(COMPANIES).map((id) => ({ id, ...COMPANIES[id] }));

export function searchCompanies(query, lang) {
  const q = query.trim().toLowerCase();
  if (!q) return COMPANY_LIST;
  return COMPANY_LIST.filter((c) => {
    const hay = [
      c.name,
      c.tagline?.[lang],
      c.snapshot?.sector?.[lang],
      typeof c.snapshot?.stage === "string" ? c.snapshot.stage : c.snapshot?.stage?.[lang],
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    return hay.includes(q);
  });
}
