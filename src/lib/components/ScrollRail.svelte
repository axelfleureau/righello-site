<script lang="ts">
  /**
   * Il righello di scorrimento: dice dove sei nella pagina con la stessa scala a tacche del marchio.
   *  - desktop largo (>= 1280 px): scala verticale sul bordo destro, un segno rosa che scende;
   *  - telefono e tablet: filo rosa sottile in cima, che si riempie.
   * Un solo lavoro per fotogramma (una variabile CSS `--p`), nessun layout, nessun listener non passivo.
   * E' decorativo (`aria-hidden`): non toglie ne' aggiunge informazione.
   */
  import { onMount } from 'svelte';

  let el: HTMLElement;

  onMount(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      el.style.setProperty('--p', p.toFixed(4));
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (raf) cancelAnimationFrame(raf);
    };
  });
</script>

<div class="rail" bind:this={el} aria-hidden="true">
  <span class="rail__fill"></span>
  <span class="rail__scale"></span>
  <span class="rail__mark"></span>
</div>

<style>
  .rail {
    --p: 0;
    position: fixed;
    z-index: 40;
    pointer-events: none;
  }

  /* Telefono e tablet: filo in cima. */
  .rail {
    inset: 0 0 auto 0;
    height: 2px;
  }
  .rail__fill {
    display: block;
    height: 100%;
    width: 100%;
    background: var(--brand-pink);
    transform: scaleX(var(--p));
    transform-origin: 0 50%;
  }
  .rail__scale,
  .rail__mark {
    display: none;
  }

  /* Desktop largo: scala sul bordo destro, fuori dalla colonna dei contenuti. */
  @media (min-width: 1280px) {
    .rail {
      inset: 50% 14px auto auto;
      width: 22px;
      height: 280px;
      transform: translateY(-50%);
    }
    .rail__fill {
      display: none;
    }
    .rail__scale {
      display: block;
      position: absolute;
      inset: 0;
      background:
        repeating-linear-gradient(180deg, var(--rl-tick-major) 0 1px, transparent 1px 40px) right / 18px 100% no-repeat,
        repeating-linear-gradient(180deg, var(--rl-tick) 0 1px, transparent 1px 8px) right / 9px 100% no-repeat;
    }
    .rail__mark {
      display: block;
      position: absolute;
      right: 0;
      top: calc(var(--p) * 100%);
      width: 22px;
      height: 3px;
      margin-top: -1px;
      border-radius: 2px;
      background: var(--brand-pink);
      box-shadow: 0 0 10px var(--glow-pink);
    }
  }
</style>
