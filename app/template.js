"use client";
/* Page transition. Next.js remounts this template on every navigation:
   the page content fades and rises in, and after a click between pages a navy
   panel with the DPJ logo lifts away to reveal the new page. No panel on the
   first load, under reduced motion or with ?capture. */
import { useLayoutEffect, useState } from "react";

export default function Template({ children }) {
  const [curtain, setCurtain] = useState(false);

  useLayoutEffect(() => {
    // Runs before paint, so the panel is in place before the new page shows. Only a change of
    // address counts: the first load, reloads and development remounts keep the same address.
    const here = location.pathname + location.search, prev = window.__dpjPath;
    window.__dpjPath = here;
    if (!prev || prev === here) return;
    setCurtain(true);
    const t = setTimeout(() => setCurtain(false), 1200); // safety: never leave the panel up
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      {curtain ? (
        <div className="pt-curtain" aria-hidden="true" onAnimationEnd={e => e.target === e.currentTarget && setCurtain(false)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/img/dpj-logo.svg" alt="" width="110" height="81" />
        </div>
      ) : null}
      <div className="pt-page">{children}</div>
    </>
  );
}
