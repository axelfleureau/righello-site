/**
 * Le immagini di condivisione: una per pagina pubblica, 1200 x 630, in `static/og/`.
 *
 * Qui si decide cosa dice ogni immagine (titolo, riga di nota, foto vera del prodotto): lo script
 * `scripts/og-images.ts` legge questo elenco e le disegna con `scripts/og-images.py`;
 * le pagine leggono l'indirizzo da `og.ts`. Una pagina nuova in `pages.ts` deve avere la sua carta
 * (qui sotto) e il suo file: un test avvisa se manca.
 */
import { caseStudies, caseStudyHref, kindLabels, type CaseStudy } from '../data/case-studies';
import { serviceDetails, agencyAccent } from '../data/service-details';
import { COMPANY } from '../data/site';
import { ogKey } from './og';
import { sitePages } from './pages';

export interface OgCard {
  path: string;
  /** Nome del file in `static/og/`. */
  file: string;
  kicker: string;
  title: string;
  note?: string;
  /** Foto vera del prodotto (percorso dentro `static/`), se la pagina ne ha una. */
  image?: string;
  accent: [string, string];
}

const BRAND_SUFFIX = / \| Righello$/;
const place = 'Pordenone · Mestre';

type Fixed = Omit<OgCard, 'path' | 'file'>;

/** Le pagine che non nascono da un elenco di dati. */
const FIXED: Record<string, Fixed> = {
  '/': {
    kicker: 'Marketing e software',
    title: 'La tua crescita, inquadrata alla perfezione',
    note: 'Social, advertising, siti web, software e agenti AI',
    accent: agencyAccent
  },
  '/servizi': {
    kicker: 'Servizi',
    title: 'Quattro servizi, un solo team',
    note: 'Marketing e social media, advertising, siti web e software, agenti AI',
    accent: agencyAccent
  },
  '/agenzia-marketing-pordenone': {
    kicker: 'Agenzia',
    title: 'Agenzia marketing a Pordenone',
    note: 'Social, advertising, siti web e agenti AI per le aziende del Friuli-Venezia Giulia',
    accent: agencyAccent
  },
  '/marketing-hotel-friuli': {
    kicker: 'Hospitality',
    title: 'Marketing per hotel',
    note: 'Foto, video, social, advertising e siti per strutture ricettive in FVG e Veneto',
    accent: agencyAccent
  },
  '/gestionali-su-misura': {
    kicker: 'Software su misura',
    title: 'Gestionali su misura',
    note: 'Web app e app per iPhone costruite sul modo di lavorare della tua azienda',
    accent: agencyAccent
  },
  '/video-production-pordenone': {
    kicker: 'Video',
    title: 'Video production',
    note: 'Riprese, montaggio e dirette in Friuli-Venezia Giulia e Veneto',
    accent: agencyAccent
  },
  '/sviluppo-app-pordenone': {
    kicker: 'App',
    title: 'Sviluppo app iPhone e iPad',
    note: 'Dall’idea alla pubblicazione sullo store, con sedi a Pordenone e Mestre',
    accent: agencyAccent
  },
  '/social-media-pordenone': {
    kicker: 'Social media',
    title: 'Social media con un perché',
    note: 'Piano editoriale, foto, video e campagne con report mensile',
    accent: agencyAccent
  },
  '/agenzia-marketing-mestre': {
    kicker: 'Agenzia',
    title: 'Agenzia marketing a Mestre',
    note: 'Marketing, SEO locale, advertising e siti web per le aziende di Venezia e del Veneto',
    accent: agencyAccent
  },
  '/software-house-pordenone': {
    kicker: 'Software house',
    title: 'Software house a Pordenone',
    note: 'Software su misura, gestionali, app per iPhone e iPad e piattaforme web',
    accent: agencyAccent
  },
  '/software-house-mestre': {
    kicker: 'Software house',
    title: 'Software house a Mestre',
    note: 'Software su misura, app e piattaforme per Venezia e il Veneto',
    accent: agencyAccent
  },
  '/bando-intelligenza-artificiale-fvg-2026': {
    kicker: 'Guida',
    title: 'Bando AI FVG 2026',
    note: 'Requisiti, contributo e documenti, per le imprese del Friuli-Venezia Giulia',
    accent: agencyAccent
  },
  '/incentivi-hospitality-fvg-2026': {
    kicker: 'Guida',
    title: 'Incentivi per hotel e strutture ricettive',
    note: 'Voucher TUReSTA, Fondo turismo e bandi digitali: stato, calcolo e fonti ufficiali',
    accent: agencyAccent
  },
  '/progetti': {
    kicker: 'Progetti',
    title: 'App, gestionali, regia delle partite e siti',
    note: 'Alcune delle cose che abbiamo costruito, con lo stato vero di ognuno',
    accent: agencyAccent
  },
  '/chi-siamo': {
    kicker: 'Chi siamo',
    title: 'Studio digitale tra Pordenone e Mestre',
    note: `Prodotti nostri e software su misura, dal ${COMPANY.founded}`,
    accent: agencyAccent
  },
  '/contatti': {
    kicker: 'Contatti',
    title: 'Parliamo del tuo progetto',
    note: 'WhatsApp, email o modulo: rispondiamo entro 72 ore lavorative',
    accent: agencyAccent
  }
};

const studyOf = (path: string): CaseStudy | undefined =>
  caseStudies.find((s) => caseStudyHref(s) === path);

function fixedFor(path: string): Fixed {
  if (FIXED[path]) return FIXED[path];
  const service = serviceDetails.find((s) => `/servizi/${s.slug}` === path);
  if (service) {
    const title = service.seo.title.replace(BRAND_SUFFIX, '');
    return { kicker: 'Servizi', title, note: place, accent: service.accent };
  }
  const study = studyOf(path);
  if (study) {
    return {
      kicker: kindLabels[study.kind],
      title: study.name,
      note: study.status.label,
      image: `static${study.image}`,
      accent: study.accent
    };
  }
  throw new Error(
    `manca la carta di condivisione per ${path}: aggiungila in src/lib/seo/og-cards.ts`
  );
}

export const ogCards: OgCard[] = sitePages.map(({ path }) => ({
  path,
  file: `${ogKey(path)}.jpg`,
  ...fixedFor(path)
}));
