import Link from "next/link";
import { notFound } from "next/navigation";
import { subOf } from "@/lib/data";
import { getProjects } from "@/lib/cms";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import { Crumbs, Icon, Ph, ProjectCard, Todo } from "@/components/ui";

/* projects added in the CMS after a build still get a page */
export const generateStaticParams = async () => (await getProjects()).map(p => ({ slug: p.slug }));
const find = async slug => (await getProjects()).find(x => x.slug === slug);

export async function generateMetadata({ params }) {
  const p = await find((await params).slug);
  if (!p) return {};
  const s = subOf(p.sub);
  // pattern from the SEO review: "[Project], [Location] | DPJ [Company]". "What we did" and a key number need their own CMS fields.
  return { title: { absolute: `${p.title}, ${p.location} | ${s.name}` }, description: `${p.title} in ${p.location}, Sri Lanka, for ${p.client} (${p.year}). Delivered by ${s.name}.` };
}

export default async function ProjectPage({ params }) {
  const [{ slug }, all] = await Promise.all([params, getProjects()]);
  const p = all.find(x => x.slug === slug);
  if (!p) notFound();
  const s = subOf(p.sub), lower = s.short.toLowerCase();
  const related = all.filter(x => x.sub === p.sub && x.slug !== p.slug).concat(all.filter(x => x.sub !== p.sub)).slice(0, 3);
  const gal = [["Aerial view", p.tone], ["Site progress", "sand"], ["Detail", "steel"], ["Night works", "ink"], ["Team on site", "terra"], ["Completed", "yellow"]];
  return (
    <>
      <main>
        {/* Hero (CMS: cover image, title, subsidiary tag) */}
        <section className="pd-hero">
          <Ph label="Cover image · 16:9" tone={p.tone} seed={p.slug} photo={p.cover} />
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
              <div className="card"><h6 style={{ marginBottom: 12 }}>Delivered by</h6><Link className="link-arrow" href={`/${s.slug}`}><span>{s.name}</span><Icon name="arrow" /></Link><p className="t-sm" style={{ color: "var(--color-text-muted)", marginTop: 8 }}>{s.line}</p></div>
              <div className="card" style={{ background: "var(--ink-900)", borderColor: "var(--ink-900)" }}><h6 style={{ color: "var(--white)", marginBottom: 8 }}>Similar project?</h6><p className="t-sm" style={{ color: "var(--color-text-inverse-muted)", marginBottom: 16 }}>Talk to our {lower} team.</p><Link className="btn btn--sm" href="/contact">Contact us <Icon name="arrow" /></Link></div>
            </aside>
            <div className="article" style={{ margin: 0 }}>
              <p className="eyebrow" data-reveal="">The project</p>
              {/* CMS: Summary, then any number of Paragraphs. Until they are written, sample text with a to-confirm note. */}
              <p className="lead" data-reveal="" style={{ "--i": 1 }}>{p.summary || <>{p.title} required {lower} works delivered to a tight programme while keeping the surrounding area fully operational. <Todo>summary to confirm</Todo></>}</p>
              {(p.body.length ? p.body : [
                "Our team began with detailed surveys and planning, coordinating closely with the client and local authorities. Work was phased to keep traffic and neighbouring activity moving, with night shifts used for the most disruptive operations.",
                "Quality checks were carried out at every stage, and safety briefings were held daily on site."
              ]).map((t, i) => <p key={i} data-reveal="" style={{ "--i": Math.min(i + 2, 4) }}>{t}</p>)}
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
