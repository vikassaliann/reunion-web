/** Dining page copy — do not paraphrase */

export const OCEAN_CAFE_OVERVIEW_LEAD =
  "Beachfront dining on Mattu Beach — sunset views, a fireplace lounge, seafood, coffee and candlelight dinners.";

export const OCEAN_CAFE_TAGLINE = "Where the Ocean Meets Every Sip & Bite";

export const OCEAN_CAFE_INTRO =
  "Located on Mattu Beach in Udupi, Reunion Ocean Café serves continental and Chinese dishes, fresh seafood, specialty coffee and mocktails. The beachfront setting has sunset views and a fireplace lounge — suited to candlelight dinners and group gatherings.";

export const OCEAN_CAFE_META =
  "Mattu Beach, Kapu Road | Mon - Sun: 9:30 AM – 10:00 PM | Curated Music & Fireplace";

/** Full café menu PDF */
export const OCEAN_CAFE_MENU_PDF = "/properties/ocean-cafe/menu_oceancafe.pdf";

/** Portrait 9:16 source (719×1280) — serve as-is, no re-encode */
export const OCEAN_CAFE_VIDEO = "/properties/ocean-cafe/oceancafe.mp4";
export const OCEAN_CAFE_VIDEO_ASPECT = "9 / 16" as const;
export const OCEAN_CAFE_VIDEO_WIDTH = 719;
export const OCEAN_CAFE_VIDEO_HEIGHT = 1280;

const oc = (n: number) =>
  `/properties/ocean-cafe/reunion-ocean-cafe-photo-mattu-beach-udupi-${n}.webp`;

/** Display order for gallery carousel */
export const OCEAN_CAFE_GALLERY_ORDER = [4, 2, 3, 5, 1, 6] as const;

/** Captions paired to each oc image (order: 4, 2, 3, 5, 1, 6) */
const CAPTIONS_BY_OC: Record<
  (typeof OCEAN_CAFE_GALLERY_ORDER)[number],
  { title: string; caption: string }
> = {
  1: {
    title: "Coastal Gastronomy",
    caption: "Fresh local delicacies & classic dishes",
  },
  2: {
    title: "Specialty Coffee & Signature Mocktails",
    caption: "Specialty coffee, and refreshing mocktails",
  },
  3: {
    title: "Sunset Solace",
    caption: "Stunning sunset views",
  },
  4: {
    title: "Seaside Solitude",
    caption: "Peaceful oceanfront tables facing the waves",
  },
  5: {
    title: "Morning Sanctuary",
    caption: "Breezy outdoor lounge under thatched roofs",
  },
  6: {
    title: "Romantic Candlelight Dinner",
    caption: "Perfect for romantic candlelight dinners and group gatherings",
  },
};

export type OceanCafeGallerySlide = {
  image: string;
  title: string;
  caption: string;
};

export const OCEAN_CAFE_GALLERY_SLIDES: OceanCafeGallerySlide[] =
  OCEAN_CAFE_GALLERY_ORDER.map((num) => ({
    image: oc(num),
    ...CAPTIONS_BY_OC[num],
  }));

export const OCEAN_CAFE_GALLERY_IMAGES = OCEAN_CAFE_GALLERY_SLIDES.map((s) => s.image);

export const OCEAN_CAFE_PHONE_DISPLAY = "+91 9972231289";

export const OCEAN_CAFE_HERO_IMAGE = "/properties/ocean-cafe/reunion-ocean-cafe-hero-mattu-beach-udupi.webp";
export const OCEAN_CAFE_VIDEO_POSTER = oc(3);
