import DPJ from "@/lib/data";
import Footer from "@/components/Footer";
import { DirCard, PageHero } from "@/components/ui";

export const metadata = { title: { absolute: "Leadership | DPJ Group Sri Lanka" }, description: "Meet the directors who lead DPJ Group and its piling, construction, transport and steel companies in Colombo, Sri Lanka." };

/* one shared list for the Group and all four companies */
export default function Board() {
  return (
    <>
      <main>
        <PageHero crumbs={[["About Us"], ["Leadership"]]} title="Leadership" lead="The directors of DPJ Group and its four companies." bg="construction site" />
        <section className="section"><div className="container">
          <h2 className="visually-hidden">Directors</h2>
          <div className="grid grid-4 leaders">{DPJ.directors.map((d, i) => <DirCard key={d.name} d={d} i={i} />)}</div>
        </div></section>
      </main>
      <Footer />
    </>
  );
}
