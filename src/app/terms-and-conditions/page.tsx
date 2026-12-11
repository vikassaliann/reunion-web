import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  REUNION_CONTACT_EMAIL,
  REUNION_OFFICE_ADDRESS,
  REUNION_PHONE_DISPLAY,
} from "@/data/factCheck";

export const metadata: Metadata = {
  title: { absolute: "Terms & Conditions | REUNION" },
  description:
    "Website terms for reunionglobal.in — enquiries, bookings and use of REUNION content operated by Reunion Global Private Ltd.",
  alternates: { canonical: "https://www.reunionglobal.in/terms-and-conditions" },
};

export default function TermsAndConditionsPage() {
  return (
    <div className="bg-[#080808] text-white min-h-screen">
      <Navbar />
      <main className="max-w-3xl mx-auto page-pad pt-28 pb-20 space-y-8">
        <header className="space-y-3">
          <p className="font-cinzel text-[10px] tracking-[0.4em] text-[#C9A84C] uppercase">Legal</p>
          <h1 className="font-futura text-3xl sm:text-4xl font-light uppercase tracking-wide">
            Terms &amp; Conditions
          </h1>
          <p className="text-white/50 text-sm font-futura">
            Last updated: 11 December 2026 · Reunion Global Private Ltd.
          </p>
        </header>

        <section className="space-y-4 text-white/70 text-sm leading-relaxed font-futura font-light">
          <p>
            By using{" "}
            <a href="https://www.reunionglobal.in" className="text-[#C9A84C] hover:underline">
              www.reunionglobal.in
            </a>{" "}
            you agree to these Terms &amp; Conditions. If you do not agree, please do not use the site.
          </p>

          <h2 className="font-futura text-lg text-white uppercase tracking-wider pt-4">
            About REUNION
          </h2>
          <p>
            This website is operated by Reunion Global Private Ltd. for hospitality stays, dining and
            experiences in and around Udupi, Karnataka, India. Property details, availability and
            pricing are indicative until confirmed in writing or by our reservations team.
          </p>

          <h2 className="font-futura text-lg text-white uppercase tracking-wider pt-4">
            Enquiries &amp; bookings
          </h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>Submitting a form or WhatsApp message is an enquiry, not a confirmed booking.</li>
            <li>A booking is confirmed only when our team issues confirmation and payment terms are met.</li>
            <li>House rules, check-in times and cancellation policies are shared at confirmation.</li>
            <li>
              Audit messages marked &quot;TEST – audit, please ignore&quot; may be used to verify delivery
              systems and are not guest bookings.
            </li>
          </ul>

          <h2 className="font-futura text-lg text-white uppercase tracking-wider pt-4">
            Website content
          </h2>
          <p>
            Photos, copy, logos and design on this site belong to Reunion Global Private Ltd. or its
            licensors. You may not copy or reuse them for commercial purposes without written
            permission. We aim for accuracy but information may change; confirm details before travel.
          </p>

          <h2 className="font-futura text-lg text-white uppercase tracking-wider pt-4">
            Acceptable use
          </h2>
          <p>
            You must not misuse the site (for example attempting to disrupt service, scrape content at
            scale, or submit false or abusive enquiries). We may block access that harms guests or our
            systems.
          </p>

          <h2 className="font-futura text-lg text-white uppercase tracking-wider pt-4">
            Liability
          </h2>
          <p>
            To the fullest extent permitted by Indian law, Reunion Global Private Ltd. is not liable
            for indirect or consequential loss arising from use of this website. Nothing in these terms
            excludes liability that cannot be excluded by law.
          </p>

          <h2 className="font-futura text-lg text-white uppercase tracking-wider pt-4">
            Governing law
          </h2>
          <p>
            These terms are governed by the laws of India. Courts in Udupi / Karnataka have
            jurisdiction, subject to mandatory consumer protections that apply to you.
          </p>

          <h2 className="font-futura text-lg text-white uppercase tracking-wider pt-4">Contact</h2>
          <p>
            Reunion Global Private Ltd.
            <br />
            {REUNION_OFFICE_ADDRESS.display}
            <br />
            Email:{" "}
            <a href={`mailto:${REUNION_CONTACT_EMAIL}`} className="text-[#C9A84C] hover:underline">
              {REUNION_CONTACT_EMAIL}
            </a>
            <br />
            Phone: {REUNION_PHONE_DISPLAY}
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
