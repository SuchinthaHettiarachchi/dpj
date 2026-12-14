/* Copy from "DPJ Website Content" (Karalliyadda One, Dec 2026). Sources: Daily FT and Business Today
   (2013–2019) and the DPJ company profiles. The founder quote block stays hidden until the family supplies one. */
import Footer from "@/components/Footer";
import { Timeline } from "@/components/Spy";
import { PageHero, Ph, StatBlock, Todo } from "@/components/ui";

export const metadata = { title: { absolute: "Our Story: Building Sri Lanka Since 1960 | DPJ Group" }, description: "From one vehicle at the Colombo Port in 1960 to four companies in piling, construction, crane hire and steel. The story of the DP Jayasinghe Group." };

const milestones = [
  ["1960", "The Group is founded", "Deshabandu D.P. Jayasinghe starts a transport company with one vehicle carrying cargo from the Colombo Port.", ["Archive · first DPJ vehicle", "sand"]],
  ["2010", "Construction work begins", "The Group takes on construction alongside transport, heavy machinery and logistics."],
  ["2013", "D P Jayasinghe Piling is launched", "A Rs. 750 million investment creates the piling company, with BAUER rigs from Germany and its own workshop.", ["BAUER piling rig", "steel"]],
  ["2014", "First landmark piling contract", "DPJ Piling becomes main piling contractor for TATA Housing's One Colombo project in Slave Island."],
  ["2015", "New Group building in Rajagiriya", "A 10-storey, 103,000 sq ft building opens on Parliament Road."],
  ["2017", "The BAUER BG 39 arrives", "DPJ Piling brings in its flagship rig for the largest pile diameters."],
  ["2019", "Ten BAUER rigs strong", "DPJ Piling finishes the Tri-Zen piling contract ahead of schedule."],
  ["2025", "Colombo West International Container Terminal", "DPJ Piling completes 555 piles for the new deep-water terminal.", ["Container terminal piling", "steel"]],
  ["2026", "DPJ Steel Engineering is established", "The fourth company becomes local agent of GB Industrial, Vietnam, for pre-engineered steel buildings."]
];

export default function OurStory() {
  return (
    <>
      <main>
        <PageHero crumbs={[["About Us"], ["Our Story & Legacy"]]} title="Building Sri Lanka since 1960" lead="From one vehicle at the Colombo Port in 1960 to the DP Jayasinghe Group of Companies." bg="construction site" />

        {/* Where it began */}
        <section className="section"><div className="container split">
          <div>
            <p className="eyebrow" data-reveal="">Where it began</p>
            <h2 data-reveal="" style={{ "--i": 1 }}>From one vehicle to four companies</h2>
            <p className="lead" data-reveal="" style={{ "--i": 2, marginTop: 20 }}>In 1960, Deshabandu D.P. Jayasinghe started a transport business with a single vehicle, carrying cargo from the Colombo Port.</p>
            <p data-reveal="">One contract led to the next. The fleet grew into heavy machinery, a container yard beside the port, and clearing and forwarding services. Construction work followed in 2010, and in 2013 the Group launched D P Jayasinghe Piling with BAUER rigs from Germany.</p>
            <p data-reveal="">Today four specialist companies in construction, piling, transport and steel engineering work as one group from DPJ Tower, Colombo 09, led by Chairman and Managing Director D. Upali Jayasinghe.</p>
          </div>
          <div className="grid grid-2" data-reveal="" style={{ alignItems: "end" }}>
            <figure style={{ margin: 0 }}><Ph label="Archive · first DPJ vehicle" tone="sand" ratio="3/4" /><figcaption style={{ marginTop: 10 }}>The first DPJ vehicle <Todo>photo to supply</Todo></figcaption></figure>
            <figure style={{ margin: 0 }}><Ph label="Archive · early fleet" tone="ink" ratio="1" /><figcaption style={{ marginTop: 10 }}>One of the early fleet</figcaption></figure>
          </div>
        </div></section>

        {/* Founder */}
        <section className="section section--subtle"><div className="container founder">
          <Ph label="Founder portrait · 4:5" tone="sand" data-reveal="" />
          <div>
            <p className="eyebrow" data-reveal="">Our founder</p>
            <h2 data-reveal="" style={{ "--i": 1 }}>Deshabandu D.P. Jayasinghe</h2>
            <p className="dcard__role t-body" style={{ margin: "12px 0 24px" }} data-reveal="">Founder, DP Jayasinghe Group of Companies · 1960</p>
            <p data-reveal="">Deshabandu D.P. Jayasinghe founded the Group in 1960 as a transport company, with one vehicle and the Colombo Port as his first place of work.</p>
            <p data-reveal="">From that start he built a family-owned group spanning transport, heavy machinery, construction, logistics and property. All four DPJ companies grew from the business he started.</p>
          </div>
        </div></section>

        {/* Milestones */}
        <section className="section"><div className="container">
          <div className="section-head"><div><p className="eyebrow" data-reveal="">Milestones</p><h2 data-reveal="" style={{ "--i": 1 }}>Milestones since 1960</h2></div></div>
          <Timeline>
            {milestones.map(([year, title, text, photo]) => (
              <div className="tl" data-reveal="" key={year}>
                <div className="tl__year">{year}</div>
                <div className="tl__body"><h4>{title}</h4><p>{text}</p>{photo ? <Ph label={photo[0]} tone={photo[1]} /> : null}</div>
              </div>
            ))}
          </Timeline>
        </div></section>

        {/* Legacy figures */}
        <section className="section section--dark on-dark"><div className="container">
          <div className="section-head"><div><p className="eyebrow">Our legacy in numbers</p><h2>Six decades in numbers</h2></div></div>
          <div className="grid grid-4">
            <StatBlock icon="calendar" n="1960" suffix={null} label="Year the Group was founded" />
            <StatBlock icon="building" n="4" suffix=" companies" label="Specialist companies in one group" i={1} />
            <StatBlock icon="piling" n="11" suffix=" rigs" label="BAUER piling rigs" i={2} />
            <StatBlock icon="hardhat" n="200" suffix="+" label="Piling engineers and specialists" i={3} />
          </div>
        </div></section>
      </main>
      <Footer cta={{ title: "See our work", text: "Browse current projects or contact our team.", primary: ["View projects", "/projects"], secondary: ["Chairman's message", "/chairmans-message"] }} />
    </>
  );
}
