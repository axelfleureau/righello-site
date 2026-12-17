import type { Faq } from './types';

/** Le domande della pagina «sviluppo app»: una sola sorgente per la pagina, i dati strutturati e llms-full.txt. */
export const appFaqs: Faq[] = [
  {
    question: 'Che tipo di app sviluppate?',
    answer:
      'App native per iPhone e iPad, con la versione web quando serve: strumenti per il lavoro in movimento, app per i clienti di un’attività, app collegate a un gestionale. Le schede dei nostri prodotti mostrano cosa abbiamo già costruito.'
  },
  {
    question: 'Dalla prima idea alla pubblicazione, come si lavora?',
    answer:
      'Partiamo da una chiamata gratuita per capire a chi serve l’app e cosa deve fare per prima. Poi una proposta scritta, un prototipo da provare, le versioni di prova per i tester e, quando è pronta, la pubblicazione sullo store.'
  },
  {
    question: 'Quanto costa sviluppare un’app?',
    answer:
      'Dipende dalle funzioni, dalle schermate e dai sistemi da collegare. Non pubblichiamo un listino: dopo la prima chiamata ricevi una proposta scritta con le voci chiare.'
  },
  {
    question: 'Fate anche la pubblicazione sull’App Store?',
    answer:
      'Sì. Ci occupiamo della scheda sullo store, delle versioni di prova e degli aggiornamenti. Le app che pubblichiamo come nostre prodotti le teniamo in piedi ogni giorno.'
  },
  {
    question: 'L’app resta nostra?',
    answer:
      'Per i progetti su misura, codice, design e materiali sono del cliente. Per i prodotti nostri, come Óptima o Tetha, l’app resta di Righello e si usa come servizio.'
  },
  {
    question: 'Lavorate solo con aziende del Friuli-Venezia Giulia?',
    answer:
      'Lavoriamo soprattutto in Friuli-Venezia Giulia e in Veneto, con sedi a Pordenone e a Mestre, ma i progetti si seguono anche da remoto.'
  }
];
