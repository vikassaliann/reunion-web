"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import ContactForm from "@/components/ContactForm";
import { MandalaRing, MandalaLotus } from "@/components/wellness/WellnessMandala";
import ExpandablePageFaq from "@/components/ExpandablePageFaq";
import KeywordFaqJsonLd from "@/components/KeywordFaqJsonLd";
import { getKeywordSeo } from "@/data/keywordGuide";
import { altFor } from "@/data/imageAlt";
import ExperienceFormGoldBorder from "@/components/experiences/ExperienceFormGoldBorder";

const seo = getKeywordSeo("/experiences/candlelight-dinner");

const cd = (n: number) => `/properties/experiences/candlelight/cd${n}.jpeg`;

/** Hero: original still + evening ambience (label 05) only. */
const HERO_SLIDES = [cd(3), cd(5)];

const MOMENTS = [
  {
    src: cd(1),
    label: "01",
    title: "Intimate Candlelight Canopy",
    body: "A handcrafted canopy draped in warm lights, surrounded by glowing candles and fresh florals on the beach.",
  },
  {
    src: cd(4),
    label: "02",
    title: "Private Shoreline Table",
    body: "Your table set where golden sand meets the tide — waves as the soundtrack to the evening.",
  },
  {
    src: cd(6),
    label: "03",
    title: "Sunset & Culinary Pairings",
    body: "Karavali coastal flavours, handcrafted mocktails, and desserts under evening stars.",
  },
  {
    src: cd(2),
    label: "04",
    title: "Proposal & Anniversary Evenings",
    body: "Personalised décor for proposals, anniversaries, and quiet celebrations on Mattu Beach.",
  },
  {
    src: cd(5),
    label: "05",
    title: "Evening Ambience",
    body: "Fairy lights, lanterns, and candlelit glow along the shore.",
  },
  {
    src: cd(7),
    label: "06",
    title: "Coastal Dining",
    body: "Multi-course coastal menus served with attentive hosting.",
  },
];

const INTRO_VIDEOS = [
  { src: "/properties/experiences/exp16vid.mp4", label: "Evening on the shore" },
  { src: "/properties/experiences/candlelight/bdy/beachsidevid.mp4", label: "Beachside ambience" },
] as const;

const NOTES = [
  { n: "01", t: "Private Setup", d: "Secluded spot on Mattu Beach, Udupi" },
  { n: "02", t: "Custom Menu", d: "Multi-course meals & fresh coastal catches" },
  { n: "03", t: "Ambient Lighting", d: "Fairy lights, lanterns & candlelit glow" },
  { n: "04", t: "Personal Service", d: "Attentive hosting throughout dinner" },
];

