import { InsightsList, META } from "@/components/Insights";

export const metadata = { title: META.blog.title, description: "Blog from DPJ Group of Companies." };

export default async function Page({ searchParams }) {
  return <InsightsList type="blog" state={(await searchParams).state} />;
}
