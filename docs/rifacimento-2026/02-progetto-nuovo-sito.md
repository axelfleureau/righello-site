# Righello: progetto del nuovo sito («La misura»)

13/12/2026. Segue `01-analisi-sito-attuale.md`. «Visto» = letto dalle schermate o dai dati;
«Deciso» = scelta nostra (da approvare dove segnato). Nessuna riga di codice scritta ancora.

## 0. Vincoli già decisi da Axel (non si ridiscutono)

1. **L'hero a telefono con scrollytelling resta** (home rifatta annullata il 13/10, commit `96acfbe`).
   Si porta più in alto, non si sostituisce.
2. **Grafica accattivante = priorità**: vetro, sfumature, movimento restano. Le prestazioni si ottengono
   con algoritmi e regia del caricamento, mai appiattendo.
3. Marca: wordmark «Righ≡llo», rosa `#D6487E`, Degular Display, tema scuro primario + chiaro.
4. `/progetti` e `/contatti` sono già al livello giusto: si **allineano** al nuovo sistema, non si rifanno.
5. Mantenere **tutti gli URL** (35 in sitemap), dati strutturati, `llms.txt`, IndexNow.
6. Contenuti veri: nessun numero o claim senza fonte (test `claims.test.ts` resta).
7. Mobile touch-first; nulla copre nulla; nessun testo tagliato; «Salta» sempre disponibile.

## 1. La tesi

Righello **costruisce quello che misura**. Oggi il sito dice due cose: la home «agenzia marketing»,
le altre pagine «studio che fa prodotti». La tesi unifica:

> Prodotti nostri (22 lavori, di cui 7 app e gestionali) come **prova**; servizi su misura
> (marketing, advertising, web, agenti AI) come **offerta**; misura onesta dei dati come **metodo**.

