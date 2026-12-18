# Referenze per Righello: siti premiati e sorgenti Codegrid

18/12/2026. Segue `06-cosa-comunica-righello.md`. Ogni referenza è abbinata a un messaggio e a una sezione.
**Visto** = osservato nei fotogrammi del video di scorrimento o nelle schede descrittive dell'archivio Chastiefol; **Letto** = letto nel codice di un sorgente Codegrid
(non eseguito); **Ipotesi/Deciso** = adattamento nostro, non provato su telefono. Limiti: Heron AI e Hobro Digital non erano apribili (muro anti-bot, nessun fotogramma);
di Grail, Noomo, Gil Huybrecht, Butter e SSTR l'archivio ha solo 1-2 schermate mobile; il video è una ripresa desktop con scorrimento automatico.

## 1. Siti premiati (Awwwards, via Chastiefol)

| Sito (voto) | Cosa comunica | Idea da prendere (Visto) | Dove in Righello | Da scartare |
| --- | --- | --- | --- | --- |
| **Two26 Studio** (7,39) | studio piccolo, concentrato, con ironia | manifesto a corpo enorme in cui le parole si accendono; etichette corte sulle parole del titolo | Chi siamo, titolo | illustrazioni a collage (non è il nostro stile) |
| **Neutomni** (7,39) | «prima capiamo dove sei, poi costruiamo il percorso più chiaro» | percorso A→B in 4 colonne di fase | Metodo | tinta unica rossa, UI retro |
| **Grail** (7,36) | un'app spiegata dal prodotto vero | telefono vero con un numero gigante in trasparenza dietro | prova dei lavori (app) | carte 3D fluttuanti (WebGL) |
| **Bulletproof** (7,39) | agenzia con elenco clienti | indice dei lavori in lista numerata: il nome attivo in primo piano, gli altri attenuati | prova dei 22 lavori | video a schermo intero; banner cookie che copre il titolo |
| **Hildén & Kaira** (7,27) | agenzia social con una promessa netta | titolo con condizione verificabile; schede servizio numerate 01/03 che si sovrappongono; chiusura «ti richiamiamo / scrivici» | Servizi, chiusura | testimonianze a stelle (non ne abbiamo), logo 3D cromato |
| **Butter** (7,50) | prodotto mostrato per frammenti | frammenti reali di interfaccia ritagliati dal bordo, testo e UI alternati | software house, vetrina prodotti | oggetto 3D centrale |
| **Gil Huybrecht** (7,66) | portfolio come griglia densa | miniature raggruppate per cliente con numeri progressivi, attivo luminoso e resto attenuato | prova dei lavori | caricamento con percentuale |
| **SSTR** (7,17) | tecnica, un solo ciclo di verifica | dato grande con unità e una sola azione; disegno a tratto | prova (un numero per caso, solo con fonte) | scena 3D, preloader con %, dati di un altro settore |
| **Noomo** (7,87) | racconto digitale | una sola parola in corsivo nel titolo; testo che si compone frase per frase | hero | WebGL, «click to start», alone iridescente |
| **Hobro Digital** (7,29) | agenzia full-cycle | filtri in monospazio maiuscolo sopra l'elenco dei casi (solo mobile) | prova lavori su telefono | non osservabile altro |
| **Heron AI** (7,70) | agente AI per progettisti | schede numerate su un filo, quote e crocini (da nota del team, non osservato) | Metodo/servizi | non verificato |
| **Emotion Agency** (7,56) | agenzia premiata | niente | n/a | ingresso con scelta audio |

## 2. Sorgenti Codegrid non ancora usate (Letto nel codice)

Già adottati e da non ripetere: scroll-activated text blocks (manifesto), «every project fights for more space» (parete), sticky cards (servizi),
window hero (finestra e aereo), detonated heading (chiusura), team hover (fondatori), direction-aware hover e magnetic marquee, FAQ a fumetti, infografica a righello.

