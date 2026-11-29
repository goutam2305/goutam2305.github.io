// Dev helper: close-up screenshots of the header logo cursor (light/dark, desktop/phone) from a running preview.
// Usage: node scripts/shot-header.mjs [outDir]   (preview must be running on http://localhost:4173)
import { chromium } from '@playwright/test';
const out = process.argv[2] ?? 'artifacts';
const browser = await chromium.launch({ channel: 'chrome' });
for (const [name, width] of [['desktop', 1280], ['phone', 375]]) {
  for (const theme of ['light', 'dark']) {
    const page = await browser.newPage({ viewport: { width, height: 700 }, deviceScaleFactor: 4, colorScheme: theme });
    await page.addInitScript((t) => { try { localStorage.setItem('goutam-lab-theme', t); } catch (_) {} }, theme);
    await page.goto('http://localhost:4173/#/');
    await page.addStyleTag({ content: '.brand-cursor { animation: none !important; opacity: 1 !important; }' });
    await page.waitForTimeout(600);
    await page.locator('.brand-lockup').screenshot({ path: `${out}/header-${name}-${theme}.png` });
    await page.close();
  }
}
await browser.close();
console.log('ok');
