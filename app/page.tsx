import type { Metadata } from "next";

import WebPageSchema from "@/components/seo/WebPageSchema";
import FAQSchema from "@/components/seo/FAQSchema";

import { connectDB } from "@/app/lib/db";
import Service from "@/models/Service";
import Blog from "@/models/Blog";

import Hero from "@/components/Hero";
import FeaturedServices from "@/components/FeaturedServices";
import WhyChooseUs from "@/components/WhyChooseUs";
import HowItWorks from "@/components/HowItWorks";
import LatestBlogs from "@/components/LatestBlogs";
import GoogleReviewsSection from "@/components/GoogleReviewsSection";
import ServiceAreas from "@/components/ServiceAreas";
import EmergencyAssistance from "@/components/EmergencyAssistance";
import FAQSection from "@/components/FAQSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

// ============================================================================
// SEO METADATA
// ============================================================================

export const metadata: Metadata = {
  title: "Mobile Mechanic Melbourne | Same-Day Car Repairs",

  description:
    "Need a mobile mechanic near you in Melbourne? We come to your home or workplace across Wyndham Vale, Werribee, Tarneit & Point Cook. Same-day service.",

  alternates: {
    canonical: "https://mechanicnearyou.com.au",
  },

  openGraph: {
    title: "Mobile Mechanic Melbourne | Mechanic Near You",

    description:
      "Professional mobile mechanic services across Melbourne and the Wyndham region.",

    url: "https://mechanicnearyou.com.au",

    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Mechanic Near You",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "Mobile Mechanic Melbourne | Mechanic Near You",

    description:
      "Professional mobile mechanic services across Melbourne and the Wyndham region.",

    images: ["/og-image.jpg"],
  },
};

// ============================================================================
// HOMEPAGE FAQ DATA
// ============================================================================

const HOME_FAQS = [
  {
    question: "Do you provide mobile mechanic services across Melbourne?",
    answer:
      "Yes. We provide professional mobile mechanic services across Melbourne and surrounding suburbs including Wyndham Vale, Werribee, Tarneit, Point Cook and Hoppers Crossing.",
  },
  {
    question: "Can I book a mechanic online?",
    answer:
      "Yes. You can easily book a mobile mechanic online through our booking system.",
  },
  {
    question: "Do you offer roadside assistance?",
    answer:
      "Yes. We provide roadside assistance, battery replacement, diagnostics and emergency repairs.",
  },
];

// ============================================================================
// HOMEPAGE
// ============================================================================

export default async function Home() {
  await connectDB();

  const [featuredServices, latestBlogs] = await Promise.all([
    Service.find({
      featured: true,
      status: "active",
    })
      .select(
        "slug title shortDescription startingPrice featuredImage"
      )
      .sort({ displayOrder: 1 })
      .lean(),

    Blog.find({
      status: "published",
    })
      .select("slug title shortDescription featuredImage")
      .sort({ createdAt: -1 })
      .limit(3)
      .lean(),
  ]);

  // ==========================================================================
  // Convert database results into minimal plain objects.
  // This avoids JSON.parse(JSON.stringify(...)) on every request.
  // ==========================================================================

  const services = featuredServices.map((service) => ({
    slug: service.slug,
    title: service.title,
    shortDescription: service.shortDescription,
    startingPrice: service.startingPrice,
    featuredImage: service.featuredImage,
  }));

  const blogs = latestBlogs.map((blog) => ({
    slug: blog.slug,
    title: blog.title,
    shortDescription: blog.shortDescription,
    featuredImage: blog.featuredImage,
  }));

  return (
    <>
      {/* SEO */}

      <WebPageSchema
        title="Mobile Mechanic Melbourne | Mechanic Near You"
        description="Professional mobile mechanic services across Melbourne and the Wyndham region."
        url="https://mechanicnearyou.com.au"
      />

      <FAQSchema faqs={HOME_FAQS} />

      {/* HERO */}

      <Hero />

      {/* FEATURED SERVICES */}

      <FeaturedServices services={services} />

      {/* WHY CHOOSE US */}

      <WhyChooseUs />

      {/* HOW IT WORKS */}

      <HowItWorks />

      {/* LATEST BLOGS */}

      <LatestBlogs blogs={blogs} />

      {/* GOOGLE REVIEWS */}

      <GoogleReviewsSection />

      {/* SERVICE AREAS */}

      <ServiceAreas />

      {/* EMERGENCY */}

      <EmergencyAssistance />

      {/* FAQ */}

      <FAQSection />

      {/* CONTACT */}

      <ContactSection />

      {/* FOOTER */}

      <Footer />
    </>
  );
}