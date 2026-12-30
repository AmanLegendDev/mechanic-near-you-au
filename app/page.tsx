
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
import HomePriceList from "@/components/HomePriceList";
import EmergencyAssistance from "@/components/EmergencyAssistance";
import FAQSection from "@/components/FAQSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import QuickCallbackForm from "@/components/QuickCallbackForm";
import MeetYourMechanic from "@/components/MeetYourMechanic";
import WhatsAppPhotoCTA from "@/components/WhatsAppPhotoCTA";

export const dynamic = "force-dynamic";

// ============================================================================
// HOMEPAGE SEO METADATA
// ============================================================================

const HOME_TITLE =
  "Mobile Mechanic Melbourne West | We Come to You, 7 Days";

const HOME_DESCRIPTION =
  "Car trouble in Melbourne's west? A qualified mobile mechanic comes to your home or work, often same day. Upfront prices, rated 4.9 on Google. 0406 396 397.";

export const metadata: Metadata = {
  title: HOME_TITLE,

  description: HOME_DESCRIPTION,

  alternates: {
    canonical: "https://www.mechanicnearyou.com.au/",
  },

  openGraph: {
    type: "website",

    locale: "en_AU",

    siteName: "Mechanic Near You",

    title: HOME_TITLE,

    description: HOME_DESCRIPTION,

    url: "https://www.mechanicnearyou.com.au/",

    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Mechanic Near You - Mobile Mechanic Melbourne West",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: HOME_TITLE,

    description: HOME_DESCRIPTION,

    images: ["/og-image.jpg"],
  },
};

// ============================================================================
// HOMEPAGE FAQ DATA
// Keep these answers aligned with the questions shown in the FAQ section.
// ============================================================================

const HOME_FAQS = [
  {
    question: "How much does a mobile mechanic cost in Melbourne's west?",

    answer:
      "Starting prices are $149 for a general service, $179 for a logbook service and $110 for a car battery replacement. Your exact price depends on your vehicle and the parts required. We confirm the price before work starts.",
  },

  {
    question: "Is a mobile mechanic more expensive than a workshop?",

    answer:
      "Our prices are designed to be competitive with local workshops, and mobile servicing can save you the inconvenience of arranging a tow, finding a lift or waiting at a workshop.",
  },

  {
    question: "Can you come today?",

    answer:
      "Same-day visits are often available, depending on the day's bookings and parts availability. Call 0406 396 397 to confirm a suitable time.",
  },

  {
    question: "My car won't start. Do I need a tow?",

    answer:
      "Usually not. We can test the battery, starter motor and alternator where your car is parked and carry out suitable repairs on-site. If your vehicle needs workshop repairs, we will explain that.",
  },

  {
    question: "Will a mobile logbook service affect my new-car warranty?",

    answer:
      "You do not generally have to use a dealer for scheduled servicing to maintain your manufacturer's warranty. Servicing must follow the manufacturer's requirements and use suitable parts and fluids. Check any separate extended-warranty terms before booking.",
  },

  {
    question: "Which cars do you work on?",

    answer:
      "We service petrol, diesel and hybrid vehicles, including hatchbacks, sedans, SUVs, 4WDs, utes, vans and light commercial vehicles, subject to the work required.",
  },

  {
    question: "When are you open?",

    answer:
      "Mechanic Near You lists service availability from 7 am to 9 pm, seven days a week. Call 0406 396 397 to confirm availability for your booking.",
  },
];

// ============================================================================
// HOMEPAGE
// ============================================================================

export default async function Home() {
  await connectDB();

  const [featuredServices, latestBlogs, allServices] = await Promise.all([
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
      .select(
        "slug title shortDescription featuredImage"
      )
      .sort({ createdAt: -1 })
      .limit(3)
      .lean(),

    Service.find({
      status: "active",
    })
      .select("slug title startingPrice")
      .sort({ displayOrder: 1 })
      .lean(),
  ]);

  const priceList = allServices.map((service) => ({
    slug: String(service.slug),
    title: String(service.title),
    startingPrice: service.startingPrice ? String(service.startingPrice) : undefined,
  }));

  // Convert database documents into plain objects for client components.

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
      {/* SEO STRUCTURED DATA */}

      <WebPageSchema
        title={HOME_TITLE}
        description={HOME_DESCRIPTION}
        url="https://www.mechanicnearyou.com.au/"
      />

      <FAQSchema faqs={HOME_FAQS} />

      {/* HERO */}

      <Hero />

      {/* QUICK CALL-BACK FORM */}

      <QuickCallbackForm />

      {/* FEATURED SERVICES */}

      <FeaturedServices services={services} />

      {/* WHY CHOOSE US */}

      <WhyChooseUs />

      <MeetYourMechanic />

      {/* HOW IT WORKS */}

      <HowItWorks />

      {/* PRICE LIST AND SUBURBS */}

      <HomePriceList services={priceList} />

      <section className="px-6 pb-20 lg:px-8">
        <WhatsAppPhotoCTA />
      </section>

      {/* LATEST BLOGS */}

      <LatestBlogs blogs={blogs} />

      {/* GOOGLE REVIEWS */}

      <GoogleReviewsSection />

      {/* SERVICE AREAS */}

      <ServiceAreas />

      {/* EMERGENCY ASSISTANCE */}

      <EmergencyAssistance />

      {/* FREQUENTLY ASKED QUESTIONS */}

      <FAQSection />

      {/* CONTACT */}

      <ContactSection />

      {/* FOOTER */}

      <Footer />
    </>
  );
}
