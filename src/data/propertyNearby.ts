/** Per-property nearby places for villa pages (plain list — no route groups). */

export type PropertyNearbyPlace = {
  name: string;
  mapUrl: string;
};

const P = {
  sriKrishna: {
    name: "Sri Krishna Matha",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Sri+Krishna+Matha+Udupi+Karnataka",
  },
  malpe: {
    name: "Malpe Beach",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Malpe+Beach+Udupi+Karnataka",
  },
  malpeSeaWalk: {
    name: "Malpe Sea Walk",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Malpe+Sea+Walk+Malpe+Karnataka",
  },
  stMarys: {
    name: "St. Mary's Island (Boat from Malpe)",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=St+Marys+Island+Malpe+Karnataka",
  },
  mattu: {
    name: "Mattu Beach",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Mattu+Beach+Udupi+Karnataka",
  },
  kapu: {
    name: "Kapu Beach",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Kapu+Beach+Udupi+Karnataka",
  },
  kapuLight: {
    name: "Kapu Lighthouse",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Kapu+Lighthouse+Kaup+Karnataka",
  },
  hoode: {
    name: "Hoode Beach",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Hoode+Beach+Udupi+Karnataka",
  },
  padubidri: {
    name: "Padubidri Blue Flag Beach",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Padubidri+Blue+Flag+Beach+Karnataka",
  },
  uchilaTemple: {
    name: "Uchila Mahalakshmi Temple",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Uchila+Mahalakshmi+Temple+Udupi+Karnataka",
  },
  hosaMarigudi: {
    name: "Shree Hosa Marigudi Temple",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Shree+Hosa+Marigudi+Temple+Kaup+Karnataka",
  },
  anantheshwara: {
    name: "Anantheshwara Temple",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Anantheshwara+Temple+Udupi+Karnataka",
  },
  hastaShilpa: {
    name: "Hasta Shilpa Heritage Village",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Hasta+Shilpa+Heritage+Village+Manipal+Karnataka",
  },
  seaFort: {
    name: "Daria Bahadurgad Fort (Sea Fort)",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Daria+Bahadurgad+Fort+Malpe+Karnataka",
  },
  delta: {
    name: "Kodi Bengre Delta",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Kodi+Bengre+Delta+Point+Udupi",
  },
  jog: {
    name: "Jog Falls",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Jog+Falls+Karnataka",
  },
  sakrebailu: {
    name: "Sakrebailu Elephant Camp",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Sakrebailu+Elephant+Camp+Shivamogga",
  },
  agumbe: {
    name: "Agumbe Rainforest",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Agumbe+Karnataka",
  },
  bhujanga: {
    name: "Bhujanga Park",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Bhujanga+Park+Udupi+Karnataka",
  },
  chandramouleshwara: {
    name: "Chandramouleshwara Temple",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Chandramouleshwara+Temple+Udupi+Karnataka",
  },
} as const satisfies Record<string, PropertyNearbyPlace>;

const DEFAULT_UDUPI: PropertyNearbyPlace[] = [
  P.sriKrishna,
  P.anantheshwara,
  P.malpe,
  P.mattu,
  P.kapu,
  P.hastaShilpa,
];

export const PROPERTY_NEARBY: Record<string, PropertyNearbyPlace[]> = {
  "ocean-elite": [P.hoode, P.malpe, P.malpeSeaWalk, P.mattu, P.kapu, P.stMarys],
  "ocean-manor": [P.hoode, P.malpe, P.malpeSeaWalk, P.mattu, P.kapu, P.padubidri],
  "ocean-givaah": [P.uchilaTemple, P.kapu, P.kapuLight, P.padubidri, P.mattu, P.hoode],
  "ocean-daaffy": [P.uchilaTemple, P.kapu, P.kapuLight, P.padubidri, P.mattu, P.malpe],
  "ocean-royal": [P.kapu, P.kapuLight, P.hosaMarigudi, P.padubidri, P.uchilaTemple, P.mattu],
  "ocean-hridayam": [P.mattu, P.kapu, P.kapuLight, P.malpe, P.sriKrishna, P.padubidri],
  "ocean-waves": [P.mattu, P.kapu, P.kapuLight, P.malpe, P.sriKrishna, P.hoode],
  "ocean-bliss": [P.malpe, P.malpeSeaWalk, P.stMarys, P.seaFort, P.mattu, P.sriKrishna],
  "de-homes": [P.sriKrishna, P.anantheshwara, P.chandramouleshwara, P.malpe, P.mattu, P.bhujanga],
  "marina-villa": [P.sriKrishna, P.anantheshwara, P.malpe, P.hastaShilpa, P.mattu, P.kapu],
  "charm-villa": [P.sriKrishna, P.anantheshwara, P.malpe, P.bhujanga, P.mattu, P.hoode],
  "aradhya-villa": [P.sriKrishna, P.anantheshwara, P.chandramouleshwara, P.hastaShilpa, P.malpe, P.kapu],
  arya: [P.sriKrishna, P.anantheshwara, P.malpe, P.hastaShilpa, P.mattu, P.delta],
  krshna: [P.sriKrishna, P.hastaShilpa, P.malpe, P.mattu, P.kapu, P.bhujanga],
  "regal-villa": [P.sriKrishna, P.malpe, P.mattu, P.kapu, P.bhujanga, P.anantheshwara],
  villa: [P.sriKrishna, P.malpe, P.mattu, P.kapu, P.anantheshwara, P.malpeSeaWalk],
  "d-square": [P.sriKrishna, P.malpe, P.mattu, P.kapu, P.hastaShilpa, P.anantheshwara],
  "reunion-serene": [P.jog, P.sakrebailu, P.agumbe, P.sriKrishna, P.malpe, P.kapu],
  "reunion-velvet-tides": DEFAULT_UDUPI,
};

export function getPropertyNearbyPlaces(propertyId: string): PropertyNearbyPlace[] {
  return PROPERTY_NEARBY[propertyId] ?? DEFAULT_UDUPI;
}