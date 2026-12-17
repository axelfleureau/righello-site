# Righello: analisi del sito attuale

13/12/2026. Sito in produzione `www.wearerighello.com`, codice in `righello-site-narrativa`
(SvelteKit 1 + Svelte 4 + Tailwind 3 + GSAP, Vercel). Misure prese oggi dal sito vero con Chrome
(1440×900 e 390×780 touch, anche con CPU 4× più lenta). Ciò che non ho potuto provare è in fondo.

## 1. Che cos'è oggi (inventario)

| Area | Pagine | Stato |
| --- | --- | --- |
| Home | `/` (28.110 px di altezza, 12 sezioni) | la più vecchia; ancora «agenzia marketing» |
| Servizi | `/servizi` + 4 pagine (`marketing`, `advertising`, `web`, `agenti-ai`) | modello unico `ServicePage`: bene |
| Zona (SEO locale) | `agenzia-marketing-pordenone`, `-mestre`, `software-house-{pordenone,mestre}` | 4 URL, 2 impianti diversi |
| Progetti | `/progetti` + 22 schede (`/progetti/[slug]`) + `/buffr` | **la parte più matura** |
| Chi siamo | `/chi-siamo` (badge 3D, 3 fondatori) | coerente con Progetti |
| Contatti | `/contatti` + foglio guidato a passi | ben fatto, già rifinito il 22/10 |
| Opportunità | `bando-intelligenza-artificiale-fvg-2026` (**2.124 righe in un solo file**), `incentivi-hospitality-fvg-2026` | pagine-esca, senza struttura condivisa |
| Altro | `/busadelsauc` (iframe), `/coming-soon`, `/admin` (video), `llms.txt`, sitemap | |

Sitemap: 35 URL. Team pubblico: Edis Bali (CEO), Paolo Aileni (COO), Axel N. L. Fleureau (CTO).
Portfolio: **22 lavori**: 4 app, 3 gestionali, 4 regia TV, 4 piattaforme, 4 siti, 3 foto/video.
Sede legale Pordenone, base operativa Mestre, fondata 2023.

## 2. Numeri misurati

| Misura | Desktop | Telefono (CPU 4×) |
| --- | --- | --- |
| LCP | 0,86 s | 1,02 s |
| CLS | 0 | 0 |
| Tempo bloccato (TBT) | 60 ms | 523 ms (4 attività lunghe) |
| JavaScript | 264 KB | 263 KB |
| Immagini nei primi 5 s | 2,5 MB | 1,5 MB |
| Video nei primi 5 s | **16,4 MB** | 16,4 MB |
| Richieste | 163 | 146 |
| Immagini / video nel DOM | 298 / 16 | 216 / 16 |
| Parole nella pagina | 1.134 | 1.676 |

Altre pagine (desktop): `/progetti` 12.742 px, 148 immagini, **17 s prima che la rete si fermi**;
`/servizi/agenti-ai` 8.656 px; `/chi-siamo` 4.978 px; `/contatti` 3.157 px.
La home **non raggiunge mai «rete ferma» in 45 s** (video e richieste che continuano).

**Lettura onesta:** il primo schermo è veloce e stabile; non c'è un problema di velocità da risolvere
«togliendo grafica». Il peso sta nei video (16 MB), nella lunghezza (28.000 px ≈ 31 schermate) e nel
numero di cose che partono insieme. Si cura con regia del caricamento (video solo in vista, anteprima
prima del file, un solo video attivo alla volta), non appiattendo.

## 3. Cosa funziona e si tiene

1. **Hero a telefono con scrollytelling** (`AppleScrolly`, video verticale, loghi clienti in marcia). Il
   13/10 la home rifatta è stata **annullata** (commit `96acfbe`, «Home com'era prima, con i prodotti
   aggiunti sotto»): è una scelta di Axel, non va sostituita ma portata più in alto.
2. **Pagina Progetti**: «Costruiamo prodotti. Non presentazioni.», dock di icone, stati veri
   (sullo store / online / in prova), indice con filtri e conteggi. Rispetta le regole già decise.
3. **Contatti**: tre canali + foglio guidato («due campi bastano»).
4. **Marca**: wordmark «Righ≡llo» con la E fatta da tre barre (un righello), rosa `#D6487E`, ciano
   `#06B6D4`, Degular Display, tema scuro primario + chiaro.
5. **Contenuti onesti**: il 24/11 test dei claim non provati e numeri senza fonte tolti.
6. **Fondamenta SEO/GEO**: meta per pagina, dati strutturati, `llms.txt`, IndexNow, immagini di condivisione.
7. **Sorgente unica dei fatti** (`site.ts`: recapiti, navigazione, social) e dati dei progetti in un punto.

## 4. Problemi, per famiglia (quelle di Axel)

### A. Una sola voce (posizionamento e coerenza)
- **Due siti in uno.** `/progetti` e `/chi-siamo` dicono «costruiamo prodotti nostri e software»; la
  home e il titolo della scheda Google dicono «Agenzia Marketing a Pordenone e Mestre». Chi arriva dalla
  home non scopre che esistono 22 prodotti fino a metà pagina. L'etichetta «Marketing e software»
  (commit `ab3eb4f`) è un compromesso, non una tesi.
