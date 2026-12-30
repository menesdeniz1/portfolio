# Enes Deniz: personal portfolio site

Source of Mücahid Enes Deniz's one-page portfolio: experience, projects, skills and contact, with a one-page resume PDF. It is a static Next.js 16 site (App Router, React 19, TypeScript, Tailwind CSS 4) deployed on Vercel at [portfolio-dgfg.vercel.app](https://portfolio-dgfg.vercel.app).

The site is built by directing AI coding agents; the commit history records the agent as author or co-author of every commit after the first snapshot.

## Where things live

- `app/content.ts`: the profile, highlights, jobs, projects, skills, education and languages. Edit this file to change that content.
- `app/page.tsx` and `app/layout.tsx`: the page, header and footer, metadata and the `Person` structured data. A few fixed texts also live here, such as the "How I work" paragraph, the page title, and the employer and school in the structured data.
- `app/opengraph-image.tsx`, `app/icon.svg`, `app/robots.ts`, `app/sitemap.ts`: the social preview image, the favicon and the crawler files.
- `app/site.ts`: the canonical site URL. On Vercel it comes from `VERCEL_PROJECT_PRODUCTION_URL`, so a custom domain added there becomes the canonical URL without a code change; elsewhere it falls back to the current Vercel address.
- `resume/resume.html`: the source of `public/resume.pdf`. It is written separately from `app/content.ts`, so update both when a fact changes.
- `public/projects/`: project screenshots.

The design follows the system colour scheme (light and dark), with one accent colour and Inter. The page has no client components of its own and uses Vercel Analytics.

## Run

Use Node.js 22:

```sh
npm ci
npm run dev        # development server
npm run build      # production build (downloads Google Fonts, needs internet)
npm start          # serve the production build
```

To rebuild the resume PDF after editing `resume/resume.html`:

```sh
npx playwright install chromium   # once
npm run resume
```

The script prints the PDF in Chromium and fails if the result is not exactly one page. Commit the new `public/resume.pdf` with the HTML.

## Checks

```sh
npm run typecheck
npm run build
npx playwright install chromium   # once
npm run test:e2e
```

`npm run test:e2e` serves the production build and runs `tests/site.spec.ts` on a desktop and a phone viewport. It checks that:

- every in-page link has a target and the page does not scroll sideways;
- axe reports no violations for its WCAG 2.0 A/AA and 2.1 AA rules, in the light and dark themes;
- the page loads without failed requests or console errors;
- the canonical URL, preview image, structured data, robots file, sitemap and resume PDF are served;
- the visible page text and `resume/resume.html` contain no phone number and none of a short list of phrases that contradict the agreed career facts. The generated PDF is not scanned.

GitHub Actions runs the type check, build and these tests on every push and on pull requests to `main` (`.github/workflows/ci.yml`).

## History and licence

Earlier editions adapted Brittany Chiang's v4 design ([bchiang7/v4](https://github.com/bchiang7/v4)) and started from [leerob/next-mdx-blog](https://github.com/leerob/next-mdx-blog). The December 2026 redesign replaced that design and removed the MDX and database code; commits before the redesign still contain them. No blanket licence is granted for this repository; dependencies keep their own licences.

## Scope

The work figures (factory count, inspection agreement rate, measurement tolerance, cost reduction) are the employer's own; the EUR figure is a management projection and the site says so. No employer source code is included.