| Priorità | Id · sorgente | Cosa fa davvero | Dove | Adattamento | Rischio |
| --- | --- | --- | --- | --- | --- |
| 1 | `1437275527047151706` senseitech, mini timeline di carte | una funzione del progresso (0-1) in due fasi: le carte entrano sfalsate dal basso e poi vanno ai quattro angoli | schermate vere di app/gestionali/regia TV | stessa funzione, progresso dal rettangolo della sezione dentro uno sticky CSS; niente pin né Lenis | basso (solo transform) |
| 2 | `1475059993228087336` nvg8 · `1515724477206630510` werowallet, tratti SVG | un tratto copre la scena, a copertura piena si scambia il testo e il tratto esce | cambio di capitolo manifesto → metodo | un solo tratto rosa come «la linea del righello»; due strati di testo entrambi nel DOM | basso |
| 3 | `1513078877759475722` fameestate, quattro fasi | fessura a clip-path che si stringe e si riapre, tre immagini a cascata, titolo che si apre in due | promessa a capitoli (misura → costruisce → richiesta) | 3-4 viewport e sticky invece di 7 e pin; fessura = tacca rosa | medio (durata) |
| 4 | `1523033565770813712` voltlites, hero che esce di scena | per ogni elemento un valore dal progresso (mappa/lerp) a ogni fotogramma | passaggio hero → finestra | solo uscita (y −25 % + velo) e ingresso parola per parola; niente blur su mobile | medio-basso |
| 5 | `1442416710488690738` block reveal · `1519301542232985693` lettere del piede | blocco di colore che scorre su ogni riga e la svela; lettere che salgono in maschera | titoli del Metodo e del piede | una volta sola (osservatore), blocco = tacca rosa; niente mani ASCII | basso |

Scartati: video su scroll da 98 MB, scorrimento orizzontale che dirotta il dito, carte con posizioni casuali (contro «progresso dal rettangolo»), WebGL/Three/html2canvas.

Lezioni da seguire (Chastiefol): **un solo proprietario dello scroll** (niente Lenis né secondo ticker), **pin con misura** (la durata è una scelta editoriale, ogni fase aggiunge informazione, sempre una via per proseguire),
**transizioni interrompibili** (verificare l'`onNavigate` già presente prima di aggiungerne).

## 3. Abbinamento messaggio → referenza → cosa costruire

| Messaggio (doc 06) | Referenza | Cosa si costruisce | Stato |
| --- | --- | --- | --- |
| Hero: «costruiamo quello che misuriamo» in poche parole | Noomo, Hildén & Kaira, Two26 | titolo con condizione verificabile e una parola in evidenza; un solo pulsante a tutta larghezza su telefono | da fare (il titolo attuale è di Axel: serve il suo ok) |
| Prova dei 22 lavori | Bulletproof, Gil Huybrecht, Hobro, Grail, Butter, senseitech | indice numerato 01-22 con anteprima della schermata vera vicino al nome attivo; su telefono lista con nome, categoria e freccia | da fare |
| Metodo | Neutomni, Heron AI | percorso A→B in 4 fasi con indici e tacche | da fare (HomeMetodo esiste) |
| Cambio di capitolo | nvg8/werowallet | tratto rosa che copre e cambia testo | da fare |
| Chi siamo | Two26 | manifesto a corpo enorme con parole che si accendono | da fare |
| Chiusura | Hildén & Kaira | «ti richiamiamo / scrivici» in due schede parallele | da fare (HomeCta esiste) |
| Dati | SSTR, Grail | numero grande **solo** se ha fonte e unità | in attesa dei dati veri |

## 4. Cosa non trasferire (e perché)

Preloader con percentuale e «click to start» (ritardano un decisore non tecnico); scene WebGL/3D (peso, leggibilità su telefono, Safari); banner cookie che copre il titolo;
testimonianze a stelle (non ne abbiamo); numeri senza fonte; qualunque effetto che renda il contenuto illeggibile senza JavaScript o con movimento ridotto.

## 5. Prima di costruire

Misurare numero di nodi e tempo per fotogramma su iPhone 390 e iPhone Duo 550; verificare movimento ridotto e che i testi restino nel DOM del server;
passare `check-tocco-scorrimento.mjs` e `check-scorrimento-veloce.mjs` dopo ogni effetto.
