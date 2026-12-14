import Link from "next/link";
import DPJ from "@/lib/data";
import Footer from "@/components/Footer";
import LeaderChips from "@/components/LeaderGroups";
import { DirCard, Icon, PageHero } from "@/components/ui";

export const metadata = { title: { absolute: "Board of Directors & Leadership | DPJ Group Sri Lanka" }, description: "Meet the directors and managers who lead DPJ Group and its piling, construction, transport and steel companies in Colombo, Sri Lanka." };

const groups = [["general", "General leadership", "Group board", "users"], ...DPJ.subsidiaries.map(s => [s.slug, `${s.short} leadership`, s.name, s.icon])];
const id = k => (k === "general" ? "general-leadership" : `${k}-leadership`);

export default function Board() {
  return (
    <>
      <main>
        <PageHero crumbs={[["About Us"], ["Board of Directors"]]} title="Board of Directors" lead="The directors and managers of DPJ Group and its four companies." bg="construction site" />
        <nav className="anchor-nav" aria-label="Leadership sections"><div className="container"><LeaderChips groups={groups} /></div></nav>
        <section className="section"><div className="container">
          {groups.map(([k, l, sub, ic]) => (
            <section key={k} className="leader-group" id={id(k)} aria-labelledby={`h-${k}`}>
              <div className="leader-group__head">
                <span className="sub-dot"><Icon name={ic} /></span>
                <div><p className="eyebrow" style={{ margin: "0 0 4px" }}>{sub}</p><h2 id={`h-${k}`} className="t-h3">{l}</h2></div>
                {k !== "general" ? <Link className="link-arrow" style={{ marginLeft: "auto" }} href={`/${k}`}><span>Visit {sub}</span><Icon name="arrow" /></Link> : null}
              </div>
              <div className="grid grid-4">{DPJ.directors[k].map((d, i) => <DirCard key={i} d={d} i={i} sub={k === "general" ? "" : k} />)}</div>
            </section>
          ))}
        </div></section>
      </main>
      <Footer />
    </>
  );
}
