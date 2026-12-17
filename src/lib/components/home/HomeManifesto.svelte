<script lang="ts">
  /**
   * Il manifesto: tre affermazioni a tutto schermo che si danno il cambio parola per parola mentre si scorre,
   * e sotto una fascia di parole che accelera con lo scorrimento. Sorgente Codegrid «scroll-activated text
   * blocks» (id 1439857461455618270): SplitText per parole con maschera, avanzamento calcolato dal progresso
   * dello scorrimento, fascia mossa dalla velocita'.
   *
   * Adattamenti (Deciso):
   *  - le frasi sono quelle gia' scritte nel sito (apertura e pagina Progetti), niente testo nuovo;
   *  - la scena e' `position: sticky` (CSS), non un pin di GSAP: sul telefono lo scorrimento resta libero;
   *  - nessuna libreria di scorrimento (il sorgente usava Lenis); i caratteri si aspettano prima di dividere il testo;
   *  - movimento ridotto: le tre frasi stanno una sotto l'altra, ferme, e la fascia non si muove.
   */
  import { onMount } from 'svelte';
  import { gsap } from '$lib/utils/gsap';

  let root: HTMLElement;
  let track: HTMLElement;
  let step = 0;

  // Copy (docs/rifacimento-2026/03-guida-al-copy.md): 1) lo specchio della situazione del lettore (pacing),
  // 2) la ragione per cui possiamo vederla dall'interno (credibilita' vera: costruiamo prodotti), 3) la promessa
  // di metodo con l'onesta' come garanzia. Niente esiti promessi.
  const statements = [
    { html: 'Spendi in contenuti e annunci. A fine mese ti chiedi <em>cosa ha portato davvero richieste</em>.' },
    { html: 'Noi costruiamo anche <em>software e app nostri</em>: sappiamo cosa succede dietro un clic.' },
    { html: 'Per questo misuriamo dal clic alla richiesta. E dove i dati non arrivano, <em>te lo diciamo</em>.' },
  ];
  const words = ['Marketing', 'Software', 'App', 'Agenti AI', 'Regia TV', 'Siti web'];

  onMount(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let cancelled = false;
    let cleanup = () => {};

    (async () => {
      const { SplitText } = await import('gsap/SplitText');
      gsap.registerPlugin(SplitText);
      await document.fonts?.ready; // si divide il testo con i caratteri veri, non con quelli di ripiego
      if (cancelled) return;

      const ctx = gsap.context(() => {
        const lines = gsap.utils.toArray<HTMLElement>('.mf__line', root);
        const splits = lines.map((l) => SplitText.create(l, { type: 'words', mask: 'words' }));
        splits.slice(1).forEach((s) => gsap.set(s.words, { yPercent: 100 }));

        // ogni parola parte un po' dopo la precedente e si sovrappone alle vicine: il cambio scorre, non scatta
        const overlap = 3;
        const wordProgress = (phase: number, i: number, total: number) => {
          const length = 1 + overlap / total;
          const scale = 1 / Math.min(length, 1 + (total - 1) / total + overlap / total);
          const start = (i / total) * scale;
          const end = start + (overlap / total) * scale;
          if (phase <= start) return 0;
          if (phase >= end) return 1;
          return (phase - start) / (end - start);
        };
        const swap = (out: { words: Element[] }, inn: { words: Element[] }, phase: number) => {
          out.words.forEach((w, i) => gsap.set(w, { yPercent: wordProgress(phase, i, out.words.length) * 100 }));
          inn.words.forEach((w, i) => gsap.set(w, { yPercent: 100 - wordProgress(phase, i, inn.words.length) * 100 }));
        };
        const apply = (p: number) => {
          if (p <= 0.5) {
            swap(splits[0], splits[1], p / 0.5);
            step = 0;
          } else {
            gsap.set(splits[0].words, { yPercent: 100 });
            swap(splits[1], splits[2], (p - 0.5) / 0.5);
            step = p > 0.75 ? 2 : 1;
          }
        };

        // Il progresso si legge dal rettangolo VERO della sezione a ogni fotogramma (solo mentre e' in vista):
        // un trigger misurato una volta parte in anticipo se l'apertura sopra cambia altezza dopo il caricamento.
        let visible = false;
        const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { rootMargin: '100% 0px' });
        io.observe(root);

        Array.from(track.children).forEach((it) => track.appendChild(it.cloneNode(true)));
        let lastP = -1;
        let lastY = window.scrollY;
        let velocity = 0;
        let x = 0;
        let smooth = 0;
        const tick = () => {
          const y = window.scrollY;
          velocity = Math.abs(y - lastY) / 40;
          lastY = y;
          if (!visible) return;
          const r = root.getBoundingClientRect();
          const max = r.height - window.innerHeight;
          const p = max > 0 ? Math.min(1, Math.max(0, -r.top / max)) : 0;
          if (Math.abs(p - lastP) > 0.0005) {
            lastP = p;
            apply(p);
          }
          // fascia di parole: va piano da sola e accelera quando si scorre in fretta
          smooth += (Math.min(velocity, 4) - smooth) * 0.2;
          x -= 0.5 + smooth * 6;
          const half = track.scrollWidth / 2;
          if (half > 0 && x <= -half) x = 0;
          gsap.set(track, { x });
        };
        gsap.ticker.add(tick);
        return () => {
          gsap.ticker.remove(tick);
          io.disconnect();
        };
      }, root);

      cleanup = () => ctx.revert();
    })();

    return () => {
      cancelled = true;
      cleanup();
    };
  });
