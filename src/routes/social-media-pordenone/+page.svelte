<script lang="ts">
  import SeoHead from '$lib/components/SeoHead.svelte';
  import ServicePage from '$lib/components/servizi/ServicePage.svelte';
  import { agencyModel } from '$lib/components/servizi/models';
  import { socialFaqs } from '$lib/data/faqs/social';

  /** Gestione dei social media. Struttura condivisa (`agencyModel`): qui solo i testi; prove = schede vere. */
  const m = agencyModel({
    city: 'Social media',
    kicker: 'Social media e contenuti',
    title: 'Social con un perché,',
    highlight: 'non un post al giorno.',
    lead: 'Un profilo attivo non è un profilo che funziona. Partiamo da chi vuoi raggiungere, produciamo foto e video veri e li colleghiamo a sito e campagne, così a fine mese sai cosa ha portato richieste.',
    panel: {
      title: 'Perché Righello',
      points: [
        'Foto, video e testi dalla stessa squadra: la linea editoriale non si perde fra fornitori.',
        'Ogni contenuto sa dove sta andando: attenzione, fiducia, richiesta.',
        'Un report ogni mese, scritto per essere letto: cosa ha funzionato, cosa cambiamo.',
        'Dove i dati non arrivano, te lo diciamo invece di riempire il buco.',
      ],
    },
    scope: {
      kicker: 'Cosa facciamo',
      title: 'Dal piano editoriale alla richiesta.',
      highlight: 'alla richiesta',
      texts: {
        marketing: 'Piano editoriale, riprese, foto, montaggio e pubblicazione: i contenuti ricorrenti con una voce riconoscibile.',
        advertising: 'Campagne su Meta, TikTok e YouTube per portare i contenuti che funzionano davanti a chi sta cercando.',
        web: 'Pagine e moduli di richiesta collegati ai social, con il tracciamento da dove arriva ogni contatto.',
        'agenti-ai': 'Ritagli per i diversi formati, sottotitoli e organizzazione dell’archivio: l’automazione fa il ripetitivo, il tono resta umano.',
      },
    },
    proof: [{ id: 'scuola-sci-piancavallo' }, { id: 'bibione-sand-storm' }, { id: 'riviera-resort' }, { id: 'portopiccolo-apartments' }],
    proofHead: { lead: 'Social, video e contenuti per località e strutture: apri la scheda per vedere cosa abbiamo fatto e a che punto è.' },
    local: {
      kicker: 'Dove operiamo',
      title: 'Contenuti girati tra Friuli e Veneto.',
      paragraphs: [
        'Le sedi sono a Pordenone e a Mestre. Per riprese e sopralluoghi ci spostiamo noi, in Friuli-Venezia Giulia e in Veneto, dalla costa alla montagna.',
      ],
      areas: ['Pordenone', 'Mestre', 'Venezia', 'Treviso', 'Udine', 'Trieste', 'Lignano Sabbiadoro', 'Bibione'],
      links: [
        { href: '/servizi/marketing', label: 'Marketing e social media' },
        { href: '/video-production-pordenone', label: 'Video production' },
        { href: '/marketing-hotel-friuli', label: 'Marketing per hotel' },
        { href: '/servizi/advertising', label: 'Meta Ads e Google Ads' },
        { href: '/agenzia-marketing-pordenone', label: 'Agenzia a Pordenone' },
        { href: '/agenzia-marketing-mestre', label: 'Agenzia a Mestre' },
      ],
    },
    faq: socialFaqs.map((f) => ({ q: f.question, a: f.answer })),
    closing: {
      kicker: 'Prima chiamata gratuita',
      title: 'Che cosa vorresti che facesse chi ti segue, dopo aver visto un tuo contenuto?',
      highlight: 'dopo aver visto un tuo contenuto',
      text: 'Raccontacelo in due righe: partiamo da lì per capire canali, formati e frequenza.',
    },
    other: { href: '/video-production-pordenone', name: 'Video production' },
  });
</script>

<SeoHead
  path="/social-media-pordenone"
  title="Gestione social media a Pordenone e Mestre | Righello"
  description="Piano editoriale, foto, video e campagne per i social di aziende e strutture in FVG e Veneto. Report mensile, richieste misurate. Sedi a Pordenone e Mestre."
/>

<ServicePage {m} />
