/* Motion layer (client feedback 26 Nov: more animation everywhere). Browser-only.
   Adds reveals to grids, headings and photos that were not tagged by hand, splits headings
   into words, unmasks photos as they enter, and counts numbers up. Off under reduced motion
   and ?capture (everything visible, for screenshots and Figma imports). */

let io, io2, co;
const isStill = () => document.documentElement.classList.contains("capture") || matchMedia("(prefers-reduced-motion: reduce)").matches;

const SKIP = ".hero-runway, .hero, .nav, .drawer, .lightbox";
const STAGGER = ".grid, .pgrid, .caps, .values, .stats, .cta-duo, .fcard__cols, .cdir, .services, .chair-card ul, .hero__figs";
const AUTO = "main .section-head > div > *, main .section-head > a, main .section-head > div + div, main section h2, main section .lead, main .stat-block, .fcta h2, .fcta p, .fcta__actions, .fcard";

const LISTS = "main .article ul, main .article ol, .fleet, .partner__lists ul, .titleblock, .reg-strip + ul, .jobs, .fcard ul";
const TILT = ".pcard, .post, .scard, .dcard, .service, .value, .cta-card";

function splitWords(h) {
  if (h.dataset.split) return;
  h.dataset.split = "1";
  let n = 0;
  const walk = node => [...node.childNodes].forEach(c => {
    if (c.nodeType === 3) {
      const frag = document.createDocumentFragment();
      c.textContent.split(/(\s+)/).forEach(part => {
        if (!part) return;
        if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
        const w = document.createElement("span"); w.className = "w";
        const inner = document.createElement("span"); inner.style.setProperty("--w", n++); inner.textContent = part;
        w.appendChild(inner); frag.appendChild(w);
      });
      c.replaceWith(frag);
    } else if (c.nodeType === 1 && !c.classList.contains("todo") && c.tagName !== "BR") walk(c);
  });
  walk(h);
}

function motion(root) {
  if (isStill()) return;
  root.querySelectorAll(STAGGER).forEach(g => {
    if (g.closest(SKIP)) return;
    [...g.children].forEach((c, i) => {
      if (!c.hasAttribute("data-reveal") && !c.closest("[data-reveal]:not(.grid):not(.pgrid)")) { c.setAttribute("data-reveal", ""); c.style.setProperty("--i", i % 6); }
    });
  });
  root.querySelectorAll(AUTO).forEach(el => { if (!el.closest("[data-reveal]") && !el.closest(SKIP)) el.setAttribute("data-reveal", ""); });
  root.querySelectorAll("main section h2, .page-hero h1, .sub-hero h1, .chair-hero h1, .article-hero h1, .fcta h2").forEach(h => {
    if (h.closest(SKIP)) return;
    splitWords(h); h.classList.add("words-rise"); io2.observe(h);
  });
  // lists and fact blocks: children slide in one by one
  root.querySelectorAll(LISTS).forEach(l => {
    if (l.closest(SKIP) || l.classList.contains("m-list")) return;
    l.classList.add("m-list");
    [...l.children].forEach((c, k) => c.style.setProperty("--k", k % 10));
    io2.observe(l);
  });
  root.querySelectorAll(TILT).forEach(c => c.classList.add("tilt"));
  root.querySelectorAll(".ph").forEach(ph => {
    if (ph.closest(SKIP) || ph.classList.contains("ph-reveal")) return;
    ph.classList.add("ph-reveal"); io2.observe(ph);
  });
}

function setup() {
  if (io) return;
  io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
  io2 = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in-view"); io2.unobserve(e.target); } }), { rootMargin: "0px 0px -6% 0px" });
  co = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    co.unobserve(e.target);
    const el = e.target, end = +el.dataset.count, dur = 1300, t0 = performance.now();
    const f = n => (n >= 1000 ? n.toLocaleString("en-US") : n);
    if (isStill()) { el.textContent = f(end); return; }
    const tick = t => { const k = Math.min(1, (t - t0) / dur), v = Math.round(end * (1 - Math.pow(1 - k, 4))); el.textContent = f(v); if (k < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }), { threshold: 0.6 });
}

/* Call after content renders (page load, client navigation, filtering) */
export function observe(root = document) {
  setup();
  motion(root);
  root.querySelectorAll("[data-reveal]:not(.is-in)").forEach(el => io.observe(el));
  root.querySelectorAll("[data-count]:not([data-counted])").forEach(el => {
    el.dataset.counted = "1";
    if (document.documentElement.classList.contains("capture")) { const n = +el.dataset.count; el.textContent = n >= 1000 ? n.toLocaleString("en-US") : n; }
    else co.observe(el);
  });
}

/* Cards lean a few degrees toward the pointer (mouse and trackpad only) */
let tiltBound = false;
function bindTilt() {
  if (tiltBound || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  tiltBound = true;
  let card = null;
  const reset = () => { if (card) { card.classList.remove("is-tilting"); card.style.transform = ""; card = null; } };
  addEventListener("pointermove", e => {
    const c = e.target.closest?.(".tilt");
    if (c !== card) reset();
    if (!c) return;
    card = c; c.classList.add("is-tilting");
    const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    c.style.transform = `perspective(900px) rotateX(${(-y * 4).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-4px)`;
  }, { passive: true });
  document.addEventListener("pointerleave", reset);
}

/* Parallax on banner photos + scroll progress line in the navbar */
let scrollBound = false;
export function bindScrollEffects() {
  if (scrollBound || isStill()) return;
  scrollBound = true;
  bindTilt();
  let ticking = false;
  const frame = () => {
    ticking = false;
    document.querySelectorAll(".page-hero__bg .ph, .split-bleed__media .ph, .sub-hero__media .ph, .chair-hero__media .ph, .cta-card__big").forEach(el => {
      const r = el.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      el.style.translate = `0 ${((r.top + r.height / 2) - innerHeight / 2) * -0.08}px`;
    });
    const bar = document.querySelector(".nav__progress");
    if (bar) { const h = document.documentElement.scrollHeight - innerHeight; bar.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`; }
  };
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }, { passive: true });
  addEventListener("load", frame);
  frame();
}
export const refreshScrollEffects = () => dispatchEvent(new Event("scroll"));
