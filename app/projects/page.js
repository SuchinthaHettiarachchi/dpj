import Footer from "@/components/Footer";
import ProjectsBrowser from "@/components/ProjectsBrowser";
import { PageHero } from "@/components/ui";

export const metadata = { title: "Projects", description: "Construction, piling, transport and steel projects delivered by DPJ Group across Sri Lanka." };

export default async function ProjectsPage({ searchParams }) {
  const q = await searchParams;
  return (
    <>
      <main>
        <PageHero crumbs={[["Projects"]]} eyebrow="Our portfolio" title="Our projects" lead="Completed and ongoing work by DPJ Construction, Piling, Transport and Steel." bg="construction" />
        <ProjectsBrowser initialCategory={q.category} state={q.state} />
      </main>
      <Footer cta={{ title: "Planning something similar?", text: "Tell us about your project and the right DPJ company will get back to you.", primary: ["Start a conversation", "/contact"] }} />
    </>
  );
}
