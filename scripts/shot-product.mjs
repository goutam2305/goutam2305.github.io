// Dev helper: screenshots of the EasyViewer page top (buttons + media viewer) at desktop and phone, light and dark.
// Usage: node scripts/shot-product.mjs [outDir]   (preview must be running on http://localhost:4173)
import { chromium } from '@playwright/test';
const out = process.argv[2] ?? 'artifacts';
const browser = await chromium.launch({ channel: 'chrome' });
for (const [name, width, height] of [['desktop', 1366, 900], ['phone', 375, 1400]]) {
  for (const theme of ['light', 'dark']) {
    const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1, colorScheme: theme });
    await page.addInitScript((t) => { try { localStorage.setItem('goutam-lab-theme', t); } catch (_) {} }, theme);
    await page.goto('http://localhost:4173/#/tools/easyviewer');
    await page.waitForTimeout(900);
    await page.screenshot({ path: `${out}/product-${name}-${theme}.png` });
    if (name === 'desktop' && theme === 'dark') {
      await page.getByRole('button', { name: 'Next' }).click();
      await page.waitForTimeout(400);
      await page.screenshot({ path: `${out}/product-${name}-${theme}-shot2.png` });
    }
    console.log(name, theme, await page.evaluate(() => [document.documentElement.scrollWidth, innerWidth]));
    await page.close();
  }
}
await browser.close();
