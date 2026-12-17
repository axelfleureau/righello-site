<script lang="ts">
  /**
   * L'apertura di ogni pagina di servizio, di zona e dell'indice (una sola struttura: `ServicePage`).
   * Stile editoriale Righello (docs/rifacimento-2026/04-stile-editoriale-righello.md): titolo monumentale,
   * scala a tacche, UNA figura vera per tipo di pagina, e il «cosa ottieni» come elenco numerato a colonne.
   * La figura e' la stessa della copertina di condivisione della pagina (`scripts/og-cover.ts`): chi apre
   * il link trova la stessa immagine che ha visto.
   *   - servizio: la carta a colore con il numero (01-04);
   *   - zona (agenzia / software house): gli anelli con le coordinate vere del luogo;
   *   - indice: il ventaglio dei quattro servizi.
   */
  import { page } from '$app/stores';
  import ProButton from '../progetti/ProButton.svelte';
  import { PLACES, serviceMenu, type PlaceKey } from '$lib/data/site';
  import { serviceDetails } from '$lib/data/service-details';
  import type { PageModel } from './types';

  export let m: PageModel;

  const pad = (n: number) => String(n + 1).padStart(2, '0');

  $: path = $page.url.pathname;
  $: serviceIndex = serviceMenu.findIndex((x) => path === `/servizi/${x.slug}`);
  $: placeKey = (/-(pordenone|mestre)$/.exec(path)?.[1] ?? null) as PlaceKey | null;
  $: place = placeKey ? PLACES[placeKey] : null;
  $: figure = m.variant === 'indice' ? 'fan' : serviceIndex >= 0 ? 'card' : place ? 'rings' : null;

  const fan = serviceMenu.map((s, i) => {
    const d = serviceDetails.find((x) => x.slug === s.slug)!;
    return { n: pad(i), a: d.accent[0], b: d.accent[1], name: d.name };
  });
</script>

