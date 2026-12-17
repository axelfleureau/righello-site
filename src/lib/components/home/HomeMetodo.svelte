<script lang="ts">
  /**
   * «Perché Righello»: cosa cambia per chi lavora con noi, e il confronto fra oggi e un metodo.
   * (Il metodo PESO ha la sua sezione, `PesoSection`, con le carte che si girano.)
   *
   * Copy (vedi docs/rifacimento-2026/03-guida-al-copy.md):
   *  - titoli = benefici nella voce del lettore («Sai cosa ha funzionato»), non etichette («Numeri che si leggono»);
   *  - il confronto segue la logica del coaching: dove sei oggi / dove puoi essere (realta' e obiettivo);
   *  - ogni frase promette un metodo, non un esito (regola di `claims.test.ts`); i numeri sono fatti
   *    gia' scritti nelle pagine dei servizi o contati dai dati, ognuno compare una volta sola.
   */
  import { softwareStudies } from '$lib/data/case-studies';

  const reasons = [
    {
      title: 'Sai cosa ha funzionato.',
      text: 'Ogni mese un report scritto per essere letto: cosa ha funzionato, cosa cambiamo. E dove i dati non arrivano, te lo diciamo invece di riempire il buco.',
      value: '1',
      unit: '',
      label: 'report al mese',
    },
    {
      title: 'Decidi sui dati, non a sensazione.',
      text: 'Proviamo testi, creatività e pubblici uno alla volta e teniamo quello che regge. Così il budget smette di essere una scommessa.',
      value: '3',
      unit: 'mesi',
      label: 'di solito, per vedere i primi miglioramenti',
    },
    {
      title: 'Chi te lo consiglia, lo usa.',
      text: 'Teniamo in piedi prodotti software nostri, ogni giorno. Quello che impariamo lì lo portiamo nel tuo lavoro.',
      value: String(softwareStudies.length),
      unit: '',
      label: 'prodotti software costruiti da noi',
    },
    {
      title: 'Parli con chi fa il lavoro.',
      text: 'Strategia, contenuti, campagne e tecnologia nello stesso team. Nessun passaggio di mano: la tua richiesta arriva a chi può rispondere.',
      value: '3',
      unit: '',
      label: 'fondatori che leggono ogni richiesta',
    },
  ];

  // Da dove parti (realta') e dove puoi arrivare (obiettivo): le coppie sono quelle gia' scritte nel sito.
  const compare = [
    ['Post senza strategia', 'Un calendario editoriale con un perché'],
    ['Budget senza un numero accanto', 'Ogni euro con una ragione e un numero accanto'],
    ['Conversioni che non si vedono', 'Pixel, tracciamento lato server e GA4'],
    ['Report mensili vaghi', 'Cruscotti fatti per le tue domande'],
    ['Creatività che cambia a ogni post', 'Un’identità che si riconosce'],
  ];
</script>

<section id="perche" class="metodo section-padding">
  <div class="section-container">
    <div class="section-header">
      <p class="section-subtitle">Perché Righello</p>
      <h2 class="section-title">Cosa cambia <span class="gradient-text">per te.</span></h2>
    </div>

    <ol class="reasons">
      {#each reasons as r, i}
        <li class="reason">
          <span class="rl-index">{String(i + 1).padStart(2, '0')}</span>
          <div class="reason__body">
            <h3 class="reason__title">{r.title}</h3>
            <p class="reason__text">{r.text}</p>
          </div>
          <div class="rl-quota reason__quota">
            <span class="rl-quota__value">{r.value}{#if r.unit}<small>{r.unit}</small>{/if}</span>
            <span class="rl-quota__line" aria-hidden="true"></span>
            <span class="rl-quota__label">{r.label}</span>
          </div>
        </li>
      {/each}
    </ol>

    <div class="vs">
      <h3 class="block-title">Dove sei oggi. <span class="gradient-text">Dove puoi essere.</span></h3>
      <ul class="vs__list">
        {#each compare as [before, after]}
          <li class="vs__row">
            <span class="vs__before"><span class="sr-only">Oggi: </span>{before}</span>
            <span class="vs__after"><span class="sr-only">Con un metodo: </span>{after}</span>
          </li>
        {/each}
      </ul>
    </div>
  </div>
</section>

<style>
  .metodo {
    background: var(--bg-primary);
  }
  .reasons {
    list-style: none;
    margin: 0;
    padding: 0;
    border-top: 1px solid var(--border-color);
  }
  .reason {
    display: grid;
    grid-template-columns: 2rem minmax(0, 1fr);
    column-gap: var(--space-sm);
    row-gap: var(--space-sm);
    padding: var(--space-md) 0;
    border-bottom: 1px solid var(--border-color);
  }
  .reason .rl-index {
    padding-top: 0.3rem;
  }
  .reason__title {
    font-size: clamp(1.375rem, 1.1rem + 1vw, 2rem);
    font-weight: 700;
    line-height: 1.15;
    letter-spacing: -0.02em;
    color: var(--text-primary);
  }
  .reason__text {
    margin-top: 0.5rem;
    font-size: 1rem;
    line-height: 1.55;
    color: var(--text-secondary);
    max-width: 52ch;
  }
  .reason__quota {
    grid-column: 2;
  }
  .rl-quota__line {
    order: 2;
    max-width: 160px;
  }
  .rl-quota__label {
    order: 3;
  }

  .block-title {
    font-size: clamp(1.75rem, 1.2rem + 2vw, 3rem);
    font-weight: 700;
    line-height: 1.08;
    letter-spacing: -0.02em;
    color: var(--text-primary);
  }
  .vs {
    margin-top: var(--space-2xl);
  }
  .vs__list {
    list-style: none;
    margin: var(--space-md) 0 0;
    padding: 0;
    border-top: 1px solid var(--border-color);
  }
  .vs__row {
    display: grid;
    gap: 0.25rem;
    padding: 0.875rem 0;
    border-bottom: 1px solid var(--border-color);
    font-size: 1rem;
    line-height: 1.4;
  }
  .vs__before {
    color: var(--text-muted);
    text-decoration: line-through;
    text-decoration-thickness: 1px;
  }
  .vs__after {
    color: var(--text-primary);
    font-weight: 600;
  }

  @media (min-width: 768px) {
    .reason {
      grid-template-columns: 2.5rem minmax(0, 1.4fr) minmax(0, 1fr);
      column-gap: var(--space-lg);
      align-items: start;
      padding: var(--space-lg) 0;
    }
    .reason__quota {
      grid-column: 3;
    }
    .vs__row {
      grid-template-columns: 1fr 1fr;
      column-gap: var(--space-lg);
      align-items: baseline;
    }
  }
</style>
