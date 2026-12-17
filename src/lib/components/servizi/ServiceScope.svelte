<script lang="ts">
  import SectionHead from '../progetti/landing/SectionHead.svelte';
  import { reveal } from '../progetti/landing/actions';
  import type { Heading, ScopeItem } from './types';

  export let id: string;
  export let head: Heading;
  export let items: ScopeItem[];
  export let tone = 0;
  /** Schede (le attivita' di un servizio) oppure righe numerate (i servizi, nell'indice). */
  export let layout: 'cards' | 'rows' = 'cards';
</script>

<section {id} aria-labelledby="{id}-titolo" class="ss lp-section" class:lp-tone-alt={tone % 2 === 1}>
  <div class="section-container">
    <SectionHead id="{id}-titolo" kicker={head.kicker} title={head.title} highlight={head.highlight} lead={head.lead} />
    {#if layout === 'rows'}
      <ol class="rw">
        {#each items as it, k (it.title)}
          <li class="rw__row lp-reveal" use:reveal={(k % 4) * 60} style="--a:{it.accent?.[0]}; --b:{it.accent?.[1]}">
            <a class="rw__link" href={it.href}>
              <span class="rw__n" aria-hidden="true">{String(k + 1).padStart(2, '0')}</span>
              <div class="rw__main">
                {#if it.tagline}<p class="rw__tag">{it.tagline}</p>{/if}
                <h3 class="rw__name">{it.title}</h3>
                <p class="rw__text">{it.text}</p>
              </div>
              {#if it.bullets?.length}
                <ul class="rw__bul">{#each it.bullets as b}<li>{b}</li>{/each}</ul>
              {/if}
              <span class="rw__go" aria-hidden="true">→</span>
            </a>
          </li>
        {/each}
      </ol>
    {:else}
    <ol class="ss__grid" data-n={items.length}>
      {#each items as it, k (it.title)}
        <li class="ss__cell lp-reveal" use:reveal={(k % 3) * 70}>
          <svelte:element this={it.href ? 'a' : 'div'} class="ss__card" class:ss__card--link={!!it.href} href={it.href}>
            <span class="rl-index ss__n" aria-hidden="true">{String(k + 1).padStart(2, '0')}</span>
            <span class="ss__body">
              <h3>{it.title}</h3>
              <p>{it.text}</p>
              {#if it.terms?.length}
                <ul class="ss__terms" aria-label="Parole chiave">
                  {#each it.terms as t}<li>{t}</li>{/each}
                </ul>
              {/if}
            </span>
            {#if it.href}<span class="ss__go" aria-hidden="true">→</span>{/if}
          </svelte:element>
        </li>
      {/each}
    </ol>
    {/if}
  </div>
</section>

<style>
  /* ---------- righe numerate (indice dei servizi) ---------- */
  .rw { margin: clamp(2rem, 4.5vw, 3rem) 0 0; padding: 0; list-style: none; border-bottom: 1px solid var(--lp-line-strong); }
  .rw__row { border-top: 1px solid var(--lp-line-strong); }

  .rw__link {
    position: relative;
    display: grid;
    gap: 0.9rem 1.6rem;
    grid-template-columns: 2.2rem minmax(0, 1fr) 2rem;
    padding: clamp(1.4rem, 2.6vw, 2rem) 0;
    color: inherit;
    text-decoration: none;
  }
  .rw__n { grid-row: 1; padding-top: 0.35rem; font: 600 0.78rem/1 var(--lp-label); letter-spacing: 0.1em; color: var(--lp-pink); }
  .rw__main { grid-column: 2; display: flex; flex-direction: column; gap: 0.45rem; min-width: 0; }
  .rw__main > * { margin: 0; }
  .rw__tag { font: 600 0.7rem/1.3 var(--lp-label); letter-spacing: 0.14em; text-transform: uppercase; color: color-mix(in srgb, var(--a) 70%, #fff); }
  .rw__main .rw__name { font-weight: var(--pg-display-weight); font-size: clamp(1.6rem, 2.6vw, 2.2rem); line-height: 1.05; letter-spacing: var(--pg-display-tracking); }
  .rw__text { max-width: 34rem; font-size: 0.96rem; line-height: 1.55; color: var(--lp-ink-2); text-wrap: pretty; }
  .rw__bul { grid-column: 2; margin: 0; padding: 0; list-style: none; display: grid; gap: 0.5rem 1.4rem; grid-template-columns: repeat(2, minmax(0, 1fr)); align-content: start; }
  .rw__bul li { position: relative; padding-left: 1rem; font-size: 0.9rem; line-height: 1.35; color: var(--lp-ink-2); }
  .rw__bul li::before { content: ''; position: absolute; left: 0; top: 0.5em; width: 0.4rem; height: 0.4rem; border-radius: 50%; background: linear-gradient(135deg, var(--a), var(--b)); }
  .rw__go { grid-column: 3; grid-row: 1; align-self: start; padding-top: 0.2rem; font-size: 1.5rem; color: var(--lp-ink-3); transition: transform 0.3s var(--lp-ease), color 0.3s; }
  .rw__link:hover .rw__go { transform: translateX(4px); color: #fff; }
  .rw__link:hover .rw__name { color: color-mix(in srgb, var(--a) 40%, #fff); }
  .rw__link:focus-visible { outline-offset: 6px; border-radius: 0.5rem; }

  @media (max-width: 639px) { .rw__bul li:nth-child(n + 5) { display: none; } .rw__bul { grid-template-columns: 1fr; gap: 0.4rem; } }

  @media (min-width: 1000px) {
    .rw__link { grid-template-columns: 3rem minmax(0, 5fr) minmax(0, 5fr) 2.4rem; align-items: start; padding-block: 1.7rem; }
    .rw__bul { grid-column: 3; grid-row: 1; padding-top: 0.5rem; }
    .rw__go { grid-column: 4; }
  }

  /* ---------- voci di registro (attivita' di un servizio, pagine di agenzia) ----------
     Prima: griglia di schede arrotondate con tessera-icona. Ora: elenco editoriale a due colonne, numero a
     margine, filetti fra le voci, nessun riquadro (stile editoriale Righello). */
  .ss__grid {
    margin: clamp(2rem, 4.5vw, 3rem) 0 0;
    padding: 0;
    list-style: none;
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    column-gap: clamp(2rem, 5vw, 5rem);
    border-top: 1px solid var(--lp-line-strong);
  }
  @media (min-width: 900px) { .ss__grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }

  .ss__cell { min-width: 0; display: flex; border-bottom: 1px solid var(--lp-line-strong); }

  .ss__card {
    position: relative;
    display: grid;
    grid-template-columns: 2.6rem minmax(0, 1fr) auto;
    column-gap: 0.6rem;
    width: 100%;
    padding: clamp(1.3rem, 2.4vw, 1.9rem) 0;
    color: inherit;
    text-decoration: none;
  }
  .ss__n { padding-top: 0.5rem; }
  .ss__body { display: flex; flex-direction: column; gap: 0.55rem; min-width: 0; }
  .ss__card--link:hover h3 { color: color-mix(in srgb, var(--a) 40%, #fff); }

  .ss__card h3 { margin: 0; font-weight: 700; font-size: clamp(1.3rem, 1.1rem + 0.7vw, 1.75rem); line-height: 1.1; letter-spacing: -0.025em; transition: color 0.25s; }
  .ss__card p { margin: 0; max-width: 34rem; font-size: 0.97rem; line-height: 1.55; color: var(--lp-ink-2); text-wrap: pretty; }

  .ss__terms { display: flex; flex-wrap: wrap; gap: 0.4rem; margin: 0.4rem 0 0; padding: 0; list-style: none; }
  .ss__terms li { padding: 0.3rem 0.7rem; border: 1px solid var(--lp-line-strong); border-radius: 999px; font: 500 0.7rem/1.2 var(--lp-label); letter-spacing: 0.04em; color: var(--lp-ink-2); }

  .ss__go { align-self: start; padding-top: 0.2rem; font-size: 1.4rem; color: var(--lp-ink-3); transition: transform 0.3s var(--lp-ease), color 0.3s; }
  .ss__card--link:hover .ss__go { transform: translateX(4px); color: #fff; }

  @media (prefers-reduced-motion: reduce) {
    .ss__card h3, .ss__go, .rw__go { transition: none; }
  }
</style>
