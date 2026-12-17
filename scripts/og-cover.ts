/**
 * Il disegno delle copertine (immagini di condivisione 1200 x 630): una funzione pura che da una
 * carta (`src/lib/seo/og-cards.ts`) restituisce l'HTML da fotografare. Lo script `og-images.ts` lo
 * passa a Chrome e salva il JPEG.
 *
 * Stile editoriale Righello (vedi docs/rifacimento-2026/04-stile-editoriale-righello.md):
 *  - fondo quasi nero, rosa di marchio, Degular Display 700 con spaziatura stretta;
 *  - la scala a tacche del marchio (la E di «Righello» e' un righello) in alto e in basso;
 *  - il wordmark fantasma che esce dal bordo in fondo, come nel piede del sito;
 *  - una sola figura forte per copertina: il telefono dell'apertura (home), la schermata vera del
 *    prodotto (schede), la carta a colore con il numero (servizi), il mosaico (progetti), i fondatori.
 * Niente testo che non sia gia' sul sito: titoli e note vengono dalle carte.
 */
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import type { OgCard } from '../src/lib/seo/og-cards';
import { caseStudies } from '../src/lib/data/case-studies';
import { serviceMenu, PLACES } from '../src/lib/data/site';
import { serviceDetails } from '../src/lib/data/service-details';
import { team } from '../src/lib/data/team';

const url = (p: string) => pathToFileURL(resolve(p)).href;
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const FONT = (w: number, name: string) =>
  `@font-face{font-family:'Degular';font-weight:${w};src:url('${url(`static/fonts/DegularDisplay-${name}_1768475446675.woff2`)}') format('woff2')}`;

const HERO_FRAME = 'scripts/og/hero-frame.jpg';

type Kind = 'home' | 'product' | 'service' | 'mosaic' | 'team' | 'type';

export function kindOf(card: OgCard): Kind {
  if (card.path === '/') return 'home';
  if (card.path === '/progetti') return 'mosaic';
  if (card.path === '/chi-siamo') return 'team';
  if (card.path.startsWith('/servizi/')) return 'service';
  if (card.image) return 'product';
  return 'type';
}

const CSS = `
${FONT(400, 'Regular')}${FONT(500, 'Medium')}${FONT(700, 'Bold')}${FONT(900, 'Black')}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1200px;height:630px;background:#050505;overflow:hidden}
body{position:relative;color:#fff;font-family:'Degular',system-ui,sans-serif;-webkit-font-smoothing:antialiased}
.glow{position:absolute;border-radius:50%;filter:blur(110px)}
.paper{position:absolute;inset:0;pointer-events:none;
  background:
   linear-gradient(rgba(255,255,255,.14) 1px,transparent 1px) 0 0/192px 192px,
   linear-gradient(90deg,rgba(255,255,255,.14) 1px,transparent 1px) 0 0/192px 192px,
   linear-gradient(rgba(255,255,255,.07) 1px,transparent 1px) 0 0/48px 48px,
   linear-gradient(90deg,rgba(255,255,255,.07) 1px,transparent 1px) 0 0/48px 48px;
  -webkit-mask-image:radial-gradient(120% 110% at 78% 40%,#000 25%,rgba(0,0,0,.55) 65%,rgba(0,0,0,.22) 100%);
  mask-image:radial-gradient(120% 110% at 78% 40%,#000 25%,rgba(0,0,0,.55) 65%,rgba(0,0,0,.22) 100%)}
.ghost{position:absolute;left:44px;bottom:-72px;width:1112px;opacity:.07}
.top{position:absolute;left:56px;right:56px;top:38px;display:flex;justify-content:space-between;align-items:center}
.logo{height:30px;display:block}
.kick{font-weight:500;font-size:15px;letter-spacing:.24em;text-transform:uppercase;color:#e0608f}
.ruler{position:absolute;left:56px;right:56px;height:14px;
  background:
   repeating-linear-gradient(90deg,rgba(255,255,255,.55) 0 1px,transparent 1px 48px) 0 100%/100% 14px no-repeat,
   repeating-linear-gradient(90deg,rgba(255,255,255,.24) 0 1px,transparent 1px 8px) 0 100%/100% 7px no-repeat}
.ruler.t{top:86px}
.ruler.b{bottom:62px;transform:scaleY(-1)}
.foot{position:absolute;left:56px;right:56px;bottom:28px;display:flex;justify-content:space-between;font-weight:500;font-size:15px;letter-spacing:.05em;color:#a1a1ab}
.foot b{color:#fff;font-weight:700}
.copy{position:absolute;left:56px;top:128px;bottom:104px;display:flex;flex-direction:column;justify-content:center;gap:22px}
h1{font-weight:700;letter-spacing:-.035em;line-height:.98;text-wrap:balance}
.note{font-weight:400;font-size:25px;line-height:1.3;color:#b9b9c2;max-width:560px}
.g{background:linear-gradient(95deg,#e0608f,#8f6bd1 55%,#19b5d6);-webkit-background-clip:text;background-clip:text;color:transparent}
.chip{display:inline-flex;align-items:center;gap:12px;align-self:flex-start;padding:11px 18px;border-radius:99px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.16);font-weight:500;font-size:19px}
.chip i{width:10px;height:10px;border-radius:50%;background:var(--a)}
`;

