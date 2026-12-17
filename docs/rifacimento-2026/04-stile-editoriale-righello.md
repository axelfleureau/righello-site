# Stile editoriale Righello

17/12/2026. Nello scibile (know-how, Chastiefol, skill) **non esiste uno stile editoriale scritto per Righello**: ci sono i profili
editoriali dei clienti (Catina: avorio e bordeaux, Notera; Piancavallo; Sandstorm) e le regole generali (`principi-di-design`).
Questo documento lo definisce una volta, dal marchio e da ciò che nel sito nuovo ha funzionato, perché ogni superficie
(sito, copertine di condivisione, grafiche social, presentazioni) parli con la stessa voce visiva.

## L'idea

Righello è un righello: la **E** del wordmark è fatta di tre barre. Lo stile è **la misura resa editoriale**: tipografia
monumentale come una testata di rivista, scansione a tacche, numeri in colonna, una sola figura forte per pagina.
Quello che si mostra è sempre vero e misurabile (22 lavori, 72 ore, coordinate dei luoghi): il numero è un ornamento onesto.

## Le regole

| Elemento | Regola |
| --- | --- |
| **Fondo** | `#050505` (scuro primario); chiaro `#ffffff` solo nel tema chiaro del sito. Mai grigi di mezzo. |
| **Colore** | Rosa `#D6487E` = marchio e azione. Ciano = solo dati misurati. Un colore di servizio per carta (rosa/viola, ciano/blu, viola, verde). Il gradiente rosa→ciano solo su una frase per superficie. |
| **Tipografia** | Degular Display. Titoli 700-900, spaziatura `-0.03em / -0.035em`, interlinea 0,98-1,04. Etichette 500 in maiuscolo spaziato `0.22-0.24em`. Corpo 400. Un titolo gigante per superficie, mai due. |
| **Scala a tacche** | La striscia di tacche (piccola ogni 8 px, lunga ogni 48) chiude in alto e in basso; sul sito è il righello di scorrimento. Ogni superficie ne ha una. |
| **Indici** | Numeri a due cifre (`01`), larghezza fissa. Servono a ordinare, non a decorare. |
| **Wordmark fantasma** | «Righello» enorme, al 7 % di opacità, che esce dal bordo in basso (come nel piede). Una sola volta per superficie. |
| **Figura** | Una sola e vera: telefono con il fotogramma del video (home), schermata del prodotto in una finestra inclinata (schede), carta a colore con il numero (servizi), mosaico di schermate (progetti), fondatori (chi siamo), anelli con coordinate (zone), «72» (contatti). Niente illustrazioni generiche, niente icone da libreria. |
| **Vuoto** | Si lascia: margine 56 px, mai testo centrato su fondo pieno. Il testo sta a sinistra, la figura a destra e sfora il bordo. |
| **Movimento** (sito) | Un proprietario dello scorrimento; parole che salgono con la maschera, parete che si allarga, carte che si impilano. Mai attese teatrali; movimento ridotto = stessa informazione ferma. |
| **Copy** | Vedi `03-guida-al-copy.md`: voce del lettore, metodo mai esito, domande potenti. |

## Dove vive

- **Sito:** `styles/tokens` (`index.css`), `styles/misura.css` (tacche, indici, quote), componenti `Home*`, `ScrollRail`, `Footer`.
- **Copertine di condivisione (1200×630):** `scripts/og-cover.ts` (disegno) + `scripts/og-images.ts` (Chrome → JPEG ≤ 148 KB),
  contenuti in `src/lib/seo/og-cards.ts`. `npx tsx scripts/og-images.ts [nome]` le rifà; poi si alza `OG_VERSION`.
- **Grafiche social e presentazioni:** da portare sullo stesso schema (formati in `post-e-storie-misure-e-telaio.md`).

## Cosa non è

Non è lo stile di un cliente: niente avorio e bordeaux di Catina, niente blu di Piancavallo. Non si importa da lì né si esporta là.
