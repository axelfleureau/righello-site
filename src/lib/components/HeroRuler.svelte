<script lang="ts">
  /**
   * Hero su telefono: il righello dei servizi. Una scala a tacche si trascina con il dito (o si tocca una voce)
   * e le tacche vicine al cursore si alzano come sotto una lente; sotto, il capitolo cambia con una parola che sale.
   * Sul telefono la hero non ha i capitoli a scorrimento della versione larga: questo li porta, senza prendere
   * lo scorrimento (la scala dice `touch-action: pan-y`: il gesto verticale resta della pagina).
   *
   * Scelte (Deciso):
   *  - il tema e' la marca: un righello che si legge con il dito. Nessuna icona, nessuna emoji;
   *  - a scorrimento: mentre la scala attraversa lo schermo il marcatore scivola da 01 a 03; il dito comanda per 4 s;
   *  - niente libreria: pointer events, CSS e un solo timer; pulizia completa a fine vita;
   *  - movimento ridotto: nessun avanzamento automatico, nessuna animazione, restano le voci da toccare;
   *  - SSR: gia' nell'HTML del server il primo capitolo, leggibile senza JS;
   *  - i testi sono quelli dei capitoli della hero larga (nessun testo nuovo, nessun numero).
   */
  import { onMount } from 'svelte';

  export let items: { step: string; title: string; description: string }[] = [];

  let root: HTMLElement;
  let track: HTMLElement;
  let active = 0;
  let dragging = false;
  let pos = 0; // 0..1 lungo la scala, solo mentre si trascina
  let lastTouch = 0;
  let visible = false;
  let reduce = false;
  let follow = false; // la scala segue lo scorrimento (finche' il dito non la prende)

  const TICKS = 49;
  $: n = Math.max(1, items.length);
  $: marker = dragging || follow ? pos : (active + 0.5) / n;
  // altezza di ogni tacca: sale con la vicinanza al marcatore (effetto lente)
  $: ticks = Array.from({ length: TICKS }, (_, i) => {
    const x = i / (TICKS - 1);
    const near = Math.max(0, 1 - Math.abs(x - marker) / 0.16);
    const major = i % 8 === 0;
    return { h: (major ? 16 : 9) + near * 26, o: 0.28 + near * 0.62, hot: near > 0.55 };
  });

  function toRatio(clientX: number) {
    const r = track.getBoundingClientRect();
    return Math.min(1, Math.max(0, (clientX - r.left) / r.width));
  }
  function down(e: PointerEvent) {
    dragging = true;
    track.setPointerCapture(e.pointerId);
    lastTouch = Date.now();
    move(e);
  }
  function move(e: PointerEvent) {
    if (!dragging) return;
    const t = toRatio(e.clientX);
    pos = t;
    const i = Math.min(n - 1, Math.floor(t * n));
    if (i !== active) active = i;
    lastTouch = Date.now();
  }
  function up() {
    dragging = false;
    lastTouch = Date.now();
    follow = false;
  }
  function pick(i: number) {
    active = i;
    pos = (i + 0.5) / n;
    follow = false;
    lastTouch = Date.now();
  }

  onMount(() => {
    reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (visible && !raf && !reduce) raf = requestAnimationFrame(loop);
      },
      { threshold: 0.05 }
    );
    io.observe(root);

    // Effetto a scorrimento: il marcatore scivola da 01 a 03 mentre il blocco e' tutto in vista, e il capitolo cambia con lui. Se il dito la prende, comanda lui per 4 s; poi riprende lo scorrimento.
    const loop = () => {
      raf = 0;
      if (!visible) return;
      if (!dragging && Date.now() - lastTouch > 4000) {
        const r = root.getBoundingClientRect();
        const vh = window.innerHeight;
        // parte da 01 e resta li' finche' TUTTO il blocco (scala + capitolo) non e' in vista; arriva a 03 quando la cima del
        // blocco sta per uscire. Cosi' il capitolo cambia solo mentre si legge, mai fuori schermo.
        const run = Math.max(120, vh * 0.95 - r.height);
        const t = Math.min(1, Math.max(0, (vh * 0.9 - r.bottom) / run));
        follow = true;
        // i capitoli non durano uguale: il primo (quello che si legge all'arrivo) resta di piu'. Punti di cambio sul percorso:
        // 02 a 45 %, 03 a 82 %. Il marcatore resta sempre dentro il tratto del capitolo attivo: scala e testo non si contraddicono.
        const breaks = n === 3 ? [0, 0.45, 0.82, 1] : Array.from({ length: n + 1 }, (_, k) => k / n);
        let k = 0;
        while (k < n - 1 && t >= breaks[k + 1]) k++;
        const local = Math.min(1, Math.max(0, (t - breaks[k]) / (breaks[k + 1] - breaks[k])));
        pos = Math.min(0.999, Math.max(0.001, (k + 0.08 + local * 0.84) / n));
        if (k !== active) active = k;
      } else {
        follow = false;
      }
      raf = requestAnimationFrame(loop);
    };
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  });
</script>

