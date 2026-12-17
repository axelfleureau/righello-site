# Analisi di tutta la mappa del sito (37 URL)

17/12/2026. Catturate tutte le pagine della sitemap (desktop 1440 e telefono 390, scorrendo per far partire le comparse).
Zero errori, zero 404. Altezze in px (desktop / telefono).

## Per tipo di pagina

| Tipo | Pagine | Altezza | Giudizio | Cosa si prende / cosa si fa |
| --- | --- | --- | --- | --- |
| **Home** | `/` | 36.676 / 30.981 | la più lunga; sezioni nuove forti, sezioni vecchie generiche | accorciare (vetrina duplicata dalla parete), portare lo stile sulle sezioni video e reel |
| **Servizi, zone, software house** | `/servizi`, 4 servizi, 2 agenzie, 2 software house | 6.300-9.200 / 7.900-12.700 | struttura ottima (un solo template `ServicePage`), aspetto «a riquadri di vetro» | **fatto:** apertura editoriale con figura vera (carta numerata, anelli con coordinate, ventaglio), registro numerato al posto delle schede, titoli di sezione monumentali |
| **Schede progetto** | 22 (`/progetti/*`) | 4.800-12.300 / 6.000-14.600 | **le migliori del sito**: media vero, stato, accento per prodotto | si tengono; copertine di condivisione ridisegnate sulla stessa figura (schermata vera in finestra inclinata) |
| **BUFFR** | `/buffr` | 12.309 / 15.510 | landing a sé, forte; titolo con spaziatura troppo stretta | si tiene; da allargare la spaziatura del titolo |
| **Progetti (indice)** | `/progetti` | 12.685 / 9.283 | maturo (dock, filtri, stati veri), 17 s per «rete ferma» | si tiene; alleggerire le immagini |
| **Chi siamo** | `/chi-siamo` | 5.022 / 5.975 | badge 3D bello, il resto a schede | da portare sul registro numerato e sul titolo monumentale |
| **Contatti** | `/contatti` | 3.157 / 4.540 | foglio guidato ben fatto | si tiene |
| **Guide** | bando AI FVG (17.582 / **27.491**), incentivi hospitality (8.286 / 13.276) | — | utili e dense; **il bando riporta «Situazione al 23 settembre 2026»** (data obsoleta) | dividere il bando in `OpportunitaPage` + dati; aggiornare la data (serve la fonte) |

## Fatto in questo giro

1. **Copertine di condivisione (37)** rifatte in stile editoriale: la home ha il telefono con il fotogramma vero del video dell'hero;
   i prodotti hanno la schermata vera in una finestra inclinata; i servizi la carta a colore con il numero; le zone gli anelli con le coordinate
   vere; contatti il «72»; progetti il mosaico; chi siamo i fondatori. Tutte 1200×630, 54-119 KB (limite del test: 150 KB).
   Generatore: `scripts/og-cover.ts` + `scripts/og-images.ts` (Chrome già installato, nessuna dipendenza nuova). `OG_VERSION` = 2.
2. Su un'anteprima (altro indirizzo) `og:image` punta all'anteprima, così condividendola si vede la copertina nuova.
3. **`ServiceHero`** (apertura di 9 pagine), **`ServiceScope`** (registro numerato), titoli e kicker condivisi (`landing.css`, ~30 pagine).
4. **Transizione fra pagine** (View Transition API; non parte con movimento ridotto).
5. `PLACES` (coordinate dei due luoghi) in `site.ts`: unica sorgente per pagine e copertine.
6. Stile scritto: `04-stile-editoriale-righello.md`.

## Ancora da fare

- Home: accorciare, stile sulle sezioni video/reel/testimonianze.
- Chi siamo, bando, incentivi sul registro numerato; spaziatura del titolo di BUFFR.
- Ordine delle altre pagine dello stesso template (`ServiceMethod`, `ServiceFaq`, `ServiceProof`): hanno già la struttura, non ancora il ritocco.
- Safari/WebKit reale, iPad, iPhone Duo; tema chiaro; Search Console (traffico, pagine che portano contatti).
- Le copertine su WhatsApp si tengono in memoria per indirizzo: dopo la pubblicazione vera sul dominio, usare `?v=` nuovo (già fatto: `v=2`).

## Aggiornamento 17/12/2026, sera

**Verifiche fatte** (prima mancavano):
- **WebKit (motore di Safari)**, telefono iPhone e iPad: manifesto (01→02→03 al punto giusto), parete, pila servizi, menu, apertura servizio: tutto regge, zero errori.
  Trovato e corretto: nel menu «Chi siamo» aveva uno spazio doppio in WebKit (e nessuno in Chrome) → le voci ora sono testo in linea, identico in ogni motore.
