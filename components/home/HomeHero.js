"use client";
/* Home hero: rotating slides + the "island takeover" on scroll.
   The hero pins while you scroll. A DPJ-yellow layer closes in around a Sri Lanka-shaped window:
   the hero photos keep playing inside the island as it shrinks into an emblem, then the closing
   statement and key figures appear beside it. */
import { useEffect, useRef, useState } from "react";
import { A, Icon, Ph } from "../ui";
import { ISLAND_PATH } from "@/lib/island";

/* Hero slides: mirrors the CMS "Home page hero" fields */
const slides = [
  { tab: "DPJ Group", lines: ["Building in Sri Lanka", "since <em>1960</em>"], sub: "Four companies covering construction, piling, transport and steel, grown from one vehicle at the Colombo Port.", cta1: ["Explore our projects", "/projects"], cta2: ["Our story", "/our-story"], tone: "ink" },
  { tab: "Construction", lines: ["Buildings and", "<em>civil works</em>"], sub: "DPJ Construction, a CIDA Grade C4 contractor, builds for public and private clients, from pumping stations to commercial buildings.", cta1: ["DPJ Construction", "/construction"], cta2: ["Construction projects", "/projects?category=construction"], tone: "steel" },
  { tab: "Piling & Steel", lines: ["Piling and", "structural <em>steel</em>"], sub: "11 BAUER piling rigs, including South Asia's largest, and pre-engineered steel buildings from GB Industrial, Vietnam.", cta1: ["DPJ Piling", "/piling"], cta2: ["DPJ Steel", "/steel"], tone: "sand" },
  { tab: "Transport", lines: ["Cranes and", "<em>heavy haulage</em>"], sub: "Mobile cranes up to 250 tons, heavy machinery and container haulage, from the company where DPJ began in 1960.", cta1: ["DPJ Transport", "/transport"], cta2: ["Contact dispatch", "/contact"], tone: "terra" }
];
const TAB_ICONS = ["sitemap", "building", "piling", "truck"];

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
    let FILL = getComputedStyle(document.documentElement).getPropertyValue("--island").trim() || "#F5B800";

    const ctx = canvas.getContext("2d");
    const copy = hero.querySelector(".hero__content");
    const tabs = hero.querySelector(".hero__tabs");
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
      if (tabs) tabs.style.opacity = 1 - fade;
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
    const repaint = () => { FILL = getComputedStyle(document.documentElement).getPropertyValue("--island").trim() || FILL; last = -1; request(); };
    addEventListener("scroll", request, { passive: true });
    addEventListener("resize", size);
    addEventListener("dpj-palette", repaint);
    size();
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", request);
      removeEventListener("resize", size);
      removeEventListener("dpj-palette", repaint);
      runway.classList.remove("is-live");
    };
  }, [runwayRef, heroRef, canvasRef]);
}

export default function HomeHero() {
  const [cur, setCur] = useState(0);
  const [ready, setReady] = useState(false);
  const runway = useRef(null), hero = useRef(null), canvas = useRef(null);
  useIsland(runway, hero, canvas);

  // each slide change replays the title animation, then moves on after 6 s
  useEffect(() => {
    setReady(false);
    let r2;
    const r1 = requestAnimationFrame(() => { r2 = requestAnimationFrame(() => setReady(true)); });
    const t = setTimeout(() => setCur(c => (c + 1) % slides.length), 6000);
    return () => { cancelAnimationFrame(r1); cancelAnimationFrame(r2); clearTimeout(t); };
  }, [cur]);

  const s = slides[cur];
  return (
    <div className="hero-runway" ref={runway}>
      <section className={`hero on-dark${ready ? " is-ready" : ""}`} ref={hero} aria-roledescription="carousel" aria-label="Highlights">
        <div className="hero__grid"></div>
        <div className="hero__media">
          {slides.map((sl, i) => <Ph key={i} label={`Hero video / photo · slide ${i + 1}`} tone={sl.tone} className={i === cur ? "is-active" : ""} data-i={i} />)}
        </div>
        <canvas className="hero__mask" ref={canvas} aria-hidden="true"></canvas>
        <div className="hero__final" aria-hidden="true">
          <div className="container"><div className="hero__final-inner">
            <h2>Building in Sri Lanka <em>since 1960</em></h2>
            <p>Construction, piling, transport and steel, grown from one vehicle at the Colombo Port.</p>
            <dl className="hero__figs">
              <div><dt>60+</dt><dd>Years building</dd></div>
              <div><dt>11</dt><dd>BAUER piling rigs</dd></div>
              <div><dt>4</dt><dd>Specialist companies</dd></div>
            </dl>
          </div></div>
        </div>
        <div className="hero__edge"></div>
        <div className="hero__badge" aria-hidden="true">
          <svg className="ring" viewBox="0 0 152 152"><defs><path id="c" d="M76 76m-66 0a66 66 0 1 1 132 0a66 66 0 1 1-132 0" /></defs><text fontFamily="Inter" fontSize="10.5" fontWeight="600" letterSpacing="3.4" fill="#F5B800"><textPath href="#c">DPJ GROUP OF COMPANIES · SINCE 1960 ·</textPath></text></svg>
          <div><b>60+</b><small>Years</small></div>
        </div>
        <div className="hero__content"><div className="container"><div className="hero__copy">
          <p className="eyebrow">DPJ Group of Companies</p>
          <h1>{s.lines.map((l, i) => <span className="line" key={cur + "-" + i}><span style={{ "--l": i }} dangerouslySetInnerHTML={{ __html: l }} /></span>)}</h1>
          <p className="lead">{s.sub}</p>
          <div className="hero__actions">
            <A className="btn btn--lg" href={s.cta1[1]}>{s.cta1[0]} <Icon name="arrow" /></A>
            <A className="btn btn--outline btn--lg" href={s.cta2[1]}>{s.cta2[0]}</A>
          </div>
        </div></div></div>
        {/* tabs are hidden by the 26 Nov direction; kept for the CMS slide order */}
        <div className="container"><div className="hero__tabs" role="tablist">
          {slides.map((sl, i) => (
            <button key={i} className={`hero__tab${i === cur && ready ? " is-active" : ""}`} role="tab" aria-selected={i === cur} onClick={() => setCur(i)}>
              <b><Icon name={TAB_ICONS[i]} />{sl.tab}</b>
            </button>
          ))}
        </div></div>
      </section>
    </div>
  );
}
