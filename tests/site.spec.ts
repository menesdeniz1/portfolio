import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

// Vercel injects /_vercel/insights/script.js only on its own hosting, so a
// local server answers 404 for it. Every other failed request is a defect.
const isVercelInsights = (url: string) => new URL(url).pathname.startsWith('/_vercel/insights');

// These phrases contradict the agreed career facts (see app/content.ts).
// If one appears, the site states something that is not true.
const FORBIDDEN_CLAIMS = [/submillimet/i, /six factories/i, /code review/i, /sole developer of/i];

// A Turkish mobile number in any common spelling. The phone number must never
// be published on the site.
const PHONE = /(\+90|\b0)?[\s(]*5\d{2}[\s)]*\d{3}[\s-]*\d{2}[\s-]*\d{2}\b/;

test('every section the navigation points to exists, with a heading', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Mücahid Enes Deniz');

  const anchors = await page.locator('a[href^="#"]').evaluateAll((els) => els.map((a) => a.getAttribute('href')!));
  expect(anchors.length).toBeGreaterThan(0);
  for (const href of new Set(anchors)) {
    await expect(page.locator(href), `${href} has no target`).toHaveCount(1);
  }
  for (const id of ['experience', 'projects', 'skills', 'contact']) {
    await expect(page.locator(`#${id} h2`)).toBeVisible();
  }
});

test('the page fits the viewport without horizontal scrolling', async ({ page }) => {
  await page.goto('/');
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
});

for (const colorScheme of ['light', 'dark'] as const) {
  test(`no axe violations in the ${colorScheme} theme`, async ({ page }) => {
    await page.emulateMedia({ colorScheme });
    await page.goto('/');
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
    expect(results.violations.map((v) => `${v.id}: ${v.nodes.length} node(s)`)).toEqual([]);
  });
}

test('the page loads without failed requests or console errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('response', (res) => {
    if (res.status() >= 400 && !isVercelInsights(res.url())) errors.push(`${res.status()} ${res.url()}`);
  });
  // A failed request also logs "Failed to load resource"; the response
  // listener above already judged it, with its URL.
  page.on('console', (msg) => {
    if (msg.type() === 'error' && !/Failed to load resource/.test(msg.text()) && !msg.text().includes('/_vercel/insights')) errors.push(msg.text());
  });
  page.on('pageerror', (err) => errors.push(err.message));
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  expect(errors).toEqual([]);
});

test('search engines get a canonical URL, a preview image and structured data', async ({ page, request }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Mücahid Enes Deniz/);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /computer vision/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /^https:\/\//);

  const ogImage = await page.locator('meta[property="og:image"]').getAttribute('content');
  expect(ogImage).toBeTruthy();
  const og = await request.get(new URL(ogImage!).pathname);
  expect(og.status()).toBe(200);
  expect(og.headers()['content-type']).toBe('image/png');

  const jsonLd = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!);
  expect(jsonLd['@type']).toBe('Person');
  expect(jsonLd.name).toBe('Mücahid Enes Deniz');

  const robots = await (await request.get('/robots.txt')).text();
  expect(robots).toMatch(/Sitemap: https:\/\/.+\/sitemap\.xml/);
  expect((await request.get('/sitemap.xml')).status()).toBe(200);
});

test('no resume file is published', async ({ page, request }) => {
  expect((await request.get('/resume.pdf')).status()).toBe(404);
  await page.goto('/');
  await expect(page.locator('a[href$=".pdf"]')).toHaveCount(0);
});

test('the site publishes no phone number and no contradicted claim', async ({ page }) => {
  await page.goto('/');
  const text = await page.locator('body').innerText();
  expect(text, 'the site contains a phone number').not.toMatch(PHONE);
  for (const claim of FORBIDDEN_CLAIMS) expect(text, `the site says ${claim}`).not.toMatch(claim);
});
