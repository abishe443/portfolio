# Portfolio release record

## Launch guide review following 7a72fc9

Reference: [Post-Development, Launch & SEO](https://app.notion.com/p/saphalkatuwal/Post-Development-Launch-SEO-445752bb27cd81939154f6362ef82d0a). The eleven direct guides were readable in the public browser. For the restricted P1 page, measure mobile and desktop with Lighthouse 12.8.2 on Next.js production builds. LCP, CLS and blocking time are lab observations. Use field data for INP when available.

Rollback checkpoint: backup/pre-guides-7a72fc9. The last confirmed production version before this change is 7a72fc9. Use the corresponding Vercel deployment if rollback is needed. No schema migrations, account changes or new services are required.

### Changes and evidence

- The terminal now includes the featured NEPAL 360 demo. Ctrl+K and the footer expose the portfolio case study directly. The case study links back to the work section.
- The homepage description, sharing colors and machine-readable references reflect the visible work. The project list no longer assumes authorship of a third-party destination. Check canonical links, page-specific JSON-LD, social images and the public CV with tests/launch.mjs.
- Fixed a drawer that retained a body scroll lock after crossing the desktop breakpoint. Checked keyboard search, Escape, skip link, forced colors, reduced motion, drawer state and overflow in Chrome. Tested 320, 360, 375, 390, 412, 430, 480, 600, 768, 820, 1024, 1280, 1366, 1440, 1536, 1920 and 2560 CSS pixels plus 844 by 390 landscape.
- The site is public and has no login, payments, uploads or customer database. The optional Formspree integration sends the typed contact fields only on submission. Prevent concurrent submits, reject redirects and stop waiting after 15 seconds. A timeout gives no proof of delivery. No tracking, public customer records or private keys belong in this repository. Review Formspree quotas, retention and spam controls before enabling it. No paid integrations were added.
- Search verification is optional. No Google or Bing property access, submissions, ranking metrics, AI citations, production mailbox delivery or provider spending limits have been verified. No external campaign or analytics was activated.

### Current test record

Three local mobile Lighthouse runs per version. Baseline scores were 83, 69 and 91. Candidate scores were 75, 86 and 92. Median performance moved from 83 to 86, median total blocking time from 420 to 300 ms, and median LCP remained 3.0 seconds. Candidate CLS ranged from 0 to 0.003. Desktop scored 98 with LCP 0.8 s and CLS 0.002 in one candidate run. A desktop baseline outlier of 0.736 CLS did not reproduce in two follow-up measurements, so no causal improvement is claimed. All measured versions scored 100 for accessibility, best practices and SEO. Performance still varies. Recheck mobile LCP on real devices.

Chrome and Edge both passed the viewport and interaction checks. Synthetic Google and Bing values were verified on an isolated build. Invalid form data focused the name field, a mock failure retained the message and a successful retry cleared it. Duplicate submits issued only one request per attempt. No live submission or analytics occurred. Actual search console ownership is pending.

### Search and distribution plan

Use English for the current site. For the name query, direct readers to the homepage to verify study, skills, work and CV. For portfolio implementation questions, direct readers to the case study and the source. Keep the external Nepal travel guide as a project link. Do not create destination pages on the portfolio or claim local business eligibility without real customer-facing services.

Suggested GitHub profile text: BIT student in Nepal learning cloud deployment and full-stack web development. Explore my work at https://www.abishekkhanal.com.np/.

Suggested repository topics: personal-portfolio, nextjs, typescript, accessibility, web-performance. For an optional LinkedIn post, show a short keyboard walkthrough from Ctrl+K to the case study. Explain the mobile drawer fix and link to the case study. These are unpaid drafts for review. Do not automate posting, reviews or link exchanges.

### Maintenance

Within 24 to 48 hours run the public smoke test, check Vercel errors and verify the latest deployment SHA. After seven days inspect search coverage and broken links. After 30 days compare equivalent date ranges in verified search tools. Record the page, query, country, device, impressions, clicks and CTR. Leave unknown values blank. For AI results keep the exact question, date, answer source and visible citations only. At 90 days check résumé freshness, dependency support, hosting costs, rollback readiness and whether the case study still matches the implementation.

## Archived release 7a72fc9

## Scope and rollback

Released from 95ea8b9. GitHub reported Vercel success for that baseline. The recovery branch is backup/pre-launch-95ea8b9. The public site already uses https://www.abishekkhanal.com.np/. The visible Notion launch checklist was available. Its linked guides and results page were inaccessible.

Changes include variable fonts from the same families, corrected portrait sizing, a command button label derived from its visible text, route-specific structured data, a preview indexing guard, limited CSP directives, Formspree endpoint validation and a patched PostCSS override. No public account, DNS, contact destination or analytics changes.

## Measurements

Single Lighthouse 12.8.2 mobile lab runs in headless Chrome on Windows. Local Next.js production servers used ports 3235 and 3240. The public run used the www domain. Machine load, network and cache vary. Repeat at least three times on the same hardware before treating these differences as stable. No real-user measurements were available.

| Build | Performance | FCP | LCP | Total blocking time |
| --- | ---: | ---: | ---: | ---: |
| Local 95ea8b9 | 58 | 2.2 s | 3.8 s | 1470 ms |
| Public baseline | 61 | 1.9 s | 3.0 s | 2180 ms |
| Local candidate | 87 | 1.8 s | 2.9 s | 300 ms |

Accessibility, best practices and SEO each scored 100 on all three runs. LCP remains above 2.5 s. The portrait is the measured LCP element. Investigate render-blocking CSS and hydration before shortening the approved animation. Lab blocking time does not measure field INP.

## Evidence

- Fresh npm ci and both production builds succeeded on Node 22.17.0. Lint, type checks and route tests passed. npm audit went from one high and one moderate to zero reported findings. Recheck the PostCSS override on Next.js upgrades. Plan an ESLint upgrade with compatible Next.js tooling.
- Chrome and Edge at 1366, 1024, 768, 390 and 320 CSS pixels. Checked command dialog, Escape, portrait, theme switching and mobile navigation. No horizontal overflow measured. Desktop and phone screenshots captured locally. Physical phones, Safari, Firefox and assistive technology remain unverified.
- Two public resolvers returned records for apex and www. HTTP apex redirected via HTTPS apex to HTTPS www with 308 responses. The live home, project, CV, Open Graph image, robots, sitemap, manifest and llms.txt returned 200. The trailing slash redirected and an unknown URL returned 404. Vercel cache HIT and HSTS observed. The default Vercel hostname also serves the page. Keep canonical URLs on www.
- Local preview configuration returned X-Robots-Tag noindex, nofollow. Verify actual preview responses and Vercel environment settings before release. Production smoke tests also check CSP and indexing. No live messages sent. Formspree delivery and privacy terms need verification if enabled.

## Discovery and maintenance

The audience includes internship reviewers and collaborators. [Brittany Chiang](https://brittanychiang.com/) foregrounds engineering experience. [Josh Comeau](https://www.joshwcomeau.com/) foregrounds educational material. This portfolio should demonstrate learning through working projects and verifiable education. Avoid implying professional cloud experience.

| Visitor question | Destination and evidence |
| --- | --- |
| Who is Abishek Khanal? | Homepage, BIT education, learning journey and CV |
| Can I try his work? | Featured NEPAL 360 demo and map |
| How was this site built? | /projects/developer-console and the linked repository |
| How do I reach him? | Contact email and verified social links |

No search rankings, AI citations or indexing claims were verified. Once authorized, confirm domain ownership and submit /sitemap.xml separately in [Google Search Console](https://search.google.com/search-console) and [Bing Webmaster Tools](https://www.bing.com/webmasters/). Record submission and index coverage independently. Consider adding the www link to the public GitHub repository and LinkedIn profile at no additional cost with account approval. No local business listing is indicated.

Before publishing, verify provider settings, preview deployment SHA, logs, link checks, form destination and rollback deployment. After publishing, repeat the smoke test and Lighthouse against www. Review errors, indexing, performance and CV downloads 24 to 48 hours after launch. No review has been scheduled or paid services enabled.