Il nome è già l'idea: *righello*. La E del wordmark è fatta di tre barre. Il linguaggio visivo del sito
è **la misura**: scale con tacche, quote, indici numerati, «inquadrata alla perfezione» (l'hero esistente).
Non è decorazione: i numeri del sito (72 ore di risposta, 22 lavori, stati dei prodotti) sono tutti
**misure vere** e si mostrano come tali.

Titolo della scheda Google della home (da approvare): «Righello · Marketing e software a Pordenone e
Mestre» (oggi «Agenzia Marketing…»): tiene la ricerca locale e dichiara anche il software.

## 2. Linguaggio visivo

**Visto** (archivio Chastiefol, schermate vere): indice a colonne fisse con un solo carattere e un colore
(Locomotive, cura 4/5); titolo enorme che ancora la pagina con filtri a pillole discreti (Instrument);
prodotto vero in prospettiva sfumato ai bordi sotto il titolo, senza competere (Rox); riga di schede-progetto
che esce dal bordo e invita a scorrere (OFF+BRAND); una sola tinta per tutte le figure e wordmark a tutta
larghezza in fondo (Hermes). Siti premiati vicini al tono: AUGE Experience, Preymaker, Two26 (video di
scorrimento disponibili per studiare il ritmo: **il tempo si legge dal video, non dalla foto**).

**Deciso (da approvare):**

| Elemento | Regola |
| --- | --- |
| **Colonna vertebrale** | un righello verticale di scorrimento (tacche) al posto del filo di pallini; sul telefono una tacca sottile in alto. Mostra dove sei e quante sezioni restano. |
| **Quote** | nelle sezioni di prova, linee di misura con valore (↔ 72 ore, 001–022). Max una per schermata. |
| **Colore** | rosa = azione e marca; ciano = *solo dati misurati* (grafici, quote, stati). Il gradiente rosa→ciano solo sul titolo dell'hero e uno per pagina, non su ogni titolo. |
| **Tipografia** | Degular Display, **4 corpi** + 11 px minimo; titoli peso 700; etichette nel carattere unico già deciso. |
| **Griglia** | 12 colonne, un solo asse sinistro, scala 4/8/12/16/24/32/48/64/96, un solo passo fra sezioni. |
| **Superfici** | vetro scuro solo su ciò che galleggia (barra, schede-prodotto, foglio contatto); piano normale sotto. |
| **Piede** | frase grande + invito, colonne corte, wordmark a tutta larghezza con righello (già nelle regole). |
| **Icone** | un solo set coerente (no emoji): sostituisce le emoji dell'easter egg. |

## 3. Struttura del sito

Navigazione: **Home · Servizi · Progetti · Chi siamo · Contatti** (invariata: abitudini e SEO).
«Opportunità» (bando AI FVG, incentivi hospitality) compaiono come fascia in home quando attive e
nel menu Servizi, non come voce propria (da confermare: se sono una linea di lead importante si promuove).

```
/                     Home nuova (§4)
/servizi              4 servizi + dove operiamo + come lavoriamo
  /servizi/{marketing,advertising,web,agenti-ai}      impianto ServicePage (già buono)
/agenzia-marketing-{pordenone,mestre}                 ┐ un solo impianto «Zona»,
/software-house-{pordenone,mestre}                    ┘ dati in un file; URL identici
/progetti             indice + vetrina (già maturo; solo allineamento)
  /progetti/{22 slug}  scheda unica, componenti già presenti
/chi-siamo            badge 3D, fondatori, metodo, dove siamo
/contatti             foglio guidato (invariato nel flusso)
/bando-…, /incentivi-…  impianto «Opportunità» condiviso (oggi 2.124 righe in un file)
```

## 4. Home: sequenza (da ~28.000 px a ≤ 22.000 px desktop e ≤ 18.000 telefono)

Obiettivo: **la stessa grafica, meno ripetizioni**. Sezioni oggi → domani:

| # | Sezione | Contenuto | Origine |
| --- | --- | --- | --- |
| 1 | **Apertura** | hero attuale a telefono con scrollytelling, loghi in marcia, «Salta», invito a scorrere visibile | tenuto (`AppleScrolly`, da spezzare in parti) |
| 2 | **Tre strade** | Prodotti · Servizi · Opportunità, numerate, sbirciano nella prima schermata | regola 09/10 (Deciso) |
| 3 | **Vetrina prodotti** | scheda grande 4+2 per il prodotto sullo store, poi 2+2+2, **schermate vere + stato vero** | `HomeProducts` esistente |
| 4 | **Servizi** | 4 schede uguali (un solo componente al posto di GlowCard/Bento/Tabs) → 4 pagine | unifica 3 blocchi |
| 5 | **Prove** | **una** sezione con tre viste: numeri verificati · video-recensioni · loghi. Oggi tre sezioni separate | unifica 3 blocchi |
| 6 | **Metodo** | PESO + «Perché Righello» insieme, passi a scorrimento ≥ 0,9 schermate | unifica 2 blocchi |
| 7 | **Social/reel** | una riga di anteprime che porta a `/servizi/marketing` (il resto vive lì) | sposta |
| 8 | **FAQ** | domande vere, stesso testo (serve per SEO e dati strutturati) | tenuta |
| 9 | **Contatto** | un solo invito + foglio guidato; piede con wordmark | tenuto |

Easter egg dell'aereo: **resta**, con glifi disegnati e non emoji; la variante non attiva (desktop o
telefono) non resta nel DOM. Il contenuto video: un solo video in riproduzione alla volta, anteprima prima del file,
niente scaricamento finché la sezione non è a una schermata di distanza.

## 5. Un sistema, non pagine

Oggi: `index.css` + `progetti/tokens.css` + `buffr/tokens.css` + `landing.css`. Domani:

- **`styles/tokens.css`**: unica sorgente (colore, tipo, spazi, raggi, ombre, durate, curve). Gli altri
  file leggono da qui o spariscono.
