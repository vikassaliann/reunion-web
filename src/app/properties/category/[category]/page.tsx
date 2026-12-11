import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import propertiesData from "@/data/properties.json";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import type { Metadata } from "next";
import FilterDropdown from "@/components/FilterDropdown";
import { CATEGORIES, CATEGORY_MAP } from "@/utils/categories";
import ExpandablePageFaq from "@/components/ExpandablePageFaq";
import KeywordSeoSections from "@/components/KeywordSeoSections";
import { SHOW_KEYWORD_GUIDE_SECTIONS } from "@/data/siteFlags";
import KeywordFaqJsonLd from "@/components/KeywordFaqJsonLd";
import { getKeywordSeo } from "@/data/keywordGuide";
import { heroImageAlt } from "@/data/imageAlt";
import { BEACH_GROUPS, PROPERTY_GUESTS } from "@/data/propertyGuests";
const BASE_URL = "https://www.reunionglobal.in";

const CATEGORY_OG_IMAGE: Record<string, string> = {
  "beach-villas": "/properties/ocean-manor/reunion-ocean-manor-hoode-beach-udupi.webp",
  "beach-stays": "/properties/velvet/reunion-velvet-tides-udupi.webp",
  "city-stays": "/properties/krshna/reunion-krshna-manipal-udupi.webp",
  "hotel-stays": "/properties/de-homes/reunion-de-homes-udupi.webp",
  "shivamogga-stays": "/properties/reunion-serene/reunion-serene-shivamogga.webp",
};

type PropertyRow = (typeof propertiesData)[number];

function beachGroupForProperty(id: string) {
  return BEACH_GROUPS.find((g) => g.propertyIds.includes(id));
}

function distanceForBeachVilla(prop: PropertyRow): string {
  const group = beachGroupForProperty(prop.id);
  return group?.walkNote ?? "Contact us";
}

const CATEGORY_INTRO: Record<string, string> = {
  "beach-villas":
    "REUNION's private beach villas in Udupi sit steps from Hoode, Uchila, Kapu, Mattu and Malpe beaches — an easy weekend trip from Bangalore.",
  "beach-stays":
    "REUNION beach stays in Udupi — coastal getaways by the Arabian Sea, starting with Velvet Tides for couples, families and small groups.",
  "city-stays":
    "REUNION's city villas in Udupi put you close to Sri Krishna Matha, Manipal and Udupi town — ideal for families, temple visits and longer stays.",
  "hotel-stays":
    "Hotel and boutique stays at REUNION — De Homes suites near Sri Krishna Temple, Udupi, and D Square hotel & resort in Koteshwara.",
  "shivamogga-stays":
    "Reunion Serene — private pool villa stay near Shivamogga and Jog Falls for families and groups in the Malnad.",
};

const CATEGORY_SEO: Record<string, { title: string; description: string }> = {
  "beach-villas": {
    title: "Beach Stay in Udupi | Private Beach Villas | REUNION",
    description:
      "Beach stays in Udupi, steps from the sand: private beachfront villas at Mattu, Hoode, Kapu, Uchila and Malpe for families and groups. Enquire on WhatsApp.",
  },
  "beach-stays": {
    title: "Beach Stays in Udupi | Velvet Tides | REUNION",
    description:
      "Beach stays in Udupi by REUNION — Velvet Tides and coastal getaways for couples and families. Enquire to book your dates.",
  },
  "city-stays": {
    title: "Homestays in Udupi near Krishna Matha | REUNION",
    description:
      "Homestays in Udupi with the privacy of a villa: furnished homes near Sri Krishna Matha with kitchens, AC bedrooms and parking. By REUNION.",
  },
  "hotel-stays": {
    title: "Hotels in Udupi | Boutique Suites & Resort Stays | REUNION",
    description:
      "Hotels in Udupi with a personal touch: boutique suites near Sri Krishna Temple and a hotel and resort in Koteshwara. Book direct with REUNION.",
  },
  "shivamogga-stays": {
    title: "Shimoga Accommodation | Pool Villa near Jog Falls | REUNION",
    description:
      "Shimoga accommodation in the calm of the Malnad: Reunion Serene, a private 4-bedroom pool villa for families and groups of up to 8 guests.",
  },
  all: {
    title: "REUNION | All Stays — Beach Villas & City Villas in Udupi",
    description:
      "Browse all stays at REUNION in Udupi — luxury beach villas, city villas and premium suites for families, couples and groups.",
  },
};

