<script lang="ts">
  /**
   * La parete dei lavori. Sorgente Codegrid «ingamana» (scroll animation: ogni progetto lotta per lo
   * spazio, id 1477560757137965056): file di tessere che si allargano a ogni fila man mano che si scorre,
   * cosi' le schermate vere dei lavori riempiono lo schermo una dopo l'altra.
   *
   * Adattamenti (Deciso):
   *  - dati veri: le schede di `case-studies` con un'immagine adatta (le icone restano fuori);
   *  - nessuna libreria di scorrimento (il sorgente usava Lenis): lo scorrimento resta quello del browser;
   *  - letture e scritture separate in ogni fotogramma (una sola lettura dei rettangoli, poi le larghezze),
   *    e il ciclo gira solo mentre la parete e' in vista;
   *  - movimento ridotto: file ferme a larghezza piena, stesse tessere e stessi link.
   */
  import { onMount } from 'svelte';
  import { caseStudies, caseStudyHref } from '$lib/data/case-studies';
  import ProButton from '../progetti/ProButton.svelte';

  // Le icone (Rig Cast, assistenti PA) non reggono a tutto schermo: restano nell'indice di /progetti.
  const tiles = caseStudies.filter((s) => !s.image.startsWith('/progetti/icons/'));
  const ROWS = 4;
  const perRow = Math.ceil(tiles.length / ROWS);
  const rows = Array.from({ length: ROWS }, (_, i) => tiles.slice(i * perRow, (i + 1) * perRow)).filter((r) => r.length);

  let wall: HTMLElement;

  onMount(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rowEls = Array.from(wall.querySelectorAll<HTMLElement>('.wall__row'));
    if (!rowEls.length) return;

    let startW = 125;
    let endW = 330;
    let visible = false;
    let raf = 0;
    let lastY = -1;
    let dirty = true;

    const measure = () => {
      const mobile = window.innerWidth < 1000;
      startW = mobile ? 200 : 125;
      endW = mobile ? 380 : 330;
      // l'altezza della parete e' quella delle file al massimo della larghezza: lo scorrimento e' lungo il giusto
      rowEls[0].style.width = `${endW}%`;
      const expanded = rowEls[0].offsetHeight;
      rowEls[0].style.width = '';
      const cs = getComputedStyle(wall);
      const gap = parseFloat(cs.rowGap) || 0;
      const pad = parseFloat(cs.paddingTop) || 0;
      wall.style.height = `${expanded * rowEls.length + gap * (rowEls.length - 1) + pad * 2}px`;
      dirty = true;
    };

    const frame = () => {
      raf = 0;
      if (!visible) return;
      const y = window.scrollY;
      if (y !== lastY || dirty) {
        lastY = y;
        dirty = false;
        const vh = window.innerHeight;
        const rects = rowEls.map((r) => r.getBoundingClientRect()); // prima tutte le letture
        rects.forEach((rect, i) => {
          const top = rect.top + y;
          const from = top - vh;
          const to = top + rect.height;
          const p = Math.max(0, Math.min(1, (y - from) / (to - from)));
          rowEls[i].style.width = `${startW + (endW - startW) * p}%`; // poi le scritture
        });
      }
      raf = requestAnimationFrame(frame);
    };

    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (visible && !raf) raf = requestAnimationFrame(frame);
      },
      { rootMargin: '25% 0px' }
    );
    io.observe(wall);

    measure();
    const onResize = () => measure();
    window.addEventListener('resize', onResize, { passive: true });
    // i caratteri cambiano le altezze: si rimisura quando sono pronti
    document.fonts?.ready.then(measure);

    return () => {
      io.disconnect();
      window.removeEventListener('resize', onResize);
      if (raf) cancelAnimationFrame(raf);
    };
  });
</script>

