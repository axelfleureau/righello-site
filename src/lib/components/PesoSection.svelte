<script lang="ts">
  import { contactHref } from '$lib/data/contact';
  import CardFlip from './CardFlip.svelte';
  import RevealOnScroll from './RevealOnScroll.svelte';
  import { inview } from '$lib/actions/inview';
  
  // Quattro media, quattro battute che si rispondono: ti trovano · ti credono · ti ricordano · restano.
  // Copy: ogni frase promette un metodo, non un esito (regola di `claims.test.ts`).
  const pesoCards = [
    {
      id: 'paid',
      title: 'Paid media',
      subtitle: 'Ti trovano',
      description: 'Ti portano davanti a chi ancora non ti conosce, nel momento in cui cerca o scorre. Costa: per questo ogni annuncio si misura.',
      features: ['Quanto costa un contatto', 'Quali annunci reggono', 'Test su testi e immagini', 'Dove spostare il budget'],
      color: '#D6487E',
      buttonText: 'Parliamone',
      buttonHref: contactHref()
    },
    {
      id: 'earned',
      title: 'Earned media',
      subtitle: 'Ti credono',
      description: 'Quello che dicono di te gli altri: stampa, recensioni, menzioni. Non si compra, si merita, e di solito pesa più di quello che dici tu.',
      features: ['Menzioni e recensioni', 'Cosa si dice di te', 'Passaparola digitale', 'Contenuti dei clienti'],
      color: '#06B6D4',
      buttonText: 'Parliamone',
      buttonHref: contactHref()
    },
    {
      id: 'shared',
      title: 'Shared media',
      subtitle: 'Ti ricordano',
      description: 'Le conversazioni sui social: commenti, condivisioni, community. Qui non sei un logo, sei qualcuno con cui parlare.',
      features: ['Commenti e condivisioni', 'Crescita della community', 'Contenuti da condividere', 'Chi parla bene di te'],
      color: '#A855F7',
      buttonText: 'Parliamone',
      buttonHref: contactHref()
    },
    {
      id: 'owned',
      title: 'Owned media',
      subtitle: 'Restano',
      description: 'Il tuo sito, le tue email, i tuoi contenuti: il posto dove controlli il messaggio e dove arriva chi è pronto a scegliere.',
      features: ['Visite dal sito', 'Richieste di contatto', 'Email automatiche', 'Contenuti che durano'],
      color: '#22C55E',
      buttonText: 'Parliamone',
      buttonHref: contactHref()
    }
  ];

  const kpiCards = [
    { type: 'P' as const, label: 'CTR, CPL', color: '#D6487E' },
    { type: 'E' as const, label: 'Menzioni, Sentiment', color: '#06B6D4' },
    { type: 'S' as const, label: 'Engagement, Crescita', color: '#A855F7' },
    { type: 'O' as const, label: 'Traffico, Lead', color: '#22C55E' }
  ];
  
</script>

