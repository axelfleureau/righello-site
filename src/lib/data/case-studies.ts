export type ProjectKind = 'app' | 'gestionale' | 'broadcast' | 'piattaforma' | 'sito' | 'contenuti';
export type StatusTone = 'store' | 'beta' | 'live' | 'internal';

export interface ProjectStatus {
  tone: StatusTone;
  label: string;
}

export type InfographicId = 'match-production' | 'ch77-plus' | 'pa-assistant' | 'dico-flow';

export interface ProjectStage {
  type: 'browser' | 'phones' | 'tablet' | 'infographic';
  /** Per 'infographic' è la copertina (anteprime, schede, social), non viene disegnata. */
  src: string;
  alt: string;
  screens?: string[];
  /** Solo per type 'infographic': quale infografica animata disegnare. */
  graphic?: InfographicId;
}

export interface CaseStudy {
  id: string;
  name: string;
  sector: string;
  category: 'digital' | 'web' | 'content' | 'marketing';
  kind: ProjectKind;
  status: ProjectStatus;
  platform: string[];
  audience?: string;
  accent: [string, string];
  headline: string;
  text: string;
  focus: string[];
  href?: string;
  storeUrl?: string;
  /** Il pulsante principale resta il sito anche se l'app e' sullo store (gestionali: l'app si apre con l'account dell'azienda). */
  webFirst?: boolean;
  logo?: string;
  icon?: string;
  image: string;
  imagePosition?: string;
  /** Titolo (30-60 caratteri) e descrizione (70-160) della scheda per i motori di ricerca e le anteprime: dicono lo stato vero, senza promesse. */
  seo: { title: string; description: string };
  /** Lavoro fatto per un cliente (marchio, sito, video), non un prodotto di Righello: nei dati strutturati non e' un'app. */
  clientWork?: boolean;
  stage?: ProjectStage;
  featured?: boolean;
}

export const categoryColors: Record<CaseStudy['category'], string> = {
  digital: '#D6487E',
  web: '#06B6D4',
  content: '#8B5CF6',
  marketing: '#10B981',
};

export const categoryLabels: Record<CaseStudy['category'], string> = {
  digital: 'Digital product',
  web: 'Sito web',
  content: 'Foto e video',
  marketing: 'Marketing',
};

export const kindLabels: Record<ProjectKind, string> = {
  app: 'App iOS',
  gestionale: 'Gestionale',
  broadcast: 'Regia TV',
  piattaforma: 'Piattaforma web',
  sito: 'Sito su misura',
  contenuti: 'Foto e video',
};

/**
 * Come si sceglie un tipo di progetto (filtri dell'elenco e scelta in apertura): una parola breve
 * e una riga che dice a cosa serve. Una sola sorgente: i conteggi si ricavano da caseStudies.
 */
export const kindChoice: Record<ProjectKind, { label: string; hint: string }> = {
  app: { label: 'App', hint: 'Per iPhone e iPad' },
  gestionale: { label: 'Gestionali', hint: 'Per chi lavora ogni giorno' },
  broadcast: { label: 'Regia TV', hint: 'Dal campo allo schermo' },
  piattaforma: { label: 'Piattaforme', hint: 'Sul web, per molti utenti' },
  sito: { label: 'Siti', hint: 'Su misura, per i clienti' },
  contenuti: { label: 'Foto e video', hint: 'Per far scegliere un marchio' },
};

// Schermate della build attuale (1.2.7) dal simulatore. L'ordine serve alla scena a ventaglio:
// [0] centro, [1] sinistra, [3] destra ([2] non e' usata: tienila comunque, serve almeno 4 voci).
const phonesBuffr = [
  '/products/buffr/libreria-v2.webp',
  '/products/buffr/campo-v2.webp',
  '/progetti/landing/buffr/clip.webp',
  '/products/buffr/montaggio-v2.webp',
];

// Schermate vere dell'app (build di sviluppo sul simulatore, 12/11/2026): la prova senza Mac usa il Mac finto dell'app.
// [0] centro, [1] sinistra, [3] destra ([2] non e' usata: serve almeno 4 voci).
// Schermate vere dell'app (simulatore, build di dicembre 2026). [0] centro, [1] sinistra, [3] destra ([2] non usata).
const phonesKotoba = [
  '/progetti/landing/kotoba/lezione.webp',
  '/progetti/landing/kotoba/percorso.webp',
  '/progetti/landing/kotoba/esito.webp',
  '/progetti/landing/kotoba/tabelle.webp',
];

const phonesEco = [
  '/progetti/landing/eco/oggi.webp',
  '/progetti/landing/eco/recensioni.webp',
  '/progetti/landing/eco/approva.webp',
  '/progetti/landing/eco/negativa.webp',
];

const phonesSquadro = [
  '/progetti/landing/squadro/pianta.webp',
  '/progetti/landing/squadro/3d.webp',
  '/progetti/landing/squadro/progetto.webp',
  '/progetti/landing/squadro/differenze.webp',
];

const phonesPerigscope = [
  '/progetti/landing/perigscope/prova-senza-mac.webp',
  '/progetti/landing/perigscope/benvenuto.webp',
  '/progetti/landing/perigscope/accesso.webp',
  '/progetti/landing/perigscope/tastiera-mac.webp',
];

