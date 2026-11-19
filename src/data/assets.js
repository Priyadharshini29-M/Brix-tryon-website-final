const BASE = "/assets/img";
export const img = (path) => `${BASE}/${path}`;

const EX = `${BASE}/examples`;

export const shopperPhoto = `${EX}/women-shopper.png`;
export const shopperPhotoHis = `${EX}/mens-shopper.png`;

export const garmentsHis = [
  {
    id: "suit",
    name: "Suit",
    garment: `${EX}/suit.png`,
    tryon: `${EX}/brix-tryon-suit.png`,
  },
  {
    id: "sherwani",
    name: "Sherwani",
    garment: `${EX}/sherwani.png`,
    tryon: `${EX}/brix-tryon-sherwani.png`,
  },
  {
    id: "veshti",
    name: "Veshti",
    garment: `${EX}/veshti.png`,
    tryon: `${EX}/brix-tryon-veshti.png`,
  },
  {
    id: "casual-his",
    name: "Casual wear",
    garment: `${EX}/casualwear.png`,
    tryon: `${EX}/brix-tryon-casualwear.png`,
  },
  {
    id: "sports-his",
    name: "Sports wear",
    garment: `${EX}/sportswear.png`,
    tryon: `${EX}/brix-tryon-sportswear.png`,
  },
];

export const garments = [
  {
    id: "bridal",
    name: "Bridal gown",
    garment: `${EX}/bridal-gown.png`,
    tryon: `${EX}/brix-try-on-bridal-gown.png`,
  },
  {
    id: "kurta",
    name: "Kurta set",
    garment: `${EX}/kurta-set.png`,
    tryon: `${EX}/brix-tryon-kurta-set.png`,
  },
  {
    id: "sharara",
    name: "Sharara set",
    garment: `${EX}/sharara.png`,
    tryon: `${EX}/brix-try-on-sharara.png`,
  },
  {
    id: "casual",
    name: "Casual wear",
    garment: `${EX}/casual-wear.png`,
    tryon: `${EX}/brix-try-on-casual-wear.png`,
  },
  {
    id: "sports",
    name: "Sports wear",
    garment: `${EX}/sports-wear.png`,
    tryon: `${EX}/brix-try-on-sports-wear.png`,
  },
];
export const categories = [
  ["Dresses", img("uploads/floral-tryon-3.jpg")],
  ["Ethnic", img("uploads/sharara-tryon-3c.jpg")],
  ["Sarees", img("uploads/saree-tryon-3e.jpg")],
  ["Bridal", img("uploads/bridal-tryon-3c.jpg")],
  ["Designer", img("uploads/corset-tryon-3c.jpg")],
  ["Workwear", img("uploads/suit-tryon-3c.jpg")],
  ["Activewear", img("uploads/active-tryon-3c.jpg")],
  ["Outerwear", img("uploads/his-trench-tryon-1.jpg")],
  ["Menswear", img("uploads/his-pinstripe-tryon-1.jpg")],
  ["Denim", img("uploads/jeans-tryon-3c.jpg")],
];

export const brands = [
  ["Bachrach", "38f376e24cb7"],
  ["Ultimate Leather", "6ae6d378f2ea"],
  ["Statement Suits", "6426ed909bd2"],
  ["TBFO", "97fc6aee4015"],
  ["Wear Bloom", "51f8f319982c"],
  ["Miiu", "ffae2f4f9aa5"],
  ["Belair", "99e05e3f8752"],
  ["MABA", "1e81f8d3bd0b"],
  ["Fubela", "a99ea859847c"],
  ["UTKilts", "d5ccb773c187"],
  ["La Peony Clothing", "753324302f79"],
  ["Black Maple Trading Co.", "acf19e111951"],
  ["Sutraniyaa", "8f5e2e959954"],
  ["Haya & Kalos", "d7bb0463915c"],
  ["Tvahra", "99c36eb71f86"],
  ["More o’ Less", "3752ddad3992"],
  ["Odd One Out", "99ab966ce513"],
  ["Njori", "fdb6f81ad9a8"],
  ["Slavi", "b3a012d27d86"],
  ["Anabia Fatima", "3e7ae724efea"],
  ["Vivah Sansar Sarees", "b6639328b961"],
].map(([name, hash]) => ({ name, logo: img(`brands/auto/${hash}.png`) }));

export const media = {
  videoLook: img("motion/v1.gif"),
  videoSize: img("motion/v2.gif"),
  storeTryon: img("examples/brix-tryon-kurta-set.png"),
  experienceCenter: img("uploads/try-on pic.png"),
  dashboard: img("brix-tryon-dashboard.png"),
};
