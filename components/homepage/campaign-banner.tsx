"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { campaignBanner } from "@/data/homepage";
import { Button } from "@/components/ui/button";

export function CampaignBanner() {
  return (
    <section className="relative min-h-[62vh] w-full overflow-hidden md:min-h-[70vh]">
      <Image
        src={campaignBanner.image}
        alt={campaignBanner.title}
        fill
        className="object-cover object-center"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-[#2c2824]/45" />
      <div className="absolute inset-0 flex items-center">
        <motion.div
          className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="max-w-xl text-white">
            <p className="text-[11px] uppercase tracking-[0.28em] text-white/80">{campaignBanner.eyebrow}</p>
            <h2 className="font-display mt-4 text-4xl md:text-5xl">{campaignBanner.title}</h2>
            <p className="mt-4 text-base leading-relaxed text-white/85">{campaignBanner.description}</p>
            <Button asChild size="lg" className="mt-8 bg-white text-primary hover:bg-adobe">
              <Link href={campaignBanner.ctaLink}>{campaignBanner.ctaText}</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
