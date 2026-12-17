import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { DARK_ONLY, isDarkOnly } from '$lib/data/site';

/**
 * Le pagine disegnate solo in scuro non devono mai mostrare la barra in tema chiaro: la pagina resta scura e i link
 * non si leggono (difetto del sito pubblicato, 17/12/2026). La regola sta in `site.ts` e, identica, nello script di
 * `app.html` che parte prima del primo disegno.
 */
describe('pagine solo scure', () => {
  it('riconosce le pagine scure e lascia chiare le altre', () => {
    for (const p of ['/servizi', '/servizi/web', '/agenzia-marketing-pordenone', '/software-house-mestre', '/buffr', '/progetti/tetha']) {
      expect(isDarkOnly(p), p).toBe(true);
    }
    for (const p of ['/', '/progetti', '/chi-siamo', '/contatti', '/bando-intelligenza-artificiale-fvg-2026', '/incentivi-hospitality-fvg-2026']) {
      expect(isDarkOnly(p), p).toBe(false);
    }
  });

  it('lo script di app.html usa la stessa regola', () => {
    const html = readFileSync('src/app.html', 'utf8');
    const m = /if \((\/.+\/)\.test\(location\.pathname\)\) t = 'dark'/.exec(html);
    expect(m, 'manca la regola in app.html').not.toBeNull();
    expect(m![1]).toBe(`/${DARK_ONLY.source.replace(/\\\//g, '\\/')}/`);
  });
});
