"use client";
/* Board of directors: chips that jump to each leadership group, with scroll-spy */
import { useEffect, useState } from "react";
import Chips from "./Chips";

export default function LeaderChips({ groups }) {
  const [cur, setCur] = useState("general");
  const id = k => (k === "general" ? "general-leadership" : `${k}-leadership`);

  useEffect(() => {
    const fromHash = location.hash.replace("#", "").replace("-leadership", "");
    if (groups.some(g => g[0] === fromHash)) {
      setCur(fromHash);
      setTimeout(() => document.getElementById(id(fromHash))?.scrollIntoView(), 50);
    }
    const spy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setCur(e.target.id.replace("-leadership", "")); }), { rootMargin: "-40% 0px -55% 0px" });
    document.querySelectorAll(".leader-group").forEach(g => spy.observe(g));
    return () => spy.disconnect();
  }, [groups]);

  return (
    <Chips
      items={groups.map(([k, l]) => ({ value: k, label: l.replace(" leadership", "") }))}
      value={cur}
      onPick={k => { setCur(k); document.getElementById(id(k))?.scrollIntoView({ behavior: "smooth" }); }}
      role={undefined}
    />
  );
}
