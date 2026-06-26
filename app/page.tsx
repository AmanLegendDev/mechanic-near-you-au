export const dynamic = "force-dynamic";
import { connectDB } from "@/app/lib/db";
import Service from "@/models/Service";
import Blog from "@/models/Blog";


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
import GoogleReviewsSection from "@/components/GoogleReviewsSection";
export default async function Home() {

  await connectDB();

const featuredServices = await Service.find({
  featured: true,
  status: "active",
})
.sort({ displayOrder: 1 })
.lean();

 console.log(
  "FEATURED SERVICES COUNT:",
  featuredServices.length
);

const latestBlogs =
 await Blog.find({
   status:"published"
 })
 .sort({
   createdAt:-1
 })
 .limit(2)
 .lean();


  return (
    <>
    
      <Hero/>
    <FeaturedServices
        services={JSON.parse(
          JSON.stringify(
            featuredServices
          )
        )}
      />
      <WhyChooseUs/>
      <HowItWorks/>
      <LatestBlogs
 blogs={JSON.parse(
  JSON.stringify(
   latestBlogs
  )
 )}
/>
<GoogleReviewsSection />
      <ServiceAreas/>
      <EmergencyAssistance/>
      <FAQSection/>
      <ContactSection/>
      <Footer />
    </>
  );
}