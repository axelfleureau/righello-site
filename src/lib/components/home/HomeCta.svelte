<script lang="ts">
  /**
   * La chiusura: la domanda finale si frantuma mentre si scorre e i frammenti vengono risucchiati dal
   * pulsante. Sorgente Codegrid «what if a scroll animation detonated your heading and the debris became a
   * button» (id 1551418465116622909): titolo in pezzi, scorrimento che li muove, pulsante come destinazione.
   *
   * Adattamenti (Deciso):
   *  - riscritto da zero: il titolo e' testo vero diviso per lettere (SplitText), non un SVG; niente Lenis;
   *  - il pulsante e' sempre un vero <a> (>= 44 px) e sta SOPRA i frammenti: non si perde mai, ne' si copre;
   *  - la scena e' `position: sticky` (CSS), non un pin GSAP: sul telefono lo scorrimento resta libero;
   *  - lo stato di OGNI pezzo viene riscritto a ogni fotogramma: uno scorrimento velocissimo non lascia mezzi pezzi;
   *  - il progresso si legge dal rettangolo vero della sezione, solo mentre e' in vista;
   *  - senza JS o con movimento ridotto: titolo intero e pulsante normale, fermi. Testi: quelli gia' scritti.
   */
  import { onMount } from 'svelte';
  import { gsap } from '$lib/utils/gsap';
  import IridescentField from '../IridescentField.svelte';

  export let href = '/contatti';

  let root: HTMLElement;
  let title: HTMLElement;
  let group: HTMLElement;
  let button: HTMLElement;
  let note: HTMLElement;

  const clamp = (n: number) => Math.min(1, Math.max(0, n));
  const smooth = (n: number) => {
    const t = clamp(n);
    return t * t * (3 - 2 * t);
  };

  onMount(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let cancelled = false;
    let cleanup = () => {};

    (async () => {
      const { SplitText } = await import('gsap/SplitText');
      gsap.registerPlugin(SplitText);
      await document.fonts?.ready; // si divide con i caratteri veri, non con quelli di ripiego
      if (cancelled) return;

      const ctx = gsap.context(() => {
        type Piece = { el: Element; sx: number; sy: number; rot: number; tx: number; ty: number };
        let pieces: Piece[] = [];
        let lastKnown: number | undefined;
        let lastP = -1;
        let reapply: (() => void) | null = null;

        // Dispersione deterministica (angolo aureo): ogni lettera ha la sua direzione, sempre la stessa.
        const measure = (chars: Element[]) => {
          const br = button.getBoundingClientRect();
          const vmin = Math.min(window.innerWidth, window.innerHeight);
          const reach = Math.min(window.innerWidth * 0.42, vmin * 0.62);
          const bx = br.left + br.width / 2;
          const by = br.top + br.height / 2;
          pieces = chars.map((el, i) => {
            const r = el.getBoundingClientRect();
            const cx = r.left + r.width / 2;
            const cy = r.top + r.height / 2;
            const a = i * 2.399963 + 0.6;
            const d = reach * (0.45 + 0.55 * ((i * 0.618034) % 1));
            // la dispersione resta dentro lo schermo: niente scorrimento orizzontale
            const sx = Math.max(-cx + 8, Math.min(window.innerWidth - cx - 8, Math.cos(a) * d));
            return {
              el,
              sx,
              sy: Math.sin(a) * d * 0.7,
              rot: (((i * 37) % 11) - 5) * 26,
              // dove sta il pulsante rispetto a questa lettera (con il gruppo a riposo)
              tx: bx - cx,
              ty: by - cy,
            };
          });
        };

        // `autoSplit`: se il testo va a capo in un altro punto (font, rotazione, cerniera aperta/chiusa)
        // le lettere si ridividono da sole; `onSplit` rimette subito lo stato giusto.
        SplitText.create(title, {
          type: 'words,chars',
          autoSplit: true,
          tag: 'span',
          wordsClass: 'cta__w',
          charsClass: 'cta__ch',
          onSplit: (self: { chars: Element[] }) => {
            gsap.set([group, note, ...self.chars], { clearProps: 'all' });
            measure(self.chars);
            lastP = -1;
            reapply?.();
          },
        });

        const apply = (p: number) => {
          lastKnown = p;
          const e = smooth((p - 0.08) / 0.32); // 0.08 - 0.40: esplode
          const c = smooth((p - 0.45) / 0.35); // 0.45 - 0.80: i frammenti tornano nel pulsante
          const hh = title.offsetHeight;
          // il blocco sotto sale a prendere il posto del titolo che non c'e' piu'
          const gy = -(hh * 0.5 + 12) * c;
          gsap.set(group, { y: gy });
          // il paragrafo si spegne mentre i frammenti volano e torna solo a cose finite: mai testo su testo
          gsap.set(note, { opacity: clamp(1 - e * 3) + smooth((c - 0.8) / 0.2) });
          // il pulsante pulsa quando i frammenti arrivano
          const arrive = smooth((c - 0.55) / 0.45) * (1 - smooth((c - 0.97) / 0.03));
          gsap.set(button, { scale: 1 + 0.07 * Math.sin(arrive * Math.PI), force3D: true });
          button.style.setProperty('--halo', String(smooth((c - 0.6) / 0.4)));
          for (const o of pieces) {
            const k = 1 - c;
            gsap.set(o.el, {
              x: o.sx * e * k + (o.tx * c),
              y: o.sy * e * k + (o.ty + gy) * c,
              rotation: o.rot * e * k,
              scale: 1 + 0.2 * e * k - 0.85 * c,
              opacity: 1 - smooth((c - 0.35) / 0.65),
            });
          }
        };
        reapply = () => {
          if (typeof lastKnown === 'number') apply(lastKnown);
        };
        root.classList.add('is-ready');

        // Il progresso si legge dal rettangolo VERO della sezione a ogni fotogramma (solo mentre e' in vista).
        let visible = false;
        const io = new IntersectionObserver(([en]) => (visible = en.isIntersecting), { rootMargin: '100% 0px' });
        io.observe(root);

        const tick = () => {
          if (!visible || !pieces.length) return;
          const r = root.getBoundingClientRect();
          const max = r.height - window.innerHeight;
          const p = max > 0 ? clamp(-r.top / max) : 0;
          if (Math.abs(p - lastP) > 0.0004) {
            lastP = p;
            apply(p);
          }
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

<section id="contattaci" class="cta" bind:this={root} aria-labelledby="cta-titolo">
  <div class="cta__stage">
    <IridescentField strength={0.6} focusX={0.5} focusY={0.46} />
    <div class="cta__col">
      <div class="cta__head">
        <h2 id="cta-titolo" class="cta__title" bind:this={title}>
          Dove vuoi essere <em>tra sei mesi?</em>
        </h2>
      </div>

      <div class="cta__group" bind:this={group}>
        <!-- la domanda resta leggibile a fine scena: il titolo si e' frantumato nel pulsante, la nota senza di lei perderebbe il suo senso -->
        <p class="cta__q" aria-hidden="true">Dove vuoi essere <em>tra sei mesi?</em></p>
        <p class="cta__note" bind:this={note}>
          Raccontacelo in due righe. Ti rispondiamo entro 72 ore lavorative e partiamo da lì: la prima chiamata è gratuita.
        </p>
        <a class="cta__btn" {href} bind:this={button}>
          <span>Raccontaci il tuo obiettivo</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </a>
      </div>
    </div>
    <div class="cta__ruler rl-ruler" aria-hidden="true"></div>
  </div>
</section>

<style>
  .cta {
    position: relative;
    height: 300svh;
    background: var(--bg-secondary);
  }
  .cta__stage {
    position: sticky;
    top: 0;
    height: 100svh;
    display: grid;
    grid-template-rows: 1fr auto;
    padding: 5rem var(--container-padding) 0;
    overflow: hidden;
    background:
      radial-gradient(ellipse at 50% 45%, rgba(214, 72, 126, 0.14) 0%, transparent 60%),
      var(--bg-secondary);
  }
  .cta__col {
    position: relative; /* sopra il campo di luce */
    z-index: 1;
    align-self: center;
    width: 100%;
    max-width: var(--container-max);
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: clamp(1.5rem, 4vh, 2.5rem);
  }
  .cta__title {
    width: 100%;
    font-size: clamp(2.6rem, 9.5vw, 8rem);
    font-weight: 700;
    line-height: 1;
    letter-spacing: -0.035em;
    color: var(--text-primary);
    text-wrap: balance;
    overflow-wrap: break-word;
  }
  .cta__title :global(em) {
    font-style: normal;
    color: var(--brand-pink-ink);
  }
  /* la parola non si spezza mai: si va a capo fra una parola e l'altra, non dentro */
  .cta__title :global(.cta__w) {
    display: inline-block;
  }
  .cta__title :global(.cta__ch) {
    display: inline-block;
    will-change: transform, opacity;
  }
  .cta__group {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: clamp(1.5rem, 4vh, 2.5rem);
    will-change: transform;
  }
  .cta__q {
    margin: 0 0 0.9rem;
    font-weight: 800;
    font-size: clamp(1.6rem, 3vw, 2.6rem);
    line-height: 1.05;
    letter-spacing: -0.028em;
    text-align: center;
    color: var(--text-primary);
  }
  .cta__q em {
    font-style: normal;
    color: var(--brand-pink-ink);
  }
  .cta__note {
    max-width: 38rem;
    font-size: clamp(1.05rem, 2.4vw, 1.35rem);
    line-height: 1.5;
    color: var(--text-secondary);
  }
  /* il pulsante sta sopra ai frammenti (z-index) e ha sempre almeno 44 px di area */
  .cta__btn {
    --halo: 0;
    position: relative;
    z-index: 2;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.6rem;
    min-height: 3.5rem;
    min-width: 44px;
    padding: 1rem 2rem;
    border-radius: 9999px;
    background: var(--brand-pink-deep); /* bianco su #d6487e = 4,12:1; su questo rosa 5:1 */
    color: #fff;
    font-size: 1.125rem;
    font-weight: 600;
    text-decoration: none;
    /* niente anello scuro: la luce e' iridescente (vedi ::before e ::after) */
    box-shadow: 0 14px 44px -14px rgba(214, 72, 126, calc(0.35 + 0.35 * var(--halo)));
    transition: background-color 0.2s;
  }
  /* Baglio iridescente: un gradiente conico (rosa, viola, ciano, ambra, orchidea) che gira piano attorno al pulsante.
     Il centro e' tagliato dalla maschera, cosi' la luce sta solo fuori e il rosa del pulsante non cambia. */
  @property --ang {
    syntax: '<angle>';
    inherits: false;
    initial-value: 0deg;
  }
  .cta__btn::before,
  .cta__btn::after {
    content: '';
    position: absolute;
    border-radius: inherit;
    pointer-events: none;
    z-index: -1;
    background: conic-gradient(from var(--ang), #ff4fa3, #a78bfa, #22d3ee, #fde68a, #f0abfc, #ff4fa3);
    -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
    -webkit-mask-composite: xor;
    mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0);
    animation: cta-spin 7s linear infinite;
  }
  /* alone morbido, piu' largo (cresce con --halo quando le lettere arrivano) */
  .cta__btn::before {
    inset: calc(-8px - var(--halo) * 6px);
    padding: calc(8px + var(--halo) * 6px);
    filter: blur(calc(7px + var(--halo) * 6px));
    opacity: calc(0.5 + var(--halo) * 0.35);
  }
  /* filo nitido */
  .cta__btn::after {
    inset: -2px;
    padding: 2px;
    opacity: 0.95;
  }
  @keyframes cta-spin {
    to { --ang: 360deg; }
  }
  @media (prefers-reduced-motion: reduce) {
    .cta__btn::before,
    .cta__btn::after { animation: none; }
  }
  .cta__btn:hover {
    background: var(--brand-pink-deep);
  }
  .cta__btn svg {
    width: 1.25rem;
    height: 1.25rem;
    flex: none;
  }
  .cta__ruler {
    position: relative;
    z-index: 1;
    margin: 0 calc(var(--container-padding) * -1);
  }

  /* Movimento ridotto: titolo intero e pulsante normale, fermi, in una sola schermata. */
  @media (prefers-reduced-motion: reduce) {
    .cta {
      height: auto;
    }
    .cta__stage {
      position: static;
      height: auto;
      padding-block: clamp(4rem, 10vw, 7rem) 0;
    }
  }
</style>
