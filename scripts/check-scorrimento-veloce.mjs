/**
 * Prova di stress: chi arriva sul sito e comincia subito a scorrere in fretta, con rete e CPU lente.
 *
 *   PLAYWRIGHT_PATH=<node_modules/playwright> node scripts/check-scorrimento-veloce.mjs https://nuovo.wearerighello.com [--solo=/]
 *
 * Per ogni formato (iPhone Duo aperto 550x910, iPhone 390x780, desktop 1440x900):
 *  1. apre la pagina con rete lenta e CPU rallentata (4x) e, SENZA aspettare il caricamento, scorre a raffiche
 *     avanti e indietro (salti di 900-1800 px ogni 25 ms);
 *  2. aspetta che il sito sia pronto, poi si ferma in 24 punti della pagina;
 *  3. in ogni punto cerca testi che si sovrappongono (rettangoli di righe diverse che si coprono per oltre
 *     il 35 % del piu' piccolo) e errori in console.
 * `PROVA_DIFETTO=1` inserisce di proposito due righe sovrapposte: il controllo deve fallire.
 * Esce con 1 se trova sovrapposizioni o errori. Emulato: non prova l'inerzia vera del dito.
 */
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');

const base = (process.argv[2] || 'http://localhost:8788').replace(/\/$/, '');
const only = process.argv.find((a) => a.startsWith('--solo='))?.slice(7) ?? '/';
const FORMATS = [
  { id: 'duo', w: 550, h: 910, touch: true },
  { id: 'iphone', w: 390, h: 780, touch: true },
  { id: 'desktop', w: 1440, h: 900, touch: false },
];

