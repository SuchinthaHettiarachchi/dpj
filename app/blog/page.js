import { InsightsList } from "@/components/Insights";

export const metadata = { title: { absolute: "Engineering Blog: Piling, Construction & Steel | DPJ Group" }, description: "Practical articles from DPJ engineers on piling, construction, cranes and pre-engineered steel buildings in Sri Lanka's soil, climate and rules." };

export default async function Page({ searchParams }) {
  return <InsightsList type="blog" state={(await searchParams).state} />;
}
