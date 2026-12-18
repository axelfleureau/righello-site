<script lang="ts">
  import { contactHref } from '$lib/data/contact';
  import { clients } from '$lib/data/projects';
  import HomeFlow from '$lib/components/home/HomeFlow.svelte';
  import HomeWindow from '$lib/components/home/HomeWindow.svelte';
  import RevealOnScroll from '$lib/components/RevealOnScroll.svelte';
  import LogoCarousel from '$lib/components/LogoCarousel.svelte';
  import MagneticButton from '$lib/components/MagneticButton.svelte';
  import AnimatedVideoTestimonials from '$lib/components/AnimatedVideoTestimonials.svelte';
  import StickyScrollReveal from '$lib/components/StickyScrollReveal.svelte';
  import AppleScrolly from '$lib/components/AppleScrolly.svelte';
  import HomeManifesto from '$lib/components/home/HomeManifesto.svelte';
  import HomeParete from '$lib/components/home/HomeParete.svelte';
  import HomeServices from '$lib/components/home/HomeServices.svelte';
  import HomeMetodo from '$lib/components/home/HomeMetodo.svelte';
  import PesoSection from '$lib/components/PesoSection.svelte';
  import ScrollRail from '$lib/components/ScrollRail.svelte';
  import HomeFaq from '$lib/components/home/HomeFaq.svelte';
  import SeoHead from '$lib/components/SeoHead.svelte';
  import SectionDivider from '$lib/components/SectionDivider.svelte';
  import SocialReelShowcase from '$lib/components/SocialReelShowcase.svelte';
  import HorizontalVideoShowcase from '$lib/components/HorizontalVideoShowcase.svelte';
  import { env } from '$env/dynamic/public';
  import type { PageData } from './$types';

  export let data: PageData;
  export let form: Record<string, unknown> | null = null;

  const schedulingUrl = env.PUBLIC_SCHEDULING_URL || contactHref();

  const credibilityBadges = [
    { icon: 'check', label: 'Startup innovativa' },
    { icon: 'check', label: 'App su App Store' },
    { icon: 'check', label: 'Risposta in 72 ore lavorative' },
  ];

  // Hero poster URL — preloaded in <svelte:head> for fast cold-cache reveal.
  // Priority order:
  //   1. Cloudinary thumbnail (works in ALL browsers incl. in-app WebViews)
  //   2. YouTube CDN (blocked by Instagram / Facebook / TikTok in-app browsers)
  const heroYoutubeId = data.heroVideo?.youtubeId ?? 'Rj5N4BMF-Vw';
  const heroPosterUrl = data.heroVideo?.thumbnailUrl
    ?? `https://img.youtube.com/vi/${heroYoutubeId}/hqdefault.jpg`;

  // Il poster e il video del telefono arrivano da un server esterno: la connessione (DNS + TLS)
  // parte insieme all'HTML invece che alla prima richiesta di immagine.
  const heroPosterOrigin = new URL(heroPosterUrl).origin;

  const heroPartners = [
    { name: 'Barcolana',           logo: '/logos/barcolana.png' },
    { name: 'Canale 77',           logo: '/logos/canale-77.webp' },
    { name: 'Comune di Pordenone', logo: '/logos/comune-pordenone.png', noFilter: true },
    { name: 'Ippodromo Merano',    logo: '/logos/ippodromo-merano.png' },
    { name: 'Reguta',              logo: '/logos/reguta.png' },
    { name: 'Ricci Group',         logo: '/logos/ricci-group.webp' },
    { name: 'Riviera Resort',      logo: '/logos/riviera-resort.png' },
    { name: 'Portopiccolo Apartments', logo: '/logos/portopiccolo-apartments.webp' },
    { name: 'Quellenhof',          logo: '/logos/quellenhof.png' },
    { name: 'Scuola Sci Piancavallo', logo: '/logos/scuola-sci-piancavallo.png', noFilter: true },
    { name: 'Bibione Sand Storm',  logo: '/logos/bibione-sand-storm.webp', noFilter: true },
    { name: '3R Technology',       logo: '/logos/3r-technology.png' },
    { name: 'Tenuta Polvaro',      logo: '/logos/tenuta-polvaro.png' },
    { name: 'VIP Motors',          logo: '/logos/vip-motors.png' },
    { name: 'Zanutta',             logo: '/logos/zanutta.png' },
    { name: 'La Busa del Sauc',    logo: '/logos/busa-del-sauc.png' },
    { name: 'Ardea',               logo: '/logos/ardea-autoscuola.png' },
    { name: 'Comune di Fanna',     logo: '/logos/comune-di-fanna.png', noFilter: true },
    { name: 'G&M Ambiente',        logo: '/logos/gm-ambiente.png' },
    { name: 'SystemDoc',           logo: '/logos/systemdoc.png' },
    { name: 'DICO Online',         logo: '/logos/dico-online.webp', noFilter: true },
    { name: 'Neura',               logo: '/logos/neura.png' },
    { name: 'Finestre Art',        logo: '/logos/finestre-art.png' },
    { name: 'Dual Factory',        logo: '/logos/dual-factory.png' },
    { name: 'Solerò Sport Village', logo: '/logos/solero.png' },
    { name: 'Noiclub',             logo: '/logos/noiclub.png' },
    { name: 'Ennevi Costruzioni',  logo: '/logos/ennevi.png' },
    { name: 'MG Grill BBQ',        logo: '/logos/mggrill.png', noFilter: true },
    { name: 'Alla Catina',         logo: '/logos/alla-catina.webp' },
    { name: 'Geom. Mauro Poles',   logo: '/logos/poles.png' },
    { name: 'Dolfo Srl',           logo: '/logos/dolfo.png' },
    { name: 'Hotel Miramare',      logo: '/logos/hotel-miramare.png' },
    { name: 'Razor Padel',         logo: '/logos/razorpadel.webp' },
    { name: 'Tubaro & Co.',        logo: '/logos/tubaro.png' },
    { name: 'Living Door',         logo: '/logos/livingdoor.png' },
    { name: 'Il Salotto',          logo: '/logos/salotto.png' },
    { name: 'Hotel Elite',         logo: '/logos/hotel-elite.png' },
    { name: 'Garden Hotel Michelangelo', logo: '/logos/hotel-michelangelo.png' },
    { name: 'Mangio',                  logo: '/logos/mangio.png',             noFilter: true },
    { name: 'Tomasella',               logo: '/logos/tomasella.png',          noFilter: true },
    { name: 'Reginato Srl',            logo: '/logos/reginato.png',           noFilter: true },
    { name: 'Gruppo NODO',            logo: '/logos/gruppo-nodo.png' },
    { name: 'Al Bassotto',            logo: '/logos/al-bassotto.png' },
    { name: 'Civico 19',              logo: '/logos/civico-19.png' },
    { name: 'Caffè Centrale',         logo: '/logos/caffe-centrale.png' },
    { name: 'Level Up',               logo: '/logos/level-up.png' },
    { name: 'Dance Life',             logo: '/logos/dance-life.png' },
    { name: 'Fiumedica',              logo: '/logos/fiumedica.png',          noFilter: true },
    { name: 'Fiumove',                logo: '/logos/fiumove.png' },
    { name: 'Black&White',            logo: '/logos/black-and-white.png' },
    { name: 'Adimo',                  logo: '/logos/adimo.png' },
    { name: 'Marina Sunset',          logo: '/logos/marina-sunset.png',      noFilter: true },
    { name: 'Nabilah',                logo: '/logos/nabilah.png' },
  ];

  const processSteps = [
    {
      title: 'Audit e benchmark',
      description: 'Mappiamo il tuo business, i canali attivi, i competitor di riferimento e i numeri storici. Da qui nascono gli obiettivi misurabili del progetto.',
      icon: 'audit',
    },
    {
      title: 'Strategia e roadmap',
      description: 'Roadmap operativa a 30, 60 e 90 giorni con priorità, canali, formati e budget. Ogni mese ha una soglia di uscita e indicatori di passaggio.',
      icon: 'roadmap',
    },
    {
      title: 'Esecuzione e test',
      description: 'Produzione di asset, campagne e automazioni in cicli brevi. A/B test settimanali su copy, creative e targeting per convergere sui formati che convertono.',
      icon: 'execution',
    },
    {
      title: 'Reportistica e crescita',
      description: 'Dashboard live con i KPI concordati, review mensili e call strategiche. Quando un canale è saturo, ridistribuiamo il budget verso il successivo.',
      icon: 'growth',
    },
  ];
