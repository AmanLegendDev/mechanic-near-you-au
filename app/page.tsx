import Nav from "../components/Nav";
import Hero from "../components/Hero";
import FeaturedServices from "../components/FeaturedServices";
import WhyChooseUs from "@/components/WhyChooseUs";
import HowItWorks from "@/components/HowItWorks";
import ServiceAreas from "@/components/ServiceAreas";
import EmergencyAssistance from "@/components/EmergencyAssistance";
import FAQSection from "@/components/FAQSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import LatestBlogs from "@/components/LatestBlogs";


export default function Home() {
  return (
    <>
    
      <Hero/>
      <FeaturedServices/>
      <WhyChooseUs/>
      <HowItWorks/>
      <LatestBlogs/>
      <ServiceAreas/>
      <EmergencyAssistance/>
      <FAQSection/>
      <ContactSection/>
      <Footer />
    </>
  );
}