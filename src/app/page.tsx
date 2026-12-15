"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import SeoPageH1 from "@/components/SeoPageH1";
import HeroBookingBar from "@/components/HeroBookingBar";
import { MandalaRing } from "@/components/wellness/WellnessMandala";
import { getKeywordSeo } from "@/data/keywordGuide";
import { DIWALI_GREETING_ENABLED } from "@/data/siteFlags";
import { altFor } from "@/data/imageAlt";
import LazyWhenVisible from "@/components/LazyWhenVisible";

const HomeBelowFold = dynamic(() => import("@/components/HomeBelowFold"), {
  loading: () => <div className="min-h-[80vh] bg-[#080808]" aria-hidden />,
});
const Footer = dynamic(() => import("@/components/Footer"), {
  loading: () => <div className="min-h-40 bg-[#080808]" aria-hidden />,
});
const DiwaliGreetingModal = dynamic(() => import("@/components/DiwaliGreetingModal"), {
  ssr: false,
});

const homeSeo = getKeywordSeo("/");

const HERO_SLIDES = [
  { src: "/properties/ocean-manor/reunion-ocean-manor-hoode-beach-udupi.webp" },
  { src: "/properties/ocean-royal/reunion-ocean-royal-kapu-udupi.webp" },
  { src: "/properties/reunion-serene/reunion-serene-shivamogga.webp" },
  { src: "/properties/krshna/reunion-krshna-manipal-udupi.webp" },
  { src: "/properties/charm-villa/reunion-charm-villa-udupi.webp" },
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [heroSlidesReady, setHeroSlidesReady] = useState(false);

  useEffect(() => {
    const warm = () => setHeroSlidesReady(true);
    const ric = window.requestIdleCallback?.bind(window);
    if (ric) {
      const id = ric(warm, { timeout: 1200 });
      return () => window.cancelIdleCallback?.(id);
    }
    const t = setTimeout(warm, 400);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!heroSlidesReady) return;
    const t = setInterval(() => setCurrentSlide((p) => (p + 1) % HERO_SLIDES.length), 5000);
    return () => clearInterval(t);
  }, [heroSlidesReady]);

  useEffect(() => {
    const seen = new WeakSet<Element>();
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("active");
            obs.unobserve(e.target);
          }
        }),
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    const watch = () => {
      document.querySelectorAll(".reveal").forEach((el) => {
        if (seen.has(el) || el.classList.contains("active")) return;
        seen.add(el);
        obs.observe(el);
      });
    };
    watch();
    const mo = new MutationObserver(watch);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      obs.disconnect();
      mo.disconnect();
    };
  }, []);

  return (
    <div className="bg-[#080808] text-white antialiased overflow-x-hidden selection:bg-[#C9A84C] selection:text-[#080808]">
      {DIWALI_GREETING_ENABLED ? <DiwaliGreetingModal /> : null}
      <Navbar />

      <main>
        <section className="relative w-full min-h-[100svh] flex items-end pb-0 overflow-visible" id="hero">
          <div className="absolute inset-0 w-full h-full z-0">
            {HERO_SLIDES.map((slide, idx) => {
              if (idx > 0 && !heroSlidesReady) return null;
              return (
                <img
                  key={slide.src}
                  src={slide.src}
                  alt={altFor(slide.src, "REUNION luxury villa stay in Udupi, Karnataka")}
                  className="absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out"
                  style={{ opacity: currentSlide === idx ? 1 : 0 }}
                  loading={idx === 0 ? "eager" : "lazy"}
                  fetchPriority={idx === 0 ? "high" : "low"}
                  decoding="async"
                />
              );
            })}
          </div>

          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/12 to-transparent z-[1] pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/25 to-transparent z-[1] pointer-events-none" />
          <MandalaRing
            className="pointer-events-none absolute -right-24 -bottom-16 w-[280px] h-[280px] sm:w-[380px] sm:h-[380px] z-[2] opacity-70"
            opacity={0.1}
          />

          <div className="relative z-10 w-full max-w-7xl mx-auto page-pad pb-24 sm:pb-28 md:pb-16 lg:pb-14 overflow-visible">
            <div className="max-w-2xl space-y-3 sm:space-y-4">
              <SeoPageH1
                seoHeading={homeSeo?.h1 ?? "Luxury Stays in Udupi, by the Arabian Sea"}
                visualClassName="font-futura font-light text-[2.5rem] sm:text-6xl md:text-7xl text-white leading-[1.05] tracking-wide uppercase drop-shadow-md"
              >
                REUNION
              </SeoPageH1>
              <p className="font-cormorant italic text-lg sm:text-2xl text-white/90 font-light tracking-wide leading-snug drop-shadow">
                Creating Memories, One Reunion at a Time
              </p>
            </div>

            <HeroBookingBar className="mt-8 md:mt-10" />
          </div>
        </section>

        {/* Below-fold chunk loads on approach, then stays cached in the client */}
        <LazyWhenVisible rootMargin="400px 0px" minHeightClassName="min-h-[100vh]">
          <HomeBelowFold />
        </LazyWhenVisible>
      </main>

      <div className="relative z-10">
        <LazyWhenVisible rootMargin="200px 0px" minHeightClassName="min-h-40">
          <Footer />
        </LazyWhenVisible>
      </div>
    </div>
  );
}
