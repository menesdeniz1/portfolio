# Enes Deniz: personal portfolio site

Source of Mücahid Enes Deniz's one-page portfolio: experience, projects, skills and contact, with a one-page resume PDF. It is a static Next.js 16 site (App Router, React 19, TypeScript, Tailwind CSS 4) deployed on Vercel.

## Where things live

- `app/content.ts`: every claim on the site (profile, highlights, jobs, projects, skills, education). Edit this file to change the text; the page reads nothing else.
- `app/page.tsx` and `app/layout.tsx`: the page, the header and footer, metadata and the `Person` structured data.
- `app/opengraph-image.tsx`, `app/icon.svg`, `app/robots.ts`, `app/sitemap.ts`: the social preview image, the favicon and the crawler files, generated at build time.
- `app/site.ts`: the canonical site URL. On Vercel it comes from `VERCEL_PROJECT_PRODUCTION_URL`, so a custom domain added there becomes the canonical URL without a code change; elsewhere it falls back to the current Vercel address.
- `resume/resume.html`: the source of `public/resume.pdf`. Run `npm run resume` after editing it; the script prints the PDF in Chromium and fails if the result is not exactly one page.
- `public/projects/`: project screenshots.

The design uses the system colour scheme (light and dark), one accent colour and Inter. The page ships no client components of its own; Vercel Analytics is the only script added on top of Next.js.

## Run

Use Node.js 22:

```sh
npm ci
npm run dev        # development server
npm run build      # production build (downloads Google Fonts, needs internet)
npm start          # serve the production build
```

## Checks

```sh
npm run typecheck
npm run build
npx playwright install chromium   # once
npm run test:e2e
```

`npm run test:e2e` serves the production build and runs `tests/site.spec.ts` on a desktop and a phone viewport. The tests check that every in-page link has a target, that the page does not scroll sideways, that axe finds no WCAG 2.1 AA violations in the light or dark theme, that no request fails, that the canonical URL, preview image, structured data, robots file and sitemap are served, and that neither the page nor the resume contains a phone number or a claim that contradicts the agreed career facts.

GitHub Actions runs the same checks on every push (`.github/workflows/ci.yml`).

## History and licence

Earlier editions adapted Brittany Chiang's v4 design ([bchiang7/v4](https://github.com/bchiang7/v4)) and started from [leerob/next-mdx-blog](https://github.com/leerob/next-mdx-blog). The December 2026 redesign replaced that design and removed the MDX and database code; commits from September 2026 still contain them. No blanket licence is granted for this repository; dependencies keep their own licences.

## Scope

Work figures (factory count, inspection agreement rate, measurement tolerance, cost reduction) are the employer's measurements; the EUR figure is a management projection and the site says so. No employer source code is included.
