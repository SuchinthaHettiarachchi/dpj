import { InsightsPost, postMetadata, postsOf } from "@/components/Insights";

export const dynamicParams = false;
export const generateStaticParams = () => postsOf("news").map(p => ({ slug: p.slug }));
export const generateMetadata = async ({ params }) => postMetadata("news", (await params).slug);

export default async function Page({ params }) {
  return <InsightsPost type="news" slug={(await params).slug} />;
}
