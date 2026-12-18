<script lang="ts">
  /**
   * La «finestra»: subito dopo l'apertura, uno schermo si allarga mentre si scorre e il video del telefono
   * riempie la pagina, con tre battute che si danno il cambio. Idea dalla sorgente Codegrid «this hero scroll
   * animation feels like looking through a window» (id 1464857838978469948, JeskoJets): una scena fissa in cui
   * la finestra cresce e rivela cio' che c'e' dietro.
   *
   * Adattamenti (Deciso):
   *  - al posto di scala e `pin` di GSAP, un `clip-path: inset()` che si apre e una scena `position: sticky`:
   *    il video non viene mai scalato (nessun livello da ricomporre) e lo scorrimento resta libero sul telefono;
   *  - il progresso si legge dal rettangolo vero della sezione a ogni fotogramma, solo mentre e' in vista
   *    (come manifesto e infografica): nessun trigger misurato una volta, quindi nessun salto se la pagina sopra
   *    cambia altezza mentre carica;
   *  - il video parte solo quando la sezione e' vicina (nessun peso in piu' per chi non scorre) e, se il
   *    browser rifiuta l'avvio, resta il fotogramma di copertina;
   *  - nessuna cifra e nessun esito: le tre battute raccontano il metodo (regola di `claims.test.ts`);
   *  - movimento ridotto: scena aperta, ferma, con le tre battute una sotto l'altra.
   */
  import { onMount } from 'svelte';
  import { videoWidth } from '$lib/utils/video-url';

  export let videoSrc: string | undefined = undefined;
  export let poster: string | undefined = undefined;

  const beats = [
    { n: '01', t: 'Prima ti fanno fermare.', d: 'Contenuti e video fatti per essere guardati fino in fondo.' },
    { n: '02', t: 'Poi ti fanno credere.', d: 'Un sito veloce, prove vere e la verità anche quando i dati non arrivano.' },
    { n: '03', t: 'Alla fine ti scrivono.', d: 'Una richiesta a un tocco, e da dove arriva lo sappiamo.' },
  ];

  let root: HTMLElement;
  let video: HTMLVideoElement;
  let open = 0; // 0 = finestra piccola, 1 = tutto schermo
  let beat = 0;
  let near = false;

  const ease = (t: number) => 1 - Math.pow(1 - t, 3);

  onMount(() => {
    // senza video la sezione non viene disegnata: `root` non esiste e non c'e' niente da osservare
    if (!root) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      open = 1;
      near = true;
      return;
    }
    let visible = false;
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (visible && !raf) raf = requestAnimationFrame(loop);
      },
      { rootMargin: '60% 0px' }
    );
    io.observe(root);

    // Il video si scarica solo quando chi visita ha cominciato a scorrere e la sezione e' a meno di ~1,6 schermi.
    // (Non basta «e' vicina»: prima che la hero fissa abbia preso la sua altezza, la sezione sembra appena sotto il primo
    // schermo e il file da qualche MB partiva insieme al caricamento della pagina.)
    const checkNear = () => {
      if (near) return;
      if (window.scrollY > 150 && root.getBoundingClientRect().top < window.innerHeight * 1.6) {
        near = true;
        window.removeEventListener('scroll', checkNear);
      }
    };
    window.addEventListener('scroll', checkNear, { passive: true });

    const loop = () => {
      raf = 0;
      if (!visible) return;
      const r = root.getBoundingClientRect();
      const max = r.height - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, -r.top / max)) : 0;
      // 0-0.4 la finestra si apre; poi le tre battute (0.3-1)
      const o = ease(Math.min(1, p / 0.4));
      if (Math.abs(o - open) > 0.0005) open = o;
      const b = p < 0.42 ? 0 : p < 0.72 ? 1 : 2;
      if (b !== beat) beat = b;
      raf = requestAnimationFrame(loop);
    };
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', checkNear);
      cancelAnimationFrame(raf);
    };
  });

  // il video si carica e parte solo quando la sezione e' vicina
  $: if (near && video && videoSrc && !video.src) {
    // sul telefono basta il file della hero (e' gia' in cache: nessun byte in piu'); da 900 px serve piu' risoluzione
    video.src = (window.matchMedia('(min-width: 900px)').matches ? videoWidth(videoSrc, 1080) : videoSrc) ?? videoSrc;
    video.play().catch(() => {});
  }
</script>