- **Tema chiaro** sulle sezioni nuove della home: regge. **Difetto del sito pubblicato, corretto alla radice:** sulle pagine disegnate solo in scuro
  (servizi, zone, software house, schede progetto, BUFFR) con il tema chiaro la pagina restava scura e la barra diventava chiara, con i link illeggibili.
  Ora quelle pagine forzano il tema scuro (e nascondono il tasto tema, che non avrebbe effetto); altrove si ripristina la scelta di chi visita, anche navigando.
  Regola in `site.ts` (`DARK_ONLY`), ripetuta in `app.html` e protetta da `src/test/dark-only.test.ts`.
- Intestazioni globali (`.section-header/.section-title/.section-subtitle`) in stile editoriale: video, testimonianze, loghi, reel e PESO; titolo dei video senza la barra colorata (codice morto tolto, `Highlight.svelte` rimosso).
- Titolo di BUFFR: spaziatura allargata (`-0.035em` → `-0.022em`, il peso Black faceva toccare le lettere).
- Parete meno ingrandita, carte servizi più basse, 5 domande in chat.

**Misure sul sito pubblicato, stessa sessione (3 prove ciascuno, CPU 4× più lenta):**

| | Sito vivo | Nuovo |
| --- | --- | --- |
| LCP telefono | 1,17-1,48 s | 1,03-1,18 s |
| LCP desktop | 0,85-1,01 s | 0,82-0,90 s |
| Tempo bloccato telefono (TBT) | 600-670 ms | 630-690 ms (pari, nel rumore) |
| CLS | 0 | 0 |
| JS | 264 KB | 264 KB |
| Altezza pagina home | 28.110 / 27.853 px | 35.790 (+27 %) / 28.810 (+3 %) |

La home nuova è più lunga per scelta (manifesto, parete e pila occupano 8.000 px di racconto); la velocità percepita non cambia.

**Non fatto (decisioni di Axel o lavoro ancora aperto):** sostituire il dominio vivo; commit del ramo `nuovo-2026`; tenere o togliere la vetrina prodotti accanto alla parete;
bando e incentivi sul registro numerato (e data obsoleta del bando); `ServiceMethod/Faq/Proof` e Chi siamo con ritocco editoriale completo.

### Ultimo giro (17/12/2026, sera tardi)

- **Home:** tolta la vetrina prodotti (`HomeProducts`/`HomeProjectCard`, recuperabili dallo storico git) perché la parete mostra già i 20 lavori; ora ogni
  tessera porta lo **stato vero** (sullo store, online, in prova) con un punto colorato, che è la promessa del titolo («Aprine uno»).
  Altezza misurata scorrendo davvero: **34.410 px desktop (+22 % sul sito vivo), 27.580 px telefono (−1 %)**.
- **Chi siamo:** titolo monumentale, i due pilastri come voci numerate con filetti (non riquadri), elenco prodotti a registro, fondatori ad arco.
- **Incentivi e bando:** scala a tacche e titolo editoriale nell'apertura; i titoli delle sezioni seguono già lo stile globale.
  Il bando continua a dichiarare «Situazione al 23 settembre 2026» (data obsoleta): serve la fonte per aggiornarla, non l'ho inventata.
- Errore mio, corretto: una misura intermedia dava 21.242 px per la home. Era un artefatto (pagina letta prima che le sezioni si costruissero): le altezze valide sono quelle scorrendo la pagina.

**Ancora aperto:** `ServiceMethod/Faq/Proof` (struttura buona, ritocco solo globale), il commit del ramo e la sostituzione del dominio vivo (decisioni di Axel), iPhone Duo e telefono reale.

### Controllo dei formati e ultime pagine (17/12/2026, notte)

- **`scripts/check-formati.mjs`**: controllo lanciabile (esce con 1 se trova problemi) su 13 pagine × 7 formati (1440, 1024, iPad, **550×910 iPhone Duo aperto**, 390, **367×568 Duo chiuso**, 320):
  scorrimento orizzontale, testo sotto 11 px, testo tagliato. Si lancia anche per pagina o formato (`--solo=`, `--formato=`).
  Dimostrato capace di fallire su una pagina costruita apposta con i tre difetti. Primo errore *del controllo*: usava `innerWidth`, che nell'emulazione mobile si allarga con la pagina, e non vedeva mai l'overflow (il primo «tutto verde» non valeva); corretto con `clientWidth`.
- **Difetto vero trovato dal controllo:** la pagina incentivi a 320 px scorreva di 11 px (calcolatore con `grid-template-columns: 1fr`, che non scende sotto il contenuto): ora `minmax(0, 1fr)`.
- Risultato sul sito pubblicato: **13 pagine × 7 formati, nessun problema.** Emulato: non prova l'inerzia del dito né Safari reale su telefono vero.
- **Pagine servizio:** Metodo con cifre giganti in contorno, FAQ a registro numerato con domande più grandi, titolo dei lavori più grande.
