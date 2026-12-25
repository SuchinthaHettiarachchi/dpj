/* Footer: call-to-action card + full-width footer card with map (client reference, 26 Nov).
   cta={false} hides the call to action; otherwise pass { title, text, primary: [label, href], secondary }. */
import DPJ from "@/lib/data";
import { POLICIES } from "@/lib/policies";
import { A, Icon, Logo, tel } from "./ui";

const CTA_DEFAULT = { title: "Ready to start your project?", text: "Tell us what you are planning and the right DPJ company will get back to you.", primary: ["Contact us", "/contact"] };

export default function Footer({ cta = {} }) {
  const c = DPJ.contact;
  const o = cta ? { ...CTA_DEFAULT, ...cta } : null;
  return (
    <footer className="footer">
      {o ? (
        <div className="container"><div className="fcta-slot">
          <section className="fcta" aria-labelledby="fcta-title">
            <h2 id="fcta-title">{o.title}</h2>
            <p>{o.text}</p>
            <div className="fcta__actions">
              <A className="btn btn--light" href={o.primary[1]}>{o.primary[0]}</A>
              {o.secondary ? <A className="btn btn--outline-light" href={o.secondary[1]}>{o.secondary[0]}</A> : null}
            </div>
          </section>
        </div></div>
      ) : null}
      <div className="fpanel"><div className="container">
        <div className="fcard">
          <div className="fcard__top">
            <div className="fcard__brand"><Logo /><p>A family-owned Sri Lankan group working in construction, piling, transport and steel since 1960.</p></div>
            <div className="fcard__cols">
              <div><h6>Quick links</h6><ul>
                <li><A href="/our-story">About Us</A></li><li><A href="/projects">Projects</A></li><li><A href="/blog">Insights</A></li><li><A href="/careers">Careers</A></li><li><A href="/contact">Contact</A></li>
              </ul></div>
              <div><h6>Subsidiaries</h6><ul>{DPJ.subsidiaries.map(s => <li key={s.slug}><A href={`/${s.slug}`}>{s.short}</A></li>)}</ul></div>
              <div><h6>Policies</h6><ul>{POLICIES.map(p => <li key={p.slug}><A href={`/policies/${p.slug}`}>{p.title}</A></li>)}</ul></div>
              <div><h6>Head office</h6><ul className="fcard__contact">
                <li><span className="mi"><Icon name="pin" /></span><span>{c.address}</span></li>
                <li><span className="mi"><Icon name="phone" /></span><span>{tel(c.phone)}<br />{tel(c.phone2)}</span></li>
                <li><span className="mi"><Icon name="mail" /></span><a href={`mailto:${c.emails.general}`}>{c.emails.general}</a></li>
              </ul></div>
            </div>
            <div className="fmap"><iframe src={`https://maps.google.com/maps?q=${encodeURIComponent(c.map)}&z=13&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="DPJ Group head office on Google Maps"></iframe></div>
          </div>
          <div className="fcard__bar"><span>© 2026 DPJ Group of Companies. All rights reserved.</span><span className="fcard__legal"><A href="/privacy-policy">Privacy Policy</A></span></div>
        </div>
      </div></div>
    </footer>
  );
}
