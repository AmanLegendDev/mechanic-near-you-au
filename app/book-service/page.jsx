import { Suspense } from "react";
import { Mail, Phone } from "lucide-react";

import Nav from "@/components/Nav";
import BookingForm from "@/components/booking/BookingForm";
import Footer from "@/components/Footer";
import QuickCallbackForm from "@/components/QuickCallbackForm";

import WebPageSchema from "@/components/seo/WebPageSchema";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import FAQSchema from "@/components/seo/FAQSchema";

export const metadata = {
  title: "Book Mobile Mechanic Melbourne",

  description:
    "Book a mobile mechanic in Melbourne's west and Geelong. Car servicing, brakes, batteries and diagnostics at your home or work, 7 days, 7am to 9pm.",

  alternates: {
    canonical: "https://www.mechanicnearyou.com.au/book-service",
  },

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    type: "website",
    url: "https://www.mechanicnearyou.com.au/book-service",
    title: "Book Mobile Mechanic Melbourne | Mechanic Near You",

    description:
      "Book a trusted mobile mechanic online for fast and professional vehicle repairs across Melbourne.",

    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Book Mobile Mechanic",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Book Mobile Mechanic Melbourne",

    description:
      "Schedule your mobile mechanic appointment online.",

    images: ["/og-image.jpg"],
  },
};

const bookingFaqs = [
  {
    question: "How do I book a mobile mechanic?",
    answer:
      "Complete the online booking form with your vehicle details, preferred date and service. We'll contact you to confirm your booking.",
  },
  {
    question: "Do you provide same-day bookings?",
    answer:
      "Same-day appointments are available depending on availability and your location.",
  },
  {
    question: "Which areas do you cover?",
    answer:
      "We provide mobile mechanic services across Melbourne and surrounding suburbs including Wyndham Vale, Tarneit, Werribee, Point Cook and Hoppers Crossing.",
  },
];

const webPageSchema = {
  title: "Book Mobile Mechanic Melbourne | Mechanic Near You",
  description:
    "Book a trusted mobile mechanic online across Melbourne and the Wyndham region.",
  url: "https://www.mechanicnearyou.com.au/book-service",
};

const breadcrumbItems = [
  {
    name: "Home",
    url: "https://www.mechanicnearyou.com.au",
  },
  {
    name: "Book Service",
    url: "https://www.mechanicnearyou.com.au/book-service",
  },
];

