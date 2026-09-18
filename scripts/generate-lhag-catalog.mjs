/**
 * One-time catalog builder for LHAG HOLDINGS LLC.
 * Reads the shared product library (read-only), copies matching images into
 * public/products/, and writes data/products.ts.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  pick,
  pickMany,
  absolutePath,
} from "/Users/solomon/Documents/Ecommerce-Product-Library/scripts/select-image.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const PUBLIC_PRODUCTS = path.join(ROOT, "public", "products");
const PUBLIC_CATEGORIES = path.join(ROOT, "public", "categories");
const OUT_FILE = path.join(ROOT, "data", "products.ts");

const CATS = {
  home: { name: "Home", slug: "home", prefix: "HM" },
  kitchen: { name: "Kitchen + Dining", slug: "kitchen-dining", prefix: "KD" },
  outdoor: { name: "Outdoor + Leisure", slug: "outdoor-leisure", prefix: "OD" },
  travel: { name: "Travel + Road", slug: "travel-road", prefix: "TR" },
  everyday: { name: "Everyday", slug: "everyday", prefix: "ED" },
  apparel: { name: "Apparel + Accessories", slug: "apparel-accessories", prefix: "AP" },
  wellness: { name: "Wellness + Fitness", slug: "wellness-fitness", prefix: "WL" },
  tech: { name: "Tech + Workspace", slug: "tech-workspace", prefix: "TW" },
  gifts: { name: "Gifts", slug: "gifts", prefix: "GF" },
};

/** Curated LHAG assortment. Queries are matched semantically against the library. */
const DEFINITIONS = [
  // HOME
  {
    slug: "terracotta-floor-lamp",
    query: "floor lamp",
    name: "Terracotta Floor Lamp",
    cat: "home",
    description:
      "A ceramic table lamp with a warm, sand-toned base and a simple linen shade. Sized for a bedside, console, or reading chair.",
    features: ["Ceramic base", "Linen drum shade", "Standard bulb socket", "Warm, even glow"],
    specifications: { Material: "Ceramic, linen", Height: "18 in", Shade: "Drum", Finish: "Sand" },
    price: 89.0,
    salePrice: 74.0,
    rating: 4.8,
    reviews: 142,
    stock: 38,
    badge: "Sale",
    featured: true,
    bestseller: true,
  },
  {
    slug: "clay-vessel-vase",
    query: "ceramic vase",
    name: "Clay Vessel Vase",
    cat: "home",
    description:
      "A hand-formed ceramic vase with a quiet silhouette. Holds a few stems or stands alone as a tabletop object.",
    features: ["Ceramic vessel", "Narrow opening", "Unglazed warmth", "Works with dried or fresh stems"],
    specifications: { Material: "Ceramic", Height: "11 in", Opening: "2 in", Finish: "Clay" },
    price: 42.0,
    rating: 4.7,
    reviews: 98,
    stock: 54,
    featured: true,
  },
  {
    slug: "adobe-planter",
    query: "ceramic plant pot",
    name: "Adobe Planter",
    cat: "home",
    description:
      "A ceramic planter with a grounded, architectural profile. Made for a small indoor plant or a patio grouping.",
    features: ["Ceramic body", "Drainage hole", "Stable base", "Indoor or covered outdoor use"],
    specifications: { Material: "Ceramic", Diameter: "8 in", Drainage: "Yes", Finish: "Adobe" },
    price: 36.0,
    rating: 4.6,
    reviews: 87,
    stock: 62,
  },
  {
    slug: "desert-weave-throw",
    query: "knit throw blanket",
    name: "Desert Weave Throw",
    cat: "home",
    description:
      "A knit throw with a relaxed drape and a warm, neutral palette. Easy over a sofa, bench, or the end of a bed.",
    features: ["Soft knit construction", "Generous size", "Neutral tone", "Machine-washable care"],
    specifications: { Material: "Knit textile", Size: "50 × 60 in", Care: "Machine wash cold", Color: "Bone" },
    price: 68.0,
    salePrice: 54.0,
    rating: 4.8,
    reviews: 211,
    stock: 47,
    badge: "Sale",
    featured: true,
    bestseller: true,
  },
  {
    slug: "seagrass-storage-basket",
    query: "woven storage basket",
    name: "Seagrass Storage Basket",
    cat: "home",
    description:
      "A woven storage basket for throws, kindling, or everyday clutter. Natural texture that sits comfortably in a living room.",
    features: ["Woven seagrass", "Open top", "Sturdy handles", "Collapsible? No — holds shape"],
    specifications: { Material: "Seagrass", Size: "16 × 12 × 10 in", Handles: "Integrated", Color: "Natural" },
    price: 48.0,
    rating: 4.5,
    reviews: 76,
    stock: 41,
  },
  {
    slug: "lidded-canvas-box",
    query: "storage box",
    name: "Lidded Canvas Storage Box",
    cat: "home",
    description:
      "A lidded canvas box for papers, linens, or seasonal extras. Stacks neatly on a shelf or inside a closet.",
    features: ["Canvas exterior", "Removable lid", "Stackable", "Light structure, easy to move"],
    specifications: { Material: "Canvas, board", Size: "14 × 10 × 8 in", Lid: "Yes", Color: "Sand" },
    price: 32.0,
    rating: 4.4,
    reviews: 63,
    stock: 80,
  },
  {
    slug: "horizon-line-print",
    query: "framed art print",
    name: "Horizon Line Art Print",
    cat: "home",
    description:
      "A framed print with a quiet landscape composition. Meant for a hallway, bedroom, or above a console.",
    features: ["Framed print", "Neutral palette", "Ready to hang", "Editorial scale"],
    specifications: { Medium: "Print, frame", Size: "16 × 20 in", Orientation: "Landscape", Finish: "Matte" },
    price: 58.0,
    rating: 4.6,
    reviews: 54,
    stock: 33,
    newArrival: true,
  },
  {
    slug: "low-oak-side-table",
    query: "wooden side table",
    name: "Low Oak Side Table",
    cat: "home",
    description:
      "A low wooden side table with a simple, architectural stance. Holds a lamp, a book, or a drink on the patio.",
    features: ["Solid wood top", "Low profile", "Indoor or covered outdoor", "No assembly required"],
    specifications: { Material: "Oak", Height: "18 in", Diameter: "16 in", Finish: "Natural oil" },
    price: 149.0,
    rating: 4.7,
    reviews: 88,
    stock: 22,
    featured: true,
  },
  {
    slug: "warm-neutral-rug",
    query: "woven area rug",
    name: "Warm Neutral Area Rug",
    cat: "home",
    description:
      "A woven area rug in bone and sand. Soft underfoot without drawing attention from the rest of the room.",
    features: ["Woven construction", "Low pile", "Neutral field", "Indoor use"],
    specifications: { Material: "Woven textile", Size: "5 × 8 ft", Pile: "Low", Color: "Bone / sand" },
    price: 189.0,
    salePrice: 159.0,
    rating: 4.8,
    reviews: 121,
    stock: 18,
    badge: "Sale",
    bestseller: true,
  },
  {
    slug: "linen-lounge-cushion",
    query: "linen cushion cover",
    name: "Stonewashed Linen Cushion",
    cat: "home",
    description:
      "A linen cushion with a washed, lived-in hand. Mixes easily with other neutrals on a sofa or outdoor daybed.",
    features: ["Stonewashed linen", "Hidden zipper", "Insert included", "Soft, slouchy fill"],
    specifications: { Material: "Linen", Size: "20 × 20 in", Fill: "Included", Color: "Stone" },
    price: 44.0,
    rating: 4.6,
    reviews: 93,
    stock: 70,
  },
  {
    slug: "quiet-wall-clock",
    query: "minimal wall clock",
    name: "Quiet Wall Clock",
    cat: "home",
    description:
      "A minimal wall clock with a calm face and unobtrusive hands. Built for a kitchen, studio, or hallway.",
    features: ["Silent sweep", "Simple numeral-free face", "Easy wall mount", "Battery operated"],
    specifications: { Material: "Metal, glass", Diameter: "12 in", Movement: "Quartz", Finish: "Graphite" },
    price: 52.0,
    rating: 4.5,
    reviews: 71,
    stock: 44,
  },
  {
    slug: "entryway-coat-hooks",
    query: "coat hooks",
    name: "Entryway Coat Hooks",
    cat: "home",
    description:
      "A row of wall-mounted hooks for coats, bags, and hats. Clean hardware that reads as architecture, not clutter.",
    features: ["Wall-mounted rail", "Multiple hooks", "Hardware included", "Indoor use"],
    specifications: { Material: "Metal, wood", Length: "24 in", Hooks: "4", Finish: "Warm brass / oak" },
    price: 39.0,
    rating: 4.4,
    reviews: 58,
    stock: 66,
  },
  {
    slug: "floating-oak-shelf",
    query: "floating wall shelf",
    name: "Floating Oak Shelf",
    cat: "home",
    description:
      "A slim oak wall shelf for books, objects, and a small plant. Hidden brackets keep the line clean.",
    features: ["Solid oak", "Hidden mounting", "Shallow depth", "Holds everyday objects"],
    specifications: { Material: "Oak", Length: "36 in", Depth: "6 in", Finish: "Natural" },
    price: 64.0,
    rating: 4.6,
    reviews: 49,
    stock: 37,
    newArrival: true,
  },
  {
    slug: "natural-fiber-doormat",
    query: "doormat",
    name: "Natural Fiber Doormat",
    cat: "home",
    description:
      "A durable natural-fiber doormat for the threshold. Practical scrape, quiet color.",
    features: ["Natural fiber", "Non-slip backing", "Outdoor entry use", "Easy shake-clean"],
    specifications: { Material: "Coir / fiber", Size: "18 × 30 in", Backing: "Rubber", Color: "Natural" },
    price: 28.0,
    rating: 4.3,
    reviews: 112,
    stock: 90,
  },

  // KITCHEN + DINING
  {
    slug: "stoneware-everyday-mug",
    query: "ceramic mug",
    name: "Stoneware Everyday Mug",
    cat: "kitchen",
    description:
      "A substantial ceramic mug for coffee or tea. Comfortable handle, quiet glaze, made for daily use.",
    features: ["Stoneware body", "Comfortable handle", "Microwave-safe", "Dishwasher-safe"],
    specifications: { Material: "Stoneware", Capacity: "12 oz", Finish: "Matte glaze", Color: "Sand" },
    price: 22.0,
    rating: 4.8,
    reviews: 264,
    stock: 120,
    bestseller: true,
    featured: true,
  },
  {
    slug: "sand-tone-dinner-plate",
    query: "stoneware dinner plate",
    name: "Sand-Tone Dinner Plate",
    cat: "kitchen",
    description:
      "A stoneware dinner plate with a warm, sand-colored glaze. Sold individually so you can build a set over time.",
    features: ["Stoneware", "Wide rim", "Everyday dining scale", "Dishwasher-safe"],
    specifications: { Material: "Stoneware", Diameter: "10.5 in", Finish: "Sand glaze", Use: "Dinner" },
    price: 26.0,
    rating: 4.7,
    reviews: 131,
    stock: 84,
  },
  {
    slug: "walnut-cutting-board",
    query: "wooden cutting board",
    name: "Walnut Cutting Board",
    cat: "kitchen",
    description:
      "A thick wooden cutting board for prep and serving. Oil-finished surface that looks as good on the table as on the counter.",
    features: ["Hardwood construction", "Juice groove", "Reversible", "Food-safe oil finish"],
    specifications: { Material: "Walnut", Size: "16 × 12 in", Thickness: "1 in", Finish: "Food-safe oil" },
    price: 58.0,
    rating: 4.8,
    reviews: 176,
    stock: 41,
    featured: true,
  },
  {
    slug: "stovetop-tea-kettle",
    query: "tea kettle",
    name: "Stovetop Tea Kettle",
    cat: "kitchen",
    description:
      "A classic stovetop kettle with a whistle and a comfortable handle. Built for daily tea, pour-over water, and guests.",
    features: ["Whistling spout", "Stay-cool handle", "Stovetop compatible", "Generous capacity"],
    specifications: { Material: "Stainless steel", Capacity: "2.0 qt", Use: "Stovetop", Finish: "Brushed" },
    price: 46.0,
    salePrice: 38.0,
    rating: 4.6,
    reviews: 198,
    stock: 55,
    badge: "Sale",
    bestseller: true,
  },
  {
    slug: "burr-coffee-mill",
    query: "coffee grinder",
    name: "Burr Coffee Mill",
    cat: "kitchen",
    description:
      "A conical burr mill with a range of grind settings from espresso-fine to French press. Consistent grounds for a slower morning.",
    features: ["Conical burrs", "Multiple grind settings", "Removable hopper", "One-touch operation"],
    specifications: { Settings: "18 levels", Capacity: "8 oz beans", Power: "Electric", Color: "Matte black" },
    price: 64.0,
    rating: 4.6,
    reviews: 154,
    stock: 48,
    featured: true,
  },
  {
    slug: "wide-serving-bowl",
    query: "serving bowl",
    name: "Wide Serving Bowl",
    cat: "kitchen",
    description:
      "A generous ceramic serving bowl for salads, fruit, or a shared meal outdoors. Low, stable profile.",
    features: ["Wide opening", "Ceramic body", "Everyday entertaining", "Dishwasher-safe"],
    specifications: { Material: "Ceramic", Diameter: "12 in", Capacity: "3 qt", Finish: "Speckled glaze" },
    price: 38.0,
    rating: 4.7,
    reviews: 82,
    stock: 51,
  },
  {
    slug: "stemmed-wine-glass",
    query: "wine glass",
    name: "Stemmed Wine Glass",
    cat: "kitchen",
    description:
      "A clear stemmed wine glass with a simple bowl. Sold as a pair for weeknight dinners and weekend guests.",
    features: ["Sold as a pair", "Thin rim", "Clear glass", "Dishwasher-safe"],
    specifications: { Material: "Glass", Capacity: "16 oz", Set: "2 glasses", Style: "Stemmed" },
    price: 34.0,
    rating: 4.5,
    reviews: 67,
    stock: 73,
  },
  {
    slug: "day-trip-tumbler",
    query: "insulated travel tumbler",
    name: "Day-Trip Travel Tumbler",
    cat: "kitchen",
    description:
      "An insulated tumbler that keeps coffee hot on the road and water cold on the trail. Fits most cup holders.",
    features: ["Double-wall insulation", "Leak-resistant lid", "Cup-holder friendly", "Everyday capacity"],
    specifications: { Material: "Stainless steel", Capacity: "16 oz", Lid: "Slide", Color: "Sand" },
    price: 32.0,
    rating: 4.7,
    reviews: 219,
    stock: 96,
    bestseller: true,
  },
  {
    slug: "ceramic-teapot",
    query: "teapot",
    name: "Ceramic Teapot",
    cat: "kitchen",
    description:
      "A ceramic teapot with a steady pour and a built-in strainer. Sized for two cups, not a crowd.",
    features: ["Ceramic body", "Integrated strainer", "Comfortable handle", "Two-cup capacity"],
    specifications: { Material: "Ceramic", Capacity: "24 oz", Strainer: "Yes", Finish: "Matte" },
    price: 48.0,
    rating: 4.6,
    reviews: 74,
    stock: 39,
    newArrival: true,
  },
  {
    slug: "stone-shaker-pair",
    query: "salt pepper shakers",
    name: "Stone Shaker Pair",
    cat: "kitchen",
    description:
      "A pair of salt and pepper shakers with a stone-like glaze. Compact enough for a daily table, quiet enough for guests.",
    features: ["Set of two", "Ceramic bodies", "Easy-fill tops", "Table-ready scale"],
    specifications: { Material: "Ceramic", Set: "Salt + pepper", Height: "4 in", Finish: "Stone" },
    price: 24.0,
    rating: 4.4,
    reviews: 59,
    stock: 88,
  },
  {
    slug: "everyday-cast-iron-skillet",
    query: "cast iron skillet",
    name: "Everyday Cast Iron Skillet",
    cat: "kitchen",
    description:
      "A pre-seasoned cast iron skillet for stovetop and oven. Built for searing, baking, and moving from kitchen to table.",
    features: ["Pre-seasoned", "Oven-safe", "Helper handle", "Even heat"],
    specifications: { Material: "Cast iron", Diameter: "10 in", Oven: "Yes", Finish: "Seasoned" },
    price: 54.0,
    rating: 4.8,
    reviews: 203,
    stock: 46,
    featured: true,
  },
  {
    slug: "pour-over-coffee-set",
    query: "pour over coffee",
    name: "Pour-Over Coffee Set",
    cat: "kitchen",
    description:
      "A pour-over dripper and carafe for a slower cup. Simple ritual, clean brew, no extra machines.",
    features: ["Dripper + carafe", "Paper-filter compatible", "Heat-safe glass", "Compact storage"],
    specifications: { Pieces: "Dripper, carafe", Material: "Glass, ceramic", Capacity: "20 oz", Use: "Pour-over" },
    price: 42.0,
    rating: 4.7,
    reviews: 118,
    stock: 52,
  },

  // OUTDOOR + LEISURE
  {
    slug: "weekend-picnic-blanket",
    query: "picnic blanket",
    name: "Weekend Picnic Blanket",
    cat: "outdoor",
    description:
      "A packable picnic blanket with a water-resistant underside. Spreads easily on grass, sand, or a patio.",
    features: ["Water-resistant backing", "Packs into a carry strap", "Soft top weave", "Machine-washable"],
    specifications: { Size: "60 × 70 in", Backing: "Water-resistant", Carry: "Strap", Color: "Sand / olive" },
    price: 48.0,
    rating: 4.7,
    reviews: 166,
    stock: 58,
    featured: true,
    bestseller: true,
  },
  {
    slug: "woven-picnic-basket",
    query: "picnic basket",
    name: "Woven Picnic Basket",
    cat: "outdoor",
    description:
      "A woven picnic basket with a lid and a comfortable handle. Room for plates, a bottle, and a small meal.",
    features: ["Woven body", "Hinged lid", "Carry handle", "Lined interior"],
    specifications: { Material: "Wicker", Size: "16 × 12 × 10 in", Lid: "Yes", Lining: "Fabric" },
    price: 62.0,
    rating: 4.5,
    reviews: 73,
    stock: 34,
  },
  {
    slug: "canvas-patio-hammock",
    query: "camping hammock",
    name: "Canvas Patio Hammock",
    cat: "outdoor",
    description:
      "A canvas hammock for a patio, courtyard, or two well-placed trees. Slow weekend seating, not a campsite statement.",
    features: ["Canvas bed", "Spreader bars", "Hanging hardware guidance", "Single occupancy"],
    specifications: { Material: "Canvas", Length: "78 in", Capacity: "250 lb", Color: "Natural" },
    price: 89.0,
    salePrice: 74.0,
    rating: 4.6,
    reviews: 91,
    stock: 27,
    badge: "Sale",
  },
  {
    slug: "evening-patio-lantern",
    query: "camping lantern",
    name: "Evening Patio Lantern",
    cat: "outdoor",
    description:
      "A portable lantern for dusk on the patio or a table outdoors. Soft light, simple switch, easy to carry.",
    features: ["Portable", "Warm light", "Hanging hook", "Battery powered"],
    specifications: { Power: "Battery", Light: "Warm LED", Hook: "Yes", Finish: "Graphite" },
    price: 36.0,
    rating: 4.5,
    reviews: 104,
    stock: 71,
  },
  {
    slug: "trail-insulated-bottle",
    query: "insulated outdoor bottle",
    name: "Trail Insulated Bottle",
    cat: "outdoor",
    description:
      "A stainless insulated bottle for hikes, drives, and long days outside. Keeps water cold and tea hot.",
    features: ["Double-wall vacuum", "Leak-resistant cap", "Narrow mouth", "Everyday carry size"],
    specifications: { Material: "Stainless steel", Capacity: "24 oz", Insulation: "Vacuum", Color: "Olive" },
    price: 34.0,
    rating: 4.8,
    reviews: 287,
    stock: 110,
    bestseller: true,
  },
  {
    slug: "garden-watering-can",
    query: "watering can",
    name: "Garden Watering Can",
    cat: "outdoor",
    description:
      "A watering can with a long spout for patio plants and a small garden bed. Balanced to carry when full.",
    features: ["Long spout", "Comfortable handle", "Detachable rose", "Indoor/outdoor plants"],
    specifications: { Material: "Metal", Capacity: "2 gal", Spout: "Long", Finish: "Sage" },
    price: 42.0,
    rating: 4.4,
    reviews: 61,
    stock: 43,
  },
  {
    slug: "patio-garden-tools",
    query: "garden tools",
    name: "Patio Garden Tool Set",
    cat: "outdoor",
    description:
      "A compact set of hand tools for pots, beds, and a courtyard garden. Practical, not ornamental.",
    features: ["Trowel, fork, weeder", "Wooden handles", "Canvas roll", "Small-space gardening"],
    specifications: { Pieces: "3 tools + roll", Handles: "Wood", Use: "Hand tools", Storage: "Canvas wrap" },
    price: 38.0,
    rating: 4.5,
    reviews: 77,
    stock: 50,
  },
  {
    slug: "open-country-binoculars",
    query: "binoculars",
    name: "Open-Country Binoculars",
    cat: "outdoor",
    description:
      "Compact binoculars for ridgelines, birding, and long views. Light enough to keep in a daypack.",
    features: ["Compact body", "Adjustable focus", "Neck strap", "Carry case"],
    specifications: { Magnification: "8×", Objective: "32 mm", Weight: "18 oz", Includes: "Case, strap" },
    price: 79.0,
    rating: 4.6,
    reviews: 84,
    stock: 29,
  },
  {
    slug: "everyday-flashlight",
    query: "flashlight",
    name: "Everyday Flashlight",
    cat: "outdoor",
    description:
      "A simple, well-built flashlight for the glove box, night walks, and power outages. No extra modes to manage.",
    features: ["Focused beam", "Pocket clip", "Weather-resistant body", "Easy battery swap"],
    specifications: { Power: "Battery", Beam: "Focused", Body: "Aluminum", Color: "Graphite" },
    price: 26.0,
    rating: 4.5,
    reviews: 143,
    stock: 95,
  },
  {
    slug: "courtyard-bird-feeder",
    query: "bird feeder",
    name: "Courtyard Bird Feeder",
    cat: "outdoor",
    description:
      "A hanging feeder for a courtyard or patio tree. Clear chamber so you can see when it needs filling.",
    features: ["Hanging mount", "Clear seed chamber", "Weather cover", "Easy fill"],
    specifications: { Material: "Plastic, metal", Capacity: "2 lb seed", Mount: "Hanging", Use: "Patio / garden" },
    price: 29.0,
    rating: 4.3,
    reviews: 52,
    stock: 48,
  },

  // TRAVEL + ROAD
  {
    slug: "canvas-weekender",
    query: "canvas weekender bag",
    name: "Canvas Weekender",
    cat: "travel",
    description:
      "A canvas weekender with a wide opening and a detachable shoulder strap. Sized for a two- or three-day trip.",
    features: ["Heavy canvas", "Wide zip opening", "Shoulder strap", "Interior pocket"],
    specifications: { Material: "Canvas", Size: "22 × 12 × 11 in", Strap: "Detachable", Color: "Sand" },
    price: 98.0,
    rating: 4.7,
    reviews: 134,
    stock: 36,
    featured: true,
    bestseller: true,
  },
  {
    slug: "leather-holdall",
    query: "holdall",
    name: "Leather Holdall",
    cat: "travel",
    description:
      "A leather holdall for weekends and short flights. Structured enough to stand, soft enough to pack down.",
    features: ["Leather body", "Top handles", "Shoulder strap", "Interior divider"],
    specifications: { Material: "Leather", Size: "20 × 11 × 10 in", Strap: "Yes", Color: "Warm brown" },
    price: 168.0,
    salePrice: 148.0,
    rating: 4.8,
    reviews: 79,
    stock: 21,
    badge: "Sale",
    featured: true,
  },
  {
    slug: "road-trip-backpack",
    query: "travel backpack",
    name: "Road Trip Backpack",
    cat: "travel",
    description:
      "A travel backpack with a laptop sleeve and a clamshell opening. Built for airports, cars, and overnight stays.",
    features: ["Laptop sleeve", "Clamshell zip", "Padded straps", "Luggage-handle pass-through"],
    specifications: { Material: "Nylon", Capacity: "30 L", Laptop: "Up to 15 in", Color: "Graphite" },
    price: 89.0,
    rating: 4.6,
    reviews: 157,
    stock: 44,
  },
  {
    slug: "everyday-daypack",
    query: "minimalist daypack",
    name: "Everyday Daypack",
    cat: "travel",
    description:
      "A slim daypack for work, markets, and short hikes. Clean exterior, one main compartment, a few quiet pockets.",
    features: ["Minimal exterior", "Padded back", "Interior organizer", "Water-bottle pocket"],
    specifications: { Material: "Canvas / nylon", Capacity: "18 L", Laptop: "13 in sleeve", Color: "Olive" },
    price: 72.0,
    rating: 4.7,
    reviews: 188,
    stock: 61,
    bestseller: true,
  },
  {
    slug: "carry-on-suitcase",
    query: "rolling suitcase",
    name: "Carry-On Suitcase",
    cat: "travel",
    description:
      "A hard-shell carry-on with spinner wheels and a telescoping handle. Fits most overhead bins.",
    features: ["Spinner wheels", "Telescoping handle", "Interior compression", "TSA-friendly zipper"],
    specifications: { Shell: "Hardshell", Size: "Carry-on", Wheels: "4 spinner", Color: "Sand" },
    price: 149.0,
    rating: 4.6,
    reviews: 203,
    stock: 28,
    featured: true,
  },
  {
    slug: "leather-luggage-tag",
    query: "luggage tag",
    name: "Leather Luggage Tag",
    cat: "travel",
    description:
      "A leather luggage tag with a privacy flap for your details. Small, useful, easy to spot on a carousel.",
    features: ["Leather face", "Privacy flap", "Secure strap", "Writable insert"],
    specifications: { Material: "Leather", Size: "4 × 2.5 in", Attachment: "Strap", Color: "Tan" },
    price: 18.0,
    rating: 4.5,
    reviews: 96,
    stock: 140,
  },
  {
    slug: "travel-document-cover",
    query: "passport holder",
    name: "Travel Document Cover",
    cat: "travel",
    description:
      "A slim cover for a passport and a few cards. Keeps documents together in a bag or jacket pocket.",
    features: ["Passport sleeve", "Card slots", "Slim profile", "Stitch-bound"],
    specifications: { Material: "Leather", Fits: "Standard passport", Slots: "2 cards", Color: "Brown" },
    price: 28.0,
    rating: 4.6,
    reviews: 81,
    stock: 77,
  },
  {
    slug: "padded-laptop-sleeve",
    query: "laptop sleeve",
    name: "Padded Laptop Sleeve",
    cat: "travel",
    description:
      "A padded sleeve that slides into a tote or backpack. Protects a laptop without adding bulk.",
    features: ["Padded walls", "Soft lining", "Top zipper", "Slim silhouette"],
    specifications: { Fits: "13–14 in", Material: "Nylon, foam", Closure: "Zip", Color: "Charcoal" },
    price: 34.0,
    rating: 4.5,
    reviews: 109,
    stock: 68,
  },
  {
    slug: "field-messenger-bag",
    query: "messenger bag",
    name: "Field Messenger Bag",
    cat: "travel",
    description:
      "A messenger bag with a flap closure and an adjustable strap. For commuting, markets, and light travel days.",
    features: ["Flap closure", "Adjustable strap", "Interior pockets", "Weather-resistant body"],
    specifications: { Material: "Canvas", Size: "15 × 11 × 4 in", Strap: "Adjustable", Color: "Khaki" },
    price: 84.0,
    rating: 4.6,
    reviews: 92,
    stock: 35,
    newArrival: true,
  },
  {
    slug: "weekend-travel-trunk",
    query: "travel trunk",
    name: "Weekend Travel Trunk",
    cat: "travel",
    description:
      "A structured travel trunk for a weekend's worth of clothes. Stands on its own, packs neatly in a car or closet.",
    features: ["Rigid structure", "Top handle", "Latch closure", "Interior space for a short trip"],
    specifications: { Material: "Canvas, board", Size: "Weekend", Handle: "Top", Color: "Sand" },
    price: 128.0,
    rating: 4.5,
    reviews: 70,
    stock: 40,
  },

  // EVERYDAY
  {
    slug: "slim-leather-wallet",
    query: "leather wallet",
    name: "Slim Leather Wallet",
    cat: "everyday",
    description:
      "A slim bifold wallet in warm leather. Room for cards and folded bills without the bulk of a full-size billfold.",
    features: ["Full-grain look leather", "Card slots", "Bill compartment", "Slim profile"],
    specifications: { Material: "Leather", Slots: "6 card + bill", Size: "4.3 × 3.4 in", Color: "Brown" },
    price: 42.0,
    rating: 4.6,
    reviews: 174,
    stock: 88,
    bestseller: true,
  },
  {
    slug: "everyday-leather-belt",
    query: "leather belt",
    name: "Everyday Leather Belt",
    cat: "everyday",
    description:
      "A vegetable-tanned leather belt with a simple buckle. Made for jeans, chinos, and ordinary days.",
    features: ["Leather strap", "Brushed buckle", "Standard width", "Holes for adjustment"],
    specifications: { Material: "Leather", Width: "1.25 in", Buckle: "Metal", Color: "Tan" },
    price: 48.0,
    rating: 4.5,
    reviews: 123,
    stock: 64,
  },
  {
    slug: "sunlit-sunglasses",
    query: "sunglasses",
    name: "Sunlit Sunglasses",
    cat: "everyday",
    description:
      "A classic sunglass shape with a lightweight frame. Built for bright afternoons, drives, and patio shade.",
    features: ["UV-protective lenses", "Lightweight frame", "Includes case", "Everyday shape"],
    specifications: { Lens: "Tinted", Frame: "Acetate / metal", Includes: "Case", Color: "Tortoise" },
    price: 58.0,
    salePrice: 46.0,
    rating: 4.4,
    reviews: 97,
    stock: 72,
    badge: "Sale",
  },
  {
    slug: "everyday-crossbody",
    query: "crossbody bag",
    name: "Everyday Crossbody",
    cat: "everyday",
    description:
      "A compact crossbody for keys, a phone, and a few cards. Hands-free for markets, airports, and walking days.",
    features: ["Adjustable strap", "Zip main compartment", "Front pocket", "Compact footprint"],
    specifications: { Material: "Leather / canvas", Size: "9 × 6 × 2 in", Strap: "Crossbody", Color: "Sand" },
    price: 64.0,
    rating: 4.7,
    reviews: 141,
    stock: 53,
    featured: true,
  },
  {
    slug: "pocket-key-organizer",
    query: "key organizer",
    name: "Pocket Key Organizer",
    cat: "everyday",
    description:
      "A compact organizer that holds keys flat in a pocket. Quiet, simple, and easy to find in a bag.",
    features: ["Flat profile", "Multiple key slots", "Pocket clip", "Leather or metal body"],
    specifications: { Holds: "2–6 keys", Profile: "Slim", Carry: "Pocket", Finish: "Graphite" },
    price: 24.0,
    rating: 4.3,
    reviews: 88,
    stock: 102,
  },
  {
    slug: "compact-day-umbrella",
    query: "umbrella",
    name: "Compact Day Umbrella",
    cat: "everyday",
    description:
      "A compact umbrella that fits in a tote. Reliable canopy for sudden rain on errands or travel days.",
    features: ["Collapsible shaft", "Wind-resistant canopy", "Wrist strap", "Auto open"],
    specifications: { Canopy: "42 in", Folded: "11 in", Open: "Auto", Color: "Charcoal" },
    price: 32.0,
    rating: 4.4,
    reviews: 76,
    stock: 69,
  },
  {
    slug: "ceramic-catchall-dish",
    query: "jewelry dish",
    name: "Ceramic Catchall Dish",
    cat: "everyday",
    description:
      "A small ceramic dish for rings, keys, and the contents of a pocket. Lives on a nightstand or entry table.",
    features: ["Ceramic dish", "Shallow bowl", "Glazed interior", "Desk or bedside"],
    specifications: { Material: "Ceramic", Diameter: "5 in", Use: "Catchall", Finish: "Bone glaze" },
    price: 18.0,
    rating: 4.6,
    reviews: 64,
    stock: 115,
  },
  {
    slug: "soft-felt-hat",
    query: "felt hat",
    name: "Soft Felt Hat",
    cat: "everyday",
    description:
      "A soft felt hat with a modest brim. Shade for bright days without leaning into costume.",
    features: ["Felt body", "Interior band", "Packable brim", "Unisex fit"],
    specifications: { Material: "Felt", Brim: "2.5 in", Band: "Interior", Color: "Sand" },
    price: 54.0,
    rating: 4.5,
    reviews: 58,
    stock: 31,
    newArrival: true,
  },

  // APPAREL + ACCESSORIES
  {
    slug: "heavyweight-cotton-tee",
    query: "cotton tshirt",
    name: "Heavyweight Cotton Tee",
    cat: "apparel",
    description:
      "A heavyweight cotton tee with a relaxed fit and a clean crew neck. Built to wash well and wear often.",
    features: ["Heavyweight cotton", "Crew neck", "Relaxed fit", "Pre-shrunk"],
    specifications: { Material: "Cotton", Fit: "Relaxed", Neck: "Crew", Color: "Bone" },
    price: 36.0,
    rating: 4.7,
    reviews: 248,
    stock: 90,
    bestseller: true,
  },
  {
    slug: "utility-overshirt",
    query: "casual overshirt",
    name: "Utility Overshirt",
    cat: "apparel",
    description:
      "A lightweight overshirt you can wear open over a tee or closed as a shirt. Chest pockets, easy layer.",
    features: ["Chest pockets", "Button front", "Lightweight cloth", "Layering piece"],
    specifications: { Material: "Cotton twill", Fit: "Regular", Pockets: "2 chest", Color: "Olive" },
    price: 78.0,
    rating: 4.6,
    reviews: 102,
    stock: 42,
    featured: true,
  },
  {
    slug: "relaxed-knit-sweater",
    query: "knit sweater",
    name: "Relaxed Knit Sweater",
    cat: "apparel",
    description:
      "A relaxed knit sweater for cool mornings and air-conditioned rooms. Soft hand, no fuss.",
    features: ["Soft knit", "Ribbed cuffs", "Easy fit", "Year-round layer"],
    specifications: { Material: "Knit", Fit: "Relaxed", Neck: "Crew", Color: "Warm gray" },
    price: 88.0,
    salePrice: 72.0,
    rating: 4.7,
    reviews: 119,
    stock: 38,
    badge: "Sale",
  },
  {
    slug: "washed-canvas-cap",
    query: "baseball cap",
    name: "Washed Canvas Cap",
    cat: "apparel",
    description:
      "A washed canvas cap with an adjustable strap. Everyday shade that works with a tee or a travel day.",
    features: ["Washed canvas", "Adjustable strap", "Curved brim", "Unstructured crown"],
    specifications: { Material: "Canvas", Closure: "Strap", Brim: "Curved", Color: "Sand" },
    price: 28.0,
    rating: 4.5,
    reviews: 167,
    stock: 84,
  },
  {
    slug: "packable-rain-jacket",
    query: "rain jacket",
    name: "Packable Rain Jacket",
    cat: "apparel",
    description:
      "A lightweight rain jacket that packs into its own pocket. For sudden weather on the road or around town.",
    features: ["Packs into pocket", "Hooded", "Elastic cuffs", "Lightweight shell"],
    specifications: { Material: "Nylon shell", Packs: "Yes", Hood: "Yes", Color: "Olive" },
    price: 96.0,
    rating: 4.6,
    reviews: 88,
    stock: 33,
  },
  {
    slug: "easy-chino-trousers",
    query: "chino trousers",
    name: "Easy Chino Trousers",
    cat: "apparel",
    description:
      "Straight-leg chinos with a little ease through the seat and thigh. For workdays that turn into dinners.",
    features: ["Cotton twill", "Straight leg", "Belt loops", "Side and back pockets"],
    specifications: { Material: "Cotton", Fit: "Straight", Rise: "Mid", Color: "Khaki" },
    price: 72.0,
    rating: 4.5,
    reviews: 94,
    stock: 47,
  },
  {
    slug: "lightweight-wool-scarf",
    query: "wool scarf",
    name: "Lightweight Wool Scarf",
    cat: "apparel",
    description:
      "A lightweight wool scarf for cool evenings and travel days. Thin enough to fold into a bag.",
    features: ["Lightweight wool", "Fringed ends", "Neutral field", "Packable"],
    specifications: { Material: "Wool", Size: "12 × 70 in", Weight: "Light", Color: "Sand" },
    price: 44.0,
    rating: 4.6,
    reviews: 71,
    stock: 56,
  },
  {
    slug: "soft-crewneck-sweatshirt",
    query: "crewneck sweatshirt",
    name: "Soft Crewneck Sweatshirt",
    cat: "apparel",
    description:
      "A brushed-back crewneck for weekends and travel. Clean lines, no logo, easy to layer.",
    features: ["Brushed interior", "Ribbed hem", "Crew neck", "Relaxed fit"],
    specifications: { Material: "Cotton blend", Fit: "Relaxed", Neck: "Crew", Color: "Warm gray" },
    price: 58.0,
    rating: 4.7,
    reviews: 156,
    stock: 62,
    newArrival: true,
  },

  // WELLNESS + FITNESS
  {
    slug: "studio-yoga-mat",
    query: "yoga mat",
    name: "Studio Yoga Mat",
    cat: "wellness",
    description:
      "A supportive yoga mat with a grippy surface. Thick enough for floors at home, light enough to roll for class.",
    features: ["Non-slip surface", "Cushioned thickness", "Carry strap", "Easy to wipe clean"],
    specifications: { Thickness: "5 mm", Size: "72 × 24 in", Material: "TPE", Color: "Sage" },
    price: 42.0,
    rating: 4.7,
    reviews: 231,
    stock: 74,
    featured: true,
    bestseller: true,
  },
  {
    slug: "recovery-foam-roller",
    query: "foam roller",
    name: "Recovery Foam Roller",
    cat: "wellness",
    description:
      "A firm foam roller for after walks, rides, and studio sessions. Simple cylinder, no extra texture gimmicks.",
    features: ["High-density foam", "Full-length roll", "Smooth surface", "Home or gym"],
    specifications: { Length: "18 in", Diameter: "6 in", Material: "EVA foam", Color: "Charcoal" },
    price: 28.0,
    rating: 4.6,
    reviews: 148,
    stock: 81,
  },
  {
    slug: "cork-yoga-block",
    query: "yoga block",
    name: "Cork Yoga Block",
    cat: "wellness",
    description:
      "A cork yoga block for supported poses. Stable, slightly textured, easy to keep by the mat.",
    features: ["Natural cork", "Beveled edges", "Stable density", "Pairs with a mat"],
    specifications: { Material: "Cork", Size: "9 × 6 × 4 in", Edges: "Beveled", Color: "Natural" },
    price: 22.0,
    rating: 4.5,
    reviews: 67,
    stock: 90,
  },
  {
    slug: "daily-sports-bottle",
    query: "sports bottle",
    name: "Daily Sports Bottle",
    cat: "wellness",
    description:
      "A sports bottle with a wide mouth and a leak-resistant lid. For studio, trail, and the passenger seat.",
    features: ["Wide mouth", "Leak-resistant lid", "Measurement marks", "Easy to clean"],
    specifications: { Capacity: "24 oz", Material: "Tritan / steel", Lid: "Sport", Color: "Clear / sage" },
    price: 24.0,
    rating: 4.6,
    reviews: 190,
    stock: 108,
  },
  {
    slug: "warm-resin-candle",
    query: "scented candle",
    name: "Warm Resin Candle",
    cat: "wellness",
    description:
      "A soy-blend candle in a ceramic vessel. Quiet scent for evenings at home — resin, wood, and warm air.",
    features: ["Ceramic vessel", "Cotton wick", "Slow burn", "Reusable container"],
    specifications: { Vessel: "Ceramic", Burn: "40+ hrs", Wick: "Cotton", Scent: "Warm resin" },
    price: 36.0,
    rating: 4.8,
    reviews: 162,
    stock: 57,
    featured: true,
  },
  {
    slug: "essential-oil-trio",
    query: "essential oil",
    name: "Essential Oil Trio",
    cat: "wellness",
    description:
      "A small set of essential oils for a diffuser or a quiet evening. Three complementary notes, no extra claims.",
    features: ["Three bottles", "Dropper tops", "Compact box", "Pairs with a diffuser"],
    specifications: { Bottles: "3 × 10 ml", Caps: "Dropper", Box: "Yes", Use: "Diffuser / ambient" },
    price: 32.0,
    rating: 4.4,
    reviews: 83,
    stock: 64,
  },

  // TECH + WORKSPACE
  {
    slug: "portable-room-speaker",
    query: "bluetooth speaker",
    name: "Portable Room Speaker",
    cat: "tech",
    description:
      "A compact Bluetooth speaker for a kitchen counter, patio, or travel bag. Clear sound without visual noise.",
    features: ["Wireless pairing", "Portable size", "Built-in microphone", "Rechargeable"],
    specifications: { Connectivity: "Bluetooth", Playtime: "12 hrs", Weight: "1.1 lb", Color: "Graphite" },
    price: 59.0,
    rating: 4.7,
    reviews: 214,
    stock: 49,
    featured: true,
    bestseller: true,
  },
  {
    slug: "adjustable-desk-light",
    query: "desk lamp",
    name: "Adjustable Desk Light",
    cat: "tech",
    description:
      "An adjustable desk light with a focused beam. For evening reading, late emails, and a small workspace.",
    features: ["Adjustable arm", "Warm-to-cool light", "Touch control", "Small footprint"],
    specifications: { Power: "LED", Temps: "Warm / cool", Base: "Weighted", Color: "Sand" },
    price: 54.0,
    rating: 4.6,
    reviews: 129,
    stock: 46,
    featured: true,
  },
  {
    slug: "clothbound-notebook",
    query: "hardcover notebook",
    name: "Clothbound Notebook",
    cat: "tech",
    description:
      "A clothbound notebook with numbered pages. For lists, sketches, and the kind of notes you want to keep.",
    features: ["Cloth cover", "Numbered pages", "Ribbon marker", "Lies reasonably flat"],
    specifications: { Size: "A5", Pages: "192", Binding: "Hardcover", Color: "Olive" },
    price: 22.0,
    rating: 4.8,
    reviews: 176,
    stock: 95,
    bestseller: true,
  },
  {
    slug: "everyday-fountain-pen",
    query: "fountain pen",
    name: "Everyday Fountain Pen",
    cat: "tech",
    description:
      "A fountain pen meant for actual daily writing. Smooth nib, simple barrel, cartridge or converter.",
    features: ["Smooth steel nib", "Cartridge / converter", "Capped barrel", "Balanced weight"],
    specifications: { Nib: "Medium steel", Fill: "Cartridge", Body: "Resin", Color: "Graphite" },
    price: 38.0,
    rating: 4.5,
    reviews: 91,
    stock: 58,
  },
  {
    slug: "raised-laptop-stand",
    query: "laptop stand",
    name: "Raised Laptop Stand",
    cat: "tech",
    description:
      "A raised stand that lifts a laptop to a more comfortable viewing height. Foldable for travel days.",
    features: ["Raised viewing angle", "Foldable", "Ventilated", "Fits most laptops"],
    specifications: { Material: "Aluminum", Fits: "Up to 16 in", Folds: "Yes", Color: "Silver" },
    price: 46.0,
    rating: 4.6,
    reviews: 118,
    stock: 51,
  },
  {
    slug: "travel-power-bank",
    query: "power bank",
    name: "Travel Power Bank",
    cat: "tech",
    description:
      "A compact power bank for phones and earbuds on the road. One cable, enough charge for a long day.",
    features: ["USB-C in/out", "Pocketable", "Charge indicator", "Travel size"],
    specifications: { Ports: "USB-C", Size: "Pocket", Indicator: "LED", Color: "Charcoal" },
    price: 39.0,
    rating: 4.5,
    reviews: 154,
    stock: 77,
  },
  {
    slug: "bedside-alarm-clock",
    query: "alarm clock",
    name: "Bedside Alarm Clock",
    cat: "tech",
    description:
      "A simple digital alarm clock with a dimmable display. Built for a nightstand, not a dashboard.",
    features: ["Dimmable display", "Single alarm", "Snooze", "Backup battery"],
    specifications: { Display: "LED", Alarm: "1", Dimmer: "Yes", Color: "Warm white" },
    price: 32.0,
    rating: 4.4,
    reviews: 86,
    stock: 60,
  },
  {
    slug: "ceramic-pen-cup",
    query: "pen holder",
    name: "Ceramic Pen Cup",
    cat: "tech",
    description:
      "A ceramic cup for pens, scissors, and the rest of a desk. Weighted enough not to tip.",
    features: ["Ceramic body", "Weighted base", "Wide opening", "Desk scale"],
    specifications: { Material: "Ceramic", Height: "4.5 in", Opening: "3.5 in", Finish: "Sand" },
    price: 20.0,
    rating: 4.5,
    reviews: 72,
    stock: 88,
  },
  {
    slug: "desk-weekly-planner",
    query: "weekly planner",
    name: "Desk Weekly Planner",
    cat: "tech",
    description:
      "An undated weekly planner that lies open on a desk. Enough structure for a week, not a system to maintain.",
    features: ["Undated weeks", "Lay-flat binding", "Notes pages", "Year-round use"],
    specifications: { Format: "Weekly", Binding: "Softcover", Size: "A5", Pages: "Undated" },
    price: 26.0,
    rating: 4.6,
    reviews: 99,
    stock: 71,
    newArrival: true,
  },

  // GIFTS
  {
    slug: "curated-gift-box",
    query: "gift box",
    name: "Curated Gift Box",
    cat: "gifts",
    description:
      "A ready-to-give box with a few small, useful objects. For hosts, housewarmings, and people who already have enough stuff.",
    features: ["Assorted small goods", "Presentation box", "Ribbon-ready", "Ready to give"],
    specifications: { Contents: "Assorted", Box: "Rigid", Occasion: "Host / thanks", Size: "Medium" },
    price: 64.0,
    rating: 4.7,
    reviews: 58,
    stock: 29,
    featured: true,
  },
  {
    slug: "stone-washed-towel-set",
    query: "bath towel set",
    name: "Stone-Washed Towel Set",
    cat: "gifts",
    description:
      "A set of cotton bath towels in a warm, stone-washed tone. Substantial, quick to dry, easy to live with.",
    features: ["Cotton terry", "Two bath + two hand", "Stone-washed color", "Machine washable"],
    specifications: { Material: "Cotton", Pieces: "4", Weight: "550 GSM", Color: "Stone" },
    price: 72.0,
    salePrice: 58.0,
    rating: 4.8,
    reviews: 201,
    stock: 44,
    badge: "Sale",
    bestseller: true,
  },
  {
    slug: "wood-chess-set",
    query: "chess set",
    name: "Wood Chess Set",
    cat: "gifts",
    description:
      "A wooden chess set with weighted pieces and a folding board. For slow evenings and a table that stays set.",
    features: ["Wooden pieces", "Folding board", "Storage for pieces", "Standard staunton profile"],
    specifications: { Material: "Wood", Board: "Folding", Pieces: "Weighted", Size: "Travel / table" },
    price: 68.0,
    rating: 4.6,
    reviews: 74,
    stock: 32,
  },
  {
    slug: "afternoon-tea-gift",
    query: "tea gift set",
    name: "Afternoon Tea Gift Set",
    cat: "gifts",
    description:
      "A small tea assortment with a ceramic cup. Quiet gift for someone who already has a kettle.",
    features: ["Assorted teas", "Ceramic cup", "Gift-ready box", "Everyday ritual"],
    specifications: { Teas: "Assorted", Cup: "Ceramic", Box: "Yes", Servings: "Multiple" },
    price: 42.0,
    rating: 4.5,
    reviews: 63,
    stock: 41,
  },
  {
    slug: "botanical-soap-bars",
    query: "soap bar",
    name: "Botanical Soap Bars",
    cat: "gifts",
    description:
      "A set of botanical soap bars with a simple, unsweet scent. For a guest bath or a travel kit.",
    features: ["Set of three", "Botanical oils", "Paper wrap", "Guest-bath scale"],
    specifications: { Bars: "3", Scent: "Botanical", Wrap: "Paper", Use: "Hand / body" },
    price: 22.0,
    rating: 4.4,
    reviews: 81,
    stock: 93,
  },
  {
    slug: "linen-playing-cards",
    query: "playing cards",
    name: "Linen Playing Cards",
    cat: "gifts",
    description:
      "A deck of playing cards with a linen finish. For travel, patios, and the kind of games that last an evening.",
    features: ["Linen finish", "Standard deck", "Tuck box", "Travel-friendly"],
    specifications: { Cards: "52 + jokers", Finish: "Linen", Box: "Tuck", Color: "Sand / ink" },
    price: 14.0,
    rating: 4.5,
    reviews: 47,
    stock: 120,
  },
  {
    slug: "reed-home-diffuser",
    query: "reed diffuser",
    name: "Reed Home Diffuser",
    cat: "gifts",
    description:
      "A reed diffuser in a glass vessel. Slow, even scent for an entry or a bedroom — no flame, no timer.",
    features: ["Glass vessel", "Reed sticks", "Alcohol-based oil", "Open-and-leave"],
    specifications: { Vessel: "Glass", Volume: "100 ml", Reeds: "Included", Scent: "Wood / air" },
    price: 38.0,
    rating: 4.6,
    reviews: 79,
    stock: 48,
    newArrival: true,
  },
  {
    slug: "decorative-serving-tray",
    query: "decorative serving tray",
    name: "Decorative Serving Tray",
    cat: "home",
    fallbackQuery: "serving tray",
    description:
      "A wooden serving tray for coffee, books, or an outdoor table. Raised edges keep glasses from sliding.",
    features: ["Raised rim", "Integrated handles", "Wood surface", "Indoor / patio"],
    specifications: { Material: "Wood", Size: "18 × 12 in", Handles: "Cutout", Finish: "Natural" },
    price: 48.0,
    rating: 4.5,
    reviews: 68,
    stock: 39,
  },
];

