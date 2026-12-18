<script lang="ts">
  /**
   * Fondatori interattivi. Idea ispirata a una sezione "team" con anteprime che si allargano
   * e un nome monumentale che cambia: qui riscritta da zero per Righello.
   * - Il contenuto (foto, nome, ruolo) e' sempre nell'HTML: senza JS e' un elenco leggibile.
   * - Mouse: l'hover sulla foto la allarga e cambia il nome. Tastiera: il focus fa lo stesso.
   * - Tocco: un tocco apre, un secondo tocco o un tocco altrove chiude. Lo scorrimento non e' toccato.
   * - Movimento ridotto: nessuna animazione, solo lo stato finale (via CSS).
   */
  import { onMount, tick } from 'svelte';
  import type { TeamMember } from '$lib/data/team';

  export let members: TeamMember[];
  /** Testo dello stato a riposo, mostrato nel nome monumentale. */
  export let idleLabel = 'Fondatori';

  let root: HTMLElement;
  let stage: HTMLElement;
  let active = -1;
  let animate = false;
  let gsapLib: typeof import('gsap').gsap | null = null;
  let lastPointer = 'mouse';

  const firstName = (full: string) => full.split(' ')[0];
  const pad = (n: number) => String(n + 1).padStart(2, '0');

  /** Righe del palco: 0 = stato a riposo, 1..n = persone. */
  $: lines = [idleLabel, ...members.map((m) => firstName(m.name))];
  $: longest = lines.reduce((a, b) => (b.length > a.length ? b : a), '');

  function letters(line: number): Element[] {
    return Array.from(stage?.querySelectorAll('[data-line="' + line + '"] .ch') ?? []);
  }

  function show(next: number) {
    if (next === active) return;
    const prev = active;
    active = next;
    if (!animate || !gsapLib || !stage || !root) return;
    const g = gsapLib;
    const ease = 'power4.out';
    const stagger = { each: 0.025, from: 'center' as const };
    g.to(letters(prev + 1), { yPercent: -110, duration: 0.5, ease, stagger, overwrite: true });
    g.fromTo(letters(next + 1), { yPercent: 110 }, { yPercent: 0, duration: 0.7, ease, stagger, overwrite: true });
    const items = root.querySelectorAll<HTMLElement>('[data-item]');
    g.to(items, { flexGrow: (i: number) => (i === next ? 1.7 : 1), duration: 0.5, ease, overwrite: 'auto' });
  }

  function onEnter(e: PointerEvent, i: number) {
    if (e.pointerType === 'mouse') show(i);
  }
  function onLeaveRoot(e: PointerEvent) {
    if (e.pointerType === 'mouse') show(-1);
  }
  function onFocus(e: FocusEvent, i: number) {
    if ((e.currentTarget as HTMLElement).matches(':focus-visible')) show(i);
  }
  function onBlur(i: number) {
    if (active === i && lastPointer === 'key') show(-1);
  }
  function onClick(e: MouseEvent, i: number) {
    if (e.detail === 0) {
      // tastiera (Invio / Spazio): apre senza richiudere subito
      lastPointer = 'key';
      show(i);
    } else if (lastPointer !== 'mouse') {
      show(active === i ? -1 : i);
    }
  }

  onMount(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let cancelled = false;
    const outside = (e: PointerEvent) => {
      if (active !== -1 && !root.contains(e.target as Node)) show(-1);
    };
    const track = (e: PointerEvent) => (lastPointer = e.pointerType || 'mouse');
    const esc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') show(-1);
    };
    window.addEventListener('pointerdown', outside, { passive: true });
    root.addEventListener('pointerdown', track, { passive: true });
    window.addEventListener('keydown', esc);

    if (!reduce.matches) {
      import('$lib/utils/gsap').then(async ({ gsap }) => {
        if (cancelled) return;
        gsapLib = gsap;
        // prima via il transform CSS, poi lo stato di partenza lo scrive solo gsap
        animate = true;
        await tick();
        gsap.set(letters(0), { yPercent: active === -1 ? 0 : -110 });
        members.forEach((_, i) => gsap.set(letters(i + 1), { yPercent: active === i ? 0 : 110 }));
      });
    }
    return () => {
      cancelled = true;
      window.removeEventListener('pointerdown', outside);
      root.removeEventListener('pointerdown', track);
      window.removeEventListener('keydown', esc);
      if (gsapLib && root) {
        gsapLib.killTweensOf(root.querySelectorAll('[data-item]'));
        gsapLib.killTweensOf(stage?.querySelectorAll('.ch') ?? []);
      }
    };
  });
</script>

