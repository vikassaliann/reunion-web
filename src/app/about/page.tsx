import AboutPageClient from "@/components/AboutPageClient";

export const dynamic = "force-static";
export const revalidate = 86400;

export default function AboutPage() {
  return <AboutPageClient />;
}
