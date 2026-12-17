import { hotelFaqs } from './faqs/hotel';
import { gestionaliFaqs } from './faqs/gestionali';
import { videoFaqs } from './faqs/video';
import { appFaqs } from './faqs/app';
import { socialFaqs } from './faqs/social';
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
  },
  {
    path: '/sviluppo-app-pordenone',
    name: 'Sviluppo app',
    summary: 'App native per iPhone e iPad con versione web, dall’idea alla pubblicazione sullo store, con sedi a Pordenone e Mestre.',
    areas: ['Pordenone', 'Mestre', 'Friuli-Venezia Giulia', 'Veneto'],
    faqs: appFaqs
  },
  {
    path: '/social-media-pordenone',
    name: 'Social media',
    summary: 'Piano editoriale, foto, video e campagne per i social di aziende e strutture in Friuli-Venezia Giulia e Veneto, con report mensile.',
    areas: ['Pordenone', 'Mestre', 'Friuli-Venezia Giulia', 'Veneto'],
    faqs: socialFaqs
  }
];
