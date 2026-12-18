<script lang="ts">
  /**
   * Effetti a scorrimento della hero su telefono (< 768 px, dove i capitoli a scorrimento della versione larga non ci sono).
   * Scrive UNA variabile CSS, `--hs` (0 = hero ferma in cima, 1 = quasi uscita), sull'elemento della hero; le regole che la
   * usano stanno in AppleScrolly.svelte (testo che sale e si dissolve, anelli dietro il telefono che si allargano).
   *
   * Scelte (Deciso): il progresso si legge dal rettangolo vero della hero a ogni fotogramma, solo mentre e' in vista
   * (stesso schema di manifesto e infografica); niente trigger misurati una volta, niente `pin`, nessun elemento che
   * prenda il dito; il telefono (e il suo video) non viene mai trasformato da qui; movimento ridotto = nessun effetto.
   */
  import { onMount } from 'svelte';

  export let target: HTMLElement | undefined = undefined;

  onMount(() => {
    if (!target) return;
    const el = target;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const narrow = window.matchMedia('(max-width: 767px)');
    let visible = false;
    let raf = 0;
    let last = -1;

    const frame = () => {
      raf = 0;
      if (!visible) return;
      if (narrow.matches) {
        const r = el.getBoundingClientRect();
        const hs = Math.min(1, Math.max(0, -r.top / (r.height * 0.55)));
        if (Math.abs(hs - last) > 0.002) {
          last = hs;
          el.style.setProperty('--hs', hs.toFixed(3));
        }
      } else if (last !== 0) {
        last = 0;
        el.style.removeProperty('--hs');
      }
      raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(frame);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      el.style.removeProperty('--hs');
    };
  });
</script>
