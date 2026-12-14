import DPJ, { subOf } from "@/lib/data";
import Footer from "@/components/Footer";
import { Icon, PageHero, fmtDate } from "@/components/ui";

export const metadata = { title: { absolute: "Construction Jobs in Sri Lanka | Careers at DPJ Group" }, description: "Civil engineering, piling, crane and site jobs in Colombo and across Sri Lanka. Join a family-run group with 60+ years in construction. See open roles." };

const perks = [["trend", "Grow with us", "Training, mentoring and clear paths from site roles to leadership."], ["shield", "Safe sites", "Modern equipment and safety training for everyone on site."], ["users", "Family-run", "Directors visit sites regularly and know their crews."], ["award", "Large projects", "Expressways, bridges, hospitals and port works."]];

/* ?state=empty shows the "No open positions" state */
export default async function Careers({ searchParams }) {
  const jobs = (await searchParams).state === "empty" ? [] : DPJ.jobs;
  const careers = DPJ.contact.emails.careers;
  return (
    <>
      <main>
        <PageHero crumbs={[["Careers"]]} eyebrow="Build your career with DPJ" title="Construction and engineering careers in Sri Lanka" lead="Site, engineering and office roles across DPJ Construction, Piling, Transport and Steel." bg="team on site" />

        <section className="section section--subtle"><div className="container">
          <div className="section-head"><div><p className="eyebrow" data-reveal="">Why DPJ</p><h2 data-reveal="" style={{ "--i": 1 }}>Working at DPJ</h2></div></div>
          <div className="perks">{perks.map(([ic, t, d], i) => <div key={t} className="service" data-reveal="" style={{ "--i": i }}><h5 className="ttl"><Icon name={ic} /><span>{t}</span></h5><p>{d}</p></div>)}</div>
        </div></section>

        {/* Job postings (CMS) */}
        <section className="section"><div className="container" style={{ maxWidth: 1080 }}>
          <div className="section-head"><div><p className="eyebrow">Open positions</p><h2>Current vacancies</h2></div><p className="result-count"><b>{jobs.length}</b> open position{jobs.length === 1 ? "" : "s"}</p></div>
          <div>
            {jobs.length ? jobs.map((j, i) => (
              <details key={j.title} className="job" data-reveal="" style={{ "--i": i }} open={i === 0}>
                <summary>
                  <div>
                    <span className="tag" data-sub={j.sub}>{subOf(j.sub).short}</span><h4 style={{ marginTop: 12 }}>{j.title}</h4>
                    <div className="job__meta"><span><Icon name="pin" />{j.location}</span><span><Icon name="briefcase" />{j.type}</span><span><Icon name="clock" />Closes {fmtDate(j.closing)}</span></div>
                  </div>
                  <time className="job__date date" dateTime={j.date}>Posted {fmtDate(j.date)}</time>
                  <span className="job__toggle" aria-hidden="true"><Icon name="plus" /></span>
                </summary>
                <div className="job__body">
                  <div><h6 style={{ marginBottom: 8 }}>About the role</h6><p>{j.text}</p></div>
                  <a className="btn btn--lg" href={`mailto:${careers}?subject=${encodeURIComponent("Application: " + j.title)}`}>Apply via email <Icon name="arrow" /></a>
                </div>
              </details>
            )) : (
              <div className="empty"><div className="empty__icon"><Icon name="briefcase" /></div><h4>No open positions right now</h4><p>We&apos;re not hiring for specific roles at the moment, but you can send your CV to <a href={`mailto:${careers}`}>{careers}</a>.</p><a className="btn btn--dark" href={`mailto:${careers}`}>Email your CV</a></div>
            )}
          </div>
        </div></section>
      </main>
      <Footer cta={{ title: "Don't see the right role?", text: "Send your CV to our HR team and we'll contact you when a suitable position opens.", primary: ["Email your CV", "mailto:careers@dpjgroup.lk?subject=General%20CV%20submission"] }} />
    </>
  );
}
