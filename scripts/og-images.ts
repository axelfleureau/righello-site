/**
 * Disegna le immagini di condivisione (1200 x 630) in `static/og/`.
 *
 *   npx tsx scripts/og-images.ts            # tutte
 *   npx tsx scripts/og-images.ts home       # solo i file il cui nome contiene "home"
 *
 * Cosa scrivere in ogni immagine sta in `src/lib/seo/og-cards.ts`; il disegno (stile editoriale Righello)
 * sta in `scripts/og-cover.ts`, che produce l'HTML. Qui l'HTML si fotografa con il Chrome gia' installato
 * (nessuna dipendenza nuova; `CHROME_BIN` per un altro percorso) e il JPEG si comprime sotto il peso
 * che il test `meta.test.ts` richiede. Dopo averle rifatte, alza `OG_VERSION` in `src/lib/data/site.ts`:
 * i social tengono in memoria l'indirizzo.
 */
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { ogCards } from '../src/lib/seo/og-cards';
import { coverHtml } from './og-cover';

const CHROME = process.env.CHROME_BIN ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const MAX_KB = 148;
const only = process.argv[2];

// PNG -> JPEG: si scende di qualita' finche' il file entra nel peso massimo.
const TO_JPEG = `
import sys
from PIL import Image
src, out, cap = sys.argv[1], sys.argv[2], int(sys.argv[3]) * 1024
im = Image.open(src).convert('RGB')
if im.size != (1200, 630):
    im = im.crop((0, 0, 1200, 630))
import os
for q in range(90, 55, -3):
    im.save(out, 'JPEG', quality=q, optimize=True, progressive=True, subsampling=2)
    if os.path.getsize(out) <= cap:
        break
`;

mkdirSync('static/og', { recursive: true });
const tmp = mkdtempSync(join(tmpdir(), 'righello-og-'));
try {
  for (const card of ogCards) {
    if (only && !card.file.includes(only)) continue;
    const html = join(tmp, `${card.file}.html`);
    const png = join(tmp, `${card.file}.png`);
    writeFileSync(html, coverHtml(card));
    execFileSync(
      CHROME,
      ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1', '--window-size=1200,630', '--virtual-time-budget=5000', `--screenshot=${png}`, pathToFileURL(html).href],
      { stdio: 'ignore' }
    );
    const out = `static/og/${card.file}`;
    execFileSync('python3', ['-c', TO_JPEG, png, out, String(MAX_KB)]);
    console.log(card.file.padEnd(48), `${Math.round(statSync(out).size / 1024)} KB`);
  }
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
