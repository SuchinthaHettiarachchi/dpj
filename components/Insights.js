/* Blog and News & CSR: one shared template (FRD: "must be same design and same layout") */
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPosts } from "@/lib/cms";
import Footer from "./Footer";
import ReadProgress from "./ReadProgress";
import { Crumbs, Icon, Ph, PostCard, Todo, fmtDate, words } from "./ui";

export const META = {
  blog: { title: "Blog", heading: "Piling and construction insights from Sri Lanka", intro: "Articles from our engineers and site teams.", list: "/blog", tag: "tag--blog" },
  news: { title: "News & CSR", intro: "Company news and our community projects.", list: "/news", tag: "tag--news" }
};

/* Posts of one type from the CMS (Blog, News & CSR), newest first */
export const postsOf = type => getPosts(type);

/* reading time from the summary and paragraphs, at about 200 words a minute */
const readMins = p => Math.max(1, Math.round([p.text, ...p.body.map(b => b.text || "")].join(" ").split(/\s+/).length / 200));

export async function InsightsList({ type, state }) {
  const meta = META[type], posts = await postsOf(type);
  const [feat, ...rest] = posts;
  return (
    <>
      <main>
        <section className="page-hero on-dark">
          <div className="page-hero__bg"><Ph label="office meeting · banner" /></div>
          <div className="container"><Crumbs items={[["Insights"], [meta.title]]} /><h1>{meta.heading || meta.title}</h1><p className="lead">{meta.intro}</p></div>
        </section>
        <section className="section"><div className="container">
          <div className="chips" style={{ marginBottom: 56 }} role="navigation" aria-label="Insights">
            <Link className="chip" href="/blog" aria-pressed={type === "blog"} style={{ textDecoration: "none" }}>Blog</Link>
            <Link className="chip" href="/news" aria-pressed={type === "news"} style={{ textDecoration: "none" }}>News & CSR</Link>
          </div>
          {state === "empty" || !feat ? (
            <div className="empty"><div className="empty__icon"><Icon name="news" /></div><h4>No posts yet</h4><p>Check back soon for new {meta.title.toLowerCase()} updates.</p><Link className="btn btn--dark" href="/">Back to home</Link></div>
          ) : (
            <>
              <Link className="feature-post post" href={`${meta.list}/${feat.slug}`} data-reveal="">
                <div className="zoom"><Ph label={`${feat.topic} · featured photo`} tone={feat.tone} photo={feat.cover} /></div>
                <div>
                  <div className="post__meta"><span className={`tag ${meta.tag}`}>{feat.topic}</span><time className="date" dateTime={feat.date}>{fmtDate(feat.date)}</time></div>
                  <h2>{feat.title}</h2><p>{words(feat.text)}</p>
                  <span className="link-arrow"><span>Read article</span><Icon name="arrow" /></span>
                </div>
              </Link>
              <div className="grid grid-3" style={{ rowGap: 56 }}>{rest.map((p, i) => <PostCard key={p.slug} p={p} i={i} tagText={p.topic} />)}</div>
            </>
          )}
        </div></section>
      </main>
      <Footer />
    </>
  );
}

export async function postMetadata(type, slug) {
  const p = (await postsOf(type)).find(x => x.slug === slug);
  return p ? { title: { absolute: `${p.title} | DPJ Group` }, description: p.text } : {};
}

export async function InsightsPost({ type, slug }) {
  const meta = META[type], posts = await postsOf(type);
  const p = posts.find(x => x.slug === slug);
  if (!p) notFound();
  const related = posts.filter(x => x !== p).slice(0, 3);
  return (
    <>
      <main>
        <ReadProgress />
        <article>
          <header className="article-hero"><div className="container"><div className="article" style={{ maxWidth: 960 }}>
            <Crumbs items={[["Insights"], [meta.title, meta.list]]} style={{ color: "var(--grey-600)" }} />
            <div className="post__meta" style={{ marginTop: 8 }}><span className={`tag ${meta.tag}`}>{p.topic}</span><time className="date" dateTime={p.date}>{fmtDate(p.date)}</time></div>
            <h1>{p.title}</h1>
            <div className="meta"><span>By DPJ Group</span><span>·</span><span>{readMins(p)} min read</span>
            </div>
          </div></div>
            <div className="container"><div style={{ maxWidth: 1120, margin: "0 auto" }}><Ph label="Primary image · 21:9" tone={p.tone} seed={p.slug} photo={p.cover} /></div></div>
          </header>
          <div className="container section"><div className="article">
            <p className="lead">{p.text}</p>
            {/* Post body from the CMS: paragraphs and photos, in the order the editor placed them */}
            {p.body.length ? p.body.map((b, i) => b.kind === "photo"
              ? <figure key={i}><Ph label="In-article image · 16:9" tone="steel" seed={`${p.slug}-${i}`} photo={b.image} />{b.caption ? <figcaption>{b.caption}</figcaption> : null}</figure>
              : <p key={i}>{b.text}</p>
            ) : <p><Todo>full article to come</Todo></p>}
            <div className="article-foot">
              <Link className="btn btn--outline" href={meta.list}><Icon name="arrowLeft" /> Back to {meta.title}</Link>
            </div>
          </div></div>
        </article>
        <section className="section section--subtle"><div className="container">
          <div className="section-head"><div><p className="eyebrow">Keep reading</p><h2>Related posts</h2></div><Link className="btn btn--dark" href={meta.list}>All {meta.title}</Link></div>
          <div className="grid grid-3">{related.map((r, i) => <PostCard key={r.slug} p={r} i={i} />)}</div>
        </div></section>
      </main>
      <Footer />
    </>
  );
}
