import { asset } from "@/lib/asset";
// Content for the LAIVA San José prototype.
// Hotel facts (rooms, hours, phones, address, reviews) come from laivasanjose.betasman.com.
// Botanical notes describe the real plants each room is named after.

export const BOOK_URL = "https://laivasanjose.betasman.com/book";

export const HOTEL = {
  name: "LAIVA San José",
  address: "Calle Manuel Doblado 10, Centro, 23400 San José del Cabo, B.C.S.",
  maps: "https://maps.app.goo.gl/JdnosAzVDLAHJwhy5",
  email: "laivasanjose@betasman.com",
  concierge: { label: "+52 624 689 0258", tel: "+526246890258", wa: "https://wa.me/526246890258?text=Hi%21%20I%20have%20a%20question%20for%20the%20concierge." },
  reservations: { label: "+52 55 7415 0512", tel: "+525574150512", wa: "https://wa.me/525574150512?text=Hi%21%20I%27d%20like%20to%20make%20a%20reservation." },
  instagram: { handle: "@laiva.sanjose", url: "https://www.instagram.com/laiva.sanjose/" },
  legal:
    "LAIVA San José is operated by Be Tasman, S.A.P.I. de C.V. · RFC: MPM200729TB5 · Calle Manuel Doblado 10, Centro, 23400 San José del Cabo, B.C.S., México",
};

export type Room = {
  slug: string;
  name: string;
  kind: "Suite" | "Room";
  plant: string;
  latin: string;
  guests: number;
  bedrooms: number;
  bathrooms: number;
  images: string[];
  ill: string;
  line: string;
  story: string;
};

const R = (p: string) => asset(`/media/rooms/${p}.avif`);

export const ROOMS: Room[] = [
  {
    slug: "palma-azul-suite",
    name: "Palma Azul",
    kind: "Suite",
    plant: "Blue fan palm",
    latin: "Brahea armata",
    guests: 2,
    bedrooms: 1,
    bathrooms: 1,
    images: [R("palma-1")],
    ill: asset("/media/ill/palm.webp"),
    line: "Silver-blue calm, borrowed from the canyon palms.",
    story:
      "The blue fan palm grows wild in the canyons and oases of Baja California, its silvery fronds catching the light like water. The suite takes its cue from that stillness: soft plaster, filtered light and a slower pulse.",
  },
  {
    slug: "pitahaya-room",
    name: "Pitahaya",
    kind: "Room",
    plant: "Organ pipe cactus",
    latin: "Stenocereus thurberi",
    guests: 2,
    bedrooms: 1,
    bathrooms: 1,
    images: [R("pitahaya-1"), R("pitahaya-2"), R("pitahaya-3")],
    ill: asset("/media/ill/biznaga-2.webp"),
    line: "Sweet fruit of the desert summer.",
    story:
      "The organ pipe cactus raises its arms across the Sonoran desert and ripens a sweet red fruit, the pitahaya, at the height of summer. A room with the same quiet generosity: warm walls, clean lines and nothing out of place.",
  },
  {
    slug: "biznaga-room",
    name: "Biznaga",
    kind: "Room",
    plant: "Barrel cactus",
    latin: "Ferocactus",
    guests: 2,
    bedrooms: 1,
    bathrooms: 1,
    images: [R("biznaga-1"), R("biznaga-2")],
    ill: asset("/media/ill/biznaga.webp"),
    line: "Round, patient, crowned after the rain.",
    story:
      "The barrel cactus is the desert’s patient one: round, compact, crowned with flowers after the rains. Its namesake room is an essay in proportion and rest, wrapped in the hotel’s signature rose plaster.",
  },
  {
    slug: "olivo-suite",
    name: "Olivo",
    kind: "Suite",
    plant: "Olive tree",
    latin: "Olea europaea",
    guests: 4,
    bedrooms: 1,
    bathrooms: 1,
    images: [R("olivo-1")],
    ill: asset("/media/ill/shrub.webp"),
    line: "A tree that arrived with the missions.",
    story:
      "Olive trees reached Baja California with the Jesuit missions of the eighteenth century, the same era that founded San José del Cabo. Our largest suite welcomes up to four guests beneath the same sense of shelter.",
  },
  {
    slug: "damiana-room",
    name: "Damiana",
    kind: "Room",
    plant: "Damiana",
    latin: "Turnera diffusa",
    guests: 2,
    bedrooms: 1,
    bathrooms: 1,
    images: [R("damiana-1"), R("damiana-2"), R("damiana-3"), R("damiana-4")],
    ill: asset("/media/ill/shrub.webp"),
    line: "The fragrant herb of Baja California Sur.",
    story:
      "A small aromatic shrub native to Baja California Sur, damiana has been steeped for generations into teas and into the region’s own liqueur. The room is equally intimate: a scented pause behind thick pink walls.",
  },
  {
    slug: "mezquite-room",
    name: "Mezquite",
    kind: "Room",
    plant: "Mesquite",
    latin: "Prosopis",
    guests: 2,
    bedrooms: 1,
    bathrooms: 1,
    images: [R("mezquite-1")],
    ill: asset("/media/ill/agave.webp"),
    line: "Deep roots, warm wood, desert resilience.",
    story:
      "Mesquite sends its roots deep in search of water and gives the desert its fragrant, slow-burning wood. A grounded room of natural textures, made for unhurried mornings in the historic centre.",
  },
  {
    slug: "cardon-suite",
    name: "Cardón",
    kind: "Suite",
    plant: "Cardón cactus",
    latin: "Pachycereus pringlei",
    guests: 2,
    bedrooms: 1,
    bathrooms: 1,
    images: [R("cardon-1"), R("cardon-2")],
    ill: asset("/media/ill/cardon.webp"),
    line: "Named after the tallest cactus on Earth.",
    story:
      "The cardón is the tallest cactus on Earth, rising more than fifteen metres over the Baja desert and living for centuries. Its suite answers with height and light, opening onto a private balcony above the street.",
  },
  {
    slug: "torote-suite",
    name: "Torote",
    kind: "Suite",
    plant: "Elephant tree",
    latin: "Bursera microphylla",
    guests: 2,
    bedrooms: 1,
    bathrooms: 1,
    images: [R("torote-1"), R("torote-2"), R("torote-3"), R("torote-4")],
    ill: asset("/media/ill/palm.webp"),
    line: "A fragrant trunk that keeps the water.",
    story:
      "The torote stores water in its swollen trunk and bleeds a fragrant resin long burned as incense. Its suite opens to the sky through a balcony framed in rose plaster, a private piece of the building’s geometry.",
  },
  {
    slug: "agave-room",
    name: "Agave",
    kind: "Room",
    plant: "Agave",
    latin: "Agave",
    guests: 2,
    bedrooms: 1,
    bathrooms: 1,
    images: [R("agave-1")],
    ill: asset("/media/ill/agave.webp"),
    line: "Decades of patience, one extraordinary bloom.",
    story:
      "An agave can grow for decades before it flowers once, sending up a single towering stalk. The room honours that patience with a calm palette, soft linen and light that changes slowly through the day.",
  },
];

