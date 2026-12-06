"use client";
/* Project gallery with lightbox (next / previous / close, arrow keys, Esc) */
import { useEffect, useRef, useState } from "react";
import { Icon, Ph } from "./ui";

export default function Gallery({ items }) {
  const [open, setOpen] = useState(null); // index or null
  const closeBtn = useRef(null);
  const go = n => setOpen((n + items.length) % items.length);

  useEffect(() => {
    if (open === null) return;
    document.documentElement.style.overflow = "hidden";
    closeBtn.current?.focus();
    const key = e => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen(i => (i + 1) % items.length);
      if (e.key === "ArrowLeft") setOpen(i => (i - 1 + items.length) % items.length);
    };
    addEventListener("keydown", key);
    return () => { removeEventListener("keydown", key); document.documentElement.style.overflow = ""; };
  }, [open, items.length]);

  const it = open !== null ? items[open] : null;
  return (
    <>
      <div className="gallery">
        {items.map(([cap, tone], i) => (
          <button key={i} className={`g${i + 1}`} aria-label={`Open photo ${i + 1}: ${cap}`} data-reveal="" style={{ "--i": i % 3 }} onClick={() => setOpen(i)}>
            <Ph label={cap} tone={tone} seed={i} />
          </button>
        ))}
      </div>
      <div className={`lightbox${it ? " is-open" : ""}`} role="dialog" aria-modal="true" aria-label="Image gallery" onClick={e => e.target === e.currentTarget && setOpen(null)}>
        <button ref={closeBtn} className="icon-btn lightbox__close" aria-label="Close gallery" onClick={() => setOpen(null)}><Icon name="x" /></button>
        <button className="icon-btn lightbox__prev" aria-label="Previous image" onClick={() => go(open - 1)}><Icon name="arrowLeft" /></button>
        <button className="icon-btn lightbox__next" aria-label="Next image" onClick={() => go(open + 1)}><Icon name="arrow" /></button>
        <div className="lightbox__stage">
          <div className="lb-img">{it ? <Ph label={it[0]} tone={it[1]} seed={open} /> : null}</div>
          <div className="lightbox__bar"><span className="lb-cap">{it?.[0]}</span><span className="lb-count">{it ? `${open + 1} / ${items.length}` : ""}</span></div>
        </div>
      </div>
    </>
  );
}
