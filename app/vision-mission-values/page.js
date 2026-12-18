import Footer from "@/components/Footer";
import { PageHero } from "@/components/ui";
import ValuesStory from "@/components/ValuesStory";

export const metadata = { title: { absolute: "Vision, Mission & Values | DPJ Group Sri Lanka" }, description: "The vision, mission and seven values that guide the DPJ Group: quality, integrity, innovation, safety, reliability, teamwork and customer satisfaction." };

/* Vision, mission and the seven values from DPJ's "Website Text Content" form (R1, Dec 2026).
   The proof figures come from "DPJ Website Content" and the client list. Two photos are reused until DPJ sends more. */
const P = "/assets/img/photos/";
const values = [
  { title: "Quality & Excellence", line: "Right the first time.", photo: P + "value-quality.jpg", alt: "DPJ Piling BAUER rig on site", text: "Maintaining the highest standards of quality and excellence in every project, product and service we deliver.", n: "100", unit: "yrs", proof: "The design life our foundations are built to perform for." },
  { title: "Integrity & Trust", line: "We deliver what we promise.", photo: P + "value-integrity.jpg", alt: "Secant pile shoring at a Colombo wastewater pumping station", text: "Conducting our business with honesty, transparency, accountability and professionalism.", n: "8", proof: "Contracts for Larsen & Toubro on Colombo's wastewater pumping stations since 2016, across DPJ Piling and DPJ Construction." },
  { title: "Innovation & Technology", line: "Modern machines, better methods.", photo: P + "piling-rig.jpg", alt: "DPJ BAUER piling rig on a Colombo site", text: "Embracing modern technologies, innovative engineering solutions and international expertise to enhance our capabilities.", n: "11", proof: "European-built BAUER piling rigs, including the largest BAUER drilling rig in South Asia." },
  { title: "Safety & Responsibility", line: "Everyone goes home safe.", photo: P + "value-safety.jpg", alt: "DPJ crew working at height on a roof structure at night", text: "Prioritising the health, safety and well-being of our employees, clients and stakeholders.", n: "24", unit: "hrs", proof: "Every accident and dangerous occurrence is reported to Head Office within 24 hours, so senior management can act." },
  { title: "Commitment & Reliability", line: "Done when we said it would be.", photo: P + "value-sustainability.jpg", alt: "Pumping station roof under construction for Colombo's wastewater network", text: "Delivering on our promises through dedication, efficiency and consistent performance.", n: "1960", proof: "The year the Group began. Clients have relied on DPJ ever since." },
  { title: "Teamwork & Collaboration", line: "Four companies, one team.", photo: P + "value-leadership.jpg", alt: "DPJ team at work at DPJ Tower", text: "Bringing together the expertise, resources and capabilities of our subsidiaries, employees and strategic partners.", n: "200", unit: "+", proof: "Engineers, operators and specialists at DPJ Piling alone, working alongside the other three DPJ companies." },
  { title: "Customer Satisfaction", line: "Clients who come back.", photo: P + "value-integrity.jpg", alt: "DPJ piling work on a Colombo pumping station", text: "Understanding client requirements and exceeding expectations through reliable services and effective project delivery.", n: "30", unit: "+", proof: "Clients DPJ Piling has worked for, from Larsen & Toubro and China State Construction to Sri Lankan ministries." }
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
            <p className="statement">To be a leading, diversified business group, recognised for building a stronger future through engineering excellence, innovative solutions, quality construction and exceptional service.</p>
          </div>
          <div className="vm__card vm__card--m" data-reveal="" style={{ "--i": 1 }}>
            <Bg d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" />
            <p className="eyebrow">Our mission</p>
            <p className="statement">To deliver comprehensive, high-quality and innovative solutions.</p>
            <p className="vm__more">That covers construction, engineering, piling, structural steel fabrication and erection, pre-engineered buildings (PEB), heavy machinery, and heavy lifting and equipment transport. Through our combined capabilities, international partnerships, advanced technology and skilled workforce, we provide complete turnkey solutions to the highest standards of quality, safety and efficiency. We are committed to exceeding client expectations, building long-term relationships, growing our technical expertise and contributing to sustainable national development.</p>
          </div>
        </div></section>
        {/* Our values: scroll story with the proof behind each value (client design, Dec 2026) */}
        <section className="section section--dark on-dark"><div className="container">
          <div className="vhead"><h2 data-reveal="">Seven values, proven on site</h2><p data-reveal="" style={{ "--i": 1 }}>The standards every DPJ company works to. Each one comes with the evidence behind it.</p></div>
          <ValuesStory values={values} />
        </div></section>
      </main>
      <Footer cta={{ title: "See the work", text: "Browse completed and ongoing projects from all four companies.", primary: ["View projects", "/projects"], secondary: ["Work with us", "/careers"] }} />
    </>
  );
}
