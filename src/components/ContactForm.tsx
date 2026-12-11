"use client";

import { useEffect, useState } from "react";
import properties from "@/data/properties.json";
import {
  REUNION_CAFE_WHATSAPP_DIGITS,
  REUNION_DE_HOMES_WHATSAPP_DIGITS,
  REUNION_WHATSAPP_DIGITS,
  resolveWhatsAppDigits,
} from "@/data/factCheck";
import { trackGenerateLead, trackWhatsAppClick } from "@/lib/gtmEvents";

interface ContactFormProps {
  defaultPreference?: string;
  defaultCheckIn?: string;
  defaultCheckOut?: string;
  defaultGuests?: string;
  whatsappNumber?: string; // fallback when preference cannot be resolved
  instagramHandle?: string; // optional secondary Instagram handle (e.g. De Homes)
  propertyDropdown?: boolean;
  /** Experiences: one date field instead of check-in / check-out */
  dateOnly?: boolean;
}

export default function ContactForm({
  defaultPreference = "",
  defaultCheckIn = "",
  defaultCheckOut = "",
  defaultGuests = "",
  whatsappNumber = REUNION_WHATSAPP_DIGITS,
  instagramHandle,
  propertyDropdown = false,
  dateOnly = false,
}: ContactFormProps) {
  const [status, setStatus] = useState("Submit Inquiry");
  const [preference, setPreference] = useState(defaultPreference);
  const [guests, setGuests] = useState(defaultGuests);

  useEffect(() => {
    setPreference(defaultPreference);
  }, [defaultPreference]);

  useEffect(() => {
    setGuests(defaultGuests);
  }, [defaultGuests]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("Sending...");

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name") as string,
      phone: formData.get("phone") as string,
      email: formData.get("email") as string,
      preference: formData.get("preference") as string,
      enquiryType: (formData.get("enquiryType") as string) || "",
      date: (formData.get("date") as string) || (formData.get("checkin") as string),
      checkout: formData.get("checkout") as string,
      guests: (formData.get("guests") as string) || "",
      description: formData.get("description") as string,
      referralSource: (formData.get("referralSource") as string) || "",
      pagePath: typeof window !== "undefined" ? window.location.pathname : "",
    };

    // Route WA by preferred property / enquiry type (café, De Homes, or main).
    // Page-level café/De Homes overrides (dining, candlelight, birthday, property pages) win.
    const resolved = resolveWhatsAppDigits({
      preference: data.preference,
      enquiryType: data.enquiryType,
    });
    let waDigits = resolved;
    if (whatsappNumber === REUNION_CAFE_WHATSAPP_DIGITS) {
      waDigits = REUNION_CAFE_WHATSAPP_DIGITS;
    } else if (whatsappNumber === REUNION_DE_HOMES_WHATSAPP_DIGITS) {
      waDigits = REUNION_DE_HOMES_WHATSAPP_DIGITS;
    } else if (resolved === REUNION_WHATSAPP_DIGITS && whatsappNumber) {
      waDigits = whatsappNumber;
    }

    const prefLower = (data.preference || "").toLowerCase();
    const isOceanCafe =
      waDigits === REUNION_CAFE_WHATSAPP_DIGITS ||
      prefLower.includes("cafe") ||
      prefLower.includes("café");

    const oceanCafeLines = (intro: string) =>
      `Hello Reunion Ocean Café! ${intro}

Name: ${data.name}
Phone: ${data.phone}
Email: ${data.email}
Date: ${data.date || "Not specified"}
Enquiry type: ${data.enquiryType || "Not specified"}
How did you find us?: ${data.referralSource || "Not specified"}
Time/Details: ${data.description || "Not specified"}`;

    const typeLower = (data.enquiryType || "").toLowerCase();
    let message: string;
    if (typeLower.includes("beach birthday") || prefLower.includes("birthday")) {
      message = oceanCafeLines(
        "I would like to plan a beach birthday celebration at Reunion Ocean Café (Mattu Beach)."
      );
    } else if (typeLower.includes("candlelight dinner") || prefLower.includes("candlelight")) {
      message = oceanCafeLines("I would like to book a candle light dinner.");
    } else if (
      typeLower.includes("ocean café table") ||
      typeLower.includes("ocean cafe table") ||
      isOceanCafe
    ) {
      message = oceanCafeLines("I would like to reserve a table.");
    } else {
      message = `Hello Reunion! I would like to inquire about your villas.

Name: ${data.name}
Phone: ${data.phone}
Email: ${data.email}
Enquiry type: ${data.enquiryType || "Not specified"}
Preference: ${data.preference || "Not specified"}
Check-In: ${data.date || "Not specified"}
Check-Out: ${data.checkout || "Not specified"}
Guests: ${data.guests || "Not specified"}
How did you find us?: ${data.referralSource || "Not specified"}
Inquiry Details: ${data.description || "None provided"}`;
    }

    const pageLoc = typeof window !== "undefined" ? window.location.href : "";
    let enquiryApiOk = false;
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      enquiryApiOk = res.ok;
    } catch {
      // Network soft-fail — still open WhatsApp for the guest
    }

    if (enquiryApiOk) {
      trackGenerateLead({
        page_location: pageLoc,
        property: data.preference || "",
        enquiry_type: data.enquiryType || "",
        referralSource: data.referralSource || "",
      });
    }

    trackWhatsAppClick({ page_location: pageLoc, property: data.preference || "" });

    try {
      const whatsappUrl = `https://wa.me/${waDigits}?text=${encodeURIComponent(message)}`;
      window.location.href = whatsappUrl;
      setStatus("Sent ✓");
    } catch {
      setStatus("Error — Please try again");
    }
  };

  const fieldClass =
    "w-full bg-transparent border-0 border-b border-white/10 py-2.5 sm:py-3.5 focus:ring-0 focus:border-[#C9A84C] transition-colors peer placeholder-transparent text-sm sm:text-base font-cormorant tracking-wide";
  const labelClass =
    "absolute left-0 top-2.5 sm:top-3.5 font-cinzel text-[8px] tracking-[0.3em] text-white/40 uppercase transition-all peer-focus:-top-5 peer-focus:text-[#C9A84C] peer-[:not(:placeholder-shown)]:-top-5 peer-[:not(:placeholder-shown)]:text-[#C9A84C] pointer-events-none";

  return (
    <div className="w-full max-w-[480px] mx-auto">
      <p className="font-cinzel text-[9px] tracking-[0.45em] text-[#C9A84C] uppercase mb-3">Inquiries</p>
      <h2 className="font-cormorant italic text-3xl sm:text-4xl text-white font-light leading-tight mb-6 sm:mb-8">
        Connect<br />With Us
      </h2>
      <form className="space-y-6 sm:space-y-8" onSubmit={handleSubmit}>
        <div className="relative group">
          <input name="name" className={fieldClass} id="name" placeholder="Full Name" required type="text" />
          <label className={labelClass} htmlFor="name">Full Name</label>
        </div>

        <div className="relative group">
          <input name="phone" className={fieldClass} id="phone" placeholder="Phone Number" required type="tel" />
          <label className={labelClass} htmlFor="phone">Phone Number</label>
        </div>

        <div className="relative group">
          <input name="email" className={fieldClass} id="email" placeholder="Email Address" required type="email" />
          <label className={labelClass} htmlFor="email">Email Address</label>
        </div>

        <div className="relative group">
          <label
            className="block font-cinzel text-[8px] tracking-[0.3em] text-[#C9A84C]/70 uppercase mb-1.5"
            htmlFor="enquiryType"
          >
            Enquiry type
          </label>
          <select
            name="enquiryType"
            id="enquiryType"
            required
            className="w-full bg-transparent border-0 border-b border-white/10 py-2.5 sm:py-3.5 focus:ring-0 focus:border-[#C9A84C] transition-colors text-sm sm:text-base text-white font-cormorant [color-scheme:dark]"
            defaultValue=""
          >
            <option value="" className="bg-[#0f0e0e] text-white/50">
              Select one
            </option>
            <option value="Stay" className="bg-[#0f0e0e] text-white">
              Stay
            </option>
            <option value="Ocean Café table" className="bg-[#0f0e0e] text-white">
              Ocean Café table
            </option>
            <option value="Candlelight dinner" className="bg-[#0f0e0e] text-white">
              Candlelight dinner
            </option>
            <option value="Beach birthday" className="bg-[#0f0e0e] text-white">
              Beach birthday
            </option>
            <option value="Wedding / event" className="bg-[#0f0e0e] text-white">
              Wedding / event
            </option>
            <option value="Other" className="bg-[#0f0e0e] text-white">
              Other
            </option>
          </select>
        </div>

        <div className="relative group">
          {propertyDropdown ? (
            <>
              <label
                className="block font-cinzel text-[8px] tracking-[0.3em] text-[#C9A84C]/70 uppercase mb-1.5"
                htmlFor="preference"
              >
                Preferred Property
              </label>
              <select
                name="preference"
                id="preference"
                required
                value={preference}
                onChange={(e) => setPreference(e.target.value)}
                className="w-full bg-transparent border-0 border-b border-white/10 py-2.5 sm:py-3.5 focus:ring-0 focus:border-[#C9A84C] transition-colors text-sm sm:text-base text-white font-cormorant [color-scheme:dark]"
              >
                <option value="" className="bg-[#0f0e0e] text-white/50">
                  Select a property
                </option>
                {properties.map((prop) => (
                  <option key={prop.id} value={prop.name} className="bg-[#0f0e0e] text-white">
                    {prop.name} — {prop.location}
                  </option>
                ))}
              </select>
            </>
          ) : (
            <>
              <textarea
                name="preference"
                defaultValue={defaultPreference}
                className={`${fieldClass} resize-none`}
                id="preference"
                placeholder="Preferred Property"
                rows={1}
              />
              <label className={labelClass} htmlFor="preference">Preferred Property or Region</label>
            </>
          )}
        </div>

        {dateOnly ? (
          <div className="relative group">
            <label className="block font-cinzel text-[8px] tracking-[0.3em] text-[#C9A84C]/70 uppercase mb-1" htmlFor="date">
              Date
            </label>
            <input
              name="date"
              type="date"
              required
              className="w-full bg-transparent border-0 border-b border-white/10 py-2.5 focus:ring-0 focus:border-[#C9A84C] transition-colors text-sm text-white/80 font-cormorant [color-scheme:dark]"
              id="date"
            />
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            <div className="relative group">
              <label className="block font-cinzel text-[8px] tracking-[0.3em] text-[#C9A84C]/70 uppercase mb-1" htmlFor="checkin">
                Check-in
              </label>
              <input
                name="checkin"
                type="date"
                defaultValue={defaultCheckIn}
                className="w-full bg-transparent border-0 border-b border-white/10 py-2.5 focus:ring-0 focus:border-[#C9A84C] transition-colors text-sm text-white/80 font-cormorant [color-scheme:dark]"
                id="checkin"
              />
            </div>
            <div className="relative group">
              <label className="block font-cinzel text-[8px] tracking-[0.3em] text-[#C9A84C]/70 uppercase mb-1" htmlFor="checkout">
                Check-out
              </label>
              <input
                name="checkout"
                type="date"
                defaultValue={defaultCheckOut}
                min={defaultCheckIn || undefined}
                className="w-full bg-transparent border-0 border-b border-white/10 py-2.5 focus:ring-0 focus:border-[#C9A84C] transition-colors text-sm text-white/80 font-cormorant [color-scheme:dark]"
                id="checkout"
              />
            </div>
          </div>
        )}

        {!dateOnly ? (
          <div className="relative group">
            <label
              className="block font-cinzel text-[8px] tracking-[0.3em] text-[#C9A84C]/70 uppercase mb-1.5"
              htmlFor="guests"
            >
              Guests
            </label>
            <select
              name="guests"
              id="guests"
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className="w-full bg-transparent border-0 border-b border-white/10 py-2.5 sm:py-3.5 focus:ring-0 focus:border-[#C9A84C] transition-colors text-sm sm:text-base text-white font-cormorant [color-scheme:dark]"
            >
              <option value="" className="bg-[#0f0e0e] text-white/50">
                Select guests
              </option>
              {Array.from({ length: 16 }, (_, i) => i + 1).map((n) => (
                <option key={n} value={String(n)} className="bg-[#0f0e0e] text-white">
                  {n} Guests
                </option>
              ))}
            </select>
          </div>
        ) : null}

        <div className="relative group">
          <label
            className="block font-cinzel text-[8px] tracking-[0.3em] text-[#C9A84C]/70 uppercase mb-1.5"
            htmlFor="referralSource"
          >
            How did you find us?
          </label>
          <select
            name="referralSource"
            id="referralSource"
            className="w-full bg-transparent border-0 border-b border-white/10 py-2.5 sm:py-3.5 focus:ring-0 focus:border-[#C9A84C] transition-colors text-sm sm:text-base text-white font-cormorant [color-scheme:dark]"
            defaultValue=""
          >
            <option value="" className="bg-[#0f0e0e] text-white/50">
              Select one
            </option>
            <option value="Google search" className="bg-[#0f0e0e] text-white">Google search</option>
            <option value="ChatGPT / AI assistant" className="bg-[#0f0e0e] text-white">ChatGPT / AI assistant</option>
            <option value="Instagram / Facebook" className="bg-[#0f0e0e] text-white">Instagram / Facebook</option>
            <option value="Friend or family" className="bg-[#0f0e0e] text-white">Friend or family</option>
            <option value="Booking.com / Airbnb / OTA" className="bg-[#0f0e0e] text-white">Booking.com / Airbnb / OTA</option>
            <option value="Other" className="bg-[#0f0e0e] text-white">Other</option>
          </select>
        </div>

        <div className="relative group">
          <textarea name="description" className={`${fieldClass} resize-none`} id="description" placeholder="Inquiry Details" rows={2}></textarea>
          <label className={labelClass} htmlFor="description">Message / Description of Stay</label>
        </div>

        {instagramHandle && (
          <p className="font-cinzel text-[9px] tracking-[0.3em] text-[#C9A84C]/60 uppercase">
            Also find us on Instagram:{" "}
            <a
              href={`https://instagram.com/${instagramHandle.replace("@", "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C9A84C] hover:underline"
            >
              {instagramHandle}
            </a>
          </p>
        )}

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
          <a href="/terms-and-conditions" className="text-[#C9A84C]/80 hover:underline">
            Terms &amp; Conditions
          </a>
          .
        </p>
      </form>
    </div>
  );
}
