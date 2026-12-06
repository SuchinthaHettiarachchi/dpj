"use client";
/* Small scroll-driven helpers: timeline progress line, privacy policy table of contents */
import { useEffect, useRef, useState } from "react";

/* Timeline whose progress line follows the scroll position */
export function Timeline({ children }) {
  const tl = useRef(null), bar = useRef(null);
  useEffect(() => {
    const upd = () => {
      const r = tl.current.getBoundingClientRect();
      const v = Math.min(1, Math.max(0, (innerHeight * 0.6 - r.top) / r.height));
      bar.current.style.setProperty("--p", v * 100 + "%");
    };
    addEventListener("scroll", upd, { passive: true }); upd();
    return () => removeEventListener("scroll", upd);
  }, []);
  return <div className="timeline" ref={tl}><span className="timeline__progress" ref={bar}></span>{children}</div>;
}

/* Table of contents that highlights the section on screen */
export function Toc({ items }) {
  const [active, setActive] = useState(items[0]?.[0]);
  useEffect(() => {
    const spy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setActive(e.target.id); }), { rootMargin: "-30% 0px -60% 0px" });
    items.forEach(([id]) => { const el = document.getElementById(id); if (el) spy.observe(el); });
    return () => spy.disconnect();
  }, [items]);
  return (
    <nav className="toc" aria-label="On this page">
      <h6>On this page</h6>
      <ol>{items.map(([id, label]) => <li key={id}><a href={`#${id}`} className={active === id ? "is-active" : undefined}>{label}</a></li>)}</ol>
    </nav>
  );
}
