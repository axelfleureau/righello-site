<script lang="ts">
  /**
   * Campo iridescente: la «luce» del marchio (rosa, viola, ciano, ambra) come nastri che scorrono lenti su fondo nero.
   * Stessa tavolozza e stessa idea del baglio attorno al pulsante di chiusura: un solo linguaggio di luce per tutto il sito.
   *
   * Scelte (Deciso):
   *  - UN solo passaggio di shader a schermo intero (rumore frattale deformato), niente geometria, nessun file di texture;
   *  - disegna a risoluzione ridotta (il campo e' morbido: nessuno vede i pixel) e a 30 fotogrammi al secondo sul telefono;
   *  - parte dopo il caricamento (mai prima del primo schermo: non tocca LCP) e gira solo mentre e' in vista e la scheda e' attiva;
   *  - movimento ridotto = un solo fotogramma fermo; senza WebGL o su dispositivi molto deboli resta il gradiente CSS di riserva;
   *  - e' decorazione: `aria-hidden`, nessun evento, mai sopra il contenuto.
   */
  import { onMount } from 'svelte';

  /** 0 (spento) .. 1 (pieno): quanta luce emette. Il testo che ci sta sopra deve restare leggibile. */
  export let strength = 1;
  /** Dove e' il centro della luce (0-1, da sinistra e dal basso). */
  export let focusX = 0.62;
  export let focusY = 0.5;

  let host: HTMLElement;
  let canvas: HTMLCanvasElement;
  let ready = false;

  const vert = `
attribute vec2 position;
varying vec2 vUv;
void main() { vUv = position * 0.5 + 0.5; gl_Position = vec4(position, 0.0, 1.0); }`;

  const frag = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform float uTime;
uniform vec2 uRes;
uniform vec2 uMouse;
uniform vec2 uFocus;
uniform float uScroll;
uniform float uStrength;
varying vec2 vUv;

