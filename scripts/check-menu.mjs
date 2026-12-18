/**
 * Il menu del telefono si apre davvero: a ogni larghezza sotto 1024 px, un tocco sul pulsante deve mostrare
 * il pannello (altezza > 200 px, voci visibili e cliccabili), anche dopo aver scorso la pagina.
 * (Difetto reale del 18/12/2026: un `transform` sull'<header> rendeva il pannello `fixed` alto come la barra.)
 *
 *   PLAYWRIGHT_PATH=<node_modules/playwright> node scripts/check-menu.mjs https://nuovo.wearerighello.com
 */
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');
const base = (process.argv[2] || 'http://localhost:8788').replace(/\/$/, '');
const browser = await chromium.launch({ executablePath: process.env.CHROME_BIN || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true });
const problems = [];
try {
  for (const [id, w, h] of [['duo', 550, 910], ['iphone', 390, 780], ['duo-chiuso', 367, 568], ['ipad-vert', 820, 1180], ['largo', 1000, 700]]) {
    for (const scrollY of [0, 1500]) {
      const ctx = await browser.newContext({ viewport: { width: w, height: h }, isMobile: w < 800, hasTouch: true });
      const page = await ctx.newPage();
      await page.goto(base + '/', { waitUntil: 'load', timeout: 60000 });
      await page.addStyleTag({ content: '#iubenda-cs-banner{display:none!important}' });
      await page.waitForTimeout(1500);
      if (scrollY) {
        await page.evaluate((y) => window.scrollTo(0, y), scrollY);
        await page.waitForTimeout(600);
        // la barra si nasconde scorrendo in basso: si risale un poco, come farebbe chi cerca il menu
        await page.evaluate(() => window.scrollBy(0, -250));
        await page.waitForTimeout(900);
      }
      const burger = page.locator('button.burger');
      if (!(await burger.isVisible())) { problems.push(`${id} scroll ${scrollY}: il pulsante del menu non si vede`); await ctx.close(); continue; }
      await burger.tap();
      await page.waitForTimeout(1200);
      const r = await page.evaluate(() => {
        const m = document.querySelector('#mobile-menu');
        const b = m.getBoundingClientRect();
        const links = [...m.querySelectorAll('a[href]')].filter((a) => { const r = a.getBoundingClientRect(); return r.height > 10 && r.top >= 0 && r.bottom <= innerHeight + 1; });
        return { h: Math.round(b.height), top: Math.round(b.top), vis: getComputedStyle(m).visibility, visibleLinks: links.length };
      });
      if (r.h < 200 || r.vis !== 'visible' || r.visibleLinks < 3) problems.push(`${id} scroll ${scrollY}: menu aperto ma non si vede (altezza ${r.h}, voci visibili ${r.visibleLinks}, visibilita ${r.vis})`);
      await ctx.close();
    }
  }
} finally {
  await browser.close();
}
if (problems.length) { console.error(`${problems.length} problemi:\n` + problems.join('\n')); process.exit(1); }
console.log('Menu del telefono: si apre e si vede a ogni larghezza.');
