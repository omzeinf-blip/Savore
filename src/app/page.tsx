import { Hero } from "@/components/home/Hero";
import { ChefSignature } from "@/components/home/ChefSignature";
import { FeaturedDishes } from "@/components/home/FeaturedDishes";
import { SeasonalPreview } from "@/components/home/SeasonalPreview";
import { DiningExperience } from "@/components/home/DiningExperience";
import { AwardsTimeline } from "@/components/ui/AwardsTimeline";
import { Testimonials } from "@/components/home/Testimonials";
import { ReservationCTA } from "@/components/home/ReservationCTA";
import { InstagramFeed } from "@/components/home/InstagramFeed";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ChefSignature />
      <FeaturedDishes />
      <SeasonalPreview />
      <DiningExperience />
      <AwardsTimeline />
      <Testimonials />
      <ReservationCTA />
      <InstagramFeed />
    </>
  );
}
