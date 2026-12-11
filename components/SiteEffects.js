"use client";
/* Runs the motion layer after every page render, plus the WhatsApp button */
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { observe, bindScrollEffects, refreshScrollEffects } from "@/lib/motion";
import { bindFx, resetScroll } from "@/lib/fx";
import DPJ from "@/lib/data";
import { Icon } from "./ui";

export function Effects() {
  const pathname = usePathname();
  useEffect(() => {
    if (new URLSearchParams(location.search).has("capture")) document.documentElement.classList.add("capture");
    resetScroll();
    const id = requestAnimationFrame(() => { observe(document); bindScrollEffects(); bindFx(); refreshScrollEffects(); });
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