- **Tre sistemi di design.** `styles/index.css` (rosa/ciano, base 8 px), `progetti/tokens.css`
  (`--pg-*`), `buffr/tokens.css`, più `progetti/landing/landing.css`. Un valore in più punti.
- **Libreria di effetti, non linguaggio.** La home usa 15+ componenti da raccolte pubbliche
  (BackgroundBeams, RippleGrid, GlowCard, TiltCard, BentoGrid, CardFlip, LanyardBadge, StickyNote…):
  ognuno bello da solo, insieme non dicono «righello».

### B. Composizione
- **L'avviso cookie (iubenda di serie) copre il primo schermo di ogni pagina**: a 1440 px nasconde i
  pulsanti dell'hero, a 390 px mezzo schermo incluso il pulsante principale. È l'interfaccia di terzi
  con stile non nostro (regola 3). Compare prima del contenuto su tutte le pagine, anche con i due
  pulsanti stessi peso.
- **Easter egg dell'aereo con emoji** (occhi, nuvoletta, faccia pensosa) su fondo nero: stile da
  template, fuori dal linguaggio del sito. Ha due varianti (desktop e telefono) con lo stesso titolo:
  corretto così, ma la variante non attiva dovrebbe restare fuori dal DOM.
- *Correzione del 13/12 (mia):* in una prima misura avevo contato «7 titoli vuoti» sulla home. Era un
  effetto delle animazioni d'ingresso (testo nascosto finché non si scorre). L'HTML del server ha 15 `<h2>`
  tutti con testo e un solo `<h1>`: non è un difetto.
- Nella sezione «Metodo» a scorrimento fissato, un'icona su un grande vuoto nero (schermata a metà
  percorso): la scena non occupa lo spazio.

### C. Lunghezza e ritmo
- Home: 12 sezioni, 28.110 px. Sezioni equivalenti più volte: tre blocchi di prova sociale
  (numeri, video-recensioni, loghi), due di video (showcase + reel), due di «perché noi» (Benefits,
  PESO) e un metodo.
- `/servizi` a telefono: 10.479 px per quattro servizi.
- `/progetti`: 148 immagini a 17 s di rete.

### D. Struttura del codice (debito)
- **15 componenti mai importati** (CaseStudyCard, DraggableRuler, GridScan, GSAPReveal, InfiniteMarquee,
  LinkPreview, ProfileCard, ScrollFloat, ServiceTabs, SplitText, StickyNote, SwingingIcon, TechWord,
  TextReveal, TiltCard): codice morto.
- File giganti: `AppleScrolly` 1.780 righe, `Header` 868, `bando-…/+page.svelte` 2.124.
- Pagine di zona con **due impianti** (agenzia-marketing-* scritte a mano, software-house-* da parametro).
- Stack datato: Svelte 4, SvelteKit 1 (fine vita), Vite 4, Tailwind 3. `package.json` del repo
  `righello-site` si chiama ancora `significa.co` (il modello di partenza); due repository quasi
  identici in `~/Development` (uno è la copia di lavoro): rischio di lavorare sul sito sbagliato.
- `static/` 52 MB (34 MB in `progetti/`); tre easter egg da 3 MB in PNG/JPG accanto ai WebP.

### E. Ruoli, stati, dati (matrice da completare)
Non verificati oggi: admin/dashboard con dati reali, foto rotte, nomi lunghi, tema chiaro, 22 schede
progetto una per una, form con errori. Vedi «Cosa non ho potuto provare».

### F. Giri operativi
- Il lead va a SendGrid + analisi GPT: ottimo. Manca: sapere **da quale pagina/prodotto** è nato il
  contatto in modo leggibile per Axel (precompilazione c'è, `contact-prefill.ts`) e un riepilogo
  settimanale dei lead.
- Video amministrabili da `/admin`, ma i testi e le schede progetto vivono nel codice: ogni
  modifica è un deploy.

## 5. SEO e posizionamento: cosa non toccare

Le quattro pagine di zona e `/servizi/*` portano traffico locale e sono già state curate. Qualunque
rifacimento **mantiene gli URL** (301 solo se inevitabile), i dati strutturati e `llms.txt`. Le
metriche vere (Search Console, analytics) **non le ho viste**: senza quelle non decido cosa tagliare
dalla home (vedi domande nel documento di progetto).

## 6. Cosa non ho potuto provare

- Safari/WebKit reale, iPad, iPhone Duo (550×910), 367×568, 320×568: **non catturati**.
- Tema chiaro, `prefers-reduced-motion`, tastiera, lettore di schermo, Lighthouse completo.
- Inerzia del dito, batteria, calore (solo telefono vero).
- Traffico, conversioni, provenienza dei lead (servono Search Console e analytics di Axel).
- Le 22 schede `/progetti/[slug]` e le pagine bando/incentivi nel dettaglio.

Screenshot di partenza in `/tmp/righello-audit/` (temporanei).
