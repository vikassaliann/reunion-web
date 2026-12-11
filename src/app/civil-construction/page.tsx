import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import Link from "next/link";
import Logo from "@/components/Logo";
import EventsGalleryCarousel from "@/components/events/EventsGalleryCarousel";
import ConstructionEnquiryForm from "@/components/ConstructionEnquiryForm";
import { constProjectImage } from "@/lib/constAssets";
import {
  REUNION_CONTACT_EMAIL,
  REUNION_OFFICE_ADDRESS,
  REUNION_PHONE_DISPLAY,
  REUNION_PHONE_TEL_HREF,
} from "@/data/factCheck";

const GALLERY_SLIDES = [
  {
    image: constProjectImage(4),
    title: "Project Finishing",
    caption: "",
    alt: "Project Finishing – Reunion Construction, Udupi",
  },
  {
    image: constProjectImage(1),
    title: "Residential Construction",
    caption: "",
    alt: "Residential Construction – Reunion, Udupi",
  },
  {
    image: constProjectImage(2),
    title: "Commercial Construction",
    caption: "",
    alt: "Commercial Construction – Reunion, Udupi",
  },
] as const;

const SERVICES = [
  "New house construction (turnkey)",
  "Commercial buildings",
  "Renovation & extensions",
  "Interior design & finishing",
  "Planning, approvals & estimates",
] as const;

