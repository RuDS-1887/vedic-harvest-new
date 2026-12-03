/**
 * The catalogue.  This is the ONLY place product data lives.
 *
 * HANDOVER NOTE -------------------------------------------------------------
 * When a real backend arrives (Shopify, Medusa, a DB), keep this shape and
 * change `getProducts()` / `getProduct()` in `commerce.ts` to fetch it.
 * No component reads this file directly; they all go through commerce.ts.
 * ---------------------------------------------------------------------------
 */

export type Variant = {
  id: string;
  /** Human label, e.g. "1 kg" */
  size: string;
  /** Selling price in paise-free rupees. */
  price: number;
  /** Printed MRP, when it differs from the selling price. */
  mrp?: number;
  inStock: boolean;
};

export type SpecRow = { label: string; value: string };

export type Product = {
  slug: string;
  name: string;
  /** Short line under the name, as printed on the label. */
  subtitle: string;
  devanagari: string;
  /** One sentence. Used on cards and in search results. */
  summary: string;
  /** The persuasive body, 2–3 short paragraphs. */
  story: string[];
  image: string;
  imageSmall: string;
  alt: string;
  variants: Variant[];
  /** Short claim chips taken verbatim from the label. */
  claims: string[];
  /** The dotted-leader spec table. Facts only. */
  specs: SpecRow[];
  /** Why it matters — the education block. */
  why: { heading: string; body: string }[];
  care: string[];
};

export const products: Product[] = [
  {
    slug: "a2-gir-cow-ghee",
    name: "A2 Desi Cow Ghee",
    subtitle: "Bilona churned from Gir cow milk",
    devanagari: "देसी गाय का घी",
    summary:
      "Hand-churned in small batches from Gir cow milk.",
    story: [
      "Most ghee sold in India is made by spinning cream in a separator and boiling it. It is faster, it is cheaper, and it is not what your grandmother made.",
      "Ours is bilona. The milk is set to curd, the curd is churned to butter, and only then is the butter simmered to ghee. It takes roughly thirty litres of milk to fill one jar, and it takes most of a day.",
      "The cows are Gir, a native Indian breed whose milk carries the A2 beta-casein protein. We keep the herd small because the method does not scale politely.",
    ],
    image: "/products/ghee.webp",
    imageSmall: "/products/ghee-sm.webp",
    alt: "A jar of Vedic Harvest A2 Desi Cow Ghee beside a brass bowl",
    variants: [{ id: "ghee-1kg", size: "1 kg", price: 1800, inStock: true }],
    claims: ["Bilona churned", "A2 Gir cow", "No additives", "Small batch"],
    specs: [
      { label: "Breed", value: "Gir (indigenous)" },
      { label: "Method", value: "Bilona, curd churned" },
      { label: "Milk per jar", value: "≈ 30 litres" },
      { label: "Additives", value: "None" },
      { label: "Preservatives", value: "None" },
      { label: "Origin", value: "Narsanda, Gujarat" },
      { label: "FSSAI licence", value: "20726012000426" },
    ],
    why: [
      {
        heading: "Why the breed matters",
        body: "Gir cattle are native to Gujarat and produce milk containing A2 beta-casein rather than the A1 variant common in crossbred herds. Many people who find ordinary dairy heavy report that A2 sits easier. The breed is also slower and lower-yielding, which is precisely why most dairies moved away from it.",
      },
      {
        heading: "Why bilona, not a separator",
        body: "A separator pulls cream off raw milk and that cream is boiled into ghee. Bilona sets the whole milk into curd first, churns the curd into butter, and simmers that. The curd stage is the difference. It is the reason bilona ghee carries a grain, an aroma and a nuttiness that separator ghee does not.",
      },
      {
        heading: "How to read a jar",
        body: "Real ghee sets grainy and uneven in a cool kitchen, not smooth like a commercial spread. It turns clear and golden when warmed. The smell should reach you before the jar does. If a ghee is uniformly pale and smells of nothing, it was not made this way.",
      },
    ],
    care: [
      "Store in a cool, dry place. No refrigeration needed.",
      "Use a dry spoon. Water is the only thing that will spoil it.",
      "Graininess is correct. It is the sign of a slow set.",
    ],
  },
  {
    slug: "tulsi-honey",
    name: "100% Pure Tulsi Honey",
    subtitle: "Raw · Natural · Lab tested",
    devanagari: "तुलसी शहद",
    summary:
      "Raw tulsi honey, strained only.",
    story: [
      "In 2020 a national study found that most of the honey on Indian shelves had been cut with sugar syrup, and that it passed the standard tests anyway. The industry has not fully recovered its name, and it should not have.",
      "Ours is raw. It is strained, never heated, never blended with syrup, and never thinned. What goes in the jar is what came out of the comb.",
      "Tulsi honey is darker and more resinous than acacia or litchi honey, with a faint herbal bitterness at the finish. If you are used to supermarket honey, the first spoon will surprise you.",
    ],
    image: "/products/honey.webp",
    imageSmall: "/products/honey-sm.webp",
    alt: "A jar of Vedic Harvest Tulsi Honey with honeycomb and a wooden dipper",
    variants: [
      { id: "honey-400g", size: "400 g", price: 300, mrp: 400, inStock: true },
      { id: "honey-1kg", size: "1 kg", price: 700, inStock: true },
    ],
    claims: ["Lab tested", "No added sugar", "Raw & unprocessed", "Nutrient rich"],
    specs: [
      { label: "Source", value: "Tulsi" },
      { label: "Processing", value: "Raw, strained only" },
      { label: "Added sugar", value: "None" },
      { label: "Energy", value: "329 kcal / 100 g" },
      { label: "Protein", value: "0.3 g / 100 g" },
      { label: "Carbohydrates", value: "82 g / 100 g" },
      { label: "Best before", value: "18 months" },
      { label: "FSSAI licence", value: "20726012000426" },
    ],
    why: [
      {
        heading: "Why raw honey behaves differently",
        body: "Commercial honey is heated so it pours clear and stays liquid on a shelf for years. Heating costs it the enzymes and the aroma. Raw honey is thicker, cloudier and alive, and it will eventually crystallise. That is not a fault. It is the test.",
      },
      {
        heading: "Why crystallisation is the proof",
        body: "Pure honey granulates over time because glucose comes out of solution. Syrup-adulterated honey often does not. If your honey has sat liquid and glassy for two years, ask what is in it. To reverse ours, stand the jar in warm water. Never boil it.",
      },
      {
        heading: "Why tulsi",
        body: "Bees foraging tulsi produce a honey with a darker colour, a herbal note and a resinous finish. It is the variety most asked for in Ayurvedic use and the one most often imitated, which is why ours carries a lab report rather than an adjective.",
      },
    ],
    care: [
      "Store in a cool, dry place. Do not refrigerate.",
      "Crystallisation is natural. Warm the jar in water to loosen it.",
      "Not suitable for infants under one year.",
    ],
  },
];

