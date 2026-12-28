import Link from "next/link";

import WebPageSchema from "@/components/seo/WebPageSchema";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import MeetYourMechanic from "@/components/MeetYourMechanic";
import { GOOGLE_RATING, GOOGLE_REVIEW_COUNT } from "@/data/googleReviews";

const SITE_URL = "https://www.mechanicnearyou.com.au";
const PAGE_URL = `${SITE_URL}/about`;
const PHONE = "0406 396 397";
const PHONE_LINK = "tel:+61406396397";

const TITLE = "About Mechanic Near You | Mobile Mechanic, Wyndham Vale";
const DESCRIPTION =
  "Mechanic Near You is a mobile mechanic based in Wyndham Vale. We service and repair cars at your home or work across Melbourne's west and Geelong, 7 days.";

export const metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Mechanic Near You mobile mechanic in Melbourne's west",
      },
    ],
  },
};

const facts = [
  { label: "Business name", value: "Mechanic Near You" },
  { label: "Your mechanic", value: "Ankit Bedi (5 years working on cars, public liability insured)" },
  { label: "ABN", value: "54 702 592 836" },
  { label: "What we are", value: "A mobile mechanic. We come to you." },
  { label: "Based in", value: "Wyndham Vale, VIC 3024" },
  { label: "Areas we cover", value: "Melbourne's west and Geelong" },
  {
    label: "Hours",
    value: "7 days, 7am to 9pm, including public holidays",
  },
  { label: "Phone", value: PHONE },
  { label: "Email", value: "hello@mechanicnearyou.com.au" },
  {
    label: "Google rating",
    value: `${GOOGLE_RATING} out of 5 from ${GOOGLE_REVIEW_COUNT} reviews`,
  },
];

const steps = [
  {
    title: "You tell us what's wrong",
    text: "Call or book online and describe the problem, your car and where it is.",
  },
  {
    title: "We come to you",
    text: "We drive to your home, workplace or the roadside with the tools and common parts for the job.",
  },
  {
    title: "We check first, then quote",
    text: "We find the real cause, explain it in plain words and confirm the price before any work starts.",
  },
  {
    title: "We fix it and explain what we did",
    text: "Most jobs are done on the spot. If a job needs a workshop, a hoist or a wheel alignment, we tell you honestly.",
  },
];

const popular = [
  { label: "General car service", price: "$149", href: "/services/general-service-melbourne" },
  { label: "Logbook service", price: "$179", href: "/services/mobile-logbook-service-melbourne" },
  { label: "Car battery replacement", price: "$110 plus battery", href: "/services/engine-battery-replacement-melbourne" },
  { label: "Brake pads and rotors", price: "$149", href: "/services/brake-rotor-replacement-melbourne" },
  { label: "Pre-purchase car inspection", price: "$199", href: "/services/pre-purchase-car-inspection-melbourne" },
  { label: "Jump start", price: "$70", href: "/services/jump-start-car-battery-service-melbourne" },
];

const suburbs = [
  ["Wyndham Vale", "wyndham-vale"],
  ["Werribee", "werribee"],
  ["Hoppers Crossing", "hoppers-crossing"],
  ["Tarneit", "tarneit"],
  ["Truganina", "truganina"],
  ["Point Cook", "point-cook"],
  ["Manor Lakes", "manor-lakes"],
  ["Laverton", "laverton"],
  ["Altona Meadows", "altona-meadows"],
  ["Melton", "melton"],
  ["Lara", "lara"],
  ["Geelong", "geelong"],
];

