<script lang="ts">
  /**
   * I quattro servizi come pila di carte sovrapposte. Sorgente Codegrid «discovermarket sticky cards»
   * (id 1559921604299853875): ogni carta resta agganciata in alto (`position: sticky`, CSS nativo) e quelle
   * che restano sotto si rimpiccioliscono e si spengono mentre arriva la successiva.
   *
   * Adattamenti (Deciso):
   *  - dati dalle fonti uniche: `serviceMenu` (ordine e pagine) e `serviceDetails` (nome, frase, voci, colori);
   *  - carte a colore pieno con il colore del servizio e numeri giganti (la pila e' il momento forte, non una griglia);
   *  - scala ridotta (0,05 a livello, non 0,1) perche' il testo sotto resta leggibile;
   *  - progresso letto dal rettangolo vero a ogni fotogramma, solo in vista (i trigger misurati una volta partono in anticipo
   *    quando l'apertura sopra cambia altezza); nessuna libreria di scorrimento; movimento ridotto: carte una sotto l'altra, senza scala ne' dissolvenza;
   *  - i collegamenti locali sono quelli del piede («Dove lavoriamo»): una sola sorgente.
   */
  import { onMount } from 'svelte';
  import { serviceDetails } from '$lib/data/service-details';
  import { serviceMenu, footerColumns } from '$lib/data/site';
  import ProButton from '$lib/components/progetti/ProButton.svelte';

  const cards = serviceMenu.map((m) => {
    const d = serviceDetails.find((s) => s.slug === m.slug)!;
    return {
      slug: m.slug,
      name: d.name,
      pitch: d.homePitch,
      a: d.accent[0],
      b: d.accent[1],
      items: d.services.slice(0, 3).map((s) => s.title),
    };
  });
  const where = footerColumns.find((c) => c.title === 'Dove lavoriamo')?.links ?? [];

  let track: HTMLElement;

  onMount(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const els = Array.from(track.querySelectorAll<HTMLElement>('.sv-card'));
    const faces = els.map((e) => e.querySelector<HTMLElement>('.sv-face')!);
    const n = els.length;
    let visible = false;
    let raf = 0;

    // Come nel sorgente, ma letto dal rettangolo vero a ogni fotogramma (e non da trigger misurati una volta):
    // la carta i comincia a rimpicciolirsi quando raggiunge l'aggancio e finisce quando l'ultima lo raggiunge.
    const frame = () => {
      raf = 0;
      if (!visible) return;
      const pin = parseFloat(getComputedStyle(els[0]).top) || 0;
      const gap = parseFloat(getComputedStyle(track).rowGap) || 0;
      const step = els[0].offsetHeight + gap;
      const u = pin - track.getBoundingClientRect().top; // quanto la pila ha superato l'aggancio
      for (let i = 0; i < n - 1; i++) {
        const depth = n - 1 - i;
        const p = Math.max(0, Math.min(1, (u - i * step) / (depth * step)));
        els[i].style.transform = p ? `translate3d(0, ${-14 * depth * p}px, 0) scale(${1 - 0.05 * depth * p})` : '';
        faces[i].style.opacity = String(1 - p);
      }
      raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (visible && !raf) raf = requestAnimationFrame(frame);
      },
      { rootMargin: '20% 0px' }
    );
    io.observe(track);
    return () => {
      io.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  });
</script>