<section class="peso-section section-padding">
  <div class="section-container">
    <RevealOnScroll>
      <div id="pesoframework" class="section-header">
        <span class="section-subtitle">Il metodo PESO</span>
        <h2 class="section-title">Ti trovano. Ti credono.<br /><span class="gradient-text">Ti ricordano. Restano.</span></h2>
        <p class="section-description">
          Paid, Earned, Shared, Owned: quattro strade che portano alla stessa scelta, e che funzionano meglio
          quando si passano il testimone invece di andare ognuna per conto suo.
          <strong>Obiettivi chiari, numeri leggibili, un report ogni mese.</strong>
        </p>
      </div>
    </RevealOnScroll>
    
    <RevealOnScroll delay={100}>
      <div class="integration-banner" use:inview={{ threshold: 0.3 }}>
        <div class="banner-content">
          <span class="banner-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
          </span>
          <p class="banner-text">
            <strong>Il punto non è la singola strada:</strong> è come si passano il testimone.
          </p>
        </div>
        <div class="banner-example">
          Un articolo sul tuo sito (Owned) diventa un annuncio (Paid), qualcuno lo condivide (Shared), un blog lo cita (Earned)
        </div>
      </div>
    </RevealOnScroll>
    
    <RevealOnScroll delay={200}>
      <div class="peso-cards-grid">
        {#each pesoCards as card}
          <CardFlip 
            title={card.title}
            subtitle={card.subtitle}
            description={card.description}
            features={card.features}
            color={card.color}
            buttonText={card.buttonText}
            buttonHref={card.buttonHref}
          />
        {/each}
      </div>
    </RevealOnScroll>
    
    <RevealOnScroll delay={300}>
      <div class="kpi-section">
        <h3 class="kpi-title">Cosa misuriamo, per ogni strada</h3>
        <div class="kpi-chips">
          {#each kpiCards as kpi}
            <div class="kpi-chip" style="--chip-color: {kpi.color}">
              <span class="chip-letter">{kpi.type}</span>
              <span class="chip-label">{kpi.label}</span>
            </div>
          {/each}
        </div>
      </div>
    </RevealOnScroll>
    
  </div>
</section>

<style>
  .peso-section {
    background: var(--bg-secondary, #0a0a0a);
    overflow: visible;
  }

  
  .section-header {
    text-align: center;
    margin-bottom: 2.5rem;
    scroll-margin-top: 100px;
  }

  
  .section-subtitle {
    display: inline-block;
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.2em;
    color: #D6487E;
    margin-bottom: 1rem;
  }

  
  .section-title {
    font-size: clamp(2.5rem, 5vw, 4rem);
    font-weight: 800;
    color: var(--text-primary, #fff);
    margin: 0 0 1rem 0;
    line-height: 1.1;
  }

  
  .section-description {
    font-size: 1.125rem;
    color: var(--text-secondary, #a1a1aa);
    max-width: 700px;
    margin: 0 auto;
    line-height: 1.7;
  }

  
  .section-description strong {
    color: var(--text-primary, #fff);
  }

  
  .integration-banner {
    padding: 1.5rem;
    margin-bottom: 2.5rem;
    border-radius: 16px;
    background: linear-gradient(135deg, rgba(214, 72, 126, 0.1), rgba(6, 182, 212, 0.1));
    border: 1px solid rgba(255, 255, 255, 0.08);
    backdrop-filter: blur(8px);
  }

  
  .banner-content {
    display: flex;
    align-items: flex-start;
    gap: 1rem;
    margin-bottom: 1rem;
  }

  
  .banner-icon {
    flex-shrink: 0;
    width: 40px;
    height: 40px;
    padding: 0.5rem;
    border-radius: 10px;
    background: linear-gradient(135deg, #D6487E, #06B6D4);
    color: white;
  }

  
  .banner-icon svg {
    width: 100%;
    height: 100%;
  }

  
  .banner-text {
    font-size: 1rem;
    color: var(--text-secondary, #a1a1aa);
    margin: 0;
    line-height: 1.6;
  }

  
  .banner-text strong {
    color: var(--text-primary, #fff);
  }

  
  .banner-example {
    font-size: 0.875rem;
    color: var(--text-muted, #71717a);
    padding-left: 3.5rem;
    font-style: italic;
  }

  
  .peso-cards-grid {
    display: grid;
    grid-template-columns: repeat(1, 1fr);
    gap: 1.5rem;
    margin-bottom: 2.5rem;
    justify-items: center;
    isolation: isolate;
    position: relative;
    transform-style: flat;
    overflow: visible;
  }

  
  @media (min-width: 640px) {

    .peso-cards-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  
  @media (min-width: 1024px) {

    .peso-cards-grid {
      grid-template-columns: repeat(4, 1fr);
    }
  }

  
  .kpi-section {
    text-align: center;
    margin-bottom: 2rem;
  }

  
  .kpi-title {
    font-size: 1.25rem;
    font-weight: 600;
    color: var(--text-primary, #fff);
    margin: 0 0 1rem 0;
  }

  
  .kpi-chips {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.75rem;
  }

  
  .kpi-chip {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.5rem 1rem;
    border-radius: 100px;
    background: color-mix(in srgb, var(--chip-color) 15%, transparent);
    border: 1px solid color-mix(in srgb, var(--chip-color) 30%, transparent);
    transition: transform 0.2s, box-shadow 0.2s;
  }

  
  .kpi-chip:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 20px color-mix(in srgb, var(--chip-color) 30%, transparent);
  }

  
  .chip-letter {
    font-size: 0.75rem;
    font-weight: 700;
    color: var(--chip-color);
    width: 20px;
    height: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    background: color-mix(in srgb, var(--chip-color) 25%, transparent);
  }

  
  .chip-label {
    font-size: 0.8rem;
    color: var(--text-secondary, #a1a1aa);
  }

  

  

  

  
  :global([data-theme="light"]) .peso-section {
    background: var(--bg-secondary, #f1f5f9);
  }

  
  :global([data-theme="light"]) .section-title,
  :global([data-theme="light"]) .kpi-title {
    color: #0f172a;
  }

  
  :global([data-theme="light"]) .section-description,
  :global([data-theme="light"]) .banner-text,
  :global([data-theme="light"]) .chip-label {
    color: #475569;
  }

  
  :global([data-theme="light"]) .section-description strong,
  :global([data-theme="light"]) .banner-text strong {
    color: #0f172a;
  }

  
  :global([data-theme="light"]) .integration-banner {
    background: linear-gradient(135deg, rgba(214, 72, 126, 0.08), rgba(6, 182, 212, 0.08));
    border-color: rgba(0, 0, 0, 0.08);
  }

  
  :global([data-theme="light"]) .banner-example {
    color: #64748b;
  }
</style>
