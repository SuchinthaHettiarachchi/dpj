import Link from "next/link";
import Footer from "@/components/Footer";
import { Crumbs, Icon, Ph, Todo } from "@/components/ui";

export const metadata = { title: { absolute: "Chairman's Message | DPJ Group, Sri Lanka" }, description: "A message from D. Upali Jayasinghe, Chairman of the DP Jayasinghe Group, on six decades of construction, piling and engineering in Sri Lanka." };

export default function ChairmansMessage() {
  return (
    <>
      <main>
        <section className="chair-hero">
          <div className="chair-hero__media" data-reveal=""><Ph label="Chairman portrait" tone="ink" /></div>
          <div className="chair-hero__text">
            <div>
              <Crumbs items={[["About Us"], ["Chairman's Message"]]} />
              <p className="eyebrow" data-reveal="">D. Upali Jayasinghe, Chairman</p>
              <h1 data-reveal="" style={{ "--i": 1 }}>A message from our chairman</h1>
            </div>
            <div className="chair-hero__foot" data-reveal="" style={{ "--i": 2 }}>
              <p>D. Upali Jayasinghe, Chairman and Managing Director, looks back on six decades of DPJ Group and the people who built it.</p>
              <a className="btn btn--quiet" href="#message">Read the message</a>
            </div>
          </div>
        </section>

        <section className="section" id="message"><div className="container" style={{ display: "grid", gridTemplateColumns: "340px 1fr", gap: 80 }} id="chairGrid">
          <aside className="chair-card" data-reveal="">
            <h3>D. Upali Jayasinghe</h3>
            <p className="dcard__role t-body" style={{ marginTop: 6 }}>Chairman and Managing Director, DPJ Group of Companies</p>
            <ul>
              <li><Icon name="award" svg />BSc (Eng) Hons, University of Moratuwa</li>
              <li><Icon name="award" svg />Chartered Engineer (CEng), MIESL</li>
              <li><Icon name="award" svg />30+ years in construction leadership <Todo>credentials to confirm</Todo></li>
            </ul>
          </aside>

          <article className="letter">
            <p className="eyebrow" data-reveal="">Message from the Chairman</p>
            <h2 data-reveal="" style={{ "--i": 1, marginBottom: 32 }}>Six decades on</h2>
            <p data-reveal="">In 1960, the DPJ Group began with one vehicle carrying cargo from the Colombo Port, and a rule that every job is done properly. We still work by that rule. <Todo>message to confirm</Todo></p>
            <p data-reveal="">Over six decades we have grown into four specialist companies: Construction, Piling, Transport and Steel. Each has its own management team. On many of our jobs, two or three of them work side by side.</p>
            <p data-reveal="">Our engineers, operators, drivers and office staff are the reason clients come back to us. Their safety comes first.</p>
            <div className="quote-xl" style={{ margin: "48px 0" }} data-reveal=""><blockquote>“Our name is on every structure we build. That is a responsibility we carry for generations.”</blockquote></div>
            <p data-reveal="">Today we are investing in modern equipment, digital systems and sustainable practices.</p>
            <p data-reveal="">Thank you to our clients, partners and every member of the DPJ family for your trust.</p>
            <div className="signature" data-reveal="">Chairman&apos;s signature</div>
            <p style={{ marginTop: 8 }} data-reveal=""><strong>D. Upali Jayasinghe</strong><br /><small>Chairman and Managing Director, DPJ Group of Companies</small></p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 48 }} data-reveal="">
              <Link className="btn btn--dark" href="/board-of-directors">Meet the board <Icon name="arrow" /></Link>
              <Link className="btn btn--outline" href="/our-story">Read our story</Link>
            </div>
          </article>
        </div></section>
      </main>
      <Footer />
    </>
  );
}
