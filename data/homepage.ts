import { Feature, HeroSlide, PromoBanner } from "@/types";

export const heroSlides: HeroSlide[] = [
  {
    id: "1",
    image: "/hero/hero-1.jpg",
    headline: "Built around the way you live.",
    description:
      "Home objects, outdoor living, and everyday essentials — designed with desert light, natural materials, and a quieter kind of utility.",
    ctaText: "Shop the Collection",
    ctaLink: "/shop",
    secondaryCtaText: "Shop Home",
    secondaryCtaLink: "/categories/home",
  },
];

export const features: Feature[] = [
  {
    id: "1",
    icon: "truck",
    title: "Thoughtful Shipping",
    description: "Complimentary shipping on orders over $75. Arrives in 3–5 business days.",
  },
  {
    id: "2",
    icon: "shield",
    title: "Secure Checkout",
    description: "A straightforward demo checkout with encrypted-style payment fields.",
  },
  {
    id: "3",
    icon: "rotate",
    title: "Easy Returns",
    description: "30-day returns on most items, unused and in original packaging.",
  },
  {
    id: "4",
    icon: "headphones",
    title: "Direct Support",
    description: "Questions about an order or a product? Write to us by email.",
  },
  {
    id: "5",
    icon: "star",
    title: "Considered Selection",
    description: "Every piece is chosen for usefulness, material, and how it lives in a room.",
  },
];

export const dealsEndTime = new Date(Date.now() + 1000 * 60 * 60 * 18).toISOString();

export const homepageDealsSlugs = [
  "terracotta-floor-lamp",
  "desert-weave-throw",
  "stovetop-tea-kettle",
  "canvas-patio-hammock",
  "leather-holdall",
  "sunlit-sunglasses",
] as const;

export const homepageBestsellerSlugs = [
  "stoneware-everyday-mug",
  "desert-weave-throw",
  "canvas-weekender",
  "studio-yoga-mat",
  "slim-leather-wallet",
  "portable-room-speaker",
  "trail-insulated-bottle",
  "stone-washed-towel-set",
] as const;

export const homepageFeaturedSlugs = [
  "terracotta-floor-lamp",
  "low-oak-side-table",
  "walnut-cutting-board",
  "canvas-weekender",
  "utility-overshirt",
  "warm-resin-candle",
  "everyday-cast-iron-skillet",
  "everyday-daypack",
  "adjustable-desk-light",
  "curated-gift-box",
] as const;

export const homepageNewArrivalSlugs = [
  "horizon-line-print",
  "floating-oak-shelf",
  "ceramic-teapot",
  "field-messenger-bag",
  "soft-felt-hat",
  "soft-crewneck-sweatshirt",
  "desk-weekly-planner",
  "reed-home-diffuser",
] as const;

export const lhagEditSlugs = [
  "clay-vessel-vase",
  "stoneware-everyday-mug",
  "weekend-picnic-blanket",
  "everyday-crossbody",
  "clothbound-notebook",
  "warm-resin-candle",
] as const;

export const desertHomeSlugs = [
  "terracotta-floor-lamp",
  "desert-weave-throw",
  "floating-oak-shelf",
  "adobe-planter",
  "quiet-wall-clock",
  "decorative-serving-tray",
] as const;

export const outdoorWeekendSlugs = [
  "weekend-picnic-blanket",
  "canvas-patio-hammock",
  "evening-patio-lantern",
  "woven-picnic-basket",
  "trail-insulated-bottle",
  "open-country-binoculars",
] as const;

export const travelEverydaySlugs = [
  "canvas-weekender",
  "everyday-daypack",
  "travel-document-cover",
  "day-trip-tumbler",
  "sunlit-sunglasses",
  "leather-luggage-tag",
] as const;

export const editorialShowcase = {
  title: "Modern living, naturally.",
  description:
    "A quieter interior: warm light, natural materials, and objects that earn their place on a table or a shelf.",
  image: "/banners/featured.jpg",
  ctaText: "Shop Home",
  ctaLink: "/categories/home",
  productSlugs: ["terracotta-floor-lamp", "clay-vessel-vase", "seagrass-storage-basket"] as const,
};

export const promotionalBanner: PromoBanner = {
  id: "1",
  title: "Everyday, refined.",
  description:
    "Small upgrades for the way a house actually runs — from the entry table to the weekend bag.",
  buttonText: "Shop New Arrivals",
  buttonLink: "/new-arrivals",
  image: "/banners/promo.jpg",
};

export const aboutSection = {
  title: "Useful design. Calm rooms. Open air.",
  description:
    "LHAG HOLDINGS LLC gathers contemporary lifestyle products for home, outdoor living, travel, and everyday carry. We look for pieces that feel considered without being precious — objects you use, not objects you display and forget.",
  checklist: [
    "Home, kitchen, outdoor, and travel in one place",
    "Materials that read warm, not loud",
    "Practical scale for real rooms and real trips",
    "A storefront built for browsing, not noise",
  ],
  buttonText: "Read Our Approach",
  buttonLink: "/about",
  image: "/banners/about.jpg",
};

export const featuredCollection = {
  title: "Featured Collection",
  description: "A first look at the pieces we keep coming back to — across rooms, roads, and weekends.",
  bannerImage: "/banners/featured.jpg",
  categorySlug: "home",
};

export const bestSellerTabs = [
  { label: "All", slug: "all" },
  { label: "Home", slug: "home" },
  { label: "Kitchen", slug: "kitchen-dining" },
  { label: "Travel", slug: "travel-road" },
  { label: "Everyday", slug: "everyday" },
];

export const newsletter = {
  title: "Notes from the edit",
  description: "New arrivals and seasonal selections. No noise.",
  placeholder: "Your email address",
  buttonText: "Subscribe",
};

export const brandIntro = {
  eyebrow: "LHAG HOLDINGS LLC",
  title: "A contemporary lifestyle shop with a desert-modern temperament.",
  description:
    "Warm rooms, open air, and the objects that move between them. We assemble a catalog for living well in strong light — not a souvenir shop, and not a wilderness outfitter.",
};

export const campaignBanner = {
  eyebrow: "Desert Light",
  title: "Home + outside, in the same register.",
  description:
    "The line between a living room and a patio should feel thin. Materials, color, and scale that hold up in sun as easily as they do indoors.",
  ctaText: "Shop Outdoor + Leisure",
  ctaLink: "/categories/outdoor-leisure",
  image: "/banners/campaign.jpg",
};

export const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];
