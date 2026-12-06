import Footer from "@/components/Footer";
import { Toc } from "@/components/Spy";
import { Crumbs, Icon, Ph, Todo } from "@/components/ui";

export const metadata = { title: "Privacy Policy", description: "How DPJ Group collects, uses and protects your personal information." };

const S = [
  ["Who we are", "DPJ Group of Companies and its subsidiaries (DPJ Construction, DPJ Piling, DPJ Transport and DPJ Steel) are responsible for the personal information collected through this website."],
  ["Information we collect", "When you use our contact form we collect your name, email address, phone number, company (optional), enquiry type and message. We also collect basic technical information such as your browser type and pages visited."],
  ["How we use your information", "We use your details only to respond to your enquiry, route it to the right team, and improve our website. We do not sell your information."],
  ["Cookies and analytics", "We use essential cookies to run the website and analytics cookies, with your consent, to understand how visitors use it."],
  ["Sharing your information", "Your information is shared only with DPJ Group staff who need it to respond, and with trusted service providers who host our website and send our emails."],
  ["How long we keep it", "Enquiries are kept for up to 24 months, unless a longer period is required by law."],
  ["Your rights", "You can ask to see, correct or delete the personal information we hold about you at any time."],
  ["Security", "We protect your information with encryption in transit, access controls and regular backups."],
  ["Contact us", "For any privacy questions, email info@dpjgroup.lk or write to our head office."]
];
const id = t => t.toLowerCase().replace(/[^a-z]+/g, "-");

export default function Privacy() {
  return (
    <>
      <main>
        <section className="page-hero on-dark">
          <div className="page-hero__bg"><Ph label="office · banner" /></div>
          <div className="container">
            <Crumbs items={[["Privacy Policy"]]} />
            <h1>Privacy Policy</h1>
            <p className="lead">Last updated: <time dateTime="2026-11-22" style={{ color: "inherit", fontSize: "inherit", letterSpacing: 0, textTransform: "none" }}>22 November 2026</time></p>
          </div>
        </section>
        <section className="section"><div className="container legal">
          <Toc items={S.map(([t], i) => [id(t), `${i + 1}. ${t}`])} />
          <div className="article" style={{ margin: 0 }}>
            <div className="alert" style={{ color: "var(--amber-700)", background: "var(--gold-50)", borderColor: "var(--gold-100)", marginBottom: 40 }}><Icon name="alert" /><div><strong>Draft structure</strong><p>Final policy text will be supplied and approved by DPJ Group.</p></div></div>
            {S.map(([t, p], i) => (
              <section key={t} id={id(t)}><h3>{i + 1}. {t}</h3><p>{p}</p><p>Additional detail for this section will follow the policy approved by DPJ Group&apos;s legal advisers. <Todo /></p></section>
            ))}
          </div>
        </div></section>
      </main>
      <Footer />
    </>
  );
}
