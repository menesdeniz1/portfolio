# Enes Deniz: personal portfolio site

Source of Mücahid Enes Deniz's one-page portfolio site: hero, about, work experience, featured projects and contact. It uses Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4 and Framer Motion. The repository's GitHub homepage points to a Vercel deployment.

## Design and lineage

- The visual design adapts Brittany Chiang's v4 portfolio ([bchiang7/v4](https://github.com/bchiang7/v4)); the page footer credits it.
- The earlier site started from [leerob/next-mdx-blog](https://github.com/leerob/next-mdx-blog). This September 2026 edition starts a new history; the old blog content, key-like examples and environment files stay out of it, and a private local backup keeps the inherited history.
- This repository does not prove that all framework or template code is Enes Deniz's own work. No blanket third-party licence is granted; dependencies keep their own licences.

## Layout

- `app/page.tsx`: assembles the sections with staggered Framer Motion entry.
- `app/layout.tsx`: metadata, fonts, navigation, social and email sidebars, Vercel Analytics.
- `app/components/`: `Hero`, `About`, `Experience` (tabbed job list), `FeaturedProjects`, `Contact`, plus small shared pieces.
- `public/resume.pdf`: one-page CV without a phone number, linked from the Resume button.
- `next.config.ts` and `mdx-components.tsx`: MDX setup kept from the earlier blog. The optional database-backed redirects run only when `POSTGRES_URL` is set.

Experience and project text lives as data arrays in `app/components/Experience.tsx` and `app/components/FeaturedProjects.tsx`. Edit those to update the site.

## Run

Use Node.js 22:

```sh
npm ci
npm run dev
npm run build
npm start
```

The build downloads Google fonts, so it needs internet access. The repository has no automated tests or CI.

## Scope

Project descriptions are summaries, not measured business outcomes. No private company source code is included.
