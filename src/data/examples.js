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
    "Crop Top & Jeans",
    "Casual",
    "M",
    "crop-top",
    "brix-try-on-crop-top",
    WOMEN,
  ],

  [
    "Party Wear",
    "Evening and bridal",
    "M",
    "partywear",
    "brix-try-on-partywear",
    WOMEN,
  ],
  ["Jumpsuit", "Casual", "M", "jumpsuit", "brix-try-on-jumpsuit", WOMEN],
  ["Pleated Skirt", "Casual", "S", "skirt", "brix-try-on-skirt", WOMEN],

  ["Sharara", "Ethnic wear", "L", "sharara", "brix-try-on-sharara", WOMEN],
  [
    "Bridal Gown",
    "Evening and bridal",
    "M",
    "bridal-gown",
    "brix-try-on-bridal-gown",
    WOMEN,
  ],
  ["Kurta Set", "Ethnic wear", "S", "kurta-set", "brix-tryon-kurta-set", WOMEN],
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
  ["Cargo Pants", "Casual", "L", "cargo-pants", "brix-try-on-cargo-pants", MEN],
  ["Hoodie", "Casual", "L", "hoodie", "brix-try-on-hoodie", MEN],
  ["Baggy Jeans", "Casual", "L", "baggy-jeans", "brix-try-on-baggy-jeans", MEN],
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
