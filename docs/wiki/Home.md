# JanVayu Wiki जनवायु

Welcome to the JanVayu technical wiki — the comprehensive documentation for India's citizen-led air quality monitoring platform.

**Website:** [janvayu.in](https://www.janvayu.in) · **Repository:** [GitHub](https://github.com/JanVayu/JanVayu) · **Contact:** contribute@janvayu.in

> **Every figure is checked against its source, in two layers.** *Continuously*: the build recomputes every figure the site states from the underlying data and fails on drift, and refuses any claim JanVayu has publicly retracted, in English and in all four translations. *Periodically*: a deeper audit web-verifies each statistic and calculator constant against current primary sources (Lancet Countdown, IQAir, AQLI, State of Global Air, WHO, CPCB, CREA, NASA) and opens a review PR. That deeper audit ran weekly through July 2026 and is not on a schedule now; `scripts/check-factcheck-freshness.py` fails the build if it goes more than four months without running. Later rounds were run by hand on 8 September, 2 October, 25 October and 26 October 2026. Latest findings: [`docs/fact-check-2026-10-26.md`](https://github.com/JanVayu/JanVayu/blob/main/docs/fact-check-2026-10-26.md).

---

## Quick Links

| Page | Description |
|------|-------------|
| [Architecture](https://github.com/JanVayu/JanVayu/blob/main/docs/technical/architecture.md) | System design, data flow, and technical decisions |
| [Netlify Functions](https://github.com/JanVayu/JanVayu/blob/main/docs/technical/netlify-functions.md) | Server-side functions, scheduled tasks, and API endpoints |
| [Data Sources](https://github.com/JanVayu/JanVayu/blob/main/docs/data-sources/overview.md) | Integrated data sources with access details |
| [API Reference](https://github.com/JanVayu/JanVayu/blob/main/docs/api/README.md) | Endpoint documentation for all Netlify Functions |
| [Deployment Guide](https://github.com/JanVayu/JanVayu/blob/main/docs/technical/deployment.md) | How to deploy, configure, and maintain JanVayu |
| [Role-Based Landing Page](Role-Based-Landing-Page) | 12-role audience system with personalized dashboards |
| [Simple Language Mode](Simple-Language-Mode) | Site-wide plain language toggle system |
| [Adding a New Panel](Adding-a-New-Panel) | Step-by-step guide for contributors |
| [Adding a New Role](Adding-a-New-Role) | How to add roles to the role selector |
| [Translation Guide](Translation-Guide) | How to contribute translations |
| [Roadmap](Roadmap) | Feature roadmap and planned releases |

---

## About JanVayu

**JanVayu** (जनवायु — "People's Air") is a citizen-led initiative documenting India's air quality crisis through real-time data, health research, policy tracking, and public testimony.

### What's New (v26.6.x)

**v26.6.246 to 259: two more sources behind the live reading, and CPCB's bulletin every day (27 October to 20 November 2026)**
- The WAQI token left the browser (v26.6.246). The pages reach WAQI through the `waqi-proxy` function, and a reading counts as live only when a station within 30 km has reported in the last 6 hours.
- When no station has reported, the site shows CPCB's own daily bulletin for the city, and failing that an Open-Meteo (CAMS) model estimate. Each is worded as what it is, and neither enters the ranking, the alerts or a share card. This followed 8 November, when WAQI's feeds proved frozen for most cities outside Delhi-NCR and Near me returned a Delhi station for Bengaluru.
- CPCB's bulletin is fetched daily by a GitHub workflow, and `/bulletins/` has a page for every city in it. A second workflow checks each day that what the site calls live agrees with CPCB.
- Alerts, the daily email and the health wording use CPCB's categories on PM2.5 (v26.6.247).
- The Delhi page gained charts of this autumn against the autumns of 2019 to 2025, and `/delhi/diwali-2026/` covers Diwali night and the morning after.
- The home page opens with the reading set out as figures, with a tab naming the source, and on a phone the bar is the wordmark and one Menu control (v26.6.259).

**v26.6.171–175 — Your airshed, 43 years of PM2.5, and the corrections that had not travelled (5–8 Sep 2026)**
- New panel, **"Your airshed, or your town?"**: across 785 districts, **89.2%** of the variance in annual PM2.5 sits *between* states rather than within them. State medians run Delhi 92.7 down to Ladakh 13.9. It states its own limit: a district below its state median is not thereby well governed, and the figure names no cause.
- **43 years of PM2.5 for 783 of 785 districts**, 1980–2022, annual and by season, from LongPMInd (Wang et al., *Earth System Science Data*, 2024; CC BY 4.0). A reconstruction, not a measurement, and deliberately not differenceable against the ~1 km 2024 satellite layer.
- **[हवा का हिसाब / Hawa Ka Hisab](https://hawakahisab.in/) joins the Janhit Partners** — a daily accountability cut on Delhi and NCR air, published by the office of Ajay Maken, MP.
- Two global land-pressure rasters **tested and rejected**: they beat everything on the site on their face, then collapsed to +0.007 incremental R² under state fixed effects.
- **Three corrections that had never travelled.** The "~70% of global PM2.5 deaths" claim JanVayu publicly retracted in July was still live in eleven files, including all four translations; Delhi's superseded 91.6 µg/m³ was in nine; and "India 5th most polluted" was still in the Resources panel. All corrected, and `scripts/check-retracted-claims.py` now fails the build if any of them comes back.
- Also fixed: a monthly air rebuild that had never once run, a dead Reddit feed the health check called healthy, a photo manifest stale since the 24th photograph, and a homepage bulletin that still said August on 8 September.

**v26.6.126–170 — One atlas, seven levels, 983,149 areas (30 Jul – 21 Aug 2026)**
- The separate ward map was folded into the main atlas, which now covers **every administrative level in India** — states, districts, subdistricts, ULBs, wards, panchayats and **villages**, 983,149 areas — each scored on annual and seasonal PM2.5, surface heat, tree, green and built-up cover.
- **A current-year answer.** Every satellite figure is the 2024 annual mean because that is the newest published; a second district-level layer from CAMS reaches 2026, bias-corrected on the shared 2024 (r = 0.910, held-out RMSE 5.76 µg/m³) and never blended into the satellite numbers.
- **Field Testimony 142 → 250 voices** across 107 cities and 14 languages, each stamped with its collection date and mode and attributed exactly as the speaker asked.
- **PM2.5 leads, AQI is the footnote** — a fair criticism from a conference: AQI is unitless, reports only its worst pollutant, and cannot be averaged over a year, while every Indian limit and NCAP target is written in µg/m³ of PM2.5.

**v26.6.58–71 — Multilingual fix, accessibility & a 42%-lighter site (15 Jul 2026)**
- Fixed a crash that had silently disabled the entire 5-language switcher — Hindi, Tamil, Marathi and Bengali now actually apply across the UI. Lazy panels translate on open; the About panel is fully translated as a template.
- Accessibility sweep (WCAG 2.1 AA, axe-verified): form-control labels, underlined prose links, chart alt-text, and theme-aware badge contrast.
- Live rankings expanded 27 → 88 cities. Backend CORS handling consolidated into a shared helper.
- `index.html` shrank from ~1.59 MB to ~0.92 MB by lazy-loading 12 heavy panels and externalising the Games engine and testimony data.

**v26.6.43–47 — Forecast, Fire Tracker, Beyond the Lungs, Open Data API (14 Jul 2026)**
- 5-day PM2.5 forecast (Open-Meteo/CAMS), NASA-FIRMS farm-fire tracker, OpenAQ hyperlocal data, whole-body health section, and a CORS-open public Open Data API at `/api`.

**v26.6.23 — 7 new panels, shareable AQI cards, 12 roles, nav audit (27 May 2026)**
- 4 new panels: Understanding AQI (pollutant breakdown + CPCB vs EPA scales), Shareable AQI Cards (canvas PNG for Instagram/WhatsApp), Exposure Diary (16-activity weighted exposure with cigarette equivalence), enhanced Migration Comparison (side-by-side live AQI + life-years verdict).
- 3 more panels: Data Source Selector (CPCB/WAQI/IQAir/Sensor.Community education + Source Impact Simulator), City Policy Tracker (8-city NCAP dashboard), enhanced Legal Framework (8-region court rulings + citizen recourse guide).
- Citizen/Activist split into two roles (now 12). Women & Air Quality renamed to Women's Health. 17 nav label fixes. 8 grid fixes, 2 table wraps, Rankings table + loading fix, 9 broken Sargam icons replaced.
- Blog post: "The May 26 Overhaul: 21 Fixes in One Day". Updated walkthrough deck (65 slides).

**v26.6.22 — Women & Air Quality panel + historical map overlay (26 May 2026)**
- New "Women & Air Quality" panel: indoor cooking exposure, maternal health, occupational exposure, gender data gap, action items. New "Woman / Caregiver" role.
- Historical data time-slider on map: month/year slider (Jan 2024 → present), color-coded PM2.5 markers for 12 cities.

**v26.6.21 — Auto-update infrastructure (26 May 2026)**
- 7 systems for freshness automation: version single-source script, sitemap auto-gen, feed health monitoring, translation key sync, data-stat system for dashboard numbers, reference data endpoint, Reading List citation files built from the list.
- Version bump now runs on every Netlify deploy. Service worker caches auto-sync. Key stats auto-patch from `stats.json`.

**v26.6.20 — Chatbot accuracy + intent-based nav + feedback UI (26 May 2026)**
- Chatbot station-count accuracy: CPCB reference data for 27 cities with CAAQMS vs manual bifurcation.
- Multi-station AQI range for generic queries (fixes Delhi/Mandir Marg single-station bias).
- Navigation reorganized from data-type to intent-based: new "My Air" tab surfaces personal tools first. Resources cut from 16 → 8 items. All 43 panels preserved.
- Renamed three panels: the neighbourhood panel is now My Neighbourhood, the research library is now the Reading List, and the policy effectiveness panel is now the Policy Tracker.
- Thumbs up/down feedback buttons on chatbot responses.
- City bar expanded from 10 → 33 cities.
- Service worker cache bumped so returning visitors see new features.

**v26.6.11 — `/walkthrough/` guided-tour page featured**
- New public page at [janvayu.in/walkthrough/](https://www.janvayu.in/walkthrough/) embedding the 64-slide JanVayu MMSF Fellows deck via Google Slides iframe.
- PPTX (24 MB) and PDF (13 MB) downloads pulled directly from the live deck.
- Dashboard quick-link card with NEW badge; hero alert extended; footer link under Tools & Action.

**v26.6.10 — Temporal-framing fixes**
- 8 more sentences with the same class of bug as v26.6.9 (action verbs like *"shows"* / *"found"* paired with year-only citations from 2023–2024 papers that are now 5–29 months old). Reframed to "*A 2023 study in X documented…*" so publication vintage is explicit.

**v26.6.9 — Hero alert IQAir 2025 framing fix**
- Hero said *"May 2026: IQAir 2025 confirms Loni…"* — confusing because IQAir 2025 was actually published March 2025 (covering 2024 data), ~14 months old. Reframed to lead with the freshest items (Lancet Countdown launched May 2026, CAQM off-season GRAP 19 May) and explicitly label IQAir's vintage.
- *Correction 2 Oct 2026:* the IQAir 2025 report (Loni 112.5 µg/m³) was published on 24 March 2026 and covers 2025 data; the "March 2025" vintage described above belongs to IQAir's 2024 report.

**v26.6.8 — Final corners**
- `docs/wiki/Home.md` "What's New" rewritten to lead with the v26.6.x ship list; v26.5.x history preserved as "Previous".

**v26.6.7 — Deep sweep**
- Every outbound HTTP request from JanVayu's serverless tier (all 19 Netlify Functions) now reports v26.6 as its User-Agent — combined `scheduled-fetch.mjs`, `instagram-feed.js`, `news-proxy.js`, `community-sensors.mjs`, `waqi-proxy.mjs`, `reddit-feed.js`, `twitter-feed.js` bumps.
- English `docs/user-guide/aqi-dashboard.md` + `health-calculator.md` and three translated copies (Bengali, Marathi, Tamil) updated to **Delhi 91.6 µg/m³ (IQAir 2025)** from `~100 µg/m³`.
- *Update 2 Oct 2026:* 91.6 µg/m³ is the value from IQAir's 2024 report (2024 data), so the "IQAir 2025" label was wrong; it is superseded by **82.2 µg/m³** in the IQAir 2025 report published 24 March 2026.
- ImpactMojo docs confirmed as a separate project (development education, not air quality).

**v26.6.6 — Secondary surface sweep**
- Six per-pollutant SEO pages regenerated; **build-script bug fixed** (`datePublished` was being reset to today's date on every regeneration — now pinned to 2026-04-26 with `dateModified` updating to current date).
- Root service worker cache bumped `janvayu-20260508` → `janvayu-20260520` so returning visitors pick up everything from v26.6.0–v26.6.5.
- Four blog posts realigned to canonical 1.72M / $339.4B figures (lancet-causal-evidence, iqair-2025-india, learning-games "six → now seven", economic-cost World Bank framing clarified).

**v26.6.5 — Complete panel content freshness sweep**
- Every remaining panel template (30+) audited and either refreshed or confirmed evergreen.
- Historical Trends timeline gains 3 May 2026 entries (NCAP deadline elapsed, NGT south-India order, off-season GRAP).
- Legal Framework gains a new "Recent Court & Regulator Action (Apr–May 2026)" card.
- Policy GRAP Stages, Citizen Voices, Industrial Sources, Citizen Action Plan, AQI Forecast, Climate Displacement all gained May-2026 framing.

**v26.6.4 — Top-five panel freshness**
- **Clean Air Wins** gains an "Update — May 2026" card (CAQM off-season GRAP, NGT south-India order, SPCB diesel-generator notices).
- **Budget Tracker** Funding Cliff Alert reframed: 15th FC grants *expired* 31 Mar 2026; 16th FC report expected Oct 2026.
- **Mission Tracker** NCAP card retitled "Deadline Missed" with CREA 23/100 + CSE Apr 2026 37/131 outcomes.
  - *Update 2 Oct 2026:* the CSE 37/131 figure could not be traced to a CSE document. CREA's 2026 progress report gives 23 of 100 cities meeting the 40% target and 51 meeting the first target.
- **Children's Health**, **Political Accountability** also refreshed.

**v26.6.3 — Back-to-home button visibility patch**
- Solid accent-green background + white house icon (was light-on-accent and easy to miss). 52 px desktop, 48 px mobile. One-time gentle pulse on appearance.

**v26.6.2 — Audit sweep: Resources + stale stats**
- Five fresh May 2026 items in Resources (CREA April snapshot, two NGT orders, CAQM off-season GRAP, DTE/AAD 2026 briefing).
- SEO meta + Twitter Card: "2 million" → "1.72 million (Lancet Countdown 2025)".
- `docs/README.md` in all five languages updated to canonical 1.72M / $339.4B / 91.6 µg/m³ figures.
- "Latest Research 2025" card relabelled "Recent Peer-Reviewed Findings (2024–2025)".
- Headless click-through of all 43 panels — zero uncaught JS exceptions.

**v26.6.1 — Back-to-home floating button**
- Small arrow button bottom-left (mirror of the search FAB) — returns to dashboard hero from any panel.
- `data-i18n-attr` extension to `setLanguage()` so icon-only buttons can be translated without touching innerHTML.

**v26.6.0 — Vayu Junction (7th learning game)**
- Word-grouping puzzle inspired by BBC's *Only Connect*, NYT *Connections*, and the *Torchlight* climate puzzle at Times of Climate Change.
- Four original India-AQ puzzles ship at launch: Basics, Sources/Seasons/Protection, Names & Numbers, Devious.
- 16 tiles on a 4×4 grid, four hidden groups of four, four strikes, auto-detects "one-off" near-misses.
- Ask JanVayu verified end-to-end in all five UI languages (EN/HI/TA/BN/MR).
- Roadmap restructured: Phase 5.7 returned to numeric order; duplicate Phase 6 renamed; new Phase 5.9.

### Previous (v26.5.x — May 2026)

**v26.5.6 — Performance + accessibility hardening**
- **Lazy-loaded Chart.js + Leaflet** behind `window.ensureChartJs()` and `window.ensureLeaflet()` — ~120 KB off first paint for sessions that don't open Trends/Map; dashboard mini-charts pre-warmed in `requestIdleCallback`.
- **Chart canvas accessibility** — every `<canvas>` now has `role="img"` and a meaningful `aria-label` so screen readers can describe each chart.
- **Subresource Integrity (SRI)** hashes pinned for the three lazy-loaded CDN scripts so a CDN compromise can't inject untrusted code.

**v26.5.4–5 — CI quality + mobile first pass**
- **CI now reports on every PR**: Lighthouse, axe-core (WCAG 2 AA), html-validate, ESLint, lychee broken-link audit, i18n coverage % — all advisory, all in the PR step summary.
- **Strict weekly link audit** opens a tracking issue if anything dies.
- **Mobile responsiveness first pass** — `.btn` ≥44 px on small screens (WCAG 2.5.5), long URLs wrap with `overflow-wrap: anywhere`, Air Tambola ticket horizontal-scrolls cleanly on 360 px Galaxy.
- **Performance roadmap** documented at `docs/technical/performance-roadmap.md`.

**v26.5.0–3 — Learning Games + freshness sweep**
- **Six-game Learning Games panel** at `/#games` — India-context Air Quality Jeopardy with INR ₹1,000–₹5,000 tiles, PM Quick-Quiz (10 Q), Source Matcher, Clean Air Snakes & Ladders (inspired by Moksha Patam), Jodi Match (memory cards), and Air Tambola (Indian housie). All original questions sourced from Lancet Countdown 2025, IQAir 2025, CEEW 2024, NCAP records, and Indian Supreme Court orders.
- **"Did You Know" facts strip** on the dashboard: six India-specific sourced fact cards directly under the anomaly banner. Retired in September 2026 (#383).
- **April–May 2026 Voices block** at `/#voices` — six fresh curated cards (Lancet Countdown launch, Loni residents post-IQAir, Soumya Swaminathan at Be Cool, Supreme Court four-week deadline, Bhavreen Kandhari / Warrior Moms, CSE NCAP review).
- **April–May 2026 Research Updates** featured card group at `/#resources`.
- **Hero refresh** — May 2026 alert with the canonical Lancet Countdown 2025 1.72M figure.
- **Multilingual docs** — Hindi, Bengali, Marathi `data-sources/health-data.md` brought to full parity with English.
- **Embed widget hardening** — WAQI token moved to a Netlify Function proxy.

### Previous (v26.4.x — April 2026)

- **Workshops panel** at `/#workshops` — request forms for UrbanEmissions / Dr. Sarath Guttikunda sessions and free JanVayu walkthroughs.
- **Cigarette-equivalence card**, **disease-risk badges**, and **solution-recommendation card** on the dashboard.
- **City Rankings panel** with Live / Past 7 days / Past 30 days tabs.
- **Hourly 24-hr scrubbable PM2.5 chart** in Trends; **year-over-year city comparison** in Compare.
- **Six per-pollutant SEO pages** at `/pm25`, `/pm10`, `/co`, `/no2`, `/so2`, `/o3`.
- **Embeddable widgets** at `/embed/aqi/` and `/embed/rankings/`.
- **Root PWA** (manifest.json + sw.js) with install banner.
- **Sensor.Community integration** in the My Neighbourhood panel — free community sensors blended with CPCB/WAQI data.
- **Heatmap layer** on the Live Map.
- **Programme attribution updated** to "AirQuality for Janhit by MMSF Fellows, AIPC".

### Earlier (v25.4.0 — April 2026)

- **Blog** — Docsify-powered blog at [janvayu.in/blog](https://www.janvayu.in/blog).
- **Reading List bibliography**: the Reading List's studies as [BibTeX](https://www.janvayu.in/downloads/janvayu-reading-list.bib) or [RIS](https://www.janvayu.in/downloads/janvayu-reading-list.ris), built from the list itself.
- **IQAir 2025 data** rolled in (Loni #1 globally; only 14% of cities meet WHO guideline).
- **Lancet Planetary Health** causal PM2.5 mortality studies and **Science Advances** inequality study added to the library.

### Earliest (v25.3.0 — March 2026)

- **Role-based landing page** — 10 audience roles with personalized dashboards.
- **Simple language mode** — site-wide plain-language toggle.
- **Glossary overlay** — Ctrl+K shortcut with 22+ terms.
- **Intro tour** — guided walkthrough for first-time visitors.
- **40 content panels** — Health calculator, policy tracker, budget tracker, legal framework, citizen action plans, and more.

### Core Principles

- **Evidence-based** — all data sourced from verified, public sources
- **Disclosed origins** — grew out of an AIPC campaign and was built under its fellowship programme; endorses no party
- **Accessible** — designed for India's diverse users, languages, and devices
- **Transparent** — open source, open data, open methodology
- **Persistent** — creating a permanent public record of the crisis

### Key Stats (re-checked 2 Oct 2026)

- **1.84 million** Indian anthropogenic PM2.5 deaths in 2023 (Lancet Countdown 2026), a quarter of the global total; China's toll in the same data is 2.34 million
- **3.5 years** average life expectancy lost to PM2.5; about **5 years** in the Northern Plains on average, up to **8.2** in Delhi-NCR (AQLI 2025)
- **About $517 billion** economic cost (13.5% of GDP, 2023, Lancet Countdown 2026)
- **Loni, India** is the world's most polluted city at 112.5 µg/m³ (IQAir 2025)
- **48.9 µg/m³** India average PM2.5 — nearly 10 times the WHO 2021 guideline of 5 µg/m³
- **64%** of funds utilised under NCAP and the 15th Finance Commission were spent on road dust mitigation (CSE analysis, data as of 3 May 2024); CREA's 2026 progress report puts road dust at 68% and finds 51 of 100 cities met the first target
- **8.6%** all-cause mortality rise per +10 µg/m³ — Jaganathan et al. 2024, *Lancet Planetary Health*
- 160 cities monitored in real time (157 Indian, plus Beijing, London and Singapore), plus Sensor.Community community sensors (the count varies)
- 60 destinations in 8 groups in the site's Index
- 5 languages (EN, HI, TA, MR, BN)

---

**जनवायु — क्योंकि हवा सबकी है।**
