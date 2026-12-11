import type { Metadata } from "next";
import { getKeywordSeo } from "@/data/keywordGuide";

const BASE_URL = "https://www.reunionglobal.in";

/** Keep /about SSG — was observed as cache-control: no-store on live Worker. */
export const dynamic = "force-static";
export const revalidate = 86400;

const seo = getKeywordSeo("/about");
const PAGE_TITLE = seo?.title ?? "About REUNION (Reunion Global) | Hospitality, Udupi";
const PAGE_DESCRIPTION =
  seo?.description ??
  "REUNION is a hospitality management company in Udupi, Karnataka, trusted by 30+ property owners. Meet the team behind our beach villas, café and city stays.";

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: `${BASE_URL}/about`,
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: `${BASE_URL}/about`,
    siteName: "REUNION",
    type: "website",
    images: [
      {
        url: "/properties/ocean-manor/reunion-ocean-manor-hoode-beach-udupi.webp",
        width: 1200,
        height: 630,
        alt: "About Reunion Global — Hospitality Management in Udupi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: ["/properties/ocean-manor/reunion-ocean-manor-hoode-beach-udupi.webp"],
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
