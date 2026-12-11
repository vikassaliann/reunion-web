"use client";

import Link from "next/link";
import { trackWhatsAppClick } from "@/lib/gtmEvents";
import { REUNION_WHATSAPP_DIGITS } from "@/data/factCheck";

type StayLink = { href: string; label: string };

const STAY_BOX_SLUGS = new Set([
  "mattu-beach-udupi",
  "hoode-uchila-beaches-udupi",
  "malpe-beach-udupi",
  "kapu-beach-udupi",
  "top-10-beaches-to-visit-in-udupi",
  "tourist-places-in-udupi",
]);

const STAYS_BY_SLUG: Record<string, StayLink[]> = {
  "mattu-beach-udupi": [
    { href: "/properties/ocean-waves", label: "Ocean Waves" },
    { href: "/properties/ocean-hridayam", label: "Ocean Hridayam" },
    { href: "/dining", label: "Reunion Ocean Café" },
  ],
  "hoode-uchila-beaches-udupi": [
    { href: "/properties/ocean-elite", label: "Ocean Elite" },
    { href: "/properties/ocean-manor", label: "Ocean Manor" },
    { href: "/properties/ocean-givaah", label: "Ocean Givaah" },
    { href: "/properties/ocean-daaffy", label: "Ocean Daaffy" },
  ],
  "malpe-beach-udupi": [
    { href: "/properties/ocean-bliss", label: "Ocean Bliss" },
    { href: "/properties/category/beach-villas", label: "Beach villas in Udupi" },
  ],
  "kapu-beach-udupi": [
    { href: "/properties/ocean-royal", label: "Ocean Royal" },
  ],
  "top-10-beaches-to-visit-in-udupi": [
    { href: "/properties/category/beach-villas", label: "Beach villas in Udupi" },
    { href: "/properties", label: "All REUNION stays" },
  ],
  "tourist-places-in-udupi": [
    { href: "/properties/category/beach-villas", label: "Beach villas in Udupi" },
    { href: "/properties", label: "All REUNION stays" },
  ],
};

export function blogSlugShowsStayBox(slug: string): boolean {
  return STAY_BOX_SLUGS.has(slug);
}

export default function BlogStayBox({ slug }: { slug: string }) {
  const links = STAYS_BY_SLUG[slug];
  if (!links?.length) return null;

  const waUrl = `https://wa.me/${REUNION_WHATSAPP_DIGITS}?text=${encodeURIComponent(
    "Hi REUNION — I'd like to enquire about a stay after reading your Udupi guide.",
  )}`;

  return (
    <aside className="mb-14 md:mb-16 max-w-2xl border border-[#C9A84C]/25 bg-white/[0.03] p-6 md:p-8">
      <p className="font-futura text-[10px] tracking-[0.35em] text-[#C9A84C] uppercase mb-2">
        Stay here
      </p>
      <p className="font-futura text-sm text-white/55 font-light leading-relaxed tracking-wide mb-5">
        Book direct with REUNION for beach and city villas on the Udupi coast.
      </p>
      <ul className="space-y-2 mb-6">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="font-futura text-sm text-[#C9A84C] hover:text-white transition-colors tracking-wide"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackWhatsAppClick({ property: slug })}
        className="inline-flex items-center justify-center px-6 py-3 border border-[#C9A84C]/50 text-[#C9A84C] font-futura text-[10px] tracking-[0.3em] uppercase hover:bg-[#C9A84C]/10 transition-colors"
      >
        WhatsApp REUNION
      </a>
    </aside>
  );
}