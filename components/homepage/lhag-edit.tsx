"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { lhagEditSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { formatPrice } from "@/lib/format";

export function LhagEdit() {
  const products = getProductsBySlugs(lhagEditSlugs);

  return (
    <section className="border-y border-border bg-muted/50 py-16 md:py-24">
      <Container>
        <SectionHeading
          eyebrow="The LHAG Edit"
          title="A cross-category selection."
          subtitle="Six pieces that represent the store: home objects, outdoor living, travel, and everyday carry — chosen to live together."
          viewMoreLink="/shop"
          viewMoreText="Shop all"
        />
        <div className="grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <Link href={`/product/${product.slug}`} className="group flex h-full flex-col bg-background">
                <div className="relative aspect-[5/4] overflow-hidden bg-muted">
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-accent">
                    {String(index + 1).padStart(2, "0")} · {product.category}
                  </p>
                  <h3 className="font-display mt-2 text-2xl group-hover:text-primary">{product.name}</h3>
                  <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {product.description}
                  </p>
                  <p className="mt-4 text-sm font-semibold">{formatPrice(product.salePrice ?? product.price)}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
