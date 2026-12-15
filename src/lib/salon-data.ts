export interface TimeSlot {
  open: string; // "HH:MM"
  close: string; // "HH:MM"
}

export interface DaySchedule {
  /** 0 = Dimanche, 1 = Lundi, ..., 6 = Samedi */
  dayIndex: number;
  dayName: string;
  schemaDay: string;
  slots: TimeSlot[];
  display: string;
  isContinuous?: boolean;
}

export interface ServiceUniverse {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  items: string[];
  badge?: string;
}

export interface NavItem {
  href: string;
  label: string;
}

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://cote-hair-la-chevroliere.vercel.app";

export const NAV_LINKS: NavItem[] = [
  { href: "/", label: "Accueil" },
  { href: "/prestations", label: "Prestations" },
  { href: "/salon", label: "Le salon" },
  { href: "/contact", label: "Contact" },
];

export const SALON = {
  name: "Côté Hair Féminin Masculin",
  shortName: "Côté'hair",
  legalEntity: "Sylvaine Charles — COTE'HAIR",
  siren: "452 011 992",
  nafCode: "9602A",
  nafLabel: "Coiffure",
  foundingYear: 2004,
  address: {
    street: "7 Rue Alfred Lemaître",
    postalCode: "44118",
    city: "La Chevrolière",
    country: "France",
    countryCode: "FR",
    full: "7 Rue Alfred Lemaître, 44118 La Chevrolière",
  },
  geo: {
    latitude: 47.0908,
    longitude: -1.6119,
  },
  phone: {
    display: "02 40 04 37 65",
    href: "tel:+33240043765",
    e164: "+33240043765",
  },
  rating: {
    value: 4.7,
    display: "4,7",
    count: 30,
    sourceLabel: "Fiche locale publique",
  },
  partnerBrand: "L'Oréal Professionnel",
  links: {
    googleMapsDirections:
      "https://www.google.com/maps/dir/?api=1&destination=7+Rue+Alfred+Lema%C3%AEtre%2C+44118+La+Chevroli%C3%A8re%2C+France",
    googleMapsPlace:
      "https://www.google.com/maps/search/?api=1&query=C%C3%B4t%C3%A9+Hair+F%C3%A9minin+Masculin+7+Rue+Alfred+Lema%C3%AEtre+44118+La+Chevroli%C3%A8re",
    openStreetMap:
      "https://www.openstreetmap.org/?mlat=47.0908&mlon=-1.6119#map=17/47.0908/-1.6119",
    loreal: "https://salon-fr.lorealprofessionnel.com/20086-cote-hair",
    acceslibre:
      "https://acceslibre.beta.gouv.fr/app/44-la-chevroliere/a/coiffure/erp/cote-hair-feminin-masculin/",
    pagesJaunes: "https://www.pagesjaunes.fr/pros/01944413",
  },
  communesDesservies: [
    "La Chevrolière (44118)",
    "Pont-Saint-Martin",
    "Saint-Philbert-de-Grand-Lieu",
    "Saint-Aignan-Grandlieu",
    "Sud de Nantes",
  ],
  imageDisclaimer:
    "Visuel d'ambiance — à remplacer par les photographies du salon",
} as const;

