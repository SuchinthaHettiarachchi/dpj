/* Blog and News & CSR: one shared template (FRD: "must be same design and same layout") */
import Link from "next/link";
import { notFound } from "next/navigation";
import DPJ from "@/lib/data";
import Footer from "./Footer";
import LoadingButton from "./LoadingButton";
import ReadProgress from "./ReadProgress";
import { Crumbs, Icon, Ph, PostCard, Todo, fmtDate, words } from "./ui";

export const META = {
  blog: { title: "Blog", intro: "Articles from our engineers and site teams.", list: "/blog", tag: "tag--blog" },
  news: { title: "News & CSR", intro: "Company news and our community projects.", list: "/news", tag: "tag--news" }
};

/* Posts of one type, newest first, padded with extra sample cards so the grid and paging read realistically */
export function postsOf(type) {
  const all = DPJ.posts.filter(p => p.type === type).sort((a, b) => b.date.localeCompare(a.date));
  const extra = all.map((p, i) => ({ ...p, slug: `${p.slug}-${i + 2}`, date: p.date.replace(/^2026/, "2025"), tone: ["sand", "steel", "terra"][i % 3] }));
  return [...all, ...extra];
}

const Share = ({ label, cls }) => (
  <span className="share" style={cls}>
    <span className="caption">{label}</span>
    {["facebook", "linkedin"].map(s => <a key={s} className="icon-btn" href="#" aria-label={`Share on ${s}`}><Icon name={s} /></a>)}
  </span>
);

export function InsightsList({ type, state }) {
  const meta = META[type], posts = postsOf(type);
  const [feat, ...rest] = posts;
  return (
    <>
      <main>
        <section className="page-hero on-dark">
          <div className="page-hero__bg"><Ph label="office meeting · banner" /></div>
          <div className="container"><Crumbs items={[["Insights"], [meta.title]]} /><h1>{meta.title}</h1><p className="lead">{meta.intro}</p></div>
        </section>
        <section className="section"><div className="container">
          <div className="chips" style={{ marginBottom: 56 }} role="navigation" aria-label="Insights">
            <Link className="chip" href="/blog" aria-pressed={type === "blog"} style={{ textDecoration: "none" }}>Blog</Link>
            <Link className="chip" href="/news" aria-pressed={type === "news"} style={{ textDecoration: "none" }}>News & CSR</Link>
          </div>
          {state === "empty" ? (
            <div className="empty"><div className="empty__icon"><Icon name="news" /></div><h4>No posts yet</h4><p>Check back soon for new {meta.title.toLowerCase()} updates.</p><Link className="btn btn--dark" href="/">Back to home</Link></div>
          ) : (
            <>
              <Link className="feature-post post" href={`${meta.list}/${feat.slug}`} data-reveal="">
                <div className="zoom"><Ph label={`${feat.topic} · featured photo`} tone={feat.tone} /></div>
                <div>
                  <div className="post__meta"><span className={`tag ${meta.tag}`}>{feat.topic}</span><time dateTime={feat.date}>{fmtDate(feat.date)}</time></div>
                  <h2>{feat.title}</h2><p style={{ fontSize: "var(--fs-p)" }}>{words(feat.text)}</p>
                  <span className="link-arrow"><span>Read article</span><Icon name="arrow" /></span>
                </div>
              </Link>
              <div className="grid grid-3" style={{ rowGap: 56 }}>{rest.map((p, i) => <PostCard key={p.slug} p={{ ...p, type }} i={i} tagText={p.topic} />)}</div>
              <div className="load-more">
                <div className="load-more__bar"><span style={{ width: `${Math.round((posts.length / (posts.length + 6)) * 100)}%` }}></span></div>
                <small>You&apos;ve viewed {posts.length} of {posts.length + 6} posts</small>
                <LoadingButton>Load more</LoadingButton>
              </div>
            </>
          )}
        </div></section>
      </main>
      <Footer />
    </>
  );
}

export function postMetadata(type, slug) {
  const p = postsOf(type).find(x => x.slug === slug);
  return p ? { title: { absolute: `${p.title} | ${META[type].title} | DPJ Group` }, description: words(p.text) } : {};
}

export function InsightsPost({ type, slug }) {
  const meta = META[type], posts = postsOf(type);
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
            <div className="post__meta" style={{ marginTop: 8 }}><span className={`tag ${meta.tag}`}>{p.topic}</span><time dateTime={p.date}>{fmtDate(p.date)}</time></div>
            <h1>{p.title}</h1>
            <div className="meta"><span>By DPJ Group</span><span>·</span><span>4 min read</span>
              <span className="share" style={{ marginLeft: "auto" }}><span className="caption">Share</span>{["facebook", "linkedin"].map(s => <a key={s} className="icon-btn" href="#" aria-label={`Share on ${s}`}><Icon name={s} /></a>)}<button className="icon-btn" aria-label="Copy link"><Icon name="route" /></button></span>
            </div>
          </div></div>
            <div className="container"><div style={{ maxWidth: 1120, margin: "0 auto" }}><Ph label="Primary image · 21:9" tone={p.tone} seed={p.slug} /></div></div>
          </header>
          <div className="container section"><div className="article">
            <p className="lead">{p.text}</p>
            <p>Every project at DPJ starts with careful planning. Our teams visit the site, study the ground and talk to the people who will use the finished structure. That early work saves time and cost later. <Todo>body to confirm</Todo></p>
            <p>On site, daily briefings cover safety and the day&apos;s work. Supervisors record quality checks at every stage, and problems are raised with the site engineer the same day.</p>
            <figure><Ph label="In-article image · 16:9" tone="steel" seed={p.slug} /><figcaption>Our team on site <Todo>caption to confirm</Todo></figcaption></figure>
            <h3>What it means for our clients</h3>
            <p>When piling, steel and transport come from the same group, there are fewer handovers between contractors and fewer gaps in the programme.</p>
            <div className="quote-xl" style={{ margin: "40px 0" }}><blockquote>“The way we work hasn&apos;t changed in fifty years. We just have better tools.”</blockquote></div>
            <p>For more on this {type === "blog" ? "topic" : "story"}, contact our team.</p>
            <div className="gallery-2"><Ph label="Gallery image 1" tone="sand" seed={p.slug} /><Ph label="Gallery image 2" tone="terra" seed={p.slug} /></div>
            <div className="article-foot">
              <Link className="btn btn--outline" href={meta.list}><Icon name="arrowLeft" /> Back to {meta.title}</Link>
              <Share label="Share this" />
            </div>
          </div></div>
        </article>
        <section className="section section--subtle"><div className="container">
          <div className="section-head"><div><p className="eyebrow">Keep reading</p><h2>Related posts</h2></div><Link className="btn btn--dark" href={meta.list}>All {meta.title}</Link></div>
          <div className="grid grid-3">{related.map((r, i) => <PostCard key={r.slug} p={{ ...r, type }} i={i} />)}</div>
        </div></section>
      </main>
      <Footer />
    </>
  );
}