export default function CandlelightDinnerPage() {
  const formRef = useRef<HTMLDivElement>(null);
  const introVideoRef = useRef<HTMLVideoElement>(null);
  const [heroSlide, setHeroSlide] = useState(0);
  const [introReel, setIntroReel] = useState(0);

  useEffect(() => {
    const t = setInterval(
      () => setHeroSlide((p) => (p + 1) % HERO_SLIDES.length),
      5000,
    );
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const v = introVideoRef.current;
    if (!v) return;
    v.load();
    void v.play().catch(() => {});
  }, [introReel]);

  const scrollToBook = () => {
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const reelCount = INTRO_VIDEOS.length;
  const goReelPrev = () => setIntroReel((i) => (i - 1 + reelCount) % reelCount);
  const goReelNext = () => setIntroReel((i) => (i + 1) % reelCount);

  return (
    <div className="bg-[#080808] text-white antialiased min-h-screen overflow-x-hidden">
      <KeywordFaqJsonLd seo={seo} />
      <Navbar />

      {/* HERO */}
      <section className="relative min-h-[88svh] sm:min-h-screen flex items-end overflow-hidden">
        <div className="absolute inset-0 w-full h-full">
          {HERO_SLIDES.map((src, idx) => (
            <img
              key={src}
              src={src}
              alt={altFor(src, "Candlelight dinner on the beach at REUNION, Udupi")}
              className="absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out"
              style={{ opacity: heroSlide === idx ? 1 : 0 }}
            />
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-[#080808]/45 to-black/25" />
        <MandalaRing
          className="pointer-events-none absolute -right-24 top-20 w-[300px] h-[300px] sm:w-[420px] sm:h-[420px] z-[1]"
          opacity={0.1}
        />

        <div className="relative z-10 w-full max-w-5xl mx-auto page-pad pb-16 sm:pb-24 pt-32">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Experiences", href: "/experiences" },
              { label: "Candle Light Dinner in Udupi" },
            ]}
          />
          <MandalaLotus className="w-9 h-9 mt-8 mb-5 opacity-55" />
          <p className="font-cinzel text-[9px] sm:text-[10px] tracking-[0.45em] text-[#C9A84C] uppercase mb-4">
            Candle Light Dinner in Udupi · REUNION
          </p>
          <h1 className="font-cormorant italic text-3xl sm:text-5xl md:text-6xl font-light text-white leading-[1.08] max-w-3xl">
            {seo?.h1 ?? "Candle Light Dinner in Udupi on Mattu Beach"}
          </h1>
          <p className="mt-5 max-w-lg font-futura text-sm text-white/55 font-light leading-relaxed tracking-wide">
            {seo?.lead ??
              "Plan a private candle light dinner in Udupi, right on the sand at Mattu Beach — a romantic setup for proposals, anniversaries and special nights."}
          </p>
          <button
            type="button"
            onClick={scrollToBook}
            className="mt-8 inline-flex px-8 py-3.5 border border-[#C9A84C] bg-transparent text-[#C9A84C] font-cinzel text-[10px] tracking-[0.3em] uppercase hover:bg-[#C9A84C]/10 transition-colors"
          >
            Book Now
          </button>
        </div>
      </section>

      {/* INTRO + REEL */}
      <section className="relative page-pad section-y overflow-hidden">
        <MandalaRing
          className="pointer-events-none absolute -left-28 top-10 w-[300px] h-[300px]"
          opacity={0.06}
        />
        <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 space-y-5 text-center lg:text-left">
            <p className="font-cinzel text-[9px] tracking-[0.4em] text-[#C9A84C] uppercase">
              Candle Light Dinner in Udupi
            </p>
            <h2 className="font-cormorant italic text-3xl sm:text-4xl text-white font-light leading-snug">
              The candlelight dinner in Udupi on Mattu Beach
            </h2>
            <p className="font-futura text-sm text-white/50 font-light leading-[1.9] tracking-wide max-w-md mx-auto lg:mx-0">
              REUNION hosts private beachside candlelight dinners with canopy setups, coastal cuisine, and personal service by the Arabian Sea — ideal for proposals, anniversaries, and celebrations.
            </p>
          </div>
          <div className="lg:col-span-6 flex justify-center">
            <div className="w-full max-w-[280px] sm:max-w-[320px] space-y-4">
              <div className="relative aspect-[9/16] overflow-hidden ring-1 ring-white/10">
                <video
                  ref={introVideoRef}
                  key={INTRO_VIDEOS[introReel].src}
                  src={INTRO_VIDEOS[introReel].src}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="w-full h-full object-cover"
                  aria-label={INTRO_VIDEOS[introReel].label}
                />
              </div>
              <div
                className="flex items-center justify-between gap-3 px-1"
                aria-label="Switch between candlelight videos"
              >
                <button
                  type="button"
                  onClick={goReelPrev}
                  className="flex h-10 w-10 shrink-0 items-center justify-center text-2xl font-light text-white/35 transition-colors hover:text-[#C9A84C]"
                  aria-label="Previous video"
                >
                  ‹
                </button>
                <p className="font-futura text-[10px] tracking-wide text-[#C9A84C] text-center min-w-0">
                  {INTRO_VIDEOS[introReel].label}
                  <span className="block text-white/35 mt-0.5">
                    {introReel + 1} / {reelCount}
                  </span>
                </p>
                <button
                  type="button"
                  onClick={goReelNext}
                  className="flex h-10 w-10 shrink-0 items-center justify-center text-2xl font-light text-white/35 transition-colors hover:text-[#C9A84C]"
                  aria-label="Next video"
                >
                  ›
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MOMENTS — no cards/boxes */}
      <section className="relative page-pad pb-16 sm:pb-24 overflow-hidden">
        <MandalaRing
          className="pointer-events-none absolute right-[-12%] bottom-0 w-[340px] h-[340px]"
          opacity={0.05}
        />
        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <p className="font-cinzel text-[9px] tracking-[0.4em] text-[#C9A84C] uppercase mb-3">
              Beachside Ambience
            </p>
            <h2 className="font-cormorant italic text-3xl sm:text-4xl text-white font-light">
              The curated experience
            </h2>
          </div>

          <div className="space-y-14 sm:space-y-20">
            {MOMENTS.map((m, i) => {
              const reverse = i % 2 === 1;
              return (
                <div
                  key={m.title}
                  className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start"
                >
                  <div
                    className={`md:col-span-7 flex items-center justify-center ${
                      reverse ? "md:order-2" : ""
                    }`}
                  >
                    <img
                      src={m.src}
                      alt={m.title}
                      className="w-full h-auto max-h-[min(90vh,840px)] object-contain"
                    />
                  </div>
                  <div
                    className={`md:col-span-5 space-y-3 text-center md:text-left ${
                      reverse ? "md:order-1" : ""
                    }`}
                  >
                    <p className="font-cinzel text-[9px] tracking-[0.35em] text-[#C9A84C] uppercase">
                      {m.label} / 06
                    </p>
                    <h3 className="font-cormorant italic text-2xl sm:text-3xl text-white font-light leading-snug">
                      {m.title}
                    </h3>
                    <p className="font-futura text-sm text-white/45 font-light leading-relaxed tracking-wide max-w-sm mx-auto md:mx-0">
                      {m.body}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* NOTES — open typography, no boxes */}
      <section className="page-pad pb-16 sm:pb-24 border-t border-white/10">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10 pt-14 sm:pt-16">
          {NOTES.map((item) => (
            <div key={item.n} className="text-center md:text-left space-y-2">
              <span className="font-cormorant italic text-2xl text-[#C9A84C]">{item.n}</span>
              <h4 className="font-cinzel text-[10px] tracking-[0.25em] text-white uppercase">
                {item.t}
              </h4>
              <p className="font-futura text-[11px] text-white/40 font-light leading-relaxed">
                {item.d}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* BOOK — Ocean Café enquiry form */}
      <section
        ref={formRef}
        id="book-candlelight"
        className="relative page-pad section-y border-t border-white/10 overflow-hidden"
      >
        <MandalaRing
          className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 w-[400px] h-[400px]"
          opacity={0.05}
        />
        <div className="relative z-10 max-w-xl mx-auto">
          <div className="text-center mb-10 space-y-3">
            <MandalaLotus className="w-8 h-8 mx-auto opacity-50" />
            <p className="font-cinzel text-[9px] tracking-[0.4em] text-[#C9A84C] uppercase">
              Reserve with Reunion
            </p>
            <h2 className="font-cormorant italic text-3xl sm:text-4xl text-white font-light">
              Book your candle light dinner in Udupi
            </h2>
            <p className="font-futura text-xs text-white/40 font-light tracking-wide max-w-sm mx-auto">
              Tell us your date and occasion — we&apos;ll confirm your private candlelight dinner in Udupi. To{" "}
              <Link href="/events#private-beach-venue" className="text-[#C9A84C] hover:underline">
                book the full beach venue
              </Link>
              , see Events &amp; Weddings.
            </p>
          </div>
          <ExperienceFormGoldBorder>
            <ContactForm
              defaultPreference="Candlelight Dinner — Reunion Ocean Café"
              whatsappNumber="919972231289"
              instagramHandle="@reunionteam19"
              dateOnly
            />
          </ExperienceFormGoldBorder>
        </div>
      </section>

      {seo?.faqs?.length ? (
        <div className="max-w-3xl mx-auto w-full px-5 md:px-10 pb-20">
          <ExpandablePageFaq faqs={seo.faqs} showTopBorder />
        </div>
      ) : null}

      <Footer />
    </div>
  );
}
