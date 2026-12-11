/** Document 1 — Keyword Map (54 keywords → target URLs). Source: Reunion_SEO_Master_Strategy.xlsx */

export type KeywordMapTier =
  | "transactional"
  | "commercial"
  | "informational"
  | "unverified"
  | "brand";

export type KeywordMapEntry = {
  keyword: string;
  tier: KeywordMapTier;
  url: string;
  role: "Primary" | "Secondary" | string;
};

export const KEYWORD_MAP: KeywordMapEntry[] = [
  { keyword: "hotels in udupi", tier: "transactional", url: "/properties/category/hotel-stays", role: "Primary" },
  { keyword: "stay in udupi", tier: "transactional", url: "/", role: "Primary" },
  { keyword: "beach resort udupi", tier: "transactional", url: "/properties/category/beach-villas", role: "Secondary" },
  { keyword: "resorts in udupi", tier: "transactional", url: "/properties/category/beach-villas", role: "Secondary" },
  { keyword: "udupi resorts", tier: "transactional", url: "/properties/category/beach-villas", role: "Secondary" },
  { keyword: "malpe beach resort", tier: "transactional", url: "/properties/ocean-bliss", role: "Primary" },
  { keyword: "homestay in udupi", tier: "transactional", url: "/properties/category/city-stays", role: "Primary" },
  { keyword: "beach resorts in udupi", tier: "transactional", url: "/properties/category/beach-villas", role: "Secondary" },
  { keyword: "beach stay in udupi", tier: "transactional", url: "/properties/category/beach-villas", role: "Primary" },
  { keyword: "hotels in udupi near beach", tier: "transactional", url: "/properties/category/beach-villas", role: "Secondary" },
  { keyword: "resorts near udupi", tier: "transactional", url: "/properties/category/beach-villas", role: "Secondary" },
  { keyword: "places to stay in udupi", tier: "transactional", url: "/properties", role: "Primary" },
  { keyword: "hotels near malpe beach", tier: "transactional", url: "/properties/ocean-bliss", role: "Secondary" },
  { keyword: "kapu beach resort", tier: "transactional", url: "/properties/ocean-royal", role: "Primary" },
  { keyword: "homestay near malpe beach", tier: "transactional", url: "/properties/ocean-bliss", role: "Secondary" },
  { keyword: "resorts in udupi near beach", tier: "transactional", url: "/properties/category/beach-villas", role: "Secondary" },
  { keyword: "shimoga accommodation", tier: "transactional", url: "/properties/category/shivamogga-stays", role: "Primary" },
  { keyword: "hotels in manipal", tier: "transactional", url: "/properties/krshna", role: "Secondary" },
  { keyword: "candle light dinner in udupi", tier: "transactional", url: "/experiences/candlelight-dinner", role: "Primary" },
  { keyword: "wedding venues in udupi", tier: "transactional", url: "/events", role: "Primary" },
  { keyword: "beach wedding udupi", tier: "transactional", url: "/events", role: "Secondary" },
  { keyword: "luxury resorts in udupi", tier: "commercial", url: "/properties/category/beach-villas", role: "Secondary" },
  { keyword: "best beaches in udupi", tier: "commercial", url: "/blogs/top-10-beaches-to-visit-in-udupi", role: "Secondary" },
  { keyword: "cafes in udupi", tier: "commercial", url: "/dining", role: "Primary" },
  { keyword: "restaurants in udupi", tier: "commercial", url: "/blogs/best-restaurants-in-udupi", role: "Primary" },
  { keyword: "malpe beach", tier: "informational", url: "/blogs/malpe-beach-udupi", role: "Primary" },
  { keyword: "mattu beach", tier: "informational", url: "/blogs/mattu-beach-udupi", role: "Primary" },
  { keyword: "kapu beach", tier: "informational", url: "/blogs/kapu-beach-udupi", role: "Primary" },
  { keyword: "tourist places in udupi", tier: "informational", url: "/blogs/tourist-places-in-udupi", role: "Primary" },
  { keyword: "udupi beach", tier: "informational", url: "/blogs/top-10-beaches-to-visit-in-udupi", role: "Primary" },
  { keyword: "beaches in udupi", tier: "informational", url: "/blogs/top-10-beaches-to-visit-in-udupi", role: "Secondary" },
  { keyword: "places to visit in udupi", tier: "informational", url: "/blogs/tourist-places-in-udupi", role: "Secondary" },
  { keyword: "bangalore to udupi", tier: "informational", url: "/blogs/bangalore-to-udupi-weekend-trip", role: "Primary" },
  { keyword: "hoode beach", tier: "informational", url: "/blogs/hoode-uchila-beaches-udupi", role: "Primary" },
  { keyword: "things to do in udupi", tier: "informational", url: "/blogs/things-to-do-in-udupi", role: "Primary" },
  { keyword: "uchila beach", tier: "informational", url: "/blogs/hoode-uchila-beaches-udupi", role: "Secondary" },
  { keyword: "best time to visit udupi", tier: "informational", url: "/blogs/tourist-places-in-udupi", role: "Secondary" },
  { keyword: "udupi trip from bangalore", tier: "informational", url: "/blogs/bangalore-to-udupi-weekend-trip", role: "Secondary" },
  { keyword: "udupi travel guide", tier: "informational", url: "/blogs", role: "Secondary" },
  { keyword: "beach villas in udupi", tier: "unverified", url: "/properties/category/beach-villas", role: "Secondary" },
  { keyword: "villas in udupi", tier: "unverified", url: "/properties", role: "Secondary" },
  { keyword: "family stay in udupi", tier: "unverified", url: "/properties/category/city-stays", role: "Secondary" },
  { keyword: "luxury stay in udupi", tier: "unverified", url: "/", role: "Secondary" },
  { keyword: "private villa in udupi", tier: "unverified", url: "/properties", role: "Secondary" },
  { keyword: "pool villa in udupi", tier: "unverified", url: "/properties/ocean-givaah", role: "Secondary" },
  { keyword: "mattu beach stay", tier: "unverified", url: "/properties/ocean-waves", role: "Secondary" },
  { keyword: "beach cafe udupi", tier: "unverified", url: "/dining", role: "Secondary" },
  { keyword: "birthday celebration in udupi", tier: "unverified", url: "/experiences/beach-birthday", role: "Secondary" },
  { keyword: "hotels near krishna temple udupi", tier: "unverified", url: "/properties/de-homes", role: "Secondary" },
  { keyword: "reunion ocean cafe", tier: "brand", url: "/dining", role: "Primary" },
  { keyword: "reunion ocean waves", tier: "brand", url: "/properties/ocean-waves", role: "Primary" },
  { keyword: "reunion ocean manor (beach house)", tier: "brand", url: "/properties/ocean-manor", role: "Primary" },
  { keyword: "reunion ocean royal (beach house)", tier: "brand", url: "/properties/ocean-royal", role: "Primary" },
  { keyword: "reunion udupi", tier: "brand", url: "/", role: "Primary" },
];

/** Lookup helpers for audits */
export const KEYWORD_MAP_BY_URL: Record<string, KeywordMapEntry[]> = KEYWORD_MAP.reduce(
  (acc, row) => {
    (acc[row.url] ??= []).push(row);
    return acc;
  },
  {} as Record<string, KeywordMapEntry[]>,
);
