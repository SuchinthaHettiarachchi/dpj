"use client";
/* Projects grid with a company filter and a Completed / Ongoing sub-filter.
   Shows 6 projects, then 6 more each time "Show more" is pressed (client feedback, Dec 2026).
   Design states: ?category=piling · ?status=ongoing · ?state=loading · ?state=empty */
import { useEffect, useRef, useState } from "react";
import DPJ from "@/lib/data";
import { observe } from "@/lib/motion";
import Chips from "./Chips";
import { Icon, ProjectCard } from "./ui";

const cats = [["all", "All"], ...DPJ.subsidiaries.map(s => [s.slug, s.short])];
const statuses = [["all", "All"], ["completed", "Completed"], ["ongoing", "Ongoing"]];
const PAGE = 6;
export default function ProjectsBrowser({ projects, initialCategory, initialStatus, state }) {
  const startStatus = statuses.some(c => c[0] === initialStatus) ? initialStatus : "all";
  const [status, setStatus] = useState(startStatus);
  const [limit, setLimit] = useState(PAGE);
  const inStatus = p => status === "all" || p.status.toLowerCase() === status;
  const counts = k => projects.filter(p => inStatus(p) && (k === "all" || p.sub === k)).length;
  const start = cats.some(c => c[0] === initialCategory) ? initialCategory : "all";
  const [chip, setChip] = useState(start);   // highlighted chip (moves at once)
  const [cat, setCat] = useState(start);     // category the grid shows (after the fade out)
  const [out, setOut] = useState(false);
  const grid = useRef(null), timer = useRef();
  const empty = state === "empty";

  useEffect(() => { setChip(start); setCat(start); }, [start]);
  useEffect(() => () => clearTimeout(timer.current), []);

  // fade the grid out, apply the change, fade back in with the first 6 projects
  const refilter = apply => {
    setOut(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      apply(); setLimit(PAGE);
      requestAnimationFrame(() => { setOut(false); if (grid.current) observe(grid.current); });
    }, 220);
  };
  const setParam = (key, v) => {
    const url = new URL(location.href);
    v === "all" ? url.searchParams.delete(key) : url.searchParams.set(key, v);
    history.replaceState(history.state, "", url);
  };
  const pick = k => { setChip(k); setParam("category", k); refilter(() => setCat(k)); };
  const pickStatus = k => { setParam("status", k); refilter(() => setStatus(k)); };

  const match = p => (cat === "all" || p.sub === cat) && inStatus(p) && !(empty && cat === "steel");
  const matching = projects.filter(match);
  const n = matching.length, shown = Math.min(n, limit);
  const visible = new Set(matching.slice(0, limit));
  const more = () => {
    setLimit(l => l + PAGE);
    requestAnimationFrame(() => { if (grid.current) observe(grid.current); });
  };

  return (
    <>
      <div className="filterbar"><div className="container">
        <div className="filterbar__groups">
          <Chips items={cats.map(([k, l]) => ({ value: k, label: l, count: empty && k === "steel" ? 0 : counts(k) }))} value={chip} onPick={pick} label="Filter projects by company" />
          <Chips className="chips chips--sub" items={statuses.map(([k, l]) => ({ value: k, label: l }))} value={status} onPick={pickStatus} label="Filter projects by status" />
        </div>
        <p className="result-count" aria-live="polite">Showing <b>{state === "loading" ? 0 : shown}</b> of {state === "loading" ? 0 : n} {n === 1 ? "project" : "projects"}</p>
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
              {projects.map((p, i) => <ProjectCard key={p.slug} p={p} i={i % PAGE} hidden={!visible.has(p)} out={out} />)}
            </div>
          )}
          <div className="empty" hidden={n !== 0 || state === "loading"}>
            <div className="empty__icon"><Icon name="search" /></div>
            <h4>No projects in this category yet</h4>
            <p>We&apos;re adding new work regularly. Try another company or status, or view all projects.</p>
            <button className="btn btn--dark" onClick={() => { pick("all"); pickStatus("all"); }}>View all projects</button>
          </div>
          <div className="load-more" hidden={n === 0}>
            <div className="load-more__bar"><span style={{ width: `${n ? (shown / n) * 100 : 0}%` }}></span></div>
            <small>You&apos;ve viewed {shown} of {n} projects</small>
            {shown < n ? <button className="btn btn--dark" onClick={more}>Show more <Icon name="arrow" /></button> : null}
          </div>
        </div>
      </section>
    </>
  );
}
