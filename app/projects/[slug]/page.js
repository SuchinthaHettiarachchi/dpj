import Link from "next/link";
import { notFound } from "next/navigation";
import DPJ, { subOf } from "@/lib/data";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import { Crumbs, Icon, Ph, ProjectCard, Todo } from "@/components/ui";

export const dynamicParams = false;
export const generateStaticParams = () => DPJ.projects.map(p => ({ slug: p.slug }));
const find = slug => DPJ.projects.find(x => x.slug === slug);

export async function generateMetadata({ params }) {
  const p = find((await params).slug);
  return p ? { title: { absolute: `${p.title} | DPJ Group` }, description: `${p.title}, delivered by ${subOf(p.sub).name} in ${p.location}.` } : {};
}

export default async function ProjectPage({ params }) {
  const p = find((await params).slug);
  if (!p) notFound();
  const s = subOf(p.sub), lower = s.short.toLowerCase();
  const related = DPJ.projects.filter(x => x.sub === p.sub && x !== p).concat(DPJ.projects.filter(x => x.sub !== p.sub)).slice(0, 3);
  const gal = [["Aerial view", p.tone], ["Site progress", "sand"], ["Detail", "steel"], ["Night works", "ink"], ["Team on site", "terra"], ["Completed", "yellow"]];
  return (
    <>
      <main>
        {/* Hero (CMS: cover image, title, subsidiary tag) */}
        <section className="pd-hero">
          <Ph label="Cover image · 16:9" tone={p.tone} seed={p.slug} />
          <div className="pd-hero__inner"><div className="container">
            <Crumbs items={[["Projects", "/projects"], [s.short, `/projects?category=${p.sub}`], [p.title]]} />
            <div style={{ marginTop: 28 }}><span className="tag" data-sub={p.sub}>{s.name}</span></div>
            <h1>{p.title}</h1>
            {/* Key facts (CMS), drawn as a drawing title block */}
            <dl className="titleblock">
              <div><dt>Client</dt><dd>{p.client}</dd></div>
              <div><dt>Location</dt><dd>{p.location}</dd></div>
              <div><dt>Year</dt><dd>{p.year}</dd></div>
              <div><dt>Status</dt><dd><span className="tag tag--status" data-status={p.status.toLowerCase()}>{p.status}</span></dd></div>
              <div><dt>Subsidiary</dt><dd>{s.short}</dd></div>
            </dl>
          </div></div>
        </section>

        {/* Story (CMS: summary + body) */}
        <section className="section">
          <div className="container pd-story">
            <aside>
              <div className="card"><h6 style={{ marginBottom: 12 }}>Delivered by</h6><Link className="link-arrow" href={`/${s.slug}`}><span>{s.name}</span><Icon name="arrow" /></Link><p style={{ fontSize: 15, color: "var(--color-text-muted)", marginTop: 8 }}>{s.line}</p></div>
              <div className="card" style={{ background: "var(--ink-900)", borderColor: "var(--ink-900)" }}><h6 style={{ color: "var(--white)", marginBottom: 8 }}>Similar project?</h6><p style={{ fontSize: 15, color: "var(--color-text-inverse-muted)", marginBottom: 16 }}>Talk to our {lower} team.</p><Link className="btn btn--sm" href="/contact">Contact us <Icon name="arrow" /></Link></div>
            </aside>
            <div className="article" style={{ margin: 0 }}>
              <p className="eyebrow" data-reveal="">The project</p>
              <p className="lead" data-reveal="" style={{ "--i": 1 }}>{p.title} required {lower} works delivered to a tight programme while keeping the surrounding area fully operational. <Todo>summary to confirm</Todo></p>
              <p data-reveal="" style={{ "--i": 2 }}>Our team began with detailed surveys and planning, coordinating closely with the client and local authorities. Work was phased to keep traffic and neighbouring activity moving, with night shifts used for the most disruptive operations.</p>
              <p data-reveal="">Quality checks were carried out at every stage, and safety briefings were held daily on site.</p>
              <h3 data-reveal="">Challenges and solutions</h3>
              <p data-reveal="">Difficult ground conditions and monsoon rains meant plans had to adapt quickly. DPJ Transport kept plant and materials moving to site, so work could restart as soon as conditions allowed.</p>
              <ul data-reveal=""><li>Phased delivery to keep the site operational</li><li>In-house plant and haulage from DPJ Transport</li><li>Daily quality and safety inspections</li></ul>
            </div>
          </div>
        </section>

        {/* Gallery (CMS: multiple images, lightbox) */}
        <section className="section section--subtle">
          <div className="container">
            <div className="section-head"><div><p className="eyebrow">Gallery</p><h2>On site</h2></div><p className="result-count">{gal.length} photos · click to enlarge</p></div>
            <Gallery items={gal} />
          </div>
        </section>

        {/* Related (CMS: 3 from the same subsidiary) */}
        <section className="section">
          <div className="container">
            <div className="section-head">
              <div><p className="eyebrow">Related projects</p><h2>More from {s.short}</h2></div>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}><Link className="btn btn--outline" href="/projects"><Icon name="arrowLeft" /> Back to projects</Link></div>
            </div>
            <div className="pgrid">{related.map((r, i) => <ProjectCard key={r.slug} p={r} i={i} />)}</div>
          </div>
        </section>
      </main>
      <Footer cta={{ title: "Planning a similar project?", text: `Our ${lower} team can advise on method, programme and cost.`, primary: ["Contact us", "/contact"], secondary: ["Back to projects", "/projects"] }} />
    </>
  );
}
