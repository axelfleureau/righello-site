/**
 * Il dito scorre la pagina OVUNQUE: in 36 punti, un gesto verticale di tocco (veri eventi touch via CDP) che parte da
 * sinistra, centro e destra, a due altezze, deve spostare la pagina di almeno 120 px. Dove non succede c'e'
 * qualcosa che ruba il gesto (contenitore di scorrimento nascosto, overlay, scroll-snap, touch-action).
 * Difetto reale del 18/12/2026: il piede aveva `overflow-x: hidden` + `overflow-y: visible` (= `auto`) ed era
 * un contenitore di scorrimento: sul telefono non si arrivava in fondo.
 *
 *   PLAYWRIGHT_PATH=<node_modules/playwright> node scripts/check-tocco-scorrimento.mjs https://nuovo.wearerighello.com [/percorso]
 *
 * Formati: iPhone Duo aperto 550x910 e iPhone 390x780. Si ignorano i gesti negli ultimi 8 px (fine pagina).
 * Emulato: non e' un dito vero ne' Safari, ma trova i blocchi strutturali. Esce con 1 se trova gesti bloccati.
 */
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');
const base = (process.argv[2] || 'http://localhost:8788').replace(/\/$/, '');
const path = process.argv[3] || '/';
const FORMATS = [
  ['duo', 550, 910],
  ['iphone', 390, 780],
];

const browser = await chromium.launch({
  executablePath: process.env.CHROME_BIN || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  headless: true,
});
const problems = [];
try {
  for (const [id, w, h] of FORMATS) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
    const page = await ctx.newPage();
    const cdp = await ctx.newCDPSession(page);
    await page.goto(base + path, { waitUntil: 'load', timeout: 60000 });
    await page.addStyleTag({ content: '#iubenda-cs-banner{display:none!important}' });
    await page.waitForTimeout(2500);
    const H = await page.evaluate(() => document.documentElement.scrollHeight);
    const maxY = H - h;
    const stops = 36;
    for (let s = 0; s < stops; s++) {
      const y0 = Math.round((Math.max(0, maxY - 400) * s) / (stops - 1));
      await page.evaluate((y) => window.scrollTo(0, y), y0);
      await page.waitForTimeout(450);
      for (const fx of [0.08, 0.5, 0.92]) {
        for (const fy of [0.3, 0.75]) {
          // il fondo si rilegge a ogni gesto: la pagina puo' crescere o accorciarsi dopo il caricamento di immagini e video
          const { before, maxNow } = await page.evaluate(() => ({ before: window.scrollY, maxNow: document.documentElement.scrollHeight - window.innerHeight }));
          if (before >= maxNow - 8) continue; // fine pagina: non c'e' piu' dove scorrere
          await cdp.send('Input.synthesizeScrollGesture', { x: Math.round(w * fx), y: Math.round(h * fy), yDistance: -250, speed: 900, gestureSourceType: 'touch' });
          await page.waitForTimeout(450);
          const after = await page.evaluate(() => window.scrollY);
          const room = (await page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight)) - before; // quanto spazio restava
          if (after - before < Math.min(120, room - 4)) {
            const who = await page.evaluate(
              ([x, y]) => {
                const el = document.elementFromPoint(x, y);
                const c = [];
                for (let a = el; a && c.length < 5; a = a.parentElement) c.push(a.tagName.toLowerCase() + (typeof a.className === 'string' && a.className ? '.' + a.className.split(' ')[0] : ''));
                return c.join(' < ');
              },
              [Math.round(w * fx), Math.round(h * fy)]
            );
            problems.push(`${id} ${path} y=${Math.round(before)} x=${fx} alt=${fy}: la pagina si e' mossa di ${Math.round(after - before)} px; sotto il dito: ${who}`);
          }
        }
      }
    }
    await ctx.close();
  }
} finally {
  await browser.close();
}

if (problems.length) {
  console.error(`${problems.length} gesti che non scorrono:\n` + problems.slice(0, 20).join('\n'));
  process.exit(1);
}
console.log(`Tocco e scorrimento (${path}): ogni gesto muove la pagina.`);
