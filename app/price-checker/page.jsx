import Link from "next/link";

import WebPageSchema from "@/components/seo/WebPageSchema";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import PriceChecker from "@/components/PriceChecker";
import WhatsAppPhotoCTA from "@/components/WhatsAppPhotoCTA";
import { connectDB } from "@/app/lib/db";
import Service from "@/models/Service";
import { carMakes } from "@/data/carMakes";

export const dynamic = "force-dynamic";

const SITE_URL = "https://www.mechanicnearyou.com.au";
const PAGE_URL = `${SITE_URL}/price-checker`;

const TITLE = "Car Service & Repair Price Checker | Mechanic Near You";
const DESCRIPTION =
  "Check our price for car servicing and repairs in 30 seconds. Pick your car and the job, see the starting price, then book a mobile mechanic in Melbourne's west or Geelong.";

export const metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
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
        alt: "Mechanic Near You price checker",
      },
    ],
  },
};

export default async function PriceCheckerPage() {
  let services = [];

  try {
    await connectDB();
    const docs = await Service.find({ status: "active" })
      .select("_id slug title startingPrice estimatedTime")
      .sort({ displayOrder: 1 })
      .lean();

    services = docs.map((s) => ({
      id: String(s._id),
      slug: String(s.slug),
      title: String(s.title),
      startingPrice: s.startingPrice ? String(s.startingPrice) : "",
      estimatedTime: s.estimatedTime ? String(s.estimatedTime) : "",
    }));
  } catch (error) {
    console.error("Price checker: failed to load services", error);
  }

  const makes = carMakes.map((m) => ({ slug: m.slug, name: m.name }));

  return (
    <>
      <WebPageSchema title={TITLE} description={DESCRIPTION} url={PAGE_URL} />
      <BreadcrumbSchema
        items={[
          { name: "Home", url: SITE_URL },
          { name: "Price checker", url: PAGE_URL },
        ]}
      />

      <Nav />

      <main className="min-h-screen bg-[#050505] text-white">
        <section className="relative overflow-hidden px-6 pb-12 pt-24 sm:pt-32 lg:px-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-blue-600/15 blur-[120px]"
          />

          <div className="relative mx-auto max-w-3xl text-center">
            <span className="inline-flex rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-300">
              PRICE CHECKER
            </span>

            <h1 className="mx-auto mt-7 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              See your price in 30 seconds
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-zinc-400 sm:text-lg">
              Pick your car and the job you need. You&apos;ll see our starting
              price straight away, then book online, call, or send us a photo on
              WhatsApp for an exact quote. We come to you across Melbourne&apos;s
              west and Geelong, 7 days, 7am to 9pm.
            </p>
          </div>
        </section>

        <section className="px-6 pb-16 lg:px-8">
          {services.length > 0 ? (
            <PriceChecker services={services} makes={makes} />
          ) : (
            <div className="mx-auto max-w-3xl rounded-3xl border border-white/10 bg-white/[0.03] p-8 text-center">
              <p className="text-zinc-300">
                Our price list is loading slowly right now. Call{" "}
                <a href="tel:+61406396397" className="text-blue-300 underline">
                  0406 396 397
                </a>{" "}
                for a price, or see our{" "}
                <Link href="/#prices" className="text-blue-300 underline">
                  full price list
                </Link>
                .
              </p>
            </div>
          )}
        </section>

        <section className="px-6 pb-20 lg:px-8">
          <WhatsAppPhotoCTA />
        </section>

        <section className="px-6 pb-24 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-2xl font-bold">How our pricing works</h2>
            <ul className="mt-5 space-y-3 leading-7 text-zinc-400">
              <li>
                The price shown is our starting price for that job. Some jobs
                include standard parts and some are labour with parts extra. Each
                service page tells you which.
              </li>
              <li>
                Before we start, we confirm the full price for your exact car.
                Nothing is added without asking you first.
              </li>
            </ul>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