<section id="servizi" class="sv">
  <div class="section-container">
    <div class="sv__head">
      <p class="rl-index">Servizi su misura</p>
      <h2 class="sv__title">Da dove vuoi<br /><span class="gradient-text">partire?</span></h2>
      <p class="sv__lead">Quattro modi di lavorare, un solo team che ti risponde.</p>
    </div>

    <ol class="sv__track" bind:this={track}>
      {#each cards as c, i}
        <li class="sv-card" style="--a: {c.a}; --b: {c.b}">
          <a class="sv-face" href={`/servizi/${c.slug}`}>
            <span class="sv-face__top">
              <span class="sv-face__tag">{c.pitch}</span>
              <span class="sv-face__n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            </span>
            <span class="sv-face__bottom">
              <span class="sv-face__name">{c.name}</span>
              <span class="sv-face__items">
                {#each c.items as it}<span>{it}</span>{/each}
              </span>
              <span class="sv-face__go">Scopri il servizio <span aria-hidden="true">→</span></span>
            </span>
          </a>
        </li>
      {/each}
    </ol>

    <div class="sv__foot">
      <ProButton href="/servizi" variant="primary" size="lg" arrow="right">Tutti i servizi</ProButton>
    </div>

    {#if where.length}
      <nav class="sv__where" aria-label="Dove lavoriamo">
        <span class="sv__where-label">Dove lavoriamo</span>
        <ul>
          {#each where as l}<li><a href={l.href}>{l.label}</a></li>{/each}
        </ul>
      </nav>
    {/if}
  </div>
</section>

<style>
  .sv {
    --pin: 5.75rem; /* sotto la barra fissa */
    background: var(--bg-primary);
    padding: clamp(4rem, 9vw, 8rem) 0 clamp(3rem, 6vw, 5rem);
  }
  .sv__head {
    display: grid;
    gap: var(--space-sm);
    margin-bottom: clamp(2rem, 5vw, 4rem);
  }
  .sv__title {
    font-size: clamp(2.5rem, 7.2vw, 7rem);
    font-weight: 700;
    line-height: 0.98;
    letter-spacing: -0.03em;
    color: var(--text-primary);
  }

  .sv__lead {
    max-width: 46ch;
    font-size: 1.0625rem;
    line-height: 1.5;
    color: var(--text-secondary);
  }

  .sv__track {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }
  .sv-card {
    position: sticky;
    top: var(--pin);
    transform-origin: center top;
    height: clamp(19rem, 58svh, 29rem);
    border-radius: 1.5rem;
    background: linear-gradient(135deg, var(--a), var(--b));
    overflow: hidden;
  }
  .sv-face {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    height: 100%;
    padding: clamp(1.25rem, 3vw, 2.5rem);
    color: #fff;
    text-decoration: none;
  }
  .sv-face__top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 1rem;
  }
  .sv-face__tag {
    max-width: 22ch;
    padding: 0.4rem 0.75rem;
    border-radius: 999px;
    background: rgba(0, 0, 0, 0.28);
    font-size: 0.875rem;
    font-weight: 600;
    line-height: 1.25;
  }
  .sv-face__n {
    font-size: clamp(4rem, 12vw, 11rem);
    font-weight: 700;
    line-height: 0.8;
    letter-spacing: -0.05em;
    font-variant-numeric: tabular-nums;
    color: rgba(255, 255, 255, 0.92);
  }
  .sv-face__bottom {
    display: grid;
    gap: clamp(0.75rem, 1.5vw, 1.25rem);
  }
  .sv-face__name {
    font-size: clamp(2rem, 5.4vw, 5rem);
    font-weight: 700;
    line-height: 1;
    letter-spacing: -0.03em;
    text-wrap: balance;
  }
  .sv-face__items {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
  }
  .sv-face__items span {
    padding: 0.35rem 0.75rem;
    border-radius: 999px;
    background: rgba(0, 0, 0, 0.28);
    font-size: 0.8125rem;
    font-weight: 600;
    line-height: 1.2;
  }
  .sv-face__go {
    font-size: 0.9375rem;
    font-weight: 700;
  }
  .sv-face:focus-visible {
    outline: 3px solid #fff;
    outline-offset: -6px;
  }

  .sv__foot {
    display: flex;
    justify-content: center;
    margin-top: clamp(2rem, 4vw, 3rem);
  }
  .sv__where {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: center;
    gap: 0.5rem 1.25rem;
    margin-top: var(--space-lg);
    padding-top: var(--space-md);
    border-top: 1px solid var(--border-color);
    font-size: 0.875rem;
  }
  .sv__where-label {
    color: var(--text-muted);
    text-transform: uppercase;
    letter-spacing: 0.14em;
    font-size: 0.75rem;
  }
  .sv__where ul {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0 1.25rem;
    list-style: none;
    margin: 0;
    padding: 0;
  }
  .sv__where a {
    display: inline-block;
    min-height: 44px;
    line-height: 44px;
    color: var(--text-secondary);
    text-decoration: underline;
    text-underline-offset: 3px;
  }
  .sv__where a:hover {
    color: var(--brand-pink-ink);
  }

  @media (prefers-reduced-motion: reduce) {
    .sv-card {
      position: static;
    }
  }
</style>
