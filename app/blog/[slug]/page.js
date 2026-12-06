import { InsightsPost, postMetadata, postsOf } from "@/components/Insights";

export const dynamicParams = false;
export const generateStaticParams = () => postsOf("blog").map(p => ({ slug: p.slug }));
export const generateMetadata = async ({ params }) => postMetadata("blog", (await params).slug);

export default async function Page({ params }) {
  return <InsightsPost type="blog" slug={(await params).slug} />;
}
