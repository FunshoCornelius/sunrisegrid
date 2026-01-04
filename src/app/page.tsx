import SolarFeatures from "@/app/(sections)/extra-features";
import HeroSection from "@/app/(sections)/hero-section";
import BentoGrid from "@/components/kokonutui/bento-grid";
import OurProducts from "./(sections)/our-products";
import CTABanner from "./(sections)/cta-banner";
import Referral from "./(sections)/referral";
import AboutSection from "./(sections)/about";
import ContactSection from "./(sections)/contact";

function Page() {
  return (
    <div className="min-h-screen w-full bg-background">
      {/* Hero Section with Video Background */}
      <section className="relative min-h-screen">
        {/* Video Background - Contained to hero */}
        <div className="absolute inset-0 z-0">
          <video
            src="/videos/gelb-solar-header.mp4"
            className="w-full h-full object-cover"
            autoPlay
            loop
            muted
            playsInline
          />
          {/* Dark overlay */}
          <div className="absolute inset-0 bg-black/70" />

          {/* Gradient that fades to background */}
          <div className="absolute inset-0 bg-linear-to-b from-black/50 via-transparent to-background" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10">
          <HeroSection />
        </div>
      </section>
      {/* Rest of the page with proper background */}
      <AboutSection />
      <SolarFeatures />
      <BentoGrid />
      <OurProducts />
      <Referral />
      <CTABanner />
      <ContactSection />
    </div>
  );
}

export default Page;
