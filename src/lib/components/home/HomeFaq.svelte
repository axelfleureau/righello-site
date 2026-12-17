<script lang="ts">
  /**
   * Le domande frequenti come chat. Sorgente Codegrid «crency animated FAQ» (id 1551173245217013781):
   * ogni messaggio compare come un puntino con i tre puntini di digitazione e, scorrendo, si apre nella bolla.
   *
   * Adattamenti (Deciso):
   *  - testo SEMPRE nell'HTML del server (e senza JavaScript o con movimento ridotto la chat e' ferma e leggibile);
   *  - la bolla si apre con `clip-path` misurato in pixel (non con larghezza e altezza animate, che spostano la
   *    pagina e si rompono al ridimensionamento); le misure si rifanno al resize;
   *  - le prime cinque domande in chat, le altre in un elenco a tendina sotto (stesso contenuto, meno scorrimento);
   *  - nessuna libreria di scorrimento (il sorgente usava Lenis).
   */
  import { onMount } from 'svelte';
  import { gsap } from '$lib/utils/gsap';
  import { homeFaqs } from '$lib/data/faqs/home';

  const CHAT = 5;
  const chat = homeFaqs.slice(0, CHAT);
  const more = homeFaqs.slice(CHAT);

  let root: HTMLElement;

  onMount(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let ctx: gsap.Context | null = null;
    let observers: IntersectionObserver[] = [];
    let timer = 0;

    const teardown = () => {
      observers.forEach((o) => o.disconnect());
      observers = [];
      ctx?.revert();
      ctx = null;
    };

    const build = () => {
      teardown();
      ctx = gsap.context(() => {
        const msgs = gsap.utils.toArray<HTMLElement>('.fq-msg', root);
        const DOT = 64;
        msgs.forEach((msg) => {
          const isAnswer = msg.classList.contains('fq-a');
          const w = msg.offsetWidth;
          const h = msg.offsetHeight;
          const r = Math.min(32, h / 2);
          // dal puntino nell'angolo (a sinistra la domanda, a destra la risposta) alla bolla intera
          const dot = isAnswer
            ? `inset(0px 0px ${Math.max(0, h - DOT)}px ${Math.max(0, w - DOT)}px round ${r}px)`
            : `inset(0px ${Math.max(0, w - DOT)}px ${Math.max(0, h - DOT)}px 0px round ${r}px)`;
          const full = `inset(0px 0px 0px 0px round ${r}px)`;
          const typing = msg.querySelector('.fq-typing');
          const copy = msg.querySelectorAll('.fq-copy');

          gsap.set(msg, { clipPath: dot, scale: 0, opacity: 0, transformOrigin: isAnswer ? '100% 0%' : '0% 0%' });
          gsap.set(copy, { opacity: 0 });
          gsap.set(typing, { autoAlpha: 1 });

          const enter = gsap.timeline({ paused: true }).to(msg, { scale: 1, opacity: 1, duration: 0.3, ease: 'power2.out' });
          const expand = gsap
            .timeline({ paused: true })
            .to(typing, { autoAlpha: 0, duration: 0.2 })
            .to(msg, { clipPath: full, duration: 0.6, ease: 'power3.inOut' }, '-=0.05')
            .to(copy, { opacity: 1, duration: 0.3, stagger: 0.05 }, '-=0.3');

          // il puntino compare quando il messaggio sale oltre l'85 % dello schermo, la bolla si apre al 75 %
          const watch = (bottomInset: string, on: () => void, off: () => void) => {
            const io = new IntersectionObserver(
              ([e]) => {
                if (e.isIntersecting) on();
                else if (e.boundingClientRect.top > 0) off(); // e' sotto lo schermo: si richiude; se e' sopra resta aperto
              },
              { rootMargin: `0px 0px -${bottomInset} 0px` }
            );
            io.observe(msg);
            observers.push(io);
          };
          watch('15%', () => enter.play(), () => enter.reverse());
          watch('25%', () => expand.play(), () => expand.reverse());
        });
      }, root);
    };

    build();
    // i caratteri e le larghezze cambiano le misure: si rifanno quando sono pronti e al ridimensionamento
    document.fonts?.ready.then(build);
    let lastW = window.innerWidth;
    const onResize = () => {
      if (window.innerWidth === lastW) return; // la barra del telefono che si ritira non conta
      lastW = window.innerWidth;
      window.clearTimeout(timer);
      timer = window.setTimeout(build, 200);
    };
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('resize', onResize);
      teardown();
    };
  });
</script>