function shell(card: OgCard, body: string, extra = '') {
  const [a, b] = card.accent;
  return `<!doctype html><html lang="it"><head><meta charset="utf-8"><style>:root{--a:${a};--b:${b}}${CSS}${extra}</style></head><body>
<div class="glow" style="width:620px;height:620px;right:-120px;top:-170px;background:${a};opacity:.34"></div>
<div class="glow" style="width:520px;height:520px;left:-200px;bottom:-260px;background:${b};opacity:.22"></div>
<div class="paper"></div>
<img class="ghost" src="${url('static/logo-white.png')}" alt="">
<div class="top"><img class="logo" src="${url('static/logo-white.png')}" alt=""><span class="kick">${esc(card.kicker)}</span></div>
<div class="ruler t"></div>
${body}
<div class="ruler b"></div>
<div class="foot"><span>Pordenone · Mestre</span><b>wearerighello.com</b></div>
<script>
document.fonts.ready.then(function(){
  var t=document.querySelector('[data-fit]');
  if(t){var s=parseFloat(t.dataset.fit),h=parseFloat(t.dataset.maxh);t.style.fontSize=s+'px';
    while((t.scrollHeight>h||t.scrollWidth>t.clientWidth+1)&&s>34){s-=2;t.style.fontSize=s+'px'}}
  document.body.dataset.ready=1;
});
</script></body></html>`;
}

function homeCover(card: OgCard) {
  // L'apertura del sito: titolo e telefono con il fotogramma del video (decisi da Axel, non si riscrivono).
  return shell(
    card,
    `<div class="copy" style="width:640px">
  <h1 data-fit="92" data-maxh="330" style="width:640px">La tua crescita,<br><span class="g">inquadrata alla perfezione.</span></h1>
  <p class="note">Marketing e software su misura.</p>
</div>
<div class="phone"><div class="screen"><div class="island"></div></div><span class="bar"></span></div>`,
    `.phone{position:absolute;right:96px;top:70px;width:290px;height:600px;padding:11px;border-radius:50px;background:#0c0c0f;
      box-shadow:inset 0 0 0 2px #2c2c33,0 50px 100px rgba(0,0,0,.65),0 0 150px rgba(214,72,126,.42);transform:rotate(7deg)}
     .screen{position:relative;width:100%;height:100%;border-radius:40px;overflow:hidden;background:url('${url(HERO_FRAME)}') 50% 30%/cover}
     .island{position:absolute;top:11px;left:50%;transform:translateX(-50%);width:96px;height:27px;border-radius:15px;background:#000}
     .bar{position:absolute;left:50%;bottom:20px;transform:translateX(-50%);width:104px;height:5px;border-radius:3px;background:rgba(255,255,255,.55)}`
  );
}

function iconCover(card: OgCard) {
  return shell(
    card,
    `<div class="copy" style="width:560px">
  <h1 data-fit="98" data-maxh="260" style="width:560px">${esc(card.title)}</h1>
  <span class="chip"><i></i>${esc(card.note ?? '')}</span>
</div>
<div class="tile"><img src="${url(card.image!)}" alt=""></div>`,
    `.tile{position:absolute;right:130px;top:150px;width:340px;height:340px;border-radius:84px;background:#fff;display:grid;place-items:center;
      box-shadow:0 50px 100px rgba(0,0,0,.6),0 0 150px color-mix(in srgb,var(--a) 55%,transparent);transform:rotate(-6deg)}
     .tile img{width:70%;height:70%;object-fit:contain}`
  );
}

