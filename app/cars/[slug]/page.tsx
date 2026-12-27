import Link from "next/link";
import { notFound } from "next/navigation";

import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import QuickCallbackForm from "@/components/QuickCallbackForm";
import WebPageSchema from "@/components/seo/WebPageSchema";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import FAQSchema from "@/components/seo/FAQSchema";
import { carMakeBySlug, carMakes } from "@/data/carMakes";
import { GOOGLE_RATING, GOOGLE_REVIEW_COUNT } from "@/data/googleReviews";

const SITE_URL = "https://www.mechanicnearyou.com.au";
const PHONE = "0406 396 397";
const PHONE_LINK = "tel:+61406396397";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return carMakes.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const make = carMakeBySlug(slug);
  if (!make) return { title: "Not found" };

  const url = `${SITE_URL}/cars/${make.slug}`;
  const options = [
    `${make.name} Service Melbourne West | Mobile, From $149`,
    `${make.name} Service Melbourne | Mobile, From $149`,
    `${make.name} Service | Mobile Mechanic`,
  ];
  const title = options.find((t) => t.length <= 60) || options[2];
  const description = `Mobile ${make.name} servicing and repairs at your home or work across Melbourne's west and Geelong. Logbook service from $179, warranty safe. Call ${PHONE}.`;

  return {
    title: { absolute: title },
    description: description.length > 158 ? description.slice(0, 155) + "..." : description,
    alternates: { canonical: url },
    openGraph: { type: "website", url, title, description },
  };
}

const prices = [
  { label: "General service", price: "From $149", href: "/services/general-service-melbourne" },
  { label: "Logbook service", price: "From $179 + parts", href: "/services/mobile-logbook-service-melbourne" },
  { label: "Brake pads & rotors", price: "From $149 per axle", href: "/services/brake-rotor-replacement-melbourne" },
  { label: "Battery replacement", price: "From $110 + battery", href: "/services/engine-battery-replacement-melbourne" },
  { label: "Pre-purchase inspection", price: "$199", href: "/services/pre-purchase-car-inspection-melbourne" },
  { label: "Starter motor / alternator", price: "From $299", href: "/services/alternator-replacement-melbourne" },
];

const suburbs = [
  ["Wyndham Vale", "wyndham-vale"],
  ["Werribee", "werribee"],
  ["Hoppers Crossing", "hoppers-crossing"],
  ["Tarneit", "tarneit"],
  ["Truganina", "truganina"],
  ["Point Cook", "point-cook"],
  ["Melton", "melton"],
  ["Caroline Springs", "caroline-springs"],
  ["Deer Park", "deer-park"],
  ["Altona", "altona"],
  ["Lara", "lara"],
  ["Geelong", "geelong"],
];