export const caseStudies: CaseStudy[] = [
  {
    id: 'buffr',
    name: 'BUFFR',
    sector: 'Prodotto iOS',
    category: 'digital',
    kind: 'app',
    status: { tone: 'store', label: 'Pubblicata su App Store' },
    platform: ['iPhone'],
    audience: 'Sport, eventi live, creator e redazioni',
    accent: ['#D6487E', '#7A2B8F'],
    headline: 'Registra sempre. Salva dopo che è successo.',
    text:
      'La camera tiene gli ultimi secondi: quando succede qualcosa, un tocco li salva come clip, con il momento e il punteggio. Poi BUFFR monta il video della partita, anche con più telefoni.',
    focus: ['Buffer retroattivo', 'Montaggio automatico', 'Team e partite', 'App Store'],
    href: '/buffr',
    storeUrl: 'https://apps.apple.com/it/app/buffr/id6769990725',
    logo: '/logo-icon.png',
    icon: '/progetti/icons/buffr.webp',
    image: '/products/buffr/replay-in-un-tap.jpg',
    imagePosition: 'center top',
    stage: {
      type: 'phones',
      src: phonesBuffr[0],
      alt: 'BUFFR: la camera con il pulsante Avvia buffer e le schermate di libreria e montaggio',
      screens: phonesBuffr,
    },
    featured: true,
    seo: {
      title: 'BUFFR: app per iPhone che salva gli ultimi secondi',
      description:
        'BUFFR è l’app per iPhone di Righello: la camera tiene gli ultimi secondi e un tocco li salva come clip. Poi monta il video della partita.',
    },
  },
  {
    id: 'buffr-live',
    name: 'BUFFR Live',
    sector: 'App e sito per il calcio dilettantistico',
    category: 'digital',
    kind: 'app',
    status: { tone: 'beta', label: 'Sito online · app in prova' },
    platform: ['iPhone', 'Web'],
    audience: 'Chi segue il calcio dilettantistico di Veneto e Friuli',
    accent: ['#E5446D', '#6C2BD9'],
    headline: 'Il calcio dei dilettanti, in diretta.',
    text:
      'Risultati live, cronaca, formazioni, calendari e mappa dei campi per il calcio dilettantistico di Veneto e Friuli. I dati nascono dal Palmare dei cronisti, direttamente dal campo.',
    focus: ['Dati live', 'App iOS', 'Sito web', 'Palmare dei cronisti'],
    href: 'https://live.wearerighello.com',
    icon: '/progetti/icons/buffr-live.webp',
    image: '/progetti/stage/buffr-live.webp',
    stage: {
      type: 'browser',
      src: '/progetti/stage/buffr-live.webp',
      alt: 'BUFFR Live: la pagina delle partite del giorno con i risultati in diretta',
    },
    featured: true,
    seo: {
      title: 'BUFFR Live: calcio dilettanti in diretta, Veneto e Friuli',
      description:
        'Risultati live, cronaca, formazioni, calendari e mappa dei campi per il calcio dilettantistico di Veneto e Friuli. Sito online, app iPhone in prova.',
    },
  },
  {
    id: 'bordocampo',
    name: 'Bordocampo',
    sector: 'Produzione automatica delle partite',
    category: 'digital',
    kind: 'broadcast',
    status: { tone: 'internal', label: 'Motore interno in uso' },
    platform: ['Render automatico'],
    audience: 'Produzione televisiva sportiva',
    accent: ['#E11D2E', '#F5C400'],
    headline: 'Dal palmare del cronista alla partita pronta per la TV.',
    text:
      'Il cronista segna gli eventi dal palmare, tu controlli marker, dati, loghi e approvazioni, poi la produzione automatica monta la partita da televisione con le grafiche già al loro posto: tempo e risultato, formazioni, rigori, pubblicità e replay.',
    focus: ['Grafiche automatiche', 'Replay e highlights', 'Formazioni e rigori', 'Sponsor in campo'],
    icon: '/progetti/icons/produzione-partite.webp',
    image: '/progetti/regia/gol-scorebug.webp',
    imagePosition: 'center center',
    stage: {
      type: 'infographic',
      graphic: 'match-production',
      src: '/progetti/regia/gol-scorebug.webp',
      alt: 'Schema animato della produzione delle partite: riprese, squadre, eventi e sponsor entrano nel Motore TV Studio e escono come partita con le grafiche, replay e highlights, e programmi per Canale 77 e i televisori',
    },
    featured: true,
    seo: {
      title: 'Bordocampo: produzione automatica delle partite',
      description:
        'Bordocampo: il cronista segna gli eventi dal palmare e la produzione automatica monta la partita da televisione con grafiche e replay. Motore in uso interno.',
    },
  },
  {
    id: 'ch77-plus',
    name: 'CH77+',
    sector: 'Canale 77 Premium e dirette in esclusiva',
    category: 'digital',
    kind: 'broadcast',
    status: { tone: 'beta', label: 'Attivazione online · esclusive da programmare' },
    platform: ['Web', 'HbbTV', 'Smart TV', 'Android TV'],
    audience: 'Spettatori di sport locale',
    accent: ['#4F7CFF', '#FACC15'],
    headline: 'Codice e QR sulla TV; accesso e pagamento dal telefono. Niente password col telecomando.',
    text:
      'Il televisore mostra un codice e un QR, il telefono apre la pagina di attivazione, si accede e si attiva Premium: la TV se ne accorge da sola e sblocca le dirette in esclusiva, quando ce ne sono.',
    focus: ['Abbinamento TV e telefono', 'Accesso con account', 'Dirette in esclusiva', 'HbbTV e Android TV'],
    href: 'https://ch77.wearerighello.com',
    logo: '/logos/canale-77.webp',
    icon: '/progetti/icons/ch77-plus.webp',
    image: '/progetti/landing/ch77-plus/tv-codice-qr.webp',
    stage: {
      type: 'infographic',
      graphic: 'ch77-plus',
      src: '/progetti/landing/ch77-plus/tv-codice-qr.webp',
      alt: 'Schema animato dell\'attivazione di CH77+: la TV mostra codice e QR, il telefono apre la pagina di attivazione, si accede, la TV controlla ogni tre secondi e si sblocca, e compaiono le dirette in esclusiva',
    },
    featured: true,
    seo: {
      title: 'CH77+: dirette in esclusiva sulla TV, attivate dal telefono',
      description:
        'CH77+ mostra un codice e un QR sulla TV: dal telefono si accede e si attiva Premium, e la TV sblocca le dirette in esclusiva di Canale 77.',
    },
  },
  {
    id: 'optima',
    name: 'Óptima',
    sector: 'Gestionale per agenzie e studi',
    category: 'digital',
    kind: 'gestionale',
    status: { tone: 'store', label: 'Online · app su App Store' },
    platform: ['Web', 'iPhone'],
    audience: 'Agenzie e studi professionali',
    accent: ['#D6487E', '#7C5CFF'],
    headline: 'Brief alle 9. Approvato alle 18. Óptima tiene il ritmo.',
    text:
      'Il gestionale con intelligenza artificiale per agenzie e studi: clienti, task, revisioni con il cliente, preventivi, ore e buoni, sul web e su iPhone.',
    focus: ['Gestionale AI', 'Web e iPhone', 'Video review', 'Preventivi'],
    href: 'https://appbeta.wearerighello.com',
    storeUrl: 'https://apps.apple.com/it/app/optima/id6818720485',
    webFirst: true,
    icon: '/progetti/icons/optima.webp',
    image: '/progetti/stage/optima.webp',
    stage: {
      type: 'browser',
      src: '/progetti/stage/optima.webp',
      alt: 'Óptima: la pagina iniziale con l\'assistente che risponde dai dati dello studio',
    },
    featured: true,
    seo: {
      title: 'Óptima: gestionale con AI per agenzie e studi | Righello',
      description:
        'Óptima è il gestionale con intelligenza artificiale per agenzie e studi: clienti, task, revisioni, preventivi, ore e buoni. Web e iPhone, su App Store.',
    },
  },
  {
    id: 'tetha',
    name: 'Tetha',
    sector: 'SaaS per l\'edilizia',
    category: 'digital',
    kind: 'gestionale',
    status: { tone: 'store', label: 'Online · app su App Store' },
    platform: ['Web', 'iPhone'],
    audience: 'Imprese edili, lattonieri e subappaltatori',
    accent: ['#1FBF8F', '#0E4D45'],
    headline: 'Un software che tiene il cantiere in regola prima che un documento scaduto lo fermi.',
    text:
      'Imprese edili, lattonieri e subappaltatori tenevano scadenze e idoneità sanitarie su fogli Excel sparsi. Tetha legge i documenti scansionati dal telefono o mandati su Telegram, avvisa trenta giorni prima di ogni scadenza e prepara in un clic il dossier che il committente chiede al cancello del cantiere.',
    focus: ['Software per l\'edilizia', 'Bot Telegram', 'Automazione documentale', 'Dashboard'],
    href: 'https://tetha.wearerighello.com',
    storeUrl: 'https://apps.apple.com/it/app/tetha/id6816619312',
    webFirst: true,
    icon: '/progetti/icons/tetha.webp',
    image: '/progetti/stage/tetha.webp',
    stage: {
      type: 'browser',
      src: '/progetti/stage/tetha.webp',
      alt: 'Tetha: la scadenza dei documenti di cantiere su telefono e su web',
    },
    featured: true,
    seo: {
      title: 'Tetha: software per scadenze e documenti del cantiere',
      description:
        'Tetha legge i documenti scansionati dal telefono, avvisa trenta giorni prima di ogni scadenza e prepara il dossier per imprese edili e subappaltatori.',
    },
  },
  {
    id: 'kotoba',
    name: 'Kotoba',
    sector: 'App per imparare il giapponese',
    category: 'digital',
    kind: 'app',
    status: { tone: 'beta', label: 'App iPhone in prova' },
    platform: ['iPhone'],
    audience: 'Chi parla italiano e vuole leggere il giapponese partendo da zero',
    accent: ['#C8102E', '#2F6B43'],
    headline: 'Una foglia alla volta.',
    text:
      'Hiragana e katakana con trucchi per ricordarli pensati per chi parla italiano, parole di base, note di grammatica e un ripasso che torna sui segni al momento giusto. Tutto sul telefono: niente account, niente server.',
    focus: ['Hiragana e katakana', 'Mnemonici in italiano', 'Ripasso spaziato', 'Pronuncia con voce giapponese'],
    icon: '/progetti/icons/kotoba.webp',
    image: '/progetti/landing/kotoba/lezione.webp',
    imagePosition: 'center top',
    stage: {
      type: 'phones',
      src: phonesKotoba[0],
      alt: 'Kotoba: una lezione di hiragana con il trucco per ricordare il segno, il percorso, l’esito della lezione e le tabelle',
      screens: phonesKotoba,
    },
    seo: {
      title: 'Kotoba: imparare il giapponese partendo dall’italiano',
      description:
        'Kotoba insegna hiragana e katakana con trucchi per chi parla italiano, parole di base e ripasso spaziato. Tutto sul telefono, senza account. App in prova.',
    },
  },
  {
    id: 'perigscope',
    name: 'Perigscope',
    sector: 'Il Mac sull’iPhone',
    category: 'digital',
    kind: 'app',
    status: { tone: 'store', label: 'Pubblicata su App Store' },
    platform: ['iPhone', 'Mac'],
    audience: 'Chi lavora sul Mac e vuole usarlo anche lontano dalla scrivania',
    accent: ['#FF0090', '#6D28D9'],
    headline: 'Il tuo Mac, in tasca.',
    text:
      'Vedi lo schermo del tuo Mac sull’iPhone, muovi il puntatore, clicchi e scrivi come se fossi alla scrivania, da casa o da fuori. Trackpad vero, tastiera da Mac, dettatura, e tutto cifrato da capo a capo.',
    focus: ['Controllo remoto', 'Trackpad e tastiera', 'iPhone Duo', 'Cifrato da capo a capo'],
    href: 'https://perigscope.wearerighello.com',
    storeUrl: 'https://apps.apple.com/it/app/perigscope/id6826381109',
    icon: '/progetti/icons/perigscope.webp',
    image: '/progetti/landing/perigscope/prova-senza-mac.webp',
    imagePosition: 'center top',
    stage: {
      type: 'phones',
      src: phonesPerigscope[0],
      alt: 'Perigscope: la prova senza Mac, il benvenuto, l’accesso con email e la tastiera da Mac sull’iPhone',
      screens: phonesPerigscope,
    },
    seo: {
      title: 'Perigscope: il tuo Mac sull’iPhone, con trackpad e tastiera',
      description:
        'Perigscope porta il tuo Mac sull’iPhone: trackpad vero, tastiera da Mac, dettatura, cifratura da capo a capo. Pensata per iPhone Duo. App su App Store.',
    },
  },
  {
    id: 'eco',
    name: 'Eco',
    sector: 'Risposte alle recensioni di Google',
    category: 'digital',
    kind: 'app',
    status: { tone: 'store', label: 'Pubblicata su App Store' },
    platform: ['iPhone', 'Web'],
    audience: 'Attività con recensioni su Google e chi le segue per più clienti',
    accent: ['#F7AE24', '#201911'],
    headline: 'Rispondi alle recensioni di Google dall’iPhone, con la voce della tua attività.',
    text:
      'Eco ti avvisa quando arriva una recensione su Google e ti presenta una risposta già pronta, scritta con la voce della tua attività. La leggi, la ritocchi con un tocco se serve e la pubblichi. Le risposte delicate restano sempre a una persona.',
    focus: ['Recensioni di Google', 'Bozze nella voce dell’attività', 'Approvazione con annulla', 'Più clienti in un posto'],
    href: 'https://risposte.wearerighello.com',
    storeUrl: 'https://apps.apple.com/it/app/eco-risposte-alle-recensioni/id6821380088',
    icon: '/progetti/icons/eco.webp',
    image: phonesEco[0],
    imagePosition: 'center top',
    stage: {
      type: 'phones',
      src: phonesEco[0],
      alt: 'Eco: le risposte da approvare della giornata, l’elenco delle recensioni con la bozza pronta, l’approvazione una per una e una recensione negativa da rileggere',
      screens: phonesEco,
    },
    seo: {
      title: 'Eco: risposte alle recensioni di Google, per iPhone',
      description:
        'Eco ti avvisa quando arriva una recensione su Google e prepara la risposta con la voce della tua attività: la leggi, la ritocchi e la pubblichi. Su App Store.',
    },
  },
  {
    id: 'squadro',
    name: 'Squadro',
    sector: 'Rilievo di stanze con il LiDAR',
    category: 'digital',
    kind: 'app',
    status: { tone: 'store', label: 'Pubblicata su App Store' },
    platform: ['iPhone'],
    audience: 'Chi deve rilevare e quotare un ambiente: tecnici, progettisti, chi ristruttura',
    accent: ['#D9784F', '#172039'],
    headline: 'Rilievo, progetto e consegna con un solo telefono.',
    text:
      'Squadro trasforma l’iPhone in uno strumento di rilievo: con il sensore LiDAR scansioni una stanza o un intero appartamento e ottieni la pianta quotata, la vista 3D, le differenze fra stato attuale e progetto, e il PDF o il file per il CAD.',
    focus: ['Pianta quotata', 'Vista 3D', 'Stato attuale e progetto', 'PDF, DXF e OBJ'],
    storeUrl: 'https://apps.apple.com/it/app/squadro/id6821417058',
    icon: '/progetti/icons/squadro.webp',
    image: phonesSquadro[0],
    imagePosition: 'center top',
    stage: {
      type: 'phones',
      src: phonesSquadro[0],
      alt: 'Squadro: la pianta quotata di una stanza, la vista 3D, il progetto con le aperture e le differenze fra stato attuale e progetto',
      screens: phonesSquadro,
    },
    seo: {
      title: 'Squadro: la pianta di una stanza con il LiDAR dell’iPhone',
      description:
        'Squadro scansiona una stanza con il LiDAR dell’iPhone e dà la pianta quotata, il 3D, le differenze con il progetto e l’export in PDF e DXF. Su App Store.',
    },
  },
  {
    id: 'gusto-raffinato',
    name: 'Gusto Raffinato',
    sector: 'App per chi esce a mangiare',
    category: 'digital',
    kind: 'app',
    status: { tone: 'store', label: 'Pubblicata su App Store' },
    platform: ['iPhone'],
    audience: 'Chi cerca un locale in Friuli Venezia Giulia',
    accent: ['#F0A33A', '#8A4B12'],
    headline: 'Trovi il locale, chiedi un tavolo, e i timbri arrivano da soli.',
    text:
      'L\'app per i clienti: il catalogo dei locali del Friuli Venezia Giulia, la prenotazione dove il locale usa Gusto, le tessere fedeltà che si riempiono dai consumi veri (anche in Wallet) e il menu letto sulle tue esigenze alimentari.',
    focus: ['iPhone', 'Catalogo dei locali', 'Prenotazione', 'Tessere fedeltà', 'Menu e allergie'],
    href: 'https://gustoraffinato.com',
    storeUrl: 'https://apps.apple.com/it/app/gusto-raffinato/id6778067479',
    icon: '/progetti/icons/gusto-raffinato.webp',
    image: '/progetti/stage/gusto-raffinato.webp',
    stage: {
      type: 'browser',
      src: '/progetti/stage/gusto-raffinato.webp',
      alt: 'Gusto Raffinato: il sito e l\'app per i clienti dei locali',
    },
    featured: true,
    seo: {
      title: 'Gusto Raffinato: app per prenotare nei locali del FVG',
      description:
        'L’app per i clienti: catalogo dei locali del Friuli-Venezia Giulia, prenotazione dove il locale usa Gusto, tessere fedeltà anche in Wallet. Su App Store.',
    },
  },
  {
    id: 'gusto-raffinato-sala',
    name: 'Gusto Raffinato Sala',
    sector: 'Gestionale per ristoranti e locali',
    category: 'digital',
    kind: 'gestionale',
    status: { tone: 'store', label: 'Pubblicata su App Store · iPad e iPhone' },
    platform: ['iPad', 'iPhone'],
    audience: 'Ristoratori e personale di sala',
    accent: ['#F0A33A', '#8A4B12'],
    headline: 'Tutta la sala su un iPad. Il cameriere, nel telefono.',
    text:
      'Il gestionale per chi ha un locale: la sala in 3D con tavoli e conti, l\'agenda della serata, le comande dal palmare del cameriere, il magazzino e il costo dei piatti.',
    focus: ['iPad e iPhone', 'Sala in 3D', 'Palmare per i camerieri', 'Magazzino e costo dei piatti'],
    href: 'https://gustoraffinato.com',
    storeUrl: 'https://apps.apple.com/it/app/gusto-raffinato-sala/id6816738724',
    icon: '/progetti/icons/gusto-raffinato-sala.webp',
    image: '/progetti/stage/gusto-sala-ipad.webp',
    stage: {
      type: 'tablet',
      src: '/progetti/stage/gusto-sala-ipad.webp',
      alt: 'Gusto Raffinato Sala: la sala di un locale in 3D su iPad, con il palmare del cameriere',
      screens: ['/progetti/stage/gusto-sala-palmare-1.webp'],
    },
    featured: true,
    seo: {
      title: 'Gusto Raffinato Sala: gestionale per ristoranti su iPad',
      description:
        'Gestionale per chi ha un locale: sala in 3D con tavoli e conti, agenda della serata, comande dal telefono del cameriere. App iPad e iPhone su App Store.',
    },
  },
  {
    id: 'lumis',
    name: 'Lumis',
    sector: 'Web app e media workflow',
    category: 'digital',
    kind: 'piattaforma',
    status: { tone: 'live', label: 'Sito online' },
    platform: ['Web'],
    audience: 'Fotografi di eventi',
    accent: ['#E8196A', '#0B0B0D'],
    headline: 'Dallo scatto alla vendita: gallery con il tuo marchio, consegna sicura.',
    text:
      'La piattaforma per fotografi di eventi: gallery ordinate in album, anteprime con filigrana, pagamento con carta sicuro e download in alta risoluzione. Sul sito e, in prova, su iPhone.',
    focus: ['Web app', 'Gallery brandizzate', 'Filigrana e originali protetti', 'Pagamenti sicuri', 'App iPhone'],
    href: 'https://lumis.wearerighello.com',
    icon: '/progetti/icons/lumis.webp',
    image: '/progetti/stage/lumis.webp',
    stage: {
      type: 'browser',
      src: '/progetti/stage/lumis.webp',
      alt: 'Lumis: la pagina iniziale della piattaforma per vendere le foto degli eventi',
    },
    featured: true,
    seo: {
      title: 'Lumis: gallery e vendita foto per fotografi di eventi',
      description:
        'La piattaforma per fotografi di eventi: gallery in album, anteprime con filigrana, pagamento con carta e download in alta risoluzione. Sito online.',
    },
  },
  {
    id: 'rigcast',
    name: 'Rig Cast',
    sector: 'Camera di regia su iPhone',
    category: 'digital',
    kind: 'broadcast',
    status: { tone: 'beta', label: 'App in prova' },
    platform: ['iPhone'],
    audience: 'Regie e troupe video',
    accent: ['#3B82F6', '#22C55E'],
    headline: 'L\'iPhone diventa una camera di regia.',
    text:
      'Il video va dritto dal telefono alla regia in RTMP, RTMPS o SRT, con ottiche, fuoco ed esposizione manuali e controlli rapidi. L\'app è tutta in orizzontale, pensata per stare sul treppiede.',
    focus: ['Streaming dal vivo', 'Controlli manuali', 'SRT e RTMP', 'iPhone'],
    icon: '/progetti/icons/rigcast.webp',
    image: '/progetti/icons/rigcast.webp',
    imagePosition: 'center center',
    seo: {
      title: 'Rig Cast: l’iPhone come camera di regia in RTMP e SRT',
      description:
        'Rig Cast manda il video dal telefono alla regia in RTMP, RTMPS o SRT, con ottiche, fuoco ed esposizione manuali. App per iPhone in prova.',
    },
  },
  {
    id: 'canale77',
    name: 'Canale 77 On Demand',
    sector: 'Piattaforma video on demand e diretta',
    category: 'digital',
    kind: 'broadcast',
    status: { tone: 'live', label: 'Sito online · HbbTV e app TV in prova' },
    platform: ['Web', 'HbbTV', 'Smart TV'],
    audience: 'Spettatori di sport locale',
    accent: ['#4F7CFF', '#FACC15'],
    headline: 'Le partite, quando vuoi, anche sul televisore.',
    text:
      'Il catalogo di Canale 77, CalcioFVG Live e CalcioVeneto Live in un posto solo: highlights, interviste, rubriche e partite, sul sito e, in prova, sull\'HbbTV del digitale terrestre e sulle app per televisore (Android TV, Samsung, LG).',
    focus: ['Video on demand', 'Diretta', 'HbbTV', 'Smart TV'],
    href: 'https://ch77.wearerighello.com',
    logo: '/logos/canale-77.webp',
    image: '/progetti/stage/canale77.webp',
    stage: {
      type: 'browser',
      src: '/progetti/stage/canale77.webp',
      alt: 'Canale 77 On Demand: la pagina iniziale con highlights, interviste e rubriche',
    },
    seo: {
      title: 'Canale 77 On Demand: partite su sito, TV e HbbTV',
      description:
        'Il catalogo di Canale 77, CalcioFVG Live e CalcioVeneto Live: highlights, interviste e partite sul sito e, in prova, su HbbTV e app per televisore. Di Righello.',
    },
  },
  {
    id: 'dico',
    name: 'DICO.ONLINE',
    sector: 'Piattaforma comunicazione PA',
    category: 'digital',
    kind: 'piattaforma',
    status: { tone: 'beta', label: 'In test preliminare · invii ai cittadini non attivi' },
    platform: ['Web'],
    audience: 'Comuni, enti e pubblica amministrazione',
    accent: ['#F2B83B', '#1E3A5F'],
    headline: 'Un solo messaggio per uscita, e i dettagli a un clic.',
    text:
      'DICO prepara le comunicazioni dei Comuni per dove le persone guardano davvero: WhatsApp e Telegram. Si incolla un testo o si indicano fino a cinque link del sito del Comune, e «Prepara il messaggio» compila i campi e scrive nello stile dell\'ente. La redazione ritocca e approva. Esce un solo messaggio per volta, di norma uno a settimana, con le emergenze in cima e una riga per tematica: ogni link apre la pagina della settimana sul sito del Comune. L\'archivio e gli allegati sono ospitati in Europa.',
    focus: ['Messaggio settimanale', 'Pagine per tematica', 'Redazione con IA', 'Portale enti'],
    href: 'https://www.dico.online',
    logo: '/logos/dico-online.webp',
    icon: '/progetti/icons/dico.webp',
    image: '/progetti/stage/dico.webp',
    stage: {
      type: 'infographic',
      graphic: 'dico-flow',
      src: '/progetti/stage/dico.webp',
      alt: 'Schema animato di DICO: la redazione prepara il messaggio, lo approva, esce un solo messaggio a settimana con un link per tematica e ogni link apre la pagina dedicata di quella tematica',
    },
    seo: {
      title: 'DICO.ONLINE: messaggi dei Comuni su WhatsApp e Telegram',
      description:
        'DICO porta le comunicazioni dei Comuni su WhatsApp e Telegram: un solo messaggio per uscita, con i dettagli sul sito del Comune. In test preliminare.',
    },
  },
  {
    id: 'assistenti-pa',
    name: 'Assistenti AI per i Comuni',
    sector: 'Assistenti automatici per i cittadini',
    category: 'digital',
    kind: 'piattaforma',
    status: { tone: 'beta', label: 'In sperimentazione in un Comune del Friuli Venezia Giulia' },
    platform: ['WhatsApp', 'Web'],
    audience: 'Comuni e pubblica amministrazione',
    accent: ['#F2B83B', '#1E3A5F'],
    headline: 'Rispondono ai cittadini con le pagine del Comune, e dicono quando non lo sanno.',
    text:
      'Assistenti alimentati dai dati di ciascun ente. Il bot WhatsApp di un Comune legge le pagine ufficiali (servizi, eventi, notizie) e risponde rimandando alla fonte; i dati personali vengono anonimizzati prima di essere elaborati; se l\'informazione non c\'è, lo dice onestamente invece di inventarla. Anche DICO ha una memoria per ogni Comune: i messaggi già pubblicati, usati per scrivere i nuovi nello stile dell\'ente, sempre con il controllo della redazione.',
    focus: ['Assistente su WhatsApp', 'Risposte con la fonte', 'Dati personali anonimizzati', 'Memoria di ogni Comune'],
    icon: '/progetti/icons/assistenti-pa.webp',
    image: '/progetti/icons/assistenti-pa.webp',
    imagePosition: 'center center',
    stage: {
      type: 'infographic',
      graphic: 'pa-assistant',
      src: '/progetti/icons/assistenti-pa.webp',
      alt: 'Schema animato di un assistente del Comune: il cittadino chiede su WhatsApp, i dati personali vengono coperti, l\'assistente cerca nelle fonti del Comune e risponde indicando la fonte oppure dicendo che non lo sa',
    },
    seo: {
      title: 'Assistenti AI per i Comuni: risposte dalle pagine dell’ente',
      description:
        'Il bot WhatsApp di un Comune risponde con le pagine ufficiali dell’ente e, se l’informazione non c’è, lo dice. In sperimentazione in un Comune del FVG.',
    },
  },
  {
    id: 'neura',
    name: 'Neura',
    sector: 'EdTech per famiglie',
    category: 'digital',
    kind: 'piattaforma',
    // Verificato il 18/12/2026: neura.wearerighello.com risponde 402 (Vercel, DEPLOYMENT_DISABLED). Tornare a 'Sito online' quando risponde 200.
    status: { tone: 'beta', label: 'Sito non raggiungibile al momento' },
    platform: ['Web'],
    audience: 'Famiglie di studenti con difficoltà di apprendimento',
    accent: ['#8B3DFF', '#E040FB'],
    headline: 'Marchio, sito e video per una startup che aiuta chi studia con difficoltà di apprendimento.',
    text:
      'Neura Education propone un assistente di studio per ragazzi con difficoltà di apprendimento. Noi abbiamo curato come si presenta: il marchio, un sito di una pagina che spiega problema, metodo e prezzo a un genitore, e un video verticale per i social.',
    focus: ['Marchio', 'Sito di presentazione', 'Video per i social', 'Testi per le famiglie'],
    href: 'https://neura.wearerighello.com',
    logo: '/logos/neura.png',
    image: '/progetti/stage/neura.webp',
    stage: {
      type: 'browser',
      src: '/progetti/stage/neura.webp',
      alt: 'Neura: la pagina iniziale dell\'assistente di studio per ragazzi con difficoltà di apprendimento',
    },
    seo: {
      title: 'Neura Education: marchio, sito e video per una startup',
      description:
        'Per Neura Education, startup con un assistente di studio per ragazzi con difficoltà di apprendimento, Righello ha curato marchio, sito e video verticale.',
    },
    clientWork: true,
  },
  {
    id: 'portopiccolo-apartments',
    name: 'Portopiccolo Apartments',
    sector: 'Short-term rental & Hospitality',
    category: 'web',
    kind: 'sito',
    status: { tone: 'live', label: 'Online' },
    platform: ['Web'],
    audience: 'Ospiti del borgo di Portopiccolo',
    accent: ['#C9A66B', '#1F6F8B'],
    headline: 'Un sito che prenota da solo, collegato in tempo reale al calendario del gestionale, non una vetrina.',
    text:
      'Trentaquattro appartamenti nel borgo di Portopiccolo: prezzo "da" calcolato sul primo soggiorno davvero prenotabile, non sulla tariffa di bassa stagione, e prenotazione diretta senza passare dal telefono.',
    focus: ['Prenotazione diretta', 'Gestionale collegato', 'Prezzi dinamici', 'Esperienza di prenotazione'],
    href: 'https://www.portopiccoloapartments.com',
    logo: '/logos/portopiccolo-apartments.webp',
    image: '/progetti/stage/portopiccolo-apartments.webp',
    stage: {
      type: 'browser',
      src: '/progetti/stage/portopiccolo-apartments.webp',
      alt: 'Portopiccolo Apartments: la pagina iniziale con la ricerca delle date',
    },
    seo: {
      title: 'Portopiccolo Apartments: sito con prenotazione diretta',
      description:
        'Il sito di trentaquattro appartamenti nel borgo di Portopiccolo: calendario collegato al gestionale, prezzo “da” reale e prenotazione diretta. Online.',
    },
  },
  {
    id: 'bibione-sand-storm',
    name: 'Bibione Sand Storm',
    sector: 'Sito di un evento sportivo',
    category: 'web',
    kind: 'sito',
    status: { tone: 'live', label: 'Online' },
    platform: ['Web'],
    audience: 'Pubblico e piloti dell\'evento',
    accent: ['#F5C400', '#1A1A1A'],
    headline: 'Motocross e quad sulla sabbia, con un sito che ha la stessa energia.',
    text:
      'Rifacimento completo del sito dell\'evento: diciassette pagine, animazioni a scorrimento e sezioni sagomate. Online dal 30 settembre 2026.',
    focus: ['17 pagine', 'Animazioni a scorrimento', 'Sito di evento', 'Bilingue'],
    href: 'https://www.bibionesandstorm.it',
    logo: '/logos/bibione-sand-storm.webp',
    image: '/progetti/stage/bibione-sand-storm.webp',
    stage: {
      type: 'browser',
      src: '/progetti/stage/bibione-sand-storm.webp',
      alt: 'Bibione Sand Storm: la pagina iniziale del campionato del mondo su sabbia',
    },
    seo: {
      title: 'Bibione Sand Storm: il sito dell’evento su sabbia',
      description:
        'Rifacimento completo del sito di Bibione Sand Storm, motocross e quad sulla sabbia: diciassette pagine, online dal 30 settembre 2026.',
    },
  },
  {
    id: 'scuola-sci-piancavallo',
    name: 'Scuola Sci Piancavallo',
    sector: 'Sport e turismo di montagna',
    category: 'web',
    kind: 'sito',
    status: { tone: 'live', label: 'Online' },
    platform: ['Web'],
    audience: 'Sciatori e famiglie',
    accent: ['#2F6BFF', '#0B1B3F'],
    headline: 'Un sito che segue la stagione: neve e corsi d\'inverno, camp d\'estate.',
    text:
      'Corsi, prezzi e prenotazione in un unico sito. La stagione decide testi e pulsanti: in inverno corsi di sci e snowboard, in estate camp e pista sintetica.',
    focus: ['Prenotazione corsi', 'Listino filtrabile', 'Sito stagionale', 'Bilingue'],
    href: 'https://www.scuolascipiancavallo.it',
    logo: '/logos/scuola-sci-piancavallo.png',
    image: '/progetti/stage/scuola-sci-piancavallo.webp',
    stage: {
      type: 'browser',
      src: '/progetti/stage/scuola-sci-piancavallo.webp',
      alt: 'Scuola Sci Piancavallo: la pagina iniziale con i corsi e la prenotazione',
    },
    seo: {
      title: 'Scuola Sci Piancavallo: sito con corsi e prenotazione',
      description:
        'Un sito che segue la stagione: corsi di sci e snowboard d’inverno, camp e pista sintetica d’estate, con prezzi e prenotazione in un unico posto.',
    },
  },
  {
    id: 'fiumedica',
    name: 'Fiumedica',
    sector: 'Medical & healthcare',
    category: 'web',
    kind: 'sito',
    status: { tone: 'live', label: 'Online' },
    platform: ['Web'],
    audience: 'Pazienti di Fiume Veneto e dintorni',
    accent: ['#1F6FD6', '#0B2A5A'],
    headline: 'Un sito che porta il paziente al passo giusto: prenotare, ritirare il referto, chiamare.',
    text:
      'Ventisei aree mediche, diagnostica, sport e prelievi in un sito chiaro: una pagina per ogni area, orari sempre in vista, prenotazione e referti a un pulsante di distanza.',
    focus: ['Sito', 'Prenotazione online', 'Referti online', 'Da telefono'],
    href: 'https://www.fiumepolosanitario.it',
    image: '/progetti/stage/fiumedica.webp',
    stage: {
      type: 'browser',
      src: '/progetti/stage/fiumedica.webp',
      alt: 'Fiumedica: la pagina iniziale del polo sanitario',
    },
    seo: {
      title: 'Fiumedica: sito del polo sanitario di Fiume Veneto',
      description:
        'Il sito di Fiumedica: ventisei aree mediche, diagnostica, sport e prelievi, con orari in vista e prenotazione e referti a un pulsante di distanza.',
    },
  },
  {
    id: 'reguta',
    name: 'Reguta 1928',
    sector: 'Wine & lifestyle',
    category: 'marketing',
    kind: 'contenuti',
    status: { tone: 'live', label: 'Gestionale in prova · social attivi' },
    platform: ['Social'],
    audience: 'Clienti, ospiti e mercati export',
    accent: ['#B3263E', '#3B0D18'],
    headline: 'Il marchio sui social e, dietro le quinte, un gestionale che tiene in regola certificati e scadenze.',
    text:
      'Per un brand storico il punto non è pubblicare di più: è costruire un’immagine coerente, e tenere in ordine anche ciò che non si vede. Righello cura i contenuti social e ha costruito il gestionale di conformità che raccoglie corsi, idoneità, mezzi e documenti e dice cosa scade e cosa manca.',
    focus: ['Gestionale di conformità', 'Scadenze', 'Archivio tracciato', 'Contenuti social'],
    href: 'https://www.instagram.com/reguta.1928/',
    logo: '/logos/reguta.png',
    image: '/thumbnails/thumb-f89791b0c4c7.jpg',
    seo: {
      title: 'Reguta 1928: contenuti social e gestionale di conformità',
      description:
        'Righello cura i contenuti social di Reguta 1928 e ha costruito il gestionale che raccoglie corsi, idoneità, mezzi e documenti e dice cosa scade.',
    },
  },
  {
    id: 'elite-hotel-spa',
    name: 'Elite Hotel & Spa',
    sector: 'Hospitality',
    category: 'content',
    kind: 'contenuti',
    status: { tone: 'live', label: 'Pubblicati sui social' },
    platform: ['Social'],
    audience: 'Ospiti e prenotazioni dirette',
    accent: ['#8B5CF6', '#2E1A5C'],
    headline: 'Foto e video per far scegliere un hotel con spa prima ancora di prenotare.',
    text:
      'Chi sceglie dove dormire guarda prima le immagini. Produciamo foto e video che raccontano camere, atmosfera e servizi, per il profilo Instagram dell’hotel e per le campagne.',
    focus: ['Servizio fotografico', 'Video', 'Materiali per le campagne', 'Hotel e spa'],
    href: 'https://www.instagram.com/elitehotelandspa/',
    logo: '/logos/hotel-elite.png',
    image: '/thumbnails/thumb-ca926bab868e.jpg',
    seo: {
      title: 'Elite Hotel & Spa: foto e video per profilo e campagne',
      description:
        'Foto e video che raccontano camere, atmosfera e servizi dell’Elite Hotel & Spa, per il profilo Instagram dell’hotel e per le campagne.',
    },
  },
  {
    id: 'riviera-resort',
    name: 'Riviera Resort',
    sector: 'Hospitality',
    category: 'content',
    kind: 'contenuti',
    status: { tone: 'live', label: 'Video online' },
    platform: ['Social'],
    audience: 'Ospiti e campagne stagionali',
    accent: ['#0EA5E9', '#0B3A52'],
    headline: 'Il resort di Lignano Sabbiadoro visto dall’alto, tra mare e pineta, in 36 secondi.',
    text:
      'Riprese aeree della struttura e dell’area intorno, dal mare alla terrazza, montate in un video Full HD pronto per il sito e per YouTube.',
    focus: ['Riprese aeree', 'Video', 'Full HD'],
    href: 'https://www.instagram.com/rivieraresorthotel/',
    logo: '/logos/riviera-resort.png',
    image: '/thumbnails/thumb-8424e05df0ca.jpg',
    seo: {
      title: 'Riviera Resort: video aereo del resort a Lignano',
      description:
        'Riprese aeree del Riviera Resort di Lignano Sabbiadoro, dal mare alla terrazza, montate in un video Full HD di 36 secondi per sito e YouTube.',
    },
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.id === slug);
}