function productCover(card: OgCard) {
  if (card.image!.includes('/icons/')) return iconCover(card);
  return shell(
    card,
    `<div class="copy" style="width:470px">
  <h1 data-fit="98" data-maxh="260" style="width:470px">${esc(card.title)}</h1>
  <span class="chip"><i></i>${esc(card.note ?? '')}</span>
</div>
<div class="dev"><div class="bar"><u></u><u></u><u></u></div><img src="${url(card.image!)}" alt=""></div>`,
    `.dev{position:absolute;left:560px;top:150px;width:700px;height:440px;border-radius:20px;overflow:hidden;background:#101014;
      box-shadow:inset 0 0 0 1.5px #2a2a31,0 50px 110px rgba(0,0,0,.7),0 0 140px color-mix(in srgb,var(--a) 55%,transparent);
      transform:perspective(1600px) rotateY(-13deg) rotateX(3deg) rotate(-2deg);transform-origin:0 50%}
     .dev .bar{height:32px;display:flex;align-items:center;gap:8px;padding:0 16px;background:#17171c}
     .dev .bar u{width:11px;height:11px;border-radius:50%;background:#34343c;display:block}
     .dev img{display:block;width:100%;height:calc(100% - 32px);object-fit:cover;object-position:top}`
  );
}

function serviceCover(card: OgCard) {
  const i = Math.max(0, serviceMenu.findIndex((m) => `/servizi/${m.slug}` === card.path));
  return shell(
    card,
    `<div class="copy" style="width:620px">
  <h1 data-fit="88" data-maxh="300" style="width:620px">${esc(card.title)}</h1>
  <p class="note">${esc(card.note ?? '')}</p>
</div>
<div class="card"><span class="tag">${esc(card.kicker)}</span><span class="n">${String(i + 1).padStart(2, '0')}</span></div>`,
    `.card{position:absolute;right:84px;top:128px;width:380px;height:420px;border-radius:34px;padding:26px;
      display:flex;flex-direction:column;justify-content:space-between;background:linear-gradient(135deg,var(--a),var(--b));
      box-shadow:0 50px 100px rgba(0,0,0,.55),0 0 130px color-mix(in srgb,var(--a) 50%,transparent);transform:rotate(5deg)}
     .tag{align-self:flex-start;padding:9px 16px;border-radius:99px;background:rgba(0,0,0,.28);font-weight:500;font-size:17px}
     .n{font-weight:900;font-size:230px;line-height:.78;letter-spacing:-.06em;text-align:right;color:rgba(255,255,255,.93)}`
  );
}

function mosaicCover(card: OgCard) {
  const ids = ['tetha', 'buffr-live', 'optima', 'gusto-raffinato', 'canale77', 'neura'];
  const tiles = ids
    .map((id) => caseStudies.find((s) => s.id === id)?.image)
    .filter(Boolean)
    .map((src) => `<img src="${url(`static${src}`)}" alt="">`)
    .join('');
  return shell(
    card,
    `<div class="copy" style="width:520px">
  <h1 data-fit="92" data-maxh="300" style="width:520px">${esc(card.title)}</h1>
  <p class="note">${esc(card.note ?? '')}</p>
</div>
<div class="mos">${tiles}</div>`,
    `.mos{position:absolute;left:600px;top:122px;width:700px;display:grid;grid-template-columns:repeat(2,1fr);gap:14px;transform:rotate(-5deg)}
     .mos img{width:100%;aspect-ratio:16/10;object-fit:cover;border-radius:12px;box-shadow:0 30px 70px rgba(0,0,0,.55)}
     .mos img:nth-child(even){transform:translateY(34px)}`
  );
}

function teamCover(card: OgCard) {
  const people = team
    .map(
      (m, i) => `<figure style="margin-top:${[40, 0, 70][i] ?? 0}px"><img src="${url(`static${m.image}`)}" style="object-position:${m.pos}" alt=""><figcaption><b>${esc(m.name.split(' ')[0])}</b>${esc(m.role)}</figcaption></figure>`
    )
    .join('');
  return shell(
    card,
    `<div class="copy" style="width:560px">
  <h1 data-fit="88" data-maxh="300" style="width:560px">${esc(card.title)}</h1>
  <p class="note">${esc(card.note ?? '')}</p>
</div>
<div class="ppl">${people}</div>`,
    `.ppl{position:absolute;right:64px;top:128px;display:flex;gap:16px;align-items:flex-start}
     .ppl figure{width:168px}
     .ppl img{display:block;width:168px;height:300px;object-fit:cover;border-radius:84px 84px 20px 20px;background:#17171c}
     .ppl figcaption{margin-top:10px;font-size:14px;line-height:1.25;color:#a1a1ab}
     .ppl figcaption b{display:block;color:#fff;font-size:19px;font-weight:700}`
  );
}

