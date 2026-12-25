/* Sections that belong to one company page: Construction policies, the Piling fleet and the Steel products (client designs, Dec 2026) */
import Link from "next/link";
import { Icon } from "./ui";
import { POLICIES } from "@/lib/policies";

const Head = ({ eyebrow, title, text }) => (
  <div className="section-head"><div>
    <p className="eyebrow" data-reveal="">{eyebrow}</p>
    <h2 data-reveal="" style={{ "--i": 1 }}>{title}</h2>
    <p data-reveal="" style={{ "--i": 2 }}>{text}</p>
  </div></div>
);

/* ---------- Construction: written policies + site equipment ---------- */
const PLANT = ["100-ton mobile cranes", "Material hoists", "Passenger hoist", "JCB excavator-loaders", "Boom truck", "Dozer", "Generators up to 250 kVA", "Air compressors"];
export function SafetyPolicies() {
  return (
    <section className="section"><div className="container">
      <Head eyebrow="Safety and quality" title="Four written policies on every site" text="Health and safety, the environment, quality and accident reporting are set down in company policy, and every DPJ Construction site works to them." />
      <ul className="pols">
        {POLICIES.map((p, i) => (
          <li key={p.slug} data-reveal="" style={{ "--i": i }}><Link href={`/policies/${p.slug}`}>
            <span className="pols__n">0{i + 1}</span><b>{p.title}</b><span className="pols__d">{p.summary}</span>
            <span className="link-arrow"><span>Read the policy</span><Icon name="arrow" /></span>
          </Link></li>
        ))}
      </ul>
      <div className="taglist taglist--dark" data-reveal=""><span className="taglist__label">Our own site equipment</span>{PLANT.map(t => <span key={t} className="taglist__tag">{t}</span>)}</div>
    </div></section>
  );
}

/* ---------- Piling: BAUER rigs by rotary torque (kNm) ---------- */
const RIGS = [["BG 11 H", 110], ["BG 20 H", 200], ["BG 22", 200], ["BG 24 H", 277], ["BG 25", 250], ["BG 25", 250], ["BG 26", 274], ["BG 26", 274], ["BG 28", 280], ["BG 30", 300], ["BG 39", 390]];
const TOP = 390;
const SUPPORT = [["9", "Crawler cranes, 30 to 50 t"], ["8", "Excavators"], ["8", "De-sanders"], ["600–2,000", "mm drilling tools in stock"]];
export function PilingFleet() {
  return (
    <section className="section section--dark on-dark"><div className="container">
      <Head eyebrow="Our piling fleet" title="11 BAUER rigs, ready for any soil" text="German-built BAUER rotary drilling rigs from 110 to 390 kNm of torque, backed by our own cranes, excavators and de-sanders." />
      <div className="rigs">
        <article className="rigs__flag" data-reveal="">
          <img src="/assets/img/photos/piling-fleet.jpg" alt="DPJ Piling BAUER rigs on a Colombo site" loading="lazy" decoding="async" />
          <span className="rigs__badge">Largest BAUER drilling rig in South Asia</span>
          <h3>BAUER BG 39</h3>
          <dl className="rigs__stats">
            {[["390", "kNm", "Rotary torque"], ["2,300", "mm", "Max. drilling diameter"], ["30", "%", "Lower fuel use"]].map(([n, u, l]) => <div key={l}><dt>{n}<small>{u}</small></dt><dd>{l}</dd></div>)}
          </dl>
        </article>
        <div className="rigs__panel" data-reveal="" style={{ "--i": 1 }}>
          <div className="rigs__head"><span>Rig</span><span>Rotary torque</span></div>
          <ul className="rigs__list">
            {RIGS.map(([m, t], i) => (
              <li key={i} className={`rig${t === TOP ? " rig--top" : ""}`} data-reveal="" style={{ "--i": i % 6 }}>
                <span className="rig__m">{m}</span><span className="rig__bar"><i style={{ "--w": `${(t / TOP) * 100}%` }}></i></span><span className="rig__t">{t} <small>kNm</small></span>
              </li>
            ))}
          </ul>
          <div className="rigs__support">{SUPPORT.map(([n, l]) => <div key={l}><b>{n}</b><span>{l}</span></div>)}</div>
        </div>
      </div>
    </div></section>
  );
}

