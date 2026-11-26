/* =========================================================
   DPJ Group home hero "Island takeover"
   The hero pins while you scroll. A DPJ-yellow layer closes in
   around a Sri Lanka-shaped window: the hero photos keep playing
   inside the island as it shrinks into an emblem, then the
   closing statement and key figures appear beside it.
   Outline: Natural Earth 1:10m coastline (public domain),
   projected and simplified to a 558 × 1000 box.
   ========================================================= */
(function () {
  const runway = document.getElementById("heroRunway");
  const hero = document.getElementById("hero");
  const canvas = document.getElementById("heroMask");
  if (!runway || !hero || !canvas || !window.Path2D) return;

  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches || new URLSearchParams(location.search).has("capture");
  if (reduce) { runway.classList.add("is-static"); return; }
  runway.classList.add("is-live");

  const ISLAND = new Path2D("M553 701L557 719L555 730L543 770L542 785L536 799L529 811L531 817L528 824L504 862L496 870L481 881L469 886L423 923L383 939L383 935L378 934L375 942L360 950L306 962L300 965L296 970L289 969L282 971L258 991L244 991L227 1000L214 995L195 996L190 988L182 991L172 989L168 986L163 988L162 985L140 978L131 972L129 974L101 947L100 941L85 912L80 888L71 863L68 861L68 858L71 858L69 843L42 774L38 753L38 734L42 722L30 678L32 672L31 676L38 693L42 690L42 682L40 675L33 671L35 665L21 570L25 570L27 556L23 546L23 534L17 505L6 472L0 443L0 435L2 437L3 432L0 412L8 405L21 379L13 396L16 401L21 402L16 414L13 416L13 426L8 440L8 448L15 454L9 465L17 471L29 472L35 468L32 460L25 450L33 434L29 422L30 414L27 410L33 400L38 356L44 347L45 331L57 320L62 304L65 279L58 263L59 242L56 228L64 226L79 212L89 206L104 163L107 153L107 134L94 127L90 112L100 106L113 102L119 94L127 91L118 79L94 64L90 60L107 63L121 72L141 78L148 86L144 88L146 91L144 93L150 96L185 84L233 98L216 86L195 77L186 80L182 77L171 77L145 56L124 46L121 46L121 53L128 59L126 62L116 58L107 50L101 48L111 58L105 57L87 48L78 40L64 35L61 26L54 16L74 2L108 3L110 13L121 16L123 19L132 19L163 51L190 65L158 40L140 19L112 8L111 4L124 0L135 0L143 3L145 12L181 54L196 64L267 121L277 132L279 137L277 139L270 134L264 133L265 135L284 151L280 145L286 143L301 175L290 173L289 176L299 180L300 186L305 182L310 197L314 204L321 208L317 212L310 205L300 202L311 214L311 219L314 221L310 227L313 230L318 230L321 227L325 217L342 243L354 250L360 264L369 269L375 290L377 286L381 288L380 290L390 302L390 307L383 312L388 310L395 329L388 330L389 326L384 322L383 326L386 335L384 339L371 332L363 338L364 340L374 335L384 348L391 349L402 349L406 346L404 340L413 336L422 342L429 375L420 365L421 376L426 380L432 382L445 436L440 442L433 419L431 419L431 434L441 444L446 444L448 439L453 452L463 469L467 465L468 472L473 469L473 479L482 490L479 491L477 497L479 505L485 511L492 511L496 519L511 537L511 542L506 544L494 531L487 530L482 539L488 540L492 537L498 539L511 558L510 559L511 565L512 560L522 567L527 579L525 586L527 591L523 595L529 604L526 607L532 605L534 620L536 620L539 603L542 605L554 641L553 701Z");
  const W = 558, H = 1000;
  const INNER = [300, 640];          // a point deep inside the island (wide southern hills)
  const CENTRE = [W / 2, H / 2];
  const css = getComputedStyle(document.documentElement);
  const FILL = css.getPropertyValue("--island").trim() || "#F5B800", LINE = "#111111";

  const ctx = canvas.getContext("2d");
  const copy = hero.querySelector(".hero__content");
  const tabs = hero.querySelector(".hero__tabs");
  const final = hero.querySelector(".hero__final");
  const clamp = v => Math.max(0, Math.min(1, v));
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const lerp = (a, b, t) => a + (b - a) * t;
  let vw = 0, vh = 0, dpr = 1, queued = false, last = -1;

  function size() {
    vw = hero.clientWidth; vh = hero.clientHeight; dpr = Math.min(2, devicePixelRatio || 1);
    canvas.width = Math.round(vw * dpr); canvas.height = Math.round(vh * dpr);
    last = -1; draw();
  }

  function progress() {
    const r = runway.getBoundingClientRect();
    const travel = runway.offsetHeight - vh;
    return travel > 0 ? clamp(-r.top / travel) : 0;
  }

  function draw() {
    queued = false;
    const p = progress();
    if (Math.abs(p - last) < 0.0005) return;
    last = p;

    // Phases: 0–.06 calm · .06–.76 takeover · .78–1 final statement
    const fade = clamp((p - 0.06) / 0.14);
    const t = ease(clamp((p - 0.06) / 0.7));
    const fin = clamp((p - 0.78) / 0.14);
    copy.style.opacity = 1 - fade; copy.style.transform = `translateY(${-fade * 40}px)`;
    if (tabs) tabs.style.opacity = 1 - fade;
    hero.classList.toggle("is-taken", p > 0.06);
    if (p > 0) document.getElementById("site-nav")?.classList.add("is-scrolled"); // keep the nav on its black bar over the yellow
    if (final) { final.style.opacity = fin; final.style.transform = `translateY(${(1 - fin) * 30}px)`; final.style.visibility = fin > 0 ? "visible" : "hidden"; }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, vw, vh);
    if (p <= 0.06) return;

    // Start: island so large the whole screen sits inside it. End: an emblem.
    const narrow = vw < 900;
    const endH = narrow ? vh * 0.36 : vh * 0.7;
    const endScale = endH / H;
    const startScale = Math.max(vw * 1.02 / 495, vh * 1.3 / 1000); // island's widest band ≈ screen width, so yellow edges show from the first scroll
    const s = Math.exp(lerp(Math.log(startScale), Math.log(endScale), t));
    const anchor = [lerp(INNER[0], CENTRE[0], t), lerp(INNER[1], CENTRE[1], t)];
    const target = narrow ? [vw / 2, vh * 0.3] : [vw * 0.3, vh * 0.52];
    const screen = [lerp(vw / 2, target[0], t), lerp(vh / 2, target[1], t)];

    // Yellow layer fades in quickly, then the island window is punched out of it.
    ctx.globalAlpha = clamp(t * 10);
    ctx.fillStyle = FILL; ctx.fillRect(0, 0, vw, vh);
    ctx.globalAlpha = 1;
    ctx.save();
    ctx.translate(screen[0] - anchor[0] * s, screen[1] - anchor[1] * s);
    ctx.scale(s, s);
    ctx.globalCompositeOperation = "destination-out";
    ctx.fill(ISLAND);
    ctx.globalCompositeOperation = "source-over";
    ctx.lineWidth = 2 / s; ctx.strokeStyle = LINE; ctx.globalAlpha = clamp((t - 0.55) / 0.3);
    ctx.stroke(ISLAND);
    ctx.restore();
    ctx.globalAlpha = 1;
  }

  const request = () => { if (!queued) { queued = true; requestAnimationFrame(draw); } };
  addEventListener("scroll", request, { passive: true });
  addEventListener("resize", size);
  size();
})();