</script>

<SeoHead
  path="/"
  title="Agenzia marketing e software house a Pordenone e Mestre"
  description="Studio digitale a Pordenone e Mestre: marketing, social, advertising, siti web, app e software su misura, agenti AI per aziende in Friuli-Venezia Giulia e Veneto."
  imageAlt="Righello, studio digitale a Pordenone e Mestre: marketing, siti web, app, software e agenti AI"
/>

<svelte:head>
  <!-- Preload hero poster: shaves ~500ms-1.5s off the cold-cache reveal of the
       iPhone mockup screen. heroPosterUrl prefers the Cloudinary thumbnail (universal)
       over img.youtube.com (blocked in Instagram/Facebook/TikTok in-app browsers). -->
  <link rel="preconnect" href={heroPosterOrigin} />
  <link rel="preload" as="image" href={heroPosterUrl} fetchpriority="high" />
</svelte:head>

<ScrollRail />

<AppleScrolly
  {credibilityBadges}
  partners={heroPartners}
  heroVideoCloudinaryUrl={data.heroVideo?.cloudinaryUrl}
  heroVideoYoutubeId={data.heroVideo?.youtubeId ?? 'Rj5N4BMF-Vw'}
  heroVideoThumbnailUrl={data.heroVideo?.thumbnailUrl}
/>