export const validCaseStudySlugs = caseStudies.map((study) => study.id);

/** Prodotti software costruiti da noi, app per iPhone/iPad e app su store: contati dai dati, mai scritti a mano. */
export const softwareStudies = caseStudies.filter((s) => ['app', 'gestionale', 'broadcast', 'piattaforma'].includes(s.kind));
export const appStudies = caseStudies.filter((s) => s.platform.some((p) => p === 'iPhone' || p === 'iPad'));
export const storeStudies = caseStudies.filter((s) => s.status.tone === 'store');

/** Ordine dei tipi nell'elenco e nel percorso "precedente / prossimo": lo stesso che l'utente vede nei filtri. */
export const kindOrder: ProjectKind[] = ['app', 'gestionale', 'broadcast', 'piattaforma', 'sito', 'contenuti'];

/** Tutti i progetti raggruppati per tipo (a parita' di tipo vale l'ordine in cui sono scritti sopra). */
export const orderedCaseStudies: CaseStudy[] = [...caseStudies].sort(
  (a, b) => kindOrder.indexOf(a.kind) - kindOrder.indexOf(b.kind)
);

/** Prodotti che lavorano davvero insieme: una coppia per legame, il resto lo ricava getCompanions. */
const companionPairs: Array<[string, string]> = [
  ['buffr', 'buffr-live'],
  ['buffr', 'bordocampo'],
  ['buffr-live', 'bordocampo'],
  ['bordocampo', 'rigcast'],
  ['bordocampo', 'canale77'],
  ['canale77', 'ch77-plus'],
  ['dico', 'assistenti-pa'],
  ['gusto-raffinato', 'gusto-raffinato-sala'],
];

