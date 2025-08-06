import HeroSection from "../components/hero-section";
import SmartFeatures from "../components/smart-features";
import Header from "../components/header";
import Footer from "../components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <SmartFeatures />
      <Footer />
    </div>
  );
}