<!-- Dopo l'apertura: il manifesto (tre frasi), la parete di tutti i lavori (con lo stato vero di ognuno), i servizi. -->
<HomeWindow videoSrc={data.heroVideo?.cloudinaryUrl} poster={data.heroVideo?.thumbnailUrl} />
<HomeManifesto />
<HomeParete />
<HomeServices />
<HomeFlow />

<SectionDivider fromColor="var(--bg-primary)" toColor="var(--bg-secondary)" />

<div style="background: var(--bg-secondary);">
  <HorizontalVideoShowcase
    title="Creiamo esperienze memorabili"
    subtitle="Video Production"
    description="Video istituzionali, contenuti dimostrativi e casi studio per raccontare il tuo brand"
    items={data.showcaseItems}
  />
</div>

<SectionDivider fromColor="var(--bg-secondary)" toColor="var(--bg-primary)" />

<section id="testimonial" class="py-8 md:py-12 lg:py-16 relative overflow-hidden">
  <div class="section-container">
    <RevealOnScroll animation="fly-up">
      <div class="section-header">
        <p class="section-subtitle">Video Recensioni</p>
        <h2 class="section-title mb-4">I clienti <span class="gradient-text">parlano di noi</span></h2>
        <p class="text-lg md:text-xl text-[var(--text-secondary)] max-w-2xl mx-auto">
          Guarda le video testimonianze dei nostri clienti e scopri i risultati che abbiamo ottenuto insieme
        </p>
      </div>
    </RevealOnScroll>
  </div>

  <AnimatedVideoTestimonials testimonials={data.testimonialItems} />
</section>

<section id="clienti" class="pt-4 md:pt-8 pb-8 md:pb-12 lg:pb-16 overflow-hidden relative">
  <div class="absolute inset-0 bg-gradient-to-r from-righello-pink/10 via-transparent to-righello-pink/10"></div>
  <div class="absolute top-0 left-0 w-64 h-64 bg-righello-pink/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
  <div class="absolute bottom-0 right-0 w-64 h-64 bg-righello-pink/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>

  <RevealOnScroll animation="fade">
    <div class="section-container">
      <div class="section-header">
        <p class="section-subtitle">I nostri clienti</p>
        <h2 class="section-title">Chi si fida di <span class="gradient-text">noi</span></h2>
      </div>
    </div>
  </RevealOnScroll>

  <!-- Solo clienti con il logo vero: un nome scritto in testo fra i marchi stona. Chi non ha ancora il file resta in `clients` (projects.ts) e rientra appena c'e'. -->
  <LogoCarousel
    items={clients.filter((c) => c.logo)}
    speed={60}
    pauseOnHover={true}
    scaleOnHover={true}
    fadeEdges={false}
    gap={64}
    itemHeight={48}
  />
</section>

<SectionDivider fromColor="var(--bg-primary)" toColor="var(--bg-secondary)" />

<div class="relative" style="background: var(--bg-secondary);">
  <SocialReelShowcase externalItems={data.reelItems} />
</div>

<SectionDivider fromColor="var(--bg-secondary)" toColor="var(--bg-primary)" />

<HomeMetodo />

<SectionDivider fromColor="var(--bg-primary)" toColor="var(--bg-secondary)" />

<PesoSection />

<section id="metodo" class="relative" style="background: var(--bg-secondary);">
  <StickyScrollReveal
    title="Il nostro metodo"
    subtitle="Come lavoriamo"
    content={processSteps}
  />
</section>

<SectionDivider fromColor="var(--bg-secondary)" toColor="var(--bg-primary)" />

<HomeFaq />

<SectionDivider fromColor="var(--bg-primary)" toColor="var(--bg-secondary)" />

<section id="contattaci" class="section-padding relative overflow-hidden" style="background: var(--bg-secondary);">
  <div class="absolute inset-0 cta-gradient"></div>

  <div class="section-container relative z-10">
    <RevealOnScroll animation="scale">
      <div class="glass-card rounded-3xl p-8 md:p-16 text-center mx-auto">
        <h2 class="section-title mb-6">
          Dove vuoi essere <span class="gradient-text">tra sei mesi?</span>
        </h2>
        <p class="text-xl text-[var(--text-secondary)] mb-10 max-w-2xl mx-auto">
          Raccontacelo in due righe. Ti rispondiamo entro 72 ore lavorative e partiamo da lì: la prima chiamata è gratuita.
        </p>
        <div class="flex flex-wrap justify-center gap-4">
          <MagneticButton href={schedulingUrl} variant="primary" class="text-lg px-8 py-4">
            Raccontaci il tuo obiettivo
            <svg class="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </MagneticButton>
        </div>
      </div>
    </RevealOnScroll>
  </div>
</section>

<style>
  .cta-gradient {
    background:
      radial-gradient(ellipse at center, rgba(214, 72, 126, 0.15) 0%, transparent 60%),
      radial-gradient(ellipse at 20% 80%, rgba(214, 72, 126, 0.1) 0%, transparent 50%);
  }
</style>
