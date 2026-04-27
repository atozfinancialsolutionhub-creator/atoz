import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ExpertSection from "@/components/ExpertSection";
import ServicesSection from "@/components/ServicesSection";
import YouTubeSection from "@/components/YouTubeSection";
import LeadFormSection from "@/components/LeadFormSection";
import AboutSection from "@/components/AboutSection";
import WhyUsSection from "@/components/WhyUsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const Index = () => (
  <div className="min-h-screen">
    <Navbar />
    <HeroSection />
    <ExpertSection />
    <ServicesSection />
    <YouTubeSection />
    <LeadFormSection />
    <AboutSection />
    <WhyUsSection />
    <ContactSection />
    <Footer />
    <WhatsAppButton />
  </div>
);

export default Index;
