import Footer from "@/components/Footer";
import ProjectsBrowser from "@/components/ProjectsBrowser";
import { PageHero } from "@/components/ui";
import { getProjects } from "@/lib/cms";

export const metadata = { title: { absolute: "Construction & Piling Projects in Sri Lanka | DPJ Group" }, description: "Construction and piling projects across Sri Lanka: expressways, port terminals, high-rises and pumping stations by DPJ. Browse by company." };

export default async function ProjectsPage({ searchParams }) {
  const [q, projects] = await Promise.all([searchParams, getProjects()]);
  return (
    <>
      <main>
        <PageHero crumbs={[["Projects"]]} eyebrow="Our portfolio" title="Projects across Sri Lanka" lead="Completed and ongoing work by DPJ Construction, Piling, Transport and Steel." bg="construction" />
        <ProjectsBrowser projects={projects} initialCategory={q.category} initialStatus={q.status} state={q.state} />
      </main>
      <Footer cta={{ title: "Planning something similar?", text: "Tell us about your project and the right DPJ company will get back to you.", primary: ["Start a conversation", "/contact"] }} />
    </>
  );
}
