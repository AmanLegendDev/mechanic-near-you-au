
import Image from "next/image";
import Link from "next/link";

import FAQSchema from "@/components/seo/FAQSchema";
import WebPageSchema from "@/components/seo/WebPageSchema";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";

import { connectDB } from "@/app/lib/db";
import Service from "@/models/Service";

import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const dynamic = "force-dynamic";

const SITE_URL = "https://www.mechanicnearyou.com.au";
const PAGE_URL = `${SITE_URL}/services`;
const PHONE = "0406 396 397";
const PHONE_LINK = "tel:+61406396397";

export const metadata = {
  title: "Mobile Car Service & Repairs Melbourne West | Price List",
  description:
    "Every mobile mechanic service with its starting price: servicing from $149, batteries from $110, brakes from $149. We come to you across Melbourne's west.",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    title: "Mobile Car Service & Repairs Melbourne West | Price List",
    description:
      "Explore mobile car servicing and repairs across Melbourne's west, with starting prices and usual service times.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Mobile car servicing and repairs in Melbourne's west",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mobile Car Service & Repairs Melbourne West | Price List",
    description:
      "Starting prices for mobile car servicing and repairs across Melbourne's west.",
    images: ["/og-image.jpg"],
  },
};

const serviceFaqs = [
  {
    question: "What mobile mechanic services do you provide?",
    answer:
      "Mechanic Near You offers mobile automotive services including car servicing, logbook servicing, battery replacement, brake repairs, inspections and other repairs. Availability depends on your vehicle, location and the work required.",
  },
  {
    question: "Can you come to my home or workplace?",
    answer:
      "Appointments can be arranged at your home, workplace or another suitable location, depending on your address and the service required. Confirm your location when booking.",
  },
  {
    question: "How much does a mobile mechanic cost?",
    answer:
      "Starting prices are listed on this page and on individual service cards where available. The final price depends on your vehicle and the work required. Confirm the price before authorising any work.",
  },
  {
    question: "Are same-day appointments available?",
    answer:
      "Same-day appointments may be available depending on the schedule, your location, the work required and parts availability. Call to check current availability.",
  },
  {
    question: "Which areas do you cover?",
    answer:
      "Mechanic Near You serves Melbourne's west and surrounding areas. Visit our Locations page to explore listed service areas and confirm coverage for your address.",
  },
  {
    question: "How do I book a mobile mechanic?",
    answer:
      "Choose a service and select Book Service on its card, or call 0406 396 397. Share your vehicle details, location and the problem so the required work and appointment options can be discussed.",
  },
];

const priceGroups = [
  {
    category: "Servicing",
    services: [
      { name: "General service", price: "$149", time: "1 hour" },
      { name: "Logbook service", price: "$179", time: "2 hours" },
      { name: "Oil change", price: "$119", time: "1 hour" },
      { name: "Transmission service", price: "$149", time: "1 hour" },
      { name: "Coolant replacement", price: "$149", time: "2 hours" },
      { name: "Air and cabin filter replacement", price: "$30", time: "15 minutes" },
    ],
  },
  {
    category: "Starting and electrical",
    services: [
      { name: "Jump start", price: "$70", time: "30 minutes" },
      { name: "Car battery replacement", price: "$110", time: "30 minutes" },
      { name: "Alternator replacement", price: "$299", time: "2 hours" },
      { name: "Starter motor replacement", price: "$299", time: "2 hours" },
      { name: "Oxygen (O2) sensor replacement", price: "$149", time: "30 minutes" },
      { name: "Window motor replacement", price: "$149", time: "1 hour" },
      { name: "Globe and bulb replacement", price: "$20", time: "15 minutes" },
    ],
  },
  {
    category: "Brakes",
    services: [
      { name: "Brake pad and rotor replacement", price: "$149", time: "1 hour" },
      { name: "Brake caliper replacement", price: "$269", time: "2 hours" },
    ],
  },
  {
    category: "Engine, cooling and exhaust",
    services: [
      { name: "Drive belt replacement", price: "$79", time: "30 minutes" },
      { name: "Water pump replacement", price: "$149", time: "1 hour" },
      { name: "Coolant reservoir replacement", price: "$149", time: "3 hours" },
      { name: "Fuel pump replacement", price: "$149", time: "1.5 hours" },
      { name: "Exhaust repair", price: "$149", time: "2 hours" },
      { name: "Catalytic converter replacement", price: "$149", time: "1.5 hours" },
    ],
  },
  {
    category: "Tyres, body and other repairs",
    services: [
      { name: "Tyre puncture repair", price: "$50", time: "30 minutes" },
      { name: "Body trim repair", price: "$179", time: "1 hour" },
      { name: "Bumper repair", price: "$149", time: "2 hours" },
      { name: "Mirror replacement", price: "$149", time: "1 hour" },
      { name: "Wiper blade replacement", price: "$35", time: "15 minutes" },
      { name: "Pre-purchase car inspection", price: "$199", time: "60–90 minutes" },
      { name: "Wrong fuel rescue", price: "$300", time: "1 hour" },
    ],
  },
];

