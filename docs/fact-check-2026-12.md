# Fact-check, 3 December 2026

Scope: the Lancet Countdown 2026 update (first pull request), then the corrections that an earlier run lost, re-verified from sources on 3 December 2026 (second pull request): stunting, out-of-pocket spending, State of Global Air 2025, Delhi 3 November 2023, Parikh et al., the health calculator's model, NCAP funds, Delhi e-buses, FGD, and the GRAP history. Not redone from the lost run: any item not listed here.

## Source checked

- Lancet Countdown 2026 India data sheet (lancetcountdown.org/wp-content/uploads/2026/11/INDIA-Data-sheet-2026.pdf): Indicator 3.2.1, over 2.2 million deaths associated with PM2.5 in 2023; Indicator 4.1.4, about US$517 billion, 13.5% of GDP.
- Lancet Countdown data explorer 3.2.1: 7.1 million deaths worldwide from all anthropogenic PM2.5 in 2023.
- 1.84 million (1,841,331) outdoor anthropogenic deaths and China's 2.34 million come from a recomputation on the open data download earlier in this session; they are not printed on the India data sheet. Re-derive them before quoting elsewhere.

## Changed

Homepage (hero, meta tags, FAQ structured data, narrative, glossary), `scripts/stats.json`, `app.js`, panels (economic, budget, faq, aqi-explainer, resources, voices), `try.html`, README, docs, Ask JanVayu prompt, `og-image.svg` and `og-image.png`.

## Left as written

- Blog posts and the About-panel history that cite the 2025 edition's 1.72 million: they state what that edition said and name it.
- The homepage bulletin still opens "November 2026:". `check-hero-currency.py` fails from 8 December, so it needs a December rewrite.

## Open after the December update

- The 3 November 2023 AQI of 468 rests on two press reports; the CPCB bulletin could not be opened (certificate error).
- The NFHS-6 stunting figure comes from the PIB release; the fact-sheet table could not be read.
- Whether the Parikh Expression of Concern has been lifted is not stated by the corrigendum.
- FGD: the 12% is a share of units and plants, not of capacity. The games still carry CARE Ratings' 11% of capacity (2025), dated as such.
- The index timeline line "Rs 19,611 Cr earmarked for 130 cities" (Rajya Sabha, 6 February 2024) differs from Rs 19,614.44 crore (PIB) elsewhere and was not checked against the reply.
- The class-by-GRAP-stage school statements (hybrid classes up to Class V in Stage III) were not checked against CAQM's order.
- CPCB bulletins for 1 and 2 December: the 2 December scheduled fetch failed because cpcb.gov.in served a placeholder page. The next scheduled run will fill them.
