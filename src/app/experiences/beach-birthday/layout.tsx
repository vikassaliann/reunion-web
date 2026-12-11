import type { Metadata } from "next";
import { getKeywordSeo } from "@/data/keywordGuide";

const BASE_URL = "https://www.reunionglobal.in";
const CANONICAL = `${BASE_URL}/experiences/beach-birthday`;

const seo = getKeywordSeo("/experiences/beach-birthday");
const PAGE_TITLE = seo?.title ?? "Beach Birthday Celebration in Udupi | REUNION";
const PAGE_DESCRIPTION =
  seo?.description ??
  "Celebrate a birthday on the beach in Udupi — decorated beachside setup at Mattu Beach with dinner and cake. Packages for couples, families and groups.";

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Beach Birthday Celebration in Udupi — REUNION",
  alternateName: ["Birthday Celebration in Udupi on Mattu Beach", "Beach Birthday in Udupi"],
  description: PAGE_DESCRIPTION,
  url: CANONICAL,
  provider: {
    "@type": "Organization",
    name: "Reunion Global Private Ltd.",
    alternateName: "REUNION",
    url: BASE_URL,
    logo: `${BASE_URL}/reunion-logo-black.png`,
  },
  areaServed: [
    {
      "@type": "City",
      name: "Udupi",
      containedInPlace: { "@type": "State", name: "Karnataka" },
    },
    { "@type": "Place", name: "Mattu Beach, Udupi" },
  ],
  serviceType: "Beach birthday celebration in Udupi",
  offers: {
    "@type": "Offer",
    availability: "https://schema.org/InStock",
    url: CANONICAL,
    priceCurrency: "INR",
    description: "Private beach birthday setup on Mattu Beach, Udupi — enquire for packages",
  },
  image: `${BASE_URL}/properties/experiences/candlelight/bdy/beach-birthday-hero-mattu-sunset.jpg`,
};

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  alternates: { canonical: CANONICAL },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: CANONICAL,
    siteName: "REUNION",
    type: "website",
    images: [
      {
        url: "/properties/experiences/candlelight/bdy/beach-birthday-hero-mattu-sunset.jpg",
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: ["/properties/experiences/candlelight/bdy/beach-birthday-hero-mattu-sunset.jpg"],
  },
};

export default function BeachBirthdayLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      {children}
    </>
  );
}