<section id="lavori" class="lavori" aria-labelledby="lavori-titolo">
  <div class="section-container lavori__head">
    <p class="rl-index">Il nostro lavoro</p>
    <h2 id="lavori-titolo" class="lavori__title">
      <span class="lavori__num">{caseStudies.length}</span> lavori veri.<br />
      <span class="gradient-text">Aprine uno.</span>
    </h2>
    <p class="lavori__intro">App sullo store, gestionali in uso, siti online: per ognuno vedi a che punto è davvero. Scegli una tessera e guarda come lavoriamo.</p>
  </div>

  <div class="wall" bind:this={wall}>
    {#each rows as row}
      <div class="wall__row">
        {#each row as s}
          <a class="tile" href={caseStudyHref(s)} aria-label={`${s.name}: scheda del progetto`}>
            <span class="tile__img">
              <img
                src={s.image}
                alt=""
                loading="lazy"
                decoding="async"
                style={s.imagePosition ? `object-position: ${s.imagePosition}` : undefined}
              />
            </span>
            <span class="tile__info">
              <span>{s.name}</span>
              <span class="tile__st"><i class="tone tone--{s.status.tone}" aria-hidden="true"></i>{s.status.label}</span>
            </span>
          </a>
        {/each}
      </div>
    {/each}
  </div>

  <div class="section-container lavori__foot">
    <ProButton href="/progetti" variant="primary" size="lg" arrow="right">Tutti i progetti</ProButton>
  </div>
</section>

<style>
  .lavori {
    background: var(--bg-primary);
    padding: clamp(4rem, 9vw, 8rem) 0 clamp(3rem, 6vw, 5rem);
  }
  .lavori__head {
    display: grid;
    gap: var(--space-sm);
    margin-bottom: clamp(2rem, 5vw, 4rem);
  }
  .lavori__title {
    font-size: clamp(2.5rem, 7.2vw, 7rem);
    font-weight: 700;
    line-height: 0.98;
    letter-spacing: -0.03em;
    color: var(--text-primary);
  }
  .lavori__num {
    font-variant-numeric: tabular-nums;
    color: var(--brand-pink-ink);
  }
  .lavori__intro {
    max-width: 46ch;
    font-size: 1.0625rem;
    line-height: 1.5;
    color: var(--text-secondary);
  }

  /* La parete: file piu' larghe dello schermo, centrate; l'altezza la imposta lo script. */
  .wall {
    position: relative;
    width: 100%;
    padding: 0.5rem 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
    overflow: hidden;
  }
  .wall__row {
    flex: none;
    width: 125%;
    display: flex;
    gap: 1rem;
  }
  .tile {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    color: var(--text-primary);
    text-decoration: none;
  }
  .tile__img {
    display: block;
    aspect-ratio: 16 / 10;
    overflow: hidden;
    border-radius: 6px;
    background: var(--bg-tertiary);
  }
  .tile__img img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.6s cubic-bezier(0.2, 0.7, 0.2, 1);
  }
  .tile__info {
    display: flex;
    justify-content: space-between;
    gap: 1rem;
    padding: 0.4rem 0.1rem 0;
    font-size: 0.75rem;
    font-weight: 500;
    line-height: 1.1;
    letter-spacing: -0.01em;
    text-transform: uppercase;
  }
  /* Lo stato vero di ogni lavoro (sullo store, online, in prova): e' la promessa del titolo della sezione. */
  .tile__st {
    display: inline-flex;
    align-items: baseline;
    gap: 0.4em;
    color: var(--text-muted);
    text-align: right;
  }
  .tone {
    flex: none;
    width: 0.55em;
    height: 0.55em;
    border-radius: 50%;
    background: #9ca3af;
  }
  .tone--store { background: var(--brand-pink); }
  .tone--live { background: #22c55e; }
  .tone--beta { background: #f59e0b; }
  .tile:focus-visible {
    outline: 2px solid var(--focus-ring);
    outline-offset: 2px;
  }
  @media (hover: hover) and (pointer: fine) {
    .tile:hover .tile__img img {
      transform: scale(1.04);
    }
  }
  .lavori__foot {
    display: flex;
    justify-content: center;
    margin-top: clamp(2rem, 4vw, 3rem);
  }

  /* Movimento ridotto: file ferme, a larghezza piena, a capo se serve. */
  @media (prefers-reduced-motion: reduce) {
    .wall {
      height: auto !important;
    }
    .wall__row {
      width: 100% !important;
      flex-wrap: wrap;
    }
    .tile {
      flex: 1 1 calc(33% - 1rem);
    }
    .tile__img img {
      transition: none;
    }
  }
</style>
