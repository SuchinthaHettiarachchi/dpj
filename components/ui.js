/* Shared building blocks: icons, placeholder photos, cards, breadcrumbs.
   Server-safe (no hooks), so pages can stay server components. */
import { Fragment } from "react";
import Link from "next/link";
import { PATHS, I8, POOLS } from "@/lib/assets";
import { subOf } from "@/lib/data";

/* Internal links use next/link; mailto, tel, external and #hash links stay plain anchors */
export function A({ href, children, ...rest }) {
  if (href && href.startsWith("/")) return <Link href={href} {...rest}>{children}</Link>;
  return <a href={href} {...rest}>{children}</a>;
}

/* svg: force the line glyph even where an Icons8 icon exists */
export function Icon({ name, className = "", svg = false }) {
  if (I8[name] && !svg) {
    return <svg className={`i8 ${className}`.trim()} viewBox="0 0 24 24" aria-hidden="true" style={{ "--i8": `url(https://img.icons8.com/p1em/64/${I8[name]}.png)` }} />;
  }
  return (
    <svg className={className || undefined} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[name] || PATHS.spark} />
    </svg>
  );
}

/* ---------- Placeholder photos ---------- */
const kindOf = l => {
  l = (l || "").toLowerCase();
  if (/portrait|chairman|director|founder|leader|person|^$/.test(l)) return "portrait";
  if (/hero video|hero photo · slide/.test(l)) return "hero";
  if (/piling|pile|foundation/.test(l)) return "piling";
  if (/transport|fleet|truck|haul|dispatch|logistic/.test(l)) return "transport";
  if (/steel|fabricat|weld|beam/.test(l)) return "steel";
  if (/csr|community|school|volunteer|news/.test(l)) return "community";
  if (/office|company|team|career|meeting/.test(l)) return "office";
  return "construction";
};
const hash = s => { let h = 7; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
const big = l => /hero|21:9|featured|cover|banner/i.test(l || "");

/* label: what the photo should show (also picks the stock pool); seed: varies the photo between
   cards that share a label. The pick is deterministic so server and browser render the same image. */
/* `photo` is an image uploaded in the CMS ({ url, alt, sizes }); without one, a stock placeholder is used */
export function Ph({ label = "", tone = "ink", ratio, seed = "", className = "", photo, ...rest }) {
  const k = kindOf(label), pool = POOLS[k], slide = /slide (\d)/.exec(label);
  const i = slide ? (+slide[1] - 1) % pool.length : hash(label + "|" + seed) % pool.length;
  const isBig = big(label);
  const base = `https://images.unsplash.com/photo-${pool[i]}?auto=format&fit=crop&q=70`;
  const widths = isBig ? [800, 1200, 1600, 2200] : [500, 900, 1300];
  const first = isBig && !/slide [2-9]/.test(label);
  const own = photo && [photo.sizes?.card, photo.sizes?.hero, { url: photo.url, width: photo.width }].filter(s => s?.url && s.width);
  return (
    <div className={`ph ${className}`.trim()} data-kind={/archive|early/i.test(label) ? "archive" : k} data-tone={tone} style={ratio ? { "--ratio": ratio } : undefined} {...rest}>
      {/* eslint-disable-next-line @next/next/no-img-element -- remote stock placeholders, swapped for DPJ photos later */}
      <img
        src={photo ? photo.url : `${base}&w=${isBig ? 1600 : 900}`}
        srcSet={photo ? (own.length ? own.map(s => `${s.url} ${s.width}w`).join(", ") : undefined) : widths.map(w => `${base}&w=${w} ${w}w`).join(", ")}
        sizes={isBig ? "100vw" : "(max-width: 640px) 100vw, 50vw"}
        alt={photo?.alt || ""}
        {...(first ? { fetchPriority: "high" } : { loading: "lazy" })}
        decoding="async"
      />
      {photo ? null : <span className="ph-label">{label}</span>}
    </div>
  );
}

export const fmtDate = s => new Date(s + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
export const words = (t, n = 20) => t.split(/\s+/).slice(0, n).join(" ") + "…";
export const Todo = ({ children = "to confirm" }) => <span className="todo">{children}</span>;

/* Breadcrumbs: items are [label, href] pairs; the last item is the current page */
export function Crumbs({ items, style }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb" style={style}>
      <Link href="/">Home</Link>
      {items.map(([label, href], i) => {
        const last = i === items.length - 1;
        return (
          <Fragment key={i}>
            <Icon name="chevR" />
            {href ? <A href={href}>{label}</A> : <span aria-current={last ? "page" : undefined}>{label}</span>}
          </Fragment>
        );
      })}
    </nav>
  );
}

/* ---------- Cards ---------- */
export function ProjectCard({ p, i = 0, hidden, out }) {
  const s = subOf(p.sub);
  return (
    <Link className={`pcard pcard--plain${hidden ? " is-hidden" : ""}${out ? " is-out" : ""}`} href={`/projects/${p.slug}`} data-sub={p.sub} data-reveal="" style={{ "--i": i % 3 }}>
      <div className="pcard__media"><Ph label={`Project photo · ${s.short}`} tone={p.tone} seed={p.slug} photo={p.cover} /></div>
      <div className="pcard__meta">
        <span className="ttl"><Icon name={s.icon} /><span>{s.short}</span></span>
        <span className="pcard__status" data-status={p.status.toLowerCase()}>{p.status}</span>
      </div>
      <h4 className="pcard__title">{p.title}</h4>
      <p className="pcard__where">{p.location}, {p.year}</p>
    </Link>
  );
}

export function PostCard({ p, i = 0, tagText }) {
  const blog = p.type === "blog";
  return (
    <Link className="post" href={`/${blog ? "blog" : "news"}/${p.slug}`} data-reveal="" style={{ "--i": i % 3 }}>
      <div className="zoom"><Ph label={`${p.topic} · photo`} tone={p.tone} seed={p.slug} photo={p.cover} /></div>
      <div className="post__meta">
        <span className={`tag ${blog ? "tag--blog" : "tag--news"}`}>{tagText || (blog ? "Blog" : "News & CSR")}</span>
        <time className="date" dateTime={p.date}>{fmtDate(p.date)}</time>
      </div>
      <h4>{p.title}</h4>
      <p>{words(p.text)}</p>
      <span className="link-arrow"><span>Read more</span><Icon name="arrow" /></span>
    </Link>
  );
}

/* d is a real person { name, role, photo, bio } or a placeholder [role, focus, qualifications] */
export function DirCard({ d, i, sub }) {
  if (!Array.isArray(d)) {
    return (
      <article className="dcard" data-reveal="" style={{ "--i": i % 4 }}>
        <Ph label={`Portrait of ${d.name}`} tone="ink" photo={d.photo ? { url: d.photo, alt: `${d.name}, ${d.role}, DPJ Group` } : undefined} />
        <div className="dcard__body">
          <h5>{d.name}</h5>
          <div className="dcard__role">{d.role}</div>
          {d.bio ? <details><summary>Short bio <Icon name="chev" /></summary><p>{d.bio}</p></details> : null}
        </div>
      </article>
    );
  }
  const [role, focus, q] = d;
  return (
    <article className="dcard" data-reveal="" style={{ "--i": i % 4 }}>
      <Ph label="Portrait 4:5" tone={["ink", "steel", "sand", "terra"][i % 4]} seed={role} />
      <div className="dcard__body">
        <h5>Full Name <Todo /></h5>
        <div className="dcard__role">{role}</div>
        {q ? <div className="dcard__q">{q}</div> : null}
        <details>
          <summary>Short bio <Icon name="chev" /></summary>
          <p>{focus ? focus + ". " : ""}Joined DPJ Group in 20XX and has led major {sub || "group"} projects across Sri Lanka. Biography to be supplied by DPJ.</p>
        </details>
      </div>
    </article>
  );
}

/* suffix === null shows n as written (years like 1960 should not count up or get a comma) */
export function StatBlock({ n, suffix, label, i = 0, icon }) {
  return (
    <div className={`stat-block${icon ? " stat-block--icon" : ""}`} data-reveal="" style={{ "--i": i }}>
      {icon ? <span className="stat-block__ico"><Icon name={icon} /></span> : null}
      <div className="stat">{suffix === null ? <span>{n}</span> : <span data-count={n}>0</span>}{suffix ? <span className={/^\s/.test(suffix) ? "plus unit" : "plus"}>{suffix.trim()}</span> : null}</div>
      <p>{label}</p>
    </div>
  );
}

export function Logo() {
  return (
    <Link className="logo" href="/" aria-label="DPJ Group home">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="logo__mark" src="/assets/img/dpj-logo.svg" alt="" width="84" height="62" />
      <span className="logo__text"><b>DPJ Group</b><small>of Companies</small></span>
    </Link>
  );
}

/* Inner page header: full-bleed photo behind the title (photo picked by site section) */
export function PageHero({ crumbs, title, lead, bg = "construction", eyebrow }) {
  return (
    <section className="page-hero on-dark">
      <div className="page-hero__bg"><Ph label={`${bg} · banner`} /></div>
      <div className="container">
        <Crumbs items={crumbs} />
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h1>{title}</h1>
        {lead ? <p className="lead">{lead}</p> : null}
      </div>
    </section>
  );
}

export const tel = n => <a href={`tel:${n.replace(/\s/g, "")}`}>{n}</a>;