export function getCompanions(current: CaseStudy): CaseStudy[] {
  return companionPairs
    .filter((pair) => pair.includes(current.id))
    .map((pair) => getCaseStudyBySlug(pair.find((id) => id !== current.id)!))
    .filter((study): study is CaseStudy => !!study);
}

export function getNextCaseStudy(current: CaseStudy): CaseStudy {
  const index = orderedCaseStudies.findIndex((study) => study.id === current.id);
  return orderedCaseStudies[(index + 1) % orderedCaseStudies.length];
}

export function getPrevCaseStudy(current: CaseStudy): CaseStudy {
  const index = orderedCaseStudies.findIndex((study) => study.id === current.id);
  return orderedCaseStudies[(index - 1 + orderedCaseStudies.length) % orderedCaseStudies.length];
}

/** "Altri progetti": prima i piu' vicini per tipo, mai quelli che la pagina mostra gia' come legati, precedente o prossimo. */
export function getRelatedCaseStudies(current: CaseStudy, count = 3): CaseStudy[] {
  const taken = new Set([
    current.id,
    getNextCaseStudy(current).id,
    getPrevCaseStudy(current).id,
    ...getCompanions(current).map((study) => study.id),
  ]);
  const pool = orderedCaseStudies.filter((study) => !taken.has(study.id));
  const sameKind = pool.filter((study) => study.kind === current.kind);
  const rest = pool.filter((study) => study.kind !== current.kind);
  return [...sameKind, ...rest].slice(0, count);
}

export function caseStudyHref(study: CaseStudy): string {
  if (study.id === 'buffr') return '/buffr';
  return `/progetti/${study.id}`;
}

/** Torna all'elenco gia' filtrato sul tipo del progetto da cui si arriva. */
export function listHref(study: CaseStudy): string {
  return `/progetti?tipo=${study.kind}#indice`;
}

export const showcaseStudies = caseStudies.filter((study) => study.featured);

/** Miniatura per le righe dell'elenco: l'icona dell'app, oppure la cattura ritagliata (160 x 100) di chi non ha un'icona. */
export function thumbOf(study: CaseStudy): { kind: 'icon' | 'image'; src: string } {
  if (study.icon) return { kind: 'icon', src: study.icon };
  return { kind: 'image', src: `/progetti/thumbs/${study.id}.webp` };
}