<section id="faq" class="fq" bind:this={root} aria-labelledby="faq-titolo">
  <div class="section-container">
    <div class="fq__head">
      <p class="rl-index">Domande frequenti</p>
      <h2 id="faq-titolo" class="fq__title">Cosa ti serve sapere <span class="gradient-text">prima di scriverci?</span></h2>
    </div>

    <ol class="fq__list">
      {#each chat as f}
        <li class="fq__item">
          <div class="fq-row fq-row--q">
            <div class="fq-msg fq-q">
              <span class="fq-typing" aria-hidden="true"><i></i><i></i><i></i></span>
              <p class="fq-copy">{f.question}</p>
            </div>
          </div>
          <div class="fq-row fq-row--a">
            <div class="fq-msg fq-a">
              <span class="fq-typing" aria-hidden="true"><i></i><i></i><i></i></span>
              <p class="fq-copy">{f.answer}</p>
            </div>
          </div>
        </li>
      {/each}
    </ol>

    {#if more.length}
      <div class="fq__more">
        <h3 class="fq__more-title">Altre domande</h3>
        {#each more as f}
          <details class="fq__details">
            <summary>{f.question}</summary>
            <p>{f.answer}</p>
          </details>
        {/each}
      </div>
    {/if}
  </div>
</section>

<style>
  .fq {
    background: var(--bg-primary);
    padding: clamp(4rem, 9vw, 8rem) 0;
    overflow: hidden;
  }
  .fq__head {
    display: grid;
    gap: var(--space-sm);
    margin-bottom: clamp(2rem, 5vw, 4rem);
  }
  .fq__title {
    font-size: clamp(2.25rem, 5.6vw, 5.5rem);
    font-weight: 700;
    line-height: 1;
    letter-spacing: -0.03em;
    color: var(--text-primary);
    max-width: 18ch;
  }

  .fq__list {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: clamp(2rem, 4vw, 3rem);
  }
  .fq__item {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
  .fq-row {
    display: flex;
  }
  .fq-row--q {
    justify-content: flex-start;
  }
  .fq-row--a {
    justify-content: flex-end;
  }
  .fq-msg {
    position: relative;
    max-width: min(46rem, 88%);
    padding: 1.25rem 1.75rem;
    border-radius: 2rem;
    overflow: hidden;
  }
  .fq-q {
    background: var(--text-primary);
    color: var(--bg-primary);
  }
  .fq-a {
    background: var(--brand-pink-deep);
    color: #fff;
  }
  .fq-copy {
    margin: 0;
    font-size: clamp(1rem, 0.9rem + 0.4vw, 1.1875rem);
    font-weight: 600;
    line-height: 1.4;
  }
  .fq-a .fq-copy {
    font-weight: 500;
  }

  /* I tre puntini nell'angolo: il puntino della bolla chiusa (64 x 64). */
  .fq-typing {
    position: absolute;
    top: 0;
    width: 64px;
    height: 64px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.35rem;
    pointer-events: none;
  }
  .fq-q .fq-typing {
    left: 0;
  }
  .fq-a .fq-typing {
    right: 0;
  }
  .fq-typing i {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: currentColor;
    opacity: 0.45;
    animation: fq-blink 1.1s ease-in-out infinite;
  }
  .fq-typing i:nth-child(2) {
    animation-delay: 0.15s;
  }
  .fq-typing i:nth-child(3) {
    animation-delay: 0.3s;
  }
  @keyframes fq-blink {
    0%,
    80%,
    100% {
      opacity: 0.3;
      transform: translateY(0);
    }
    40% {
      opacity: 1;
      transform: translateY(-3px);
    }
  }
  /* Senza animazione (o prima dello script) i puntini non servono: il testo e' gia' tutto visibile.
     Li accende lo script (`autoAlpha`) solo quando chiude la bolla. */
  .fq-typing {
    visibility: hidden;
  }

  .fq__more {
    margin-top: clamp(2.5rem, 5vw, 4rem);
    border-top: 1px solid var(--border-color);
  }
  .fq__more-title {
    padding: 1.25rem 0 0.5rem;
    font-size: 0.8125rem;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--text-muted);
  }
  .fq__details {
    border-bottom: 1px solid var(--border-color);
  }
  .fq__details summary {
    list-style: none;
    cursor: pointer;
    min-height: 44px;
    padding: 0.875rem 0;
    font-size: 1.0625rem;
    font-weight: 600;
    color: var(--text-primary);
  }
  .fq__details summary::-webkit-details-marker {
    display: none;
  }
  .fq__details summary:focus-visible {
    outline: 2px solid var(--focus-ring);
    outline-offset: 2px;
  }
  .fq__details p {
    margin: 0 0 1rem;
    max-width: 62ch;
    font-size: 0.9375rem;
    line-height: 1.55;
    color: var(--text-secondary);
  }
</style>