<section class="sh" aria-labelledby="titolo-pagina">
  <div class="sh__glow" aria-hidden="true"></div>

  <div class="section-container">
    <div class="rl-ruler sh__ruler" aria-hidden="true"></div>
    <nav class="sh__crumb" aria-label="Breadcrumb">
      {#each m.crumb.trail as l}<a href={l.href}>{l.label}</a><span aria-hidden="true">/</span>{/each}<span>{m.crumb.current}</span>
    </nav>

    <div class="sh__grid" class:sh__grid--fig={!!figure}>
      {#if figure}
        <div class="sh__fig sh__fig--{figure}" aria-hidden="true">
          {#if figure === 'card'}
            <div class="fcard">
              <span class="fcard__tag">{m.kicker}</span>
              <span class="fcard__n">{pad(serviceIndex)}</span>
            </div>
          {:else if figure === 'rings' && place}
            <div class="rings">
              <i></i><i></i><i></i><i class="rings__dot"></i>
              <p class="rings__lab"><b>{place.name}</b>{place.lat} · {place.lon}</p>
            </div>
          {:else if figure === 'fan'}
            <div class="fan">
              {#each fan as f, i}
                <div class="fan__c" style="--i:{i}; background:linear-gradient(135deg,{f.a},{f.b})"><b>{f.n}</b></div>
              {/each}
            </div>
          {/if}
        </div>
      {/if}

      <div class="sh__copy">
        <p class="lp-kicker">{m.kicker}</p>
        <h1 class="sh__title" id="titolo-pagina">{m.title}{#if m.highlight}<br /><span class="lp-hl">{m.highlight}</span>{/if}</h1>
        <p class="sh__lead">{m.lead}</p>
        <div class="sh__cta">
          <ProButton variant="solid" arrow="right" size="lg" href={m.primary.href}>{m.primary.label}</ProButton>
          {#if m.secondary}<ProButton variant="ghost" arrow="right" size="lg" href={m.secondary.href}>{m.secondary.label}</ProButton>{/if}
        </div>
      </div>
    </div>

    <section class="sh__outs" aria-label={m.panel.title}>
      <p class="sh__ptitle">{m.panel.title}</p>
      <ol class="sh__list">
        {#each m.panel.items as it, i}
          <li>
            <span class="rl-index sh__n" aria-hidden="true">{pad(i)}</span>
            {#if it.title}<h2 class="sh__h">{it.title}</h2>{/if}
            {#if it.text}<p class:sh__only={!it.title}>{it.text}</p>{/if}
          </li>
        {/each}
      </ol>
    </section>
  </div>
</section>

<style>
  .sh {
    position: relative;
    overflow: hidden;
    isolation: isolate;
    padding: clamp(5.4rem, 10vh, 7.2rem) 0 clamp(3rem, 6vw, 4.6rem);
  }
  .sh__glow {
    position: absolute;
    inset: 0;
    z-index: -1;
    background:
      linear-gradient(to bottom, transparent 70%, var(--lp-bg) 100%),
      radial-gradient(60% 70% at 88% 20%, color-mix(in srgb, var(--a) 36%, transparent), transparent 70%),
      radial-gradient(50% 60% at 4% 100%, color-mix(in srgb, var(--b) 34%, transparent), transparent 72%);
  }
  .sh__ruler { margin-bottom: 1.1rem; }

  .sh__crumb {
    display: flex;
    flex-wrap: wrap;
    gap: 0.6rem;
    margin-bottom: clamp(1.6rem, 4vw, 3rem);
    font: 500 0.74rem/1 var(--lp-label);
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--lp-ink-3);
  }
  .sh__crumb a { display: inline-flex; align-items: center; min-height: 2.75rem; margin-block: -1.1rem; color: inherit; text-decoration: none; border-bottom: 1px solid rgba(255, 255, 255, 0.3); }
  .sh__crumb a:hover { color: #fff; }

  .sh__grid { display: grid; gap: clamp(1.6rem, 4vw, 2.6rem); align-items: center; }
  @media (min-width: 1000px) {
    .sh__grid--fig { grid-template-columns: minmax(0, 1fr) minmax(0, 26rem); }
    .sh__grid--fig .sh__fig { order: 2; }
  }
  .sh__copy { display: flex; flex-direction: column; align-items: flex-start; gap: 1.2rem; min-width: 0; }

  .sh__title {
    margin: 0;
    font-weight: 700;
    font-size: clamp(2.6rem, 6.4vw, 6.1rem);
    line-height: 0.97;
    letter-spacing: -0.032em;
    text-wrap: balance;
    overflow-wrap: anywhere;
  }
  .sh__lead { margin: 0; max-width: 38rem; font-size: clamp(1.05rem, 1.5vw, 1.3rem); line-height: 1.5; color: var(--lp-ink-2); text-wrap: pretty; }
  .sh__cta { display: flex; flex-wrap: wrap; gap: 0.7rem; margin-top: 0.4rem; }

  /* ── figure ───────────────────────────────────────────────────────────── */
  .sh__fig { justify-self: end; width: min(100%, 26rem); }
  @media (max-width: 999px) { .sh__fig { width: 9.5rem; margin-bottom: -0.4rem; } }

  .fcard {
    aspect-ratio: 1 / 1.08;
    padding: clamp(0.8rem, 2vw, 1.5rem);
    border-radius: clamp(1.2rem, 3vw, 2.1rem);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    background: linear-gradient(135deg, var(--a), var(--b));
    box-shadow: 0 40px 90px rgba(0, 0, 0, 0.5), 0 0 110px color-mix(in srgb, var(--a) 45%, transparent);
    transform: rotate(5deg);
  }
  .fcard__tag { align-self: flex-start; padding: 0.4rem 0.8rem; border-radius: 99px; background: rgba(0, 0, 0, 0.28); font: 500 clamp(0.62rem, 1.2vw, 0.9rem)/1 var(--lp-label); color: #fff; }
  .fcard__n { text-align: right; font-weight: 900; font-size: clamp(3.6rem, 9vw, 11rem); line-height: 0.78; letter-spacing: -0.06em; color: rgba(255, 255, 255, 0.93); }

  .rings { position: relative; aspect-ratio: 1; }
  .rings i { position: absolute; inset: 0; margin: auto; border-radius: 50%; border: 1px solid rgba(255, 255, 255, 0.2); }
  .rings i:nth-child(1) { width: 100%; height: 100%; }
  .rings i:nth-child(2) { width: 68%; height: 68%; border-color: rgba(255, 255, 255, 0.3); }
  .rings i:nth-child(3) { width: 37%; height: 37%; border-color: rgba(255, 255, 255, 0.45); }
  .rings::before, .rings::after { content: ''; position: absolute; background: rgba(255, 255, 255, 0.2); }
  .rings::before { left: 0; right: 0; top: 50%; height: 1px; }
  .rings::after { top: 0; bottom: 0; left: 50%; width: 1px; }
  .rings__dot { width: 6% !important; height: 6% !important; border: 0 !important; background: var(--a); box-shadow: 0 0 40px 10px color-mix(in srgb, var(--a) 65%, transparent); }
  .rings__lab { position: absolute; left: -10%; right: -10%; bottom: -3.2rem; margin: 0; text-align: center; font: 500 clamp(0.62rem, 1.2vw, 0.85rem)/1.3 var(--lp-label); letter-spacing: 0.08em; color: var(--lp-ink-2); font-variant-numeric: tabular-nums; }
  .rings__lab b { display: block; font-size: clamp(1rem, 2vw, 1.5rem); letter-spacing: -0.01em; color: var(--lp-ink); }
  @media (max-width: 999px) { .rings__lab { display: none; } }

  .fan { position: relative; aspect-ratio: 1.25 / 1; }
  .fan__c {
    position: absolute;
    left: calc(var(--i) * 24%);
    top: calc(var(--i) * 3%);
    width: 44%;
    aspect-ratio: 0.7;
    padding: 0.6rem;
    border-radius: 1rem;
    display: flex;
    align-items: flex-end;
    transform: rotate(calc(-9deg + var(--i) * 6deg));
    box-shadow: 0 24px 60px rgba(0, 0, 0, 0.5);
  }
  .fan__c b { font-weight: 900; font-size: clamp(1.8rem, 5vw, 4.4rem); line-height: 0.8; letter-spacing: -0.05em; color: rgba(255, 255, 255, 0.93); }

  /* ── cosa ottieni: elenco numerato a colonne ───────────────────────────── */
  .sh__outs { margin-top: clamp(2.4rem, 5vw, 4rem); }
  .sh__ptitle { margin: 0 0 0.9rem; font: 600 0.72rem/1.2 var(--lp-label); letter-spacing: 0.16em; text-transform: uppercase; color: var(--lp-ink-3); }
  .sh__list { margin: 0; padding: 0; list-style: none; display: grid; gap: 0; border-top: 1px solid var(--lp-line); }
  .sh__list li { display: grid; align-content: start; gap: 0.45rem; padding: 1.2rem 0; border-bottom: 1px solid var(--lp-line); }
  @media (min-width: 800px) {
    .sh__list { grid-template-columns: repeat(auto-fit, minmax(0, 1fr)); column-gap: clamp(1.5rem, 3vw, 3rem); border-bottom: 0; }
    .sh__list li { border-bottom: 0; padding-top: 1.4rem; }
  }
  .sh__n { font-size: 0.8rem; }
  .sh__list .sh__h { margin: 0; color: var(--lp-ink); font-weight: 700; font-size: clamp(1.2rem, 1.1rem + 0.5vw, 1.6rem); line-height: 1.15; letter-spacing: -0.02em; }
  .sh__list p:not(.sh__h) { margin: 0; font-size: 0.97rem; line-height: 1.5; color: var(--lp-ink-2); text-wrap: pretty; }
  .sh__list p.sh__only { font-size: 1.05rem; color: var(--lp-ink); }
</style>