export default function AboutPage() {
  return (
    <>
      <WebPageSchema title={TITLE} description={DESCRIPTION} url={PAGE_URL} />

      <BreadcrumbSchema
        items={[
          { name: "Home", url: SITE_URL },
          { name: "About", url: PAGE_URL },
        ]}
      />

      <Nav />

      <main className="min-h-screen bg-[#050505] text-white">
        <section className="relative overflow-hidden px-6 pb-14 pt-24 sm:pt-32 lg:px-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-blue-600/15 blur-[120px]"
          />

          <div className="relative mx-auto max-w-4xl text-center">
            <span className="inline-flex rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-300">
              ABOUT US
            </span>

            <h1 className="mx-auto mt-7 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              About Mechanic Near You
            </h1>

            <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-zinc-400 sm:text-lg">
              Mechanic Near You is a mobile mechanic based in Wyndham Vale,
              Victoria. Instead of you taking your car to a workshop, we come
              to your home, your workplace or the roadside and do the job
              there. We cover Melbourne&apos;s west and Geelong, 7 days a week
              from 7am to 9pm, including public holidays.
            </p>
          </div>
        </section>

        <MeetYourMechanic />

        <section className="px-6 pb-16 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-2xl font-bold sm:text-3xl">
              Mechanic Near You at a glance
            </h2>

            <dl className="mt-6 divide-y divide-white/10 rounded-3xl border border-white/10 bg-white/[0.03]">
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className="grid gap-1 px-6 py-4 sm:grid-cols-3 sm:gap-4"
                >
                  <dt className="text-sm font-medium text-zinc-400">
                    {fact.label}
                  </dt>
                  <dd className="text-zinc-100 sm:col-span-2">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="px-6 pb-16 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-2xl font-bold sm:text-3xl">
              Why we work as a mobile mechanic
            </h2>

            <div className="mt-5 space-y-5 leading-8 text-zinc-300">
              <p>
                Most people don&apos;t have a spare day to drop a car at a
                workshop, wait, and pick it up again. A car that won&apos;t
                start can&apos;t be driven to a workshop at all. So we bring
                the workshop to you. You can keep working, look after the kids
                or stay home while the car is fixed in your driveway.
              </p>
              <p>
                You also deal directly with the mechanic doing the work. You
                can ask questions, see the worn part and understand exactly
                what you&apos;re paying for.
              </p>
            </div>
          </div>
        </section>

        <section className="px-6 pb-16 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-2xl font-bold sm:text-3xl">How we work</h2>

            <ol className="mt-6 grid gap-4 sm:grid-cols-2">
              {steps.map((step, index) => (
                <li
                  key={step.title}
                  className="rounded-3xl border border-white/10 bg-white/[0.03] p-6"
                >
                  <span className="text-sm font-semibold text-blue-400">
                    Step {index + 1}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold">{step.title}</h3>
                  <p className="mt-2 leading-7 text-zinc-400">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="px-6 pb-16 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-2xl font-bold sm:text-3xl">
              What we do and what it costs
            </h2>

            <p className="mt-5 leading-8 text-zinc-300">
              We carry out servicing, battery, brake, electrical, cooling,
              suspension and inspection work on most everyday cars, SUVs and
              utes. Every service has a starting price on our{" "}
              <Link href="/services" className="text-blue-400 hover:underline">
                services and price list
              </Link>
              . Some of the most popular:
            </p>

            <ul className="mt-6 divide-y divide-white/10 rounded-3xl border border-white/10 bg-white/[0.03]">
              {popular.map((item) => (
                <li
                  key={item.href}
                  className="flex items-center justify-between gap-4 px-6 py-4"
                >
                  <Link href={item.href} className="inline-block py-2 text-zinc-100 hover:text-blue-400">
                    {item.label}
                  </Link>
                  <span className="whitespace-nowrap text-zinc-400">
                    From {item.price}
                  </span>
                </li>
              ))}
            </ul>

            <p className="mt-5 leading-8 text-zinc-300">
              Some jobs need a workshop, such as wheel alignments, which are
              done at a tyre shop. When that&apos;s the case, we tell you up
              front rather than guess.
            </p>
          </div>
        </section>

        <section className="px-6 pb-16 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-2xl font-bold sm:text-3xl">
              Where we come to you
            </h2>

            <p className="mt-5 leading-8 text-zinc-300">
              We&apos;re based in Wyndham Vale and work across Melbourne&apos;s
              west and Geelong, including:
            </p>

            <ul className="mt-5 flex flex-wrap gap-3">
              {suburbs.map(([name, slug]) => (
                <li key={slug}>
                  <Link
                    href={`/locations/${slug}`}
                    className="inline-flex rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-zinc-200 hover:border-blue-500/40 hover:text-blue-300"
                  >
                    {name}
                  </Link>
                </li>
              ))}
            </ul>

            <p className="mt-5 text-zinc-400">
              <Link href="/locations" className="text-blue-400 hover:underline">
                See all suburbs we cover
              </Link>
            </p>
          </div>
        </section>

        <section className="px-6 pb-24 lg:px-8">
          <div className="mx-auto max-w-4xl rounded-3xl border border-blue-500/20 bg-blue-500/10 p-8 text-center">
            <h2 className="text-2xl font-bold sm:text-3xl">
              Need a mechanic to come to you?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl leading-8 text-zinc-300">
              Tell us what&apos;s going on with your car and where it is.
              We&apos;ll give you a clear price before we start.
            </p>
            <div className="mt-7 flex flex-col justify-center gap-4 sm:flex-row">
              <a
                href={PHONE_LINK}
                className="inline-flex items-center justify-center rounded-2xl bg-blue-600 px-7 py-4 font-semibold text-white transition hover:bg-blue-500"
              >
                Call {PHONE}
              </a>
              <Link
                href="/book-service"
                className="inline-flex items-center justify-center rounded-2xl border border-white/15 bg-white/[0.04] px-7 py-4 font-semibold text-white transition hover:bg-white/10"
              >
                Book online
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
