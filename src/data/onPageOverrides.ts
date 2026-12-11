/** On-Page SEO Report title/H1/meta overrides (no imports — avoids circular deps). */
export const ON_PAGE_OVERRIDES: Record<
  string,
  Partial<{
    title: string;
    description: string;
    h1: string;
    lead: string;
    imageAlt: string;
  }>
> = {
  "/": {
    title: "Stay in Udupi | Luxury Beach Villas & Beach Venue | REUNION",
    h1: "Luxury Stays in Udupi, by the Arabian Sea",
    description:
      "Stay in Udupi with REUNION: luxury beach villas, private city homes, boutique hotel suites and a beach venue for weddings and celebrations.",
  },
  "/properties": {
    title: "Places to Stay in Udupi | Villas, Suites & Hotels | REUNION",
    h1: "Places to Stay in Udupi",
    description:
      "Places to stay in Udupi, chosen by REUNION: beachfront villas, city homes, hotel suites, a pool villa near Shivamogga, and coastal events.",
    lead:
      "Explore REUNION's villas and stays in Udupi — private beach villas and city villas for families, couples and groups, an easy weekend trip from Bangalore.",
  },
  "/properties/category/beach-villas": {
    title: "Beach Stay in Udupi | Beachfront Villas | REUNION",
    h1: "Beach Stays in Udupi",
    description:
      "Beach stays in Udupi, steps from the sand: private beachfront villas with sea-facing balconies for couples, families and groups. Enquire with REUNION.",
  },
  "/properties/category/beach-stays": {
    title: "Beach Stays in Udupi | Velvet Tides | REUNION",
    h1: "Beach Stays in Udupi",
    description:
      "Beach stays in Udupi by REUNION — Velvet Tides and coastal getaways for couples and families. Enquire to book your dates.",
  },
  "/properties/category/city-stays": {
    title: "Homestays in Udupi near Krishna Matha | REUNION",
    h1: "Homestays & City Villas in Udupi",
    description:
      "Homestays in Udupi with the privacy of a villa: furnished homes near Sri Krishna Matha with kitchens, AC bedrooms and parking. By REUNION.",
  },
  "/wellness": {
    title: "Spa & Ayurveda Wellness in Udupi | REUNION",
    h1: "Spa & Ayurveda Wellness in Udupi",
    description:
      "Ayurveda, beach yoga, spa, meditation and naturopathy in Udupi with Tapovana Life, Manipal — wellness add-ons for REUNION guests.",
  },
  "/events": {
    title: "Beach Weddings & Event Venue in Udupi | REUNION",
    h1: "Beach Weddings & Events in Udupi",
    description:
      "Plan beach weddings, private celebrations and coastal events at REUNION in Udupi, with Gutthu Weddings Planner coordination.",
  },
  "/about": {
    title: "About REUNION | Villa & Hospitality Management, Udupi",
    h1: "About REUNION",
    description:
      "REUNION is a hospitality management company in Udupi, Karnataka, trusted by 30+ property owners. Meet the team behind our villas, café and stays.",
  },
  "/blogs": {
    title: "Udupi Travel Guides & Local Tips | REUNION Blog",
    h1: "Udupi Travel Guides",
    description:
      "Local guides to Udupi — the best beaches, tourist places, a 2-day itinerary and when to visit, written by the REUNION team in Udupi.",
    lead:
      "Local guides to Udupi — beaches, tourist places, itineraries and where to stay, written by the REUNION team in Udupi.",
  },
  "/properties/de-homes": {
    title: "REUNION De Homes | Suites near Krishna Temple, Udupi",
    h1: "De Homes, Suites near Sri Krishna Temple, Udupi",
    description:
      "Boutique suites near Sri Krishna Temple, Udupi — Presidential Suite, balcony rooms and executive rooms. De Homes by REUNION, Udupi city.",
  },
  "/properties/d-square": {
    title: "REUNION D Square | Hotel & Resort in Koteshwara, Udupi",
    h1: "D Square, Hotel & Resort in Koteshwara, Udupi",
    description:
      "REUNION D Square in Koteshwara, Udupi — hotel and resort rooms on the Udupi–Kundapura coast for families, pilgrims and coastal travellers.",
    lead:
      "REUNION D Square in Koteshwara, Udupi offers hotel and resort rooms on the coastal belt between Udupi and Kundapura.",
    imageAlt: "REUNION D Square hotel in Koteshwara, Udupi",
  },
  "/properties/arya": {
    title: "REUNION Arya | Studio Apartments in Udupi",
    h1: "Arya Studio Stays in Udupi",
  },
  "/contact": {
    title: "Contact REUNION | Book Villas & Beach Venue in Udupi",
  },
  "/dining": {
    title: "Udupi Cafe on Mattu Beach | Reunion Ocean Café",
  },
  "/civil-construction": {
    title: "Civil & Construction Services in Udupi | Reunion Global",
    h1: "Civil & Construction / Building Your Dreams",
    description:
      "Reunion Global offers turnkey civil construction, renovation and interior projects in Udupi. Houses, commercial buildings and interiors, all handled end to end. Get a free consultation.",
  },
  "/partner-with-us": {
    title: "Hospitality Management in Udupi | Partner With REUNION",
    h1: "Hospitality Management in Udupi: Partner With REUNION",
  },
  "/properties/reunion-serene": {
    title: "REUNION Serene | Pool Villa near Shivamogga & Jog Falls",
    h1: "Reunion Serene — Pool Villa near Shivamogga",
    description:
      "A private 4-bedroom Malnad holiday home near Shivamogga with a year-round pool, garden and terrace — for up to 8 guests. REUNION Serene.",
  },
};