export const AMENITIES = [
  {
    key: "pool",
    title: "Rooftop pool",
    text: "A long blue line above the rooftops, with loungers, desert grasses and San José city views.",
    image: asset("/media/roof/pool-sun.avif"),
    icon: "pool",
  },
  {
    key: "restaurants",
    title: "Restaurants",
    text: "Signature Baja cuisine at Mestizal and author-driven mixology at Ceniza.",
    image: asset("/media/dining/grilled.avif"),
    icon: "plate",
  },
  {
    key: "coffee",
    title: "Coffee bar",
    text: "Coffee and cacao brews at Laiva Café, crafted to enjoy in or take with you.",
    image: asset("/media/ig/ig-4.avif"),
    icon: "cup",
  },
  {
    key: "roof",
    title: "Rooftop bar",
    text: "Crafted cocktails and the best sundown views in downtown San José.",
    image: asset("/media/roof/bar-night.avif"),
    icon: "glass",
  },
  {
    key: "patio",
    title: "Central patio",
    text: "The heart of the hotel: coffee or a cocktail in the shade of pink walls and open sky.",
    image: asset("/media/arch/dsc-patio.avif"),
    icon: "patio",
  },
  {
    key: "shop",
    title: "Boutique shop",
    text: "LAIVA merch: bold, fresh and exclusive. Take a piece of the house home.",
    image: asset("/media/arch/dsc-lounge.avif"),
    icon: "bag",
  },
] as const;