</script>

<section id="manifesto" class="mf" bind:this={root} aria-label="Come lavoriamo">
  <div class="mf__stage">
    <p class="rl-index mf__count" aria-hidden="true">{String(step + 1).padStart(2, '0')} / 03</p>

    <div class="mf__stack">
      {#each statements as s}
        <p class="mf__line">{@html s.html}</p>
      {/each}
    </div>

    <div class="mf__marquee" aria-hidden="true">
      <div class="mf__track" bind:this={track}>
        {#each words as w}<span class="mf__word">{w}<i></i></span>{/each}
      </div>
    </div>
  </div>
</section>

<style>
  .mf {
    position: relative;
    height: 320svh;
    background: var(--bg-primary);
  }
  .mf__stage {
    position: sticky;
    top: 0;
    height: 100svh;
    display: grid;
    grid-template-rows: 1fr auto;
    padding: clamp(5.5rem, 9vw, 7rem) var(--container-padding) 0;
    overflow: hidden;
  }
  .mf__count {
    position: absolute;
    top: clamp(5.5rem, 9vw, 7rem);
    left: var(--container-padding);
  }
  .mf__stack {
    display: grid;
    align-items: center;
    max-width: var(--container-max);
    width: 100%;
    margin: 0 auto;
  }
  .mf__line {
    grid-area: 1 / 1;
    font-size: clamp(2.1rem, 6.2vw, 6.25rem);
    font-weight: 700;
    line-height: 1.04;
    letter-spacing: -0.03em;
    color: var(--text-primary);
    text-wrap: balance;
  }
  @media (max-width: 700px) {
    .mf__line {
      font-size: 2.75rem;
    }
  }
  .mf__line :global(em) {
    font-style: normal;
    color: var(--brand-pink-ink);
  }

  .mf__marquee {
    margin: 0 calc(var(--container-padding) * -1);
    padding: 1rem 0 1.5rem;
    border-top: 1px solid var(--border-color);
    overflow: hidden;
  }
  .mf__track {
    display: flex;
    width: max-content;
    will-change: transform;
  }
  .mf__word {
    display: inline-flex;
    align-items: center;
    gap: clamp(1.25rem, 3vw, 3rem);
    padding-right: clamp(1.25rem, 3vw, 3rem);
    font-size: clamp(2.5rem, 7vw, 6.5rem);
    font-weight: 700;
    line-height: 1;
    letter-spacing: -0.03em;
    color: transparent;
    -webkit-text-stroke: 1.5px var(--rl-tick-major);
  }
  .mf__word i {
    width: 0.32em;
    height: 0.32em;
    border-radius: 50%;
    background: var(--brand-pink);
  }

  /* Movimento ridotto: le tre frasi una sotto l'altra, ferme. */
  @media (prefers-reduced-motion: reduce) {
    .mf {
      height: auto;
    }
    .mf__stage {
      position: static;
      height: auto;
      padding-bottom: 2rem;
    }
    .mf__count {
      display: none;
    }
    .mf__stack {
      gap: 2.5rem;
    }
    .mf__line {
      grid-area: auto;
    }
  }
</style>
