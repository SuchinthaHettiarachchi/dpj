"use client";
/* Floating navbar with dropdowns, mobile drawer and scroll progress line (FRD §2 navbar tabs) */
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import DPJ from "@/lib/data";
import { Icon, Logo, Socials } from "./ui";

const NAV = [
  { key: "subsidiaries", label: "Subsidiaries", wide: true, items: DPJ.subsidiaries.map(s => [`/${s.slug}`, s.short]) },
  { key: "projects", label: "Projects", items: [["/projects", "All projects"], ...DPJ.subsidiaries.map(s => [`/projects?category=${s.slug}`, s.short])] },
  { key: "insights", label: "Insights", items: [["/blog", "Blog"], ["/news", "News & CSR"]] },
  { key: "careers", label: "Careers", href: "/careers" },
  { key: "about", label: "About Us", items: [
    ["/our-story", "Our Story & Legacy"],
    ["/chairmans-message", "Chairman's Message"],
    ["/board-of-directors", "Board of Directors"],
    ["/vision-mission-values", "Vision & Mission, Values"],
    ["/group-overview", "Group Overview"]] }
];

const sectionOf = p => {
  const first = "/" + (p.split("/")[1] || "");
  if (DPJ.subsidiaries.some(s => "/" + s.slug === first)) return "subsidiaries";
  if (first === "/projects") return "projects";
  if (first === "/blog" || first === "/news") return "insights";
  if (first === "/careers") return "careers";
  if (NAV[4].items.some(([h]) => h === first)) return "about";
  return "";
};

function Dropdown({ n, current, pathname }) {
  const [open, setOpen] = useState(false);
  const btn = useRef(null), timer = useRef();
  useEffect(() => setOpen(false), [pathname]);
  return (
    <li
      className={`has-dd${open ? " is-open" : ""}`}
      onMouseEnter={() => { clearTimeout(timer.current); setOpen(true); }}
      onMouseLeave={() => { timer.current = setTimeout(() => setOpen(false), 120); }}
      onKeyDown={e => { if (e.key === "Escape") { setOpen(false); btn.current?.focus(); } }}
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}
    >
      <button ref={btn} className="nav__link" aria-expanded={open} aria-current={current ? "page" : undefined} onClick={() => setOpen(o => !o)}>
        {n.label}<Icon name="chev" />
      </button>
      <ul className={`dd${n.wide ? " dd--wide" : ""}`}>
        {n.items.map(([h, l]) => (
          <li key={h}><Link href={h} aria-current={h === pathname ? "page" : undefined}><span>{l}</span></Link></li>
        ))}
      </ul>
    </li>
  );
}

export default function Nav() {
  const pathname = usePathname();
  const section = sectionOf(pathname);
  const over = !/^\/(blog|news)\/.+/.test(pathname);
  const [scrolled, setScrolled] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [subOpen, setSubOpen] = useState({});
  const burger = useRef(null), closeBtn = useRef(null), first = useRef(true);

  useEffect(() => {
    const q = new URLSearchParams(location.search);
    const forced = q.get("nav") === "scrolled";
    const on = () => setScrolled(forced || scrollY > 24);
    addEventListener("scroll", on, { passive: true }); on();
    if (q.get("drawer") === "open") setDrawer(true);
    return () => removeEventListener("scroll", on);
  }, []);
  useEffect(() => { setDrawer(false); }, [pathname]);
  useEffect(() => {
    document.documentElement.style.overflow = drawer ? "hidden" : "";
    if (first.current) { first.current = false; return; }
    (drawer ? closeBtn : burger).current?.focus();
  }, [drawer]);

  return (
    <>
      <header className={`nav${over ? " nav--over" : ""}${scrolled ? " is-scrolled" : ""}`}>
        <div className="container nav__inner">
          <Logo />
          <ul className="nav__menu" role="list">
            {NAV.map(n => n.items
              ? <Dropdown key={n.key} n={n} current={section === n.key} pathname={pathname} />
              : <li key={n.key}><Link className="nav__link" href={n.href} aria-current={section === n.key ? "page" : undefined}>{n.label}</Link></li>)}
          </ul>
          <div className="nav__cta">
            <Link className="navcta" href="/contact"><span className="navcta__text">Contact us</span><span className="navcta__arrow"><Icon name="arrow" /></span></Link>
          </div>
          <button ref={burger} className="nav__burger" aria-label="Open menu" aria-controls="drawer" aria-expanded={drawer} onClick={() => setDrawer(true)}><span></span><span></span></button>
        </div>
        <span className="nav__progress" aria-hidden="true"></span>
      </header>

      <div className={`drawer${drawer ? " is-open" : ""}`} id="drawer" onKeyDown={e => e.key === "Escape" && setDrawer(false)}>
        <div className="drawer__scrim" onClick={() => setDrawer(false)}></div>
        <aside className="drawer__panel" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="drawer__head"><Logo /><button ref={closeBtn} className="drawer__close" aria-label="Close menu" onClick={() => setDrawer(false)}><Icon name="x" /></button></div>
          <div className="drawer__body">
            <ul className="drawer__list">
              {NAV.map((n, i) => n.items ? (
                <li key={n.key} style={{ "--i": i }}>
                  <button className="drawer__row" aria-expanded={!!subOpen[n.key]} onClick={() => setSubOpen(o => ({ ...o, [n.key]: !o[n.key] }))}>{n.label}<Icon name="plus" /></button>
                  <div className={`drawer__sub${subOpen[n.key] ? " is-open" : ""}`}><div>{n.items.map(([h, l]) => <Link key={h} href={h}>{l}</Link>)}</div></div>
                </li>
              ) : (
                <li key={n.key} style={{ "--i": i }}><Link className="drawer__row" href={n.href} aria-current={section === n.key ? "page" : undefined}>{n.label}<Icon name="arrow" /></Link></li>
              ))}
            </ul>
          </div>
          <div className="drawer__foot"><Link className="btn" href="/contact">Contact us <Icon name="arrow" /></Link><Socials /></div>
        </aside>
      </div>
    </>
  );
}