export default function CivilConstructionPage() {
  return (
    <div className="bg-[#060606] text-white antialiased selection:bg-[#C9A84C] selection:text-black min-h-screen">
      <Navbar hidePartner />

      <main>
        <section className="relative w-full h-[75vh] md:h-[min(88vh,820px)] flex items-end pb-14 md:pb-20">
          <div className="absolute inset-0">
            <img
              src={constProjectImage(1)}
              alt="Reunion Global Civil & Construction, Udupi"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#060606] via-[#060606]/50 to-[#060606]/70" />
          </div>

          <div className="relative z-10 w-full max-w-[1200px] mx-auto px-5 md:px-10 text-center">
            <p className="font-futura text-[10px] tracking-[0.45em] text-[#C9A84C] uppercase mb-5">
              Civil &amp; Construction
            </p>
            <h1 className="font-futura text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light tracking-[0.14em] uppercase text-white leading-tight">
              Building Your Dreams
            </h1>
            <div className="w-14 h-px bg-[#C9A84C]/50 mx-auto my-7" />
            <p className="font-futura text-sm md:text-base text-white/60 font-light tracking-wide max-w-xl mx-auto leading-relaxed">
              Reunion Global Construction Services — Udupi
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#construction-enquiry"
                className="inline-flex items-center justify-center px-7 py-3.5 border border-[#C9A84C] bg-[#C9A84C] text-[#1a1410] font-futura text-[11px] tracking-[0.2em] uppercase font-semibold hover:brightness-110 transition-all"
              >
                Get a Free Quote
              </a>
              <a
                href={REUNION_PHONE_TEL_HREF}
                className="inline-flex items-center justify-center px-7 py-3.5 border border-[#C9A84C]/60 text-[#C9A84C] font-futura text-[11px] tracking-[0.2em] uppercase hover:bg-[#C9A84C]/10 transition-all"
              >
                Call Us
              </a>
            </div>
          </div>
        </section>

        <section className="relative px-5 md:px-10 lg:px-12 pb-28 pt-10 max-w-[1200px] mx-auto">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Civil & Construction" },
            ]}
          />

          <section className="relative mb-20 md:mb-28 pt-12 md:pt-16 overflow-hidden">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 -z-0"
            >
              <div className="absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[#C9A84C]/[0.07] blur-[100px]" />
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/35 to-transparent" />
            </div>

            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              <div className="lg:col-span-6 space-y-7 text-center lg:text-left">
                <Logo
                  className="mx-auto lg:mx-0 h-16 md:h-[4.5rem] w-auto drop-shadow-[0_0_24px_rgba(201,168,76,0.25)]"
                  alt="Reunion Civil & Construction"
                />
                <div className="space-y-4">
                  <p className="font-futura text-[10px] tracking-[0.4em] text-[#C9A84C] uppercase">
                    About the service
                  </p>
                  <h2 className="font-futura text-2xl md:text-[2rem] text-white font-light uppercase tracking-[0.14em] leading-snug">
                    Reunion Civil &amp; Construction
                  </h2>
                  <div className="w-14 h-px bg-[#C9A84C]/70 mx-auto lg:mx-0" />
                </div>
                <p className="font-futura text-sm md:text-[15px] text-white/55 leading-[1.9] font-light tracking-wide max-w-xl mx-auto lg:mx-0">
                  From plot to keys, Reunion Global handles your project end to end. Our team of civil
                  engineers, architects, interior designers and contractors delivers turnkey homes,
                  commercial buildings and renovations across Udupi, with materials, labour and finishing
                  all handled by us. One team, one point of contact, no hassle.
                </p>
                <a
                  href="#construction-enquiry"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 border border-[#C9A84C] bg-[#C9A84C] text-[#1a1410] font-futura text-[11px] tracking-[0.22em] uppercase font-semibold hover:brightness-110 transition-all"
                >
                  Get a Free Quote
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>

              <div className="lg:col-span-6 w-full">
                <p className="font-futura text-[10px] tracking-[0.35em] text-[#C9A84C]/80 uppercase mb-5 text-center lg:text-left">
                  What we do
                </p>
                <ul className="border-y border-white/[0.08] divide-y divide-white/[0.08]">
                  {SERVICES.map((item, index) => (
                    <li
                      key={item}
                      className="group flex items-center gap-4 md:gap-5 py-4 md:py-5 px-1 transition-colors hover:bg-white/[0.02]"
                    >
                      <span className="font-futura text-[11px] tracking-[0.2em] text-[#C9A84C]/70 tabular-nums shrink-0 w-7">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="font-futura text-sm md:text-[15px] text-white/70 group-hover:text-white font-light tracking-wide transition-colors">
                        {item}
                      </span>
                      <span
                        aria-hidden
                        className="ml-auto w-1.5 h-1.5 rounded-full bg-[#C9A84C]/0 group-hover:bg-[#C9A84C] transition-colors shrink-0"
                      />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <div className="mb-20 md:mb-28">
            <div className="text-center mb-10">
              <span className="font-futura text-[10px] tracking-[0.4em] text-[#C9A84C] uppercase">
                Gallery
              </span>
            </div>
            <EventsGalleryCarousel
              slides={GALLERY_SLIDES}
              ariaLabel="Reunion Civil & Construction project gallery"
            />
          </div>

          <div className="text-center pt-16 border-t border-white/10 space-y-8 mb-20">
            <h2 className="font-futura text-xl md:text-2xl text-white font-light uppercase tracking-[0.2em]">
              Start Your Project
            </h2>
            <div className="space-y-6 font-futura max-w-md mx-auto">
              <div className="space-y-2">
                <p className="text-[10px] tracking-[0.35em] text-[#C9A84C] uppercase">Website</p>
                <Link
                  href="/"
                  className="block text-white/70 text-sm tracking-wide hover:text-[#C9A84C] transition-colors"
                >
                  reunionglobal.in
                </Link>
              </div>
              <div className="space-y-2">
                <p className="text-[10px] tracking-[0.35em] text-[#C9A84C] uppercase">
                  Find Us Directly
                </p>
                <p className="text-white/70 text-sm tracking-wide leading-relaxed">
                  {REUNION_OFFICE_ADDRESS.display.replace(
                    " — REUNION reservations & operations",
                    ""
                  )}
                </p>
              </div>
              <div className="space-y-2">
                <p className="text-[10px] tracking-[0.35em] text-[#C9A84C] uppercase">
                  Email Us Directly
                </p>
                <a
                  href={`mailto:${REUNION_CONTACT_EMAIL}`}
                  className="block text-white/70 text-sm tracking-wide hover:text-white transition-colors break-all"
                >
                  {REUNION_CONTACT_EMAIL}
                </a>
              </div>
              <div className="space-y-2">
                <p className="text-[10px] tracking-[0.35em] text-[#C9A84C] uppercase">
                  Call Us Directly
                </p>
                <a
                  href={REUNION_PHONE_TEL_HREF}
                  className="block text-[#C9A84C] text-lg tracking-wide hover:opacity-80 transition-opacity"
                >
                  {REUNION_PHONE_DISPLAY}
                </a>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10">
            <ConstructionEnquiryForm />
          </div>
        </section>
      </main>

      <Footer hidePartner />
    </div>
  );
}
