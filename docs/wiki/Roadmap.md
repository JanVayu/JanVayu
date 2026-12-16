# JanVayu Roadmap

Track progress on [GitHub Issues](https://github.com/JanVayu/JanVayu/issues) and the [Roadmap Issue (#34)](https://github.com/JanVayu/JanVayu/issues/34).

---

## Phase 5.35: Two more sources behind the live reading (completed, v26.6.246 to 259)

Until 8 November 2026 the site had one source of live air, WAQI. That day its feeds proved frozen for most Indian cities outside Delhi-NCR, and its lookup by coordinates was returning Delhi stations for cities as far away as Bengaluru. The site had nothing to fall back on.

- [x] The WAQI token is on the server, and the browser reaches WAQI only through `waqi-proxy` (v26.6.246, 27 October).
- [x] Alerts, the daily email and the health wording use CPCB's categories on PM2.5 (v26.6.247, 29 October).
- [x] A station is accepted only within 30 km and 6 hours (`netlify/functions/lib/waqi-station.mjs`, 8 November).
- [x] CPCB's daily bulletin and an Open-Meteo (CAMS) model estimate stand behind the live reading, each worded as what it is and neither called live (`js/air-sources.js`, 8 November).
- [x] A daily check that live readings agree with CPCB's bulletin (`live-audit.yml`, 8 November). From 20 November it compares a city only when its bulletin is dated today or yesterday.
- [x] CPCB's bulletin is fetched daily on a GitHub runner (27 October). The fetch that stalled from 13 to 16 November was fixed and 18 April corrected (17 November), and the job's pull requests merge once their checks pass (20 November).
- [x] A page for every city in the bulletin, at `/bulletins/` (17 November).
- [x] Delhi season charts (6 November) and the Delhi after Diwali 2026 page (9 November).
- [x] The home page opens with the reading as figures, with a tab naming the source, and the bar is one Menu control on a phone (v26.6.259, 20 November).

## Phase 5.34: October upkeep (✅ Completed — v26.6.235)

The season that decides how much of the year's attention this site gets starts in October, and the homepage bulletin still said September.

- [x] **The homepage bulletin is October's, from sources read this week** — IMD's 21 September start to the retreat from Punjab and Haryana, the rainfall deficits there, and CAQM's revised GRAP of 28 September. A Punjab fire count and the "48 actions" figure were left out because neither could be traced to a named agency or order.
- [x] **The correction the changelog was carrying alone** — a post on the five pollutant pages that printed random numbers for 149 days, and on the six functions that served a sub-index as a concentration.
- [x] **`check-no-random-data.py`** — any `Math.random()` outside `games.js` needs a written reason beside it. Proved by restoring the original formula.
- [x] **Issue #343's six `/about` errors were one bug in the generator.** Fixed there, pages regenerated.
- [x] **Two npm packages brought current**, and the README and `scripts/README.md` brought current: the first described a release 80 versions back.
- [x] **A fact-check round** — `docs/fact-check-2026-10-02.md`, the first since 8 September. `check-factcheck-freshness.py` allows 120 days, looser than the weekly cadence the routines are meant to keep; scheduled routines stop when credits run out, so a person has to notice a lapse.
- [x] **The state-wise court rulings in `legal.html`**: each traced to an order or removed (see the report).
- [ ] **The flagged items in that report that remain**: the per-city NCAP rupee rows in `budget.html`, the unsourced diary multipliers and city annual values in `app.js`, and the source-apportionment tables in the assistant's prompt. The transport multipliers and the school-closure scale mismatch are fixed.
- [ ] **Lancet Countdown 2026.** The homepage cites the 2025 edition (October 2025). The 2026 global report launches on 28 October 2026; re-check after that date. On 21 November 2026 this was still open: no page and no changelog entry mentions the 2026 edition.
- [x] **Dependabot for npm**, monthly and grouped; it had covered GitHub Actions only.
- [ ] **The demo fallback's ±5% jitter** in `app.js` is labelled "(Fallback)" and `live: false`, but it makes static demo values look like fresh readings. Decide whether to keep it.
- [x] **The EPA breakpoint table** — WAQI's own scale page still publishes the 2016 table (151 to 200 is 55.5 to 150.4), which is what the conversion code uses, so the conversion is right for WAQI. The AQI explainer uses the 2024 EPA table and says so. Original note: The site's sub-index conversion uses the band 55.5 to 150.4 µg/m³ for AQI 151 to 200. EPA revised its PM2.5 breakpoints effective 6 May 2024, and the band for AQI 151 to 200 is now 55.5 to 125.4 ([EPA fact sheet](https://www.epa.gov/system/files/documents/2024-02/pm-naaqs-air-quality-index-fact-sheet.pdf)). Whether WAQI applies the old or the new table is not established here; until it is, the "about 73 µg/m³" in the correction post is a figure on the site's own table, not a settled one.

## Phase 5.33: One design system, not nineteen (✅ Completed — v26.6.232)

Phase 5.31 was about appearance that lived where no stylesheet could reach it — 2,860 inline `style=` attributes. This is the same problem one level up: appearance that lived in **eighteen private copies of the stylesheet**, one per page.

`index.html` was the only document on the site that loaded `styles.css`. Every other page carried an inline `<style>` block redefining the same token names with fixed light-theme literals. So a token change reached one page, and none of the others followed the theme control — the ones that had a dark mode keyed it on `prefers-color-scheme` and followed the operating system instead. Choosing light on janvayu.in with a dark desktop left half the site dark. **Nothing failed while that was true**, which is the whole reason it lasted: each page rendered, and rendered plausibly, on its own terms.

- [x] **All 19 standalone documents load `styles.css`** — the six generated pollutant pages, `downloads`, `status`, `docs`, `blog`, `ask`, `try`, `TerraStudioCollab`, the three walkthrough pages and the two embeds. `js/chrome.js` is new and owns the theme preference plus a cut-down bar for the pages that can take one.
- [x] **The theme is persisted at all** *(it was not)* — `toggleTheme()` set an attribute and the choice died on the next navigation. Survivable with one toggle; not with nineteen. Stored under `janvayu-theme`, applied before first paint on every page. The docs and blog each kept a separate preference under `docsify-dark-mode` behind a floating emoji button; both defer to the shared key now, carrying an existing choice over once.
- [x] **Two pages keep their own chrome, deliberately** — `ask/` is a `100dvh` chat app where a sticky bar would push the composer off-screen. `walkthrough/deck.html` keeps a **fixed** palette named `--dk-*`: its four slides carry about 110 hand-drawn SVG fills where the colour is the meaning, and letting the slide surface follow the theme put every diagram label on `#1c1c1a` at 1.15:1. A slide is paper.
- [x] **`check-design-system.py`** — a page must load the stylesheet and must not pin a themed token to one side. Aliasing passes, a literal fails, and `index.html`'s critical-CSS block passes because it declares both themes.
- [x] **The contrast gate covers every page** — it swept the homepage and its 58 panels and nothing else, because they were the only pages on these tokens. It now sweeps all eighteen others in both themes and found **111 failures on its first run**: 87 caused by this change and 24 that pre-dated it, including the walkthrough slide numbers at 1.55:1 and a footer line at 3.55:1 on a green band no theme ever touched.

**Three defects found in the path of the work, none of them cosmetic.**

- [x] **The pollutant pages were inventing their data** — for every pollutant except PM2.5 the "live levels" table printed `Math.round(aqi * (Math.random() * 0.2 + 0.5))` under a heading carrying a real unit. Five of the six published pages showed fabricated concentrations, and two loads of the same page disagreed. There was no better field to read: the rankings feed carried no NO₂, SO₂, O₃ or CO figure at all. It now returns each pollutant's US-EPA sub-index and the page names it as a sub-index, converting only PM2.5 and PM10, which have published breakpoint tables.
- [x] **Six functions served a sub-index as a concentration** — `app.js` has known since it was written that `iaqi.<pollutant>.v` is unitless, and carries the tables; `rankings`, `air-query`, `health-advisory`, `daily-digest`, `accountability-brief` and `anomaly-check` never got the conversion. **`air-query` is the one that mattered**: its reply says, in words, "PM2.5 *n* µg/m³ (*n*/5× the WHO guideline)". At a sub-index of 160 a reader asking Ask JanVayu whether it was safe to go out was told 160 µg/m³ and 32× the guideline. It is 73 and about 15×. Now `netlify/functions/lib/iaqi.mjs`.
- [x] **A stamped asset changed without the version moving** *(v26.6.231, fixed in 232)* — `sw.js` serves same-origin assets cache-first with no revalidation and keys its cache on the version, and Netlify's build runs `bump-version.mjs` with no argument, which syncs rather than increments. The origin served the fixed `app.js` to every new visitor and to curl while returning visitors kept one whose theme toggle threw and which had no `#index` route. Guard: `check-asset-freshness.py`. `check-asset-stamps.py` proves the URLs agree with each other, which is necessary and not sufficient.

**What this phase is really about**, and the reason it is worth writing down: every one of these was a value written where it could not know its context — a hex in a `style=` attribute, a token pinned to one theme, a file changed under a URL that did not change. None of them errored. Each needed a check that could see across files, because no single file was wrong.

## Phase 5.29: The government's own bulletin, made readable (✅ Completed — v26.6.199–202)

CPCB has published a daily AQI bulletin as a PDF since 1 May 2015. It was public the whole time and unusable as a series, which is a particular kind of non-availability: nobody can say the data is being withheld, and nobody can read it either.

- [x] **`data/aqi-bulletins.json`: 297 cities, 2015 to 2026, 507,334 city-days** *(v26.6.200, extended v26.6.202)* — days in each official AQI category, per city per year, on the Accountability panel. 2015–2025 is UrbanEmissions.info's extraction of the same PDFs, credited on the panel; 2026 is our own parse. On three 2025 dates checked city by city the two agree on the AQI **and** the station count for all 671 city-days they share.
- [x] **The monitor count sits beside every figure** — a city-year whose median reporting station count is below 3 is marked thin, because an AQI from one or two monitors is a reading from one place with a city's name on it. In CPCB's own 2024 bulletin, **204 of 264 cities had a citywide figure from a median of exactly one monitor.**
- [x] **No trend line, and the build refuses to admit one** *(v26.6.200)* — reporting grew from 10 cities to 236 and the stations under each city grew with it; the 10 present throughout went from a median of 1 station to 6. A fall in Poor-or-worse days cannot be separated from a change in what was doing the measuring. The refusal is now derived prose with a phrase-level check, after a first version passed a drifted panel size.
- [x] **A false claim caught by making the prose derived** *(v26.6.200)* — "Delhi, the only city never thin" was on four pages and was wrong. The fix was not editing four pages; it was computing the sentence from the data so the fifth page cannot be written by hand.
- [x] **The parser dropped one city on the 21st of every month** *(v26.6.201)* — the page header `Air Quality Index on Jan 21 , 2026` carries a bare day-of-month that collided with the row serial. It bit on all eight 21sts of 2026 **and on the 2025-11-15 date the parser was validated against**, where 249 rows agreed with an independent extraction and the true count was 250. Guard: `check-bulletin-parser.py`, synthetic bulletins across every day-of-month × page-break combination, which fails on days 1, 11 and 21 against the pre-fix parser.
- [x] **Writing a fault down is not reporting it** *(v26.6.201)* — all eight damaged files already carried `serial_gaps: [21]`, and the backfill closed with `259 fetched, 0 failed`. It now names the affected days and returns non-zero.
- [x] **Part years marked where the number is** *(v26.6.202)* — 136 Poor-or-worse days of 235 in 2015 against 157 of 366 in 2024 reads as a rise and is a fall. The first rule for it called 2025 partial because CPCB published nothing on 1 January, and would have shipped a false warning over 79,356 city-days.

## Phase 5.30: Saying where we are not the best answer (✅ Completed — v26.6.203–205)

- [x] **A comparison against every other Indian air-quality source** *(v26.6.203)* — ten columns, including what the others do better. Published at `/blog/#/posts/2026-09-17-what-we-do-that-others-do-not`.
- [x] **A correction published against ourselves in the same post** — the table gave every column but ours a flat *no* on weather-normalised air quality. [Hawa Ka Hisab](https://hawakahisab.in), published by the office of Ajay Maken, MP (Rajya Sabha), has done it daily for Delhi since 19 July 2026 with its method set out in full, and reconstructs Delhi's air back to 1980. **The site was already cited in our own assistant** as a check on our 1980–2022 reconstruction; we knew it as a history and never looked at what else it published.
- [x] **Ask JanVayu learns where to send people instead** *(v26.6.204)* — rule 34: hawakahisab.in for Delhi and for anything current, OpenAQ for raw station data, CREA for NCAP analysis, CPCB's portal for the official record, the sensor networks for street level. It discloses that Hawa Ka Hisab is published by a serving opposition MP because that site says so itself, and it may never claim JanVayu is the only source of something without naming what it checked.
- [x] **`docs/data-sources/crea-measurements.md`, and a decision not to splice** *(v26.6.204)* — CREA's API is open, current, and shares XKDR's station namespace, which makes it the obvious way past the 1 September 2025 cliff. It serves only an outlier-filtered series, so it is systematically lower and never higher. On Hyderabad that shift is **−0.98 µg/m³, 192% of the city's entire annual trend**, in the direction of improvement. Joining at the cliff would manufacture improvement precisely where the real trend is smallest. The alternative, rebuilding the whole series on CREA alone with XKDR as cross-check, is written down and not started.
- [x] **The About panel stopped advertising a release from seventy-eight versions ago** *(v26.6.204)* — guard: `check-about-currency.py`, tolerance 12 patch releases, loose on purpose because a guard that fires on every version bump gets switched off.
- [x] **A neutral ramp under the semantic tokens** *(v26.6.205)* — `--w-0`…`--w-900` and `--d-950`…`--d-50`, 29 tokens repointed, every value a hex already in the file. Verified pixel-identical, with a control run proving the one panel that differed does so between two runs of the *same* code.

## Phase 5.31: The visual pass (🚧 In progress)

The obstacle was never taste. It was that most of the site's appearance lived in **2,860 inline `style=` attributes**, where no stylesheet can reach it.

- [x] **989 of them migrated into 37 `.jv-*` classes** across `index.html` and sixteen panels. `display` is deliberately excluded, because JS writes it back. Verified by a control run: the residual pixel differences occur between two runs of the same code.
- [x] **Depth becomes an edge, not a blur** — `--edge`, `--edge-accent`, and `--shadow-card: 0 1px 0 0 var(--edge)`. Cards sit on the page instead of floating above it. Blurred shadows are kept only for things that genuinely float.
- [x] **The role picker** — three across instead of four, left-aligned, the icon in a tinted tile, hover as a border and a wash rather than a lift, and the logo's green glow removed. All twelve roles fit one screen at 1280×1000. It was the first screen every visitor met when this was written; since v26.6.215 it is reached from the header switcher instead, and since v26.6.216 the first screen asks what you are breathing.
- [x] **The comparison table stopped being cut off on a laptop** — the prose column is 630px and the table wanted 763px, so 133px sat off-screen at 1440px with only a scrollbar to say so. Tables now break out of the prose column above 700px. Measured: 0px hidden at 1600, 1440, 1280, 1024 and 900.
- [x] **The blog's dark-mode toggle uses a Sargam icon** like the rest of the site, instead of an emoji.
- [x] **The homepage diagram is generated, not drawn** — see Phase 5.32.
- [ ] **The remaining 1,871 inline styles.** Not urgent; the ones that carried the visual language are done.
- [x] **The eighteen pages that were never on the stylesheet at all** — see Phase 5.33. This phase counted inline `style=` attributes inside `index.html` and never asked whether the other pages were reading `styles.css` in the first place. They were not.

## Phase 5.32: A diagram that could not go stale (✅ Completed)

"How JanVayu works" is the first thing a visitor reads that explains where the numbers come from. Every figure on it was right, and `check-site-figures.py` was holding them right, so nothing looked wrong. What had drifted was the **inventory**: it named five live feeds and four satellite sources, and neither of the two largest bodies of work on the site. A check cannot catch that, because a missing source is not a wrong number.

- [x] **`scripts/build-how-it-works.py`** lays both orientations out arithmetically from a content list and writes them into all three places the drawing appears — the wide and tall copies in `index.html` and the slide deck's copy in `walkthrough/deck.html`, which had been silently diverging.
- [x] **Every figure is read from the repo at build time** — the live city count from `CITIES` in `app.js`, the boundary counts from `data/tiles/_levels.json`, the bulletin from `data/aqi-bulletins.json`, the de-weathered panel from `data/deweathered-national.json`.
- [x] **Two sources added**: CPCB's daily bulletins and the XKDR station record, under a new block that says what they are for — what the models get checked against. **Two outputs added**: the eleven-year category-days series and the 44-city de-weathered trends.
- [x] **Guard in `ci.yml`**, broken and re-proved.
- [x] **A walkthrough slide for the bulletin**, with the trend refusal and the part-year rule in the presenter note, since those are what someone will be asked about.

- [x] **A surface for the instrument record** *(v26.6.193)* — `station-observed.json` had been data with no UI since v26.6.184. Now a section of the Data Source Selector, under the satellite card it checks: a scatter of all 276 paired stations against the satellite figure for their district, r 0.834, with the 1:1 line drawn and the disclosure that neither number corrects the other.
- [x] **The de-weathering panel covers 44 cities** *(v26.6.193)* — a city selector over `deweathered-national.json`, whole years 2018–2024. **The Delhi-NCR run stays on the page**: it carries 95% intervals and a placebo test that the national file does not, and swapping it out would have traded rigour for coverage silently.
- [x] **A unit that rendered as milligrams** *(v26.6.193)* — `text-transform: uppercase` maps U+00B5 to Greek capital Mu, so `µg/m³` reads as `ΜG/M³`. Two live instances, one of them in the AQI explainer's own breakpoint table. Guard: `check-uppercase-units.py`.
- [x] **Why the retraction register missed `23/96`** *(v26.6.193)* — the claim was retracted correctly on 8 September; the pattern required the word "of" and the file used a slash. A retraction only removes a claim in the shapes somebody thought to write down.

## Phase 5.27: The new layers reach the surfaces people actually use (✅ Completed — v26.6.191)

Two layers shipped in Phase 5.26 as data and a blog post. Neither had reached the assistant or the FAQ, which is where most people ask.

- [x] **Ask JanVayu knows about both** *(v26.6.191)* — the instrument record joins `METHODOLOGY_REFERENCE` as section 6, including the coverage cliff so the assistant will never offer a 2025 national figure. A new gated rule 19 carries the de-weathering result, unlocked by a widened `isTrendQuery` rather than a second detector, with a smoke test asserting it fires on seven trend questions and none of six controls. Also fixed two different rules both numbered 31.
- [x] **Two new FAQ entries** — "Are these real measurements, or models?" and "Is my city's air actually getting better?"
- [x] **The FAQ was over-promising, and the guard could not see it** — it said "fact-checked weekly" twice and linked a July log. `check-factcheck-freshness.py` exists to stop exactly that, and reported PASS throughout, because `panels/faq.html` was not in its `CLAIM_PAGES`. The list was the gap, not the check. Fixed and added.
- [x] **The four workshops are Markdown files** — `workshops/{know-your-ward,rti-clinic,walkthrough,educators}.md`, linked from each session card and served at `/workshops/`. Our calendar was the bottleneck, not the material, so the material is now anyone's. Three marks (`#`, `#[quiz]`, `- [x]`) make them importable into [Workshopy](https://workshopy.io); nothing depends on it, because a text file is not a hostage. CC BY-NC-SA 4.0.
- [x] **`scripts/check-workshop-decks.py`** — catches a `deck` path with no file, a drifted README table, and a quiz question with no `- [x]`, which imports cleanly, renders normally and can never be answered correctly. Each confirmed by breaking it on purpose.
- [x] **Blog post and diagram** — "The Workshop Is a File Now", with `workshop-decks` wide and tall, verified by rendering both in Chromium.

**Follow-ups opened by this phase:** the RTI Clinic deck assumes the RTI Assistant's templates stay as they are, and nothing ties the two together yet; and the two hour-long decks would fit a free 45-minute session if split into six files rather than four, which is a question for whoever runs one first.

## Phase 5.26: Measured air at last, and the wind separated from the policy (✅ Completed — v26.6.184–186)

- [x] **An observed station layer, beside the modelled ones** *(v26.6.184)* — JanVayu’s air layers are chosen because they reach where monitors do not: SatPM2.5 V6GL03 gives every village a 2024 annual figure, CAMS carries it to the current year, LongPMInd reaches back to 1980, and all three are calibrated against ground measurements. What the site did not hold was the instrument record itself, which is what lets you check them. The [India Air Quality Database](https://airquality.xkdr.org) (XKDR Forum, CC BY 4.0) closes that: 196.5M hourly readings, 558 stations, 15 pollutants. `scripts/build-station-observed.py` → `data/station-observed.json`.
- [x] **And it validates the map we lead with** — for 2024, 534 stations reported PM2.5, **284 cleared twelve complete months** at 75% of hours each, 276 paired to a district. Observed **53.8** against satellite **51.9** µg/m³, **r = 0.834**, RMSE 14.3. The satellite layer reads about 2 µg/m³ lower, which is the direction it should: a district mean averages an urban monitor with the countryside around it. Agreement in pattern, and the metadata says so, because the tempting misreading is that one number corrects the other.
- [x] **Nearly half the network cannot produce a defensible annual mean** — 250 of 534 stations fail the twelve-month test. The count is kept rather than engineered away by loosening the filter.
- [x] **The coverage claim, corrected the day after we made it** *(v26.6.185)* — the archive reports "January 2009 to March 2026" and that is badly misleading. CPCB's feed stops **1 September 2025**, with a hole across January–March 2025; the six months after are two US Embassy monitors. Applying the completeness rule to 2025 leaves one station out of 334. A maximum date is not a coverage claim, and nothing we checked would have caught it.
- [x] **"Was it policy, or was it the wind?" for 44 cities** *(v26.6.186)* — `build-deweathered.py` answered that for Delhi-NCR over 2018–2022 on OpenAQ. `scripts/build-deweathered-national.py` runs the same method (Grange et al. 2018) over CPCB's own hourly record for **44 cities, 2018–2024**. **33 are improving once weather is removed; 11 are not.** Steepest falls are in UP and the western NCR: Meerut −14.63, Varanasi −14.19, Lucknow −13.98 µg/m³/yr. Rising: Chandigarh +3.07, Gwalior +2.37, Chandrapur +2.36, Mumbai +0.80. Delhi −1.78 normalised against −1.75 raw. Held-out R² 0.52–0.91, median 0.81.
- [x] **Normalisation mostly confirms the raw number, and where it does not, it is kinder** — only 6 of 44 cities shift by ≥1 µg/m³/yr, and in five the raw figure was *understating* the improvement. The intuitive fear is a city claiming credit the wind earned; on this record that is rare, and the raw number is usually the more pessimistic one.
- [x] **Meteorology in IST, wind as a vector** — Open-Meteo hourly at each city's station centroid, `timezone=Asia/Kolkata`, because XKDR's `collected_at` is a naive IST stamp and a UTC series would be misaligned by 5½ hours. Wind averaged as u and v separately: averaging compass degrees across the 360/0 boundary is meaningless.

**Follow-ups opened by this phase:** ~~migrate the Delhi deweathering panel in `app.js` from `deweathered.json` to the national file~~ *(done, v26.6.193 — and the Delhi run is kept beside it, because it has the confidence intervals the national file does not)*; ~~a renderer for `station-observed.json`, which currently ships as data with no surface~~ *(done, v26.6.193, in the Data Source Selector)*; and whether to tell XKDR their CPCB ingestion has stalled.

## Phase 5.25: A history to compare against, and the corrections that had never travelled (✅ Completed — v26.6.172–175)

- [x] **43 years of PM2.5, for 783 of 785 districts** — annual and the same four seasons as the existing seasonal layer, 1980 to 2022, from [LongPMInd](https://doi.org/10.5194/essd-16-3565-2024) (Wang et al., *Earth System Science Data* 16, 3565–3577, 2024; CC BY 4.0): LightGBM over CPCB ground data, satellite AOD, MERRA-2 and ERA5 on a ~10 km grid, held-out-year R² 0.66. 872 KB, charted in the airshed panel by year and by season.

  Three constraints travel in the data rather than in whoever renders it. It is a **reconstruction** — India had almost no continuous monitoring before the 2010s. It is **not differenceable** against the 2024 satellite layer, which is a different product at ~1 km: trend and shape from here, level from there. And districts smaller than one cell take their centroid cell, which is why East and North East Delhi are in it at all; only Daman and Lakshadweep remain out, their centroids falling over water.

  It validates against a number nobody here computed: Hawa Ka Hisab publishes Delhi near 53 µg/m³ for the 1980s and a plateau near 86; this pipeline, zonal-averaging the same source over district polygons instead of their spatial definition, gives **50.9** and **91.6**.

- [x] **[हवा का हिसाब / Hawa Ka Hisab](https://hawakahisab.in/) joins the Janhit Partners** — a daily accountability cut on Delhi and NCR air, published by the office of Ajay Maken, MP (Rajya Sabha), on CPCB data compiled by CREA. The entry names the publisher rather than eliding it.

- [x] **Three corrections that had never travelled.** JanVayu retracted the "~70% of global PM2.5 deaths" claim publicly in July 2026, in a post about fact-checking itself. On 8 September it was still live in **eleven** files: the English docs front page, the wiki home, the canonical `docs/data-sources/health-data.md` that the rest of the site cites, and the Hindi, Bengali, Marathi and Tamil translations of all of them. Delhi's superseded **91.6 µg/m³** was in nine files seven weeks after the 20 July fact-check moved it to 82.2, and "India 5th most polluted" was still in the Resources panel.

  The correction had reached every surface anyone looks at and none of the surfaces they do not. `scripts/check-retracted-claims.py` now fails the build if a retracted claim reappears anywhere outside the dated records that document the retraction, and it reads the translated docs by numeral so a claim cannot hide in a script nobody on the team reads.

- [x] **The assistant, the decks and the wiki caught up.** Ask JanVayu gained the history and the airshed finding as rule 31, with three new eval cases: that it calls the pre-2010s figures a reconstruction, that it refuses to difference the two layers, and that it will not turn the airshed split into a verdict on a local government. The full walkthrough gained a slide (37 → 38, exports regenerated) and the wiki's "What's New" was 100 versions and two months behind.

- [x] **De-weathering** *(done — v26.6.178)* — JanVayu led with annual means partly to sidestep weather, which was honest and was also a limit we stated in public: we could not say whether a city improved because of policy or because of the wind. Closed for Delhi-NCR, for the one window where the station record is continuous.

  **Method:** random forest over wind speed, the two wind vector components, temperature and relative humidity, plus trend, season, day of week and station; normalised by resampling the meteorology while holding time and station fixed (Grange et al. 2018, *Atmos. Chem. Phys.* 18, 6223–6239). Lagged pollutant values are deliberately excluded: feeding yesterday's PM2.5 into a model meant to isolate emissions launders the answer through the target. PM2.5 from 10 CPCB/DPCC/IMD stations via OpenAQ, 7,346 station-days; meteorology from NOAA's Integrated Surface Database at Delhi Safdarjung and Palam.

  **The finding.** Across September and October, the months present in all five years, the measured figures fall by **5.5 µg/m³ a year**. With weather removed only **1.1** remains, about a fifth. Neither clears its 95% interval, so **no direction is claimed** — most of Delhi's apparent improvement in those months was weather, and what is left is not distinguishable from no change.

  **Two traps, both caught before publication.** The first run compared naive annual means and produced a confident *rising* trend of +4.7 µg/m³/yr. That was an artefact: coverage is severely and unevenly seasonal, 2021 is missing April to August (its cleaner months, so it looked terrible at 137.6) and 2022 is missing November and December (its worst, so it looked clean at 82.2). Everything reported is now restricted to months present in every year. The second: OpenAQ's location endpoint advertises 2016 → 2026 for these stations, which is the union of disjoint sensors and not a coverage claim — there is a ~2.3-year ingest gap from late 2022 to early 2025.

  **Validated by placebo.** Shuffling the PM2.5 values against their dates drops held-out R² from 0.749 to **−0.125**, so the pipeline is not leaking. Meteorology alone predicts daily PM2.5 at R² 0.695, and the adjustment removes 72% of the day-to-day variance. `--check` enforces the placebo score in CI and refuses the file if it rises above 0.05.

---

## Phase 5.24: What the airshed decides, and two datasets that did not survive the control (✅ Completed — v26.6.171)

A reader asked whether the [Biodiversity Intactness](https://source.coop/vizzuality/biodiversity-intactness-100m-v1-1) 100 m raster belongs on the map. Answering it properly produced a negative result, a positive finding nobody was looking for, and three defects found on the way.

- [x] **Both rasters tested, both rejected** — zonal means over all 785 districts against the 2024 annual PM2.5, for Biodiversity Intactness and for [Human Footprint](https://source.coop/vizzuality/hfp-100) from the same publisher. Both beat everything on the site: **BII r = −0.608, HFP r = +0.620**, against built-up +0.411 and tree cover −0.321. They also correlate with **each other at −0.876**, so they are one variable measured twice, and adding BII on top of HFP is worth +0.001 R².

  Then the control. With **state fixed effects**, built-up and tree cover alone reach **R² = 0.900**, and the incremental contribution of either raster collapses to **+0.007** and **+0.008**. At 100 m a human-pressure raster is, for air purposes, a map of where the Indo-Gangetic Plain is. The coefficient is real and it is not evidence. Reproducible in `scripts/analyse-land-pressure-vs-air.py`.

- [x] **The join that nearly published the wrong table** — `district-points.json` and `village-stats.json` both key districts by numeric code, and the codes are different systems. Joining on them matched **518 of 520 districts to the wrong place** (Ahmadabad to Dhule, Anand to Mumbai) and produced a complete, plausible regression with no error at all. What caught it was that the two independently derived district air figures, which should be nearly identical, correlated at 0.56. Rejoined by name and state they correlate at **0.9985**, and the script now asserts that above 0.99 before it will print anything. Third time this year a silent join or fallback has produced confident, wrong, correctly-shaped output.

- [x] **"Your airshed, or your town?"** *(new panel)* — the negative result contains the finding: **89.2% of the variance in district annual PM2.5 lies between states rather than within them**. NCAP sets reduction targets city by city; if most of a city's annual burden arrives from its airshed, a city acting alone can only reach the remainder. Pick any of 785 districts and the panel splits the distance between its air and the national median into region and local deviation. New Delhi: Delhi 53.7 above the national median, New Delhi 1.5 below its own state. State medians run **Delhi 92.7 → Ladakh 13.9**, with 13 states and UTs above India's own limit of 40.

  It states what it will not support: a district below its state median is **not** thereby well governed, and the figure names no cause. Two defects were caught by driving a real browser rather than checking that it rendered: a default district that matched nothing and silently opened on Nicobars, and absolute values printed into an additive sentence.

- [x] **The monthly rebuild that had never run** — the current-year district layer advertises itself as "rebuilt on the 3rd of each month". Its **first** scheduled run, 2026-09-03, died writing its checkpoint into `/tmp/jv-boundaries`, a directory it never creates. It is the only boundary script that reads its input from `data/` rather than from the cache, so it is the only one that can start with no cache at all.

- [x] **A photo manifest stale since the 24th photograph** — `gallery/gallery.json` was hand-written at 24 and never updated as the gallery reached 31. Nothing reads it, which is why nothing broke and what made it dangerous: regenerating the gallery from it would have dropped g25 to g31, and the figure check counts `<figure>` elements in the panel rather than entries there. Now derived from the panel, credit-and-licence enforced, `--check` in CI. Gallery also gains a **32nd photograph** (Sumaira Abdulali, industrial emission near Mumbai, CC BY-SA 4.0).

- [x] **A link audit nobody could read** — red every week since 3 August across five issues carrying identical content, because the exclude list held `/api$` and `/api/` while the link is `/api?dataset=…`, and because the workflow opened a **new** issue every Monday instead of updating one.

**What this phase argues:** the site's discipline has mostly been about not merging timescales and not calling a model a measurement. This adds a third: a correlation strong enough to be worth shipping is exactly the one that needs a geographic control before it ships.

---

## Phase 5.23: Every village in India, and an annual number for each (✅ Completed — v26.6.131–134)

An early-August 2026 batch that takes the maps below the ward and answers the question the live monitor network structurally cannot.

- [x] **All 584,615 village boundaries** — LGD via [indianopenmaps.com](https://indianopenmaps.com) (`scripts/build-villages.mjs`), vendored as one quantized TopoJSON per district (645 files, 150 MB). Villages tile the plane, so TopoJSON's shared arcs cut ~40% versus GeoJSON *and* remove sliver gaps between neighbours. The client is viewport-driven: zoom 9+, only districts whose bbox intersects the view, capped at 14, unloading as they pan.
- [x] **Annual PM2.5 for every village** — SatPM2.5 V6GL03 (ACAG / Washington University: a convolutional neural network over satellite AOD + GEOS-Chem, ~1 km, CC BY 4.0, public AWS Open Data), zonal-averaged per village by `scripts/build-village-pm25.py`. **100% coverage** — the answer the ~565-station live network can never give. Villages are coloured by it, banded on the WHO guideline (5) and India's NAAQS limit (40) and split again above it, because 57% of villages fall between 40 and 60.
- [x] **Two timescales, never merged** — the popup shows the annual satellite figure *and*, separately, the live estimate from the nearest monitor (50 km capped, honest "no monitor close enough" beyond). Discloses that a ~1 km product smooths hyperlocal sources: Byrnihat reads far below its own ground station.
- [x] **Ask JanVayu knows about it** — a village/rural rule with the annual figures, the timescale warning and the smoothing caveat; the ward instruction's "JanVayu doesn't have annual PM2.5" claim corrected to be ward-specific.
- [x] **Walkthrough + blog updated** — a village slide in the long deck (36 → 37) and a line in the short deck, exports regenerated; the ["Every Village in India"](https://www.janvayu.in/blog/#/posts/2026-08-05-every-village-on-the-map) post revised once the annual layer landed.
- [x] **Two bugs found by driving a real browser** — every district got its own `L.canvas()` renderer, and Leaflet canvases don't let clicks fall through, so only the topmost district's villages were clickable; and `.topojson` is an extension Netlify doesn't recognise, so 645 files shipped as uncompressed `application/octet-stream` (1.44 MB instead of ~350 KB brotli'd).

**What this found:** not one of India's 584,615 villages meets the WHO annual guideline of 5 µg/m³, **63.6% (371,938) exceed India's own annual limit of 40**, and the median village sits at 43.7. The median *district* is 41.4 — above India's own standard.

- [x] **Annual per-ward PM2.5** *(v26.6.136)* — the follow-up this phase opened, closed the same day. Every ward carries an annual mean from the same grid, as a new **"Air, yearly"** layer, shaded within each city because a whole city usually sits inside one national band. This gives the heat / green / built-up layers a year-scale partner they never had, makes the ward-vs-built-up scatter like-for-like, and lets Ask JanVayu drop the "we don't have this" caveat.

- [x] **Ward Atlas 39 → 89 cities** *(v26.6.137)* — the second follow-up, also closed the same day. The cap was never air data, which now covers the whole country: it was a hand-written allowlist of 39 cities standing against a source holding **3,675 ULBs and 70,416 ward polygons**. Two batches add **50 cities / 2,850 wards** (now 89 / 6,536), matched by name *and* geography — a candidate ULB only qualifies if its ward centroids sit within 35 km of the city's coordinates, which is what stopped Chhattisgarh's "Durg" being imported as West Bengal's Durgapur. Fixed a source bug that had been silently dropping wards (SBM files one city under several spellings of its own state — Vijayawada imported 1 ward instead of 64), removed the `WARD_FILES` map that let a city be added and still fail silently, and generated the city selector from the data so its counts can't drift.

- [x] **Guwahati, and honest per-city attribution** *(v26.6.138)* — the third follow-up. Guwahati is a city with real winter pollution and no ward map, because Assam is one of the states SBM omits entirely. Its 60 wards (2022 GMC delimitation) come from **OpenCity / Oorvani Foundation via [BharatLas](https://bharatlas.com), ODbL-1.0** — a different upstream under a different licence, so it got its own importer (`scripts/import-bharatlas-wards.mjs`) rather than another row in the SBM allowlist. The atlas is now **90 cities / 6,596 wards**. Since the boundaries no longer share a licence, every ward file records the source it actually came from and the map prints that credit for whichever city is on screen — which meant backfilling the 14 hand-collected cities that had been shipping with no `source` at all. Also extracted the geometry helpers both importers rely on into `scripts/lib/geo.mjs`, after a hand-rolled Douglas–Peucker silently returned zero wards (on a closed ring the first and last point coincide, so a point-to-*line* distance degenerates; the repo's proven implementation measures to the clamped *segment*).

**What we checked and could not use for West Bengal:** OpenStreetMap has only 38 `admin_level` 9/10 relations in the whole state and they are villages, not municipal wards; DataMeet's collection covers 31 cities with Kolkata the only Bengal one. Beyond Kolkata, Bengal's municipal wards do not appear to be openly published at all.

- [x] **All five layers on all 97 cities, and West Bengal after all** *(v26.6.139)* — two things closed together. First, `build-ward-satellite.py` was run for the 51 cities that had been shipping air-only: 51/51 complete, none below the 90% gate, so heat / green cover / built-up now cover every city rather than 39 of them. Second, **West Bengal**, which the previous entry recorded as having no open ward data.

  That claim was wrong, and worth recording honestly. We checked OpenStreetMap (38 `admin_level` 9/10 relations statewide, all villages rather than wards) and DataMeet (31 cities, Kolkata the only Bengal one), found nothing, and published "Bengal's municipal wards are not openly available" in the roadmap, the data doc and a blog post. What we never did was list the other assets in the GitHub release this pipeline already downloads from every run. **`WB_AMRUT_Wards.geojsonl.7z` sits in the same `urban` release as `SBM_Wards.geojsonl.7z`** — 1,633 ward polygons across 52 West Bengal ULBs, from the state's AMRUT GIS master-plan programme.

  Seven cities added (`scripts/import-wb-amrut-wards.mjs`): **Asansol 106, Howrah 50, Durgapur 43, Bidhannagar 42, Kharagpur 35, Bardhaman 35, Haldia 29** — 340 wards, taking the atlas to **97 cities / 6,936 wards**. Two upstream quirks needed handling: the `Name` column is unreliable (Asansol's 106 wards are all filed under the name "Ward No. 65"), so cities are keyed by `ULB_Code` and each is verified against expected coordinates before writing; and a ward can span several rows (Haldia: 58 rows, 29 wards), so rows are dissolved by ward number.

  **What Bengal shows:** Durgapur (63.0 µg/m³ annual mean) and Asansol (60.9) are markedly dirtier than Kolkata (49.1). The industrial belt, not the metro, is the state's worst air — a finding that was invisible while Kolkata was the only Bengal city on the map.

  Siliguri is still out: its AMRUT upload has 4 wards of 47, a partial record rather than a city.

- [x] **142 cities, every capital, and the release we never enumerated** *(v26.6.140)* — the roadmap item written one release earlier ("audit the other releases we already pull from") paid off immediately. The `urban` release we download `SBM_Wards` from also holds **`LivingAtlas_Wards`**: 9,100 wards across 157 towns from the ESRI India Living Atlas, reaching **every state**, including the five Swachh Bharat omits.

  45 cities added (`scripts/import-livingatlas-wards.mjs`), taking the atlas to **142 cities / 9,015 wards**. Deduplication is geographic rather than by name, because the town field spells the same place several ways — "Allahabad" for Prayagraj, "Aurangabad" for Chhatrapati Sambhajinagar, "Ahmadabad", "Vishakhapatanam", "Raurkela" — so a string match would have re-imported cities we already hold under a different name.

  **Every state and UT capital is now on the map.** Seven had never had one: Srinagar (75 wards), Agartala (51), Imphal (28), Shillong (27), Itanagar (20), Aizawl (19), Kohima (19). Plus Madurai (100) and Gurugram (35), both long-standing gaps.

  **What the new cities show:** **Agartala averages 61.3 µg/m³ a year — 2.5× the other Northeast capitals** (Itanagar 23.5, Aizawl 23.9, Kohima 24.0, Shillong 30.2, Imphal 31.3). The Northeast is not one air-quality story, and nobody could see that before. **Gurugram enters at 81.9**, the 4th dirtiest city in the atlas, completing NCR alongside Delhi (93.4), Ghaziabad (92.7) and Faridabad (83.4).

- [x] **All five layers on all 142 cities, and two heat bugs** *(v26.6.140)* — the raster pass was re-run for every city, not just the new ones, because the original 39 were still carrying values from 2023 scenes. Two real defects surfaced:

  **Scene ranking ignored coverage.** Delhi straddles Landsat paths 46 and 47, so no scene contains it; the fallback sorted by cloud alone and picked an 82.8%-coverage scene over a 99.3%-coverage one that was equally clear, leaving 54 wards unmeasured. Ranking now prefers coverage, then cloud. Delhi is 290/290 from a single scene.

  **Gaps were left rather than filled.** Wards without a value after the best scene are now retried against the next-clearest, with contributing dates recorded in `lst_dates`.

  Remaining: **6 of Thiruvananthapuram's 100 wards** have no heat value. This was first reported as residual cloud; it is not. They sit in a Landsat coverage seam — 8 pre-monsoon and 6 full-year scenes each return ~5,500 masked pixels with zero valid data. Mosaicking two paths would fix it.

- [x] **Ask JanVayu reaches the ward and village data it already had** *(v26.6.140)* — two gaps between the data and the chatbot. Rule 17 instructed the model to use each ward's annual satellite mean ("field `p` … USE THAT"), but `buildWardContext` never emitted it, so the model was told to use a number it was never shown. And village air was unreachable entirely — the function shipped only `ward-stats.json`, so rural questions got national averages. Now there is an annual-air block per city with a named ward's own annual mean and city rank, and a **district-level village dataset** (645 districts, 112 KB) built by `scripts/build-village-stats.mjs`. The district is the unit deliberately: a full village name index is ~79 MB, and 15% of India's village names occur in more than one district, so "Rampur" is not an address.

- [x] **One map, every boundary level** *(v26.6.145)* — the ward atlas and the village layer were two screens, so a reader had to know whether their place was a ward or a village to find the right one. A reader pointed this out; it was our data model leaking into the navigation. The live map now carries a single **Boundaries** menu: state → district → block/mandal/tehsil → gram panchayat → village, and city/ULB → ward.

  Six levels ship as **PMTiles** read by HTTP range request — verified Netlify returns 206 with correct `content-range` and no `content-encoding` before committing to it, since edge compression would silently break byte-range addressing. Delhi NCR at ward level: **671 wards across four cities from 109 KB**, against 224 KB for Delhi's 290 alone. Ward coverage goes from 142 cities to **all 70,417**; adds **319,287 gram panchayats** and **6,471 blocks**.

  **Three silent-failure bugs caught in the build**, the same class that has bitten this project repeatedly: all 584,615 villages would have shipped labelled with their *state* (a helpful fallback quietly picked the wrong column, nothing errored); every feature was buffered in memory before writing, echoing an earlier 4.4 GB blowup; and internal tile compression was disabled on a misreading of the CDN rule. The name-column fallback is gone entirely — the build stops and prints the real keys, because mislabelling the country is worse than failing.

  Also fixed the mobile map: the layer controls overlaid the map, wrapped to three rows, collided with the zoom buttons and clipped "Stations" to "ations". Below 700px they now sit above the map on one scrolling row.

- [x] **Heat and land cover go national, on the same map** *(v26.6.148)* — the unified map made the ward panel redundant except for four layers that only existed for 142 cities. Folding those in as-is would have shipped a green-cover layer that silently does nothing in the other 3,533 ULBs — the same "your town isn't in our list" failure the unified map had just removed. So both went national first.

  **Heat is now one raster, not 3,675 searches.** `build-lst-mosaic.py` composites 1,512 Landsat 8/9 scenes across 388 WRS path/rows into a single ~111 m national grid for the 2026 pre-monsoon season, and `build-boundary-heat.py` runs one zonal pass over it. Every level gets heat from the same pass: **state 100%, district 100%, block 99.8%, panchayat 99.9%, ULB 99.9%, ward 99.8%** — against a per-city pipeline that covered 142 cities and still left holes. It closes **"time-aware heat"** and **"mosaic two Landsat paths"** below: five of Thiruvananthapuram's six seam wards now have a value.

  **The first version of the mosaic looked hung.** It was reading whole 7741×7591 thermal bands — 12.8 s each over the network, ~11 hours for 1,516 scenes. The output grid is ~111 m, so the 30 m detail was being thrown away immediately. Reading the `/4` overview instead gives 120 m in 1.2 s. The catch was worth measuring rather than assuming: the thermal overviews are *average*-resampled (only 31% of overview pixels equal the matching source pixel) but the QA overviews are *nearest* (99.9% identical to plain decimation), so masking from a QA overview would have inspected 1 pixel in 16 and passed the other 15 blind — leaking cloud into a mean that clouds drag *downward*. QA compresses hard, so it is read at full resolution (1.1 s) and block-reduced with any-bad-wins. Stricter mask, a tenth of the time: **22 minutes, 0 failures**.

  **Green cover and built-up for all 70,417 wards** — 70,368 (99.93%) have values. The first pass left 4,046 short, because the script gives up on wards it cannot read rather than losing their neighbours to a bisection; those failures are transient, and a `--fill` retry pass recovered 3,997 of them.

  The map gained a **Colour** menu — air, surface heat, green cover, built-up — and a popup that shows every metric a feature carries rather than only the one being shaded. Choosing a metric a level does not have colours by air and says so, instead of drawing a grey map.

  **And the popup had never opened.** Driving the real page in a browser — not the isolated tile harness — showed that tapping a boundary did nothing, on `main` as well as on the branch. Leaflet.VectorGrid calls `L.DomEvent.fakeStop`, which Leaflet removed in 1.6; we ship 1.9.4, so every boundary click threw inside a DOM handler before the layer could fire its own event. Nothing looked broken: the map drew, the console stayed clean on load, and the note cheerfully said "tap any boundary for its figure". Shipped since the unified map went live, and only caught because the browser check clicked instead of just rendering. Shimmed in `leaflet-pmtiles-adapter.js`.

**Follow-ups still open after this phase:**

- [x] **Air by season** *(v26.6.152)* — the annual mean was hiding the whole story. A Delhi ward reads **94 µg/m³** for the year: **46 in the monsoon, 154 after it**. Four seasons — winter, summer, monsoon, post-monsoon — on all six shipping levels at **100%** coverage, from the twelve monthly SatPM2.5 grids.

  Four rather than twelve, because twelve numbers on 400,000 polygons would roughly double every tile for detail nobody reads at map zoom, and four matches the actual structure of the Indian year. The colour scale is deliberately unchanged between seasons, so switching shows the air moving rather than the scale moving. Every feature's annual mean is checked to fall inside its own seasonal range — all 398,543 do.

  The first attempt OOM-killed itself on panchayats by holding 319,287 shapely geometries at once, which is the same memory blow-up the tile builder and heat pass were already written to avoid; it streams in chunks now.
- [x] **Green cover and built-up for blocks and panchayats** *(v26.6.149)* — **6,470/6,471 blocks (99.98%)** and **318,979/319,287 gram panchayats (99.90%)**, at full 10 m.

  The per-ward script could not be pointed at them: a windowed read per feature is fine for a 2 km² ward and absurd for a 500 km² block or 319,287 round trips. `build-boundary-landcover.py` turns the loop inside out — tile-major over WorldCover's 3-degree COGs, 1024-row strips clipped to the columns their polygons span, 45.8 Gpx read. It also fixes a latent bug the ward path still has: picking the tile from a polygon's centroid and reading boundless past the edge scores a tile-straddling polygon on only the part inside its own tile. Invisible at ward size, wrong for a block 22 km across.

  **Two measurements that changed the design.** Reading the `/4` overview is 10x faster and was rejected: land cover is categorical, its overviews are mode-resampled, and mode overstates built-up by +1.0 points at `/4`, +2.3 at `/8`, +4.5 at `/16` — always the same direction, next to ward figures computed at 10 m. And profiling showed `np.bincount(np.where(valid, ids, 0).ravel())` at 4.84 s against 0.67 s for `np.bincount(ids[valid])`; three counters times two levels per strip, that one line was the difference between a 9-hour run and a 2-hour one. With five workers it then OOM-killed one and lost 90 finished tiles, so the pass now checkpoints per tile — the same lesson the ward run had already paid for once.

  **What the data then said.** The median gram panchayat is **97% green**, and 87% are above 90%, because WorldCover counts cropland as vegetation. That is correct and it is not tree cover. The ward-calibrated ramp put two-thirds of the countryside in one colour, so the bands were rebuilt with finer steps at the top (85/93/97/100) and kept absolute so a ward and a block remain comparable. Built-up is the discriminating rural layer; the docs say so plainly rather than implying green is doing work it cannot do here.

- [x] **Tree cover, and land cover on every shipping level** *(v26.6.150)* — one combined pass added a **Tree cover** metric and filled green/built in for ULBs, districts and states, so all six shipping levels now carry air, heat, tree, green and built. Coverage 99.93–100% everywhere.

  **Tree cover is the metric green cover should have been.** Green counts cropland, so the median gram panchayat is 97% green and the layer says almost nothing outside cities. Canopy alone separates places everywhere — median ward 9%, panchayat 12%, state 38% — and it settles the question the previous phase left open. The heat-island relationship was real all along; green cover was simply the wrong proxy:

  | | green vs heat | tree vs heat |
  |---|---:|---:|
  | National, 67,732 distinct wards | −0.069 | **−0.429** |
  | Within-city median *r* | −0.107 | **−0.412** |
  | Cities where negative | 680/1,247 (55%) | **1,087/1,240 (88%)** |
  | Coolest-vs-hottest fifth | 0.8 °C | **4.8 °C** |

  (Computed after removing 2,541 exact-duplicate ward geometries — see below.)

  **A silent-failure bug, caught by watching a total go down.** Ward coverage came back 67,527 of 70,417 — worse than the 70,368 the older per-feature script managed. The tile pass rasterises a level into one label grid, so each pixel belongs to exactly one feature; that is right for panchayats and blocks, which tile the plane, and wrong for wards, which come from three merged sources and overlap in 272 ULBs. Overlapping polygons lose their pixels to whichever was drawn last: **556 of Patna's 628 wards and 480 of Mangalore's 540** came back empty, looking exactly like ordinary missing data. Whatever the tile pass leaves short now gets a per-feature second pass — ~3,200 features, not 400,000 — and wards land at 99.93%, better than before.

- [x] **The ward atlas is now a count of places, not records** *(v26.6.151)* — **70,417 → 68,596**, and it covers *more* ground than before.

  Two problems, opposite in sign. The three merged sources overlap for a few dozen ULBs, leaving **2,541 byte-identical duplicate geometries**: Patna held 628 ward records across 115 distinct shapes, Mangalore 540 across 60, and "Ward 1" appeared 23 times in Patna. `dedupe-ward-atlas.py` collapses exact matches only, keeping the richest record of each set so a merge never costs a name; near-duplicates are deliberately left alone, because choosing between two similar shapes is a data question rather than a scripting one.

  And the same three sources **miss 14 cities outright** — 720 wards that existed only in the older per-city panel, including **Kolkata (141), Madurai (100), Asansol (106)** and every north-eastern capital we had added by hand: Agartala, Imphal, Shillong, Itanagar, Aizawl, Kohima. This was found while planning the panel's retirement, which would otherwise have quietly deleted Kolkata from the site. `merge-panel-wards.py` folds them in with geometry and name only — every satellite figure is recomputed by the national passes, so a Kolkata ward and a Delhi ward mean the same thing.

  Coverage after both: air 100%, heat 99.83%, tree/green/built 99.95%.

- [x] **PM2.5 made the headline everywhere, after a conference correction** *(v26.6.154)* — someone at a conference said the site led with AQI and PM10 while PM2.5 is what does the damage. They were right. AQI is a unitless index reporting only the worst of six pollutants, scaled differently by CPCB and the US EPA, and meaningless as an annual average — while every Indian limit, every health study and the NCAP targets are in µg/m³ of PM2.5. The walkthrough decks now headline **"Real-time PM2.5 for 157 Indian cities"** (including inside the slide's own diagram, which had the old label drawn in), the dashboard leads with µg/m³, and a new explainer post says why. AQI alerts deliberately unchanged — a same-day index is right for a same-day warning.

- [x] **Ask JanVayu answers land and heat questions** *(v26.6.154)* — `village-stats.json` gained per-district village summaries for surface heat, tree/green/built-up cover and the four seasons (112 KB → 289 KB). "How green is my district" and "when is the air worst here" now get a real number instead of a national average. Three timescales in one record, so each is labelled with its own source and year and the prompt forbids merging them. The green-vs-tree trap is explicit: the typical Indian district is 97% green and 14% treed, so the assistant leads with canopy.

- [x] **A reader's manual for the map** *(v26.6.154)* — [How to Read the JanVayu Map](https://www.janvayu.in/blog/#/posts/2026-08-09-how-to-read-the-map). Everything written about the atlas so far has been engineering: how it was built, what went wrong. Nothing explained how to use it. Two timescales, seven levels, nine measures, three worked questions, and an explicit list of what it cannot tell you.

- [x] **Stale counts swept out of the live site** *(v26.6.154)* — the map description made wards the headline for a seven-level atlas and never mentioned seasons; the live indicator's "27 cities" read as a coverage claim for a platform holding 157 Indian cities and 983,149 areas; the walkthroughs still described the two-screen ward/village model retired in v26.6.145; "115+ cities" sat in the about intro in all five languages. Also: the atlas diagram had never been added to the blog post it was drawn for.

- [x] **Villages carry every metric** *(v26.6.153)* — the last level with air only, and never for want of data: the national passes always scored villages, but a 267 MB tile archive cannot ship so the numbers had nowhere to go. `scripts/build-village-layers.py` writes them into the per-district TopoJSON the village loader already fetches. **584,586 of 584,615 (100.00%)** — air and all four seasons on every one, land cover 99.98%, heat 99.87%.

  **Joining them was the work.** The LGD code looks like the key and is not one twice over. **4,856 codes are carried by more than one polygon** and those polygons genuinely differ — 645088 covers one shape 12% treed and another 67% — so shared codes are resolved by centroid. And **37,563 villages have no code at all**, blank on both sides; code matching reached 93.57% and left 6.4% of the country as grey holes. Those are matched by geometry against a 2 km grid of the codeless records, each claimed once, within 3 km.

  **The join checks itself, which is why it can be trusted.** Both files hold an annual PM2.5 computed independently from the same grid — one sampled from the TopoJSON polygon, one from the boundary polygon — so `--verify` compares them. Median difference **0.00 µg/m³** on both paths; 0.023% of code matches and 0.072% of geometry matches differ by more than 2 µg/m³. The fallback is as reliable as the key it replaces.

  **Two key collisions, renamed rather than papered over.** A village's `s` was its state name and `s` is summer air; a district's `b` in `_index.json` is its bounding box, which the map uses to decide what to fetch, and `b` is built-up. State moved to `st` and the per-district means into a nested `m`. Writing over either would have failed silently, and the second would have broken the village layer outright. The rename is guarded on the value's *type*, because running the script twice would otherwise have moved summer air into every state name.

  Cost: `data/villages` 155 MB → 192 MB.

- [x] **ULB duplicates** *(v26.6.153)* — the same scan found **9 duplicate geometries at ULB level**; `dedupe-ward-atlas.py` handles any level via `--in`/`--out`, so it took one run. **3,368 → 3,359 cities.** Coverage recomputed on the deduplicated set: heat 99.88%, land cover 99.97%.
- [x] **Ward panel retired, correlation moved onto the map** *(v26.6.151)* — the panel was a dropdown over 142 cities, each with its own baked GeoJSON. Every layer it had now covers the whole country on the map, so it goes.

  Its one genuine exclusive, the correlation scatter, moved and improved: it compared the active layer against built-up inside a single city, and now compares **any two of the five measures at any of six levels**. The honest limit is stated in the caption rather than hidden — it covers the areas whose tiles the browser has loaded, with *n* printed, because a whole-country figure would need a precomputed stats file. Delhi at ward level gives heat vs tree cover *r* = −0.43 over 297 wards, which matches the national −0.429.

  The `#ward-map` route still resolves, to a page pointing at the map, so existing links and bookmarks do not break.

- [x] **The panel's JS removed, and a live bug found doing it** *(v26.6.153)* — **536 lines** gone from `app.js`, plus 16 lines of orphaned CSS. The note left here said parts of it were reached by Ask JanVayu and the share-card path; checking rather than trusting that note, nothing outside the panel reached any of it. What *was* shared is the schools / health-centre overlay, and it was broken: `toggleWardReceptor` ended with `if (!wardMap || store[kind]) return;`, and `wardMap` has been permanently `null` since the panel was retired, so on the live map both buttons lit up and added no layer. Confirmed by clicking them in a real browser against `main` (receptor pane count 0) and after the fix (1). Renamed to `toggleReceptorLayer`, since it has nothing to do with wards any more.
- **Manipur, Mizoram, Tripura, Srinagar, Madurai, Siliguri** — the states SBM omits that no alternative source has covered yet, plus Siliguri's partial 4-of-47 AMRUT upload. Six more cities (Noida, Jamshedpur, Vellore, Kozhikode, Akola, Bhavnagar) are in SBM with only 1–13 polygons each — worth re-checking whenever upstream refreshes.
- **Finish auditing the releases we pull from.** `indian_admin_boundaries/urban` is now enumerated and yielded 52 cities across two files. `indian_facilities`, `indian_industries` and `indian_land_features` still have assets we have never listed.
- ~~**Mosaic two Landsat paths** for cities on a scene seam~~ — done nationally in v26.6.148, which is a mosaic of 1,512 scenes rather than two. Five of Thiruvananthapuram's six seam wards now have a value on the map; one still does not, and the ward *panel* keeps its own gap until it is retired.
- **Siliguri** — absent from all three ward sources. SJDA publishes mouza PDFs for two rural blocks, which our village layer already covers as vector. An RTI to the WB Municipal Affairs Department is the realistic route.
- **Repo weight** — the working tree is ~182 MB, so a contributor-friendly shallow-clone or data-split path is worth considering.

## Phase 5.22: Maps rebuilt on India's open geodata (✅ Completed — v26.6.125)

A late-July 2026 geodata batch: every boundary and source layer the maps were missing, built on [indianopenmaps.com](https://indianopenmaps.com) (ramSeraph's community mirror of SBM / LGD / Bharatmaps / GatiShakti / NCOG data), vendored as simplified derivatives with attribution.

- [x] **Ward Atlas 15 → 39 cities** — 24 new cities from Swachh Bharat Mission ULB ward boundaries (Agra, Amritsar, Coimbatore, Dehradun, Ghaziabad, Gwalior, Indore, Jalandhar, Jodhpur, Kota, Ludhiana, Meerut, Moradabad, Muzaffarpur, Nagpur, Nashik, Patna, Prayagraj, Raipur, Rajkot, Ranchi, Surat, Vadodara, Visakhapatnam), air layer only. The pipeline (`scripts/fetch-openmaps.mjs`) keeps only APPROVED ward versions (Patna: 628 raw entries → 71 wards), merges split geometries, fixes duplicate names (Meerut's "M_Ward" ×90, Kota's twin corporations), and simplifies to ~30 m. This unblocks the long-stalled "no open boundaries for Agra/Patna/Surat" roadmap item.
- [x] **Constituency accountability choropleths** — all 543 Lok Sabha constituencies and 785 districts (LGD/Bharatmaps) coloured by live AQI on the live map (IDW from monitored cities; honest grey where no monitor is within ~200 km), with popups linking to the Accountability tracker and RTI templates. Vidhan Sabha constituencies stream as vector tiles (Leaflet.VectorGrid, vendored).
- [x] **Pollution-sources overlay** — 1,473 SBM landfills, 5,396 dumpsites, 459 coal mines with 2019–20 production (Harvard Dataverse, CC0), 1,092 CPCB red/orange-category GatiShakti industrial parks, 376 SEZs, with legend and labelled popups.
- [x] **"Who breathes it" overlays** — UDISE/NCOG schools and Bharatmaps health centres as on-demand vector tiles on the ward map (health centres re-drawn as crisp markers because their z7 tiles smear when overzoomed).
- [x] **Ask JanVayu ward coverage 14 → 39 cities** — `ward-stats.json` regenerated from the ward files by the same pipeline.
- [x] **Provenance documented** — an Indian Open Maps card in the Data Source Selector covering the "not-so-open" upstream licensing, SBM quality caveats (coarse revenue wards in Rajkot/Vadodara; WB, Manipur, Mizoram, Tripura absent), and per-layer attribution. Data schema gated by `test/openmaps-data.test.mjs`.
- [x] **Blog post** — ["The Air Your MP Answers For"](https://www.janvayu.in/blog/#/posts/2026-07-30-the-air-your-mp-answers-for).

**Follow-ups opened by this phase:** satellite heat/green/built extraction for the 25 air-only cities; ward sources for WB/NE cities if boundaries surface; per-constituency accountability briefs.

## Phase 5.21: A longer walkthrough, plain language & mobile/IA polish (✅ Completed — v26.6.102–115)

A mid-July 2026 usability batch — almost no new panels, entirely about making the existing surface easier to find, read, and use on a phone. It also cleared the last two Phase 10 items and the Phase 6 combobox.

- [x] **Long walkthrough deck** — a comprehensive **36-slide** deck (`walkthrough/full.html`) across eight chapters, a slide for essentially every panel, alongside the existing short 13-slide deck; the `/walkthrough/` landing page offers **both** via a chooser. Data-driven (a `FULL_SLIDES` array rendered by the same engine). Also fixed the deck-preview iframe blanking on the tour page (added a `/walkthrough/*` `X-Frame-Options: SAMEORIGIN` header override to the global `DENY`). (#253, #254)
- [x] **Plain-language copy sweep** — an audit across every user-facing panel found copy written from the builder's chair; stripped it. Removed "built natively / never goes stale / no Google dependency / always in sync", the Pretext "300× faster than traditional browser text layout" brag, the "Under the hood / no black box" framing, "CORS-open manifest", ward-map GIS jargon ("interpolated, inverse-distance weighted" → "estimated from the nearest monitors", keeping the honest "pattern, not a per-street reading" caveat), and the bare "GEMM" acronym on the risk button/chips (full expansion kept in the explainer + glossary). (#254)
- [x] **About menu** — FAQ and the Team page were buried as the tail of the "Learn" dropdown and deep in the footer; split into a dedicated **About** nav dropdown (About · Team · FAQ · Contact · GitHub), mirrored in the mobile menu and as a footer column. Nav hamburger breakpoint raised to ~1180px so the ninth menu doesn't overflow. (#254)
- [x] **Mobile polish** — dashboard tile grids and the footer nav stack into a **single column** on phones (no more mid-word "Learnin g Games", no empty footer cell); tables that forced horizontal scroll fold into **labelled cards**; a **heading-order audit** removed all skipped levels; the crammed walkthrough-preview iframe got real height. (#252, #254)
- [x] **Mobile CSS de-duplication** — the footer/grid layout rules had drifted (`​.footer-grid` was redefined in **six** conflicting `@media` blocks, one commented "single column" while setting two). Consolidated each to a single source of truth; verified **pixel-identical** column behaviour at 12 widths (375–1280px). (#254)
- [x] **Air-quality self-check** — a 10-question literacy quiz on the Workshops page, and **Story-of-the-week** rotation on the dashboard hero (surfaces a blog post weekly, no redeploy). *(Completes the two remaining Phase 10 items.)* (#250)
- [x] **Searchable city combobox** — replaces the long grouped `<select>` in the hero selector, keeping the native value/change semantics. *(Completes the Phase 6 city-coverage combobox item.)* (#251)
- [x] **CI axe-audit repaired** — the accessibility job had been silently passing on a ChromeDriver/Chrome version mismatch; pinned a matching driver. (#252)
- [x] **Lucknow** added to the ward atlas — **112 municipal wards** (DataMeet open boundaries), air-layer only (satellite heat/green not yet available for the city, and the toggle says so). (#253)
- [x] **Two blog posts** — the fact-check transparency post and this usability round-up.

## Phase 5.20: Native deck, deeper fact-checks & the source-apportionment ring (✅ Completed — v26.6.95–101)

A mid-July 2026 batch: replace the stale slide deck, push the fact-check to the whole content surface, and ship the long-planned apportionment ring.

- [x] **Native HTML walkthrough deck** — the Google Slides embed is replaced by a self-hosted 13-slide deck (`walkthrough/deck.html`) with keyboard nav, speaker notes, overview grid, fullscreen, deep-links, touch swipe, and print-to-PDF. Self-hosts its fonts and inlines the hand-drawn diagrams, so it stays in sync with the site and needs no re-export. (v26.6.96)
- [x] **Fact-check rounds 2 & 2b** — a 12-agent verification pass re-checked the prior findings against the live files and fresh sources: **37 verified corrections** (incl. restoring CREA's 23/100 NCAP figure, removing a fabricated "CSE Apr 2026" citation, refreshing NCAP fund figures to CREA 2026) and **43 resolutions** of flagged items (neutral, sourced reframes of stale accountability claims — Delhi e-buses, odd-even, FGD — plus removals of unsourced figures). Logs in `docs/fact-check-2026-07b.md`. (v26.6.97–98)
- [x] **Content sweep** — extended the fact-check to the 8 panels and 10 data/research posts the earlier rounds hadn't reached: **327 statistics checked, 116 confirmed current, 8 corrected, 25 flagged** for review (`docs/fact-check-2026-07c.md`). (v26.6.101)
- [x] **Source-apportionment ring** (`#apportionment`) — "Where PM2.5 comes from": a doughnut with a 12-city picker (Delhi–Jaipur) showing each source's share of ambient PM2.5, each city sourced to its own study (CREA, UrbanEmissions.info, CSIR-NEERI, CSTEP, TERI, IIT Kanpur, state boards) with an honest method/season caveat and a methodology note. *(Delivers the Phase 10 "source apportionment ring" item.)* (v26.6.100)
- [x] **Team page** (`#team`) with Varna, Atul, and Komal (both with LinkedIn); **detailed FAQ page** (`#faq`); and a transparency **blog post** on the fact-check. (v26.6.95–99)

## Phase 5.19: Accuracy, reliability & more diagrams (✅ Completed — v26.6.89–93)

The follow-through after the visual refresh — correctness and trust.

- [x] **Four more hand-drawn diagrams** — "How the AQI number is built" (AQI explainer), "How PM2.5 travels through your body" (Beyond the Lungs), "How dirty air drains the economy" (Economic Cost), and blog heroes for the stubble-burning and children's-health posts — all responsive. (v26.6.91)
- [x] **Mobile polish** — quick-nav cards no longer break mid-word; the footer sits two-up instead of one endless column; the Photo Gallery anchor (`#gallery`) opens; "Citizen Voices"/"Citizen Testimony" renamed to the clearly-distinct **Voices Online** (social-media archive) and **Field Testimony** (on-ground). (v26.6.90)
- [x] **Deploys appear on the first refresh** — version-stamped `styles.css`/`app.js` URLs + no-cache HTML end the stale-service-worker-cache problem. (v26.6.92)
- [x] **Site-wide fact-check** — a multi-agent sweep web-verified ~80 statistics + calculator constants against current primary sources; **47 confirmed current, 33 corrected** (removed the false "70% of the global burden", fixed Ghaziabad NCAP utilisation, harmonised the death toll, updated IQAir/AQLI/HCES figures, removed unsourced NCAP rows). Findings in `docs/fact-check-2026-07.md`. (v26.6.93)
- [x] **Weekly automated fact-check** — a scheduled routine re-runs the sweep every Monday and a GitHub Action auto-opens a review PR (`auto-pr-factcheck.yml`); never auto-merges.

## Phase 5.18: Conference-ready visual refresh (✅ Completed — v26.6.84–88)

A mid-July 2026 design pass to make the platform read as a credible, considered
tool rather than a hobby project — ahead of a conference presentation slot.

- [x] **Colour discipline** — swept decorative heading/rail/number colours across the dashboard and every panel to a restrained ink + single-accent palette, so data (not chrome) carries the colour. (v26.6.84)
- [x] **Typography** — self-hosted **Fraunces** as the headline serif (with Kalam for hand-drawn labels); larger, balanced headings and a tightened type scale. Motion: hero rise, scroll-reveal, and panel fades, all `prefers-reduced-motion`-guarded.
- [x] **Hand-drawn system diagram** — "How JanVayu works" is a genuine Excalidraw-style `rough.js` sketch on its own light "paper", now with a **desktop horizontal** and a **mobile portrait** variant so it stays legible on phones. (v26.6.87–88)
- [x] **Photo gallery** — "The air, in pictures": 24 openly-licensed documentary photographs (Wikimedia Commons) in a masonry grid + full-screen lightbox with per-image credit and source. (v26.6.87)
- [x] **Decluttering** — floating Install / Search / Ask buttons moved into the section-nav; the Share-AQI card removed from prime dashboard space. (v26.6.86–87)
- [x] **Layout & ordering** — a feature walkthrough + Ask CTA fill the hero; the footer rebalanced to three even columns; the dashboard reordered top-to-bottom; **labelled section headers** (eyebrow + serif title) break the homepage into an ordered outline; duplicate quick-nav tiles removed. (v26.6.88)

## Phase 5.17: Multilingual fix, accessibility & a lighter site (✅ Completed — v26.6.58–71)

A mid-July 2026 platform-quality drop — mostly plumbing, and one significant bug fix.

- [x] **Multilingual UI restored** — `setLanguage()` was throwing on a missing button-label element *before* applying any translations, so the entire 5-language switcher (Hindi, Tamil, Marathi, Bengali) was silently dead. Guarded it; nav/hero/menus now translate. Lazy panels re-apply the active language on open, and the About panel is fully translated in all five languages as a template. (#1, #212)
- [x] **Accessibility sweep (WCAG 2.1 AA)** — audited with axe-core against the live panels: 12 form controls labelled, inline prose links underlined (WCAG 1.4.1), the last chart labelled, and status-badge colours made theme-aware to meet 4.5:1 in both themes. Dark-theme contrast pass tracked in #213. (#4, #209, #210)
- [x] **Rankings backend 27 → 88 cities** — the live rankings now reflect a national set (core cities + state capitals + NCAP cities) rather than a metro subset. (#2, #211)
- [x] **`index.html` ~1.59 MB → ~0.92 MB (~42%)** — 12 heavy panels moved to external fragments loaded on demand and cached; Games engine + testimonies data externalised; Leaflet CSS off the critical path. (#3)
- [x] **Backend CORS/HTTP helper** — the preflight/CORS boilerplate copy-pasted across serverless functions consolidated into one shared module. (#208)
- [x] **Housekeeping** — closed stale/duplicate issues (#5 CI/CD, #33 mobile, #167 blobs-v10, #183 link audit) after verifying each was already satisfied.

## Phase 5.16: Forecast, Fire Tracker, Health-Complete & Open Data (✅ Completed — v26.6.43–47)

A July 2026 feature drop that shipped several long-standing Phase 9 and Phase 10 items (see those phases below, now ticked).

- [x] **Live 5-day PM2.5 forecast** (`#forecast`) — free, key-less Open-Meteo (CAMS) model: daily mean + peak, band-coloured summary, trend chart, 33-city selector. Shown alongside the existing SAFAR/CPCB forecast-reliability tracking. Ask JanVayu now answers "will it be bad tomorrow?" via a server-side `fetchForecast`. *(Delivers the Phase 10 "AQI forecast 24–72hr" item.)*
- [x] **Farm Fire Tracker** (`#fire-tracker`) — `netlify/functions/fire-tracker.mjs` proxies NASA FIRMS active-fire detections (VIIRS/NOAA-20 NRT), plotted on a Leaflet map with region + time-window toggles and honest seasonal framing (peak mid-Oct to late-Nov). Reads `FIRMS_MAP_KEY`. *(Delivers the Phase 10 "Stubble-burning live tracker" item.)*
- [x] **Hyperlocal via OpenAQ v3** — `community-sensors.mjs` now uses OpenAQ (CPCB CAAQMS + community networks) as its primary source when `OPENAQ_API_KEY` is set, fixing the empty "My Neighbourhood" panel; Sensor.Community fallback. Added a 6-hour freshness guard so dead/zombie stations can't surface years-old readings as "live".
- [x] **Beyond the Lungs** (`#beyond-lungs`) — cited section on PM2.5's whole-body toll (kidneys, heart, brain, metabolism, pregnancy), anchored on the 2026 Chennai–Delhi eGFR cohort.
- [x] **Occupational Exposure** (`#occupational`) — exposure-equity by occupation (street vendors, traffic police, gig riders, construction, waste workers), anchored on the 2026 Chennai street-vendor study.
- [x] **Low-cost indoor sensor buying guide** — added to the Indoor Air panel (2026 IIT-Dhanbad benchmark).
- [x] **One-click RTI from City Scorecards** — "File an RTI" opens the RTI Assistant pre-filled with the city's state board + Clean Air Action Plan topic. *(Delivers the "one-click pre-filled RTI" part of the Phase 10 NCAP scorecard item.)*
- [x] **Open Data API** (`/api`) — `netlify/functions/data-api.mjs`: CORS-open JSON manifest of every dataset + CSV export of rankings, licence + citation. Surfaced in the Data Archive panel; documented in `docs/api/`. *(Delivers the Phase 9 "Open data API" item.)*
- [x] **Calculator test harness** — the 7 deterministic calculators extracted to `netlify/functions/lib/calc.mjs` (single source of truth), covered by `test/calc.test.mjs` (12 tests, `npm test`).
- [x] **Reading List → 29 papers** — 5 new India-focused July-2026 studies (Hisar ML forecasting, BiLSTM PM2.5, low-cost indoor sensors, PM2.5–kidney cohort, street-vendor respiratory).
- [x] **`bump-version.mjs` date fix** — no longer derives invalid `date-released` values from patch numbers > 31.

---

## Phase 1: Foundation (✅ Completed)

- [x] Single-page real-time AQI dashboard
- [x] 16-city monitoring via WAQI API
- [x] Interactive Leaflet.js map with color-coded AQI markers
- [x] Health impact statistics panel (Lancet Countdown 2025 data)
- [x] Policy tracker (NCAP, GRAP, legal orders)
- [x] Citizen testimonials panel
- [x] Dark mode support
- [x] Mobile-responsive design
- [x] Hindi language support (bilingual headers)

---

## Phase 2: Social & News Integration (✅ Completed)

- [x] Server-side feed aggregation (Netlify Functions)
- [x] Reddit, Twitter/X, Google News, Instagram feeds
- [x] Netlify Blobs caching layer (4-hour refresh)
- [x] Unified social feed panel with filtering

---

## Phase 3: Alerts & Communication (✅ Completed)

- [x] AQI threshold alerts with sound notifications
- [x] Email subscription system via Resend
- [x] Daily AQI digest emails with health advisory

---

## Phase 4: AI Features & Deep Content (✅ Completed — v25.1-v25.3)

- [x] Ask JanVayu — natural language air quality Q&A (Groq/Llama 3.3 70B)
- [x] Health Advisory AI — personalized health recommendations
- [x] Accountability Brief Generator — AI-powered ward-level briefs
- [x] Anomaly Explainer — contextual AQI spike analysis
- [x] GEMM Health Risk Calculator
- [x] Business Productivity Loss Calculator
- [x] Policy Effectiveness Tracker
- [x] Political Accountability Tracker
- [x] Budget Tracker (NCAP fund flow)
- [x] Clean Air Mission Tracker
- [x] Historical trends with seasonal patterns
- [x] City comparison with international benchmarks
- [x] 51 content panels across 7 intent-based navigation categories (reorganized v26.6.20, gender panel added v26.6.22, 7 new panels v26.6.23)

---

## Phase 5: Role-Based Platform & Accessibility (✅ Completed — v25.3)

- [x] Role-based landing page with 10 audience roles
- [x] Personalized dashboards per role
- [x] Role switcher in header navigation
- [x] Simple language mode (site-wide plain language toggle)
- [x] sessionStorage persistence for role + simple mode
- [x] Glossary overlay with Ctrl+K shortcut
- [x] Intro tour for first-time visitors
- [x] 5-language UI (EN, HI, TA, MR, BN)
- [x] data-simple plain language text on 30+ template intros

---

## Phase 5.5: Content & Research Update (✅ Completed — v25.4)

- [x] Docsify-powered blog at /blog/ with inaugural post
- [x] Zotero research library integration ([zotero.org/groups/janvayu](https://www.zotero.org/groups/6508140/janvayu/library))
- [x] IQAir 2025 World Air Quality Report data (Loni, 112.5 µg/m³)
- [x] New Lancet Planetary Health PM2.5 mortality studies
- [x] Science Advances PM2.5 inequality study
- [x] Remaining Varnasr → JanVayu URL migration (index.html, docs-ta)

---

## Phase 5.6: Competitor Gap Closure (✅ Completed — v26.4)

Closes specific UX/data gaps against aqi.in (consumer-polished AQI portal) and oaq.notf.in (open hyperlocal sensor platform), without disturbing the accountability-first positioning.

- [x] Cigarette-equivalence card (Berkeley Earth: 1 cig ≈ 22 µg/m³·day)
- [x] Disease-risk badges tied to live AQI (asthma, heart, allergies, respiratory, vulnerable)
- [x] Solution-recommendation card (N95, purifier, exercise, school closure)
- [x] "Near Me" geolocation → nearest WAQI station
- [x] City Rankings panel (Live / 7d / 30d) with `rankings.mjs` Netlify function
- [x] Per-pollutant SEO pages (`/pm25`, `/pm10`, `/co`, `/no2`, `/so2`, `/o3`) with schema.org JSON-LD
- [x] Hourly 24-hr scrubbable PM2.5 chart in the Trends panel
- [x] Year-over-year city comparison + `historical-aqi.mjs` climatology baseline
- [x] Leaflet.heat heatmap toggle + richer station popups on the Live Map
- [x] Embeddable widgets at `/embed/aqi/` and `/embed/rankings/`
- [x] Root PWA (`manifest.json` + `sw.js` + install banner) with offline shell and last-known AQI cache
- [x] Sensor.Community community-sensor integration via `community-sensors.mjs` (replaces hardware "Host a Monitor" plan)
- [x] Workshops panel with Sarath / UrbanEmissions request form and JanVayu walkthrough booking (Netlify Forms)
- [x] Programme attribution updated to "AirQuality for Janhit by MMSF Fellows, AIPC" everywhere

---

## Phase 5.7: Learning, Engagement & May 2026 Refresh (✅ Completed — v26.5)

Self-paced learning surfaces, fresh data points, and a sweep of stale labels. The bet: people learn air quality faster through games than through dashboards alone, and the front-of-site numbers must be visibly current.

- [x] **Learning Games panel** at `/#games` with **six original games** at v26.5 launch (Air Quality Jeopardy 5×5 board with ₹1k–₹5k tiles; 10-question PM Quick-Quiz; 7-source Source Matcher; Clean Air Snakes & Ladders inspired by *Moksha Patam*; Jodi Match memory cards; Air Tambola Indian-housie ticket). A **seventh game, Vayu Junction**, was added in v26.6.0 — see Phase 5.9.
- [x] **"Did You Know"** dashboard strip: six India-specific sourced fact cards under the anomaly banner. Retired in September 2026 (#383).
- [x] **Hero alert refreshed** for May 2026 with the canonical Lancet Countdown 2025 1.72M figure.
- [x] **April–May 2026 Voices block** at `/#voices` with six fresh curated cards.
- [x] **April–May 2026 Research Updates** featured card group at `/#resources` (Lancet Countdown 2025, AQLI 2025, IQAir 2025, CSE NCAP review, Jaganathan et al. 2024, CEEW 2024).
- [x] **Two new blog posts**: launch post for the games panel and a May data refresh.
- [x] **Games rendering fix** — moved games JS out of a `<script type="module">` so inline `onclick` handlers can find global functions.
- [x] **Tier-1 freshness sweep** — version markers, sitemap lastmod, CITATION date, footer version line, dashboard quick-link text, pollutant page schema dateModified, blog sidebar Lancet causal-study context.

---

## Phase 5.8: CI / Quality / Mobile / Performance (✅ Completed — v26.5.4–6)

Installs measurement everywhere and lands the highest-leverage safe wins. Every quality dimension tracked in issues #1, #3, #4, #5, #33, #45 now reports on every PR.

- [x] **Lighthouse CI** — `.lighthouserc.json` + `.github/workflows/lighthouse.yml` (advisory; warn-only on Performance ≥ 0.60, FCP ≤ 3 s, LCP ≤ 4.5 s, TBT ≤ 600 ms, CLS ≤ 0.15)
- [x] **axe-core CI** — `.github/workflows/accessibility.yml` runs against `/`, `/ask/`, `/blog/`, `/downloads/` tagged WCAG 2 AA
- [x] **HTML validate + ESLint CI** — `.github/workflows/quality.yml`; `.htmlvalidate.json` config
- [x] **Strict weekly lychee link audit** — `.github/workflows/link-audit.yml` opens tracking issue on failure; PR-time lychee stays advisory
- [x] **`scripts/check-i18n-coverage.py`** — measurable i18n coverage % surfaced in PR step summary
- [x] **Lazy-loaded Chart.js + Leaflet** with SRI — ~120 KB off first paint
- [x] **Pre-warmed Chart.js** via `requestIdleCallback` so dashboard mini-charts stay snappy
- [x] **Chart canvas a11y** — `aria-label` + `role="img"` on every `<canvas>`
- [x] **Mobile tap targets** ≥44 px on `.btn`; `overflow-wrap: anywhere` for long-token wrap
- [x] **Air Tambola ticket** horizontal-scrolls on 360 px Galaxy
- [x] **Performance roadmap** docs/technical/performance-roadmap.md

---

## Phase 5.13: New Panels, Shareable Cards & Platform Polish (✅ Completed — v26.6.23)

Two batches of new panels plus a site-wide quality sweep.

**Batch 1 — New panels:**
- [x] **Understanding AQI** (`tmpl-aqi-explainer`): interactive breakdown of 6 criteria pollutants, CPCB vs US EPA AQI scale comparison table, "Why PM2.5 isn't the whole story" section.
- [x] **Shareable AQI Cards**: canvas-based PNG generator (1080x1080 Instagram, 1200x630 WhatsApp), color-coded by severity. Share buttons on dashboard, rankings, map popups, comparison cards. Web Share API on mobile.
- [x] **Exposure Diary** (`tmpl-exposure-diary`): 16 activities with calibrated PM2.5 multipliers, weighted daily exposure, cigarette equivalence, life-expectancy impact, stacked bar chart, personalized reduction tips, localStorage history.
- [x] **Migration Comparison** (enhanced `tmpl-migration-calc`): full side-by-side comparison — live AQI for both cities, 7-row table, source apportionment bar charts, verdict with life-years gained.

**Batch 2 — New panels + enhancements:**
- [x] **Data Source Selector** (`tmpl-source-selector`): educational panel on CPCB/WAQI/IQAir/Sensor.Community. Toggle switches, instrument/accuracy/coverage details, Source Impact Simulator.
- [x] **City Policy Tracker** (`tmpl-city-policy`): 8-city NCAP target dashboard with expenditure tables, government action timeline, public feedback section, governance questions.
- [x] **Enhanced Legal Framework**: state-wise court rulings (8 regions), Key Legal Rights summary (5 laws), "What Can I Do from Home?" 5-step citizen recourse guide with template letter.

**Other changes:**
- [x] Citizen/Activist split into two separate roles (now 12 roles total).
- [x] Women & Air Quality renamed to **Women's Health** in nav.
- [x] Nav label audit: 17 fixes (RTI footer link, cryptic labels, mismatches).
- [x] Site-wide formatting sweep: 8 grid fixes + 2 table wraps. Rankings table formatting + loading fix. 9 broken Sargam icons replaced.
- [x] Blog post: "The May 26 Overhaul: 21 Fixes in One Day".
- [x] Updated walkthrough deck (65 slides, new PDF/PPTX/index.html).

---

## Phase 5.12: Gender Panel & Historical Map (✅ Completed — v26.6.22)

- [x] **Women & Air Quality panel** (`tmpl-gender`): indoor cooking (NFHS-5), maternal health (Lancet), mortality (~500K HAP deaths/year), occupational exposure, gender data gap, and action items.
- [x] **"Woman / Caregiver" role** in role selector with curated dashboard.
- [x] **Historical map time-slider**: month/year range slider (Jan 2024 → present), fetches from `historical-aqi` function for 12 cities, color-coded PM2.5 circle markers, in-memory cache.
- [x] Added to Health & Trends nav, search index, and `data-simple` plain language mode.

---

## Phase 5.11: Auto-Update Infrastructure (✅ Completed — v26.6.21)

Seven systems to keep the platform fresh without manual edits on every release.

- [x] **Version single-source** (`scripts/bump-version.mjs`): reads package.json, patches CITATION.cff + both service worker cache names. Runs on every Netlify deploy.
- [x] **Sitemap auto-gen** (`scripts/build-sitemap.mjs`): generates sitemap.xml with real lastmod dates from git history.
- [x] **Feed health monitoring** (`netlify/functions/feed-health.mjs`): daily scheduled check of all 5 feed endpoints; reports healthy/stale/broken.
- [x] **Translation key sync** (`scripts/translations.json` + `check-translations.mjs`): detects stale English terms in translated docs.
- [x] **Data-stat system** (`scripts/stats.json` + `data-stat` attributes): single source of truth for key dashboard numbers; auto-patched on page load.
- [x] **Reference data endpoint** (`netlify/functions/reference-data.mjs`): CPCB stations, NCAP data, IQAir annual figures in editable JSON, served via API.
- [x] **Zotero → Reading List** (`netlify/functions/zotero-library.mjs`): public Zotero API → Netlify Blobs cache (6hr TTL) → card-format JSON.

---

## Phase 6: Q3 2026 Priorities

Now that quality is **measurable** on every PR, Q3 is where we drive the numbers down by acting on the data:

### Awaiting input (owner: Varna)

These features are ready to build but need specific content/decisions:

- [ ] **Janhit Partners page** — partner organization logos, names, work areas, and links. Need: list of partner orgs, logos, and descriptions.
- [ ] **Workshop/training calendar** — upcoming events, dates, registration links. Need: event schedule or a Google Calendar to embed.
- [ ] **Donate section** — donation mechanism for the platform. Need: payment platform (Razorpay/UPI) and legal structure for receiving donations.
- [ ] **Social media integration** — link JanVayu content to social accounts. Need: which accounts exist (Twitter/X, Instagram, LinkedIn, YouTube handles).

### Awaiting external setup

- [x] **Push notifications** — ✅ shipped v26.6.49: real Web Push (VAPID) via `push-subscribe.mjs` / `push-send.mjs` + service-worker handlers; scheduled threshold alerts that arrive even when the site is closed, with a "Send test" button. See Phase 5.16.

### Performance (issue #3)

- [x] **CSS split** (v26.6.52) — the ~2,280-line inline stylesheet is now an external, cacheable `styles.css` (`<link>` in `<head>`, precached by the service worker). Shrinks `index.html` by ~94 KB and lets the CSS be cached across visits instead of re-downloading with the HTML each time.
- [ ] Inline only critical-path CSS (hero, header, dashboard quick-link grid)
- [ ] JS split — extract the main inline app script to an external cached file (higher-risk on this single-file SPA; deferred to a dedicated pass with a preview deploy)
- [ ] Hit Lighthouse Performance ≥ 0.80 mobile; flip the `.lighthouserc.json` assertion from `warn` to `error`

### Accessibility (issue #4)

- [x] Drive axe-core violation count to zero on `/`, `/ask/`, `/blog/`, `/downloads/` — ✅ v26.6.93–115 (and the CI job's silent ChromeDriver/Chrome mismatch fixed so it actually runs)
- [ ] Add `/#health`, `/#policy`, `/#workshops`, `/#games` to the audited URL set
- [x] Heading hierarchy audit (h1 → h6, no skipping) — ✅ site-wide sweep, ~30 skips removed (Phase 5.21)
- [x] Color-contrast pass on stat-card pills, badges, chart legends — ✅ theme-aware pass (v26.6.93, #249)

### Mobile (issue #33)

- [x] Per-panel sweep across iPhone SE / 14, Galaxy, iPad Mini — ✅ Playwright sweep (58 panels, 0 overflow); dashboard tiles + footer restacked (Phase 5.21)
- [x] Convert any tables that currently rely on horizontal scroll to a card layout on small screens — ✅ label-above-value responsive cards (Phase 5.21)
- [ ] Touch testing on the Workshops and Games panels

### Translation (issue #1)

- [ ] Audit which `data-i18n` strings are most user-visible (hero, top nav, role overlay, intro tour) and complete coverage there first
- [ ] Set a measurable target — e.g. 60% by end of Q3 — and enforce via `--min-coverage` in CI
- [ ] Decide explicitly whether the wiki / API content is in scope for Hindi/Bn/Mr/Ta translation

### City coverage (issue #2)

- [x] **Expanded to 115+ Indian cities** (v26.6.51) — grew the static list from ~33 to 117, covering the major NCAP non-attainment towns. Selectable across the dashboard, comparison, alerts, forecast and calculators.
- [x] **Lazy-fetch to stay inside the WAQI free-tier** — only the core ~33 are fetched live on load; the extended cities are fetched on demand when a user selects them, so per-visit WAQI load is unchanged.
- [x] Searchable combobox replaces the city `<select>` — ✅ ARIA combobox wraps the native select, keeps value/change semantics (v26.6.10x, #251)
- [ ] Build-time CPCB station fetch to auto-maintain the list (vs the curated static array)

---

## Phase 5.9: Vayu Junction & May 20 Polish (✅ Completed — v26.6.0)

Adds a seventh learning game inspired by *Only Connect* / NYT *Connections* / *Torchlight* climate puzzle, verifies Ask JanVayu end-to-end in all five UI languages, and refreshes documentation and version markers.

- [x] **Vayu Junction** (7th learning game): 4×4 grid, sixteen tiles, four hidden groups of four, four strikes allowed. Auto-detects "one-off" near-misses. Ships with four original India-AQ puzzle sets: Basics, Sources/Seasons/Protection, Names & Numbers, Devious.
- [x] **Ask JanVayu verification** in EN/HI/TA/BN/MR: city chip → `air-query.mjs` → Groq Llama 3.3 70B with seasonal context, NCAP city data, and language-pinned output. Welcome heading, suggestions, input placeholder, install banner, and error messages all internationalised. PWA installable manifest verified.
- [x] **Reddit-feed and Twitter-feed User-Agent** bumped from `JanVayu/v25` / `JanVayu/1.0` to `JanVayu/v26.6 (+https://janvayu.in)` so server-side analytics attribute current-version traffic correctly.
- [x] **Roadmap restructured**: Phase 5.7 moved back into numeric order (it was previously listed after Phase 5.8 despite shipping earlier); the duplicate "Phase 6" heading at the bottom of the file renamed to **Phase 6.5: Legacy mobile & performance tracking** to avoid clashing with Phase 6 "Q3 2026 Priorities".
- [x] **Documentation refresh**: `README.md` "six games" → **"seven games"**; `package.json` 26.5.6 → **26.6.0**; `CITATION.cff` version + date-released; `sitemap.xml` lastmod; `index.html` About-panel footer ribbon.
- [x] **Translated changelogs**: v26.6 stub added to `docs-hi/CHANGELOG.md`, `docs-bn/CHANGELOG.md`, `docs-mr/CHANGELOG.md`, `docs-ta/CHANGELOG.md`.
- [x] **New blog post** `2026-05-20-vayu-junction.md` — walks through the four puzzle sets and the design choices.
- [x] **`/walkthrough/` guided-tour page** (v26.6.11) — public page at `janvayu.in/walkthrough/` embedding the 64-slide MMSF Fellows deck via Google Slides iframe, with PPTX (24 MB) and PDF (13 MB) as direct downloads, footer link under Tools & Action, and a NEW-badged dashboard quick-link card.

---

## Phase 5.10: Chatbot Accuracy & UX Feedback (✅ Completed — v26.6.20)

Addresses detailed user-testing feedback from a domain expert (Komal) who verified chatbot answers against ground truth.

- [x] **CPCB station reference data** for 27 cities with CAAQMS vs manual bifurcation — chatbot now reports exact station counts and types instead of relying on WAQI subset.
- [x] **Multi-station AQI range** for generic air quality queries — fixes the single-station (Mandir Marg) bias by fetching and presenting all stations in the city.
- [x] **Low-cost sensor detection** expanded to catch "low cost sensors in [city]" queries.
- [x] **Intent-based navigation** reorganization: 6 data-type tabs → 7 intent-based tabs. New "My Air" tab for personal tools. Resources cut from 16 → 8 items. All 43 panels preserved.
- [x] **Clarity renames**: Hyperlocal → My Neighbourhood, Policy Effectiveness → Policy Tracker, Research Library → Reading List.
- [x] **Feedback UI**: thumbs up/down on chatbot responses for accuracy tracking.
- [x] **City bar**: 10 → 33 cities in the `/ask/` quick-select chip bar.
- [x] **Service worker cache** bumped to force-refresh for returning visitors.
- [x] i18n updated for en, hi, ta, mr, bn across all nav labels and group names.

---

## Phase 5.14: Urban Heat & Ward-Level Atlas (✅ Completed — v26.6.24)

Moves JanVayu from city-level to **ward-level** resolution and adds an urban-heat lens — inspired by Vaishnavi Iyer / Unmapped's "How hot is your ward?" Bengaluru maps.

- [x] **Urban Heat Island panel** (`tmpl-urban-heat`) with Chart.js visual, wired into Ask JanVayu's knowledge + starter questions. Blog: "The Same Sun, a Different City".
- [x] **Ward-Level Atlas** (`tmpl-ward-map`) — "How Polluted Is Your Ward?" under City Data. Leaflet choropleth colouring every municipal ward, with a **four-layer toggle**:
  - [x] **Air quality** — per-ward PM2.5, inverse-distance-weighted from the city's live CPCB/WAQI monitors.
  - [x] **Heat** — Landsat 8/9 land-surface temperature (~30 m), per-city clear-sky summer scene via Microsoft Planetary Computer.
  - [x] **Green cover** + **Built-up** — vegetation and impervious-surface share per ward from ESA WorldCover 2021 (10 m).
- [x] **14 cities**: Delhi (290), Mumbai (227), Bengaluru (243), Chennai (201), Hyderabad (145), Varanasi (99), Bhopal (86), Jaipur (77), Kanpur (58), Pune (58), Kolkata (141), Ahmedabad (48), Faridabad (40), Chandigarh (28).
- [x] Per-layer legend, tooltips, methodology note, and live "But…" stats. The Heat layer surfaces the heat-island link (hottest vs coolest fifth of wards by built-up + green) from each city's own data.
- [x] Offline zonal-statistics pipelines: rasterio over **remote cloud-optimized GeoTIFFs** (windowed reads, no bulk downloads) — ESA WorldCover (S3) + Landsat C2 L2 (Planetary Computer). Per-ward values baked into `/data/wards/*.json`.
- [x] Responsive mobile layout for the ward map; blog: "A City Is Not One Number".

---

## Phase 5.15: Ward Atlas in the chatbot + platform maintenance (✅ Completed — v26.6.27–v26.6.34)

- [x] **Ward Atlas wired into Ask JanVayu** — air-first per-ward answers (live PM2.5 interpolated server-side; heat/green/built-up as drivers), with explicit live-snapshot-vs-annual-structure honesty.
- [x] **Per-ward share cards** + a "Live vs Annual" data-honesty blog post.
- [x] **Groq model migration** — `llama-3.3-70b-versatile` retires 16 Aug 2026; moved all four AI functions to `openai/gpt-oss-120b` behind a `GROQ_MODEL` env var.
- [x] **Maintenance**: Node 20 (EOL) → 22 across Netlify + CI; `resend` bumped; fixed the broken weekly link-audit workflow (lychee dropped `--exclude-mail`, which was silently failing the job and filing false "broken links" issues); removed stray merge-conflict markers shipped to `ask/sw.js` + `CITATION.cff`.
- [ ] **Open tech debt**: `@netlify/blobs` v8 → v10 (a tested upgrade; the caching backbone, so deliberately not bumped blind).

---

## Phase 6.5: Legacy mobile & performance tracking (🔄 partially superseded by Phase 5.8 / 6)

**Issues:** [#33](https://github.com/JanVayu/JanVayu/issues/33), [#3](https://github.com/JanVayu/JanVayu/issues/3). The items here are tracked individually now in Phase 5.8 (shipped) and Phase 6 (Q3 priorities).

- [x] Touch-friendly interactions (44px+ targets)
- [x] Comprehensive mobile CSS (768px + 375px breakpoints)
- [x] Role overlay mobile fix (logo/content no longer cut off)
- [x] Chart.js and Leaflet.js deferred (were render-blocking)
- [ ] Lazy-load panel templates
- [ ] Code-split JavaScript
- [ ] Lighthouse mobile score > 80

---

## Phase 7: Accessibility & i18n (Q2-Q3 2026)

**Issues:** [#4](https://github.com/JanVayu/JanVayu/issues/4), [#1](https://github.com/JanVayu/JanVayu/issues/1)

- [x] Skip-to-content link, :focus-visible, prefers-reduced-motion
- [ ] Full WCAG 2.1 AA compliance (heading audit, contrast, screen reader)
- [ ] Complete data-i18n coverage
- [ ] Translate all 40 panel templates

---

## Phase 8: Data Expansion & CI (Q3 2026)

**Issues:** [#2](https://github.com/JanVayu/JanVayu/issues/2), [#5](https://github.com/JanVayu/JanVayu/issues/5)

- [x] Expand to 100+ cities — ✅ 115+ (v26.6.51); see City coverage (issue #2)
- [ ] Lighthouse CI on PRs
- [ ] axe-core accessibility testing

---

## Phase 9: Community & Scale (2027)

- [x] PWA with offline support — shipped in v26.4
- [ ] ML-based AQI forecast (extend the existing forecast panel beyond WAQI's 3-day window)
- [ ] South Asian expansion
- [x] Open data API — ✅ shipped v26.6.46 (see Phase 5.16): versioned `/api` manifest + CSV export, documented in `docs/api/`

---

## Phase 10: Next batch — competing with peer accountability platforms (Q3 2026)

Recommended next-build list, drawing on the latest scan of NCAP Tracker (Climate Trends + Respirer Living Sciences), CREA, UrbanEmissions, IQAir, and aqi.in.

- [~] **NCAP city scorecard upgrade** — ✅ one-click pre-filled RTI to the state board shipped v26.6.45 (see Phase 5.16); ⏳ station-level fund utilization + PM2.5-vs-target chart still to do.
- [x] **Stubble-burning live tracker** — ✅ shipped v26.6.47 as the [Farm Fire Tracker](#fire-tracker) panel (NASA FIRMS, VIIRS/NOAA-20). See Phase 5.16.
- [x] **Source apportionment ring** — ✅ shipped v26.6.100 as the [Where PM2.5 Comes From](#apportionment) panel: per-city %-from transport / industry / biomass / construction / dust / power, a 12-city interactive picker, each city sourced to its own study with method + season caveats. See Phase 5.20.
- [x] **AQI forecast 24–72hr** — ✅ shipped v26.6.44 as a live 5-day Open-Meteo/CAMS forecast (mean + peak, day-by-day). See Phase 5.16.
- [x] **Push notifications** — ✅ shipped v26.6.49: real Web Push (VAPID), gated on user-picked AQI thresholds, delivered even when the site is closed. Complement to email digest.
- [x] **In-browser AQ literacy quiz** — ✅ shipped (Phase 5.21, #250): a 10-question air-quality self-check on the Workshops page, mirroring the quiz-game pattern.
- [x] **Story-of-the-week rotation** — ✅ shipped (Phase 5.21, #250): the dashboard hero surfaces a rotating blog post weekly, driven by `data/stories.json`, no redeploy needed.

*(With both items shipped, Phase 10 is complete.)*

---

## Phase 11: Ward-Level Atlas — next (planned)

Building on the Phase 5.14 ward atlas. Tracked on [GitHub Issues](https://github.com/JanVayu/JanVayu/issues).

- [~] **Ward Atlas polish** ([#151](https://github.com/JanVayu/JanVayu/issues/151)) — ✅ ward search / locate-me, ✅ two-finger pan on touch, ✅ correlation view (active layer vs built-up / green, with Pearson *r*); ⏳ time-aware (seasonal-median) heat still to do.
- [~] **Tier-1 / tier-2 cities** — added Kanpur, Varanasi, Bhopal, Faridabad, and **Lucknow** (112 wards, DataMeet open boundaries, air-layer only — 15 cities total). Still sourcing: Agra, Patna, Nagpur, Indore (Indore's file truncated on the host's download cap; Patna's is 8 MB / 628 sub-polygons and needs geometry simplification via geo libraries not yet in the pipeline).
- [ ] **Per-ward share cards** — extend the Shareable AQI Cards generator to ward snapshots ("My ward vs the city").

**Dropped (not feasible on open data):**

- ~~Satellite-derived per-ward PM2.5~~ ([#149](https://github.com/JanVayu/JanVayu/issues/149), closed) — no openly-fetchable ~1 km PM2.5 raster (ACAG is portal-gated; Planetary Computer hosts only Sentinel-3 aerosol optical depth, not a calibrated PM2.5 product). The air layer stays live-interpolated.
- ~~Surat ward map~~ ([#150](https://github.com/JanVayu/JanVayu/issues/150), closed) — no open ward-boundary file exists. **Chandigarh** was added as the 10th city instead.
