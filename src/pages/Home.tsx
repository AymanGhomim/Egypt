import Hero from "@/sections/Hero";
import EditorialIntro from "@/sections/EditorialIntro";
import FeaturedAntiquities from "@/sections/FeaturedAntiquities";
import FeaturedArticles from "@/sections/FeaturedArticles";
import Timeline from "@/sections/Timeline";
import FeaturedProducts from "@/sections/FeaturedProducts";
import Testimonials from "@/sections/Testimonials";
import Newsletter from "@/sections/Newsletter";

export default function Home() {
  return (
    <main>
      <Hero />
      <EditorialIntro />
      <FeaturedAntiquities />
      <FeaturedArticles />
      <Timeline />
      <FeaturedProducts />
      <Testimonials />
      <Newsletter />
    </main>
  );
}
