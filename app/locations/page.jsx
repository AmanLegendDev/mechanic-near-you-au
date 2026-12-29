
import Link from "next/link";
import { ArrowRight, MapPin, Phone, Clock, Wrench } from "lucide-react";

import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WebPageSchema from "@/components/seo/WebPageSchema";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import { serviceAreas } from "@/data/serviceAreas";

export const dynamic = "force-static";
export const revalidate = 3600;

const SITE_URL = "https://www.mechanicnearyou.com.au";
const PHONE = "0406 396 397";
const PHONE_LINK = "tel:+61406396397";

export const metadata = {
  title: "Mobile Mechanic Service Areas | Melbourne West & Geelong",
  description:
    "Mobile mechanic based in Wyndham Vale, covering Werribee, Tarneit, Point Cook, Hoppers Crossing, Melton, Geelong and surrounding suburbs. Call 0406 396 397.",
  alternates: {
    canonical: `${SITE_URL}/locations`,
  },
  openGraph: {
    type: "website",
    title: "Mobile Mechanic Service Areas | Melbourne West & Geelong",
    description:
      "Mobile mechanic based in Wyndham Vale, covering Melbourne's west and the Geelong side. Call 0406 396 397.",
    url: `${SITE_URL}/locations`,
    images: [
      {
        url: `${SITE_URL}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "Mechanic Near You mobile mechanic service areas",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mobile Mechanic Service Areas | Melbourne West & Geelong",
    description:
      "Find your suburb and book a mobile mechanic across Melbourne's west and the Geelong side. Call 0406 396 397.",
    images: [`${SITE_URL}/og-image.jpg`],
  },
};

const areaDescriptions = {
  "wyndham-vale":
    "Our home base. Servicing, batteries and breakdown help from Ballan Road to the streets around Wyndham Vale Station.",
  "manor-lakes":
    "Next door to our base. Driveway servicing and repairs for Manor Lakes, with no trip into Werribee.",
  werribee:
    "Logbook services, brakes and no-start callouts at homes and workplaces across Werribee.",
  "hoppers-crossing":
    "On-site repairs for homes, shops and industrial estates in Hoppers Crossing, so work vehicles stay on the road.",
  tarneit:
    "Servicing in your Tarneit driveway. Keep the car for the school run and the station.",
  "point-cook":
    "Mobile servicing and repairs across Point Cook, from Sanctuary Lakes to the newer estates.",
  "williams-landing":
    "Flat battery in the station car park, or a service at home. We come to you in Williams Landing.",
  mambourin:
    "Right next door to our Wyndham Vale base, so same-day visits are often possible.",
  "werribee-south":
    "Servicing and repairs at homes and farms in Werribee South, with no tow into town.",
  "altona-meadows":
    "Honest servicing and repairs for family cars at your home in Altona Meadows.",
  norlane:
    "Mobile servicing, batteries and brakes at homes and workplaces in Norlane.",
  truganina:
    "Servicing and repairs in your Truganina driveway or work car park, booked around long shifts.",
  laverton:
    "Mobile servicing, brakes and batteries at homes, workplaces and near Laverton Station.",
  rockbank:
    "Driveway servicing for Rockbank, Aintree, Fraser Rise and the new estates nearby.",
  "little-river":
    "Every workshop is a drive from Little River. We bring servicing and repairs out to you.",
  altona:
    "Mobile servicing, batteries and brake repairs at your home or work in Altona.",
  "altona-north":
    "Repairs and servicing for homes and businesses in Altona North, including vans and light commercial vehicles.",
  williamstown:
    "Servicing and repairs at your home in Williamstown, with no drive across the west to a workshop.",
  melton:
    "Servicing, batteries and breakdown help across Melton, at your home or workplace.",
  eynesbury:
    "Skip the drive into Melton or Werribee. We service and repair cars in your Eynesbury driveway.",
  "caroline-springs":
    "Driveway servicing and repairs in Caroline Springs, booked around your work day.",
  "deer-park":
    "Mobile repairs and servicing in Deer Park, at home or at work.",
  lara:
    "Servicing and repairs at your home in Lara, without the trip into Geelong.",
  corio:
    "Mobile servicing, batteries and brakes for homes and workplaces in Corio.",
  geelong:
    "Mobile car servicing and repairs in Geelong. Call first so we can confirm a time for your suburb.",
  "point-wilson":
    "We travel to Point Wilson by booking. Call to confirm a time.",
  melbourne:
    "Outside the west? Call us and we will tell you straight whether we can reach you.",
};

const areaOrder = [
  "wyndham-vale",
  "manor-lakes",
  "mambourin",
  "werribee",
  "werribee-south",
  "hoppers-crossing",
  "tarneit",
  "point-cook",
  "williams-landing",
  "truganina",
  "laverton",
  "altona-meadows",
  "little-river",
  "altona",
  "altona-north",
  "williamstown",
  "melton",
  "harkness",
  "eynesbury",
  "caroline-springs",
  "burnside",
  "burnside-heights",
  "plumpton",
  "deer-park",
  "ravenhall",
  "rockbank",
  "lara",
  "corio",
  "norlane",
  "geelong",
  "point-wilson",
  "melbourne",
];

const locationFaqs = [
  {
    question: "Do you charge more to travel to my suburb?",
    answer:
      "Travel charges can depend on your address and the job. Call 0406 396 397 with your suburb so we can confirm any applicable travel fee before you book.",
  },
  {
    question: "How quickly can you get to me?",
    answer:
      "It depends on the day's bookings and how far you are from Wyndham Vale. Same-day visits are often available. Call 0406 396 397 and we will give you a time before you commit.",
  },
  {
    question: "Can you come to my workplace?",
    answer:
      "Yes. We can service your car in your workplace car park while you work, as long as there is a safe place to work on it.",
  },
  {
    question: "Can you help if I have broken down on the roadside?",
    answer:
      "Yes, where it is safe to work. Call 0406 396 397 and tell us where you are and what happened. If the car cannot be repaired safely at the roadside, we will tell you so you can arrange a tow.",
  },
];

const orderedAreas = [...serviceAreas].sort((a, b) => {
  const aIndex = areaOrder.indexOf(a.slug);
  const bIndex = areaOrder.indexOf(b.slug);

  if (aIndex === -1 && bIndex === -1) {
    return a.name.localeCompare(b.name);
  }
  if (aIndex === -1) return 1;
  if (bIndex === -1) return -1;
  return aIndex - bIndex;
});

export default function LocationsPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: locationFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <WebPageSchema
        title="Mobile Mechanic Service Areas | Melbourne West & Geelong"
        description="Mobile mechanic based in Wyndham Vale, covering Melbourne's west and the Geelong side. Call 0406 396 397."
        url={`${SITE_URL}/locations`}
      />

      <BreadcrumbSchema
        items={[
          { name: "Home", url: SITE_URL },
          { name: "Locations", url: `${SITE_URL}/locations` },
        ]}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />

      <main className="overflow-hidden bg-[#050505] text-white">
        <Nav />

        {/* Hero */}
        <section className="relative isolate overflow-hidden pb-20 pt-36 sm:pb-24 sm:pt-44">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-32 top-12 h-80 w-80 rounded-full bg-blue-600/15 blur-[100px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-blue-500/10 blur-[110px]"
          />

          <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-4xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/25 bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-300">
                <MapPin size={16} aria-hidden="true" />
                Melbourne West · Geelong
              </span>

              <h1 className="mt-7 text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl">
                Where We Come to You: Melbourne&apos;s West to Geelong
              </h1>

              <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-zinc-300 sm:text-lg">
                Mechanic Near You is based in Wyndham Vale and travels to 20
                areas across Melbourne&apos;s west and the Geelong side. Find
                your suburb below. If we cover it, we come to your home, your
                workplace or the spot where the car stopped, 7 days a week from
                7 am to 9 pm.
              </p>

              <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
                <Link
                  href="/book-service"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-4 font-semibold text-white transition hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  Book a Mechanic
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>

                <a
                  href={PHONE_LINK}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-7 py-4 font-semibold text-white transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  <Phone size={18} aria-hidden="true" />
                  Call {PHONE}
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-zinc-400">
                <span className="inline-flex items-center gap-2">
                  <Clock size={16} className="text-blue-400" aria-hidden="true" />
                  7 days, 7 am–9 pm
                </span>
                <span className="inline-flex items-center gap-2">
                  <Wrench size={16} className="text-blue-400" aria-hidden="true" />
                  Home, work or suitable roadside locations
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* The mobile workshop */}
        <section className="border-t border-white/10 py-16 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8">
            <div>
              <span className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-400">
                A workshop that comes to you
              </span>
              <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
                Wherever the car is, that&apos;s the workshop
              </h2>
            </div>

            <div className="space-y-5 text-base leading-8 text-zinc-300 sm:text-lg">
              <p>
                Breakdowns don&apos;t happen outside a garage. They happen in
                the school car park, at the station, or in your own driveway at
                6.45 on a work morning.
              </p>
              <p>
                You don&apos;t need to get the car to us. Tell us where it is,
                and we bring the tools, parts and diagnostic equipment to it.
              </p>
            </div>
          </div>
        </section>

        {/* Area cards */}
        <section
          id="suburbs-we-cover"
          className="border-t border-white/10 py-16 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-400">
                Our coverage
              </span>
              <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
                Suburbs we cover
              </h2>
              <p className="mt-5 text-base leading-8 text-zinc-400 sm:text-lg">
                Choose your area to explore local service information, or book
                directly if you already know what your car needs.
              </p>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {orderedAreas.map((area) => (
                <article
                  key={area.slug}
                  className="group flex h-full flex-col rounded-2xl border border-white/10 bg-zinc-900/50 p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:bg-zinc-900"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-blue-300">
                    <MapPin size={21} aria-hidden="true" />
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-white">
                    {area.name}
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-7 text-zinc-400 sm:text-base">
                    {areaDescriptions[area.slug] ??
                      area.description ??
                      `Contact us to confirm mobile mechanic availability in ${area.name}.`}
                  </p>

                  <div className="mt-6 flex flex-col gap-3">
                    <Link
                      href={`/locations/${area.slug}`}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-sm font-semibold text-white transition hover:border-blue-500/40 hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                    >
                      Explore {area.name}
                      <ArrowRight
                        size={16}
                        className="transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>

                    <Link
                      href="/book-service"
                      className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                    >
                      Book a Mechanic
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Additional coverage */}
        <section className="border-t border-white/10 bg-zinc-900/30 py-16 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-2 lg:items-start lg:px-8">
            <div>
              <span className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-400">
                Nearby suburbs
              </span>
              <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
                Don&apos;t see your suburb?
              </h2>
            </div>

            <div className="space-y-6 text-base leading-8 text-zinc-300 sm:text-lg">
              <p>
                We also travel to Truganina, Laverton and other suburbs nearby.
                Call {PHONE} with your suburb, and we will tell you on the spot
                whether we can get to you and when.
              </p>

              <a
                href={PHONE_LINK}
                className="inline-flex items-center gap-2 font-semibold text-blue-300 underline decoration-blue-500/40 underline-offset-4 transition hover:text-blue-200"
              >
                <Phone size={18} aria-hidden="true" />
                Call {PHONE} to check your area
              </a>
            </div>
          </div>
        </section>

        {/* Services at your address */}
        <section className="border-t border-white/10 py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-zinc-900 to-[#080808] p-7 sm:p-10 lg:p-12">
              <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
                <div className="max-w-3xl">
                  <span className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-400">
                    Mobile repairs and servicing
                  </span>
                  <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
                    What we can do at your address
                  </h2>
                  <p className="mt-5 text-base leading-8 text-zinc-300 sm:text-lg">
                    Most servicing and repair work can be done where the car is
                    parked. That covers general and logbook services, batteries,
                    brakes, alternators, starter motors, cooling system repairs
                    and pre-purchase inspections. See the full list with prices.
                  </p>
                </div>

                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-2 self-start rounded-xl bg-blue-600 px-6 py-4 font-semibold text-white transition hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 lg:self-center"
                >
                  View Services & Prices
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section
          id="location-faq"
          aria-labelledby="location-faq-heading"
          className="border-t border-white/10 py-16 sm:py-24"
        >
          <div className="mx-auto max-w-5xl px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <span className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-400">
                Before you book
              </span>
              <h2
                id="location-faq-heading"
                className="mt-4 text-3xl font-bold sm:text-4xl"
              >
                Common questions about our service areas
              </h2>
              <p className="mt-5 text-base leading-8 text-zinc-400 sm:text-lg">
                Need to know whether we can reach your car? Here are the
                details that help you plan your visit.
              </p>
            </div>

            <div className="mt-10 divide-y divide-white/10 rounded-2xl border border-white/10 bg-zinc-900/40">
              {locationFaqs.map((faq) => (
                <details key={faq.question} className="group px-5 sm:px-7">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 text-base font-semibold text-white marker:hidden sm:text-lg">
                    <span>{faq.question}</span>
                    <span
                      aria-hidden="true"
                      className="shrink-0 text-2xl font-normal text-blue-400 transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="max-w-4xl pb-6 text-sm leading-7 text-zinc-400 sm:text-base sm:leading-8">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="border-t border-white/10 py-16 sm:py-24">
          <div className="mx-auto max-w-5xl px-6 lg:px-8">
            <div className="relative overflow-hidden rounded-3xl border border-blue-500/20 bg-zinc-900 px-6 py-10 text-center sm:px-12 sm:py-14">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-blue-600/15 via-transparent to-transparent"
              />

              <div className="relative">
                <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-300">
                  <Clock size={16} aria-hidden="true" />
                  7 days a week · 7 am–9 pm
                </span>

                <h2 className="mt-6 text-3xl font-bold sm:text-4xl">
                  Tell us where the car is
                </h2>

                <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-zinc-300 sm:text-lg">
                  Call {PHONE} between 7 am and 9 pm, 7 days a week, or book
                  online. Tell us your suburb and what the car needs so we can
                  confirm availability before you commit.
                </p>

                <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
                  <Link
                    href="/book-service"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-4 font-semibold text-white transition hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    Book a Mechanic
                    <ArrowRight size={18} aria-hidden="true" />
                  </Link>

                  <a
                    href={PHONE_LINK}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-7 py-4 font-semibold text-white transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    <Phone size={18} aria-hidden="true" />
                    Call {PHONE}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
}
