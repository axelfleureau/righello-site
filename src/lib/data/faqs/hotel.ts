import type { Faq } from './types';

/** Le domande della pagina «marketing per hotel»: una sola sorgente per la pagina, i dati strutturati e llms-full.txt. */
export const hotelFaqs: Faq[] = [
  {
    question: 'Che cosa cambia nel marketing di un hotel rispetto a quello di un’altra azienda?',
    answer:
      'L’hotel vende un’esperienza che l’ospite non può provare prima: per questo contano immagini e video veri, le recensioni e la facilità di chiedere disponibilità. Il lavoro parte da lì, poi si misura da dove arrivano le richieste.'
  },
  {
    question: 'Potete aiutarci ad avere più prenotazioni dirette?',
    answer:
      'Costruiamo il percorso che porta l’ospite dal tuo profilo e dal tuo sito alla richiesta diretta. Non promettiamo un numero di prenotazioni: lo stabiliamo insieme dopo aver guardato i dati di partenza e li misuriamo mese per mese.'
  },
  {
    question: 'Fate anche foto e video della struttura?',
    answer:
      'Sì. Produciamo foto, video e contenuti per i social con la nostra squadra, così racconto, sito e campagne parlano la stessa lingua.'
  },
  {
    question: 'Lavorate solo in Friuli-Venezia Giulia?',
    answer:
      'Lavoriamo in Friuli-Venezia Giulia e in Veneto, con sedi a Pordenone e a Mestre. Per strutture in altre regioni si valuta caso per caso.'
  },
  {
    question: 'Gli incentivi regionali possono coprire questi interventi?',
    answer:
      'Dipende dal bando in corso e dall’intervento. Nella nostra guida spieghiamo come orientarsi e rimandiamo alle fonti ufficiali per scadenze e importi: controlla sempre lì prima di decidere.'
  }
];
