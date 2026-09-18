import { Category } from "@/types";
import { products } from "./products";

function count(slug: string): number {
  return products.filter((p) => p.categorySlug === slug).length;
}

export const categories: Category[] = [
  {
    id: "1",
    slug: "home",
    name: "Home",
    image: "/categories/home.jpg",
    description: "Lighting, textiles, storage, and objects for a calm, contemporary interior.",
    productCount: count("home"),
  },
  {
    id: "2",
    slug: "kitchen-dining",
    name: "Kitchen + Dining",
    image: "/categories/kitchen-dining.jpg",
    description: "Tableware, drinkware, and kitchen tools for everyday meals and outdoor entertaining.",
    productCount: count("kitchen-dining"),
  },
  {
    id: "3",
    slug: "outdoor-leisure",
    name: "Outdoor + Leisure",
    image: "/categories/outdoor-leisure.jpg",
    description: "Patio, picnic, and weekend pieces made for open air and slower days.",
    productCount: count("outdoor-leisure"),
  },
  {
    id: "4",
    slug: "travel-road",
    name: "Travel + Road",
    image: "/categories/travel-road.jpg",
    description: "Weekenders, organizers, and road-trip essentials that pack cleanly and travel well.",
    productCount: count("travel-road"),
  },
  {
    id: "5",
    slug: "everyday",
    name: "Everyday",
    image: "/categories/everyday.jpg",
    description: "Carry, organization, and personal utility for the rhythm of ordinary days.",
    productCount: count("everyday"),
  },
  {
    id: "6",
    slug: "apparel-accessories",
    name: "Apparel + Accessories",
    image: "/categories/apparel-accessories.jpg",
    description: "Contemporary basics, lightweight layers, and accessories with a quiet profile.",
    productCount: count("apparel-accessories"),
  },
  {
    id: "7",
    slug: "wellness-fitness",
    name: "Wellness + Fitness",
    image: "/categories/wellness-fitness.jpg",
    description: "Recovery, hydration, and at-home movement — practical pieces for a daily practice.",
    productCount: count("wellness-fitness"),
  },
  {
    id: "8",
    slug: "tech-workspace",
    name: "Tech + Workspace",
    image: "/categories/tech-workspace.jpg",
    description: "Desk accessories, charging, and useful technology for a considered workspace.",
    productCount: count("tech-workspace"),
  },
  {
    id: "9",
    slug: "gifts",
    name: "Gifts",
    image: "/categories/gifts.jpg",
    description: "Curated home, travel, and personal gifts — useful objects, ready to give.",
    productCount: count("gifts"),
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
