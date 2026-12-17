<script lang="ts">
  import SeoHead from '$lib/components/SeoHead.svelte';
  import ServicePage from '$lib/components/servizi/ServicePage.svelte';
  import { agencyModel } from '$lib/components/servizi/models';
  import { videoFaqs } from '$lib/data/faqs/video';

  /** Video production a Pordenone e Mestre. Stessa struttura delle pagine di agenzia: qui stanno solo i testi; prove = schede vere. */
  const m = agencyModel({
    city: 'Video production',
    kicker: 'Video, riprese e dirette',
    title: 'Video che si guardano fino in fondo,',
    highlight: 'perché sanno a chi parlano.',
    lead: 'Un video funziona quando chi lo guarda capisce subito perché dovrebbe restare. Lo pensiamo per il canale dove verrà visto, lo giriamo, lo montiamo nei formati giusti e lo colleghiamo a sito e campagne.',
    panel: {
      title: 'Perché Righello',
      points: [
        'Regia, riprese e montaggio dalla stessa squadra: il racconto non si perde fra un fornitore e l’altro.',
        'Produciamo anche dirette sportive e highlights: sappiamo lavorare con il tempo che stringe.',
        'Ogni video esce in più formati, pensati per social, sito e campagne.',
        'Il video entra nel piano di contenuti e nei numeri: si vede dove porta richieste.',
      ],
    },
    scope: {
      kicker: 'Cosa facciamo',
      title: 'Dall’idea al video che parte da solo.',
      highlight: 'che parte da solo',
      texts: {
        marketing: 'Video per i social, racconti di strutture e località, interviste ai clienti e contenuti ricorrenti con una linea editoriale.',
        advertising: 'Versioni brevi e verticali per Meta, TikTok e YouTube, testate su pubblici diversi e misurate fino alla richiesta.',
        web: 'Video di apertura e di prodotto per il sito, leggeri da caricare e curati sul telefono.',
        'agenti-ai': 'Sottotitoli, ritagli per i diversi formati e organizzazione dell’archivio: l’automazione fa il lavoro ripetitivo, la regia resta umana.',
      },
    },
    proof: [{ id: 'canale77' }, { id: 'bordocampo' }, { id: 'riviera-resort' }, { id: 'scuola-sci-piancavallo' }],
    proofHead: { lead: 'Video, dirette e racconti di località: apri la scheda per vedere cosa abbiamo fatto e a che punto è.' },
    local: {
      kicker: 'Dove operiamo',
      title: 'Riprese tra Friuli e Veneto.',
      paragraphs: [
        'Le sedi sono a Pordenone e a Mestre. Per riprese, sopralluoghi e dirette ci spostiamo noi, in Friuli-Venezia Giulia e in Veneto, dalla costa alla montagna.',
      ],
      areas: ['Pordenone', 'Mestre', 'Venezia', 'Treviso', 'Udine', 'Trieste', 'Lignano Sabbiadoro', 'Bibione', 'Piancavallo'],
      links: [
        { href: '/servizi/marketing', label: 'Foto, video e social' },
        { href: '/servizi/advertising', label: 'Meta Ads e Google Ads' },
        { href: '/marketing-hotel-friuli', label: 'Marketing per hotel' },
        { href: '/agenzia-marketing-pordenone', label: 'Agenzia a Pordenone' },
        { href: '/agenzia-marketing-mestre', label: 'Agenzia a Mestre' },
        { href: '/progetti', label: 'Progetti e casi studio' },
      ],
    },
    faq: videoFaqs.map((f) => ({ q: f.question, a: f.answer })),
    closing: {
      kicker: 'Prima chiamata gratuita',
      title: 'Che cosa vorresti che chi guarda facesse dopo il video?',
      highlight: 'dopo il video',
      text: 'Raccontacelo in due righe: partiamo da lì per capire formato, canale e riprese.',
    },
    other: { href: '/agenzia-marketing-pordenone', name: 'Agenzia marketing a Pordenone' },
  });
</script>

<SeoHead
  path="/video-production-pordenone"
  title="Video production a Pordenone e Mestre: riprese e dirette"
  description="Video per social e sito, racconti di strutture e località, interviste e dirette sportive. Riprese in FVG e Veneto, sedi a Pordenone e Mestre."
/>

<ServicePage {m} />