export type Bundle = {
  id: string;
  name: string;
  devanagari: string;
  items: string[];
  price: number;
  saving: number;
  note: string;
};

export const bundles: Bundle[] = [
  {
    id: "combo-ghee-honey-400",
    name: "The Everyday Pair",
    devanagari: "नित्य संग्रह",
    items: ["Ghee 1 kg", "Honey 400 g"],
    price: 2000,
    saving: 100,
    note: "A month of cooking and a month of mornings.",
  },
  {
    id: "combo-ghee-honey-1kg",
    name: "The Full Pantry",
    devanagari: "पूर्ण भंडार",
    items: ["Ghee 1 kg", "Honey 1 kg"],
    price: 2400,
    saving: 100,
    note: "For a household that goes through both.",
  },
];

/**
 * "demo" renders the sample feedback below with a visible "Sample feedback"
 * label so it is never mistaken for real customer reviews. Switch to "live"
 * only once `reviews` holds genuine, consented customer feedback.
 */
export const REVIEWS_MODE: "demo" | "live" = "demo";

export type Review = {
  name: string;
  place: string;
  /** 1–5. */
  rating: number;
  body: string;
  product: "Ghee" | "Honey" | "Both";
};

/**
 * DEMO seed only. These are illustrative, not real customer reviews. They
 * exist so the marquee can be designed and judged with realistic content
 * while REVIEWS_MODE === "demo" shows a "Sample feedback" label. Replace the
 * whole array with genuine, consented reviews and set REVIEWS_MODE to "live".
 */
export const reviews: Review[] = [
  {
    name: "Hiral Patel",
    place: "Nadiad",
    rating: 5,
    body: "The ghee set grainy in the jar, exactly like my grandmother's. You can smell it the moment the lid comes off. This is the real bilona thing.",
    product: "Ghee",
  },
  {
    name: "Mitesh Desai",
    place: "Anand",
    rating: 5,
    body: "The honey crystallised in the cold and I almost sent it back, then learnt that is how raw honey behaves. Warmed the jar in water and it was perfect. Lovely tulsi finish.",
    product: "Honey",
  },
  {
    name: "Ananya Shah",
    place: "V. V. Nagar",
    rating: 5,
    body: "I asked for the lab report before ordering and they actually sent it across. That settled it for me. Both jars are honest, no excuses.",
    product: "Both",
  },
  {
    name: "Rajesh Trivedi",
    place: "Vadodara",
    rating: 4,
    body: "Paid cash on delivery, no fuss at all. The ghee is darker and far nuttier than the tin I used to buy from the shop.",
    product: "Ghee",
  },
  {
    name: "Nisha Mehta",
    place: "Nadiad",
    rating: 5,
    body: "Delivered to my door in Nadiad the very next day. The honey is thick and raw, not the thin syrup that passes for honey in the market.",
    product: "Honey",
  },
  {
    name: "Kavan Joshi",
    place: "Anand",
    rating: 5,
    body: "One spoon into hot dal and the whole kitchen smelled of it. The grain in the ghee is the proof that it was churned the slow way.",
    product: "Ghee",
  },
  {
    name: "Foram Patel",
    place: "V. V. Nagar",
    rating: 5,
    body: "Ordered both on COD and they reached me locally within two days. The honey lab report was tucked into the box as well. Very reassuring.",
    product: "Both",
  },
  {
    name: "Snehal Rana",
    place: "Vadodara",
    rating: 4,
    body: "After a month the honey turned solid and grainy. I stood the jar in warm water and it loosened right up. Good raw honey is supposed to do this.",
    product: "Honey",
  },
];

export const DELIVERY_CITIES = ["Nadiad", "Anand", "V. V. Nagar", "Vadodara"];

export const BUSINESS = {
  legalName: "Vedic Harvest (OPC) Private Limited",
  address: "Narsanda, Gujarat 387345",
  country: "India",
  fssai: "20726012000426",
  phone: "+91 99094 60531",
  phoneHref: "+919909460531",
  altPhone: "+91 84880 66427",
  altPhoneHref: "+918488066427",
  email: "support@vedicharvest.in",
  tagline: "Rooted in Purity, Made for Wellness",
  /** Shown in the footer. Bump each January. */
  copyrightYear: 2026,
} as const;
