import Footer from "@/components/Footer";
import { Icon, PageHero } from "@/components/ui";

export const metadata = { title: "Vision, Mission & Values", description: "The vision, mission and values that guide the DPJ Group: safety, quality, integrity, sustainability and leadership on every Sri Lankan project." };

/* Copy from "DPJ Website Content" (Karalliyadda One, Dec 2026) */
const values = [["shield", "Safety", "Everyone on a DPJ site goes home safe. Every lift, pile and pour is planned with that in mind."], ["award", "Quality", "Work is checked against the drawings and specification at every stage, from first survey to handover."], ["handshake", "Integrity", "Fair dealing and honest commitments with clients, partners and staff."], ["leaf", "Sustainability", "Resource-efficient methods and less waste. We reduce, reuse and recycle on site."], ["users", "Leadership", "We develop leaders at every level and train the engineers and operators who build Sri Lanka."]];
const Bg = ({ d }) => <svg className="bg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d={d} /></svg>;

export default function VisionMissionValues() {
  return (
    <>
      <main>
        <PageHero crumbs={[["About Us"], ["Vision, Mission & Values"]]} title="Vision, Mission & Values" lead="What the DP Jayasinghe Group of Companies stands for, across construction, piling, transport and steel in Sri Lanka." bg="construction site" />
        <section className="section"><div className="container vm">
          <div className="vm__card vm__card--v" data-reveal="">
            <Bg d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6" />
            <p className="eyebrow">Our vision</p>
            <p className="statement">To be the group of companies Sri Lanka chooses first for construction, piling, transport and steel, building on more than six decades of trust.</p>
          </div>
          <div className="vm__card vm__card--m" data-reveal="" style={{ "--i": 1 }}>
            <Bg d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" />
            <p className="eyebrow">Our mission</p>
            <p className="statement">To deliver construction, piling, transport and steel work safely, sustainably and to a high standard, with skilled people, our own modern equipment and four companies working as one.</p>
          </div>
        </div></section>
        <section className="section section--subtle"><div className="container">
          <div className="section-head"><div><p className="eyebrow" data-reveal="">Our values</p><h2 data-reveal="" style={{ "--i": 1 }}>Five values on every project</h2></div><p data-reveal="" style={{ maxWidth: "44ch" }}>The standards every DPJ company works to, on every site.</p></div>
          <div className="values">{values.map(([ic, t, d], i) => <div key={t} className="value" data-reveal="" style={{ "--i": i % 3 }}><h4 className="ttl"><Icon name={ic} /><span>{t}</span></h4><p>{d}</p></div>)}</div>
        </div></section>
      </main>
      <Footer cta={{ title: "See the work", text: "Browse completed and ongoing projects from all four companies.", primary: ["View projects", "/projects"], secondary: ["Work with us", "/careers"] }} />
    </>
  );
}