{#if items.length}
  <div class="hr" bind:this={root} aria-label="Cosa costruiamo">
    <div class="hr__head">
      <span class="rl-index">Cosa costruiamo</span>
      <span class="rl-index hr__count" aria-hidden="true">{String(active + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}</span>
    </div>

    <!-- la scala: si trascina in orizzontale; il gesto verticale e' della pagina -->
    <div
      class="hr__track"
      class:is-drag={dragging}
      bind:this={track}
      role="presentation"
      on:pointerdown={down}
      on:pointermove={move}
      on:pointerup={up}
      on:pointercancel={up}
    >
      <div class="hr__ticks" aria-hidden="true">
        {#each ticks as t}
          <i class:hot={t.hot} style="height:{t.h}px; opacity:{t.o}"></i>
        {/each}
      </div>
      <i class="hr__marker" aria-hidden="true" style="left:{marker * 100}%"></i>
    </div>

    <div class="hr__stops" role="tablist" aria-label="Cosa costruiamo">
      {#each items as it, i}
        <button type="button" role="tab" class="hr__stop" class:is-on={active === i} aria-selected={active === i} on:click={() => pick(i)}>
          <span class="hr__n">{it.step}</span>
        </button>
      {/each}
    </div>

    {#key active}
      <div class="hr__cap" role="tabpanel">
        <h3 class="hr__t">{items[active].title}</h3>
        <p class="hr__d">{items[active].description}</p>
      </div>
    {/key}
  </div>
{/if}

<style>
  .hr {
    display: none;
    width: 100%;
    max-width: 30rem;
    margin: 0 auto;
    padding: 0 0.25rem;
    text-align: left;
    position: relative;
    z-index: 6;
    /* il contenitore della hero ha `pointer-events: none` (per non coprire lo scorrimento): qui serve il tocco */
    pointer-events: auto;
  }
  /* solo telefono: da 768 px la hero ha i suoi capitoli a scorrimento */
  @media (max-width: 767px) {
    .hr { display: block; }
  }
  .hr__head {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    margin-bottom: 0.6rem;
  }
  .hr__count { font-variant-numeric: tabular-nums; }

  .hr__track {
    position: relative;
    height: 3.25rem;
    touch-action: pan-y; /* il dito in verticale scorre la pagina, in orizzontale muove la scala */
    cursor: grab;
    user-select: none;
    -webkit-user-select: none;
  }
  .hr__track.is-drag { cursor: grabbing; }
  .hr__ticks {
    position: absolute;
    inset: 0 0.2rem;
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    pointer-events: none;
  }
  .hr__ticks i {
    display: block;
    width: 1px;
    background: var(--text-primary);
    transition: height 0.18s ease-out, opacity 0.18s ease-out;
  }
  .hr__ticks i.hot { background: var(--brand-pink-ink, #d6487e); width: 2px; }
  .hr__marker {
    position: absolute;
    bottom: 0;
    width: 2px;
    height: 100%;
    margin-left: -1px;
    background: var(--brand-pink, #d6487e);
    border-radius: 2px;
    box-shadow: 0 0 14px color-mix(in srgb, var(--brand-pink, #d6487e) 70%, transparent);
    transition: left 0.38s cubic-bezier(0.2, 0.9, 0.2, 1);
    pointer-events: none;
  }
  .is-drag .hr__marker { transition: none; }
  .hr__marker::before {
    content: '';
    position: absolute;
    top: -3px;
    left: 50%;
    width: 0.7rem;
    height: 0.7rem;
    margin-left: -0.35rem;
    border-radius: 50%;
    background: var(--brand-pink, #d6487e);
  }

  .hr__stops {
    display: grid;
    grid-template-columns: repeat(var(--n, 3), 1fr);
    margin-top: 0.15rem;
  }
  .hr__stops { grid-auto-flow: column; grid-auto-columns: 1fr; }
  .hr__stop {
    min-height: 2.75rem; /* bersaglio al tocco */
    background: none;
    border: 0;
    padding: 0;
    color: var(--text-muted, rgba(255, 255, 255, 0.5));
    font: 700 0.95rem/1 var(--font-label, inherit);
    letter-spacing: 0.12em;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
    transition: color 0.25s ease;
  }
  .hr__stop.is-on { color: var(--brand-pink-ink, #d6487e); }
  .hr__n { font-variant-numeric: tabular-nums; }

  .hr__cap {
    margin-top: 0.4rem;
    min-height: 8.5rem; /* il testo cambia senza far saltare quello che sta sotto */
    animation: hr-rise 0.55s cubic-bezier(0.2, 0.8, 0.2, 1) backwards;
  }
  .hr__t {
    margin: 0 0 0.45rem;
    font-weight: 800;
    font-size: clamp(1.5rem, 7vw, 2rem);
    line-height: 1.05;
    letter-spacing: -0.025em;
    color: var(--text-primary);
  }
  .hr__d {
    margin: 0;
    font-size: 0.98rem;
    line-height: 1.5;
    color: var(--text-secondary);
  }
  @keyframes hr-rise { from { opacity: 0; transform: translateY(14px); } }

  @media (prefers-reduced-motion: reduce) {
    .hr__cap { animation: none; }
    .hr__marker, .hr__ticks i, .hr__stop { transition: none; }
  }
</style>
