<script lang="ts">
  /**
   * L'infografica «dal clic alla richiesta»: il percorso che facciamo costruire a chi ci cerca, come una riga
   * di righello che si traccia mentre si scorre e accende cinque tappe una dopo l'altra.
   *
   * Scelte (Deciso):
   *  - il progresso si legge dal rettangolo vero della sezione a ogni fotogramma, solo mentre e' in vista
   *    (stesso schema del manifesto): nessun trigger misurato una volta;
   *  - nessun numero: le tappe sono il metodo (regola di `claims.test.ts`: si promette un metodo, non un esito);
   *  - orizzontale da 900 px, verticale sotto; movimento ridotto = tutte le tappe accese e ferme.
   */
  import { onMount } from 'svelte';

  const stages = [
    { t: 'Ti trovano', d: 'Contenuti e annunci per chi sta già cercando quello che fai.' },
    { t: 'Ti credono', d: 'Foto, video e prove vere: un sito che si apre in fretta e dice la verità.' },
    { t: 'Ti scrivono', d: 'Una richiesta a un tocco, e da dove arriva lo sappiamo.' },
    { t: 'Ne parliamo', d: 'Una prima chiamata gratuita, per capire da dove partire.' },
    { t: 'Si parte', d: 'Una proposta scritta, un piano, e un report che torna ogni mese.' },
  ];

  let root: HTMLElement;
  let progress = 0;

  onMount(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      progress = 1;
      return;
    }
    let visible = false;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(loop);
    }, { rootMargin: '20% 0px' });
    io.observe(root);

    const loop = () => {
      raf = 0;
      if (!visible) return;
      const r = root.getBoundingClientRect();
      const vh = window.innerHeight;
      // da quando la sezione entra al 85 % dello schermo a quando il suo centro e' al 35 %
      const start = vh * 0.85;
      const end = vh * 0.35;
      const center = r.top + r.height / 2;
      const p = Math.min(1, Math.max(0, (start - center) / (start - end)));
      if (Math.abs(p - progress) > 0.0005) progress = p;
      raf = requestAnimationFrame(loop);
    };
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  });
</script>

<section class="fl" bind:this={root} aria-labelledby="fl-titolo" style="--p:{progress}">
  <div class="section-container">
    <p class="rl-index">Il percorso</p>
    <h2 id="fl-titolo" class="fl__title">Dal clic alla richiesta,<br /><span class="gradient-text">un passo alla volta.</span></h2>

    <ol class="fl__list">
      <li class="fl__track" aria-hidden="true"><i class="fl__fill"></i></li>
      {#each stages as s, i}
        <li class="fl__stage" class:is-on={progress >= (i + 0.35) / stages.length} style="--i:{i}">
          <span class="fl__dot" aria-hidden="true"></span>
          <span class="rl-index fl__n">{String(i + 1).padStart(2, '0')}</span>
          <h3 class="fl__h">{s.t}</h3>
          <p class="fl__d">{s.d}</p>
        </li>
      {/each}
    </ol>
  </div>
</section>

<style>
  .fl { padding: clamp(4.5rem, 10vw, 8rem) 0; }
  .fl__title {
    margin: 0.6rem 0 clamp(2.4rem, 5vw, 4rem);
    font-weight: 700;
    font-size: clamp(2.1rem, 5.2vw, 4.6rem);
    line-height: 1;
    letter-spacing: -0.028em;
    text-wrap: balance;
  }
  .fl__list { position: relative; list-style: none; margin: 0; padding: 0; display: grid; gap: 1.6rem; }

  /* riga: scala a tacche sotto, riempimento in rosa sopra */
  .fl__track { position: absolute; background: var(--border-subtle, rgba(255, 255, 255, 0.14)); pointer-events: none; }
  .fl__fill { position: absolute; inset: 0; background: var(--brand-pink, #d6487e); transform-origin: 0 0; }

  .fl__stage { position: relative; display: grid; align-content: start; gap: 0.35rem; opacity: 0.42; transition: opacity 0.4s ease; }
  .fl__stage.is-on { opacity: 1; }
  .fl__dot {
    position: absolute;
    width: 0.8rem; height: 0.8rem; border-radius: 50%;
    background: var(--bg-primary, #050505);
    border: 2px solid var(--border-subtle, rgba(255, 255, 255, 0.3));
    transition: background 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease;
  }
  .is-on .fl__dot { background: var(--brand-pink, #d6487e); border-color: var(--brand-pink, #d6487e); box-shadow: 0 0 0 6px color-mix(in srgb, var(--brand-pink, #d6487e) 24%, transparent); }
  .fl__n { font-size: 0.8rem; }
  .fl__h { margin: 0; font-weight: 700; font-size: clamp(1.3rem, 1.1rem + 0.8vw, 1.8rem); letter-spacing: -0.02em; line-height: 1.1; color: var(--text-primary); }
  .fl__d { margin: 0; max-width: 28ch; font-size: 1rem; line-height: 1.5; color: var(--text-secondary); text-wrap: pretty; }

  /* telefono: verticale */
  .fl__track { left: 0.38rem; top: 0.4rem; bottom: 0.4rem; width: 2px; }
  .fl__fill { transform: scaleY(var(--p)); }
  .fl__stage { padding-left: 2rem; }
  .fl__dot { left: 0; top: 0.3rem; }

  /* da 900 px: orizzontale */
  @media (min-width: 900px) {
    .fl__list { grid-template-columns: repeat(5, minmax(0, 1fr)); gap: clamp(1rem, 2vw, 2rem); }
    .fl__track { left: 0; right: 0; top: 0.4rem; bottom: auto; height: 2px; width: auto; }
    .fl__fill { transform: scaleX(var(--p)); }
    .fl__stage { padding: 2.1rem 0 0; }
    .fl__dot { left: 0; top: 0; }
  }
</style>
