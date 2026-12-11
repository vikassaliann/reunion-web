"use client";

import { useState } from "react";
import {
  REUNION_CONTACT_EMAIL,
  REUNION_WHATSAPP_DIGITS,
} from "@/data/factCheck";
import { trackGenerateLead, trackWhatsAppClick } from "@/lib/gtmEvents";

const fieldClass =
  "w-full bg-transparent border-0 border-b border-white/10 py-2.5 sm:py-3.5 focus:ring-0 focus:border-[#C9A84C] transition-colors peer placeholder-transparent text-sm sm:text-base font-cormorant tracking-wide text-white";
const labelClass =
  "absolute left-0 top-2.5 sm:top-3.5 font-cinzel text-[8px] tracking-[0.3em] text-white/40 uppercase transition-all peer-focus:-top-5 peer-focus:text-[#C9A84C] peer-[:not(:placeholder-shown)]:-top-5 peer-[:not(:placeholder-shown)]:text-[#C9A84C] pointer-events-none";
const selectLabelClass =
  "block font-cinzel text-[8px] tracking-[0.3em] text-[#C9A84C]/70 uppercase mb-1.5";
const selectClass =
  "w-full bg-transparent border-0 border-b border-white/10 py-2.5 sm:py-3.5 focus:ring-0 focus:border-[#C9A84C] transition-colors text-sm sm:text-base text-white font-cormorant [color-scheme:dark]";

