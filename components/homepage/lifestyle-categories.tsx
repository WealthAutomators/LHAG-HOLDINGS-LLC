"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { categories } from "@/data/categories";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

const lifestyleOrder = [
  "home",
  "kitchen-dining",
  "outdoor-leisure",
  "travel-road",
  "everyday",
  "apparel-accessories",
  "wellness-fitness",
  "tech-workspace",
  "gifts",
];

export function LifestyleCategories() {
  const items = lifestyleOrder
    .map((slug) => categories.find((c) => c.slug === slug))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  return (
    <section className="py-16 md:py-24">
      <Container>
        <SectionHeading
          eyebrow="Shop by Lifestyle"
          title="Nine ways in."
          subtitle="Home, outdoor, travel, and the in-between — browse by how you actually live."
          centered
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.04 }}
            >
              <Link
                href={`/categories/${category.slug}`}
                className="group relative block overflow-hidden bg-muted"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2c2824]/70 via-[#2c2824]/15 to-transparent" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
                  <h3 className="font-display text-2xl text-white">{category.name}</h3>
                  <p className="mt-1 max-w-sm text-sm text-white/80">{category.description}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
