# Portfolio release record

## Scope and rollback

Local candidate based on 95ea8b9. GitHub reported Vercel success for that baseline. The recovery branch is backup/pre-launch-95ea8b9. The public site already uses https://www.abishekkhanal.com.np/. The visible Notion launch checklist was available. Its linked guides and results page were inaccessible.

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
