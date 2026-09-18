"use client";

import { motion } from "framer-motion";
import { brandIntro } from "@/data/homepage";
import { Container } from "@/components/ui/container";

export function BrandIntro() {
  return (
    <section className="border-b border-border bg-card">
      <Container className="py-16 md:py-24">
        <motion.div
          className="mx-auto max-w-3xl text-center"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-accent">
            {brandIntro.eyebrow}
          </p>
          <h2 className="font-display mt-4 text-3xl leading-tight md:text-4xl lg:text-[2.75rem]">
            {brandIntro.title}
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {brandIntro.description}
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
