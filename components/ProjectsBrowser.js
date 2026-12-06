"use client";
/* Projects grid with subsidiary filter. Design states: ?category=piling · ?state=loading · ?state=empty */
import { useEffect, useRef, useState } from "react";
import DPJ from "@/lib/data";
import { observe } from "@/lib/motion";
import Chips from "./Chips";
import { Icon, ProjectCard } from "./ui";
import LoadingButton from "./LoadingButton";

const cats = [["all", "All"], ...DPJ.subsidiaries.map(s => [s.slug, s.short])];
const counts = k => (k === "all" ? DPJ.projects.length : DPJ.projects.filter(p => p.sub === k).length);

export default function ProjectsBrowser({ initialCategory, state }) {
  const start = cats.some(c => c[0] === initialCategory) ? initialCategory : "all";
  const [chip, setChip] = useState(start);   // highlighted chip (moves at once)
  const [cat, setCat] = useState(start);     // category the grid shows (after the fade out)
  const [out, setOut] = useState(false);
  const grid = useRef(null), timer = useRef();
  const empty = state === "empty";

  useEffect(() => { setChip(start); setCat(start); }, [start]);
  useEffect(() => () => clearTimeout(timer.current), []);

  const pick = k => {
    setChip(k);
    const url = new URL(location.href);
    k === "all" ? url.searchParams.delete("category") : url.searchParams.set("category", k);
    history.replaceState(history.state, "", url);
    setOut(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setCat(k);
      requestAnimationFrame(() => { setOut(false); if (grid.current) observe(grid.current); });
    }, 220);
  };

  const show = p => (cat === "all" || p.sub === cat) && !(empty && cat === "steel");
  const n = DPJ.projects.filter(show).length;

  return (
    <>
      <div className="filterbar"><div className="container">
        <Chips items={cats.map(([k, l]) => ({ value: k, label: l, count: empty && k === "steel" ? 0 : counts(k) }))} value={chip} onPick={pick} label="Filter projects by subsidiary" />
        <p className="result-count" aria-live="polite">Showing <b>{state === "loading" ? 0 : n}</b> projects</p>
      </div></div>

      <section className="section">
        <div className="container">
          {state === "loading" ? (
            <div className="pgrid">
              {Array.from({ length: 6 }, (_, i) => (
                <div key={i}><div className="skeleton" style={{ aspectRatio: "4/3", borderRadius: "16px 16px 0 0" }}></div>
                  <div style={{ padding: 20, border: "1px solid var(--color-border)", borderTop: 0, borderRadius: "0 0 16px 16px", background: "#fff", display: "grid", gap: 12 }}>
                    <div className="skeleton" style={{ height: 24, width: "40%" }}></div><div className="skeleton" style={{ height: 28 }}></div><div className="skeleton" style={{ height: 28, width: "70%" }}></div>
                  </div></div>
              ))}
            </div>
          ) : (
            <div className={`pgrid${cat === "all" ? " pgrid--featured" : ""}`} ref={grid}>
              {DPJ.projects.map((p, i) => <ProjectCard key={p.slug} p={p} i={i} hidden={!show(p)} out={out} />)}
            </div>
          )}
          <div className="empty" hidden={n !== 0 || state === "loading"}>
            <div className="empty__icon"><Icon name="search" /></div>
            <h4>No projects in this category yet</h4>
            <p>We&apos;re adding new work regularly. Try another subsidiary or view all projects.</p>
            <button className="btn btn--dark" onClick={() => pick("all")}>View all projects</button>
          </div>
          <div className="load-more" hidden={n === 0}>
            <div className="load-more__bar"><span style={{ width: "100%" }}></span></div>
            <small>You&apos;ve viewed {n} of {n} projects</small>
            <LoadingButton reset={1200}>Load more projects</LoadingButton>
          </div>
        </div>
      </section>
    </>
  );
}
