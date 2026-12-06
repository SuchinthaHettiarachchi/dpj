"use client";
/* Reading progress bar along the top of an article */
import { useEffect, useRef } from "react";

export default function ReadProgress() {
  const bar = useRef(null);
  useEffect(() => {
    const on = () => { const h = document.documentElement; bar.current?.style.setProperty("--p", (scrollY / (h.scrollHeight - innerHeight)) * 100 + "%"); };
    addEventListener("scroll", on, { passive: true }); on();
    return () => removeEventListener("scroll", on);
  }, []);
  return <div className="read-progress" ref={bar}></div>;
}
