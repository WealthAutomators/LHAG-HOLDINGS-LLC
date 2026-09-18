import { RotateCcw, Shield, Star, Truck, Mail } from "lucide-react";
import { features } from "@/data/homepage";
import { Container } from "@/components/ui/container";

const iconMap = {
  truck: Truck,
  shield: Shield,
  rotate: RotateCcw,
  headphones: Mail,
  star: Star,
};

export function FeaturesRow() {
  return (
    <section className="border-y border-border bg-card py-12 md:py-14">
      <Container>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          {features.map((feature) => {
            const Icon = iconMap[feature.icon as keyof typeof iconMap] || Truck;
            return (
              <div key={feature.id} className="flex flex-col">
                <Icon className="h-5 w-5 text-accent" />
                <h3 className="mt-4 text-sm font-semibold tracking-wide">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