<div class="th" class:has-active={active !== -1} class:is-animated={animate} bind:this={root} on:pointerleave={onLeaveRoot} role="group" aria-label="I fondatori">
  <div class="th__stage" bind:this={stage} aria-hidden="true">
    {#each lines as text, line}
      <p class="th__line" class:is-on={active + 1 === line} data-line={line}>
        {#each [...text] as c}<span class="ch">{c === ' ' ? ' ' : c}</span>{/each}
      </p>
    {/each}
    <span class="th__sizer">{longest}</span>
  </div>

  <ul class="th__list">
    {#each members as m, i}
      <li class="th__item" class:is-on={active === i} data-item>
        <button
          type="button"
          class="th__photo"
          aria-pressed={active === i}
          aria-label={m.name + ', ' + m.role}
          on:pointerenter={(e) => onEnter(e, i)}
          on:focus={(e) => onFocus(e, i)}
          on:blur={() => onBlur(i)}
          on:click={(e) => onClick(e, i)}
        >
          <img src={m.image} alt="" width="480" height="480" loading="lazy" decoding="async" style="object-position: {m.pos}" />
        </button>
        <span class="th__idx" aria-hidden="true">{pad(i)}</span>
        <p class="th__name">{m.name}</p>
        <p class="th__role">{m.role}</p>
      </li>
    {/each}
  </ul>
</div>

<style>
  .th { margin-top: 2rem; }

  /* Palco: il nome monumentale. Riserva l'altezza, nessun salto di impaginazione. */
  .th__stage {
    position: relative;
    overflow: hidden;
    margin-bottom: clamp(1.2rem, 3vw, 2rem);
    padding-bottom: 0.08em;
    font-family: var(--font-label);
    font-size: clamp(2.6rem, 13vw, 10.5rem);
    font-weight: 800;
    line-height: 0.95;
    letter-spacing: -0.035em;
    text-transform: uppercase;
    user-select: none;
  }
  .th__sizer { visibility: hidden; display: block; white-space: nowrap; }
  .th__line { position: absolute; inset: 0 0 auto 0; margin: 0; font: inherit; letter-spacing: inherit; line-height: inherit; text-transform: inherit; white-space: nowrap; color: var(--text-primary); }
  .th__line:not([data-line='0']) { color: var(--brand-pink-ink); }
  .ch { display: inline-block; transform: translateY(110%); }
  .th__line.is-on .ch { transform: translateY(0); }
  .th.is-animated .ch { transform: none; }

  .th__list {
    display: flex;
    gap: clamp(0.5rem, 2vw, 1.5rem);
    list-style: none;
    margin: 0;
    padding: 0.8rem 0 0;
    /* scala a tacche: piccola ogni 8 px, lunga ogni 48 */
    background:
      repeating-linear-gradient(90deg, var(--border-color) 0 1px, transparent 1px 48px) top / 100% 10px no-repeat,
      repeating-linear-gradient(90deg, var(--border-color) 0 1px, transparent 1px 8px) top / 100% 5px no-repeat;
  }
  .th__item { flex: 1 1 0; min-width: 0; padding-top: 1rem; }
  .th__item.is-on { flex-grow: 1.7; }

  .th__photo {
    display: block;
    width: 100%;
    height: clamp(11rem, 30vw, 24rem);
    padding: 0;
    border: 0;
    border-radius: 999px 999px 0.9rem 0.9rem;
    overflow: hidden;
    background: var(--bg-tertiary);
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
    transition: opacity 0.3s, filter 0.3s;
  }
  .th__photo img { display: block; width: 100%; height: 100%; object-fit: cover; }
  .th__photo:focus-visible { outline: 2px solid var(--gradient-start); outline-offset: 3px; }

  /* gli altri si attenuano: solo la foto, il testo resta a contrasto pieno */
  .has-active .th__item:not(.is-on) .th__photo { opacity: 0.45; filter: grayscale(1); }

  .th__idx { display: block; margin-top: 0.8rem; font-size: 0.8rem; font-weight: 500; letter-spacing: 0.08em; font-variant-numeric: tabular-nums; color: var(--brand-pink-ink); }
  .th__name { margin: 0.2rem 0 0; font-weight: 700; font-size: clamp(0.9rem, 0.8rem + 0.5vw, 1.1rem); line-height: 1.25; overflow-wrap: anywhere; }
  .th__role { margin: 0.15rem 0 0; color: var(--text-secondary); font-size: clamp(0.8rem, 0.75rem + 0.3vw, 0.93rem); line-height: 1.35; overflow-wrap: anywhere; }

  /* Senza gsap (SSR, prima del caricamento) le transizioni CSS danno lo stesso stato finale. */
  @media (prefers-reduced-motion: no-preference) {
    .th:not(.is-animated) .ch { transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1); }
    .th:not(.is-animated) .th__item { transition: flex-grow 0.4s cubic-bezier(0.16, 1, 0.3, 1); }
  }
  @media (prefers-reduced-motion: reduce) {
    .th__photo { transition: none; }
  }
  @media (max-width: 400px) {
    .th__photo { border-radius: 999px 999px 0.6rem 0.6rem; }
  }
</style>