- **Un componente per ogni elemento**: `SectionHead`, `Button` (un solo sistema di pulsanti), `Card`,
  `Pill`, `StatusBadge`, `IndexRow`, `MediaFrame`, `Quote` (misura), `Rail` (righello di scorrimento),
  `ConsentBar`. Base + modificatore che dichiara *perché* (`.card--senza-stato`), mai copie.
- **Codice morto fuori nello stesso intervento**: 15 componenti non importati.
- **Zona**: `ZonaPage` + `data/zone.ts`; le quattro pagine locali diventano dati, non copie.
- **Opportunità**: `OpportunitaPage` + dati; il file da 2.124 righe si scompone.
- `AppleScrolly` (1.780 righe) e `Header` (868) si spezzano per responsabilità.

## 6. Movimento (un solo proprietario dello scorrimento)

- GSAP ScrollTrigger resta l'unico motore; niente seconda libreria di scorrimento. Su touch niente
  pinning dove non serve; scorrimento nativo sempre libero.
- Ogni passo di un racconto dura circa una schermata; «Salta» porta allo stato utile finale.
- Transizioni fra pagine con view transitions native dove il browser le supporta, con ripiego pulito.
- `prefers-reduced-motion`: stessa informazione, senza movimento; forma finale dal primo disegno
  (classe `js` nell'head) per non creare spostamenti.
- Dove si può scorrere **deve vedersi**; ogni foto piccola si ingrandisce al tocco.

## 6-bis. Avviso cookie

Il banner iubenda di serie copre il primo schermo (a 390 px mezza pagina e il pulsante principale).
Si mantiene iubenda (conformità, database dei consensi) ma con la sua configurazione: barra sottile in
basso sul telefono, scheda piccola a sinistra su desktop, **Accetta e Rifiuta dello stesso peso** (già
regola), colori e carattere del sito, nessun pulsante dell'hero coperto. *Da verificare nella documentazione
iubenda quali opzioni di stile consente la configurazione attuale; il test `csp-iubenda.test.ts` va esteso.*

## 7. Tecnica

**Raccomandazione: restare su SvelteKit, aggiornare lo stack, non riscrivere.**

- Perché: LCP 1,0 s e CLS 0 con CPU 4× più lenta; il sito ha isole interattive pesanti (hero a telefono,
  foglio contatto, admin, API con SendGrid/OpenAI) e test già scritti. Passare ad altro framework
  costerebbe mesi senza guadagno misurabile.
- Fase 0 su ramo: Svelte 4→5, SvelteKit 1→2 (fine vita), Vite 4→6+, Tailwind 3→4 solo se i token lo
  rendono semplice. Strumento ufficiale di migrazione; ogni salto con i test verdi.
- Un **solo repository canonico** (`righello-site-narrativa` oggi serve il sito vivo; `righello-site`
  si archivia): il rischio è modificare quello sbagliato.
- Peso: i 34 MB di `static/progetti` e i tre easter egg da 3 MB passano a WebP/AVIF responsive via
  Cloudinary (toolchain già pronta nel progetto Portopiccolo, firmata); thumb dedicate per l'indice
  (148 immagini → solo ciò che è in vista).
- Dati: schede progetto e testi restano nel codice (versionati, testati); video via `/admin` già esistente.

## 8. Obiettivi misurabili (cancelli di rilascio)

| Misura | Oggi | Obiettivo |
| --- | --- | --- |
| LCP telefono (CPU 4×) | 1,02 s | ≤ 1,2 s (non peggiorare) |
| CLS | 0 | ≤ 0,05 |
| TBT telefono (CPU 4×) | 523 ms | ≤ 300 ms |
| Video nei primi 5 s | 16,4 MB | ≤ 4 MB (anteprima prima, video in vista) |
| Altezza home | 28.110 px | ≤ 22.000 px desktop, ≤ 18.000 px telefono (l'apertura a scorrimento da sola vale 6.300 px: ogni passo dura circa una schermata) |
| «Rete ferma» home | mai (45 s) | ≤ 8 s |
| Componenti non usati | 15 | 0 |
| Avviso cookie che copre un pulsante | sì, ovunque | no, in ogni formato |

## 9. Verifica (controlli lanciabili per sezione, fin dal primo giorno)

Formati: 1440×900, 1024×620, iPad, 550×910 (Duo), 390×664, 367×568, 320×568; Chrome e WebKit; tema
chiaro e scuro. Ogni controllo esce con codice 1 e si lancia con `--solo=<sezione>`:

1. collisioni (nulla copre nulla, incluso l'avviso cookie e il pulsante principale);
2. tipografia (nessun testo tagliato, minimo 11 px, a capo sempre);
3. giunzioni fra sezioni (testo oltre la sagoma, righe da 1 px);
4. struttura (zero titoli vuoti, un solo `<h1>`, ordine dei livelli);
5. gesti (scorrere partendo da una scheda, trascinare non seleziona il testo, «Salta»);
6. fluidità per sezione (fotogrammi persi a velocità costante, CPU da fermo);
7. contatto (flusso intero, errori accanto al campo, tastiera, incolla);
8. accessibilità (axe, tastiera, movimento ridotto, bersagli ≥ 44 px);
9. SEO (`seo:audit` esistente, confronto URL/meta/dati strutturati prima/dopo, 301 = 0 salvo necessità).

Si estendono gli esistenti (`check:contact-*`, `check:hero-*`, `seo:audit`). **Si dice sempre cosa è solo
emulato**: inerzia del dito, Safari reale, batteria.

## 10. Fasi

| Fase | Contenuto | Cancello per passare oltre |
| --- | --- | --- |
| 0 Fondamenta | un repo, ramo, Svelte 5/Kit 2, tolti i 15 componenti morti, controlli per sezione scritti (rossi dove oggi falliscono) | test verdi, sito identico a prima (screenshot) |
| 1 Sistema | `tokens.css` unico, componenti base, `Rail`, piede, `ConsentBar` | pagina di prova coerente in chiaro/scuro, 3 larghezze |
| 2 Home | sequenza §4 | obiettivi §8 sulla home, controlli verdi, Axel guarda su telefono vero |
| 3 Servizi + Zone | `ZonaPage`, allineamento `ServicePage` | URL e meta invariati |
| 4 Progetti | allineamento, immagini responsive, indice leggero | 17 s → ≤ 8 s di rete |
| 5 Chi siamo, Opportunità, 404 | impianti condivisi | |
| 6 Rilascio | anteprima Vercel, confronto SEO, deploy, **verifica che il sito servito sia quello nuovo**, rollback annotato | Search Console senza errori nuovi |
| 7 (facoltativo) | assistente sul sito con fonti citate, riepilogo settimanale dei lead | costo stimato **prima** (chiamate a pagamento) |

## 11. Rischi

- **Perdere traffico locale**: mitigato da URL invariati, confronto SEO, canary su anteprima.
- **Ridisegnare ciò che Axel ha già approvato**: mitigato dai vincoli §0; ogni scelta «Deciso» è segnata.
- **Più effetti = più peso**: ogni effetto nuovo ha un budget; si misura per sezione.
- **Migrazione dello stack**: fase 0 isolata, nessuna novità visiva mischiata.

## 12. Cosa mi serve da Axel (solo ciò che non posso ricavare)

1. **Search Console e analytics** (pagine che portano contatti): decidono cosa si taglia dalla home.
2. **Ok sulla tesi** (§1) e sul titolo Google della home: è il punto che cambia più cose.
3. **Opportunità** (bando AI, incentivi): linea di lead da promuovere o pagine-esca temporanee?
4. **Assistente AI sul sito**: sì/no alla fase 7 (poi stimo il costo, non prima).

Il resto lo scelgo io secondo questo documento e te lo riferisco a ogni cancello.

## 13. Stato al 13/12/2026 (aggiornato a fine giornata)

Anteprima online: **https://nuovo.wearerighello.com** (Cloudflare Pages, progetto `righello-nuovo`,
`noindex` e `robots.txt` che vieta tutto). Ramo `nuovo-2026` nel worktree `~/Development/righello-nuovo`.

Fatto e verificato online:
- **Fase 0:** SvelteKit 1→2 (Vite 5, Rollup bloccato a 4.34.9, adattatore Cloudflare 7), 458 test su 458
  verdi, `svelte-check` 81→78 errori, 22 componenti morti rimossi, build Vercel invariata (`TARGET=cloudflare` solo qui).
- **Avviso cookie** (`styles/consent.css`): 480×375 → barra 130 px (14 %) su desktop, 237 px (30 %) su telefono;
  Accetta e Rifiuta identici da 44 px; i pulsanti dell'apertura non sono più coperti a 1440, 1024 e 390.
  Resta coperto a 320×568 (38 %): chiudibile con un tocco.
- **Linguaggio «misura»** (`styles/misura.css`, `ScrollRail`): scala a tacche, indici, quote; righello di scorrimento.
- **Home:** tre strade, servizi in una sezione, «Perché Righello» + PESO fusi (i fatti non si ripetono più tre volte).
  Altezza: desktop 28.110 → 26.045 px (−7 %), telefono 27.853 → 22.710 px (−18 %).

Da fare (nell'ordine): confronto SEO e URL prima/dopo; Safari/WebKit, iPad, Duo; tema chiaro; fluidità per
sezione; schede `/progetti/*`; pagine servizi e zone sullo stesso sistema; piede con wordmark; immagini
responsive (34 MB in `static/progetti`); i controlli per sezione (§9) come script.

Trappola pagata: l'adattatore Cloudflare mette in cache le pagine secondo `s-maxage` e la cache non si
svuota con la purge per URL; sull'anteprima le pagine ora rispondono `no-store`. Dopo il primo rilascio
l'anteprima ha mostrato la versione vecchia fino alla scadenza (≤ 1 ora).

### Aggiornamento 13/12/2026, sera: componenti Codegrid al posto dei generici

Le sezioni «ordinate ma generiche» (tre strade, schede servizi) sono state sostituite con componenti portati
dall'archivio Codegrid (sorgenti in `knowhow/02-design-frontend/codegrid-library/originali`), senza Lenis e con
il progresso letto dal rettangolo vero a ogni fotogramma (i trigger misurati una volta partono in anticipo se
l'apertura sopra cambia altezza: difetto trovato e corretto sul manifesto).

| Parte | Sorgente Codegrid | Componente |
| --- | --- | --- |
| Manifesto a parole + fascia che accelera | scroll-activated text blocks (1439857461455618270) | `HomeManifesto` |
| Parete dei lavori che si allarga | ingamana (1477560757137965056) | `HomeParete` |
| Servizi: carte sticky sovrapposte | discovermarket (1559921604299853875) | `HomeServices` |
| FAQ come chat | crency animated FAQ (1551173245217013781) | `HomeFaq` (clip-path, non larghezza/altezza) |
| Piede che si rivela | 3D parallax footer (1454366515141935267), senza modello 3D | `Footer` (px limitati) |
| Menu del telefono a tutto schermo | GSAP menu che costruisce le parole (1535937297642422272) | `Header` (azione `buildMenu`) |

Misure sul sito pubblicato: LCP 1,00 s desktop e 1,41 s telefono (CPU 4×), CLS 0, JS 264 KB, 458 test verdi.
**Altezza pagina: 35.607 px desktop (+27 % sull'originale), 27.355 px telefono (-2 %).** I componenti nuovi sono
monumentali per scelta: la lunghezza va ora compressa (vetrina prodotti duplicata dalla parete, altezze di scroll).
Da decidere con Axel: tenere `HomeProducts` accanto alla parete? Segnalato: la FAQ «Quali risultati…» dichiara
+340 % di engagement e ROAS 8,5× senza fonte (testo preesistente in `faqs/home.ts`).
