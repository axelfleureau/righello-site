import { hotelFaqs } from './faqs/hotel';
import { gestionaliFaqs } from './faqs/gestionali';
import { videoFaqs } from './faqs/video';
import type { Faq } from './faqs/types';

/** Le pagine di approfondimento fuori dai quattro servizi: una riga qui basta ai dati strutturati, alle briciole e a llms. */
export interface ExtraLanding {
  path: string;
  /** Nome della pagina (briciola e servizio nei dati strutturati). */
  name: string;
  summary: string;
  areas: string[];
  faqs: Faq[];
}

export const extraLandings: ExtraLanding[] = [
  {
    path: '/marketing-hotel-friuli',
    name: 'Marketing per hotel',
    summary: 'Foto, video, social, advertising e siti per hotel, resort e strutture ricettive: più richieste dirette, misurate mese per mese.',
    areas: ['Friuli-Venezia Giulia', 'Veneto'],
    faqs: hotelFaqs
  },
  {
    path: '/gestionali-su-misura',
    name: 'Gestionali su misura',
    summary: 'Gestionali, web app e app per iPhone costruiti sul modo di lavorare dell’azienda, con codice e materiali del cliente.',
    areas: ['Friuli-Venezia Giulia', 'Veneto'],
    faqs: gestionaliFaqs
  },
  {
    path: '/video-production-pordenone',
    name: 'Video production',
    summary: 'Video per social e sito, racconti di strutture e località, interviste e dirette sportive, con riprese in Friuli-Venezia Giulia e Veneto.',
    areas: ['Pordenone', 'Mestre', 'Friuli-Venezia Giulia', 'Veneto'],
    faqs: videoFaqs
  }
];
