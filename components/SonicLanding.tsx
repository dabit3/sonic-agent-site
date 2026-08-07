import BuiltOn from "./BuiltOn";
import FeatureCards from "./FeatureCards";
import FastSection from "./FastSection";
import Footer from "./Footer";
import Hero from "./Hero";
import InstallCta from "./InstallCta";
import OpenSourceBand from "./OpenSourceBand";
import QuoteSection from "./QuoteSection";
import WorksWith from "./WorksWith";

export default function SonicLanding() {
  return (
    <main>
      <Hero />
      <WorksWith />
      <FastSection />
      <FeatureCards />
      <QuoteSection />
      <BuiltOn />
      <OpenSourceBand />
      <InstallCta />
      <Footer />
    </main>
  );
}
