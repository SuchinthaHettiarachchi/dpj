"use client";
/* Our values as a scroll story (client design, Dec 2026): a sticky photo on the left
   changes as each value scrolls through the middle of the screen. On phones each value
   shows its own photo instead. */
import { useEffect, useRef, useState } from "react";

export default function ValuesStory({ values }) {
  const [on, setOn] = useState(0);
  const rows = useRef([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      es => es.forEach(e => { if (e.isIntersecting) setOn(rows.current.indexOf(e.target)); }),
      { rootMargin: "-45% 0px -45% 0px" }
    );
    rows.current.forEach(r => r && io.observe(r));
    return () => io.disconnect();
  }, []);

  const go = i => {
    setOn(i);
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    rows.current[i]?.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "center" });
  };

  return (
    <div className="vstory">
      <div className="vstage" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {values.map((v, i) => <img key={v.title} className={i === on ? "on" : ""} src={v.photo} alt="" loading={i ? "lazy" : "eager"} />)}
        <div className="vprog">{values.map((v, i) => <span key={v.title} className={i <= on ? "done" : ""}><i></i></span>)}</div>
      </div>
      <ol className="vlist">
        {values.map((v, i) => (
          <li key={v.title} ref={el => (rows.current[i] = el)} className={`vrow${i === on ? " on" : ""}`} tabIndex={0}
            onClick={() => go(i)} onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(i); } }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <div className="vimg"><img src={v.photo} alt={v.alt} loading="lazy" /></div>
            <h3>{v.title}. <em>{v.line}</em></h3>
            <p className="vdesc">{v.text}</p>
            <div className="vproof"><b>{v.n}{v.unit ? <span>{v.unit}</span> : null}</b><p>{v.proof}</p></div>
          </li>
        ))}
      </ol>
    </div>
  );
}
