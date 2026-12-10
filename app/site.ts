// Vercel sets VERCEL_PROJECT_PRODUCTION_URL at build time to the production
// domain (a custom domain once one is added). Outside Vercel the current
// production address is used.
export const SITE_URL = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : 'https://portfolio-dgfg.vercel.app';
