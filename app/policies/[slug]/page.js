/* Plain policy pages: title, line, text. No hero banner. */
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import { Crumbs } from "@/components/ui";
import { POLICIES } from "@/lib/policies";

export const dynamicParams = false;
export const generateStaticParams = () => POLICIES.map(p => ({ slug: p.slug }));
const find = slug => POLICIES.find(p => p.slug === slug);

export async function generateMetadata({ params }) {
  const p = find((await params).slug);
  return p ? { title: p.title, description: `${p.title} of DPJ Group of Companies, Sri Lanka.` } : {};
}

export default async function PolicyPage({ params }) {
  const p = find((await params).slug);
  if (!p) notFound();
  return (
    <>
      <main className="policy"><div className="container">
        <Crumbs items={[[p.title]]} />
        <header className="policy__head"><h1>{p.title}</h1><p>DPJ Group of Companies</p></header>
        <div className="policy__body">
          {p.sections.length ? p.sections.map(s => (
            <div key={s.heading}>
              <h2>{s.heading}</h2>
              {s.paras?.map((t, i) => <p key={i}>{t}</p>)}
              {s.points ? <ol>{s.points.map((t, i) => <li key={i}>{t}</li>)}</ol> : null}
            </div>
          )) : <p>The text of this policy will be published here soon.</p>}
        </div>
      </div></main>
      <Footer cta={false} />
    </>
  );
}
