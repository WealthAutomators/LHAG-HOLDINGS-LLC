import { HeroBanner } from "@/components/homepage/hero-banner";
import { BrandIntro } from "@/components/homepage/brand-intro";
import { LifestyleCategories } from "@/components/homepage/lifestyle-categories";
import { FeaturedCollection } from "@/components/homepage/featured-collection";
import { EditorialShowcase } from "@/components/homepage/editorial-showcase";
import { NewArrivals } from "@/components/homepage/new-arrivals";
import { LhagEdit } from "@/components/homepage/lhag-edit";
import { LifestyleBand } from "@/components/homepage/lifestyle-band";
import { BestSellers } from "@/components/homepage/best-sellers";
import { CampaignBanner } from "@/components/homepage/campaign-banner";
import { PromotionalBanner } from "@/components/homepage/promotional-banner";
import { AboutSection } from "@/components/homepage/about-section";
import { Newsletter } from "@/components/homepage/newsletter";
import {
  desertHomeSlugs,
  outdoorWeekendSlugs,
  travelEverydaySlugs,
} from "@/data/homepage";

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <BrandIntro />
      <LifestyleCategories />
      <FeaturedCollection />
      <EditorialShowcase />
      <NewArrivals />
      <LhagEdit />
      <LifestyleBand
        eyebrow="Desert Home"
        title="Rooms that hold the light."
        description="Lamps, textiles, and objects with a warm, architectural presence — made for interiors that open onto the outside."
        image="/banners/home.jpg"
        ctaText="Shop Home"
        ctaLink="/categories/home"
        slugs={desertHomeSlugs}
      />
      <LifestyleBand
        eyebrow="Outdoor + Weekend"
        title="Made for open air."
        description="Picnic, patio, and leisure pieces that work as well on a Saturday as they do on a weeknight terrace."
        image="/banners/outdoor.jpg"
        ctaText="Shop Outdoor + Leisure"
        ctaLink="/categories/outdoor-leisure"
        slugs={outdoorWeekendSlugs}
        reverse
      />
      <LifestyleBand
        eyebrow="Travel + Everyday"
        title="Packed, then used again."
        description="Weekenders, organizers, and daily carry — the same quiet utility at home and on the road."
        image="/banners/travel.jpg"
        ctaText="Shop Travel + Road"
        ctaLink="/categories/travel-road"
        slugs={travelEverydaySlugs}
      />
      <BestSellers />
      <CampaignBanner />
      <PromotionalBanner />
      <AboutSection />
      <Newsletter />
    </>
  );
}
