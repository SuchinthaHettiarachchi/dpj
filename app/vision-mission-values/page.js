import Footer from "@/components/Footer";
import { PageHero } from "@/components/ui";
import ValuesStory from "@/components/ValuesStory";

export const metadata = { title: { absolute: "Vision, Mission & Values | DPJ Group Sri Lanka" }, description: "The vision, mission and values that guide the DPJ Group: safety, quality, integrity, sustainability and leadership on every Sri Lankan project." };

/* Copy from "DPJ Website Content" (Karalliyadda One, Dec 2026) */
const P = "/assets/img/photos/";
const values = [
  { title: "Safety", line: "Everyone goes home safe.", photo: P + "value-safety.jpg", alt: "DPJ crew working at height on a roof structure at night", text: "Safety is critical for DPJ. We maintain a safe, healthy working environment, with the right equipment, training and supervision, to achieve a zero-injury culture.", n: "24", unit: "hrs", proof: "Every accident and dangerous occurrence is reported to Head Office within 24 hours, so senior management can act." },
  { title: "Quality", line: "Right the first time.", photo: P + "value-quality.jpg", alt: "DPJ Piling BAUER rig on site", text: "Our foundations can never be seen or inspected once a project is finished, so every pile is done right the first time and every time, under a Quality Management System.", n: "100", unit: "yrs", proof: "The design life our foundations are built to perform for." },
  { title: "Integrity", line: "We deliver what we promise.", photo: P + "value-integrity.jpg", alt: "Secant pile shoring at a Colombo wastewater pumping station", text: "We hold the highest standards of fairness and ethical behaviour with clients, partners and staff. The clearest proof is who keeps coming back.", n: "8", proof: "Contracts for Larsen & Toubro on Colombo's wastewater pumping stations since 2016, across DPJ Piling and DPJ Construction." },
  { title: "Sustainability", line: "Less fuel, less waste.", photo: P + "value-sustainability.jpg", alt: "Pumping station roof under construction for Colombo's wastewater network", text: "We work in a way that is environmentally responsible and resource-efficient: we reduce, reuse and recycle waste, and invest in cleaner, quieter machines.", n: "30", unit: "%", proof: "Lower fuel use, and much lower noise, from our BAUER BG-39 drilling rig." },
  { title: "Leadership", line: "Everybody here is a leader.", photo: P + "value-leadership.jpg", alt: "DPJ team at work at DPJ Tower", text: "We develop diligent leaders and help everyone reach their career potential, from new graduates to engineers and operators with decades on site.", n: "200", unit: "+", proof: "Engineers, operators and specialists at DPJ Piling alone, several with more than 30 years of experience." }
];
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
        {/* Our values: scroll story with the proof behind each value (client design, Dec 2026) */}
        <section className="section section--dark on-dark"><div className="container">
          <div className="vhead"><h2 data-reveal="">Five values, proven on site</h2><p data-reveal="" style={{ "--i": 1 }}>The standards every DPJ company works to. Each one comes with the evidence behind it.</p></div>
          <ValuesStory values={values} />
        </div></section>
      </main>
      <Footer cta={{ title: "See the work", text: "Browse completed and ongoing projects from all four companies.", primary: ["View projects", "/projects"], secondary: ["Work with us", "/careers"] }} />
    </>
  );
}
