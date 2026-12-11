import type { Metadata } from "next";
import { getKeywordSeo } from "@/data/keywordGuide";

const BASE_URL = "https://www.reunionglobal.in";
const seo = getKeywordSeo("/experiences");
const PAGE_TITLE = seo?.title ?? "Experiences in Udupi | Coastal Celebrations | REUNION";
const PAGE_DESCRIPTION =
  seo?.description ??
  "Candlelight dinners on Mattu Beach, beach birthdays, wellness and curated coastal experiences in Udupi, hosted by REUNION.";

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  alternates: { canonical: `${BASE_URL}/experiences` },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: `${BASE_URL}/experiences`,
    siteName: "REUNION",
    type: "website",
    images: [
      {
        url: "/properties/ocean-cafe/reunion-ocean-cafe-hero-mattu-beach-udupi.webp",
        width: 1200,
        height: 630,
        alt: "REUNION Experiences",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: ["/properties/ocean-cafe/reunion-ocean-cafe-hero-mattu-beach-udupi.webp"],
  },
};

export default function ExperiencesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
