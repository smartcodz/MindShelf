import { FeaturedProducts } from "../components/home/FeaturedProducts";
import { FeaturesStrip } from "../components/home/FeaturesStrip";
import { Hero } from "../components/home/Hero";
import { Newsletter } from "../components/home/Newsletter";

// A page only assembles sections.
// Part 12 adds <UpcomingEvents /> between FeaturedProducts and Newsletter.
export function HomePage() {
  return (
    <>
      <Hero />
      <FeaturesStrip />
      <FeaturedProducts />
      <Newsletter />
    </>
  );
}
