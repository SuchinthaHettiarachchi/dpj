"use client";
/* Runs the motion layer after every page render, plus the WhatsApp button and the palette picker */
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { observe, bindScrollEffects, refreshScrollEffects } from "@/lib/motion";
import DPJ from "@/lib/data";
import { Icon } from "./ui";

export function Effects() {
  const pathname = usePathname();
  useEffect(() => {
    if (new URLSearchParams(location.search).has("capture")) document.documentElement.classList.add("capture");
    const id = requestAnimationFrame(() => { observe(document); bindScrollEffects(); refreshScrollEffects(); });
    return () => cancelAnimationFrame(id);
  }, [pathname]);
  return null;
}

export function WhatsApp() {
  const [pulse, setPulse] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setPulse(true), matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 5000);
    return () => clearTimeout(t);
  }, []);
  const msg = encodeURIComponent("Hello DPJ Group, I'd like to know more about your services.");
  return (
    <a className={`wa${pulse ? " pulse" : ""}`} href={`https://wa.me/${DPJ.contact.whatsapp}?text=${msg}`} target="_blank" rel="noopener" aria-label="Chat with DPJ Group on WhatsApp">
      <Icon name="whatsapp" /><span className="wa__tip">Chat with us on WhatsApp</span>
    </a>
  );
}

/* Colour palette picker: three options for the client to choose from (26 Nov).
   Remove once DPJ picks one. The head script sets the saved palette before first paint. */
const PALETTES = [["navy", "Navy & orange", ["#1F3A68", "#56657A", "#F28C28"]], ["coal", "Coal & yellow", ["#161616", "#6B6A66", "#F5B800"]], ["forest", "Forest & beige", ["#2F5D3F", "#A9C29F", "#C69C6D"]]];
export function PalettePicker() {
  const [cur, setCur] = useState(null);
  useEffect(() => { setCur(document.documentElement.dataset.palette || "navy"); }, []);
  const set = k => {
    document.documentElement.dataset.palette = k;
    try { localStorage.setItem("dpj-palette", k); } catch {}
    setCur(k);
    dispatchEvent(new Event("dpj-palette"));
  };
  return (
    <div className="palette" role="group" aria-label="Colour palette preview">
      <span className="palette__label">Palette</span>
      {PALETTES.map(([k, l, c]) => (
        <button key={k} type="button" aria-pressed={cur === k} title={l} onClick={() => set(k)}>
          <i style={{ background: c[0] }} /><i style={{ background: c[1] }} /><i style={{ background: c[2] }} /><span>{l}</span>
        </button>
      ))}
    </div>
  );
}