export default function BookServicePage() {
  return (
    <>
      {/* SEO */}

      <WebPageSchema
        title={webPageSchema.title}
        description={webPageSchema.description}
        url={webPageSchema.url}
      />

      <BreadcrumbSchema items={breadcrumbItems} />

      <FAQSchema faqs={bookingFaqs} />

      <Nav />

      <main className="relative min-h-screen overflow-hidden bg-[#0B1220] text-white">
        {/* Background Effects */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 h-[500px] w-[500px] rounded-full bg-blue-500/10 blur-[50px]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-[300px] h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-[50px]"
        />

        <section className="relative container mx-auto max-w-7xl px-4 pb-24 pt-32 lg:pt-40">
          {/* Hero */}

          <div className="mx-auto max-w-4xl text-center">
            <span className="inline-flex rounded-full border border-blue-500/20 bg-blue-500/10 px-5 py-2 text-sm font-medium text-blue-300">
              Professional Mobile Mechanic Service
            </span>

            <h1 className="mt-6 text-4xl font-bold tracking-tight md:text-6xl">
              Book A Mobile Mechanic
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-400">
              Fast repairs, professional diagnostics and trusted mobile
              mechanics delivered directly to your location.
            </p>
          </div>

          {/* Trust Bar */}

          <div className="mx-auto mt-12 max-w-5xl rounded-[28px] border border-white/10 bg-white/[0.03] p-3">
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              <div className="rounded-2xl bg-white/[0.03] p-4 text-center">
                <p className="text-lg font-semibold text-white">
                  Same Day
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  Service Available
                </p>
              </div>

              <div className="rounded-2xl bg-white/[0.03] p-4 text-center">
                <p className="text-lg font-semibold text-white">
                  Experienced
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  Skilled Mechanics
                </p>
              </div>

              <div className="rounded-2xl bg-white/[0.03] p-4 text-center">
                <p className="text-lg font-semibold text-white">
                  Qualified
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  Expert Mechanics
                </p>
              </div>

              <div className="rounded-2xl bg-white/[0.03] p-4 text-center">
                <p className="text-lg font-semibold text-white">
                  Transparent
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  Fair Pricing
                </p>
              </div>
            </div>
          </div>

          

          {/* Main Booking Section */}

          <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_360px]">
            {/* Booking Form */}

            <div className="rounded-[32px] border border-white/10 bg-gradient-to-b from-white/[0.04] to-white/[0.02] p-6 md:p-10">
              <Suspense
                fallback={
                  <div
                    aria-hidden="true"
                    className="min-h-[520px] animate-pulse rounded-[28px] border border-white/10 bg-white/[0.03]"
                  />
                }
              >
                <BookingForm />
              </Suspense>
            </div>

            

            {/* Sidebar */}

            <aside className="sticky top-28 h-fit">
              <div className="rounded-[32px] border border-white/10 bg-gradient-to-b from-white/[0.04] to-white/[0.02] p-7">
                <h2 className="text-2xl font-semibold">
                  Why Choose Us
                </h2>

                <div className="mt-8 space-y-5 text-slate-300">
                  <div>✓ Mobile service at your location</div>

                  <div>✓ Experienced local mechanics</div>

                  <div>✓ Same-day availability</div>

                  <div>✓ Clear communication</div>

                  <div>✓ No unnecessary upselling</div>
                </div>

                
<div className="mt-8 rounded-3xl border border-blue-500/20 bg-blue-500/10 p-5">
  <p className="text-sm font-medium text-slate-400">
    Need help with your booking?
  </p>

  <p className="mt-2 text-2xl font-bold text-white">
    We&apos;re Here to Help
  </p>

  <div className="mt-4 flex flex-col gap-4">
    <a
      href="tel:+61406396397"
      aria-label="Call Mechanic Near You on +61 406 396 397"
      className="flex items-center gap-3 text-lg font-semibold text-blue-400 transition hover:text-blue-300"
    >
      <Phone size={19} />
      +61 406 396 397
    </a>

    <a
      href="mailto:booking@mechanicnearyou.com.au"
      aria-label="Email Mechanic Near You booking team"
      className="flex items-center gap-3 break-all text-sm font-medium text-blue-400 transition hover:text-blue-300"
    >
     
      <Mail size={19} className="shrink-0" />
      booking@mechanicnearyou.com.au
    </a>
  </div>

  <p className="mt-4 text-xs leading-5 text-slate-400">
    Contact us for booking enquiries, appointment updates or assistance.
  </p>
</div>

              </div>
            </aside>
          </div>
          {/* Booking Information */}

<section className="mx-auto mt-20 max-w-5xl">
  <div className="rounded-[32px] border border-white/10 bg-white/[0.03] p-7 md:p-10">
    <div className="max-w-4xl">
      <span className="inline-flex rounded-full border border-blue-500/20 bg-blue-500/10 px-5 py-2 text-sm font-medium text-blue-300">
        MOBILE MECHANIC MELBOURNE
      </span>

      <h2 className="mt-6 text-3xl font-bold tracking-tight md:text-4xl">
        Book a Mobile Mechanic in Melbourne
      </h2>

      <p className="mt-6 text-lg leading-relaxed text-slate-300">
        Need a reliable mechanic without taking your vehicle to a workshop?
        Mechanic Near You provides mobile mechanic services across Melbourne,
        with professional vehicle repairs and servicing carried out at your
        home, workplace or roadside location. Simply complete the booking form
        above with your vehicle and service details, and our team will contact
        you to confirm the appointment.
      </p>

      <p className="mt-5 text-lg leading-relaxed text-slate-300">
        Our mobile mechanics can assist with a wide range of automotive needs,
        including car servicing, vehicle diagnostics, brake repairs, battery
        replacement, starting problems and roadside mechanical assistance.
        Mobile servicing can save you the time and inconvenience of arranging
        a tow or waiting at a traditional workshop.
      </p>

      <h3 className="mt-10 text-2xl font-semibold text-white">
        How Our Mobile Mechanic Booking Works
      </h3>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
          <p className="text-lg font-semibold text-white">
            1. Submit Your Details
          </p>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
            Tell us about your vehicle, required service and preferred
            appointment details using the online booking form.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
          <p className="text-lg font-semibold text-white">
            2. Confirm Your Booking
          </p>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
            Our team reviews your request and contacts you to confirm the
            service requirements, location and appointment availability.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
          <p className="text-lg font-semibold text-white">
            3. We Come to You
          </p>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
            Once confirmed, a mobile mechanic comes to your chosen location to
            carry out the required inspection, servicing or repair.
          </p>
        </div>
      </div>

      <h3 className="mt-10 text-2xl font-semibold text-white">
        Mobile Car Repairs at Your Location
      </h3>

      <p className="mt-5 text-lg leading-relaxed text-slate-300">
        Mechanic Near You services customers across Melbourne and surrounding
        areas, including the Wyndham region, Wyndham Vale, Werribee, Tarneit,
        Point Cook and Hoppers Crossing. Whether your vehicle needs routine
        maintenance, diagnostics or help with an unexpected mechanical
        problem, our mobile service is designed to bring professional
        automotive assistance directly to you.
      </p>

      <p className="mt-5 text-lg leading-relaxed text-slate-300">
        If you need urgent assistance or are unsure which service your vehicle
        requires, you can also call our team directly. For scheduled servicing
        or repairs, use the booking form on this page and provide as much
        information about your vehicle and the issue as possible.
      </p>
    </div>
  </div>
</section>
        </section>

        <QuickCallbackForm heading="Short on time? Leave your number and the mechanic will call you" />

        <Footer />
      </main>
    </>
  );
}