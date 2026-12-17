<script lang="ts">
  import SeoHead from '$lib/components/SeoHead.svelte';
  import ServicePage from '$lib/components/servizi/ServicePage.svelte';
  import { agencyModel } from '$lib/components/servizi/models';

  /**
   * Marketing per hotel e strutture ricettive in Friuli-Venezia Giulia e Veneto. Stessa struttura delle pagine
   * di agenzia (`agencyModel`): qui stanno solo i testi. Le prove sono schede vere (id di case-studies.ts);
   * nessun numero di prenotazioni o di risultato che non si possa aprire.
   */
  const m = agencyModel({
    city: 'Hotel e hospitality',
    kicker: 'Hotel, resort e strutture ricettive',
    title: 'Marketing per hotel: meno vetrina, più prenotazioni dirette.',
    highlight: 'più prenotazioni dirette',
    lead: 'Un ospite sceglie in pochi secondi: guarda le foto, legge due recensioni, confronta il prezzo. Costruiamo il percorso che lo porta dal tuo profilo, dal tuo video e dal tuo sito fino alla richiesta, senza passare da chi si prende la commissione.',
    panel: {
      title: 'Perché Righello per l’hospitality',
      points: [
        'Foto e video fatti da noi: la struttura si racconta con immagini vere, non con quelle di catalogo.',
        'Sito, motore di richiesta e tracciamento nello stesso progetto, così si vede da dove arriva ogni contatto.',
        'Un solo referente per contenuti, campagne e tecnologia: nessun rimpallo fra fornitori.',
        'Esperienza su resort, hotel con spa, appartamenti e località turistiche di mare e di montagna.',
      ],
    },
    scope: {
      kicker: 'Cosa facciamo',
      title: 'Dalla prima occhiata alla richiesta diretta.',
      highlight: 'richiesta diretta',
      texts: {
        marketing: 'Foto, video e social che fanno desiderare la struttura prima ancora del prezzo: il racconto del posto, delle persone, delle stagioni.',
        advertising: 'Campagne Meta e Google verso chi sta davvero cercando una vacanza da te, con il tracciamento delle richieste e non solo dei clic.',
        web: 'Un sito veloce da telefono, con la richiesta di disponibilità a un tocco e le pagine che i motori di ricerca capiscono.',
        'agenti-ai': 'Risposte rapide alle domande ricorrenti degli ospiti e promemoria per il tuo staff: tolgono lavoro ripetitivo, non il tocco umano.',
      },
    },
    proof: [{ id: 'riviera-resort' }, { id: 'elite-hotel-spa' }, { id: 'portopiccolo-apartments' }, { id: 'bibione-sand-storm' }],
    proofHead: { lead: 'Strutture e località con cui abbiamo lavorato: apri la scheda per vedere cosa abbiamo fatto e a che punto è.' },
    local: {
      kicker: 'Dove operiamo',
      title: 'Mare, montagna e città d’arte.',
      paragraphs: [
        'Lavoriamo con strutture ricettive in Friuli-Venezia Giulia e in Veneto, dalla costa alle Dolomiti friulane. Le sedi sono a Pordenone e a Mestre: per uno shooting o un sopralluogo ci spostiamo noi.',
        'Se stai valutando un contributo per ristrutturare o digitalizzare la struttura, leggi anche la guida agli incentivi: spiega cosa cambia e dove guardare per le scadenze ufficiali.',
      ],
      areas: ['Lignano Sabbiadoro', 'Bibione', 'Grado', 'Trieste', 'Piancavallo', 'Pordenone', 'Udine', 'Venezia', 'Treviso'],
      links: [
        { href: '/incentivi-hospitality-fvg-2026', label: 'Incentivi per hotel in FVG' },
        { href: '/servizi/marketing', label: 'Foto, video e social' },
        { href: '/servizi/web', label: 'Siti web e landing page' },
        { href: '/servizi/advertising', label: 'Meta Ads e Google Ads' },
        { href: '/agenzia-marketing-pordenone', label: 'Agenzia a Pordenone' },
        { href: '/agenzia-marketing-mestre', label: 'Agenzia a Mestre' },
      ],
    },
    faq: [
      {
        q: 'Che cosa cambia nel marketing di un hotel rispetto a quello di un’altra azienda?',
        a: 'L’hotel vende un’esperienza che l’ospite non può provare prima: per questo contano immagini e video veri, le recensioni e la facilità di chiedere disponibilità. Il lavoro parte da lì, poi si misura da dove arrivano le richieste.',
      },
      {
        q: 'Potete aiutarci ad avere più prenotazioni dirette?',
        a: 'Costruiamo il percorso che porta l’ospite dal tuo profilo e dal tuo sito alla richiesta diretta. Non promettiamo un numero di prenotazioni: lo stabiliamo insieme dopo aver guardato i dati di partenza e li misuriamo mese per mese.',
      },
      {
        q: 'Fate anche foto e video della struttura?',
        a: 'Sì. Produciamo foto, video e contenuti per i social con la nostra squadra, così racconto, sito e campagne parlano la stessa lingua.',
      },
      {
        q: 'Lavorate solo in Friuli-Venezia Giulia?',
        a: 'Lavoriamo in Friuli-Venezia Giulia e in Veneto, con sedi a Pordenone e a Mestre. Per strutture in altre regioni si valuta caso per caso.',
      },
      {
        q: 'Gli incentivi regionali possono coprire questi interventi?',
        a: 'Dipende dal bando in corso e dall’intervento. Nella nostra guida spieghiamo come orientarsi e rimandiamo alle fonti ufficiali per scadenze e importi: controlla sempre lì prima di decidere.',
      },
    ],
    closing: {
      kicker: 'Audit gratuito',
      title: 'Vuoi capire da dove arrivano oggi i tuoi ospiti?',
      highlight: 'da dove arrivano oggi',
      text: 'Guardiamo profilo, sito, recensioni, campagne e tracciamento. Poi ti diciamo cosa sistemare per primo: visibilità, messaggio o richiesta.',
    },
    other: { href: '/agenzia-marketing-pordenone', name: 'Agenzia marketing a Pordenone' },
  });
</script>

<SeoHead
  path="/marketing-hotel-friuli"
  title="Marketing per hotel in Friuli-Venezia Giulia e Veneto"
  description="Foto, video, social, advertising e siti per hotel, resort e strutture ricettive in FVG e Veneto: più richieste dirette, misurate. Sedi a Pordenone e Mestre."
/>

<ServicePage {m} />
