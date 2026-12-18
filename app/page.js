import Link from "next/link";
import DPJ from "@/lib/data";
import Footer from "@/components/Footer";
import HomeHero from "@/components/home/HomeHero";
import { Icon, Ph, PostCard, ProjectCard, StatBlock } from "@/components/ui";
import { getFeaturedProjects, getHome, getPosts } from "@/lib/cms";

const caps = [["building", "Commercial & public buildings", "Offices, hospitals, schools and civic buildings."], ["road", "Roads & bridges", "Expressways, interchanges and bridges."], ["piling", "Deep foundations", "Bored, driven and sheet piling."], ["beam", "Structural steel", "Fabrication, supply and erection."], ["truck", "Heavy haulage", "Plant, machinery and materials transport."], ["factory", "Industrial & logistics", "Factories, warehouses and yards."], ["home", "Residential", "Apartments and housing schemes."], ["hardhat", "Design & build", "One partner from concept to handover."]];
/* one tile per logo (Home Lands appears twice in the client list with the same logo) */
const logos = DPJ.clients.filter((c, i, all) => all.findIndex(x => x.logo === c.logo) === i);
const rows = [logos.slice(0, Math.ceil(logos.length / 2)), logos.slice(Math.ceil(logos.length / 2))];

export const metadata = {
  title: { absolute: "No. 1 Construction & Engineering Group in Sri Lanka | DPJ Group" },
  description: "Best Piling, building construction, crane hire and pre-engineered steel from one Sri Lankan group. Since 1960, trusted by L&T, CSCEC and TATA. Talk to us."
};

export default async function Home() {
  const [home, featured, posts] = await Promise.all([getHome(), getFeaturedProjects(2), getPosts()]);
  const latest = posts.slice(0, 3);
  return (
    <>
      <main>
        <HomeHero banners={home.heroSlides} />

        {/* Our legacy */}
        <section id="legacy" className="split-bleed">
          <div className="split-bleed__text">
            <p className="eyebrow" data-reveal="">Our legacy</p>
            <h2 data-reveal="" style={{ "--i": 1 }}>A family-owned group, six decades on</h2>
            <p className="lead" data-reveal="" style={{ "--i": 1 }}>DPJ began in 1960 as a passenger transport company serving Sri Lanka's tourism industry. Today it runs four companies covering construction, piling, transport and steel.</p>
            <p data-reveal="" style={{ "--i": 2 }}>Because the four companies share plant, people and a head office, a client can give DPJ the foundations, the steel frame and the haulage on the same job.</p>
            <div className="since-big" data-reveal="" style={{ "--i": 3 }}><span>Building Sri Lanka since</span><b>1960</b></div>
            <div className="stats">
              <StatBlock n="60" suffix="+" label="Years building" i={0} />
              <StatBlock n="4" label="Specialist companies" i={1} />
              <StatBlock n="11" label="BAUER piling rigs" i={2} />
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
            </div>
            <ul className="capx">
              {caps.map(([ic, t, d], i) => <li key={t} className="capx__row" data-reveal="" style={{ "--i": i % 2 }}><h5 className="ttl"><Icon name={ic} /><span>{t}</span></h5><p>{d}</p></li>)}
            </ul>
          </div>
        </section>

        {/* Featured projects (CMS): the newest 2 projects from each company */}
        <section className="section section--subtle" id="featured">
          <div className="container">
            <div className="section-head">
              <div><p className="eyebrow" data-reveal="">Featured projects</p><h2 data-reveal="" style={{ "--i": 1 }}>Built by DPJ</h2><p className="lead" data-reveal="" style={{ "--i": 2 }}>The latest two projects from each of our four companies.</p></div>
              <Link className="btn btn--dark" href="/projects" data-reveal="">View all projects <Icon name="arrow" /></Link>
            </div>
            <div className="pgrid pgrid--4">{featured.map((p, i) => <ProjectCard key={p.slug} p={p} i={i} />)}</div>
          </div>
        </section>

        {/* Partners / client logos */}
        <section className="section--tight" id="partners" aria-label="Partners and clients">
          <div className="container"><h2 className="partners-title">Clients and partners</h2></div>
          {/* two rows: the top one moves left to right, the bottom one right to left */}
          <div className="marquees">
            {rows.map((row, r) => (
              <div key={r} className={`marquee${r === 0 ? " marquee--rev" : ""}`}><div className="marquee__track">
                {[...row, ...row].map((c, i) => <div key={i} className="logo-tile" aria-hidden={i >= row.length || undefined}><img src={c.logo} alt={i < row.length ? c.name : ""} loading="lazy" decoding="async" /></div>)}
              </div></div>
            ))}
          </div>
        </section>

        {/* Testimonials stay hidden until DPJ supplies 3 to 4 real ones (form R1 left them blank) */}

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
