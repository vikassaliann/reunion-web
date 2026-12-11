/** Staggered lastmod dates for sitemap — bumped 2026-12-12 for full meta recrawl. */
const D = (iso: string) => new Date(iso);

export const SITEMAP_LAST_MOD: Record<string, Date> = {
  "/": D("2026-12-12T10:00:00.000Z"),
  "/properties": D("2026-12-12T10:05:00.000Z"),
  "/properties/category/beach-villas": D("2026-12-12T10:10:00.000Z"),
  "/properties/category/beach-stays": D("2026-12-12T18:45:00.000Z"),
  "/properties/category/city-stays": D("2026-12-12T10:15:00.000Z"),
  "/properties/category/hotel-stays": D("2026-12-12T10:20:00.000Z"),
  "/properties/category/shivamogga-stays": D("2026-12-12T10:25:00.000Z"),
  "/dining": D("2026-12-12T10:30:00.000Z"),
  "/experiences": D("2026-12-12T10:35:00.000Z"),
  "/experiences/candlelight-dinner": D("2026-12-12T10:40:00.000Z"),
  "/experiences/beach-birthday": D("2026-12-12T10:45:00.000Z"),
  "/wellness": D("2026-12-12T10:50:00.000Z"),
  "/events": D("2026-12-12T10:55:00.000Z"),
  "/civil-construction": D("2026-12-12T11:00:00.000Z"),
  "/partner-with-us": D("2026-12-12T11:05:00.000Z"),
  "/blogs": D("2026-12-12T11:10:00.000Z"),
  "/about": D("2026-12-12T11:15:00.000Z"),
  "/contact": D("2026-12-12T11:20:00.000Z"),
  "/privacy-policy": D("2026-12-12T11:25:00.000Z"),
  "/terms-and-conditions": D("2026-12-12T11:30:00.000Z"),
};

export const BLOG_LAST_MOD: Record<string, Date> = {
  "tourist-places-in-udupi": D("2026-12-12T12:00:00.000Z"),
  "top-10-beaches-to-visit-in-udupi": D("2026-12-12T12:05:00.000Z"),
  "2-day-udupi-itinerary": D("2026-12-12T12:10:00.000Z"),
  "mattu-beach-udupi": D("2026-12-12T12:15:00.000Z"),
  "malpe-beach-udupi": D("2026-12-12T12:20:00.000Z"),
  "bangalore-to-udupi-weekend-trip": D("2026-12-12T12:25:00.000Z"),
  "things-to-do-in-udupi": D("2026-12-12T12:30:00.000Z"),
  "best-restaurants-in-udupi": D("2026-12-12T12:35:00.000Z"),
  "kapu-beach-udupi": D("2026-12-12T12:40:00.000Z"),
  "hoode-uchila-beaches-udupi": D("2026-12-12T12:45:00.000Z"),
};

export const PROPERTY_LAST_MOD: Record<string, Date> = {
  "ocean-waves": D("2026-12-12T13:00:00.000Z"),
  "ocean-elite": D("2026-12-12T13:05:00.000Z"),
  "ocean-manor": D("2026-12-12T13:10:00.000Z"),
  "ocean-givaah": D("2026-12-12T13:15:00.000Z"),
  "ocean-royal": D("2026-12-12T13:20:00.000Z"),
  "ocean-cafe": D("2026-12-12T13:25:00.000Z"),
  "de-homes": D("2026-12-12T13:30:00.000Z"),
  "d-square": D("2026-12-12T13:35:00.000Z"),
  "reunion-serene": D("2026-12-12T13:40:00.000Z"),
  "reunion-velvet-tides": D("2026-12-12T18:50:00.000Z"),
  "ocean-daaffy": D("2026-12-12T13:50:00.000Z"),
  "ocean-hridayam": D("2026-12-12T13:55:00.000Z"),
  "ocean-bliss": D("2026-12-12T14:00:00.000Z"),
  "marina-villa": D("2026-12-12T14:05:00.000Z"),
  "charm-villa": D("2026-12-12T14:10:00.000Z"),
  "aradhya-villa": D("2026-12-12T14:15:00.000Z"),
  "arya": D("2026-12-12T14:20:00.000Z"),
  "krshna": D("2026-12-12T14:25:00.000Z"),
  "regal-villa": D("2026-12-12T14:30:00.000Z"),
  "villa": D("2026-12-12T14:35:00.000Z"),
};

export function lastModForPath(path: string, fallback = new Date()): Date {
  return SITEMAP_LAST_MOD[path] ?? fallback;
}

export function lastModForProperty(id: string, fallback = new Date()): Date {
  return PROPERTY_LAST_MOD[id] ?? D("2026-12-12T13:00:00.000Z");
}

export function lastModForBlog(slug: string, fallback = new Date()): Date {
  return BLOG_LAST_MOD[slug] ?? D("2026-12-12T12:00:00.000Z");
}