const browser = await chromium.launch({
  executablePath: process.env.CHROME_BIN || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  headless: true,
  args: process.env.CHROME_ARGS ? process.env.CHROME_ARGS.split(' ') : [],
});
const problems = [];
try {
  for (const f of FORMATS) {
    const ctx = await browser.newContext({ viewport: { width: f.w, height: f.h }, isMobile: f.touch && f.w < 800, hasTouch: f.touch });
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(String(e).slice(0, 160)));
    const cdp = await ctx.newCDPSession(page);
    await cdp.send('Network.enable');
    await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 400 * 1024, uploadThroughput: 200 * 1024 });
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    await page.goto(base + only, { waitUntil: 'commit' });
    await page.waitForTimeout(1200);
    for (let i = 0; i < 40; i++) {
      await page.evaluate((y) => window.scrollBy(0, y), 900 + Math.random() * 900).catch(() => {});
      await page.waitForTimeout(25);
    }
    for (let i = 0; i < 25; i++) {
      await page.evaluate(() => window.scrollBy(0, -1400)).catch(() => {});
      await page.waitForTimeout(20);
    }
    await page.waitForLoadState('load', { timeout: 90000 }).catch(() => {});
    await page.waitForTimeout(4000);
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
    await page.addStyleTag({ content: '#iubenda-cs-banner{display:none!important}' });
    if (process.env.PROVA_DIFETTO) {
      // dimostra che il controllo sa fallire: due righe di testo una sopra l'altra in cima alla pagina
      await page.evaluate(() => {
        for (const [t, top, left] of [['Riga di prova uno', 300, 20], ['Riga di prova due', 312, 110]]) {
          const p = document.createElement('p');
          p.textContent = t;
          p.style.cssText = `position:absolute;left:${left}px;top:${top}px;z-index:99999;margin:0;font-size:24px;color:#fff`;
          document.body.appendChild(p);
        }
      });
    }
    const H = await page.evaluate(() => document.documentElement.scrollHeight);
    const stops = 24;
    for (let s = 0; s < stops; s++) {
      const y = Math.round(((H - f.h) * s) / (stops - 1));
      // arrivo veloce: due salti e poi fermo
      await page.evaluate((yy) => window.scrollTo(0, yy), Math.max(0, y - 600));
      await page.waitForTimeout(30);
      await page.evaluate((yy) => window.scrollTo(0, yy), y);
      await page.waitForTimeout(500);
      const hits = await page.evaluate((dbg) => {
        const rects = [];
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        let n;
        while ((n = walker.nextNode())) {
          const t = n.textContent.trim();
          if (t.length < 2) continue;
          const el = n.parentElement;
          if (!el || el.closest('script,style,svg,[aria-hidden="true"],.sr-only,#iubenda-cs-banner,.mf__marquee,.partners-strip,header,.rl-scroll-rail')) continue;
          // il contenuto di un <details> chiuso non si vede (il suo riquadro resta nel DOM)
          if (el.closest('details:not([open])') && !el.closest('summary')) continue;
          // opacita' vera (prodotto degli antenati) ed esclusione degli elementi fissi (barra in basso, cookie): coprono per scelta
          let op = 1, fixed = false, hiddenEl = false;
          for (let a = el; a && a !== document.documentElement; a = a.parentElement) {
            const c = getComputedStyle(a);
            op *= parseFloat(c.opacity);
            if (c.position === 'fixed') fixed = true;
            if (c.visibility === 'hidden' || c.display === 'none') hiddenEl = true;
          }
          if (fixed || hiddenEl || op < 0.05) continue;
          const range = document.createRange();
          range.selectNodeContents(n);
          for (const r of range.getClientRects()) {
            if (r.width < 6 || r.height < 6) continue;
            if (r.bottom < 0 || r.top > innerHeight || r.right < 0 || r.left > innerWidth) continue;
            // il riquadro di una riga include lo spazio sopra e sotto le lettere (specie nei titoli giganti): si restringe al
            // 60 % centrale, dove stanno i segni veri. Il taglio dei genitori si misura su QUESTO riquadro: una parola spinta
            // a +-100 % dalla sua maschera (overflow: clip) e' invisibile anche se il riquadro grezzo sfiora il bordo.
            const pad = r.height * 0.2;
            const rr = { left: r.left, right: r.right, top: r.top + pad, bottom: r.bottom - pad, width: r.width, height: r.height - pad * 2 };
            let clipped = false;
            for (let a = el; a && a !== document.body; a = a.parentElement) {
              const o = getComputedStyle(a);
              if (/(hidden|clip)/.test(o.overflow + o.overflowY)) {
                const ar = a.getBoundingClientRect();
                if (rr.bottom <= ar.top + 1 || rr.top >= ar.bottom - 1 || rr.right <= ar.left + 1 || rr.left >= ar.right - 1) { clipped = true; break; }
              }
            }
            if (clipped) continue;
            // coperto da un'altra cosa (carte impilate, pannelli): non si vede, quindi non e' una sovrapposizione
            const cx = Math.min(innerWidth - 1, Math.max(0, r.left + r.width / 2));
            const cy = Math.min(innerHeight - 1, Math.max(0, r.top + r.height / 2));
            const top = document.elementFromPoint(cx, cy);
            if (!top || !(top === el || el.contains(top) || top.contains(el))) continue;
            const tf = getComputedStyle(el).transform;
            rects.push({ r: rr, el, t: t.slice(0, 28), tf: tf === 'none' ? '' : tf.replace(/matrix\(([^)]*)\)/, (m0, g) => 'ty=' + g.split(',')[5]) });
          }
        }
        const out = [];
        for (let i = 0; i < rects.length; i++) {
          for (let j = i + 1; j < rects.length; j++) {
            const a = rects[i], b = rects[j];
            if (a.el === b.el || a.el.contains(b.el) || b.el.contains(a.el)) continue;
            const w = Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left);
            const h = Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top);
            if (w <= 0 || h <= 0) continue;
            const small = Math.min(a.r.width * a.r.height, b.r.width * b.r.height);
            if ((w * h) / small > 0.35) out.push(`"${a.t}" x "${b.t}"${dbg ? ' [' + a.tf + ' | ' + b.tf + ']' : ''}`);
          }
        }
        return [...new Set(out)].slice(0, 4);
      }, !!process.env.STRESS_DEBUG);
      for (const h of hits) problems.push(`${f.id} y=${y}: sovrapposizione ${h}`);
    }
    for (const e of errors) problems.push(`${f.id}: errore ${e}`);
    await ctx.close();
  }
} finally {
  await browser.close();
}

if (problems.length) {
  console.error(`${problems.length} problemi:\n` + problems.join('\n'));
  process.exit(1);
}
console.log('Scorrimento veloce: nessun problema.');
