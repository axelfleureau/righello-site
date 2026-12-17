<script lang="ts">
  import SeoHead from '$lib/components/SeoHead.svelte';
  import ServicePage from '$lib/components/servizi/ServicePage.svelte';
  import { agencyModel } from '$lib/components/servizi/models';
  import { gestionaliFaqs } from '$lib/data/faqs/gestionali';

  /**
   * Gestionali e software su misura. Stessa struttura delle pagine di agenzia (`agencyModel`): qui stanno solo i testi.
   * Le prove sono schede vere (id di case-studies.ts); nessun numero o cliente che non si possa aprire.
   */
  const m = agencyModel({
    city: 'Gestionali su misura',
    kicker: 'Software su misura per aziende',
    title: 'Un gestionale fatto sul tuo modo di lavorare,',
    highlight: 'non il contrario.',
    lead: 'Se oggi il lavoro passa da fogli, chat e programmi che non si parlano, il tempo si perde nei passaggi. Costruiamo il software che mette in fila clienti, attività, documenti e scadenze, sul web e sul telefono.',
    panel: {
      title: 'Perché Righello',
      points: [
        'Costruiamo anche software nostro, usato ogni giorno: sappiamo cosa regge e cosa si rompe dopo il primo mese.',
        'Parli con chi scrive il codice, dall’idea alla consegna: nessun passaggio esterno.',
        'Web e app per iPhone e iPad dallo stesso progetto, pensate per chi lavora in movimento.',
        'Codice, design e materiali che costruiamo per te sono tuoi.',
      ],
    },
    scope: {
      kicker: 'Cosa facciamo',
      title: 'Dal foglio di calcolo al sistema che regge.',
      highlight: 'al sistema che regge',
      texts: {
        marketing: 'Quando il gestionale deve anche parlare ai clienti: moduli, richieste, materiali e contenuti che entrano nello stesso flusso.',
        advertising: 'Le richieste che arrivano dalle campagne finiscono dove devono, con la fonte registrata: così si vede cosa porta lavoro.',
        web: 'Pannelli web, portali per clienti e app per iPhone e iPad costruiti sul tuo processo, non su un modello standard.',
        'agenti-ai': 'Lettura dei documenti, promemoria e risposte alle domande ricorrenti: l’automazione toglie il lavoro ripetitivo, il controllo resta a te.',
      },
    },
    proof: [{ id: 'optima' }, { id: 'tetha' }, { id: 'lumis' }, { id: 'assistenti-pa' }],
    proofHead: { lead: 'Gestionali e piattaforme che abbiamo costruito: apri la scheda per vedere cosa fanno e a che punto sono.' },
    local: {
      kicker: 'Dove operiamo',
      title: 'Da Pordenone e da Mestre.',
      paragraphs: [
        'Lavoriamo con aziende, studi e imprese in Friuli-Venezia Giulia e in Veneto. Le sedi sono a Pordenone e a Mestre: per capire come si lavora davvero ci facciamo vedere in azienda, il resto si segue anche da remoto.',
      ],
      areas: ['Pordenone', 'Mestre', 'Venezia', 'Treviso', 'Udine', 'Trieste'],
      links: [
        { href: '/software-house-pordenone', label: 'Software house a Pordenone' },
        { href: '/software-house-mestre', label: 'Software house a Mestre' },
        { href: '/servizi/web', label: 'Siti web e software' },
        { href: '/servizi/agenti-ai', label: 'Automazioni e agenti AI' },
        { href: '/progetti', label: 'Progetti e casi studio' },
      ],
    },
    faq: gestionaliFaqs.map((f) => ({ q: f.question, a: f.answer })),
    closing: {
      kicker: 'Prima chiamata gratuita',
      title: 'Da quale parte del lavoro vorresti togliere i passaggi inutili?',
      highlight: 'passaggi inutili',
      text: 'Raccontaci come lavorate oggi. Ti diciamo cosa si può semplificare per primo e come lo costruiremmo.',
    },
    other: { href: '/software-house-pordenone', name: 'Software house a Pordenone' },
  });
</script>

<SeoHead
  path="/gestionali-su-misura"
  title="Gestionali e software su misura per aziende, FVG e Veneto"
  description="Gestionali, web app e app per iPhone costruiti sul tuo modo di lavorare. Software house con sedi a Pordenone e Mestre: prima chiamata gratuita."
/>

<ServicePage {m} />