export default function ConstructionEnquiryForm() {
  const [status, setStatus] = useState("Request Free Consultation");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("Sending...");

    const formData = new FormData(e.currentTarget);
    const data = {
      name: (formData.get("name") as string) || "",
      phone: (formData.get("phone") as string) || "",
      email: (formData.get("email") as string) || "",
      projectType: (formData.get("projectType") as string) || "",
      plotLocation: (formData.get("plotLocation") as string) || "",
      plotSize: (formData.get("plotSize") as string) || "",
      budget: (formData.get("budget") as string) || "",
      startTimeline: (formData.get("startTimeline") as string) || "",
      referralSource: (formData.get("referralSource") as string) || "",
      description: (formData.get("description") as string) || "",
      enquiryType: "Construction Lead",
      preference: "Construction Lead",
      leadTag: "Construction Lead",
      pagePath: "/civil-construction",
    };

    const message = `*Construction Lead — Reunion Global*

Name: ${data.name}
Phone: ${data.phone}
Email: ${data.email || "Not provided"}
Project type: ${data.projectType || "Not specified"}
Plot location: ${data.plotLocation || "Not specified"}
Plot size (sq.ft): ${data.plotSize || "Not specified"}
Approx. budget: ${data.budget || "Not specified"}
Start timeline: ${data.startTimeline || "Not specified"}
How did you find us?: ${data.referralSource || "Not specified"}
Project details: ${data.description || "None provided"}`;

    let enquiryApiOk = false;
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      enquiryApiOk = res.ok;
    } catch {
      // Soft-fail — still open WhatsApp
    }

    const pageLoc =
      typeof window !== "undefined" ? window.location.href : "";

    if (enquiryApiOk) {
      trackGenerateLead({
        page_location: pageLoc,
        property: "Construction Lead",
        enquiry_type: "Construction Lead",
        referralSource: data.referralSource || "",
      });
    }

    trackWhatsAppClick({
      page_location: pageLoc,
      property: "Construction Lead",
    });

    try {
      const whatsappUrl = `https://wa.me/${REUNION_WHATSAPP_DIGITS}?text=${encodeURIComponent(message)}`;
      window.location.href = whatsappUrl;
      setStatus("Sent ✓");
    } catch {
      setStatus("Error — Please try again");
    }
  };

  return (
    <div className="w-full max-w-[480px] mx-auto" id="construction-enquiry">
      <p className="font-cinzel text-[9px] tracking-[0.45em] text-[#C9A84C] uppercase mb-3">
        Enquiries
      </p>
      <h2 className="font-futura text-2xl sm:text-3xl text-white font-light uppercase tracking-[0.12em] leading-tight mb-6 sm:mb-8">
        Start Your Construction Project
      </h2>
      <form className="space-y-6 sm:space-y-8" onSubmit={handleSubmit}>
        <div className="relative group">
          <input
            name="name"
            className={fieldClass}
            id="cc-name"
            placeholder="Full Name"
            required
            type="text"
          />
          <label className={labelClass} htmlFor="cc-name">
            Full Name
          </label>
        </div>

        <div className="relative group">
          <input
            name="phone"
            className={fieldClass}
            id="cc-phone"
            placeholder="Phone Number"
            required
            type="tel"
          />
          <label className={labelClass} htmlFor="cc-phone">
            Phone Number
          </label>
        </div>

        <div className="relative group">
          <input
            name="email"
            className={fieldClass}
            id="cc-email"
            placeholder="Email Address"
            type="email"
          />
          <label className={labelClass} htmlFor="cc-email">
            Email Address
          </label>
        </div>

        <div className="relative group">
          <label className={selectLabelClass} htmlFor="cc-projectType">
            Project Type
          </label>
          <select
            name="projectType"
            id="cc-projectType"
            className={selectClass}
            defaultValue=""
          >
            <option value="" className="bg-[#0f0e0e] text-white/50">
              Select one
            </option>
            <option value="New House" className="bg-[#0f0e0e] text-white">
              New House
            </option>
            <option value="Commercial Building" className="bg-[#0f0e0e] text-white">
              Commercial Building
            </option>
            <option value="Renovation" className="bg-[#0f0e0e] text-white">
              Renovation
            </option>
            <option value="Interiors" className="bg-[#0f0e0e] text-white">
              Interiors
            </option>
            <option value="Other" className="bg-[#0f0e0e] text-white">
              Other
            </option>
          </select>
        </div>

        <div className="relative group">
          <input
            name="plotLocation"
            className={fieldClass}
            id="cc-plotLocation"
            placeholder="Plot Location"
            type="text"
          />
          <label className={labelClass} htmlFor="cc-plotLocation">
            Plot Location
          </label>
        </div>

        <div className="relative group">
          <input
            name="plotSize"
            className={fieldClass}
            id="cc-plotSize"
            placeholder="Plot Size (sq.ft)"
            type="text"
            inputMode="numeric"
          />
          <label className={labelClass} htmlFor="cc-plotSize">
            Plot Size (sq.ft)
          </label>
        </div>

        <div className="relative group">
          <label className={selectLabelClass} htmlFor="cc-budget">
            Approx. Budget
          </label>
          <select name="budget" id="cc-budget" className={selectClass} defaultValue="">
            <option value="" className="bg-[#0f0e0e] text-white/50">
              Select one
            </option>
            <option value="Below 25 Lakh" className="bg-[#0f0e0e] text-white">
              Below 25 Lakh
            </option>
            <option value="25–50 Lakh" className="bg-[#0f0e0e] text-white">
              25–50 Lakh
            </option>
            <option value="50 Lakh – 1 Cr" className="bg-[#0f0e0e] text-white">
              50 Lakh – 1 Cr
            </option>
            <option value="Above 1 Cr" className="bg-[#0f0e0e] text-white">
              Above 1 Cr
            </option>
          </select>
        </div>

        <div className="relative group">
          <label className={selectLabelClass} htmlFor="cc-startTimeline">
            When do you want to start?
          </label>
          <select
            name="startTimeline"
            id="cc-startTimeline"
            className={selectClass}
            defaultValue=""
          >
            <option value="" className="bg-[#0f0e0e] text-white/50">
              Select one
            </option>
            <option value="Immediately" className="bg-[#0f0e0e] text-white">
              Immediately
            </option>
            <option value="1–3 months" className="bg-[#0f0e0e] text-white">
              1–3 months
            </option>
            <option value="3–6 months" className="bg-[#0f0e0e] text-white">
              3–6 months
            </option>
            <option value="Just exploring" className="bg-[#0f0e0e] text-white">
              Just exploring
            </option>
          </select>
        </div>

        <div className="relative group">
          <label className={selectLabelClass} htmlFor="cc-referralSource">
            How did you find us?
          </label>
          <select
            name="referralSource"
            id="cc-referralSource"
            className={selectClass}
            defaultValue=""
          >
            <option value="" className="bg-[#0f0e0e] text-white/50">
              Select one
            </option>
            <option value="Google search" className="bg-[#0f0e0e] text-white">
              Google search
            </option>
            <option value="ChatGPT / AI assistant" className="bg-[#0f0e0e] text-white">
              ChatGPT / AI assistant
            </option>
            <option value="Instagram / Facebook" className="bg-[#0f0e0e] text-white">
              Instagram / Facebook
            </option>
            <option value="Friend or family" className="bg-[#0f0e0e] text-white">
              Friend or family
            </option>
            <option value="Booking.com / Airbnb / OTA" className="bg-[#0f0e0e] text-white">
              Booking.com / Airbnb / OTA
            </option>
            <option value="Other" className="bg-[#0f0e0e] text-white">
              Other
            </option>
          </select>
        </div>

        <div className="relative group">
          <textarea
            name="description"
            className={`${fieldClass} resize-none`}
            id="cc-description"
            placeholder="Message / Project Details"
            rows={3}
          />
          <label className={labelClass} htmlFor="cc-description">
            Message / Project Details
          </label>
        </div>

        <button
          className="w-full py-4 border border-[#C9A84C] bg-transparent text-[#C9A84C] font-cinzel text-[10px] tracking-[0.3em] uppercase hover:bg-[#C9A84C]/10 transition-all duration-300"
          type="submit"
        >
          {status}
        </button>
        <p className="font-futura text-[9px] text-white/40 tracking-wide text-center leading-relaxed">
          By submitting you agree to our{" "}
          <a href="/privacy-policy" className="text-[#C9A84C]/80 hover:underline">
            Privacy Policy
          </a>{" "}
          and{" "}
          <a
            href="/terms-and-conditions"
            className="text-[#C9A84C]/80 hover:underline"
          >
            Terms &amp; Conditions
          </a>
          . Leads go to {REUNION_CONTACT_EMAIL}.
        </p>
      </form>
    </div>
  );
}
