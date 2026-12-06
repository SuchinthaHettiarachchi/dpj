import DPJ from "@/lib/data";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import { Crumbs, Icon, Todo, tel } from "@/components/ui";

export const metadata = { title: "Contact", description: "Contact DPJ Group about investments, partnerships, careers or a project." };

export default async function Contact({ searchParams }) {
  const q = await searchParams;
  const C = DPJ.contact;
  const quick = [[`https://wa.me/${C.whatsapp}`, "whatsapp", "Chat with us on WhatsApp", true], [`mailto:${C.emails.general}`, "mail", "Send us an email"], [`tel:${C.phone.replace(/\s/g, "")}`, "phone", `Call ${C.phone}`]];
  const emails = [["Investments", "investments"], ["Partnerships", "partnerships"], ["Careers", "careers"], ["General", "general"]];
  return (
    <>
      <main>
        <section className="contact2"><div className="container contact2__grid">
          <div className="contact2__main">
            <Crumbs items={[["Contact"]]} />
            <h1>How can we help?</h1>
            <p className="lead">Investments, partnerships, careers or a new project. Pick a topic and the right team will reply within two working days.</p>
            <ul className="contact2__quick">
              {quick.map(([h, ic, l, ext]) => <li key={ic}><a href={h} {...(ext ? { target: "_blank", rel: "noopener" } : {})}><Icon name={ic} /><span>{l}</span></a></li>)}
            </ul>
            {/* key: a new ?state= or ?type= link remounts the form in that state */}
            <ContactForm key={`${q.state}-${q.type}`} state={q.state} type={q.type} />
          </div>

          <aside className="contact2__map map">
            <iframe className="map__frame" src={`https://maps.google.com/maps?q=${encodeURIComponent(C.map)}&z=13&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="DPJ Group head office on Google Maps"></iframe>
            <div className="map__card"><b>DPJ Group Head Office</b><span>No. 00, Head Office Road, Colombo <Todo /></span>
              <p style={{ marginTop: 12 }}><a className="link-arrow" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(C.map)}`} target="_blank" rel="noopener"><span>Get directions</span><Icon name="arrow" /></a></p>
            </div>
          </aside>
        </div></section>

        <section className="section section--subtle"><div className="container">
          <div className="section-head"><div><p className="eyebrow">Other ways to reach us</p><h2>Head office and teams</h2></div></div>
          <div className="contact2__dir">
            <div><h3 className="cdir__title">Head office</h3><dl className="cdir">
              <div><dt><span className="mi"><Icon name="pin" /></span>Address</dt><dd>{C.address} <Todo /></dd></div>
              <div><dt><span className="mi"><Icon name="phone" /></span>Phone</dt><dd>{tel(C.phone)}<br />{tel(C.phone2)}</dd></div>
              <div><dt><span className="mi"><Icon name="clock" /></span>Office hours</dt><dd>Monday to Friday<br />8:30 AM to 5:00 PM</dd></div>
            </dl></div>
            <div><h3 className="cdir__title">Email</h3><dl className="cdir">
              {emails.map(([l, k]) => <div key={k}><dt><span className="mi"><Icon name="mail" /></span>{l}</dt><dd><a href={`mailto:${C.emails[k]}`}>{C.emails[k]}</a></dd></div>)}
            </dl></div>
            <div><h3 className="cdir__title">Social media</h3><ul className="cdir__social">
              {[["Facebook", "facebook"], ["LinkedIn", "linkedin"], ["Instagram", "instagram"], ["YouTube", "youtube"]].map(([l, ic]) => <li key={ic}><a href="#"><Icon name={ic} /><span>{l}</span></a></li>)}
            </ul></div>
          </div>
        </div></section>
      </main>
      <Footer cta={false} />
    </>
  );
}
