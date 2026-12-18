"use client";
/* Home hero: rotating slides + the "island takeover" on scroll.
   The hero pins while you scroll. A DPJ-yellow layer closes in around a Sri Lanka-shaped window:
   the hero photos keep playing inside the island as it shrinks into an emblem, then the closing
   statement and key figures appear beside it. */
import { useEffect, useRef, useState } from "react";
import { A, Icon, Ph } from "../ui";
import { ISLAND_PATH } from "@/lib/island";
import DPJ, { subOf } from "@/lib/data";

/* Hero banners come from the CMS (Home page → Hero banners): one per company.
   Without an uploaded photo, a placeholder for that company is shown. */
const PLACEHOLDER = { construction: "Construction site", piling: "Piling rig", transport: "Transport crane", steel: "Steel frame" };
const toSlide = b => {
  const s = subOf(b.subsidiary) || DPJ.subsidiaries[0];
  return {
    icon: s.icon, tone: s.tone, label: PLACEHOLDER[s.slug], photo: b.photo,
    lines: [b.headline, b.highlight], sub: b.text, cta1: b.button1, cta2: b.button2
  };
};

function useIsland(runwayRef, heroRef, canvasRef) {
  useEffect(() => {
    const runway = runwayRef.current, hero = heroRef.current, canvas = canvasRef.current;
    if (!runway || !hero || !canvas || !window.Path2D) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches || new URLSearchParams(location.search).has("capture");
    if (still) { runway.classList.add("is-static"); return; }
    runway.classList.add("is-live");

    const ISLAND = new Path2D(ISLAND_PATH);
    const W = 558, H = 1000;
    const INNER = [300, 640]; // a point deep inside the island (wide southern hills)
    const CENTRE = [W / 2, H / 2];
    const LINE = "#111111";
    const FILL = getComputedStyle(document.documentElement).getPropertyValue("--island").trim() || "#FFED0E";

    const ctx = canvas.getContext("2d");
    const copy = hero.querySelector(".hero__content");
    const final = hero.querySelector(".hero__final");
    const clamp = v => Math.max(0, Math.min(1, v));
    const ease = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const lerp = (a, b, t) => a + (b - a) * t;
    let vw = 0, vh = 0, dpr = 1, queued = false, last = -1, raf = 0;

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
      hero.classList.toggle("is-taken", p > 0.06);
      if (final) { final.style.opacity = fin; final.style.transform = `translateY(${(1 - fin) * 30}px)`; final.style.visibility = fin > 0 ? "visible" : "hidden"; }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, vw, vh);
      if (p <= 0.06) return;

      // Start: island so large the whole screen sits inside it. End: an emblem.
      const narrow = vw < 900;
      const endH = narrow ? vh * 0.36 : vh * 0.7;
      const endScale = endH / H;
      const startScale = Math.max((vw * 1.02) / 495, (vh * 1.3) / 1000); // widest band ≈ screen width, so yellow edges show from the first scroll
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
    function size() {
      vw = hero.clientWidth; vh = hero.clientHeight; dpr = Math.min(2, devicePixelRatio || 1);
      canvas.width = Math.round(vw * dpr); canvas.height = Math.round(vh * dpr);
      last = -1; draw();
    }
    const request = () => { if (!queued) { queued = true; raf = requestAnimationFrame(draw); } };
    addEventListener("scroll", request, { passive: true });
    addEventListener("resize", size);
    size();
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", request);
      removeEventListener("resize", size);
      runway.classList.remove("is-live");
    };
  }, [runwayRef, heroRef, canvasRef]);
}

export default function HomeHero({ banners = [] }) {
  const slides = banners.map(toSlide);
  const [cur, setCur] = useState(0);
  const [ready, setReady] = useState(false);
  const runway = useRef(null), hero = useRef(null), canvas = useRef(null);
  useIsland(runway, hero, canvas);

  // each slide change replays the title animation, then moves on after 6 s
  useEffect(() => {
    if (!slides.length) return;
    setReady(false);
    let r2;
    const r1 = requestAnimationFrame(() => { r2 = requestAnimationFrame(() => setReady(true)); });
    const t = setTimeout(() => setCur(c => (c + 1) % slides.length), 6000);
    return () => { cancelAnimationFrame(r1); cancelAnimationFrame(r2); clearTimeout(t); };
  }, [cur, slides.length]);

  if (!slides.length) return null;

  const s = slides[cur % slides.length];
  return (
    <div className="hero-runway" ref={runway}>
      <section className={`hero on-dark${ready ? " is-ready" : ""}`} ref={hero} aria-roledescription="carousel" aria-label="Highlights">
        <div className="hero__grid"></div>
        <div className="hero__media">
          {slides.map((sl, i) => <Ph key={i} label={`${sl.label} · hero banner · slide ${i + 1}`} photo={sl.photo} tone={sl.tone} className={i === cur ? "is-active" : ""} data-i={i} />)}
        </div>
        <canvas className="hero__mask" ref={canvas} aria-hidden="true"></canvas>
        <div className="hero__final" aria-hidden="true">
          <div className="container"><div className="hero__final-inner">
            <h2>Building in Sri Lanka <em>since 1960</em></h2>
            <p>Construction, piling, transport and steel, grown from a transport company founded in 1960.</p>
            <dl className="hero__figs">
              <div><dt>60+</dt><dd>Years building</dd></div>
              <div><dt>11</dt><dd>BAUER piling rigs</dd></div>
              <div><dt>4</dt><dd>Specialist companies</dd></div>
            </dl>
          </div></div>
        </div>
        <div className="hero__edge"></div>
        <div className="hero__content"><div className="container"><div className="hero__copy">
          {/* the page heading stays fixed; the rotating slide titles keep their look but are not headings (SEO review, Dec 2026) */}
          <h1 className="eyebrow">Piling, construction, crane hire and steel buildings in Sri Lanka</h1>
          <p className="hero__title">{s.lines.map((l, i) => <span className="line" key={cur + "-" + i}><span style={{ "--l": i }}>{i === 1 ? <em>{l}</em> : l}</span></span>)}</p>
          <p className="lead">{s.sub}</p>
          <div className="hero__actions">
            <A className="btn btn--lg" href={s.cta1[1]}>{s.cta1[0]} <Icon name="arrow" /></A>
            <A className="btn btn--outline btn--lg" href={s.cta2[1]}>{s.cta2[0]}</A>
          </div>
        </div></div></div>
      </section>
    </div>
  );
}