{#if videoSrc}
  <section class="hw" bind:this={root} aria-label="Come lavoriamo, in tre battute" style="--o:{open}">
    <div class="hw__stage">
      <div class="hw__frame">
        <!-- svelte-ignore a11y-media-has-caption -->
        <video bind:this={video} class="hw__video" muted loop playsinline preload="none" poster={poster} aria-hidden="true"></video>
        <div class="hw__scrim" aria-hidden="true"></div>
      </div>

      <p class="rl-index hw__count" aria-hidden="true">{beats[beat].n} / 03</p>

      <div class="hw__beats">
        {#each beats as b, i}
          <div class="hw__beat" class:is-on={beat === i} aria-hidden={beat !== i}>
            <h2 class="hw__t">{b.t}</h2>
            <p class="hw__d">{b.d}</p>
          </div>
        {/each}
      </div>
    </div>
  </section>
{/if}

<style>
  .hw {
    position: relative;
    height: 320svh;
    background: var(--bg-primary);
  }
  .hw__stage {
    position: sticky;
    top: 0;
    height: 100svh;
    overflow: hidden;
    display: grid;
    place-items: center;
  }
  /* la finestra: da riquadro centrale a tutto schermo. Solo clip-path: il video non si scala mai */
  .hw__frame {
    position: absolute;
    inset: 0;
    clip-path: inset(
      calc((1 - var(--o)) * 24svh)
      calc((1 - var(--o)) * 30vw)
      calc((1 - var(--o)) * 24svh)
      calc((1 - var(--o)) * 30vw)
      round calc((1 - var(--o)) * 2rem)
    );
    background: #000;
  }
  .hw__video {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: calc(0.55 + var(--o) * 0.45);
  }
  .hw__scrim {
    position: absolute;
    inset: 0;
    background: linear-gradient(to bottom, rgba(5, 5, 5, 0.88), rgba(5, 5, 5, 0.45) 45%, rgba(5, 5, 5, 0.2) 70%, rgba(5, 5, 5, 0.45));
  }

  .hw__count {
    position: absolute;
    top: clamp(5.5rem, 9vw, 7rem);
    left: var(--container-padding);
    z-index: 2;
  }
  .hw__beats {
    position: absolute;
    left: var(--container-padding);
    right: var(--container-padding);
    /* in alto: i sottotitoli dentro il video stanno nella meta' bassa e si leggerebbero sopra le nostre parole */
    top: clamp(8.5rem, 19vh, 12rem);
    z-index: 2;
    max-width: var(--container-max);
    margin: 0 auto;
    display: grid;
  }
  .hw__beat {
    grid-area: 1 / 1;
    opacity: 0;
    transform: translateY(24px);
    transition: opacity 0.55s ease, transform 0.7s cubic-bezier(0.2, 0.8, 0.2, 1);
    pointer-events: none;
  }
  .hw__beat.is-on {
    opacity: 1;
    transform: none;
  }
  .hw__t {
    margin: 0 0 0.9rem;
    font-weight: 800;
    font-size: clamp(2.4rem, 7vw, 7rem);
    line-height: 0.98;
    letter-spacing: -0.032em;
    color: #fff;
    text-wrap: balance;
  }
  .hw__d {
    margin: 0;
    max-width: 34rem;
    font-size: clamp(1rem, 1.4vw, 1.3rem);
    line-height: 1.5;
    color: rgba(255, 255, 255, 0.82);
  }

  @media (max-width: 700px) {
    .hw__frame {
      clip-path: inset(
        calc((1 - var(--o)) * 20svh)
        calc((1 - var(--o)) * 14vw)
        calc((1 - var(--o)) * 20svh)
        calc((1 - var(--o)) * 14vw)
        round calc((1 - var(--o)) * 1.5rem)
      );
    }
  }

  /* Movimento ridotto: scena aperta e ferma, le tre battute una sotto l'altra */
  @media (prefers-reduced-motion: reduce) {
    .hw {
      height: auto;
    }
    .hw__stage {
      position: relative;
      height: auto;
      min-height: 100svh;
      padding: 7rem 0 4rem;
      place-items: end start;
    }
    .hw__frame {
      clip-path: none;
    }
    .hw__count {
      display: none;
    }
    .hw__beats {
      position: relative;
      inset: auto;
      gap: 2rem;
    }
    .hw__beat {
      grid-area: auto;
      opacity: 1;
      transform: none;
    }
  }
</style>
