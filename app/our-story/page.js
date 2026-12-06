import Footer from "@/components/Footer";
import { Timeline } from "@/components/Spy";
import { PageHero, Ph, StatBlock, Todo } from "@/components/ui";

export const metadata = { title: "Our Story & Legacy", description: "How DPJ Group began, our founder, and the milestones since 19XX." };

const milestones = [
  ["19XX", "The company is founded", "Our founder starts out with one lorry and a small team in Kurunegala.", ["Archive image", "sand"]],
  ["1985", "First major road contract", "DPJ completes its first provincial road project."],
  ["1996", "DPJ Piling is established", "Investment in our first bored piling rigs lets DPJ take on bridge and high-rise foundations.", ["Piling rig", "steel"]],
  ["2001", "Second generation takes the lead", "The founder's children join the leadership and the group begins to formalise."],
  ["2008", "DPJ Transport and DPJ Steel", "The group sets up its own vehicle fleet and steel fabrication yard."],
  ["2026", "Third generation joins", "DPJ Group celebrates 50 years as the third generation joins the business.", ["Anniversary", "yellow"], "dates to confirm"]
];

export default function OurStory() {
  return (
    <>
      <main>
        <PageHero crumbs={[["About Us"], ["Our Story & Legacy"]]} title="Our Story & Legacy" lead="How a one-lorry business in Kurunegala became DPJ Group." bg="construction site" />

        {/* Beginning of the company */}
        <section className="section"><div className="container split">
          <div>
            <p className="eyebrow" data-reveal="">Where it began</p>
            <h2 data-reveal="" style={{ "--i": 1 }}>From one lorry to four companies</h2>
            <p className="lead" data-reveal="" style={{ "--i": 2, marginTop: 20 }}>In 19XX, our founder started with a single lorry, a small crew and a reputation for finishing what he started. <Todo /></p>
            <p data-reveal="">Word spread through Kurunegala and beyond. Small jobs became roads, roads became bridges, and the family business grew into four specialist companies.</p>
            <p data-reveal="">Today the second and third generations run DPJ Group.</p>
          </div>
          <div className="grid grid-2" data-reveal="" style={{ alignItems: "end" }}>
            <figure style={{ margin: 0 }}><Ph label="Archive · 1970s" tone="sand" ratio="3/4" /><figcaption style={{ marginTop: 10 }}>The first company lorry <Todo /></figcaption></figure>
            <figure style={{ margin: 0 }}><Ph label="Archive · first site" tone="ink" ratio="1" /><figcaption style={{ marginTop: 10 }}>One of our earliest sites</figcaption></figure>
          </div>
        </div></section>

        {/* Founder */}
        <section className="section section--subtle"><div className="container founder">
          <Ph label="Founder portrait · 4:5" tone="sand" data-reveal="" />
          <div>
            <p className="eyebrow" data-reveal="">Our founder</p>
            <h2 data-reveal="" style={{ "--i": 1 }}>Founder&apos;s Full Name <Todo /></h2>
            <p className="dcard__role" style={{ fontSize: 16, margin: "12px 0 24px" }} data-reveal="">Founder, DPJ Group · 19XX to 20XX</p>
            <p data-reveal="">Born in Kurunegala, our founder learned the trade on site, carrying materials before he ever managed a project. He believed a contractor&apos;s word was his most valuable tool, and that every worker deserved to go home safe.</p>
            <p data-reveal="">His standards still guide us: quote honestly, build carefully, and treat every client&apos;s project as if it were our own home.</p>
            <div className="quote-xl" style={{ marginTop: 36 }} data-reveal=""><blockquote>“Build it so well that your grandchildren will be proud to drive past it.”</blockquote></div>
          </div>
        </div></section>

        {/* Milestones */}
        <section className="section"><div className="container">
          <div className="section-head"><div><p className="eyebrow" data-reveal="">Milestones</p><h2 data-reveal="" style={{ "--i": 1 }}>Milestones since 19XX</h2></div></div>
          <Timeline>
            {milestones.map(([year, title, text, photo, todo]) => (
              <div className="tl" data-reveal="" key={year}>
                <div className="tl__year">{year}</div>
                <div className="tl__body"><h4>{title}</h4><p>{text}{todo ? <> <Todo>{todo}</Todo></> : null}</p>{photo ? <Ph label={photo[0]} tone={photo[1]} /> : null}</div>
              </div>
            ))}
          </Timeline>
        </div></section>

        {/* Legacy figures */}
        <section className="section section--dark on-dark"><div className="container">
          <div className="section-head"><div><p className="eyebrow">Our legacy in numbers</p><h2>DPJ in numbers</h2></div></div>
          <div className="grid grid-4">
            <StatBlock n="50" suffix="+" label="Years in business" />
            <StatBlock n="3" label="Generations of one family" i={1} />
            <StatBlock n="4" label="Specialist companies" i={2} />
            <StatBlock n="1200" suffix="+" label="Projects completed" i={3} />
          </div>
        </div></section>
      </main>
      <Footer cta={{ title: "See our work", text: "Browse current projects or contact our team.", primary: ["View projects", "/projects"], secondary: ["Chairman's message", "/chairmans-message"] }} />
    </>
  );
}
