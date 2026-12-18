<script lang="ts">
  /** Filo di capitolo: un tratto SVG che si disegna con lo scorrimento e porta alla sezione dopo. */
  import { onMount } from 'svelte';
  export let label = '';
  export let fromColor = 'var(--bg-primary)';
  export let toColor = 'var(--bg-secondary)';

  let root: HTMLElement;
  let path: SVGPathElement;
  let dot: SVGCircleElement;

  onMount(() => {
    if (!root || !path) return;
    const len = path.getTotalLength();
    path.style.strokeDasharray = `${len}`;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      path.style.strokeDashoffset = '0';
      return;
    }
    let raf = 0;
    let visible = false;
    let cur = 0;
    const tick = () => {
      raf = 0;
      const r = root.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 quando il filo entra dal basso, 1 quando il suo fondo arriva al 55% dello schermo
      const target = Math.min(1, Math.max(0, (vh * 0.9 - r.top) / (r.height + vh * 0.35)));
      cur += (target - cur) * 0.2;
      path.style.strokeDashoffset = `${len * (1 - cur)}`;
      const pt = path.getPointAtLength(len * cur);
      dot.setAttribute('cx', `${pt.x}`);
      dot.setAttribute('cy', `${pt.y}`);
      dot.style.opacity = cur > 0.02 && cur < 0.995 ? '1' : '0';
      if (visible && Math.abs(target - cur) > 0.002) raf = requestAnimationFrame(tick);
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) kick(); }, { rootMargin: '40% 0px' });
    io.observe(root);
    window.addEventListener('scroll', kick, { passive: true });
    window.addEventListener('resize', kick);
    kick();
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', kick);
      window.removeEventListener('resize', kick);
      if (raf) cancelAnimationFrame(raf);
    };
  });
</script>

<div class="ct" bind:this={root} style="background: linear-gradient(to bottom, {fromColor}, {toColor});" aria-hidden="true">
  <svg viewBox="0 0 200 220" preserveAspectRatio="xMidYMid meet" class="ct__svg" focusable="false">
    <path class="ct__track" d="M100 0 C100 50 40 60 40 110 S160 160 100 220" />
    <path bind:this={path} class="ct__line" d="M100 0 C100 50 40 60 40 110 S160 160 100 220" />
    <circle bind:this={dot} class="ct__dot" r="4.5" cx="100" cy="0" />
  </svg>
  {#if label}<span class="ct__label">{label}</span>{/if}
</div>

<style>
  .ct {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
    padding-top: 1.25rem;
    height: clamp(190px, 30vh, 280px);
    box-sizing: border-box;
    margin: -1px 0;
    pointer-events: none;
    overflow: clip;
  }
  .ct__svg { flex: 1 1 0; min-height: 0; width: auto; max-width: 100%; overflow: visible; }
  .ct__track, .ct__line { fill: none; stroke-linecap: round; vector-effect: non-scaling-stroke; }
  .ct__track { stroke: var(--text-muted); opacity: 0.22; stroke-width: 1; }
  .ct__line { stroke: var(--brand-pink-deep, #d6487e); stroke-width: 2; stroke-dashoffset: 0; }
  .ct__dot { fill: var(--brand-pink-deep, #d6487e); opacity: 0; transition: opacity 0.2s; }
  .ct__label {
    order: -1; white-space: nowrap;
    font-size: 0.7rem; letter-spacing: 0.22em; text-transform: uppercase; color: var(--text-muted);
  }
</style>
