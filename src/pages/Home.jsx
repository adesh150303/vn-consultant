import Hero from "../components/Hero";
import Stats from "../components/Stats";
import WhyChooseUs from "../components/WhyChooseUs";
import AboutPreview from "../components/AboutPreview";
import ServicesPreview from "../components/ServicesPreview";
import FeaturedProjects from "../components/FeaturedProjects";
import CTASection from "../components/CTASection";

function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <WhyChooseUs />
      <AboutPreview />
      <ServicesPreview />
      <FeaturedProjects />
      <CTASection />
    </>
  );
}

export default Home;