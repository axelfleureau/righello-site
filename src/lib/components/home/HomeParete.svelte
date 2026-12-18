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

  type Side = 'left' | 'right' | 'top' | 'bottom';
  const MAGNET_PX = 6; // attrazione massima: pochi pixel
  const OFF: Record<Side, { xPercent: number; yPercent: number }> = {
    left: { xPercent: -101, yPercent: 0 },
    right: { xPercent: 101, yPercent: 0 },
    top: { xPercent: 0, yPercent: -101 },
    bottom: { xPercent: 0, yPercent: 101 }
  };

  // Lato piu' vicino al punto (x, y) rispetto al rettangolo: da li' entra e da li' esce il velo.
  function sideOf(r: DOMRect, x: number, y: number): Side {
    const nx = (x - (r.left + r.width / 2)) / (r.width / 2 || 1);
    const ny = (y - (r.top + r.height / 2)) / (r.height / 2 || 1);
    return Math.abs(nx) > Math.abs(ny) ? (nx < 0 ? 'left' : 'right') : ny < 0 ? 'top' : 'bottom';
  }

  /** Un solo gestore delegato sulla griglia; ritorna la pulizia. */
  function setupHover(gsap: typeof import('gsap').gsap): () => void {
    let active: HTMLElement | null = null;
    let mx: ((v: number) => void) | null = null;
    let my: ((v: number) => void) | null = null;
    let off = { x: 0, y: 0 };
    const veilOf = (t: HTMLElement) => t.querySelector<HTMLElement>('.tile__veil');
    const imgOf = (t: HTMLElement) => t.querySelector<HTMLElement>('.tile__img');

    const enter = (t: HTMLElement, side: Side) => {
      const v = veilOf(t);
      const im = imgOf(t);
      if (!v || !im) return;
      active = t;
      gsap.killTweensOf(v);
      gsap.set(v, { ...OFF[side], autoAlpha: 1 });
      gsap.to(v, { xPercent: 0, yPercent: 0, duration: 0.45, ease: 'power3.out', overwrite: true });
      off = { x: 0, y: 0 };
      mx = gsap.quickTo(im, 'x', { duration: 0.5, ease: 'power3.out' });
      my = gsap.quickTo(im, 'y', { duration: 0.5, ease: 'power3.out' });
    };
    const leave = (t: HTMLElement, side: Side) => {
      const v = veilOf(t);
      const im = imgOf(t);
      if (v) gsap.to(v, { ...OFF[side], duration: 0.4, ease: 'power3.inOut', overwrite: true, onComplete: () => { gsap.set(v, { autoAlpha: 0 }); } });
      if (im) gsap.to(im, { x: 0, y: 0, duration: 0.5, ease: 'power3.out', overwrite: 'auto' });
      if (active === t) { active = null; mx = my = null; }
    };
    const rectOf = (t: HTMLElement) => {
      const im = imgOf(t)!;
      const r = im.getBoundingClientRect();
      // il rettangolo di riferimento e' quello a riposo, senza lo spostamento magnetico
      return new DOMRect(r.left - off.x, r.top - off.y, r.width, r.height);
    };
    const tileOf = (e: Event) => ((e.target as Element | null)?.closest?.('.tile') as HTMLElement | null) ?? null;
    const fine = (e: PointerEvent) => e.pointerType === 'mouse' || e.pointerType === 'pen';

    const onOver = (e: PointerEvent) => {
      if (!fine(e)) return;
      const t = tileOf(e);
      if (!t || t === active) return;
      if (active) leave(active, sideOf(rectOf(active), e.clientX, e.clientY));
      enter(t, sideOf(t.getBoundingClientRect(), e.clientX, e.clientY));
    };
    const onOut = (e: PointerEvent) => {
      if (!fine(e) || !active) return;
      const to = (e.relatedTarget as Element | null)?.closest?.('.tile');
      if (to === active) return;
      leave(active, sideOf(rectOf(active), e.clientX, e.clientY));
    };
    const onMove = (e: PointerEvent) => {
      if (!fine(e) || !active || !mx || !my) return;
      const r = rectOf(active);
      const nx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (r.width / 2 || 1)));
      const ny = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (r.height / 2 || 1)));
      off = { x: nx * MAGNET_PX, y: ny * MAGNET_PX };
      mx(off.x);
      my(off.y);
    };
    // Tastiera: stesso velo, entra dal basso
    const onFocusIn = (e: FocusEvent) => {
      const t = tileOf(e);
      if (!t || t === active || !(e.target as Element).matches(':focus-visible')) return;
      if (active) leave(active, 'bottom');
      enter(t, 'bottom');
    };
    const onFocusOut = (e: FocusEvent) => {
      const t = tileOf(e);
      if (t && t === active) leave(t, 'bottom');
    };

    wall.addEventListener('pointerover', onOver);
    wall.addEventListener('pointerout', onOut);
    wall.addEventListener('pointermove', onMove, { passive: true });
    wall.addEventListener('focusin', onFocusIn);
    wall.addEventListener('focusout', onFocusOut);
    return () => {
      wall.removeEventListener('pointerover', onOver);
      wall.removeEventListener('pointerout', onOut);
      wall.removeEventListener('pointermove', onMove);
      wall.removeEventListener('focusin', onFocusIn);
      wall.removeEventListener('focusout', onFocusOut);
      gsap.killTweensOf(wall.querySelectorAll('.tile__veil, .tile__img'));
      wall.querySelectorAll<HTMLElement>('.tile__veil, .tile__img').forEach((n) => gsap.set(n, { clearProps: 'all' }));
    };
  }

  onMount(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let teardownHover: (() => void) | undefined;
    // Velo direction-aware + attrazione magnetica: solo con puntatore fine (sul tocco la tessera resta com'e').
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      import('$lib/utils/gsap').then(({ gsap }) => {
        if (!wall) return;
        teardownHover = setupHover(gsap);
      });
    }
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
      teardownHover?.();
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
      Alcuni dei nostri lavori.<br />
      <span class="gradient-text">Aprine uno.</span>
    </h2>
    <p class="lavori__intro">App sullo store, gestionali in uso, siti online: ne mostriamo {caseStudies.length} fra i tanti, e per ognuno vedi a che punto è davvero. Scegli una tessera e guarda come lavoriamo.</p>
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
              <span class="tile__veil" aria-hidden="true">
                <span class="tile__veil-cta">Apri la scheda <span aria-hidden="true">→</span></span>
                <span class="tile__veil-st"><i class="tone tone--{s.status.tone}"></i>{s.status.label}</span>
              </span>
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
    position: relative;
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
  /* Velo direction-aware: nascosto di base (anche senza JS e sul tocco); lo script lo fa entrare dal lato del puntatore. */
  .tile__veil {
    position: absolute;
    inset: 0;
    display: none;
    flex-direction: column;
    justify-content: flex-end;
    gap: 0.35rem;
    padding: 0.75rem 0.85rem;
    /* scuro in entrambi i temi: un velo chiaro scoloriva le foto e il testo perdeva contrasto sulle schermate chiare */
    background: linear-gradient(to top, rgba(5, 5, 5, 0.92), rgba(5, 5, 5, 0.62));
    color: #fff;
    pointer-events: none;
    visibility: hidden;
    will-change: transform;
  }
  .tile__veil-cta {
    font-size: clamp(0.8rem, 1.2vw, 1rem);
    font-weight: 600;
    letter-spacing: -0.01em;
    text-transform: uppercase;
  }
  .tile__veil-st {
    display: inline-flex;
    align-items: baseline;
    gap: 0.4em;
    font-size: 0.7rem;
    text-transform: uppercase;
    opacity: 0.8;
  }
  .tile__veil .tone {
    width: 0.55em;
    height: 0.55em;
  }
  @media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
    .tile__veil { display: flex; }
    .tile__img { will-change: transform; }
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