const RINGS = `.rg{position:absolute;right:96px;top:112px;width:350px;height:350px}
  .rg i{position:absolute;inset:0;margin:auto;border-radius:50%;border:1px solid rgba(255,255,255,.2)}
  .rg i:nth-child(1){width:350px;height:350px}.rg i:nth-child(2){width:240px;height:240px;border-color:rgba(255,255,255,.3)}.rg i:nth-child(3){width:130px;height:130px;border-color:rgba(255,255,255,.45)}
  .rg:before,.rg:after{content:'';position:absolute;background:rgba(255,255,255,.22)}
  .rg:before{left:0;right:0;top:50%;height:1px}.rg:after{top:0;bottom:0;left:50%;width:1px}
  .rg .dot{position:absolute;left:50%;top:50%;width:22px;height:22px;margin:-11px;border-radius:50%;background:var(--a);box-shadow:0 0 50px 12px color-mix(in srgb,var(--a) 70%,transparent)}
  .rg .lab{position:absolute;left:-40px;right:-40px;bottom:-66px;text-align:center;font-weight:500;font-size:20px;letter-spacing:.08em;color:#c9c9d1;font-variant-numeric:tabular-nums}
  .rg .lab b{display:block;color:#fff;font-size:30px;letter-spacing:-.01em;margin-bottom:2px}`;

function typeCover(card: OgCard) {
  const zone = /^\/(agenzia-marketing|software-house)-(pordenone|mestre)$/.exec(card.path);
  const guide = card.path.includes('-fvg-2026');
  const contact = card.path === '/contatti';
  const index = card.path === '/servizi';
  let deco = '';
  let css = '';
  let w = 900;
  if (zone) {
    const c = PLACES[zone[2] as 'pordenone' | 'mestre'];
    deco = `<div class="rg"><i></i><i></i><i></i><span class="dot"></span><span class="lab"><b>${c.name}</b>${c.lat} · ${c.lon}</span></div>`;
    css = RINGS;
    w = 620;
  } else if (guide) {
    deco = `<div class="card"><span class="tag">${esc(card.kicker)}</span><span class="n">2026</span></div>`;
    css = `.card{position:absolute;right:84px;top:128px;width:400px;height:400px;border-radius:34px;padding:26px;display:flex;flex-direction:column;justify-content:space-between;background:linear-gradient(135deg,var(--a),var(--b));box-shadow:0 50px 100px rgba(0,0,0,.55),0 0 130px color-mix(in srgb,var(--a) 50%,transparent);transform:rotate(5deg)}
     .tag{align-self:flex-start;padding:9px 16px;border-radius:99px;background:rgba(0,0,0,.28);font-weight:500;font-size:17px}
     .n{font-weight:900;font-size:128px;line-height:.8;letter-spacing:-.05em;text-align:right;color:rgba(255,255,255,.93)}`;
    w = 600;
  } else if (contact) {
    deco = `<div class="rg"><i></i><i></i><i></i><span class="big">72</span><span class="lab"><b>ore lavorative</b>per la prima risposta</span></div>`;
    css = RINGS + `.rg .big{position:absolute;inset:0;display:grid;place-items:center;font-weight:900;font-size:130px;letter-spacing:-.06em;line-height:1;font-variant-numeric:tabular-nums}`;
    w = 600;
  } else if (index) {
    const minis = serviceMenu
      .map((m, i) => {
        const d = serviceDetails.find((x) => x.slug === m.slug)!;
        return `<div class="m" style="--i:${i};background:linear-gradient(135deg,${d.accent[0]},${d.accent[1]})"><b>${String(i + 1).padStart(2, '0')}</b></div>`;
      })
      .join('');
    deco = `<div class="fan">${minis}</div>`;
    css = `.fan{position:absolute;right:40px;top:140px;width:600px;height:420px}
     .m{position:absolute;left:calc(var(--i) * 118px);top:calc(var(--i) * 16px);width:230px;height:330px;border-radius:26px;padding:20px;display:flex;flex-direction:column;justify-content:flex-end;transform:rotate(calc(-9deg + var(--i) * 6deg));box-shadow:0 30px 70px rgba(0,0,0,.55)}
     .m b{font-weight:900;font-size:96px;line-height:.8;letter-spacing:-.05em;color:rgba(255,255,255,.93)}`;
    w = 560;
  }
  return shell(
    card,
    `<div class="copy" style="width:${w}px">
  <h1 data-fit="${w > 700 ? 104 : 90}" data-maxh="310" style="width:${w}px">${esc(card.title)}</h1>
  <p class="note" style="max-width:${Math.min(w, 560)}px">${esc(card.note ?? '')}</p>
</div>${deco}`,
    css
  );
}

export function coverHtml(card: OgCard): string {
  switch (kindOf(card)) {
    case 'home':
      return homeCover(card);
    case 'product':
      return productCover(card);
    case 'service':
      return serviceCover(card);
    case 'mosaic':
      return mosaicCover(card);
    case 'team':
      return teamCover(card);
    default:
      return typeCover(card);
  }
}
