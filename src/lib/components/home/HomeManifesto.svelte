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
    { html: 'Noi costruiamo anche <em>software e app nostri:</em> sappiamo cosa succede dietro un clic.' },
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
        let lastP = -1;
        let lastKnown: number | undefined;
        let reapply: (() => void) | null = null;
        // `autoSplit`: se il testo va a capo in un altro punto (font che arriva dopo, rotazione, cerniera
        // aperta/chiusa) le parole si ridividono da sole; `onSplit` rimette subito lo stato giusto.
        const splits = lines.map((l) =>
          SplitText.create(l, {
            type: 'words',
            mask: 'words',
            maskClass: 'mf__m',
            aria: 'none', // niente aria-label sul <p> (non permesso: aria-prohibited-attr); il testo resta leggibile parola per parola
            autoSplit: true,
            onSplit: () => {
              lastP = -1;
              reapply?.();
            },
          })
        );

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
        // fase 0-0.5: la frase che esce; 0.5-1: quella che entra. Mai insieme: due frasi nello stesso
        // riquadro si sovrapporrebbero (era il difetto su schermi stretti, dove vanno a capo in modo diverso)
        const half = (n: number) => Math.min(1, Math.max(0, n));
        const out = (sp: { words: Element[] }, phase: number) =>
          sp.words.forEach((w, i) => gsap.set(w, { yPercent: -wordProgress(half(phase * 2), i, sp.words.length) * 100 }));
        const inn = (sp: { words: Element[] }, phase: number) =>
          sp.words.forEach((w, i) => gsap.set(w, { yPercent: 100 - wordProgress(half(phase * 2 - 1), i, sp.words.length) * 100 }));
        // chi e' uscito sale (-100) e chi deve ancora arrivare aspetta sotto (+100): le due frasi non si incrociano mai
        const gone = (sp: { words: Element[] }) => gsap.set(sp.words, { yPercent: -100 });
        const waiting = (sp: { words: Element[] }) => gsap.set(sp.words, { yPercent: 100 });
        // ogni chiamata scrive lo stato di TUTTE e tre le frasi: uno scorrimento veloce che salta fotogrammi
        // non puo' lasciare una frase a meta' (era la sovrapposizione dei testi)
        const apply = (p: number) => {
          lastKnown = p;
          if (p <= 0.5) {
            out(splits[0], p / 0.5);
            inn(splits[1], p / 0.5);
            waiting(splits[2]);
            step = 0;
          } else {
            gone(splits[0]);
            out(splits[1], (p - 0.5) / 0.5);
            inn(splits[2], (p - 0.5) / 0.5);
            step = p > 0.75 ? 2 : 1;
          }
        };
        reapply = () => {
          if (typeof lastKnown === 'number') apply(lastKnown);
        };
        apply(0);
        // da qui le frasi sono sotto il controllo di GSAP: il CSS smette di nascondere la 2 e la 3
        root.classList.add('is-ready');

        // Il progresso si legge dal rettangolo VERO della sezione a ogni fotogramma (solo mentre e' in vista):
        // un trigger misurato una volta parte in anticipo se l'apertura sopra cambia altezza dopo il caricamento.
        let visible = false;
        const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { rootMargin: '100% 0px' });
        io.observe(root);

        Array.from(track.children).forEach((it) => track.appendChild(it.cloneNode(true)));
        let lastY = window.scrollY;
        let velocity = 0;
        let x = 0;
        let smooth = 0;
        let pointerX: number | null = null;
        let lifted = false;
        const lift: number[] = [];
        const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
        const band = root.querySelector('.mf__marquee') as HTMLElement | null;
        const onMove = (e: PointerEvent) => { pointerX = e.clientX; };
        const onLeave = () => { pointerX = null; };
        if (fine && band) {
          band.addEventListener('pointermove', onMove);
          band.addEventListener('pointerleave', onLeave);
        }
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

          // le parole vicine al cursore si sollevano e si ingrandiscono (idea della sorgente Codegrid
          // «cursor says jump, marquee says how high», id 1518240738507231402): solo con puntatore fine, solo
          // mentre il cursore e' sulla fascia, e ogni parola torna giu' piano (smorzamento) quando esce.
          if (pointerX !== null || lifted) {
            lifted = false;
            const kids = track.children;
            for (let i = 0; i < kids.length; i++) {
              const el = kids[i] as HTMLElement;
              const b = el.getBoundingClientRect();
              const d = pointerX === null ? 9999 : Math.abs(b.left + b.width / 2 - pointerX);
              const target = Math.max(0, 1 - d / 260);
              const cur = lift[i] ?? 0;
              const next = cur + (target - cur) * 0.18;
              lift[i] = next < 0.002 ? 0 : next;
              if (lift[i] > 0) lifted = true;
              gsap.set(el, { y: -lift[i] * 26, scale: 1 + lift[i] * 0.08, transformOrigin: '50% 100%' });
            }
          }
        };
        gsap.ticker.add(tick);
        return () => {
          band?.removeEventListener('pointermove', onMove);
          band?.removeEventListener('pointerleave', onLeave);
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
    grid-template-rows: auto 1fr auto;
    padding: clamp(5.5rem, 9vw, 7rem) var(--container-padding) 0;
    overflow: hidden;
  }
  /* il contatore sta nel flusso: la frase non puo' mai finirgli sopra, qualunque sia la sua altezza */
  .mf__count {
    margin: 0 auto 0 0;
    width: 100%;
    max-width: var(--container-max);
    margin-inline: auto;
    padding-bottom: clamp(1.5rem, 4vh, 3rem);
  }
  .mf__stack {
    display: grid;
    align-items: center;
    max-width: var(--container-max);
    width: 100%;
    margin: 0 auto;
  }
  /* prima che GSAP prenda il controllo, si vede solo la prima frase: mai tre frasi sovrapposte */
  .mf:not(.is-ready) .mf__line:not(:first-child) {
    visibility: hidden;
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
  /* schermi stretti e alti: la frase parte subito sotto il contatore, non al centro di un vuoto */
  @media (max-width: 900px) {
    .mf__stack {
      align-items: start;
      padding-top: clamp(0.5rem, 5vh, 3rem);
    }
  }
  /* la maschera di ogni parola ha la stessa interlinea del titolo (e un poco di margine: non taglia le discendenti) */
  .mf__line :global(.mf__m) {
    line-height: inherit;
    padding-block: 0.08em;
    margin-block: -0.08em;
  }
  .mf__line :global(em) {
    font-style: normal;
    color: var(--brand-pink-ink);
  }

  .mf__marquee {
    margin: 0 calc(var(--container-padding) * -1);
    padding: 2.4rem 0 1.5rem; /* spazio per il sollevamento delle parole sotto il cursore: la fascia taglia (overflow) */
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
    .mf__stage {
      grid-template-rows: auto;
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
