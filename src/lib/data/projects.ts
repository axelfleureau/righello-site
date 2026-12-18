export interface Project {
  id: string;
  title: string;
  slug: string;
  description: string;
  image: string;
  videoUrl?: string;
  youtubeId?: string;
  categories: string[];
  featured?: boolean;
}

export const categories = [
  { id: 'all', label: 'Tutto' },
  { id: 'content', label: 'Content & Social' },
  { id: 'photo-video', label: 'Video Production' },
  { id: 'web', label: 'Sviluppo Web' },
  { id: 'branding', label: 'Branding' },
  { id: 'advertising', label: 'Advertising' },
];

export const projects: Project[] = [
  {
    id: '1',
    title: 'Ricci Group',
    slug: 'ricci-group',
    description: 'Social media management, content production e campagne advertising per il gruppo automotive con sedi nel Nord Italia.',
    videoUrl: 'https://firebasestorage.googleapis.com/v0/b/righello-site.firebasestorage.app/o/ricci_scuolasci.mp4?alt=media&token=1456b789-c161-45e2-9414-23074ce7fd53',
    youtubeId: '2EAJzZjnGUo',
    image: '',
    categories: ['content', 'advertising'],
    featured: true,
  },
  {
    id: '2',
    title: 'Reguta',
    slug: 'reguta',
    description: 'Gestione social media e content production per la storica cantina veneta. Campagne virali e storytelling enogastronomico.',
    videoUrl: 'https://firebasestorage.googleapis.com/v0/b/righello-site.firebasestorage.app/o/vendemmioPOCOvolentieri.mp4?alt=media&token=76867423-5c67-4676-ae0e-a151d3e56325',
    youtubeId: 'Yrq9lMebfUQ',
    image: '',
    categories: ['content'],
    featured: true,
  },
  {
    id: '3',
    title: 'Quinto della Luna',
    slug: 'quinto-della-luna',
    description: 'Video production e storytelling visivo per l\'azienda agricola. Produzione video esperienziale per valorizzare il territorio.',
    videoUrl: 'https://firebasestorage.googleapis.com/v0/b/righello-site.firebasestorage.app/o/quintodellaluna%201.mov?alt=media&token=9d2fea38-515a-44ee-b9d5-006fefdb7ada',
    image: '',
    categories: ['photo-video'],
    featured: true,
  },
  {
    id: '4',
    title: 'Riviera Resort Hotel',
    slug: 'riviera-resort',
    description: 'Video production per il resort a Lignano Sabbiadoro. Riprese aeree, interni e atmosfera per il settore hospitality.',
    videoUrl: 'https://firebasestorage.googleapis.com/v0/b/ennevi-6f853.firebasestorage.app/o/ennevi_1.mp4?alt=media&token=31325f81-6c72-4ae7-8b12-f9ab2d9a75ae',
    youtubeId: '2rS-ZnjuBjo',
    image: '',
    categories: ['photo-video'],
    featured: true,
  },
  {
    id: '5',
    title: 'Hotel Miramare',
    slug: 'hotel-miramare',
    description: 'Produzione video e contenuti visivi per l\'hotel a Lignano Sabbiadoro. Racconto dell\'esperienza ospite.',
    videoUrl: 'https://firebasestorage.googleapis.com/v0/b/ennevi-6f853.firebasestorage.app/o/ennevi_2.mp4?alt=media&token=601d71c1-deac-41f5-b49a-68c986b700c6',
    youtubeId: 'rpXZDOoJzqU',
    image: '',
    categories: ['photo-video'],
  },
  {
    id: '6',
    title: '3R Technology',
    slug: '3r-technology',
    description: 'Content production e social media per il centro riparazioni tecnologiche. Reel virali e contenuti engaging.',
    videoUrl: 'https://firebasestorage.googleapis.com/v0/b/righello-site.firebasestorage.app/o/3r_fast_replace.mp4?alt=media&token=def7dcaa-231d-42ff-bf40-9ffef861a6ba',
    youtubeId: 'q0hHmap4xkM',
    image: '',
    categories: ['content'],
  },
  {
    id: '7',
    title: 'Neura',
    slug: 'neura',
    description: 'Branding, social media e content strategy per la startup che sviluppa soluzioni per ragazzi con DSA e difficoltà di apprendimento.',
    videoUrl: 'https://firebasestorage.googleapis.com/v0/b/righello-site.firebasestorage.app/o/neura_final.mp4?alt=media&token=27642e9f-c14b-49eb-b8e3-e802f4abdcb4',
    youtubeId: 'SzTxXsg27OM',
    image: '',
    categories: ['content', 'branding'],
  },
  {
    id: '8',
    title: 'MgGrill',
    slug: 'mggrill',
    description: 'Social media management e content production per il ristorante. Storytelling food e reel creativi.',
    videoUrl: 'https://firebasestorage.googleapis.com/v0/b/righello-site.firebasestorage.app/o/MgGrill_1%201.mp4?alt=media&token=25f4eb3e-6b63-46de-916a-6eba1a9802a0',
    youtubeId: 'R4IzWaHu8z8',
    image: '',
    categories: ['content'],
  },
  {
    id: '9',
    title: 'Scuola Sci Piancavallo',
    slug: 'scuola-sci-piancavallo',
    description: 'Gestione social, campagne promozionali e video content per la scuola sci. Open day, eventi e promozione corsi.',
    videoUrl: 'https://firebasestorage.googleapis.com/v0/b/righello-site.firebasestorage.app/o/promo6dicembre%201.MOV?alt=media&token=96556913-1bc3-4e5d-9305-b62e64628f9a',
    youtubeId: 'VZ-BqtFqx6w',
    image: '',
    categories: ['content', 'advertising'],
  },
  {
    id: '10',
    title: 'Geom. Mauro Poles',
    slug: 'mauro-poles',
    description: 'Video corporate e showcase professionale per lo studio tecnico. Produzione video istituzionale.',
    videoUrl: 'https://firebasestorage.googleapis.com/v0/b/poles-geometra.firebasestorage.app/o/viedo%20architetto.mp4?alt=media&token=a8a22a02-99d5-4d70-8991-654df9be3379',
    youtubeId: 'vBgqFc_Dls8',
    image: '',
    categories: ['photo-video'],
  },
  {
    id: '11',
    title: 'Living Door',
    slug: 'living-door',
    description: 'Video production industriale per Living Door. Riprese del capannone e produzione per il settore manifatturiero.',
    videoUrl: 'https://firebasestorage.googleapis.com/v0/b/poles-geometra.firebasestorage.app/o/20.mp4?alt=media&token=5f0c2e7e-5086-4739-981e-b56083866e81',
    youtubeId: 'b5WBbuzS5lM',
    image: '',
    categories: ['photo-video'],
  },
];

