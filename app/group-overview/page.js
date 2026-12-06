import Link from "next/link";
import DPJ from "@/lib/data";
import Footer from "@/components/Footer";
import { Icon, PageHero, Ph, Todo } from "@/components/ui";

export const metadata = { title: "Group Overview", description: "DPJ Group structure: parent company, four subsidiaries and the leadership hierarchy." };

const Person = ({ role, i, tone = "ink" }) => (
  <div className="org__person" data-reveal="" style={{ "--i": i }}><Ph label="" tone={tone} seed={role} /><b>Full name</b><span>{role}</span></div>
);

export default function GroupOverview() {
  return (
    <>
      <main>
        <PageHero crumbs={[["About Us"], ["Group Overview"]]} title="Group Overview" lead="One parent company, four specialist subsidiaries, and the people who lead them." bg="construction site" />
        <section className="section"><div className="container split">
          <div><p className="eyebrow" data-reveal="">The group</p><h2 data-reveal="" style={{ "--i": 1 }}>How the group is organised</h2></div>
          <div><p className="lead" data-reveal="">DPJ Group of Companies brings together four companies under one parent company. Each has its own management and equipment, and they share a head office, finance and HR. <Todo /></p></div>
        </div></section>

        {/* Parent & subsidiary hierarchy */}
        <section className="section section--subtle"><div className="container">
          <div className="section-head"><div><p className="eyebrow" data-reveal="">Structure</p><h2 data-reveal="" style={{ "--i": 1 }}>Parent & subsidiaries</h2></div></div>
          <div className="org">
            <div className="org__node org__node--root" data-reveal=""><span className="sub-dot" style={{ background: "var(--color-accent)", color: "var(--ink-900)" }}><b style={{ font: "800 13px/1 var(--font-display)" }}>DPJ</b></span><div><b>DPJ Group of Companies</b><small>Parent company · head office</small></div></div>
            <div className="org__stem"></div>
            <div className="org__row">
              {DPJ.subsidiaries.map((s, i) => (
                <Link key={s.slug} className="org__node" href={`/${s.slug}`} data-reveal="" style={{ "--i": i }}><span className="sub-dot" style={{ background: `var(--sub-${s.slug})` }}><Icon name={s.icon} /></span><div><b>{s.name}</b><small>{s.line}</small></div></Link>
              ))}
            </div>
          </div>
        </div></section>

        {/* Member hierarchy */}
        <section className="section"><div className="container">
          <div className="section-head"><div><p className="eyebrow" data-reveal="">Leadership</p><h2 data-reveal="" style={{ "--i": 1 }}>Member hierarchy</h2></div><Link className="btn btn--outline" href="/board-of-directors">Full board of directors</Link></div>
          <div className="org">
            <div style={{ width: "min(280px,100%)" }}><Person role="Chairman" i={0} /></div>
            <div className="org__stem"></div>
            <div style={{ width: "min(280px,100%)" }}><Person role="Managing Director" i={1} tone="steel" /></div>
            <div className="org__stem"></div>
            <div className="org__row">{DPJ.subsidiaries.map((s, i) => <Person key={s.slug} role={`${s.short} Director`} i={i} tone={s.tone} />)}</div>
            <div className="org__stem" style={{ marginTop: 0 }}></div>
            <div className="org__row org__row--3">{["Finance Director", "Business Development Director", "Head of HR & Admin"].map((r, i) => <Person key={r} role={r} i={i} tone="sand" />)}</div>
          </div>
        </div></section>
      </main>
      <Footer />
    </>
  );
}