/* ---------- Steel: frames, panels and the GB Industrial production line ---------- */
const IMG = "/assets/img/steel/";
const slug = t => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const FRAMES = [["Clear span", "Up to 100 m wide"], ["Curved clear span", "Up to 100 m wide"], ["Lean-to"], ["Multi-gable", "Up to 360 m wide"], ["Multi-span", "Up to 150 m wide"], ["Roof truss system", "Up to 65 m wide"]];
const PANELS = [
  ["Roof and wall sheets", ["Kliplock", "Seamlock", "5 rib", "9 rib", "11 rib", "13 rib", "Curved panel"]],
  ["Insulated sandwich panels", ["3 rib roof panel", "5 rib roof panel", "Wall panel"]],
  ["Floor decking", ["75 × 865 mm", "50 × 1000 mm"]]
];
const PARTS = ["Portal bracing", "Rod bracing", "Cable bracing", "Sag rods", "Gable trim", "Ridge cap", "Gutters", "Drip trim", "Corner trim", "Roof monitor flashing"];
const STAGES = ["Material", "Cutting and drilling", "Automatic welding", "Pre-assembly", "Finishing welding", "Cleaning", "Shot blasting", "Painting", "Packing and freight"];
const Pic = ({ name, alt }) => <img src={`${IMG}${name}.jpg`} alt={alt} loading="lazy" decoding="async" />;
export function SteelProducts() {
  return (
    <section className="section section--subtle"><div className="container">
      <Head eyebrow="Products" title="Steel frames and panels we supply" text="Standard frame types from GB Industrial. Each one can be adapted to your width, height and loads." />
      <div className="frames">
        {FRAMES.map(([t, w], i) => (
          <article key={t} className="frame" data-reveal="" style={{ "--i": i % 3 }}>
            <div className="frame__photo"><Pic name={`${slug(t)}-steel-frame`} alt={`${t} steel frame`} /></div>
            <div className="frame__drawing"><Pic name={`${slug(t)}-frame-drawing`} alt={`${t} frame drawing`} /></div>
            <div className="frame__text"><h3>{t}</h3>{w ? <span>{w}</span> : null}</div>
          </article>
        ))}
      </div>
      <div className="panels__head"><h3 data-reveal="">Roof, wall and floor panels</h3><p data-reveal="" style={{ "--i": 1 }}>Purlins are made from hot-dip galvanised high-strength steel to AS1397 G450/Z275, with a minimum coating of 275 g/m².</p></div>
      {PANELS.map(([group, items]) => (
        <div key={group} className="panels__group"><h4>{group}</h4>
          <div className="panels">{items.map((t, i) => <figure key={t} className="steelpanel" data-reveal="" style={{ "--i": i % 4 }}><Pic name={slug(t)} alt={`${t} profile`} /><figcaption>{t}</figcaption></figure>)}</div>
        </div>
      ))}
      <div className="taglist" data-reveal=""><span className="taglist__label">Bracing and accessories</span>{PARTS.map(t => <span key={t} className="taglist__tag">{t}</span>)}</div>
      <div className="stages on-dark">
        <div className="stages__head"><h3>Made in 9 stages at GB Industrial</h3><p>30,000 m² of factories in Vietnam, processing up to 2,000 tonnes of steel a month.</p></div>
        <ol className="stages__list" data-reveal="">{STAGES.map((t, i) => <li key={t} style={{ "--i": i }}><span className="stages__dot">{i + 1}</span><b>{t}</b></li>)}</ol>
      </div>
    </div></section>
  );
}
