/**
 * Controllo dei formati (esce con codice 1 se trova problemi), lanciabile per pagina o per formato:
 *
 *   PLAYWRIGHT_PATH=<cartella node_modules/playwright> node scripts/check-formati.mjs https://nuovo.wearerighello.com
 *   node scripts/check-formati.mjs http://localhost:8788 --solo=/servizi --formato=duo
 *
 * Per ogni pagina e formato (1440x900, 1024x620, iPad, 550x910 iPhone Duo aperto, 390x664, 367x568, 320x568) controlla:
 *   1. nessuno scorrimento orizzontale della pagina;
 *   2. nessun testo visibile sotto gli 11 px (esclusi i nascosti ai lettori di schermo);
 *   3. nessun testo tagliato dal suo contenitore (altezza o larghezza del contenuto oltre quella visibile, con `overflow: hidden`).
 * Usa il Chrome installato (nessun download); `CHROME_BIN` per un altro percorso. Emulato: non prova l'inerzia del dito.
 */
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');

const base = (process.argv[2] || 'http://localhost:8788').replace(/\/$/, '');
const only = process.argv.find((a) => a.startsWith('--solo='))?.slice(7);
const onlyFmt = process.argv.find((a) => a.startsWith('--formato='))?.slice(10);

const PAGES = [
  '/', '/servizi', '/servizi/marketing', '/servizi/agenti-ai', '/agenzia-marketing-pordenone', '/marketing-hotel-friuli', '/gestionali-su-misura', '/video-production-pordenone', '/social-media-pordenone', '/sviluppo-app-pordenone', '/software-house-mestre',
  '/chi-siamo', '/contatti', '/progetti', '/progetti/tetha', '/buffr', '/incentivi-hospitality-fvg-2026', '/bando-intelligenza-artificiale-fvg-2026',
];
const FORMATS = [
  { id: 'desktop', w: 1440, h: 900, touch: false },
  { id: 'laptop', w: 1024, h: 620, touch: false },
  { id: 'ipad', w: 1024, h: 768, touch: true },
  { id: 'duo', w: 550, h: 910, touch: true },
  { id: 'iphone', w: 390, h: 664, touch: true },
  { id: 'duo-chiuso', w: 367, h: 568, touch: true },
  { id: 'piccolo', w: 320, h: 568, touch: true },
];

const browser = await chromium.launch({
  executablePath: process.env.CHROME_BIN || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  headless: true,
});
const problems = [];
try {
  for (const f of FORMATS) {
    if (onlyFmt && f.id !== onlyFmt) continue;
    const ctx = await browser.newContext({ viewport: { width: f.w, height: f.h }, isMobile: f.touch && f.w < 800, hasTouch: f.touch });
    const page = await ctx.newPage();
    for (const path of PAGES) {
      if (only && path !== only) continue;
      await page.goto(base + path, { waitUntil: 'load', timeout: 60000 });
      await page.waitForTimeout(1500);
      await page.addStyleTag({ content: '#iubenda-cs-banner{display:none!important}' }); // l'avviso cookie si prova a parte
      const H = await page.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < H; y += f.h * 0.8) {
        await page.evaluate((yy) => window.scrollTo(0, yy), y);
        await page.waitForTimeout(60);
      }
      await page.waitForTimeout(500);
      const r = await page.evaluate(() => {
        const out = { overflowX: 0, small: [], clipped: [] };
        // `clientWidth`, non `innerWidth`: nell'emulazione mobile `innerWidth` si allarga insieme alla pagina e l'overflow sparirebbe
        out.overflowX = document.documentElement.scrollWidth - document.documentElement.clientWidth;
        const visible = (el) => {
          const s = getComputedStyle(el);
          if (s.display === 'none' || s.visibility === 'hidden' || parseFloat(s.opacity) === 0) return false;
          const r = el.getBoundingClientRect();
          return r.width > 1 && r.height > 1;
        };
        for (const el of document.querySelectorAll('body *')) {
          if (!el.childNodes.length) continue;
          const own = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim().length > 1);
          if (!own || !visible(el) || el.closest('[aria-hidden="true"], .sr-only, svg, #iubenda-cs-banner, script, style')) continue;
          const s = getComputedStyle(el);
          if (parseFloat(s.fontSize) < 11 && s.display !== 'none') out.small.push(`${el.tagName.toLowerCase()}.${String(el.className).slice(0, 30)} ${s.fontSize} "${el.textContent.trim().slice(0, 24)}"`);
          if ((s.overflow === 'hidden' || s.overflowX === 'hidden') && el.scrollWidth > el.clientWidth + 2 && !/ellipsis/.test(s.textOverflow) && el.clientWidth > 40 && own) {
            if (!el.closest('.wall, .mf__marquee, .carousel-wrapper, [class*="marquee"], [class*="carousel"], .logo-track')) out.clipped.push(`${el.tagName.toLowerCase()}.${String(el.className).slice(0, 30)} ${el.scrollWidth}>${el.clientWidth} "${el.textContent.trim().slice(0, 24)}"`);
          }
        }
        out.small = [...new Set(out.small)].slice(0, 5);
        out.clipped = [...new Set(out.clipped)].slice(0, 5);
        return out;
      });
      if (r.overflowX > 1) problems.push(`${f.id} ${path}: scorrimento orizzontale di ${r.overflowX}px`);
      for (const s of r.small) problems.push(`${f.id} ${path}: testo piccolo ${s}`);
      for (const s of r.clipped) problems.push(`${f.id} ${path}: testo tagliato ${s}`);
    }
    await ctx.close();
  }
} finally {
  await browser.close();
}

if (problems.length) {
  console.error(`${problems.length} problemi:\n` + problems.join('\n'));
  process.exit(1);
}
console.log('Formati: nessun problema.');
