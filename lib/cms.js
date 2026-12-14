/* Page content, read from the built-in data (lib/data.js).
   The CMS version of this file reads the same shapes from Payload; it replaces this one once the CMS has hosting. */
import DPJ, { subOf } from "@/lib/data";

/* newest first: by year, then the order in lib/data.js */
const projects = DPJ.projects.map((p, i) => ({
  slug: p.slug, title: p.title, sub: p.sub, client: p.client, location: p.location, year: p.year, status: p.status,
  tone: subOf(p.sub)?.tone || p.tone || "ink", cover: null, order: i, summary: "", body: []
})).sort((a, b) => b.year - a.year || a.order - b.order);

export async function getProjects() {
  return projects;
}

/* Home "Featured projects": the newest 2 from each company */
export async function getFeaturedProjects(perCompany = 2) {
  const counts = {};
  return projects.filter(p => (counts[p.sub] = (counts[p.sub] || 0) + 1) <= perCompany);
}

const HEADLINES = {
  construction: ["Building and", "civil construction"],
  piling: ["Piling and", "deep foundations"],
  transport: ["Crane hire and", "heavy haulage"],
  steel: ["Pre-engineered", "steel buildings"]
};

export async function getHome() {
  return {
    heroSlides: DPJ.subsidiaries.map(s => ({
      subsidiary: s.slug, eyebrow: s.name, headline: HEADLINES[s.slug][0], highlight: HEADLINES[s.slug][1], text: s.tagline,
      photo: null, button1: [`Explore ${s.name}`, `/${s.slug}`], button2: [`${s.short} projects`, `/projects?category=${s.slug}`]
    }))
  };
}

/* Blog and News & CSR posts, newest first */
export async function getPosts(type) {
  return DPJ.posts
    .filter(p => !type || p.type === type)
    .sort((a, b) => b.date.localeCompare(a.date))
    .map(p => ({ slug: p.slug, title: p.title, type: p.type, topic: p.topic, date: p.date, tone: p.tone, cover: null, text: p.text, body: [] }));
}
