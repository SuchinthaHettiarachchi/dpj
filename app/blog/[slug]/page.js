import { InsightsPost, postMetadata, postsOf } from "@/components/Insights";

/* posts added in the CMS after a build still get a page */
export const generateStaticParams = async () => (await postsOf("blog")).map(p => ({ slug: p.slug }));
export const generateMetadata = async ({ params }) => postMetadata("blog", (await params).slug);

export default async function Page({ params }) {
  return <InsightsPost type="blog" slug={(await params).slug} />;
}