export interface Department {
  id: string;
  name: string;
  tagline: string;
  description: string;
  icon: string;
  services: {
    title: string;
    description: string;
    icon: string;
  }[];
}

export const departments: Department[] = [
  {
    id: 'content-social',
    name: 'Marketing & Social Media',
    tagline: 'Strategie che si misurano',
    description: 'Strategie di marketing integrate e gestione completa dei social media. Dalla pianificazione editoriale alla produzione di contenuti, ogni azione ha un obiettivo e un numero con cui misurarla.',
    icon: 'camera',
    services: [
      {
        title: 'Gestione Social Media',
        description: 'Strategia, piano editoriale e community management per i tuoi canali social, con un report che dice cosa ha funzionato.',
        icon: 'sparkles',
      },
      {
        title: 'Content Production',
        description: 'Reel, stories, video corporate e contenuti ottimizzati per ogni piattaforma. Produzione in-house con team dedicato.',
        icon: 'video',
      },
      {
        title: 'Shooting Foto & Video',
        description: 'Produzioni professionali per campagne advertising, e-commerce e branding con attrezzatura di ultima generazione.',
        icon: 'camera',
      },
      {
        title: 'Influencer Marketing',
        description: 'Selezione, gestione e coordinamento di creator e influencer per amplificare la reach delle tue campagne.',
        icon: 'users',
      },
      {
        title: 'UGC Strategy',
        description: 'Strategie per generare contenuti autentici dai tuoi clienti e trasformarli in asset di marketing.',
        icon: 'heart',
      },
      {
        title: 'Social Listening',
        description: 'Monitoraggio della brand reputation, analisi del sentiment e identificazione di trend e opportunità.',
        icon: 'ear',
      },
    ],
  },
  {
    id: 'advertising',
    name: 'Advertising & Automazione',
    tagline: 'Ogni euro con il suo numero accanto',
    description: 'Campagne pubblicitarie data-driven con tracking avanzato, combinate con automazioni intelligenti per ottimizzare i processi di marketing e vendita. Ogni euro con una ragione e un numero accanto.',
    icon: 'target',
    services: [
      {
        title: 'Meta Ads',
        description: 'Campagne Facebook e Instagram Ads con targeting avanzato, creatività ottimizzate e scaling progressivo.',
        icon: 'meta',
      },
      {
        title: 'Google Ads',
        description: 'Search, Display, Shopping e Performance Max per intercettare la domanda consapevole e generare conversioni.',
        icon: 'google',
      },
      {
        title: 'TikTok Ads',
        description: 'Campagne native per raggiungere nuove audience con formati creativi e virali su TikTok.',
        icon: 'tiktok',
      },
      {
        title: 'Tracking & Analytics',
        description: 'Setup pixel, server-side tracking, GA4 e dashboard personalizzate per tracciare ogni touchpoint del customer journey.',
        icon: 'chart',
      },
      {
        title: 'CRO - Conversion Rate',
        description: 'Landing page e percorsi di richiesta provati con test A/B: si tiene la versione che porta più persone a scrivere.',
        icon: 'trending',
      },
      {
        title: 'Reporting & Attribution',
        description: 'Report mensili dettagliati con modelli di attribuzione avanzati per capire cosa genera realmente valore.',
        icon: 'report',
      },
      {
        title: 'Marketing Automation',
        description: 'Workflow automatizzati per lead nurturing, email marketing e CRM integration. Processi che lavorano per te 24/7.',
        icon: 'automation',
      },
    ],
  },
  {
    id: 'digital-experience',
    name: 'Sviluppo Web & Software',
    tagline: 'Soluzioni digitali su misura',
    description: 'Progettiamo e sviluppiamo siti web, e-commerce, web app e software custom. Soluzioni su misura, collegate agli strumenti che hai già e, dove serve, con l\'intelligenza artificiale.',
    icon: 'code',
    services: [
      {
        title: 'Siti Web B2B',
        description: 'Siti istituzionali e corporate ottimizzati per UX, SEO e lead generation con design system personalizzati.',
        icon: 'globe',
      },
      {
        title: 'E-Commerce',
        description: 'Piattaforme e-commerce B2B e B2C con integrazioni ERP, gestione catalogo e checkout ottimizzati per la conversione.',
        icon: 'cart',
      },
      {
        title: 'Web App & Software',
        description: 'Applicazioni web custom, portali clienti, configuratori di prodotto e dashboard di business intelligence.',
        icon: 'app',
      },
      {
        title: 'AI & Automazioni',
        description: 'Chatbot intelligenti, automazioni di marketing, workflow AI-powered e integrazioni con LLM per efficienza operativa.',
        icon: 'brain',
      },
      {
        title: 'Design System',
        description: 'Sistemi di design modulari con UI Kit, componenti riutilizzabili e documentazione per garantire coerenza visiva.',
        icon: 'palette',
      },
      {
        title: 'Integrazioni CRM & ERP',
        description: 'Connessione di siti e app con HubSpot, Salesforce, SAP e sistemi gestionali per un flusso dati unificato.',
        icon: 'link',
      },
    ],
  },
  {
    id: 'agenti-ai',
    name: 'Agenti AI',
    tagline: 'Un collega digitale al fianco del tuo team',
    description: 'Agenti AI progettati sui flussi reali della tua azienda. Riducono i costi operativi, eliminano le attività ridondanti e si integrano con i tuoi sistemi esistenti — lavorando al fianco del team, non al suo posto.',
    icon: 'brain',
    services: [
      {
        title: 'Agenti AI su Misura',
        description: 'Agenti conversazionali e operativi costruiti sui processi reali della tua azienda.',
        icon: 'brain',
      },
      {
        title: 'Automazioni Intelligenti',
        description: 'Workflow automatizzati con AI per eliminare attività ripetitive e ridurre i costi operativi.',
        icon: 'gear',
      },
      {
        title: 'Integrazioni AI',
        description: 'Connessione degli agenti AI con ERP, CRM e sistemi gestionali esistenti.',
        icon: 'link',
      },
    ],
  },
];

