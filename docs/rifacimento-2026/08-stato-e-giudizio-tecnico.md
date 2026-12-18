# Stato del nuovo sito e giudizio tecnico

18/12/2026. Anteprima: `https://nuovo.wearerighello.com` (Cloudflare Pages, noindex). Ramo `nuovo-2026` di `axelfleureau/righello-site`.
**Misurato** = rilevato oggi con Chrome (rete e CPU rallentate dove indicato); **stima** = giudizio mio, non misurabile.
Il sito vivo (`www`) non è stato toccato: i deploy su Vercel sono bloccati («Account is blocked», causa probabile non confermata: identità git `axelfleureau` non collegata al team).

## Misurato

| Area | Risultato |
| --- | --- |
| Accessibilità (axe, 8 pagine × telefono e desktop) | 0 violazioni gravi/critiche (una segnalazione su Progetti telefono corretta, da riverificare); restano 3-4 non gravi sulla home |
| Semantica e SEO di base | un `h1`, titoli 50-60 caratteri, descrizione, canonical, dati strutturati, `lang`, `main`, nessuna immagine senza `alt`, nessun errore in console |
| LCP home | telefono 1,8 s (era 3,6), desktop 2,6 s (era 4,6) |
| CLS | 0 |
| TBT home | telefono ~920 ms (CPU 4×), desktop ~190 ms |
| Peso al primo schermo | telefono 7,5 MB (era 10,2), desktop 9,0 MB (era 14,0) |
| Peso dopo aver scorso tutta la home | telefono 10,2 MB (era 12,8), desktop 20,0 MB (era 38,4) |
| Scorrimento a tocco (gesti veri, 36 punti) | home: ogni gesto muove la pagina; il piede non è più un contenitore di scorrimento |
| Scorrimento veloce (rete/CPU lente, raffiche all'apertura) | home, Chi siamo e le altre pagine principali: nessuna sovrapposizione |
| Menu del telefono | si apre e si vede a 5 larghezze |

Cosa non è misurato: Safari su iPhone Duo vero (solo Chrome e WebKit emulati), l'inerzia del dito, il campo iridescente su GPU di telefono, un punteggio PageSpeed.

## Stima per criterio Awwwards (peso: design 40, usabilità 30, creatività 20, contenuto 10)

| Criterio | Stima | Perché |
| --- | --- | --- |
| Usabilità | ~7,0 | accessibilità e tocco solidi, LCP buono; TBT sul telefono alto |
| Design | ~7,0 | sistema editoriale coerente (tacche, indici, prove vere); alcune sezioni ancora convenzionali |
| Creatività | ~6,9 | finestra, chiusura con lettere, righello, campo iridescente, fondatori; nessun momento da giuria con 3D |
| Contenuto | ~7,0 | copy onesto, SEO locale, 6 pagine di approfondimento; mancano casi scritti con dati |
| **Totale** | **~7,0** | livello «menzione»; i siti premiati nell'archivio Chastiefol sono 7,2-7,9 |

## Cosa tiene sotto il voto

1. TBT del telefono (~920 ms): inizializzazioni da spezzare e rimandare (iubenda ~350 ms, idratazione ~600 ms, rendering ~3 s di CPU a 4×).
2. Un momento firma più forte nell'apertura e prove con profondità (3-5 casi con problema, azione, risultato: servono dati veri).
3. Prove su dispositivi veri.

## Aperto fuori dal codice

Guide bandi (serve la fonte ufficiale delle date), loghi dei clienti senza file (Quinto della Luna, Embassy, Banshi, NoleggioBar, Manuel Romanin, Homnia, Crystal, Locanda Gioia, Banca della Marca, Bonari),
stato di DICO, Reguta, Rig Cast, Bordocampo, CH77+ (non verificabile da fuori), sblocco Vercel.
