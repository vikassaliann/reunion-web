import type { Metadata } from "next";

const BASE_URL = "https://www.reunionglobal.in";

const PAGE_TITLE = "Civil & Construction Services in Udupi | Reunion Global";
const PAGE_DESCRIPTION =
  "Reunion Global offers turnkey civil construction, renovation and interior projects in Udupi. Houses, commercial buildings and interiors, all handled end to end. Get a free consultation.";

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  alternates: { canonical: `${BASE_URL}/civil-construction` },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: `${BASE_URL}/civil-construction`,
    siteName: "REUNION",
    type: "website",
    images: [
      {
        url: "/properties/const/nemmadi-constructions-project-udupi-1.webp",
        width: 1200,
        height: 630,
        alt: "Reunion Global Civil & Construction, Udupi",
      },
    ],
  },
};

export default function CivilConstructionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