// hash senza seno (Hoskins): `sin(...) * 43758` in mediump (GPU dei telefoni) produce quadrettature e righe; questo no
float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.02; a *= 0.5; }
  return v;
}
// tavolozza del marchio: rosa -> viola -> ciano -> ambra -> rosa
vec3 pal(float t) {
  vec3 pink = vec3(0.84, 0.28, 0.49);
  vec3 vio = vec3(0.55, 0.36, 0.96);
  vec3 cy = vec3(0.13, 0.83, 0.93);
  vec3 amb = vec3(0.99, 0.86, 0.5);
  t = fract(t) * 4.0;
  if (t < 1.0) return mix(pink, vio, smoothstep(0.0, 1.0, t));
  if (t < 2.0) return mix(vio, cy, smoothstep(0.0, 1.0, t - 1.0));
  if (t < 3.0) return mix(cy, amb, smoothstep(0.0, 1.0, t - 2.0));
  return mix(amb, pink, smoothstep(0.0, 1.0, t - 3.0));
}
void main() {
  float asp = uRes.x / uRes.y;
  vec2 p = (vUv - uFocus) * vec2(asp, 1.0);
  float t = uTime * 0.06;
  vec2 q = vec2(fbm(p * 1.5 + vec2(0.0, t)), fbm(p * 1.5 + vec2(5.2, 1.3) - t));
  vec2 r = vec2(fbm(p * 2.1 + 4.0 * q + vec2(1.7, 9.2) + t * 1.3), fbm(p * 2.1 + 4.0 * q + vec2(8.3, 2.8) - t));
  float f = fbm(p * 1.3 + 3.0 * r + uScroll * 1.4);
  // nastro: la luce si concentra lungo una banda curva
  float band = smoothstep(0.5, 0.0, abs(f - 0.55 + 0.09 * sin(p.x * 3.2 + t * 3.0)));
  vec3 col = pal(f * 1.25 + uScroll * 0.6 + t * 0.5);
  float vig = smoothstep(1.35, 0.15, length(p * vec2(0.75, 1.0)));
  float glow = (band * 0.62 + r.x * 0.10) * vig;
  vec3 c = vec3(0.016, 0.016, 0.022) + col * glow * 0.5 * uStrength + pal(f) * 0.03 * vig * uStrength;
  // la luce segue il cursore (solo dove c'e')
  float m = smoothstep(0.5, 0.0, length((vUv - uMouse) * vec2(asp, 1.0)));
  c += pal(f + 0.35) * m * 0.09 * uStrength;
  // dither FERMO (non dipende dal tempo): toglie le bande nei gradienti senza sfarfallare a ogni fotogramma
  c += (hash(floor(gl_FragCoord.xy)) - 0.5) * 0.012;
  gl_FragColor = vec4(c, 1.0);
}`;

  onMount(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    const nav = navigator as Navigator & { deviceMemory?: number };
    const weak = (nav.deviceMemory ?? 8) <= 2 || (navigator.hardwareConcurrency ?? 8) <= 2;
    if (weak) return; // resta il gradiente CSS

    let cancelled = false;
    let raf = 0;
    let visible = false;
    let cleanup = () => {};

    const start = async () => {
      if (cancelled) return;
      let OGL: typeof import('ogl');
      try {
        OGL = await import('ogl');
      } catch {
        return;
      }
      if (cancelled) return;
      let renderer: InstanceType<typeof OGL.Renderer>;
      try {
        renderer = new OGL.Renderer({ canvas, alpha: false, antialias: false, dpr: 1, powerPreference: 'low-power' });
      } catch {
        return; // niente WebGL: gradiente di riserva
      }
      const gl = renderer.gl;
      const uniforms = {
        uTime: { value: 0 },
        uRes: { value: [1, 1] },
        uMouse: { value: [0.62, 0.5] },
        uFocus: { value: [focusX, focusY] },
        uScroll: { value: 0 },
        uStrength: { value: strength },
      };
      const program = new OGL.Program(gl, { vertex: vert, fragment: frag, uniforms });
      const mesh = new OGL.Mesh(gl, { geometry: new OGL.Triangle(gl), program });

      // risoluzione di disegno: meta' (un quarto dei pixel) sul telefono, tre quarti altrove; il CSS la scala
      const scale = coarse ? 0.4 : 0.6;
      const resize = () => {
        const w = Math.max(2, Math.round(host.clientWidth * scale));
        const h = Math.max(2, Math.round(host.clientHeight * scale));
        renderer.setSize(w, h);
        // OGL scrive width/height in px sullo stile: il canvas torna a riempire il riquadro (il CSS scala i pixel)
        canvas.style.width = '100%';
        canvas.style.height = '100%';
        uniforms.uRes.value = [w, h];
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(host);

      const mouse = { x: 0.62, y: 0.5, tx: 0.62, ty: 0.5 };
      const onMove = (e: PointerEvent) => {
        const r = host.getBoundingClientRect();
        mouse.tx = (e.clientX - r.left) / r.width;
        mouse.ty = 1 - (e.clientY - r.top) / r.height;
      };
      if (!coarse) window.addEventListener('pointermove', onMove, { passive: true });

      let last = 0;
      const minGap = coarse ? 1000 / 30 : 1000 / 45;
      const draw = (now: number) => {
        raf = 0;
        if (!visible || cancelled || document.hidden) return;
        if (now - last >= minGap) {
          last = now;
          mouse.x += (mouse.tx - mouse.x) * 0.06;
          mouse.y += (mouse.ty - mouse.y) * 0.06;
          uniforms.uTime.value = now / 1000;
          uniforms.uMouse.value = [mouse.x, mouse.y];
          const r = host.getBoundingClientRect();
          uniforms.uScroll.value = Math.min(1.5, Math.max(-0.5, -r.top / Math.max(1, window.innerHeight * 1.5)));
          renderer.render({ scene: mesh });
        }
        raf = requestAnimationFrame(draw);
      };

      if (reduce) {
        // un solo fotogramma, fermo
        uniforms.uTime.value = 14;
        renderer.render({ scene: mesh });
        ready = true;
      } else {
        const io = new IntersectionObserver(
          ([e]) => {
            visible = e.isIntersecting;
            if (visible && !raf) raf = requestAnimationFrame(draw);
          },
          { rootMargin: '10% 0px' }
        );
        io.observe(host);
        const onVis = () => {
          if (!document.hidden && visible && !raf) raf = requestAnimationFrame(draw);
        };
        document.addEventListener('visibilitychange', onVis);
        ready = true;
        const prev = cleanup;
        cleanup = () => {
          prev();
          io.disconnect();
          document.removeEventListener('visibilitychange', onVis);
        };
      }
      const prev2 = cleanup;
      cleanup = () => {
        prev2();
        ro.disconnect();
        window.removeEventListener('pointermove', onMove);
        cancelAnimationFrame(raf);
        gl.getExtension('WEBGL_lose_context')?.loseContext();
      };
    };

    // dopo il caricamento e un respiro: il primo schermo (e il suo LCP) non aspetta il WebGL
    const kick = () => {
      const ric = (window as unknown as { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
      if (ric) ric(() => void start(), { timeout: 2500 });
      else window.setTimeout(() => void start(), 800);
    };
    if (document.readyState === 'complete') kick();
    else window.addEventListener('load', kick, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener('load', kick);
      cleanup();
    };
  });
</script>

<div class="irf" bind:this={host} class:is-ready={ready} aria-hidden="true">
  <canvas bind:this={canvas}></canvas>
</div>

<style>
  .irf {
    position: absolute;
    inset: 0;
    z-index: 0;
    overflow: hidden;
    pointer-events: none;
    /* riserva (senza WebGL, o finche' non parte): le stesse luci, ferme */
    background:
      radial-gradient(60% 55% at 70% 42%, rgba(214, 72, 126, 0.22), transparent 70%),
      radial-gradient(50% 50% at 30% 70%, rgba(139, 92, 246, 0.16), transparent 72%),
      radial-gradient(40% 40% at 85% 75%, rgba(34, 211, 238, 0.1), transparent 70%);
  }
  .irf canvas {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
    transition: opacity 1.4s ease;
  }
  .irf.is-ready canvas {
    opacity: 1;
  }
  @media (prefers-reduced-motion: reduce) {
    .irf canvas { transition: none; }
  }
</style>
