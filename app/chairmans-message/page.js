import Link from "next/link";
import Footer from "@/components/Footer";
import { Crumbs, Icon, Ph } from "@/components/ui";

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
              <p>D. Upali Jayasinghe, Chairman and Managing Director, on following in his father&apos;s footsteps and growing the Group into four companies.</p>
              <a className="btn btn--quiet" href="#message">Read the message</a>
            </div>
          </div>
        </section>

        <section className="section" id="message"><div className="container" style={{ display: "grid", gridTemplateColumns: "340px 1fr", gap: 80 }} id="chairGrid">
          <aside className="chair-card" data-reveal="">
            <h3>D. Upali Jayasinghe</h3>
            <p className="dcard__role t-body" style={{ marginTop: 6 }}>Chairman and Managing Director, DPJ Group of Companies</p>
            <ul>
              <li><Icon name="award" svg />Guided by his father, the Group&apos;s founder, from the age of 18</li>
              <li><Icon name="award" svg />Background in machinery and plant operations</li>
            </ul>
          </aside>

          <article className="letter">
            <p className="eyebrow" data-reveal="">Message from the Chairman</p>
            <h2 data-reveal="" style={{ "--i": 1, marginBottom: 32 }}>Following in my father&apos;s footsteps</h2>
            {/* message from DPJ's "Website Text Content" form (R1, Dec 2026) */}
            <p data-reveal="">Today, as Managing Director, it gives me great pleasure to reflect on our journey of success, following in my father&apos;s footsteps. His influence and guidance, which I received from the age of 18, have been the inspiration that has guided me throughout my journey.</p>
            <p data-reveal="">Years of dedicated service to our customers, and the trust and admiration they have placed in us, have shaped the organisation into what it is today and established our presence in our chosen fields of business. We continue to expand our engineering capabilities by embracing modern technologies and innovative methods.</p>
            <p data-reveal="">Drawing on my knowledge and experience in machinery and plant operations, we have expanded our business through specialised subsidiary companies: D.P. Jayasinghe Piling Company, DPJ Construction, D.P. Jayasinghe Steel Engineering and D.P. Jayasinghe Tours &amp; Transport.</p>
            <div className="signature" data-reveal="">Chairman&apos;s signature</div>
            <p style={{ marginTop: 8 }} data-reveal=""><strong>D. Upali Jayasinghe</strong><br /><small>Chairman and Managing Director, DPJ Group of Companies</small></p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 48 }} data-reveal="">
              <Link className="btn btn--dark" href="/board-of-directors">Meet the leadership <Icon name="arrow" /></Link>
              <Link className="btn btn--outline" href="/our-story">Read our story</Link>
            </div>
          </article>
        </div></section>
      </main>
      <Footer />
    </>
  );
}
