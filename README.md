# Spendor website

The public website for **Spendor**, a private expense tracker by NurLabs: <https://nurlabs.github.io/spendor-site/>

It has a home page with a small demo of quick add, how it works, the plans and common questions, a pricing page with every feature compared, support with how-tos, the privacy policy and the terms of use.

## Stack

- [Vite](https://vite.dev), React and TypeScript
- [Tailwind CSS](https://tailwindcss.com), with the app's colours, font and 3D icons
- Every page is prerendered to HTML when building, so it works for search engines and loads fast
- Each page gets its own title, description, canonical address, social tags and [structured data](https://schema.org) (the app, its prices, questions and answers, breadcrumbs), plus `sitemap.xml`, `robots.txt` and a web manifest

The site makes no requests to other servers. Keep it that way, because the privacy policy says so.

## Develop

You need Node.js 22.18 or newer.

```bash
npm install
npm run dev       # http://localhost:5173/spendor-site/
npm test
npm run lint
npm run build     # typecheck, build and prerender into dist/
npm run preview   # serve dist/
```

## Where things live

| What | Where |
| --- | --- |
| Name, address, contact, launch status and page titles | `src/data/site.ts` |
| Features on the home page | `src/data/features.ts` |
| Support questions and how-tos | `src/data/faq.ts` |
| Plans, prices and the feature table (keep in step with the app's `src/lib/plans.ts`) | `src/data/plans.ts` |
| Structured data for search engines | `src/data/seo.ts` |
| Privacy policy and terms | `src/content` |
| Colours and shared styles | `src/index.css` |
| Picture shown when a link is shared | `scripts/social.html` |

**Add a page:** create it in `src/pages`, add a `<Route>` in `src/App.tsx` and an entry in `ROUTES` in `src/data/site.ts`.

**Change the privacy policy or terms:** edit them in the app's repo, then copy them here unchanged:

```bash
cp ../spendor/PRIVACY.md src/content/privacy.md
cp ../spendor/TERMS.md src/content/terms.md
```

**Change the share picture:** edit `scripts/social.html`, open it in a 1200 × 630 window and save a screenshot as `public/img/social.png`.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which lints, tests, builds and publishes to GitHub Pages. In the repo's **Settings → Pages**, the source has to be **GitHub Actions**.

For a custom domain, build with `BASE_PATH=/` and change `url` in `src/data/site.ts`.

## License

© 2026 NurLabs. All rights reserved. See [LICENSE](LICENSE).
