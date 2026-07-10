# Data sources — DeepScout V2 real company dataset

All company data in `src/data/companies.js` was researched via public web search and is
frozen as of **2026-07-10**. Every claim rendered in the product carries a `source.url`
and `retrievedAt` stamp inline — this document is the human-readable index of the same
sources, grouped by company, for anyone who wants to spot-check the research.

This is demo data for a portfolio case study, not a live feed. Nothing here is scraped
at runtime; nothing updates automatically. That is a deliberate constraint (see
`EXECUTION_PLAN_V1.md` §4.1) — and it is also why every field is timestamped: stale-by-
design data only stays honest if the product admits its own age.

## How to read this table

- **Confidence** mirrors what the Copilot UI shows for that field (high / medium / low).
- A company marked **conflicting** has at least one field where public sources genuinely
  disagree, or where growth and risk are both true at once. These are not staged —
  BrainChip's revenue-vs-valuation gap and Prophesee's insolvency-then-recovery are both
  real, ongoing public stories.
- Two companies are marked **acquired**: their last independent-company data is preserved
  deliberately, to demonstrate why the product timestamps every field.

## Companies

| Company | Sector | Stage (at retrieval) | Primary sources |
|---|---|---|---|
| [Frore Systems](https://www.froresystems.com/) | Solid-state thermal | Series D (Mar 2026) | [Series C release](https://www.froresystems.com/media-room/frore-systems-the-maker-of-airjet-thermal-solutions-accelerates-unleashing-the-performance-of-ai-platforms-with-80m-series-c-fundraising) · [SiliconANGLE](https://siliconangle.com/2024/05/29/frore-systems-nabs-90m-solid-state-chip-cooling-technology/) · [PatentGuru](https://www.patentguru.com/assignee/frore-systems-inc) |
| [Corintis](https://www.corintis.com/) | Microfluidic cooling | Series A + extension (2025) | [Tech.eu](https://tech.eu/2025/09/25/corintis-lands-24m-and-microsoft-endorsement-for-chip-cooling-tech/) · [GlobeNewswire](https://www.globenewswire.com/news-release/2025/09/25/3156314/0/en/Corintis-raises-24M-to-target-the-next-AI-bottleneck-and-collaborates-with-Microsoft-for-chip-cooling-breakthrough.html) · [Vestbee](https://www.vestbee.com/insights/articles/corintis-secures-20-m) |
| JetCool Technologies | Liquid cooling | **Acquired** by Flex, Nov 2024 | [Flex investor relations](https://investors.flex.com/news/news-details/2024/Flex-Acquires-JetCool-to-Expand-Data-Center-and-Power-Portfolio/default.aspx) · [HPCwire](https://www.hpcwire.com/off-the-wire/flex-acquires-jetcool-to-expand-data-center-and-power-portfolio/) |
| [Ayar Labs](https://ayarlabs.com/) | Silicon photonics / interconnect | Series D, unicorn (Dec 2024) | [Company release](https://ayarlabs.com/news/ayar-labs-155m-series-d-to-address-ai-infrastructure-includes-amd-intel-capital-nvidia/) · [HPCwire](https://www.hpcwire.com/2024/12/11/nvidia-intel-and-amd-invest-in-startup-ayar-labs/) · [Contrary Research](https://research.contrary.com/company/ayar-labs) |
| [Lightmatter](https://lightmatter.co/) | Photonic computing | Series D, $4.4B valuation (Oct 2024) | [Company release](https://lightmatter.co/press-release/lightmatter-raises-400m-series-d-quadruples-valuation-to-4-4b-as-photonics-leader-for-next-gen-ai-data-centers/) · [Crunchbase News](https://news.crunchbase.com/ai/photonic-startup-lightmatter-venture-round-unicorn/) |
| Celestial AI | Photonic interconnect | **Acquired** by Marvell, Feb 2026, ~$3.25B | [Marvell IR / SEC 8-K](https://investor.marvell.com/news-events/press-releases/detail/1005/marvell-completes-acquisition-of-celestial-ai) · [Semiconductor Today](https://www.semiconductor-today.com/news_items/2025/mar/celestialai-120325.shtml) |
| [Innatera](https://www.innatera.com/) | Neuromorphic edge AI | Series A, oversubscribed (2024) | [EU Commission EISMEA](https://ec.europa.eu/newsroom/eismea/items/837657/) · [NeuromorphicCore.ai](https://neuromorphiccore.ai/insights/innatera/) |
| [Axelera AI](https://axelera.ai/) | Edge AI inference | Series B (Jun 2024) | [Businesswire](https://www.businesswire.com/news/home/20240627424454/en/Axelera-AI-Raises-$68-Million-Series-B-Funding-to-Accelerate-Next-Generation-Artificial-Intelligence) · [Tech Funding News](https://techfundingnews.com/axelera-ai-funding-europe-chip-race/) |
| [SynSense](https://www.synsense.ai/) | Neuromorphic vision | Series B (multi-round) | [NeuromorphicCore.ai](https://neuromorphiccore.ai/insights/synsense-ag/) · [Greater Zurich Area](https://www.greaterzuricharea.com/en/news/synsense-presents-new-robot-and-receives-millions-china) |
| BrainChip | Neuromorphic computing | Public, ASX: BRN — **conflicting signal** | [aInvest](https://www.ainvest.com/news/brainchip-holdings-high-risk-high-reward-play-neuromorphic-ai-2508/) · [Pitt Street Research](https://pittstreetresearch.com/wp-content/uploads/2025/11/BrainChipintiationreport20242562024-1.pdf) · [Equity.Guru](https://equity.guru/2025/11/21/brainchip-asx-brn-big-promises-marketing-slop-and-an-ai-company-that-missed-the-ai-boom/) |
| [Prophesee](https://www.prophesee.ai/) | Event-based vision | Judicial recovery (2024) → operating (2025–26) — **conflicting signal** | [Image Sensors World](http://image-sensors-world.blogspot.com/2025/01/prophesee-files-for-insolvency.html) · [Prophesee 2025 recap](https://www.prophesee.ai/2026/01/07/prophesee-recap-2025/) |
| [Proxima Fusion](https://www.proximafusion.com/) | Stellarator fusion | Series B, €2.4B valuation (2026) | [FinSMEs](https://www.finsmes.com/2026/07/proxima-fusion-raises-e411m-at-e2-4-billion-valuation.html) · [Max Planck Society](https://www.mpg.de/26861952/proxima-fusion-raises-411-million-euros) · [Wikipedia](https://en.wikipedia.org/wiki/Proxima_Fusion) |
| [Black Semiconductor](https://www.blacksemi.com/) | Graphene photonics | Series A + public IPCEI grant (2024) | [TechCrunch](https://techcrunch.com/2024/06/12/germanys-black-semiconductor-raises-273m-for-graphene-based-chip-tech/) · [Graphene-Info](https://www.graphene-info.com/black-semiconductor-opens-new-headquarters-fabone-production-energy-efficient) |
| [PsiQuantum](https://www.psiquantum.com/) | Photonic quantum computing | Growth round, $7B valuation (Sep 2025) | [The Quantum Insider](https://thequantuminsider.com/2025/09/10/psiquantum-raises-1-billion-to-build-million-qubit-scale-fault-tolerant-quantum-computers/) · [Tribeca ESP analysis](https://tribecaesp.com/2025/09/psi-quantum-9-10/) |

## What this dataset is not

- Not a live feed — no company here is queried at request time.
- Not investment advice — signal, confidence, and verdict fields are illustrative
  scouting judgments for a design case study, not financial recommendations.
- Not exhaustive — 14 companies were chosen to cover a spread of stage, geography, and
  (deliberately) two genuinely disputed public narratives, not to represent the full
  deep-tech landscape.

## Updating this dataset

If a fact here goes stale (a company raises again, is acquired, or a dispute resolves),
update the corresponding entry in `src/data/companies.js` — `signal`, the affected
`fields[].value`, `source.url`, and `retrievedAt` — then update its row above. There is
no automated sync between this file and the data layer; both are edited by hand.
