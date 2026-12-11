import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  REUNION_CONTACT_EMAIL,
  REUNION_OFFICE_ADDRESS,
  REUNION_PHONE_DISPLAY,
} from "@/data/factCheck";

export const metadata: Metadata = {
  title: { absolute: "Privacy Policy | REUNION" },
  description:
    "How Reunion Global Private Ltd. collects, uses and protects personal information when you enquire or book through reunionglobal.in.",
  alternates: { canonical: "https://www.reunionglobal.in/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-[#080808] text-white min-h-screen">
      <Navbar />
      <main className="max-w-3xl mx-auto page-pad pt-28 pb-20 space-y-8">
        <header className="space-y-3">
          <p className="font-cinzel text-[10px] tracking-[0.4em] text-[#C9A84C] uppercase">Legal</p>
          <h1 className="font-futura text-3xl sm:text-4xl font-light uppercase tracking-wide">
            Privacy Policy
          </h1>
          <p className="text-white/50 text-sm font-futura">
            Last updated: 11 December 2026 · Reunion Global Private Ltd.
          </p>
        </header>

        <section className="space-y-4 text-white/70 text-sm leading-relaxed font-futura font-light">
          <p>
            This Privacy Policy explains how Reunion Global Private Ltd. (&quot;REUNION&quot;, &quot;we&quot;,
            &quot;us&quot;) handles personal information when you use{" "}
            <a href="https://www.reunionglobal.in" className="text-[#C9A84C] hover:underline">
              www.reunionglobal.in
            </a>
            , contact us by phone, email or WhatsApp, or submit an enquiry form.
          </p>

          <h2 className="font-futura text-lg text-white uppercase tracking-wider pt-4">
            Information we collect
          </h2>
          <p>We may collect:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Name, phone number, email address and enquiry details you submit.</li>
            <li>Preferred property, stay dates and message content.</li>
            <li>Technical data such as browser type, device and approximate location from analytics tools (for example Google Analytics / Tag Manager), when enabled.</li>
            <li>Communications you send via WhatsApp, email or phone.</li>
          </ul>

          <h2 className="font-futura text-lg text-white uppercase tracking-wider pt-4">
            How we use information
          </h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>To respond to enquiries and arrange stays, dining or events.</li>
            <li>To improve our website and guest experience.</li>
            <li>To measure marketing performance (for example enquiry and click events).</li>
            <li>To meet legal or accounting obligations where required.</li>
          </ul>

          <h2 className="font-futura text-lg text-white uppercase tracking-wider pt-4">
            Sharing
          </h2>
          <p>
            We do not sell your personal information. We may share details with property operations
            staff, trusted service providers (hosting, email delivery, analytics) and authorities when
            legally required. WhatsApp messages are also processed under Meta&apos;s terms when you use
            WhatsApp.
          </p>

          <h2 className="font-futura text-lg text-white uppercase tracking-wider pt-4">
            Retention &amp; security
          </h2>
          <p>
            We keep enquiry records only as long as needed for reservations and follow-up, then delete
            or anonymise them. We use reasonable technical and organisational measures to protect data,
            but no online transmission is fully secure.
          </p>

          <h2 className="font-futura text-lg text-white uppercase tracking-wider pt-4">Your choices</h2>
          <p>
            You may request access, correction or deletion of personal data we hold about you, or ask
            us to stop marketing emails, by contacting us at the details below.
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

          <p className="text-white/40 text-xs pt-4">
            Management may update this policy. Material changes will be reflected by revising the
            &quot;Last updated&quot; date on this page.
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
