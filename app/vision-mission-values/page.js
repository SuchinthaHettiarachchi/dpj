import Footer from "@/components/Footer";
import { Icon, PageHero, Todo } from "@/components/ui";

export const metadata = { title: "Vision & Mission, Company Values", description: "DPJ Group's vision, mission and the values behind every project." };

const values = [["shield", "Safety first", "Everyone goes home safe, every day. No deadline is worth an injury."], ["award", "Quality", "Work is checked at every stage against the drawings and specification."], ["handshake", "Integrity", "Honest quotes, honest timelines and honest conversations."], ["users", "Our people", "We train our people and promote from within."], ["clock", "Reliability", "We do what we say, when we say we will."], ["leaf", "Responsibility", "We keep sites clean and safe for the people who live around them."]];
const Bg = ({ d }) => <svg className="bg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d={d} /></svg>;

export default function VisionMissionValues() {
  return (
    <>
      <main>
        <PageHero crumbs={[["About Us"], ["Vision & Mission, Values"]]} title="Vision, Mission & Values" lead="Our vision, our mission and the values we work by." bg="construction site" />
        <section className="section"><div className="container vm">
          <div className="vm__card vm__card--v" data-reveal="">
            <Bg d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6" />
            <p className="eyebrow">Our vision</p>
            <p className="statement">To be the first contractor Sri Lankan clients call for roads, bridges, foundations and steel. <Todo /></p>
          </div>
          <div className="vm__card vm__card--m" data-reveal="" style={{ "--i": 1 }}>
            <Bg d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" />
            <p className="eyebrow">Our mission</p>
            <p className="statement">To deliver construction, piling, transport and steel work safely, to specification and on programme, with trained people and well-maintained equipment. <Todo /></p>
          </div>
        </div></section>
        <section className="section section--subtle"><div className="container">
          <div className="section-head"><div><p className="eyebrow" data-reveal="">Company values</p><h2 data-reveal="" style={{ "--i": 1 }}>What we stand for</h2></div><p data-reveal="" style={{ maxWidth: "44ch" }}>The six values the family business has worked by since it started.</p></div>
          <div className="values">{values.map(([ic, t, d], i) => <div key={t} className="value" data-reveal="" style={{ "--i": i % 3 }}><h4 className="ttl"><Icon name={ic} /><span>{t}</span></h4><p>{d}</p></div>)}</div>
        </div></section>
      </main>
      <Footer cta={{ title: "See the work", text: "Browse completed and ongoing projects from all four companies.", primary: ["View projects", "/projects"], secondary: ["Work with us", "/careers"] }} />
    </>
  );
}
