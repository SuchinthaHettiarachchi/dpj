/* History and milestones from DPJ's "Website Text Content" form (R1, Dec 2026); DPJ will send more history detail.
   The founder quote block stays hidden until the family supplies one. */
import Footer from "@/components/Footer";
import { Timeline } from "@/components/Spy";
import { PageHero, Ph, StatBlock, Todo } from "@/components/ui";

export const metadata = { title: { absolute: "Our Story: Building Sri Lanka Since 1960 | DPJ Group" }, description: "From a passenger transport company founded in 1960 to four companies in piling, construction, crane hire and steel. The story of the D.P. Jayasinghe Group." };

/* milestones from DPJ's "Website Text Content" form (R1, Dec 2026) */
const milestones = [
  ["1960", "D.P. Jayasinghe Tours & Transport is founded", "Deshabandu D.P. Jayasinghe starts the passenger transport company that the whole Group grew from.", ["Archive · first DPJ bus", "sand"]],
  ["2013", "D.P. Jayasinghe Piling is established", "The Group moves into specialist foundation engineering, with BAUER piling rigs from Germany.", ["BAUER piling rig", "steel"]],
  ["2016", "DPJ Construction is established", "The Group adds building and civil construction, from planning through to handover."],
  ["2017", "The BAUER BG 39 is launched", "DPJ Piling brings in its flagship rig, the largest BAUER drilling rig in South Asia."],
  ["2026", "D.P. Jayasinghe Steel Engineering is established", "The fourth company becomes local agent of GB Industrial, Vietnam, for pre-engineered steel buildings."]
];

export default function OurStory() {
  return (
    <>
      <main>
        <PageHero crumbs={[["About Us"], ["Our Story & Legacy"]]} title="Building Sri Lanka since 1960" lead="From a passenger transport company founded in 1960 to the D.P. Jayasinghe Group of Companies." bg="construction site" />

        {/* Where it began */}
        <section className="section"><div className="container split">
          <div>
            <p className="eyebrow" data-reveal="">Where it began</p>
            <h2 data-reveal="" style={{ "--i": 1 }}>From passenger buses to four companies</h2>
            <p className="lead" data-reveal="" style={{ "--i": 2, marginTop: 20 }}>In 1960, Deshabandu D.P. Jayasinghe founded D.P. Jayasinghe Tours & Transport, running luxury passenger buses for Sri Lanka's tourism industry.</p>
            <p data-reveal="">Under the founder's guidance, the Group grew with the leadership of its Managing Director, Upali Jayasinghe. The transport company moved into heavy lifting and equipment transport, and new companies followed: piling in 2013, construction in 2016 and steel engineering in 2026.</p>
            <p data-reveal="">What began as a transport business is now the D.P. Jayasinghe Group of Companies, with a strong presence in Sri Lanka's construction and engineering sectors, working from DPJ Tower, Colombo 09.</p>
          </div>
          <div className="grid grid-2" data-reveal="" style={{ alignItems: "end" }}>
            <figure style={{ margin: 0 }}><Ph label="Archive · first DPJ bus" tone="sand" ratio="3/4" /><figcaption style={{ marginTop: 10 }}>One of the first DPJ buses <Todo>photo to supply</Todo></figcaption></figure>
            <figure style={{ margin: 0 }}><Ph label="Archive · early fleet" tone="ink" ratio="1" /><figcaption style={{ marginTop: 10 }}>One of the early fleet</figcaption></figure>
          </div>
        </div></section>

        {/* Founder */}
        <section className="section section--subtle"><div className="container founder">
          <Ph label="Founder portrait · 4:5" tone="sand" data-reveal="" />
          <div>
            <p className="eyebrow" data-reveal="">Our founder</p>
            <h2 data-reveal="" style={{ "--i": 1 }}>Deshabandu D.P. Jayasinghe</h2>
            <p className="dcard__role t-body" style={{ margin: "12px 0 24px" }} data-reveal="">Founder, D.P. Jayasinghe Group of Companies · 1960</p>
            <p data-reveal="">Deshabandu D.P. Jayasinghe founded D.P. Jayasinghe Tours & Transport in 1960, with a fleet of luxury passenger buses for Sri Lanka's tourism industry.</p>
            <p data-reveal="">Every DPJ company grew from the business he started. His guidance shaped the Group as it expanded under his son, Upali Jayasinghe, into piling, construction and steel engineering.</p>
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
