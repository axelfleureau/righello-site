<script lang="ts">
  import SeoHead from '$lib/components/SeoHead.svelte';
  import ServicePage from '$lib/components/servizi/ServicePage.svelte';
  import { agencyModel } from '$lib/components/servizi/models';
  import { appFaqs } from '$lib/data/faqs/app';

  /** Sviluppo di app per iPhone e iPad. Struttura condivisa (`agencyModel`): qui solo i testi; prove = schede vere. */
  const m = agencyModel({
    city: 'Sviluppo app',
    kicker: 'App per iPhone e iPad',
    title: 'Un’app che i tuoi clienti aprono,',
    highlight: 'e il tuo team usa davvero.',
    lead: 'Costruiamo app native per iPhone e iPad, con la versione web quando serve. Le pensiamo per il gesto del dito, le proviamo su telefoni veri e le pubblichiamo sullo store: dalla prima idea all’aggiornamento successivo.',
    panel: {
      title: 'Perché Righello',
      points: [
        'Pubblichiamo e teniamo in piedi app nostre ogni giorno: sappiamo cosa chiede lo store e cosa si rompe dopo.',
        'Progettiamo per il tocco: scorrimento che non si blocca, tastiera gestita fino in fondo, schermi pieghevoli compresi.',
        'Parli con chi scrive il codice, dall’idea alla consegna: nessun passaggio esterno.',
        'Per i progetti su misura, codice, design e materiali sono tuoi.',
      ],
    },
    scope: {
      kicker: 'Cosa facciamo',
      title: 'Dall’idea alla scheda sullo store.',
      highlight: 'sullo store',
      texts: {
        marketing: 'La scheda dello store, le schermate, il video di lancio e i contenuti che portano le prime persone a provarla.',
        advertising: 'Campagne per far scaricare l’app a chi può usarla, con il tracciamento dal clic all’installazione.',
        web: 'Backend, pannello web e sito dell’app: tutto quello che sta dietro la schermata, costruito insieme.',
        'agenti-ai': 'Funzioni intelligenti dentro l’app: lettura di documenti, suggerimenti e risposte, con il controllo che resta a chi la usa.',
      },
    },
    proof: [{ id: 'buffr' }, { id: 'tetha' }, { id: 'optima' }, { id: 'perigscope' }],
    proofHead: { lead: 'App che abbiamo costruito: apri la scheda per vedere come sono fatte e a che punto sono.' },
    local: {
      kicker: 'Dove operiamo',
      title: 'Da Pordenone e da Mestre.',
      paragraphs: [
        'Lavoriamo con aziende, studi e attività in Friuli-Venezia Giulia e in Veneto. Le sedi sono a Pordenone e a Mestre: per capire come si lavora davvero ci facciamo vedere in azienda, il resto si segue anche da remoto.',
      ],
      areas: ['Pordenone', 'Mestre', 'Venezia', 'Treviso', 'Udine', 'Trieste'],
      links: [
        { href: '/gestionali-su-misura', label: 'Gestionali su misura' },
        { href: '/software-house-pordenone', label: 'Software house a Pordenone' },
        { href: '/software-house-mestre', label: 'Software house a Mestre' },
        { href: '/servizi/web', label: 'Siti web e software' },
        { href: '/progetti', label: 'Progetti e casi studio' },
      ],
    },
    faq: appFaqs.map((f) => ({ q: f.question, a: f.answer })),
    closing: {
      kicker: 'Prima chiamata gratuita',
      title: 'Chi dovrebbe aprire la tua app, e per fare cosa?',
      highlight: 'per fare cosa',
      text: 'Raccontacelo in due righe: partiamo da lì per capire schermate, funzioni e tempi.',
    },
    other: { href: '/gestionali-su-misura', name: 'Gestionali su misura' },
  });
</script>

<SeoHead
  path="/sviluppo-app-pordenone"
  title="Sviluppo app iPhone e iPad a Pordenone e Mestre"
  description="App native per iPhone e iPad, con versione web: dall'idea alla pubblicazione sullo store. Software house con sedi a Pordenone e Mestre."
/>

<ServicePage {m} />
