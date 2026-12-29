export interface ReelFrame {
  id: string;
  image: string;
  alt: string;
  label: string;
  detail: string;
}

export interface RoomShowcase {
  id: string;
  name: string;
  variant: string;
  rateFrom: number;
  maxGuests: number;
  sizeLabel: string;
  bedSetup: string;
  summary: string;
  detailPhoto: string;
  detailAlt: string;
  wholePhoto: string;
  wholeAlt: string;
  cardColumnClass: string;
}

export interface SurfSheet {
  id: string;
  title: string;
  copy: string;
  detailLine: string;
  image: string;
  alt: string;
  bgColor: string;
  inkColor: string;
  mutedColor: string;
}

export interface IslandVerb {
  verb: string;
  sentence: string;
  image: string;
  alt: string;
}

export interface GuestQuote {
  id: string;
  quote: string;
  author: string;
  source: string;
  image: string;
  alt: string;
  gutter: 'right-top' | 'left-mid' | 'right-low';
  stageBg: string;
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export const BATUTA_CONTACT = {
  name: 'Batuta Maldives Surf View',
  shortName: 'BATUTA',
  addressLine1: 'Sunrise, Randhaa Magu',
  addressLine2: 'Thulusdhoo 08040, North Malé Atoll',
  phonePrimary: '+960 910-4664',
  phoneSecondary: '+960 799-9084',
  whatsappDigits: '9609104664',
  email: 'batutamaldivessurfview@gmail.com',
  instagram: 'https://www.instagram.com/visitbatuta',
  instagramHandle: '@visitbatuta',
  registration: 'Ministry of Tourism Reg. GH-218',
};

export const REEL_FRAMES: ReelFrame[] = [
  {
    id: 'cokes-wave',
    image: '/images/surfer-reef-wave-792671.jpg',
    alt: 'Surfer carving across the reef break directly off Thulusdhoo',
    label: 'Cokes right-hander',
    detail: 'Reef break visible straight out front from Sunrise, Randhaa Magu.',
  },
  {
    id: 'aerial-reef',
    image: '/images/aerial-thulusdhoo-lagoon-a58d7c.jpg',
    alt: 'Aerial view of Batuta Maldives Surf View beachfront and turquoise channel',
    label: 'Direct channel frontage',
    detail: 'Six rooms on the sand, 100 m from Bikini Beach and 25 minutes from MLE.',
  },
  {
    id: 'gazebo-view',
    image: '/images/gazebo-outdoor-deck-8ca325.jpg',
    alt: 'Shaded wooden beach gazebo facing the turquoise lagoon at Batuta',
    label: 'Dawn patrol watch',
    detail: 'Check wind, tide, and swell lines at Cokes and Chickens over coffee.',
  },
  {
    id: 'surf-ride',
    image: '/images/surfing-cokes-thulusdhoo-f68848.jpg',
    alt: 'Surfer riding an open reef wall near Batuta Maldives Surf View',
    label: 'North Malé lineup',
    detail: 'Paddle out to Cokes or hop a short dhoni across the channel to Chickens.',
  },
];

export const ROOM_SHOWCASES: RoomShowcase[] = [
  {
    id: 'sea-view',
    name: 'Sea View Balcony Room',
    variant: 'Direct Cokes & Chickens ocean view · Sleeps 3',
    rateFrom: 100,
    maxGuests: 3,
    sizeLabel: 'Balcony facing the reef',
    bedSetup: '1 double bed + futon, or 2 singles + futon',
    summary: 'Wake up and check both Cokes and Chickens from your pillow before grabbing your board off the deck.',
    detailPhoto: '/images/sea-view-double-room-c71159.jpg',
    detailAlt: 'Sea View Double Room at Batuta with wide windows overlooking palms and ocean',
    wholePhoto: '/images/ocean-view-bedroom-bb1455.jpg',
    wholeAlt: 'Ocean view bedroom looking directly across the turquoise surf channel',
    cardColumnClass: 'lg:col-start-2',
  },
  {
    id: 'standard',
    name: 'Standard Double or Twin',
    variant: 'Air-conditioned coastal room · 12 m² · Sleeps 3',
    rateFrom: 92,
    maxGuests: 3,
    sizeLabel: '12 m² · Steps to sand',
    bedSetup: '1 double bed + futon, or 2 singles + futon',
    summary: 'Quiet, cool ground-and-upper-floor retreat steps from the surfboard racks, beach loungers, and dining patio.',
    detailPhoto: '/images/bright-double-room-006d07.jpg',
    detailAlt: 'Bright double guest room with wide coastal window at Batuta',
    wholePhoto: '/images/standard-room-interior-387534.jpg',
    wholeAlt: 'Standard room interior with wooden fittings and private bath',
    cardColumnClass: 'lg:col-start-3',
  },
];

export const SURF_SHEETS: SurfSheet[] = [
  {
    id: 'lineup',
    title: 'Cokes from bed',
    copy: 'Batuta sits right on the eastern beach of Thulusdhoo facing Cokes (Cola Surf) and Baby Cokes, with Chickens visible across the channel. Guests rate our location 9.6 on Booking.com and 9.7 for couples.',
    detailLine: 'Surfboard storage decks on site · Short boat hop to Chickens & Lohis',
    image: '/images/surfing-cokes-thulusdhoo-f68848.jpg',
    alt: 'Surfer riding a wave at Cokes reef near Batuta',
    bgColor: '#0028bd',
    inkColor: '#ffffff',
    mutedColor: '#dce4ff',
  },
  {
    id: 'beachfront',
    title: 'Sand patio loungers',
    copy: 'Walk straight out from the blue-and-white beachfront facade onto soft sand under coconut palms. Shaded timber gazebo seating and sun loungers face the lagoon, just 100 m from Thulusdhoo Bikini Beach.',
    detailLine: 'Beachfront umbrellas · 2-minute stroll along Bikini Beach cafés',
    image: '/images/beachfront-exterior-patio-d31322.jpg',
    alt: 'Blue-and-white beachfront exterior of Batuta Maldives Surf View with sandy dining patio',
    bgColor: '#091847',
    inkColor: '#ffffff',
    mutedColor: '#dce4ff',
  },
  {
    id: 'kitchen',
    title: 'Beachfront catch grill',
    copy: 'Breakfast runs 07:00 to 10:00 before the trade winds pick up, with Continental, Halal, Vegetarian, Asian, and International plates. Join a night fishing boat and our kitchen grills your fresh catch for dinner.',
    detailLine: 'Breakfast, Half Board, or Full Board · Alcohol-free local island',
    image: '/images/restaurant-dining-breakfast-78b948.jpg',
    alt: 'Freshly prepared restaurant breakfast and island meal at Batuta',
    bgColor: '#0b246e',
    inkColor: '#ffffff',
    mutedColor: '#dce4ff',
  },
  {
    id: 'transfer',
    title: '25 min from Malé',
    copy: 'Skip domestic flights and long layovers. Pre-book your Velana International Airport (MLE) speedboat directly with Ibrahim and our team for a 25-minute crossing straight to Thulusdhoo harbor.',
    detailLine: '25-min shared speedboat or 90-min public ferry · Surfboard bags welcome',
    image: '/images/aerial-thulusdhoo-lagoon-a58d7c.jpg',
    alt: 'Aerial view of Thulusdhoo lagoon and reef channel',
    bgColor: '#071130',
    inkColor: '#ffffff',
    mutedColor: '#dce4ff',
  },
];

export const ISLAND_VERBS: IslandVerb[] = [
  {
    verb: 'Arrive',
    sentence: 'Step off your flight at Velana Airport and reach our beachfront patio on Thulusdhoo in 25 minutes by speedboat.',
    image: '/images/sandy-beach-palms-4bc4b4.jpg',
    alt: 'Palm-lined sandy beach and turquoise ocean right outside Batuta',
  },
  {
    verb: 'Paddle',
    sentence: 'Grab your board from the sand deck and surf Cokes right out front, or cross the channel to Chickens at sunrise.',
    image: '/images/surfer-reef-wave-792671.jpg',
    alt: 'Surfer riding a turquoise reef wave near Thulusdhoo',
  },
  {
    verb: 'Feast',
    sentence: 'Return from sunset reef snorkelling or night fishing to grilled catch on our shaded beachfront timber deck.',
    image: '/images/gazebo-outdoor-deck-8ca325.jpg',
    alt: 'Shaded wooden gazebo and outdoor beachfront dining tables at Batuta',
  },
];

export const GUEST_QUOTES: GuestQuote[] = [
  {
    id: 'laura',
    quote: 'Our room was facing the beach and we could check both Cokes and Chickens from our bed.',
    author: 'Laura Feller · Google Maps (5/5)',
    source: 'Google Maps',
    image: '/images/gazebo-outdoor-deck-8ca325.jpg',
    alt: 'Direct reef and turquoise lagoon view from Batuta beachfront gazebo',
    gutter: 'right-top',
    stageBg: '#0034eb',
  },
  {
    id: 'dawid',
    quote: 'He helped us organize all of the excursions with very reasonable prices. We went for night fishing and the hotel prepared the fish we caught for dinner.',
    author: 'Dawid Mura · Google Maps (5/5)',
    source: 'Google Maps',
    image: '/images/beachfront-gazebo-reef-a2ebb3.jpg',
    alt: 'Fresh tropical fruit and island buffet table served at Batuta Maldives Surf View',
    gutter: 'left-mid',
    stageBg: '#091847',
  },
  {
    id: 'phillippa',
    quote: 'Perfect spot in Thulusdhoo. Watch the waves from your bed. Great location, lovely staff and delicious food.',
    author: 'Phillippa Gray · Google Maps (5/5)',
    source: 'Google Maps',
    image: '/images/palm-lined-terrace-f9f3c1.jpg',
    alt: 'Palm-lined beachfront terrace overlooking the reef channel',
    gutter: 'right-low',
    stageBg: '#0028bd',
  },
];

export const FAQ_ENTRIES: FaqEntry[] = [
  {
    question: 'How fast is the speedboat from Velana Airport?',
    answer: 'Thulusdhoo sits 22 km north of Malé. Pre-arranged shared speedboats take about 25 minutes straight from the airport jetty; the public local ferry takes 90 minutes.',
  },
  {
    question: 'Can I surf Cokes and Chickens without a long charter?',
    answer: 'Yes. Cokes and Baby Cokes break right off the shore outside our patio, and Chickens sits directly across the channel via a short local surf boat arranged at the front desk.',
  },
  {
    question: 'Do you store surfboards safely on site?',
    answer: 'Yes. We keep dedicated surfboard decks right beside the beachfront entrance so you can rinse and rack boards steps from your room.',
  },
  {
    question: 'Why book directly instead of on Booking.com or Agoda?',
    answer: 'Direct WhatsApp or email bookings skip third-party OTA markups, guarantee your Sea View Balcony request early, and bundle your airport speedboat and surf-boat seats in one message.',
  },
  {
    question: 'What meal plans are available at the restaurant?',
    answer: 'Choose Bed & Breakfast (served 07:00 to 10:00, or US$8 per guest), Half Board, or Full Board. The kitchen prepares Halal, Vegetarian, Asian, and International plates plus fresh catch BBQs.',
  },
  {
    question: 'Is Bikini Beach close to the guesthouse?',
    answer: 'Our sun loungers sit directly on the beach out front, and Thulusdhoo Bikini Beach with its beachfront cafés is 100 m away, about a two-minute walk.',
  },
  {
    question: 'What are check-in and check-out times?',
    answer: 'Standard check-in starts at 13:00 and check-out runs until 11:00. Tell Ibrahim your flight arrival time when reserving and we coordinate your speedboat timing around it.',
  },
  {
    question: 'Is alcohol served on Thulusdhoo?',
    answer: 'Thulusdhoo is an inhabited Maldivian island, so alcohol is not sold or permitted ashore. Fresh island coconuts, mocktails, coffee, and smoothies are served daily at our beachfront patio.',
  },
];