export const VENUES = [
  {
    key: "mestizal",
    name: "Mestizal",
    type: "Restaurant",
    tagline: "Evolución gastronómica del sur de Baja",
    taglineLang: "es",
    text: "Mestizal celebrates the fusion of Mexico’s culinary roots and boundless creativity. Signature Baja cuisine with a contemporary hand.",
    hours: [["Daily", "1 PM to 10 PM"]],
    logo: asset("/media/logos/mestizal-w.webp"),
    images: [asset("/media/dining/grilled.avif"), asset("/media/dining/quail.avif")],
  },
  {
    key: "ceniza",
    name: "Ceniza",
    type: "Bar",
    tagline: "Esencia líquida del sur de Baja",
    taglineLang: "es",
    text: "A curated bar that brings the art of the unexpected to every drink: author-driven mixology with the soul of a speakeasy.",
    hours: [["Daily", "1 PM to 10 PM"]],
    logo: asset("/media/logos/ceniza-w.webp"),
    images: [asset("/media/dining/cocktail.avif"), asset("/media/roof/dining-night.avif")],
  },
  {
    key: "roof",
    name: "Laiva Roof",
    type: "Rooftop bar",
    tagline: "Sundown sips & skyline views",
    taglineLang: "en",
    text: "Our rooftop terrace bar raises the bar on sundown sips, with the Mission’s bell towers on one side and the sierra on the other.",
    hours: [
      ["Sun to Wed", "10 AM to 8 PM"],
      ["Thu to Sat", "10 AM to 9 PM"],
    ],
    logo: asset("/media/logos/roof-w.webp"),
    images: [asset("/media/roof/bar-day.avif"), asset("/media/life/drinks-mission.avif")],
  },
  {
    key: "cafe",
    name: "Laiva Café",
    type: "Coffee bar",
    tagline: "Fresh beans, meaningful conversations",
    taglineLang: "en",
    text: "Wake up with us at Laiva Café, where fresh beans meet meaningful conversations and the day starts slowly, in the patio.",
    hours: [["Daily", "8 AM to 8 PM"]],
    logo: asset("/media/logos/cafe-w.webp"),
    images: [asset("/media/ig/ig-4.avif"), asset("/media/arch/dsc-chairs.avif")],
  },
] as const;

export const EXPERIENCES = [
  {
    key: "seafari",
    title: "Seafari",
    text: "Panga in, panga out. Join us for a sea safari through the marine zoo of the world.",
    image: asset("/media/exp/mantas.avif"),
    tag: "Sea of Cortez",
  },
  {
    key: "surf",
    title: "Surf lessons",
    text: "Smooth, fast and unlike anything else. Catch the perfect ride with top-tier rentals and lessons.",
    image: asset("/media/exp/surf.avif"),
    tag: "Pacific swell",
  },
  {
    key: "hike",
    title: "Hike & explore",
    text: "Walk with a biologist or wander on your own through the mountains, the cardón forest or along the water.",
    image: asset("/media/exp/hike.avif"),
    tag: "Sierra & desert",
  },
  {
    key: "apnea",
    title: "Apnea & spearfishing",
    text: "Baja depths and the silent art of freediving, where lungs and ocean merge.",
    image: asset("/media/exp/apnea.avif"),
    tag: "Below the surface",
  },
  {
    key: "art",
    title: "Art gallery tours",
    text: "Wander the historic Art District just steps from Laiva: local galleries, resident artists, contemporary Mexican art.",
    image: asset("/media/exp/art.webp"),
    tag: "Steps away",
  },
  {
    key: "bike",
    title: "Mountain bike",
    text: "Discover San José on two wheels, on e-bikes or classic bikes, on your own or with a local expert.",
    image: asset("/media/exp/bike.avif"),
    tag: "Two wheels",
  },
] as const;

export const MORE_EXPERIENCES = [
  "Kite surfing",
  "Foil",
  "Stand-up paddle",
  "Scuba diving",
  "Fishing",
  "Padel",
];

export const EVENTS = [
  {
    key: "weddings",
    title: "Weddings",
    text: "Intimate celebrations framed by rose plaster, desert gardens and open sky, with signature cuisine, custom cocktails, décor, music and full coordination.",
    image: asset("/media/arch/patio-chairs.avif"),
  },
  {
    key: "groups",
    title: "Groups",
    text: "Share the house with your favourite people. Tailored experiences for groups that want more than just a stay.",
    image: asset("/media/roof/terrace.avif"),
  },
  {
    key: "retreats",
    title: "Retreats",
    text: "Slow down and reconnect where architecture and nature lead, for wellness, creative escapes and mindful gatherings.",
    image: asset("/media/arch/stairs-pots.avif"),
  },
  {
    key: "corporate",
    title: "Corporate & expos",
    text: "Inspire your team with the energy of Baja. We handle the details so you can focus on ideas, connection and growth.",
    image: asset("/media/roof/dining-118.avif"),
  },
] as const;

