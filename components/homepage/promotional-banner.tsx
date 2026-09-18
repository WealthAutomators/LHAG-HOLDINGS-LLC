import Link from "next/link";
import Image from "next/image";
import { promotionalBanner } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export function PromotionalBanner() {
  return (
    <section className="py-0">
      <Container className="py-16 md:py-20">
        <div className="relative overflow-hidden">
          <div className="relative min-h-[320px] md:min-h-[380px]">
            <Image
              src={promotionalBanner.image}
              alt={promotionalBanner.title}
              fill
              className="object-cover"
              sizes="(max-width: 1400px) 100vw, 1400px"
            />
            <div className="absolute inset-0 bg-primary/55" />
            <div className="relative flex min-h-[320px] flex-col items-start justify-center p-8 md:min-h-[380px] md:p-14 lg:p-16">
              <p className="text-[11px] uppercase tracking-[0.24em] text-white/75">Seasonal note</p>
              <h2 className="font-display mt-3 max-w-xl text-3xl text-white md:text-4xl lg:text-5xl">
                {promotionalBanner.title}
              </h2>
              <p className="mt-4 max-w-lg text-white/85 leading-relaxed">{promotionalBanner.description}</p>
              <Button asChild size="lg" className="mt-8 bg-white text-primary hover:bg-adobe">
                <Link href={promotionalBanner.buttonLink}>{promotionalBanner.buttonText}</Link>
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
