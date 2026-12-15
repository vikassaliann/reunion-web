"use client";

import { usePathname } from "next/navigation";
import { useMemo } from "react";
import properties from "@/data/properties.json";
import {
  REUNION_CAFE_WHATSAPP_DIGITS,
  REUNION_WHATSAPP_DIGITS,
  resolveWhatsAppDigits,
} from "@/data/factCheck";
import { trackWhatsAppClick } from "@/lib/gtmEvents";

function contextFromPath(pathname: string): { message: string; digits: string; trackLabel: string } {
  if (pathname.startsWith("/properties/")) {
    const id = pathname.split("/")[2] || "";
    const prop = properties.find((p) => p.id === id);
    if (prop) {
      return {
        trackLabel: prop.name,
        digits: resolveWhatsAppDigits({ propertyId: prop.id, preference: prop.name }),
        message: `Hi REUNION, I'd like to enquire about ${prop.name}. Please share availability and details.`,
      };
    }
  }
  if (pathname.startsWith("/dining")) {
    return {
      trackLabel: "Reunion Ocean Café",
      digits: REUNION_CAFE_WHATSAPP_DIGITS,
      message:
        "Hi REUNION, I'd like to enquire about Ocean Café on Mattu Beach — seating, menu or a booking.",
    };
  }
  if (pathname.startsWith("/experiences/candlelight")) {
    return {
      trackLabel: "Candlelight Dinner",
      digits: REUNION_CAFE_WHATSAPP_DIGITS,
      message:
        "Hi REUNION, I'd like to enquire about a candlelight dinner setup. Please share packages and availability.",
    };
  }
  if (pathname.startsWith("/experiences/beach-birthday")) {
    return {
      trackLabel: "Birthday Celebration",
      digits: REUNION_CAFE_WHATSAPP_DIGITS,
      message:
        "Hi REUNION, I'd like to enquire about a beach birthday celebration. Please share packages and availability.",
    };
  }
  if (pathname.startsWith("/events") || pathname.startsWith("/civil-construction")) {
    const isCivil = pathname.startsWith("/civil-construction");
    return {
      trackLabel: isCivil ? "Civil & Construction" : "Events / Beach Wedding",
      digits: REUNION_WHATSAPP_DIGITS,
      message: isCivil
        ? "Hi REUNION, I'd like to enquire about your civil and construction services. Please share how we can get started."
        : "Hi REUNION, I'd like to enquire about beach weddings and events. Please share venue options and availability.",
    };
  }
  return {
    trackLabel: "REUNION services",
    digits: REUNION_WHATSAPP_DIGITS,
    message:
      "Hi REUNION! I'm interested in your villas, stays and services in Udupi. Could you please help me with more information?",
  };
}

export default function StickyWhatsApp() {
  const pathname = usePathname() || "/";
  const { message, digits, trackLabel } = useMemo(
    () => contextFromPath(pathname),
    [pathname]
  );

  const href = useMemo(() => {
    return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
  }, [message, digits]);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`WhatsApp enquiry — ${trackLabel}`}
      onClick={() => trackWhatsAppClick({ property: trackLabel })}
      className="fixed z-[55] right-4 bottom-[4.75rem] lg:bottom-6 lg:right-6 flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg hover:scale-105 active:scale-95 transition-transform"
    >
      <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" aria-hidden="true">
        <path d="M17.472 14.382c-.297-.139-1.633-.807-1.886-.9-.253-.094-.437-.139-.62.139-.184.297-.711.9-.872 1.085-.161.184-.322.207-.599.069-.297-.139-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.372-.025-.521-.075-.148-.62-1.494-.851-2.046-.224-.538-.451-.465-.62-.473l-.528-.01c-.184 0-.482.069-.734.372-.253.297-.964.941-.964 2.297s.987 2.664 1.125 2.852c.137.188 1.942 2.969 4.701 4.163.657.284 1.17.454 1.57.581.66.21 1.26.18 1.734.109.529-.079 1.633-.668 1.865-1.313.232-.645.232-1.198.162-1.313-.07-.114-.253-.182-.55-.32z" />
        <path d="M12.05 2.003A9.94 9.94 0 0 0 2.11 11.95c0 1.76.46 3.48 1.34 5L2 22l5.2-1.36a9.94 9.94 0 0 0 4.85 1.24h.01c5.48 0 9.94-4.46 9.94-9.94 0-2.65-1.03-5.15-2.91-7.03A9.9 9.9 0 0 0 12.05 2zm0 18.18h-.01a8.23 8.23 0 0 1-4.19-1.15l-.3-.18-3.09.81.82-3.01-.2-.31a8.23 8.23 0 0 1-1.26-4.39 8.27 8.27 0 0 1 8.26-8.26c2.21 0 4.28.86 5.84 2.42a8.22 8.22 0 0 1 2.42 5.84 8.27 8.27 0 0 1-8.29 8.23z" />
      </svg>
    </a>
  );
}
