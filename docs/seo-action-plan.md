# SEO action plan: first page of Google

Audit date: 4 December 2026. Method: claude-seo audit workflow (technical, on-page, schema, local, keyword/competitor research). Nobody can guarantee a Google ranking. This plan covers the things the business controls.

## Verdict

The site's technical base is in good shape: all 29 sitemap URLs return 200, there are canonicals, one host (`www`, with 308 redirects), unique titles and descriptions, alt text on every image and a valid robots.txt and sitemap.

The biggest problem is that **the site does not appear to be indexed yet**. A `site:mbinternationaltraders.store` search returned nothing. That check used a non-Google index, so confirm it in Search Console. An unindexed site cannot rank for anything, so step 1 below matters more than any on-page change.

## Market research: who ranks now

For the parts this business sells, searches in Pakistan are answered by:

- **Retail marketplaces:** Daraz and OLX. For example, a 25 W 220 V cooler pump is listed at about Rs 650–1,050, and NTN 6202/6203 bearings at about Rs 1,500–1,700.
- **Indian B2B directories:** IndiaMART and TradeIndia. They rank even for Pakistani queries.
- **Whole-appliance retailers:** Japan Electronics, Mega.pk, Powerhouse Express.

No Pakistani wholesale parts supplier shows up for these searches. That gap is the opportunity: specific searches like "[part] supplier in Pakistan" and "[part] wholesale price in Pakistan", where a focused B2B page can beat a marketplace listing.

Buyers search by specification and in local terms. They use phrases like "25W 220V cooler pump", "cooler swing motor 4W", "4-pin fan capacitor 450V", "6202 / 6203 bearing", and they often add "price in Pakistan".

The Trade Development Authority of Pakistan reports that the country's fan industry is concentrated in Gujranwala and Gujrat. That makes local fan assemblers the closest, highest-value audience.

## Decisions made in code (branch `seo/first-page`)

| Change | Why |
| --- | --- |
| Homepage H1 changed from "Built to run" to "Wholesale appliance parts from Gujranwala, Pakistan: pumps, motors, bearings, timers and heating parts." "Built to run" stays as the large display line. | The old H1 had no topic words. The design is unchanged. |
| Product titles now include "Pakistan" plus a supplier or wholesale term, and use local wording such as "cooler swing motor". | Matches how the market searches and targets the gap where no Pakistani supplier ranks. |
| Product H1s are descriptive, e.g. "LH1020 water cooler pump, 25 W" instead of "Water cooler pump". | The H1 now matches the title and the search wording. |
| New "[part]: wholesale price in Pakistan" section on every product page. It explains how the price is set and links to WhatsApp. | Answers "price in Pakistan" searches without publishing unconfirmed prices. |
| `WholesaleStore` business schema (address, phone, Monday–Saturday 9–5 hours, map, area served) added to the homepage and contact page. | The live site had no local-business schema. It supports the Google Business Profile and local results. |
| Catalogue gets `CollectionPage` + `ItemList` schema. Product schema gets `category` and `manufacturer`. | Gives Google more context about what each page is. |
| Industry titles: "Washing machine Components Supplier" becomes "Washing Machine Parts Supplier in Pakistan". Short descriptions are filled out. | Fixes inconsistent capitalisation and descriptions under 100 characters. |
| Guide titles shortened from 79–84 characters to about 70. | Long titles get cut off in results. |
| The fan industry page states, with its source, that Gujranwala is a fan-manufacturing centre. | Adds unique local relevance to that page. |
| H1s on the catalogue, industries and contact pages now describe the page ("Wholesale appliance parts", "Contact our Gujranwala team"). | The old one-word H1s gave no topic signal. |

The changes come with tests: there are 42 in total and all pass, along with typecheck, lint and the production build.

## Owner actions, in priority order

These happen outside the code and matter more than anything above.

1. **Google Search Console** (this week). Verify a domain property via DNS. Submit `https://www.mbinternationaltraders.store/sitemap.xml`. Use URL Inspection → Request indexing on the homepage, `/products`, `/contact` and the LH1020, capacitor and timer pages.
2. **Google Business Profile.** Claim or create it with the exact name, address, phone and hours used on the site (Monday–Saturday, 9:00–17:00). Choose the category "Wholesaler" or "Electrical supply store", set the website URL and add real photos of stock and the shop front. For "near me" and Gujranwala searches, this matters more than anything else.
3. **Bing Webmaster Tools.** Import from Search Console with one click and submit the sitemap. Bing also feeds some AI assistants.
4. **Citations and links.** Use the same name, address and phone everywhere:
   - Gujranwala Chamber of Commerce & Industry member listing
   - TDAP exporter registration, if the business exports
   - The Facebook page, with the website URL
   - Pakistani business directories
   - Supplier pages on any manufacturer customer's website
   Do not buy links.
5. **Reviews.** Ask real customers (fan and cooler assemblers, workshops) to leave Google reviews. Do not offer incentives.
6. **Catalogue data** (via the admin). Replace the placeholder `-TBC` SKUs with real model numbers. Fill in the specifications that are missing (speed, shaft, µF ranges, bearing sizes such as 6202/6203). Real model numbers are what buyers type into search.
7. **Content.** Add one buying guide per month, aimed at the gaps found above. Suggested topics: "Cooler swing motor: how to match a replacement", "Fan capacitor µF chart for ceiling and pedestal fans", "6202 vs 6203 bearing: sizes for fan and washer motors", "Quartz heater rod sizes and wattages".

## 30-day recheck (around 4 January 2027)

- In Search Console, under Pages → Indexed, at least 20 of the 29 URLs should be indexed. If fewer are, check "Crawled – currently not indexed" and improve those pages first.
- Under Performance → Queries, look for impressions on "supplier in Pakistan" and "price in Pakistan" searches. Those show whether the new titles are working.
- The Google Business Profile should be verified and showing in Maps for "appliance parts Gujranwala".
- If nothing is indexed after 30 days despite a submitted sitemap, the cause is usually authority, not code. Prioritise steps 2, 4 and 5.

## Known limits

- No Google data was available: no Search Console, PageSpeed or CrUX. Ranking positions and search volumes were not measured. The keyword choices are based on SERP observation, not volume data.
- Product schema has no `offers`, because prices are quote-only. Product rich results will not show, which is expected and does not hurt rankings.
- Industry intro copy in production comes from the database. The suggested copy changes have to be made in the admin.
