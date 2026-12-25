/* Subsidiary page template (FRD: Subsidiary Pages, rough plan until DPJ fills the form).
   Exactly two CTAs per page: Leadership -> /board-of-directors#<slug>-leadership, Projects -> /projects?category=<slug> */
import Link from "next/link";
import { notFound } from "next/navigation";
import DPJ from "@/lib/data";
import Footer from "@/components/Footer";
import { getProjects } from "@/lib/cms";
import { Crumbs, Icon, Ph, ProjectCard, StatBlock } from "@/components/ui";
import { PilingFleet, SafetyPolicies, SteelProducts } from "@/components/CompanySections";

export const dynamicParams = false;
export const generateStaticParams = () => DPJ.subsidiaries.map(s => ({ sub: s.slug }));
const find = slug => DPJ.subsidiaries.find(x => x.slug === slug);

export async function generateMetadata({ params }) {
  const s = find((await params).sub);
  return s ? { title: { absolute: s.title }, description: s.description } : {};
}

export default async function SubsidiaryPage({ params }) {
  const s = find((await params).sub);
  if (!s) notFound();
  const projects = (await getProjects()).filter(p => p.sub === s.slug);
  const others = DPJ.subsidiaries.filter(x => x !== s);
  const clients = DPJ.clients.filter(c => c.subs.includes(s.slug));
  const lower = s.short.toLowerCase();
  return (
    <>
      <main>
        <section className="sub-hero sub-hero--art on-dark" style={{ "--art": `url(/assets/img/bg/dpj-${s.slug}-bg.webp)` }}>
          <div className="sub-hero__copy">
            <Crumbs items={[["Subsidiaries"], [s.short]]} />
            <p className="eyebrow">{s.heroEyebrow}</p>
            <h1>{s.heroTitle}</h1>
            <p className="lead">{s.heroLead}</p>
            <div className="sub-hero__ctas">
              <Link className="btn btn--lg" href={`/projects?category=${s.slug}`}>View {lower} projects <Icon name="arrow" /></Link>
              <Link className="btn btn--outline btn--lg" href={`/board-of-directors#${s.slug}-leadership`}>Meet the leadership</Link>
            </div>
          </div>
        </section>

        {/* Who we are: intro, actions and key figures in one card (client design, Dec 2026) */}
        <section className="section">
          <div className="container">
            <div className="wwa">
              <div className="wwa__body">
                <h2 data-reveal="">{s.line}</h2>
                <p className="wwa__lead" data-reveal="" style={{ "--i": 1 }}>{s.lead}</p>
                {s.paras.map((t, i) => <p key={i} className="wwa__para" data-reveal="" style={{ "--i": 2 }}>{t}</p>)}
                <div className="wwa__acts" data-reveal="" style={{ "--i": 3 }}>
                  <Link className="btn" href="/contact">Request a quote <Icon name="arrow" /></Link>
                  <Link className="btn btn--outline" href={`/projects?category=${s.slug}`}>View {lower} projects</Link>
                </div>
                <div className="wwa__stats">
                  {s.figures.map(([n, suf, l], i) => <StatBlock key={l} n={n} suffix={suf} label={l} i={i} />)}
                </div>
                <p className="wwa__strip" data-reveal="">{s.strip}</p>
              </div>
              <div className="wwa__media" data-reveal="" style={{ "--i": 1 }}>
                <Ph label={s.whoPhoto?.alt || `${s.heroPhoto.split(" · ")[0]} · who we are`} tone={s.tone} photo={s.whoPhoto} />
              </div>
            </div>
          </div>
        </section>

        <section className={`section services-bg services-bg--${s.slug}`}>
          <div className="container">
            {/* on-dark goes on the heading only, so the card text stays dark */}
            <div className="section-head on-dark"><div><p className="eyebrow" data-reveal="">Services & capabilities</p><h2 data-reveal="" style={{ "--i": 1 }}>What {s.name} does</h2></div></div>
            <div className="services">
              {s.services.map(([ic, t, d], i) => <div key={t} className="service" data-reveal="" style={{ "--i": i % 4 }}><Icon name={ic} /><h5>{t}</h5><p>{d}</p></div>)}
            </div>
          </div>
        </section>

        {s.slug === "construction" ? <SafetyPolicies /> : null}

        {s.cranes ? (
          <section className="section">
            <div className="container">
              <div className="section-head"><div><p className="eyebrow" data-reveal="">Our crane fleet</p><h2 data-reveal="" style={{ "--i": 1 }}>Mobile cranes from 80 to 250 tons</h2></div></div>
              <ul className="fleet">
                {s.cranes.map(([model, spec], i) => <li key={model} className="fleet__row" data-reveal="" style={{ "--i": i % 3 }}><h5 className="ttl"><Icon name="crane" /><span>{model}</span></h5><p>{spec}</p></li>)}
              </ul>
            </div>
          </section>
        ) : null}

        {s.lifts ? (
          <section className="section" style={{ paddingTop: 0 }}>
            <div className="container">
              <div className="section-head"><div><p className="eyebrow" data-reveal="">Heavy lifting</p><h2 data-reveal="" style={{ "--i": 1 }}>Lifts we have done</h2></div></div>
              <div className="lifts" data-reveal="">
                <table>
                  <thead><tr><th scope="col">Client</th><th scope="col">Job</th><th scope="col">Crane used</th></tr></thead>
                  <tbody>{s.lifts.map(([c, j, t], i) => <tr key={i}><td>{c}</td><td>{j}</td><td>{t ? `${t} crane` : ""}</td></tr>)}</tbody>
                </table>
              </div>
            </div>
          </section>
        ) : null}

        {s.partner ? (
          <section className="section">
            <div className="container split partner">
              <div>
                <div className="partner__logo" data-reveal=""><img src="/assets/img/clients/gb-industrial.jpg" alt="GB Industrial Steel Joint Stock Company logo" /></div>
                <p className="eyebrow" data-reveal="">Our partner</p>
                <h2 data-reveal="" style={{ "--i": 1 }}>Backed by GB Industrial, Vietnam</h2>
                {s.partner.paras.map((t, i) => <p key={i} className="partner__text" data-reveal="" style={{ "--i": i + 1 }}>{t}</p>)}
                <div className="partner__lists">
                  <div data-reveal=""><h6>GB Industrial</h6><ul>{s.partner.gb.map(t => <li key={t}>{t}</li>)}</ul></div>
                  <div data-reveal="" style={{ "--i": 1 }}><h6>DPJ Steel</h6><ul>{s.partner.dpj.map(t => <li key={t}>{t}</li>)}</ul></div>
                </div>
              </div>
              <div className="partner__photo">
                <Ph label="GB Industrial steel factory floor" tone="sand" ratio="4/5" />
                <p className="partner__cap">GB Industrial manufactures the steel buildings that DPJ Steel erects in Sri Lanka. <a href="https://gbindustrial.vn/" target="_blank" rel="noopener">Visit their website</a></p>
              </div>
            </div>
          </section>
        ) : null}

        {s.slug === "steel" ? <SteelProducts /> : null}

        <section className="section" style={s.cranes || s.slug === "construction" ? { paddingTop: 0 } : undefined}>
          <div className="container">
            <div className="section-head">
              <div><p className="eyebrow" data-reveal="">Selected projects</p><h2 data-reveal="" style={{ "--i": 1 }}>Recent {lower} work</h2></div>
              <Link className="btn btn--dark" href={`/projects?category=${s.slug}`}>All {lower} projects <Icon name="arrow" /></Link>
            </div>
            <div className="pgrid">{projects.map((p, i) => <ProjectCard key={p.slug} p={p} i={i} />)}</div>
          </div>
        </section>

        {s.slug === "piling" ? <PilingFleet /> : null}

        <section className="section" style={s.slug === "piling" ? undefined : { paddingTop: 0 }}>
          <div className="container cta-duo">
            <Link className="cta-card cta-card--dark" href={`/board-of-directors#${s.slug}-leadership`} data-reveal="">
              <span className="eyebrow" style={{ color: "var(--gold-400)" }}>Leadership</span>
              <h3>Meet the people leading {s.name}</h3>
              <p>See the directors and managers behind our {lower} work.</p>
              <span className="btn">View leadership <Icon name="arrow" /></span>
            </Link>
            <Link className="cta-card cta-card--yellow" href={`/projects?category=${s.slug}`} data-reveal="" style={{ "--i": 1 }}>
              <span className="eyebrow" style={{ color: "var(--ink-900)" }}>Projects</span>
              <h3>Explore {lower} projects</h3>
              <p>Browse completed and ongoing work, filtered to {s.short}.</p>
              <span className="btn btn--dark">View projects <Icon name="arrow" /></span>
            </Link>
          </div>
        </section>

        {clients.length > 2 ? (
          <section className="section clients on-dark">
            <div className="container">
              <div className="section-head section-head--center"><div><p className="eyebrow" data-reveal="">Clients</p><h2 data-reveal="" style={{ "--i": 1 }}>Who we have worked for</h2></div></div>
              <ul className="clogos">{clients.map((c, i) => <li key={c.name} className="clogo" data-reveal="" style={{ "--i": i % 4 }}><img src={c.logo} alt={c.name} loading="lazy" decoding="async" /></li>)}</ul>
            </div>
          </section>
        ) : null}

        <section className="section section--subtle">
          <div className="container">
            <div className="section-head"><div><p className="eyebrow">The group</p><h2>DPJ Subsidiaries</h2></div></div>
            <div className="grid grid-3">
              {others.map((o, i) => (
                <Link key={o.slug} className="scard" href={`/${o.slug}`} data-reveal="" style={{ "--i": i }}>
                  <Ph label={o.short} tone={o.tone} />
                  <div className="scard__body"><h3 className="ttl"><Icon name={o.icon} /><span>{o.groupName}</span></h3><span className="link-arrow"><span>Explore</span><Icon name="arrow" /></span></div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