const reasons = [
  {
    number: "01",
    title: "Know the Price Before Work Starts",
    description:
      "Discuss the required work and confirm the price before authorising repairs.",
  },
  {
    number: "02",
    title: "Understand the Cause",
    description:
      "Get a clear explanation of the reported problem and the work recommended for your vehicle.",
  },
  {
    number: "03",
    title: "Convenient Mobile Service",
    description:
      "Arrange an appointment at your home, workplace or another suitable service location.",
  },
  {
    number: "04",
    title: "Straightforward Advice",
    description:
      "Understand the repair options and ask questions before deciding how to proceed.",
  },
];

const bookingSteps = [
  {
    number: "01",
    title: "Tell Us What's Wrong",
    description:
      "Share your vehicle details, location and the service you need.",
  },
  {
    number: "02",
    title: "Discuss Price and Timing",
    description:
      "Confirm the proposed work, pricing and appointment availability.",
  },
  {
    number: "03",
    title: "Arrange a Visit",
    description:
      "Choose a suitable location and appointment for the required service.",
  },
  {
    number: "04",
    title: "Understand the Work",
    description:
      "Ask questions about the work completed and any recommendations.",
  },
];

export default async function ServicesPage() {
  await connectDB();

  const services = await Service.find({ status: "active" })
    .sort({ displayOrder: 1 })
    .lean();

  return (
    <>
      <WebPageSchema
        title="Mobile Car Service & Repairs Melbourne West | Price List"
        description="Every mobile mechanic service with its starting price: servicing from $149, batteries from $110, brakes from $149. We come to you across Melbourne's west."
        url={PAGE_URL}
      />

      <BreadcrumbSchema
        items={[
          { name: "Home", url: SITE_URL },
          { name: "Services", url: PAGE_URL },
        ]}
      />

      <FAQSchema faqs={serviceFaqs} />

      <Nav />

      <main className="min-h-screen bg-[#050505] text-white">
        {/* Hero */}
        <section className="relative overflow-hidden px-6 pb-16 pt-24 sm:pb-20 sm:pt-32 lg:px-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-blue-600/15 blur-[120px]"
          />

          <div className="relative mx-auto max-w-5xl text-center">
            <span className="inline-flex rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-300">
              MOBILE MECHANIC SERVICES
            </span>

            <h1 className="mx-auto mt-7 max-w-4xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl">
              Mobile Car Servicing and Repairs, Priced Up Front
            </h1>

            <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-zinc-400 sm:text-lg">
              Mechanic Near You carries out {services.length} services at your home,
              workplace or roadside across Melbourne&apos;s west. Each one is
              listed below with its starting price and the time it usually
              takes. Your exact price is confirmed before we start.
            </p>

            <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
              <a
                href="#full-price-list"
                className="inline-flex items-center justify-center rounded-2xl bg-blue-600 px-7 py-4 font-semibold text-white transition hover:bg-blue-500"
              >
                View Full Price List
                <span aria-hidden="true" className="ml-2">
                  ↓
                </span>
              </a>

              <a
                href={PHONE_LINK}
                className="inline-flex items-center justify-center rounded-2xl border border-white/15 bg-white/[0.04] px-7 py-4 font-semibold text-white transition hover:bg-white/10"
              >
                Call {PHONE}
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-sm text-zinc-400">
              <span>Mobile service</span>
              <span aria-hidden="true" className="text-blue-400">•</span>
              <span>Upfront pricing</span>
              <span aria-hidden="true" className="text-blue-400">•</span>
              <span>Appointments by arrangement</span>
            </div>
          </div>
        </section>

        {/* Price transparency */}
        <section className="border-y border-white/10 bg-white/[0.02] px-6 py-16 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-5xl">
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
              Clear Pricing
            </span>

            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Nobody likes a mystery invoice
            </h2>

            <div className="mt-6 max-w-4xl space-y-5 text-base leading-8 text-zinc-400 sm:text-lg">
              <p>
                You drop the car off for a service and pick it up with a bill
                twice the size, full of items you never agreed to. Most people
                have been there once, and it is why booking a mechanic feels
                like a risk.
              </p>
              <p>
                So we put our prices on the page. If your car needs more than
                you booked, we show you the part, tell you the cost and wait
                for your answer.
              </p>
            </div>
          </div>
        </section>

        {/* CMS service cards */}
        <section
          id="available-services"
          className="scroll-mt-24 px-6 py-16 sm:py-20 lg:px-8"
        >
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 max-w-3xl">
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
                Find the Right Service
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                Explore Our Mobile Mechanic Services
              </h2>
              <p className="mt-5 text-base leading-8 text-zinc-400 sm:text-lg">
                Browse the services below to find the relevant repair or
                maintenance option. Open a service for more details or start a
                booking directly from its card.
              </p>
            </div>

            {services.length > 0 ? (
              <div className="grid gap-7 sm:grid-cols-2 xl:grid-cols-3">
                {services.map((service) => {
                  const price =
                    service.startingPrice !== null &&
                    service.startingPrice !== undefined &&
                    service.startingPrice !== "" &&
                    Number.isFinite(Number(service.startingPrice))
                      ? `$${Number(service.startingPrice).toLocaleString("en-AU")}`
                      : "Request a quote";

                  return (
                    <article
                      key={String(service._id)}
                      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-[0_20px_60px_rgba(37,99,235,0.12)]"
                    >
                      <Link
                        href={`/services/${service.slug}`}
                        className="relative block h-[230px] overflow-hidden bg-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500"
                        aria-label={`View ${service.title} service details`}
                      >
                        <Image
                          src={service.featuredImage || "/placeholder.jpg"}
                          alt={service.title}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                          className="object-cover transition duration-500 group-hover:scale-105"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

                        {service.featured && (
                          <span className="absolute left-4 top-4 rounded-full border border-blue-400/30 bg-black/70 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-blue-300">
                            Featured
                          </span>
                        )}
                      </Link>

                      <div className="flex flex-1 flex-col p-6">
                        <h3 className="text-xl font-bold leading-snug text-white sm:text-2xl">
                          <Link
                            href={`/services/${service.slug}`}
                            className="transition hover:text-blue-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                          >
                            {service.title}
                          </Link>
                        </h3>

                        <p className="mt-3 line-clamp-3 flex-1 text-sm leading-7 text-zinc-400 sm:text-base">
                          {service.shortDescription}
                        </p>

                        <div className="mt-6 flex items-end justify-between gap-4 border-t border-white/10 pt-5">
                          <div>
                            <p className="text-xs uppercase tracking-wider text-zinc-400">
                              Starting from
                            </p>
                            <p className="mt-1 text-2xl font-bold text-blue-400">
                              {price}
                            </p>
                          </div>

                          {service.estimatedTime && (
                            <div className="text-right">
                              <p className="text-xs uppercase tracking-wider text-zinc-400">
                                Usual time
                              </p>
                              <p className="mt-1 text-sm font-semibold text-white">
                                {service.estimatedTime}
                              </p>
                            </div>
                          )}
                        </div>

                        <div className="mt-7 grid gap-3">
                          <Link
                            href={`/services/${service.slug}`}
                            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 font-semibold text-white transition hover:bg-white/10"
                          >
                            View Service Details
                            <span aria-hidden="true">→</span>
                          </Link>

                          <Link
                            href={`/book-service?service=${encodeURIComponent(String(service._id))}`}
                            className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-500"
                          >
                            Book a Service
                          </Link>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-12 text-center">
                <h3 className="text-xl font-semibold">
                  Services are currently unavailable
                </h3>
                <p className="mx-auto mt-3 max-w-xl leading-7 text-zinc-400">
                  Please call us to discuss your vehicle and the service you
                  need.
                </p>
                <a
                  href={PHONE_LINK}
                  className="mt-6 inline-flex rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-500"
                >
                  Call {PHONE}
                </a>
              </div>
            )}

            <p className="mt-8 text-sm leading-6 text-zinc-400">
              Prices shown are starting prices, not a final quote. The exact
              cost and work required depend on your vehicle and circumstances.
              Confirm the price before authorising any work.
            </p>
          </div>
        </section>

        {/* Full price list */}
        <section
          id="full-price-list"
          className="scroll-mt-24 border-y border-white/10 bg-white/[0.02] px-6 py-16 sm:py-20 lg:px-8"
        >
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
                Service Pricing
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                Full price list
              </h2>
              <p className="mt-5 text-base leading-8 text-zinc-400 sm:text-lg">
                Compare starting prices and usual service times by category.
                Actual timing and pricing can vary depending on the vehicle,
                parts and work required.
              </p>
            </div>

            <div className="space-y-10">
              {priceGroups.map((group) => (
                <section key={group.category} aria-label={group.category}>
                  <h3 className="mb-4 text-xl font-bold text-white sm:text-2xl">
                    {group.category}
                  </h3>

                  <div className="overflow-hidden rounded-2xl border border-white/10">
                    <div className="overflow-x-auto">
                      <table className="w-full min-w-[560px] border-collapse text-left">
                        <thead className="bg-white/[0.06]">
                          <tr>
                            <th scope="col" className="px-5 py-4 text-sm font-semibold text-zinc-200">
                              Service
                            </th>
                            <th scope="col" className="px-5 py-4 text-sm font-semibold text-zinc-200">
                              Starting price
                            </th>
                            <th scope="col" className="px-5 py-4 text-sm font-semibold text-zinc-200">
                              Usual time
                            </th>
                            <th scope="col" className="px-5 py-4 text-sm font-semibold text-zinc-200">
                              Action
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {group.services.map((item) => (
                            <tr
                              key={item.name}
                              className="border-t border-white/10 transition hover:bg-white/[0.03]"
                            >
                              <th
                                scope="row"
                                className="px-5 py-4 text-sm font-medium text-white"
                              >
                                {item.name}
                              </th>
                              <td className="whitespace-nowrap px-5 py-4 text-sm font-semibold text-blue-300">
                                {item.price}
                              </td>
                              <td className="whitespace-nowrap px-5 py-4 text-sm text-zinc-400">
                                {item.time}
                              </td>
                              <td className="px-5 py-4">
                                <a
                                  href={PHONE_LINK}
                                  aria-label={`Enquire about ${item.name}`}
                                  className="inline-flex min-h-[40px] items-center whitespace-nowrap px-1 text-sm font-semibold text-white underline decoration-blue-500 underline-offset-4 transition hover:text-blue-300"
                                >
                                  Enquire
                                </a>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </section>
              ))}
            </div>

            <p className="mt-8 text-sm leading-7 text-zinc-400">
              All prices are starting prices and should be confirmed before
              work begins. Ask whether parts, additional labour and any
              applicable call-out costs are included in your quote.
            </p>
          </div>
        </section>

        {/* Why choose us */}
        <section className="px-6 py-20 sm:py-24 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-3xl text-center">
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
                A Straightforward Service
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
                What Matters When Choosing a Mobile Mechanic
              </h2>
              <p className="mt-5 text-base leading-8 text-zinc-400 sm:text-lg">
                Know what to expect, understand the recommended work and make
                an informed decision about your vehicle.
              </p>
            </div>

            <div className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {reasons.map((reason) => (
                <article
                  key={reason.number}
                  className="rounded-2xl border border-white/10 bg-black/40 p-6 sm:p-7"
                >
                  <span className="text-sm font-bold tracking-widest text-blue-400">
                    {reason.number}
                  </span>
                  <h3 className="mt-5 text-xl font-bold leading-snug">
                    {reason.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-zinc-400 sm:text-base">
                    {reason.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Booking process */}
        <section className="border-y border-white/10 bg-white/[0.02] px-6 py-20 sm:py-24 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-3xl text-center">
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
                How It Works
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                Book Your Mobile Mechanic in Four Steps
              </h2>
              <p className="mt-5 text-base leading-8 text-zinc-400 sm:text-lg">
                Start by telling us about your vehicle and the work you need.
                We can then discuss pricing, availability and a suitable
                appointment.
              </p>
            </div>

            <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {bookingSteps.map((step) => (
                <article key={step.number}>
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 font-bold text-blue-300">
                    {step.number}
                  </span>
                  <h3 className="mt-5 text-xl font-bold">{step.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-zinc-400 sm:text-base">
                    {step.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Service areas */}
        <section className="px-6 py-16 sm:py-20 lg:px-8">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-3xl">
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
                Local Mobile Service
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                Looking for a Mobile Mechanic Near You?
              </h2>
              <p className="mt-4 text-base leading-8 text-zinc-400 sm:text-lg">
                Explore our listed service areas across Melbourne&apos;s west
                and surrounding locations. Confirm your address and service
                requirements with us before booking.
              </p>
            </div>

            <Link
              href="/locations"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-white/15 px-6 py-4 font-semibold text-white transition hover:border-blue-500/50 hover:bg-white/[0.04]"
            >
              Explore Service Areas
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        {/* FAQs */}
        <section className="border-t border-white/10 bg-white/[0.02] px-6 py-20 sm:py-24 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <div className="text-center">
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
                Frequently Asked Questions
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                Mobile Mechanic Services: Common Questions
              </h2>
            </div>

            <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
              {serviceFaqs.map((faq) => (
                <details key={faq.question} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-left text-base font-semibold text-white marker:content-none sm:text-lg">
                    <span>{faq.question}</span>
                    <span
                      aria-hidden="true"
                      className="shrink-0 text-xl text-blue-400 transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="max-w-3xl pr-8 pt-4 text-sm leading-7 text-zinc-400 sm:text-base">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="relative overflow-hidden px-6 py-20 sm:py-24 lg:px-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/15 blur-[110px]"
          />

          <div className="relative mx-auto max-w-4xl text-center">
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
              Ready to Get Started?
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              Let&apos;s Talk About Your Car
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-zinc-400 sm:text-lg">
              Tell us what your vehicle needs, where it is located and when you
              would like an appointment. We can discuss the available service
              options and next steps.
            </p>

            <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
              <a
                href={PHONE_LINK}
                className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-7 py-4 font-semibold text-white transition hover:bg-blue-500"
              >
                Call {PHONE}
              </a>
              <Link
                href="/book-service"
                className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] px-7 py-4 font-semibold text-white transition hover:bg-white/10"
              >
                Book a Service
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
