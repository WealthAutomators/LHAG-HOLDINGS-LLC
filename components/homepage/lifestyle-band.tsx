"use client";

import Image from "next/image";
import Link from "next/link";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/product/product-card";

interface LifestyleBandProps {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  ctaText: string;
  ctaLink: string;
  slugs: readonly string[];
  reverse?: boolean;
}

export function LifestyleBand({
  eyebrow,
  title,
  description,
  image,
  ctaText,
  ctaLink,
  slugs,
  reverse = false,
}: LifestyleBandProps) {
  const products = getProductsBySlugs(slugs).slice(0, 4);

  return (
    <section className="py-16 md:py-20">
      <Container>
        <div className={`grid items-center gap-10 lg:grid-cols-12 lg:gap-14 ${reverse ? "" : ""}`}>
          <div className={`lg:col-span-5 ${reverse ? "lg:order-2" : ""}`}>
            <div className="relative aspect-[4/5] overflow-hidden bg-muted">
              <Image src={image} alt={title} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 42vw" />
            </div>
          </div>
          <div className={`lg:col-span-7 ${reverse ? "lg:order-1" : ""}`}>
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-accent">{eyebrow}</p>
            <h2 className="font-display mt-3 text-3xl md:text-4xl">{title}</h2>
            <p className="mt-4 max-w-lg text-muted-foreground leading-relaxed">{description}</p>
            <Button asChild className="mt-6" variant="outline">
              <Link href={ctaLink}>{ctaText}</Link>
            </Button>
            <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