function jsString(value) {
  return JSON.stringify(value);
}

function formatSpecs(specs) {
  const entries = Object.entries(specs)
    .map(([k, v]) => `      ${jsString(k)}: ${jsString(v)}`)
    .join(",\n");
  return `{\n${entries},\n    }`;
}

function copyImage(asset, destPath) {
  fs.mkdirSync(path.dirname(destPath), { recursive: true });
  fs.copyFileSync(absolutePath(asset), destPath);
}

function main() {
  fs.mkdirSync(PUBLIC_PRODUCTS, { recursive: true });
  fs.mkdirSync(PUBLIC_CATEGORIES, { recursive: true });

  const usedIds = [];
  const products = [];
  const counters = {};
  const failures = [];

  DEFINITIONS.forEach((def, index) => {
    const cat = CATS[def.cat];
    counters[cat.prefix] = (counters[cat.prefix] || 0) + 1;
    const sku = `LHAG-${cat.prefix}-${String(counters[cat.prefix]).padStart(3, "0")}`;

    const opts = {
      seed: 1800 + index * 17,
      avoid: usedIds,
      style: def.style,
    };

    const primary =
      pick(def.query, opts) || (def.fallbackQuery ? pick(def.fallbackQuery, opts) : null);
    if (!primary) {
      failures.push(`${def.slug} ← ${def.query}`);
      return;
    }

    const sameType = pickMany(def.query, 6, { ...opts, avoid: [...usedIds, primary.id] }).filter(
      (a) => a.productType === primary.productType && a.id !== primary.id
    );
    const assets = [primary, ...sameType.slice(0, 1)];
    assets.forEach((a) => usedIds.push(a.id));

    const images = [];
    assets.forEach((asset, i) => {
      const filename = `${def.slug}-${i + 1}.jpg`;
      const dest = path.join(PUBLIC_PRODUCTS, filename);
      copyImage(asset, dest);
      images.push(`/products/${filename}`);
      console.log(`✓ ${def.slug} [${i + 1}] ← ${asset.id} ${asset.path} (${asset.productType})`);
    });

    products.push({
      id: `p${index + 1}`,
      slug: def.slug,
      name: def.name,
      category: cat.name,
      categorySlug: cat.slug,
      images,
      description: def.description,
      features: def.features,
      specifications: def.specifications,
      price: def.price,
      salePrice: def.salePrice,
      rating: def.rating,
      reviews: def.reviews,
      stock: def.stock,
      badge: def.badge,
      featured: def.featured,
      bestseller: def.bestseller,
      newArrival: def.newArrival,
      sku,
      libraryIds: assets.map((a) => a.id),
    });
  });

  if (failures.length) {
    console.error("\nFAILED MATCHES:");
    failures.forEach((f) => console.error("  " + f));
    process.exit(1);
  }

  const categoryImages = [
    { slug: "home", query: "floor lamp" },
    { slug: "kitchen-dining", query: "ceramic mug" },
    { slug: "outdoor-leisure", query: "picnic blanket" },
    { slug: "travel-road", query: "canvas weekender bag" },
    { slug: "everyday", query: "leather wallet" },
    { slug: "apparel-accessories", query: "cotton tshirt" },
    { slug: "wellness-fitness", query: "yoga mat" },
    { slug: "tech-workspace", query: "desk lamp" },
    { slug: "gifts", query: "gift box" },
  ];

  categoryImages.forEach((c, i) => {
    const asset = pick(c.query, { seed: 9000 + i, avoid: [] });
    if (!asset) {
      console.warn(`No category image for ${c.slug}`);
      return;
    }
    const dest = path.join(PUBLIC_CATEGORIES, `${c.slug}.jpg`);
    copyImage(asset, dest);
    console.log(`✓ category ${c.slug} ← ${asset.id} ${asset.path}`);
  });

  const body = products
    .map((p) => {
      const optional = [
        p.salePrice != null ? `    salePrice: ${p.salePrice},` : null,
        p.badge ? `    badge: ${jsString(p.badge)},` : null,
        p.featured ? `    featured: true,` : null,
        p.bestseller ? `    bestseller: true,` : null,
        p.newArrival ? `    newArrival: true,` : null,
      ]
        .filter(Boolean)
        .join("\n");

      return `  {
    id: ${jsString(p.id)},
    slug: ${jsString(p.slug)},
    name: ${jsString(p.name)},
    category: ${jsString(p.category)},
    categorySlug: ${jsString(p.categorySlug)},
    images: ${jsString(p.images)},
    description: ${jsString(p.description)},
    features: ${jsString(p.features)},
    specifications: ${formatSpecs(p.specifications)},
    price: ${p.price},
${optional}
    rating: ${p.rating},
    reviews: ${p.reviews},
    stock: ${p.stock},
    sku: ${jsString(p.sku)},
  }`;
    })
    .join(",\n");

  const file = `import { Product } from "@/types";

export const products: Product[] = [
${body},
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter((p) => p.categorySlug === categorySlug);
}

export function getProductsBySlugs(slugs: readonly string[]): Product[] {
  return slugs
    .map((slug) => products.find((p) => p.slug === slug))
    .filter((p): p is Product => p !== undefined);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getBestsellerProducts(): Product[] {
  return products.filter((p) => p.bestseller);
}

export function getNewArrivals(): Product[] {
  return products.filter((p) => p.newArrival);
}

export function getDealProducts(): Product[] {
  return products.filter((p) => p.salePrice);
}

export function searchProducts(query: string): Product[] {
  const q = query.toLowerCase().trim();
  if (!q) return products;
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
  );
}

export function getRelatedProducts(product: Product, limit = 8): Product[] {
  return products
    .filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id)
    .slice(0, limit);
}

export function getEffectivePrice(product: Product): number {
  return product.salePrice ?? product.price;
}
`;

  fs.writeFileSync(OUT_FILE, file);
  console.log(`\nWrote ${products.length} products to data/products.ts`);
  console.log("Used library IDs:", usedIds.join(", "));
}

main();
