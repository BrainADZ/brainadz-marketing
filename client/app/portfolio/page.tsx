import type { Metadata } from "next";
import PortfolioClient from "./PortfolioClient";

const categories: Record<string, string> = {
  "web-design": "Web Design",
  seo: "SEO",
  "digital-marketing": "Digital Marketing",
  "performance-marketing": "Performance Marketing",
  "creative-media": "Creative Media",
};

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}): Promise<Metadata> {
  const { category } = await searchParams;
  const name = category ? categories[category] : undefined;
  return {
    title: name ? `${name} Portfolio | BrainADZ Marketing` : "Portfolio | BrainADZ Marketing",
    description: name
      ? `Explore BrainADZ ${name.toLowerCase()} projects and client work.`
      : "Explore BrainADZ projects across web design, SEO, digital marketing, performance marketing and creative media.",
    alternates: { canonical: name ? `/portfolio?category=${category}` : "/portfolio" },
  };
}

export default function Page() {
  return <PortfolioClient />;
}
