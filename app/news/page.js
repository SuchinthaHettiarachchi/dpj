import { InsightsList, META } from "@/components/Insights";

export const metadata = { title: META.news.title, description: "News & CSR from DPJ Group of Companies." };

export default async function Page({ searchParams }) {
  return <InsightsList type="news" state={(await searchParams).state} />;
}
