/* Advanced, low-key effects (Dec 2026): inertia scrolling, scroll-speed skew on photos,
   magnetic buttons and a yellow spotlight on cards.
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

/* ── Magnetic buttons and card spotlight ── */
const MAGNET = ".btn--lg, .icon-btn, .wa, .nav .btn";
const SPOT = ".service, .value, .dcard, .cta-card--dark, .titleblock > div";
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
  bindPointerFx();
}
