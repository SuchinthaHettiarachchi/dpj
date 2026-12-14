import { InsightsList } from "@/components/Insights";

export const metadata = { title: { absolute: "News & CSR | DPJ Group, Sri Lanka" }, description: "Company news, project milestones and community work from the DP Jayasinghe Group across Sri Lanka, from new rigs and contracts to school projects." };

export default async function Page({ searchParams }) {
  return <InsightsList type="news" state={(await searchParams).state} />;
}