export function generateStaticParams() {
  return CATEGORIES.filter((c) => c.id !== "all").map((c) => ({ category: c.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category } = await params;
  const categoryLabel = CATEGORIES.find(c => c.id === category)?.label || 'Stays';
  const keywordSeo = getKeywordSeo(`/properties/category/${category}`);
  const fallback = CATEGORY_SEO[category] || {
    title: `REUNION | ${categoryLabel} — Udupi`,
    description: `Browse REUNION's exclusive ${categoryLabel.toLowerCase()} across Udupi, Karnataka.`,
  };
  const seo = keywordSeo
    ? { title: keywordSeo.title, description: keywordSeo.description }
    : fallback;
  const ogImage =
    CATEGORY_OG_IMAGE[category] ??
    "/properties/ocean-elite/reunion-ocean-elite-hoode-beach-udupi.webp";
  return {
    title: { absolute: seo.title },
    description: seo.description,
    alternates: { canonical: `${BASE_URL}/properties/category/${category}` },
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: `${BASE_URL}/properties/category/${category}`,
      siteName: 'REUNION',
      type: 'website',
      images: [{ url: ogImage, width: 1200, height: 630, alt: `REUNION ${categoryLabel}` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: seo.title,
      description: seo.description,
      images: [ogImage],
    },
  };
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category: categoryId } = await params;
  const categoryInfo = CATEGORIES.find(c => c.id === categoryId) || CATEGORIES[0];
  const keywordSeo = getKeywordSeo(`/properties/category/${categoryId}`);

  // Filter properties based on the category
  const properties = propertiesData.filter(prop => {
    const propertyCategories = CATEGORY_MAP[prop.id] || [];
    return propertyCategories.includes(categoryId);
  });

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: keywordSeo?.h1 ?? categoryInfo.label,
    numberOfItems: properties.length,
    itemListElement: properties.map((prop, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: prop.name.toUpperCase().startsWith("REUNION ") ? prop.name : `REUNION ${prop.name}`,
      url: `${BASE_URL}/properties/${prop.id}`,
    })),
  };

  return (
    <>
      <KeywordFaqJsonLd seo={keywordSeo} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <Navbar />

      <section className="relative pt-32 pb-24 bg-[#060606] min-h-screen px-4 md:px-10 overflow-hidden">
        {/* Category Hero Background */}
        <div className="absolute top-0 left-0 right-0 h-[80vh] z-0 pointer-events-none">
          <img 
            src={
              categoryId === "city-stays"
                ? "/properties/krshna/reunion-krshna-manipal-udupi.webp"
                : categoryId === "hotel-stays"
                  ? "/properties/de-homes/reunion-de-homes-udupi.webp"
                  : categoryId === "shivamogga-stays"
                    ? "/properties/reunion-serene/reunion-serene-shivamogga.webp"
                    : categoryId === "beach-stays"
                      ? "/properties/velvet/reunion-velvet-tides-udupi.webp"
                      : "/properties/ocean-manor/reunion-ocean-manor-hoode-beach-udupi.webp"
            }
            className="w-full h-full object-cover brightness-[0.62] grayscale-[5%]" 
            alt={keywordSeo?.imageAlt ?? categoryInfo.label}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#060606]/15 via-transparent to-[#060606]/75" />
        </div>

        <div className="relative z-10 mx-auto">
          {/* Breadcrumbs */}
          <div className="pt-4">
            <Breadcrumbs items={[
              { label: 'Home', href: '/' },
              { label: 'Properties', href: '/properties' },
              { label: categoryInfo.label },
            ]} />
          </div>

          {/* Header */}
          <div className="flex flex-col items-center justify-center min-h-[42vh] sm:min-h-[50vh] md:h-[calc(80vh-180px)] mb-12 md:mb-16 text-center px-4 w-full">
            <h1 className="font-futura w-full max-w-full text-[clamp(1.35rem,5.5vw,4.5rem)] text-white font-medium tracking-[0.1em] sm:tracking-[0.2em] md:tracking-[0.28em] uppercase drop-shadow-xl text-center leading-[1.2] break-words px-2">
              {keywordSeo?.h1 ?? categoryInfo.label}
            </h1>
            <p className="mt-5 md:mt-6 max-w-2xl text-white/55 font-futura text-xs sm:text-sm leading-relaxed font-light tracking-wide px-1">
              {keywordSeo?.lead ?? CATEGORY_INTRO[categoryId] ?? null}
            </p>
          </div>

          {/* Filter Bar — count as plain text (SW-09), not H2 */}
          <div className="flex flex-wrap justify-between items-end gap-3 border-b border-white/10 pb-4 mb-12 md:mb-16">
             <p className="text-[#C9A84C] font-futura tracking-[0.14em] sm:tracking-[0.2em] uppercase text-[10px] min-w-0 max-w-[70%] truncate sm:max-w-none sm:overflow-visible sm:whitespace-normal m-0">
               {properties.length} stays
             </p>
             <FilterDropdown currentCategory={categoryId} />
          </div>

          {categoryId === "city-stays" && (
            <div className="mb-12 max-w-2xl mx-auto text-center">
              <h2 className="font-futura text-[11px] tracking-[0.3em] text-white/40 uppercase mb-3">
                Stays in Manipal
              </h2>
              <p className="font-futura text-sm text-white/55 font-light tracking-wide">
                <Link href="/properties/krshna" className="text-[#C9A84C] hover:underline">
                  2BHK stay in Manipal
                </Link>
                {" "}at REUNION Krshna — easy access to MAHE and KMC.
              </p>
            </div>
          )}

          {categoryId === "beach-villas" && (
            <div className="mb-14 md:mb-16 max-w-3xl mx-auto space-y-10">
              <div>
                <h2 className="font-futura text-xl sm:text-2xl text-white font-light uppercase tracking-[0.15em] mb-4 text-center">
                  Which Beach Villa Suits You
                </h2>
                <div className="overflow-x-auto border border-white/10">
                  <table className="w-full min-w-[560px] text-left font-futura text-xs sm:text-sm">
                    <thead>
                      <tr className="border-b border-white/10 text-[#C9A84C] uppercase tracking-[0.15em] text-[10px]">
                        <th className="px-3 py-3 font-medium">Villa</th>
                        <th className="px-3 py-3 font-medium">Beach</th>
                        <th className="px-3 py-3 font-medium">Distance</th>
                        <th className="px-3 py-3 font-medium">Bedrooms</th>
                        <th className="px-3 py-3 font-medium">Max guests</th>
                      </tr>
                    </thead>
                    <tbody className="text-white/60 font-light">
                      {properties.map((prop) => {
                        const beach = beachGroupForProperty(prop.id);
                        return (
                          <tr key={prop.id} className="border-b border-white/5 last:border-0">
                            <td className="px-3 py-3">
                              <Link href={`/properties/${prop.id}`} className="text-[#C9A84C] hover:underline">
                                {prop.name}
                              </Link>
                            </td>
                            <td className="px-3 py-3">{beach?.beach ?? prop.location.split(",")[0].trim()}</td>
                            <td className="px-3 py-3">{distanceForBeachVilla(prop)}</td>
                            <td className="px-3 py-3">{prop.bedrooms > 0 ? prop.bedrooms : "Contact us"}</td>
                            <td className="px-3 py-3">{PROPERTY_GUESTS[prop.id] ?? "Contact us"}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="text-center">
                <h2 className="font-futura text-xl sm:text-2xl text-white font-light uppercase tracking-[0.15em] mb-4">
                  Udupi&apos;s Beaches at a Glance
                </h2>
                <p className="font-futura text-sm text-white/55 font-light tracking-wide leading-relaxed">
                  <Link href="/blogs/mattu-beach-udupi" className="text-[#C9A84C] hover:underline">
                    Mattu Beach guide
                  </Link>
                  {" · "}
                  <Link href="/blogs/malpe-beach-udupi" className="text-[#C9A84C] hover:underline">
                    Malpe Beach guide
                  </Link>
                  {" · "}
                  <Link href="/blogs/hoode-uchila-beaches-udupi" className="text-[#C9A84C] hover:underline">
                    Hoode &amp; Uchila beaches
                  </Link>
                  {" · "}
                  <Link href="/blogs/top-10-beaches-to-visit-in-udupi" className="text-[#C9A84C] hover:underline">
                    Top beaches in Udupi
                  </Link>
                  {" · "}
                  <Link href="/blogs/kapu-beach-udupi" className="text-[#C9A84C] hover:underline">
                    Kapu Beach &amp; Lighthouse
                  </Link>
                </p>
              </div>
            </div>
          )}

          {categoryId === "hotel-stays" && (
            <div className="mb-14 md:mb-16 max-w-2xl mx-auto space-y-10 text-center">
              <div>
                <h3 className="font-futura text-xl sm:text-2xl text-white font-light uppercase tracking-[0.15em] mb-3">
                  De Homes
                </h3>
                <p className="font-futura text-sm text-white/55 font-light tracking-wide leading-relaxed">
                  Boutique{" "}
                  <Link href="/properties/de-homes" className="text-[#C9A84C] hover:underline">
                    suites near Sri Krishna Temple, Udupi
                  </Link>
                  — ideal for pilgrims and city weekends.
                </p>
              </div>
              <div>
                <h3 className="font-futura text-xl sm:text-2xl text-white font-light uppercase tracking-[0.15em] mb-3">
                  D Square
                </h3>
                <p className="font-futura text-sm text-white/55 font-light tracking-wide leading-relaxed">
                  <Link href="/properties/d-square" className="text-[#C9A84C] hover:underline">
                    Hotel &amp; resort in Koteshwara
                  </Link>
                  {" "}on the Udupi–Kundapura coastal belt.
                </p>
              </div>
              <div>
                <h2 className="font-futura text-xl sm:text-2xl text-white font-light uppercase tracking-[0.15em] mb-3">
                  Hotel or Villa?
                </h2>
                <p className="font-futura text-sm text-white/55 font-light tracking-wide leading-relaxed">
                  Pick De Homes or D Square for hotel-style rooms; browse{" "}
                  <Link href="/properties/category/beach-villas" className="text-[#C9A84C] hover:underline">
                    beach villas
                  </Link>
                  {" "}or{" "}
                  <Link href="/properties/category/city-stays" className="text-[#C9A84C] hover:underline">
                    city villas
                  </Link>
                  {" "}when you want a full home.
                </p>
              </div>
            </div>
          )}

          {categoryId === "shivamogga-stays" && (
            <div className="mb-14 md:mb-16 max-w-2xl mx-auto space-y-8 text-center">
              <div>
                <h3 className="font-futura text-xl sm:text-2xl text-white font-light uppercase tracking-[0.15em] mb-3">
                  Reunion Serene
                </h3>
                <p className="font-futura text-sm text-white/55 font-light tracking-wide leading-relaxed">
                  A private{" "}
                  <Link href="/properties/reunion-serene" className="text-[#C9A84C] hover:underline">
                    pool villa near Shivamogga
                  </Link>
                  {" "}with four bedrooms, garden and terrace — Malnad stays for families and groups.
                </p>
              </div>
              <div>
                <h2 className="font-futura text-xl sm:text-2xl text-white font-light uppercase tracking-[0.15em] mb-3">
                  Places to Visit near Shivamogga
                </h2>
                <p className="font-futura text-sm text-white/55 font-light tracking-wide leading-relaxed">
                  Many guests day-trip to Jog Falls, Agumbe rainforest viewpoints and Shivamogga town. Ask REUNION for
                  driving tips when you book Reunion Serene.
                </p>
              </div>
            </div>
          )}

          {/* Properties List - Alternating Layout; names as H3 (SW-09) */}
          {properties.length > 0 ? (
            <div className="space-y-24 md:space-y-32">
              {categoryId === "beach-villas" ? (
                <h2 className="font-futura text-xl sm:text-2xl text-white font-light uppercase tracking-[0.15em] text-center">
                  Beachfront Villas at Mattu, Hoode, Kapu &amp; Malpe
                </h2>
              ) : null}
              {properties.map((prop, index) => {
                const isImageLeft = index % 2 === 0;

                return (
                  <div key={prop.id} className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                    {/* Text Content */}
                    <div className={`space-y-6 ${isImageLeft ? 'order-2 lg:col-span-5' : 'order-2 lg:order-1 lg:col-span-5'}`}>
                      <span className="font-futura text-[10px] tracking-[0.4em] text-[#C9A84C] uppercase block">
                        {prop.location}
                      </span>
                      <h3 className="font-futura text-3xl sm:text-4xl text-white font-light uppercase tracking-wider leading-tight">
                        {prop.name.toUpperCase().startsWith("REUNION ") ? (
                          <>Reunion<br />{prop.name.substring(8)}</>
                        ) : (
                          <>Reunion<br />{prop.name}</>
                        )}
                      </h3>
                      <p className="text-white/40 text-sm leading-relaxed font-futura font-light tracking-wide max-w-md">
                        {prop.description.length > 180 ? `${prop.description.substring(0, 180)}...` : prop.description}
                      </p>
                      <Link
                        href={`/properties/${prop.id}`}
                        className="inline-flex items-center gap-2 font-futura text-[11px] tracking-[0.25em] text-[#C9A84C] uppercase border-b border-[#C9A84C]/40 pb-1 hover:border-[#C9A84C] transition-all mt-4"
                      >
                        EXPLORE MORE
                        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </Link>
                    </div>

                    {/* Image */}
                    <div className={`${isImageLeft ? 'order-1 lg:col-span-7' : 'order-1 lg:order-2 lg:col-span-7'}`}>
                      <Link href={`/properties/${prop.id}`} className="block aspect-[4/3] overflow-hidden group">
                        <img
                          src={prop.heroImage}
                          alt={heroImageAlt(prop.heroImage, prop.name, prop.location)}
                          width={1200}
                          height={900}
                          loading={index < 2 ? "eager" : "lazy"}
                          className="w-full h-full object-cover transition-transform duration-700"
                        />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-24 border border-white/5 bg-white/[0.02]">
              <p className="font-futura text-white/50 tracking-widest text-xs uppercase">No properties found in this category.</p>
              <Link href="/properties" className="inline-block mt-6 font-futura text-[#C9A84C] tracking-[0.2em] text-[10px] border-b border-[#C9A84C]/40 pb-1 uppercase">
                View All Stays
              </Link>
            </div>
          )}
        </div>

        {keywordSeo && (SHOW_KEYWORD_GUIDE_SECTIONS || keywordSeo.faqs?.length) ? (
          <div className="max-w-3xl mx-auto w-full mt-14 md:mt-16 space-y-12 md:space-y-14 pb-4">
            {SHOW_KEYWORD_GUIDE_SECTIONS ? (
              <KeywordSeoSections seo={keywordSeo} hideFaqs hideLinks showIntro />
            ) : null}
            {keywordSeo.faqs?.length ? (
              <ExpandablePageFaq faqs={keywordSeo.faqs} />
            ) : null}
          </div>
        ) : null}
      </section>

      <Footer />
    </>
  );
}
