// Renders resume/resume.html to public/resume.pdf with Chromium and fails
// if the result is not exactly one A4 page.
import { chromium } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const source = `${root}resume/resume.html`;
const target = `${root}public/resume.pdf`;

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(`file://${source}`);
await page.pdf({ path: target, format: 'A4', preferCSSPageSize: true, printBackground: false });
await browser.close();

const pages = (readFileSync(target, 'latin1').match(/\/Type\s*\/Page[^s]/g) ?? []).length;
if (pages !== 1) {
  console.error(`resume.pdf has ${pages} pages; it must fit on one.`);
  process.exit(1);
}
console.log(`Wrote ${target} (1 page)`);
