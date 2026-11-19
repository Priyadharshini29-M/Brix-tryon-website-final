export const CATEGORIES = [
  "All",
  "Tailoring",
  "Evening and bridal",
  "Ethnic wear",
  "Casual",
];

const BASE = "/assets/img/examples";
const WOMEN = `${BASE}/women-shopper.png`;
const MEN = `${BASE}/mens-shopper.png`;

const raw = [
  [
    "Bridal Gown",
    "Evening and bridal",
    "M",
    "bridal-gown",
    "brix-try-on-bridal-gown",
    WOMEN,
  ],
  ["Sharara", "Ethnic wear", "L", "sharara", "brix-try-on-sharara", WOMEN],
  [
    "Casual Wear",
    "Casual",
    "M",
    "casual-wear",
    "brix-try-on-casual-wear",
    WOMEN,
  ],
  [
    "Sports Wear",
    "Casual",
    "S",
    "sports-wear",
    "brix-try-on-sports-wear",
    WOMEN,
  ],
  ["Kurta Set", "Ethnic wear", "S", "kurta-set", "brix-tryon-kurta-set", WOMEN],

  ["Suit", "Tailoring", "M", "suit", "brix-tryon-suit", MEN],
  ["Sherwani", "Ethnic wear", "L", "sherwani", "brix-tryon-sherwani", MEN],
  ["Veshti", "Ethnic wear", "M", "veshti", "brix-tryon-veshti", MEN],
  [
    "Men's Casual Wear",
    "Casual",
    "L",
    "casualwear",
    "brix-tryon-casualwear",
    MEN,
  ],
  [
    "Men's Sports Wear",
    "Casual",
    "M",
    "sportswear",
    "brix-tryon-sportswear",
    MEN,
  ],
];

export const examples = raw.map(
  ([title, category, size, garment, tryon, shopper]) => ({
    slug: garment,
    title,
    category,
    size,
    garment: `${BASE}/${garment}.png`,
    looks: [{ shopper, tryon: `${BASE}/${tryon}.png` }],
  }),
);