export default async function CarMakePage({ params }: Props) {
  const { slug } = await params;
  const make = carMakeBySlug(slug);
  if (!make) notFound();

  const url = `${SITE_URL}/cars/${make.slug}`;
  const h1 = `Mobile ${make.name} Service & Repairs in Melbourne's West`;
  const others = carMakes.filter((m) => m.slug !== make.slug);

  return (
    <>
      <WebPageSchema title={h1} description={make.intro} url={url} />
      <BreadcrumbSchema
        items={[
          { name: "Home", url: SITE_URL },
          { name: "Car brands", url: `${SITE_URL}/cars` },
          { name: make.name, url },
        ]}
      />
      <FAQSchema faqs={make.faqs} />

      <Nav />

      <main className="min-h-screen bg-[#050505] text-white">
        <section className="relative overflow-hidden px-6 pb-12 pt-24 sm:pt-32 lg:px-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-blue-600/15 blur-[120px]"
          />
          <div className="relative mx-auto max-w-4xl text-center">
            <span className="inline-flex rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-300">
              {make.name.toUpperCase()} SPECIALIST CARE, AT YOUR DOOR
            </span>
            <h1 className="mx-auto mt-7 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              {h1}
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-zinc-400 sm:text-lg">
              {make.intro}
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href={PHONE_LINK}
                className="rounded-full bg-blue-600 px-7 py-3 font-semibold text-white transition hover:bg-blue-500"
              >
                Call {PHONE}
              </a>
              <Link
                href="/book-service"
                className="rounded-full border border-white/15 px-7 py-3 font-semibold text-white transition hover:border-blue-400"
              >
                Book online
              </Link>
            </div>
            <p className="mt-4 text-sm text-zinc-500">
              Rated {GOOGLE_RATING} on Google from {GOOGLE_REVIEW_COUNT} reviews · 7 days, 7am–9pm
            </p>
          </div>
        </section>

        <section className="px-6 pb-14 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-2xl font-bold sm:text-3xl">
              {make.name} models we work on
            </h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {make.models.map((model) => (
                <li
                  key={model}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-zinc-200"
                >
                  {make.name === "GWM & Haval" ? model : `${make.name} ${model}`}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="px-6 pb-14 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-2xl font-bold sm:text-3xl">
              What we look for on a {make.name}
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {make.notes.map((note) => (
                <div
                  key={note.title}
                  className="rounded-3xl border border-white/10 bg-white/[0.03] p-6"
                >
                  <h3 className="text-lg font-semibold">{note.title}</h3>
                  <p className="mt-2 leading-7 text-zinc-400">{note.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 pb-14 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-2xl font-bold sm:text-3xl">
              {make.name} service and repair prices
            </h2>
            <p className="mt-3 text-zinc-400">
              Same price at your home, work or the roadside. We confirm the
              full price for your exact model before starting.
            </p>
            <dl className="mt-6 divide-y divide-white/10 rounded-3xl border border-white/10 bg-white/[0.03]">
              {prices.map((p) => (
                <div key={p.label} className="flex items-center justify-between gap-4 px-6 py-4">
                  <dt>
                    <Link href={p.href} className="text-zinc-100 hover:text-blue-400">
                      {p.label}
                    </Link>
                  </dt>
                  <dd className="font-semibold text-blue-300">{p.price}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-sm text-zinc-500">
              See the full <Link href="/services" className="text-blue-400 hover:underline">price list</Link>.
            </p>
          </div>
        </section>

        {make.guides.length > 0 && (
          <section className="px-6 pb-14 lg:px-8">
            <div className="mx-auto max-w-4xl">
              <h2 className="text-2xl font-bold sm:text-3xl">
                {make.name} guides from our mechanic
              </h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {make.guides.map((g) => (
                  <li key={g.slug}>
                    <Link
                      href={`/blogs/${g.slug}`}
                      className="block rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-zinc-200 transition hover:border-blue-400"
                    >
                      {g.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <section className="px-6 pb-14 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-2xl font-bold sm:text-3xl">
              {make.name} questions
            </h2>
            <div className="mt-6 space-y-4">
              {make.faqs.map((f) => (
                <details
                  key={f.question}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-4"
                >
                  <summary className="cursor-pointer font-semibold">{f.question}</summary>
                  <p className="mt-3 leading-7 text-zinc-400">{f.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 pb-14 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-2xl font-bold sm:text-3xl">
              Mobile {make.name} mechanic near you
            </h2>
            <p className="mt-3 text-zinc-400">
              We come to {make.name} owners across Melbourne&apos;s west and Geelong, including:
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {suburbs.map(([name, s]) => (
                <li key={s}>
                  <Link
                    href={`/locations/${s}`}
                    className="inline-block rounded-full border border-white/10 px-4 py-2 text-sm text-zinc-300 hover:border-blue-400"
                  >
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="px-6 pb-20 lg:px-8">
          <div className="mx-auto max-w-4xl rounded-3xl border border-blue-500/30 bg-blue-500/10 p-8 text-center">
            <h2 className="text-2xl font-bold">Need your {make.name} looked at?</h2>
            <p className="mt-3 text-zinc-300">
              Price agreed before work starts. Same-day visits are often available.
            </p>
            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <a href={PHONE_LINK} className="rounded-full bg-blue-600 px-7 py-3 font-semibold hover:bg-blue-500">
                Call {PHONE}
              </a>
              <Link href="/book-service" className="rounded-full border border-white/15 px-7 py-3 font-semibold hover:border-blue-400">
                Book online
              </Link>
            </div>
          </div>

          <div className="mx-auto mt-12 max-w-4xl">
            <h2 className="text-lg font-semibold text-zinc-300">Other brands we service</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {others.map((m) => (
                <li key={m.slug}>
                  <Link
                    href={`/cars/${m.slug}`}
                    className="inline-block rounded-full border border-white/10 px-4 py-2 text-sm text-zinc-400 hover:border-blue-400"
                  >
                    {m.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <QuickCallbackForm heading={`Not sure what your ${make.name} needs? Get a call back`} />

      <Footer />
    </>
  );
}
