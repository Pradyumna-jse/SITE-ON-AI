import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import StatsBar from "@/components/StatsBar";
import DashboardPreview from "@/components/DashboardPreview";
import AIMonitoring from "@/components/AIMonitoring";
import ProcessingInfo from "@/components/ProcessingInfo";
import TopFeatures from "@/components/TopFeatures";
import TrustSection from "@/components/TrustSection";
import FAQ from "@/components/FAQ";
import CTASection from "@/components/CTASection";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <StatsBar />
      <DashboardPreview />
      <AIMonitoring />
      <ProcessingInfo />
      <TopFeatures />
      <TrustSection />
      <FAQ />
      <CTASection />
      <Testimonials />
      <Footer />
    </div>
  );
};

export default Index;
