"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { heroSlides } from "@/data/homepage";
import { Button } from "@/components/ui/button";

export function HeroBanner() {
  const slide = heroSlides[0];

  return (
    <section className="relative w-full overflow-hidden">
      <div className="relative min-h-[72vh] w-full md:min-h-[82vh] lg:min-h-[88vh]">
        <Image
          src={slide.image}
          alt={slide.headline}
          fill
          className="object-cover object-center"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2c2824]/75 via-[#2c2824]/25 to-[#2c2824]/10" />
        <div className="absolute inset-0 flex items-end">
          <div className="mx-auto w-full max-w-[1400px] px-4 pb-20 sm:px-6 md:pb-28 lg:px-8 lg:pb-32">
            <motion.div
              className="max-w-2xl text-white"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-white/80">
                Contemporary lifestyle
              </p>
              <h1 className="font-display mt-4 text-4xl leading-[1.08] sm:text-5xl md:text-6xl lg:text-[4.25rem]">
                {slide.headline}
              </h1>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-white/85 md:text-lg">
                {slide.description}
              </p>
              <div className="mt-8 flex flex-wrap gap-3 pb-2">
                <Button asChild size="lg" className="min-w-40 bg-white text-primary hover:bg-adobe hover:text-foreground">
                  <Link href={slide.ctaLink}>{slide.ctaText}</Link>
                </Button>
                {slide.secondaryCtaText && slide.secondaryCtaLink && (
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="min-w-40 border-white/50 bg-transparent text-white hover:bg-white/10 hover:text-white"
                  >
                    <Link href={slide.secondaryCtaLink}>{slide.secondaryCtaText}</Link>
                  </Button>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