export const REVIEWS = [
  {
    name: "Ilan V. Cohen",
    text: "The design, the quality, the sheets, the beds… pure bliss. Every detail makes you feel special, and the whole place is insanely photogenic.",
    lang: "en",
  },
  {
    name: "Monica Suleski",
    text: "Just walking in there makes me feel so much happier than I already am. I highly recommend it. The energy of the hotel…",
    lang: "en",
  },
  {
    name: "Vahid Kazempour",
    text: "The staff were incredibly friendly and helpful, and the rooftop pool was amazing.",
    lang: "en",
  },
  {
    name: "Fernanda Rodríguez",
    text: "Me encantó la ubicación, instalaciones y un servicio 10/10 por parte de todo el staff.",
    lang: "es",
  },
  {
    name: "Jenia Titov",
    text: "Great location! Incredible experiences. I stayed there three nights, highly recommended.",
    lang: "en",
  },
  {
    name: "Miguel Giralt",
    text: "¡Tuve una muy buena experiencia! Todo muy limpio y un súper servicio. ¡Lo recomiendo!",
    lang: "es",
  },
] as const;

export const COLLECTION = [
  {
    key: "santaCasa",
    name: "Santa Casa",
    place: "Roma Norte, Mexico City",
    text: "A 1930s duchess mansion turned boutique hotel in the best of Roma Norte.",
    image: asset("/media/collection/santa-casa.avif"),
    url: "https://santacasa.betasman.com/",
  },
  {
    key: "caliza",
    name: "Caliza Roma",
    place: "Roma Norte, Mexico City",
    text: "A symbol of originality and luxury in the heart of Roma Norte.",
    image: asset("/media/collection/caliza.jpg"),
    url: "https://caliza.betasman.com/",
  },
  {
    key: "casaTasman",
    name: "Casa Tasman",
    place: "Condesa, Mexico City",
    text: "Local living, curated adventures and a vibrant community of explorers.",
    image: asset("/media/collection/casa-tasman.jpg"),
    url: "https://casa.betasman.com/",
  },
  {
    key: "amina",
    name: "Ámina Wind Resort",
    place: "La Ventana, Baja California Sur",
    text: "Three-bedroom villas on Bahía Turquesa, between relaxation and adventure.",
    image: asset("/media/collection/amina.jpg"),
    url: "https://amina.betasman.com/",
  },
  {
    key: "talavera",
    name: "Casa Talavera",
    place: "Roma Norte, Mexico City",
    text: "Vibrant Talavera design meets the best of Roma Norte.",
    image: asset("/media/collection/talavera.avif"),
    url: "https://talavera.betasman.com/",
  },
  {
    key: "casaSal",
    name: "Casa Sal",
    place: "Puerto Escondido, Oaxaca",
    text: "Where the Pacific meets the red earth of Oaxaca.",
    image: asset("/media/collection/casa-sal.jpg"),
    url: "https://casasal.betasman.com/",
  },
] as const;

export const JOURNAL = [
  {
    title: "Cabo Pulmo: snorkeling near San José del Cabo",
    text: "A day trip to one of the world’s most successful marine reserves.",
    image: asset("/media/journal/cabo-pulmo.jpg"),
    url: "https://laivasanjose.betasman.com/cabo-pulmo-snorkeling-diving-san-jose-del-cabo",
    tag: "Ocean",
  },
  {
    title: "Humpback whale season in San José del Cabo",
    text: "When and where to see humpback whales, from December to April.",
    image: asset("/media/journal/whales.webp"),
    url: "https://laivasanjose.betasman.com/humpback-whale-season-san-jose-del-cabo",
    tag: "Season",
  },
] as const;

export const IG = [1, 2, 3, 4, 5, 6, 7].map((n) => asset(`/media/ig/ig-${n}.avif`));

export const NAV = [
  { label: "Rooms", href: "/#rooms", image: asset("/media/rooms/torote-1.avif") },
  { label: "Dining", href: "/#dining", image: asset("/media/roof/bar-night.avif") },
  { label: "Experiences", href: "/#experiences", image: asset("/media/exp/mantas.avif") },
  { label: "Art Walk", href: "/#art-walk", image: asset("/media/exp/art.webp") },
  { label: "Events", href: "/#events", image: asset("/media/arch/dsc-patio.avif") },
  { label: "Collection", href: "/#collection", image: asset("/media/collection/santa-casa.avif") },
  { label: "Journal", href: "/#journal", image: asset("/media/journal/whales.webp") },
];


export function getRoom(slug: string) {
  const index = ROOMS.findIndex((r) => r.slug === slug);
  return { room: ROOMS[Math.max(index, 0)], index: Math.max(index, 0) };
}
