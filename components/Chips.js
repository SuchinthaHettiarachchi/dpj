"use client";
/* Filter chips with a sliding "active" thumb */
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

export default function Chips({ items, value, onPick, className = "chips", style, label, role = "toolbar", as }) {
  const wrap = useRef(null), thumb = useRef(null);
  const [instant, setInstant] = useState(true);

  const move = useCallback(() => {
    const b = wrap.current?.querySelector('[aria-pressed="true"]'), t = thumb.current;
    if (!b || !t) return;
    t.style.width = b.offsetWidth + "px";
    t.style.transform = `translateX(${b.offsetLeft}px)`;
  }, []);

  useLayoutEffect(() => {
    const t = thumb.current;
    if (instant && t) { t.style.transition = "none"; move(); void t.offsetWidth; t.style.transition = ""; setInstant(false); }
    else move();
  }, [value, move, instant]);

  useEffect(() => {
    addEventListener("resize", move);
    document.fonts?.ready.then(move);
    return () => removeEventListener("resize", move);
  }, [move]);

  return (
    <div className={className} ref={wrap} role={role} aria-label={label} style={style}>
      <span className="chips__thumb" ref={thumb} style={{ left: 0 }}></span>
      {items.map(it => as
        ? as(it, it.value === value)
        : (
          <button key={it.value} className="chip" data-value={it.value} aria-pressed={it.value === value} onClick={() => onPick(it.value)}>
            {it.label}{it.count != null ? <span className="count">{it.count}</span> : null}
          </button>
        ))}
    </div>
  );
}