export const OPENING_HOURS: DaySchedule[] = [
  {
    dayIndex: 1,
    dayName: "Lundi",
    schemaDay: "Monday",
    slots: [],
    display: "Fermé",
  },
  {
    dayIndex: 2,
    dayName: "Mardi",
    schemaDay: "Tuesday",
    slots: [
      { open: "09:15", close: "12:00" },
      { open: "14:00", close: "19:00" },
    ],
    display: "09h15 – 12h00 · 14h00 – 19h00",
  },
  {
    dayIndex: 3,
    dayName: "Mercredi",
    schemaDay: "Wednesday",
    slots: [
      { open: "09:00", close: "12:00" },
      { open: "14:00", close: "19:00" },
    ],
    display: "09h00 – 12h00 · 14h00 – 19h00",
  },
  {
    dayIndex: 4,
    dayName: "Jeudi",
    schemaDay: "Thursday",
    slots: [
      { open: "09:00", close: "12:00" },
      { open: "14:00", close: "18:30" },
    ],
    display: "09h00 – 12h00 · 14h00 – 18h30",
  },
  {
    dayIndex: 5,
    dayName: "Vendredi",
    schemaDay: "Friday",
    slots: [{ open: "09:15", close: "19:00" }],
    display: "09h15 – 19h00",
    isContinuous: true,
  },
  {
    dayIndex: 6,
    dayName: "Samedi",
    schemaDay: "Saturday",
    slots: [{ open: "09:00", close: "16:30" }],
    display: "09h00 – 16h30",
    isContinuous: true,
  },
  {
    dayIndex: 0,
    dayName: "Dimanche",
    schemaDay: "Sunday",
    slots: [],
    display: "Fermé",
  },
];

export const SERVICE_UNIVERSES: ServiceUniverse[] = [
  {
    id: "coupes-coiffage",
    number: "01",
    title: "Coupes & Coiffage",
    subtitle: "Femmes, hommes et enfants, avec ou sans rendez-vous.",
    items: [
      "Coupe femme",
      "Coupe homme",
      "Coupe enfant",
      "Brushing",
    ],
  },
  {
    id: "couleur-lumiere",
    number: "02",
    title: "Couleur, Mèches & Balayage",
    subtitle: "Colorations et éclaircissements adaptés à vos cheveux.",
    items: ["Coloration", "Mèches", "Balayage"],
  },
  {
    id: "forme-extensions",
    number: "03",
    title: "Lissage, Permanente & Extensions",
    subtitle: "Mise en forme durable et pose d'extensions.",
    items: ["Lissage", "Permanente", "Pose d'extensions"],
  },
  {
    id: "soins-diagnostic",
    number: "04",
    title: "Soins & Diagnostic",
    subtitle: "Protocoles capillaires L'Oréal Professionnel.",
    badge: "L'Oréal Professionnel",
    items: [
      "Diagnostic capillaire",
      "Shampoings professionnels",
      "Masques et soins réparateurs des cheveux",
    ],
  },
  {
    id: "mariage-chignons",
    number: "05",
    title: "Chignon & Coiffure de mariée",
    subtitle: "Coiffures travaillées pour cérémonies et événements.",
    items: ["Coiffure de mariée", "Chignon"],
  },
];

export function buildHairSalonJsonLd() {
  const openingHoursSpecification = OPENING_HOURS.flatMap((day) =>
    day.slots.map((slot) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: `https://schema.org/${day.schemaDay}`,
      opens: slot.open,
      closes: slot.close,
    }))
  );

  return {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    "@id": `${SITE_URL}/#salon`,
    name: SALON.name,
    alternateName: SALON.shortName,
    url: SITE_URL,
    image: `${SITE_URL}/images/salon-hero.jpg`,
    telephone: SALON.phone.e164,
    foundingDate: String(SALON.foundingYear),
    description:
      "Salon de coiffure mixte à La Chevrolière depuis 2004 : coupes femmes, hommes et enfants, coloration, mèches, balayage, lissage, permanente, extensions, chignons, coiffure de mariée et soins L'Oréal Professionnel.",
    address: {
      "@type": "PostalAddress",
      streetAddress: SALON.address.street,
      postalCode: SALON.address.postalCode,
      addressLocality: SALON.address.city,
      addressCountry: SALON.address.countryCode,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SALON.geo.latitude,
      longitude: SALON.geo.longitude,
    },
    openingHoursSpecification,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: SALON.rating.value,
      reviewCount: SALON.rating.count,
      bestRating: 5,
      worstRating: 1,
    },
    brand: {
      "@type": "Brand",
      name: SALON.partnerBrand,
    },
    areaServed: SALON.communesDesservies.map((area) => ({
      "@type": "AdministrativeArea",
      name: area,
    })),
    sameAs: [SALON.links.loreal, SALON.links.acceslibre, SALON.links.pagesJaunes],
  };
}
