/* Advanced, low-key effects (Dec 2026): inertia scrolling, scroll-speed skew on photos,
   a follow cursor that says "View" over cards, magnetic buttons and a yellow spotlight on cards.
   Desktop mouse/trackpad only; nothing runs under reduced motion or ?capture. */

const fine = () => matchMedia("(hover: hover) and (pointer: fine)").matches;
const still = () => document.documentElement.classList.contains("capture") || matchMedia("(prefers-reduced-motion: reduce)").matches;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/* ── Inertia scrolling: the wheel eases the page to its target instead of jumping ── */
let target = 0, current = 0, rafScroll = 0, gliding = false;
const maxY = () => document.documentElement.scrollHeight - innerHeight;
const NATIVE = ".drawer, .lightbox, .dd, textarea, select, [data-native-scroll]";

function glide() {
  current += (target - current) * 0.11;
  if (Math.abs(target - current) < 0.4) current = target;
  scrollTo({ top: current, behavior: "instant" });
  if (current !== target) rafScroll = requestAnimationFrame(glide);
  else { rafScroll = 0; gliding = false; }
}

function bindSmoothScroll() {
  target = current = scrollY;
  addEventListener("wheel", e => {
    if (e.ctrlKey || e.defaultPrevented || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    if (e.target.closest?.(NATIVE) || document.documentElement.style.overflow === "hidden") return;
    e.preventDefault();
    if (!gliding) target = current = scrollY;
    target = clamp(target + e.deltaY * (e.deltaMode === 1 ? 40 : 1), 0, maxY());
    gliding = true;
    if (!rafScroll) rafScroll = requestAnimationFrame(glide);
  }, { passive: false });
  // keyboard, scrollbar, links: follow the page instead of fighting it
  addEventListener("scroll", () => { if (!gliding) target = current = scrollY; }, { passive: true });
}

export function resetScroll() {
  cancelAnimationFrame(rafScroll); rafScroll = 0; gliding = false;
  target = current = scrollY;
}

/* ── Scroll-speed skew: photos lean slightly with fast scrolling, then settle ── */
function bindSkew() {
  const root = document.documentElement;
  let last = scrollY, v = 0, raf = 0;
  const tick = () => {
    const y = scrollY;
    v += ((y - last) - v) * 0.2;
    last = y;
    const skew = clamp(v * -0.025, -1.1, 1.1);
    root.style.setProperty("--fx-skew", `${skew.toFixed(3)}deg`);
    if (Math.abs(v) > 0.05) raf = requestAnimationFrame(tick);
    else { root.style.setProperty("--fx-skew", "0deg"); raf = 0; }
  };
  addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(tick); }, { passive: true });
}

/* ── Follow cursor: a ring that trails the pointer, grows on links, says "View" on cards ── */
function bindCursor() {
  const ring = document.createElement("div");
  ring.className = "fx-cursor"; ring.setAttribute("aria-hidden", "true");
  ring.innerHTML = "<span></span>";
  document.body.appendChild(ring);
  const label = ring.firstChild;
  let x = -100, y = -100, cx = -100, cy = -100, raf = 0;
  const loop = () => {
    cx += (x - cx) * 0.18; cy += (y - cy) * 0.18;
    ring.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
    raf = Math.abs(x - cx) + Math.abs(y - cy) > 0.1 ? requestAnimationFrame(loop) : 0;
  };
  addEventListener("pointermove", e => {
    if (e.pointerType !== "mouse") return;
    x = e.clientX; y = e.clientY;
    ring.classList.add("is-on");
    const card = e.target.closest?.(".pcard, .post, .scard, .gallery button, .dcard");
    const link = !card && e.target.closest?.("a, button, [role=tab], label, input, select, textarea");
    ring.classList.toggle("is-card", !!card);
    ring.classList.toggle("is-link", !!link);
    ring.classList.toggle("is-dark", !!e.target.closest?.(".on-dark, .section--dark, .nav, .fcta, .hero"));
    label.textContent = card ? (card.matches(".gallery button") ? "Enlarge" : "View") : "";
    if (!raf) raf = requestAnimationFrame(loop);
  }, { passive: true });
  document.addEventListener("pointerleave", () => ring.classList.remove("is-on"));
  addEventListener("pointerdown", () => ring.classList.add("is-down"));
  addEventListener("pointerup", () => ring.classList.remove("is-down"));
}

/* ── Magnetic buttons and card spotlight ── */
const MAGNET = ".btn--lg, .icon-btn, .wa, .nav .btn";
const SPOT = ".service, .value, .dcard, .cta-card, .titleblock > div";
function bindPointerFx() {
  let mag = null;
  const release = () => { if (mag) { mag.style.translate = ""; mag.classList.remove("is-magnet"); mag = null; } };
  addEventListener("pointermove", e => {
    if (e.pointerType !== "mouse") return;
    const m = e.target.closest?.(MAGNET);
    if (m !== mag) release();
    if (m) {
      mag = m; m.classList.add("is-magnet");
      const r = m.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
      m.style.translate = `${(dx * 0.22).toFixed(1)}px ${(dy * 0.3).toFixed(1)}px`;
    }
    const s = e.target.closest?.(SPOT);
    if (s) { const r = s.getBoundingClientRect(); s.style.setProperty("--mx", `${e.clientX - r.left}px`); s.style.setProperty("--my", `${e.clientY - r.top}px`); }
  }, { passive: true });
  document.addEventListener("pointerleave", release);
}

let bound = false;
export function bindFx() {
  if (bound || still()) return;
  bound = true;
  bindSkew();
  if (!fine()) return;
  document.documentElement.classList.add("fx-fine");
  bindSmoothScroll();
  bindCursor();
  bindPointerFx();
}
