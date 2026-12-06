import Link from "next/link";
import DPJ from "@/lib/data";
import Footer from "@/components/Footer";
import HomeHero from "@/components/home/HomeHero";
import Testimonials from "@/components/home/Testimonials";
import { Icon, Ph, PostCard, ProjectCard, StatBlock, Todo } from "@/components/ui";

const caps = [["building", "Commercial & public buildings", "Offices, hospitals, schools and civic buildings."], ["road", "Roads & bridges", "Expressways, interchanges and bridges."], ["piling", "Deep foundations", "Bored, driven and sheet piling."], ["beam", "Structural steel", "Fabrication, supply and erection."], ["truck", "Heavy haulage", "Plant, machinery and materials transport."], ["factory", "Industrial & logistics", "Factories, warehouses and yards."], ["home", "Residential", "Apartments and housing schemes."], ["hardhat", "Design & build", "One partner from concept to handover."]];
const logos = [["ROAD", "DEV"], ["PORT", "CITY"], ["LANKA", "BUILD"], ["SIERRA", "CO"], ["MAGA", "ENG"], ["ACCESS", "LK"], ["CHEC", "INT"], ["HOLCIM", "X"]];

export default function Home() {
  const latest = [...DPJ.posts].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  return (
    <>
      <main>
        <HomeHero />

        {/* Our legacy */}
        <section id="legacy" className="split-bleed">
          <div className="split-bleed__text">
            <p className="eyebrow" data-reveal="">Our legacy</p>
            <h2 data-reveal="" style={{ "--i": 1 }}>A family business, now in its third generation</h2>
            <p className="lead" data-reveal="" style={{ "--i": 1 }}>DPJ started in Kurunegala in 19XX with one lorry. Today it runs four companies covering construction, piling, transport and steel.</p>
            <p data-reveal="" style={{ "--i": 2 }}>Because the four companies share plant, people and a head office, a client can give DPJ the foundations, the steel frame and the haulage on the same job.</p>
            <div className="since-big" data-reveal="" style={{ "--i": 3 }}><span>A family business since</span><b>19XX</b></div>
            <div className="stats">
              <StatBlock n="50" suffix="+" label="Years building" i={0} />
              <StatBlock n="1200" suffix="+" label="Projects completed" i={1} />
              <StatBlock n="1500" suffix="+" label="People" i={2} />
            </div>
            <p style={{ marginTop: 48 }} data-reveal=""><Link className="link-arrow" href="/our-story"><span>Read our story</span><Icon name="arrow" /></Link></p>
          </div>
          <div className="split-bleed__media"><Ph label="DPJ construction site" /></div>
        </section>

        {/* Subsidiaries overview */}
        <section className="section section--dark on-dark" id="subsidiaries">
          <div className="container">
            <div className="section-head section-head--center"><div>
              <p className="eyebrow" data-reveal="">Our companies</p>
              <h2 data-reveal="" style={{ "--i": 1 }}>Our four companies</h2>
              <p data-reveal="" style={{ "--i": 1, maxWidth: "52ch", marginTop: 20 }}>Each company has its own management, equipment and specialist staff. On larger jobs they work together.</p>
            </div></div>
            <div className="subs">
              {DPJ.subsidiaries.map((s, i) => (
                <Link key={s.slug} className="scard" href={`/${s.slug}`} data-reveal="" style={{ "--i": i }}>
                  <Ph label={`${s.short} · photo`} tone={s.tone} />
                  <div className="scard__body"><h3 className="ttl"><Icon name={s.icon} /><span>{s.short}</span></h3><p>{s.line}</p><span className="link-arrow"><span>Explore {s.short}</span><Icon name="arrow" /></span></div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Capabilities / industries */}
        <section className="section" id="capabilities">
          <div className="container">
            <div className="section-head">
              <div><p className="eyebrow" data-reveal="">Capabilities</p><h2 data-reveal="" style={{ "--i": 1 }}>What we build, and who we build for</h2></div>
              <Link className="btn btn--outline" href="/group-overview" data-reveal="">Group overview <Icon name="arrow" /></Link>
            </div>
            <ul className="capx">
              {caps.map(([ic, t, d], i) => <li key={t} className="capx__row" data-reveal="" style={{ "--i": i % 2 }}><h5 className="ttl"><Icon name={ic} /><span>{t}</span></h5><p>{d}</p></li>)}
            </ul>
          </div>
        </section>

        {/* Featured projects (CMS: featured on Home) */}
        <section className="section section--subtle" id="featured">
          <div className="container">
            <div className="section-head">
              <div><p className="eyebrow" data-reveal="">Featured projects</p><h2 data-reveal="" style={{ "--i": 1 }}>Built by DPJ</h2><p className="lead" data-reveal="" style={{ "--i": 2 }}>A selection of recent work across all four companies.</p></div>
              <Link className="btn btn--dark" href="/projects" data-reveal="">View all projects <Icon name="arrow" /></Link>
            </div>
            <div className="pgrid">{DPJ.projects.filter(p => p.featured).slice(0, 6).map((p, i) => <ProjectCard key={p.slug} p={p} i={i} />)}</div>
          </div>
        </section>

        {/* Partners / client logos */}
        <section className="section--tight" id="partners" aria-label="Partners and clients">
          <div className="container"><h2 className="partners-title">Clients and partners <Todo>logos to confirm</Todo></h2></div>
          <div className="marquee"><div className="marquee__track">
            {[...logos, ...logos].map(([a, b], i) => <div key={i} className="logo-tile" aria-label="Client logo">{a}<i>{b}</i></div>)}
          </div></div>
        </section>

        <Testimonials />

        {/* Latest insights (CMS: Blog + News & CSR) */}
        <section className="section" id="insights">
          <div className="container">
            <div className="section-head">
              <div><p className="eyebrow" data-reveal="">Latest insights</p><h2 data-reveal="" style={{ "--i": 1 }}>News, stories and community work</h2></div>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}><Link className="btn btn--outline" href="/blog">View all blog posts</Link><Link className="btn btn--outline" href="/news">View News & CSR</Link></div>
            </div>
            <div className="grid grid-3">{latest.map((p, i) => <PostCard key={p.slug} p={p} i={i} />)}</div>
          </div>
        </section>
      </main>
      <Footer cta={{ title: "Talk to us about your project", text: "Talk to our team about construction, piling, transport or steel, or about investing and partnering with DPJ Group.", primary: ["Contact us", "/contact"], secondary: ["See our work", "/projects"] }} />
    </>
  );
}
