# Abishek Khanal | Portfolio

[Abishek Khanal’s portfolio](https://www.abishekkhanal.com.np/) · [NEPAL 360 walkthrough](https://www.abishekkhanal.com.np/projects/nepal-360) · [Developer Console case study](https://www.abishekkhanal.com.np/projects/developer-console)

Abishek is a BIT student learning cloud deployment and full-stack development. The homepage features NEPAL 360, a downloadable CV, a keyboard command menu and a small terminal. The case study explains the portfolio implementation.

## Local development

Use Node 22 and npm. From a fresh checkout, run `npm ci` and `npm run dev`. Open http://localhost:3000. Next.js 15 renders the homepage and case study at build time using React 19, TypeScript and Tailwind CSS. The build downloads Google Fonts and serves them locally. Use a trusted certificate store on managed networks.

Edit profile, project, skill and education data in `src/data`. Keep the featured work list separate from the case study routes. Keep `public/llms.txt` and the sitemap modification date aligned with genuine content changes. Replace the public CV only with an approved PDF. Public files and all NEXT_PUBLIC variables can be read by visitors.

No local environment file is required. See `.env.example` for optional settings. The canonical origin defaults to the www domain. Without a valid Formspree endpoint, email and social links remain available. Configure a separate test endpoint for previews or leave it empty. Do not submit test data to a production mailbox.

## Search verification without tracking

If a search provider requests HTML verification, set GOOGLE_SITE_VERIFICATION or BING_SITE_VERIFICATION in the Vercel production environment. Enter only the content value from the provider's verification tag. Redeploy and verify ownership with that provider. These public tokens do not collect visitor data. No analytics script or tracking cookies are required. Preview builds omit the verification tags.

Submit https://www.abishekkhanal.com.np/sitemap.xml separately to each verified property. Inspect the homepage and case study, then record processing and indexing separately. Use the provider's aggregate performance reports for clicks, impressions and CTR. The site does not record visitor activity or conversions.

## Verification

Run `npm run lint`, `npm run typecheck`, `npm audit`, then `npm run build`. Stop any development server using the same .next directory first. Run `npm start -- -H 127.0.0.1 -p 3240` and in another terminal run `node --test tests/launch.mjs`. Set TEST_ORIGIN for another URL and TEST_PREVIEW=1 for Vercel Preview builds. The smoke test only reads public routes.

## Deployment and recovery

The public repository is [abishe443/portfolio](https://github.com/abishe443/portfolio). Check the Vercel project, Git integration and production branch before publishing. Use the Next.js preset, npm ci, npm run build and the automatic Next.js output. Verify a branch deployment is classified as [Preview](https://vercel.com/docs/deployments/environments) and matches the intended SHA before merging into main. Check Vercel logs, indexing headers and the smoke tests. Keep the apex redirect to www. Preserve mail and unrelated DNS records.

For rollback, promote the previous known-good production deployment in Vercel, then revert the release commit on GitHub through review. Never rewrite shared history. If a preview is inaccessible, check Deployment Protection before changing anything. If the CV link disappears, check the file path and rebuild.

See [release checks](RELEASE.md) for evidence and outstanding work.
