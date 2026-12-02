import { company } from "@/data/company";
import { testimonials } from "@/data/testimonials";
import { PageHero, PageSection } from "@/components/ui/page-layout";
import { Container } from "@/components/ui/container";
import { StarRating } from "@/components/ui/star-rating";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";

export const metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <PageHero
        title={`About ${company.name}`}
        description={company.description}
        breadcrumbs={[{ label: "About" }]}
      />

      <Container className="pb-20">
        <div className="grid items-center gap-12 py-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative aspect-[4/5] overflow-hidden bg-muted md:aspect-[5/4]">
            <Image src="/banners/about.jpg" alt={`About ${company.name}`} fill className="object-cover" sizes="50vw" />
          </div>
          <PageSection title="How we think about the catalog">
            <p>
              {company.name} is a contemporary lifestyle retailer. We gather home objects, outdoor living
              pieces, travel goods, and everyday essentials that share a temperament: warm materials,
              practical scale, and a calm visual presence.
            </p>
            <p className="mt-4">
              The desert Southwest informs the atmosphere — strong light, indoor/outdoor living, earth
              tones — not a fictional heritage story. We do not claim ranch roots, founding myths, or
              awards. The shop is simply a considered assortment for the way people actually live.
            </p>
            <p className="mt-4">
              If a piece does not earn a place on a table, in a bag, or on a patio, it does not belong
              here.
            </p>
          </PageSection>
        </div>

        <div className="grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
          {[
            { title: "Home + outside", desc: "Objects that move between a living room and a patio without changing register." },
            { title: "Useful first", desc: "Design that holds up to daily use — not display pieces that never leave a shelf." },
            { title: "Quiet materials", desc: "Ceramic, linen, wood, canvas, and metal in a warm, restrained palette." },
            { title: "One checkout", desc: "Home, travel, and everyday in a single cart. Straightforward shipping and returns." },
          ].map(({ title, desc }) => (
            <div key={title} className="bg-card p-8">
              <h3 className="font-display text-xl">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>

        <PageSection title="What customers say" className="mt-16">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.slice(0, 6).map((t) => (
              <div key={t.id} className="border border-border bg-card p-6">
                <StarRating rating={t.rating} showCount={false} size="md" />
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">&ldquo;{t.text}&rdquo;</p>
                <p className="mt-4 text-sm font-medium">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.location}</p>
              </div>
            ))}
          </div>
        </PageSection>

        <div className="mt-12 text-center">
          <Button asChild size="lg">
            <Link href="/shop">Shop the Collection</Link>
          </Button>
        </div>
      </Container>
    </>
  );
}