export const services = departments.flatMap(d => d.services.map(s => ({ ...s, departmentId: d.id })));

export interface Client {
  name: string;
  logo?: string;
  href?: string;
  noFilter?: boolean;
  lightSurface?: boolean;
}

export const clients: Client[] = [
  { name: 'Ricci Group',          logo: '/logos/ricci-group.webp' },
  { name: 'Reguta',               logo: '/logos/reguta.png' },
  { name: 'Quinto della Luna' },
  { name: 'Gruppo NODO',          logo: '/logos/gruppo-nodo.png' },
  { name: 'Al Bassotto',          logo: '/logos/al-bassotto.png' },
  { name: 'Civico 19',            logo: '/logos/civico-19.png' },
  { name: 'Caffè Centrale',       logo: '/logos/caffe-centrale.png' },
  { name: 'Riviera Resort Hotel', logo: '/logos/riviera-resort.png' },
  { name: 'Portopiccolo Apartments', logo: '/logos/portopiccolo-apartments.webp' },
  { name: 'Hotel Miramare',       logo: '/logos/hotel-miramare.png' },
  { name: '3R Technology',        logo: '/logos/3r-technology.png',      lightSurface: true },
  { name: 'Neura',                logo: '/logos/neura.png',               noFilter: true },
  { name: 'MgGrill',              logo: '/logos/mggrill.png', noFilter: true },
  { name: 'Alla Catina',          logo: '/logos/alla-catina.webp' },
  { name: 'Scuola Sci Piancavallo', logo: '/logos/scuola-sci-piancavallo.png', noFilter: true },
  { name: 'Bibione Sand Storm',   logo: '/logos/bibione-sand-storm.webp', noFilter: true },
  { name: 'Geom. Mauro Poles',    logo: '/logos/poles.png',              lightSurface: true },
  { name: 'Living Door',          logo: '/logos/livingdoor.png' },
  { name: 'Barcolana',            logo: '/logos/barcolana.png',          noFilter: true, lightSurface: true },
  { name: 'Canale 77',            logo: '/logos/canale-77.webp' },
  { name: 'Ippodromo Merano',     logo: '/logos/ippodromo-merano.png' },
  { name: 'Quellenhof',           logo: '/logos/quellenhof.png' },
  { name: 'Il Salotto',           logo: '/logos/salotto.png',            lightSurface: true },
  { name: 'Embassy' },
  { name: 'VIP Motors',           logo: '/logos/vip-motors.png' },
  { name: 'NoleggioBar' },
  { name: 'Tubaro & Co.',         logo: '/logos/tubaro.png' },
  { name: 'Zanutta',              logo: '/logos/zanutta.png',            noFilter: true, lightSurface: true },
  { name: 'G&M Ambiente',         logo: '/logos/gm-ambiente.png' },
  { name: 'Reginato Srl',         logo: '/logos/reginato.png',           noFilter: true },
  { name: 'Ennevi Costruzioni',   logo: '/logos/ennevi.png',             noFilter: true, lightSurface: true },
  { name: 'Dolfo Srl',            logo: '/logos/dolfo.png' },
  { name: 'Hotel Elite',          logo: '/logos/hotel-elite.png',        lightSurface: true },
  { name: 'Garden Hotel Michelangelo', logo: '/logos/hotel-michelangelo.png', lightSurface: true },
  { name: 'Banshi', logo: '/logos/banshi.png' },
  { name: 'Comune di Pordenone',  logo: '/logos/comune-pordenone.png',   noFilter: true },
  { name: 'Comune di Fanna',      logo: '/logos/comune-di-fanna.png',    noFilter: true },
  { name: 'Tomasella',            logo: '/logos/tomasella.png',          noFilter: true },
  { name: 'Élite SPA' },
  { name: 'La Busa del Sauc',     logo: '/logos/busa-del-sauc.png',      lightSurface: true },
  { name: 'Solerò Sport Village', logo: '/logos/solero.png' },
  { name: 'Noiclub',              logo: '/logos/noiclub.png' },
  { name: 'Mangio',               logo: '/logos/mangio.png',             noFilter: true },
  { name: 'Razorpadel',           logo: '/logos/razorpadel.webp' },
  { name: 'Manuel Romanin' },
  { name: 'Level Up',             logo: '/logos/level-up.png' },
  { name: 'Dance Life',           logo: '/logos/dance-life.png' },
  { name: 'Reformer' },
  { name: 'Ardea',                logo: '/logos/ardea-autoscuola.png' },
  { name: 'Avis' },
  { name: 'Homnia Verona' },
  { name: 'Dual Factory',         logo: '/logos/dual-factory.png' },
  { name: 'Black&White', logo: '/logos/black-and-white.png' },
  { name: 'Tenuta Polvaro',       logo: '/logos/tenuta-polvaro.png' },
  { name: 'Fiumedica', logo: '/logos/fiumedica.png', noFilter: true },
  { name: 'Fiumove', logo: '/logos/fiumove.png' },
  { name: 'Locanda di Gio' },
  { name: 'Crystal' },
  { name: 'Adimo', logo: '/logos/adimo.png' },
  { name: 'Banca della Marca' },
  { name: 'Marina Sunset', logo: '/logos/marina-sunset.png', noFilter: true },
  { name: 'Nabilah', logo: '/logos/nabilah.png' },
  { name: 'Finestre Art',         logo: '/logos/finestre-art.png',       noFilter: true },
  { name: 'SystemDoc',            logo: '/logos/systemdoc.png' },
  { name: 'DICO Online',          logo: '/logos/dico-online.webp',       noFilter: true },
];
