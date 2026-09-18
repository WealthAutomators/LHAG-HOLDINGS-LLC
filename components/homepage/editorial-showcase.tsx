"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { editorialShowcase } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/format";

export function EditorialShowcase() {
  const products = getProductsBySlugs(editorialShowcase.productSlugs);

  return (
    <section className="bg-card py-16 md:py-24">
      <Container>
        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          <motion.div
            className="relative min-h-[420px] overflow-hidden lg:col-span-7"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Image
              src={editorialShowcase.image}
              alt={editorialShowcase.title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 58vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2c2824]/70 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-8 md:p-10">
              <p className="text-[11px] uppercase tracking-[0.22em] text-white/75">Editorial</p>
              <h2 className="font-display mt-3 max-w-md text-3xl text-white md:text-4xl">
                {editorialShowcase.title}
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-white/85">
                {editorialShowcase.description}
              </p>
              <Button asChild size="lg" className="mt-6 bg-white text-primary hover:bg-adobe">
                <Link href={editorialShowcase.ctaLink}>{editorialShowcase.ctaText}</Link>
              </Button>
            </div>
          </motion.div>
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            {products.map((product) => (
              <Link
                key={product.id}
                href={`/product/${product.slug}`}
                className="group flex gap-4 border-b border-border pb-6 last:border-0 last:pb-0"
              >
                <div className="relative h-28 w-24 shrink-0 overflow-hidden bg-muted sm:h-32 sm:w-28">
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="112px"
                  />
                </div>
                <div className="flex flex-col justify-center">
                  <p className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                    {product.category}
                  </p>
                  <h3 className="mt-1 font-display text-xl group-hover:text-primary">{product.name}</h3>
                  <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{product.description}</p>
                  <p className="mt-3 text-sm font-semibold">
                    {formatPrice(product.salePrice ?? product.price)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
