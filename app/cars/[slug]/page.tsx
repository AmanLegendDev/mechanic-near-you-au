import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Phone,
  CalendarCheck,
  Star,
  ShieldCheck,
  Clock3,
  BadgeDollarSign,
  Wrench,
  MapPin,
  BookOpen,
  CheckCircle2,
} from "lucide-react";

import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import QuickCallbackForm from "@/components/QuickCallbackForm";
import WebPageSchema from "@/components/seo/WebPageSchema";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import FAQSchema from "@/components/seo/FAQSchema";
import {
  carMakeBySlug,
  carMakes,
  brandRepairs,
  servicePrices,
} from "@/data/carMakes";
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
    `${make.name} Mechanic Melbourne West | Mobile, From $149`,
    `${make.name} Mechanic Melbourne | Mobile, From $149`,
    `${make.name} Mechanic Melbourne | From $149`,
    `${make.name} Mechanic | Mechanic Near You`,
  ];
  const title = options.find((t) => t.length <= 60) || options[3];
  const description = `Mobile ${make.name} mechanic for Melbourne's west & Geelong. Service from $149, logbook from $179 (warranty safe), repairs at your home or work, 7 days.`;

  return {
    title: { absolute: title },
    description:
      description.length > 158 ? description.slice(0, 155) + "..." : description,
    alternates: { canonical: url },
    openGraph: { type: "website", url, title, description },
  };
}

const basePrices = [
  { label: "General service", price: "From $149", href: "/services/general-service-melbourne" },
  { label: "Logbook service", price: "From $179 + parts", href: "/services/mobile-logbook-service-melbourne" },
  { label: "Pre-purchase inspection", price: "$199", href: "/services/pre-purchase-car-inspection-melbourne" },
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
  ["Melton", "melton"],
  ["Caroline Springs", "caroline-springs"],
  ["Deer Park", "deer-park"],
  ["Altona", "altona"],
  ["Laverton", "laverton"],
  ["Lara", "lara"],
  ["Geelong", "geelong"],
];

const steps = [
  "Call or book online and tell us your car and what it needs.",
  "We confirm the price before coming out.",
  "We come to your home, work or the roadside and do the job there.",
  "You pay when it's done and get an itemised invoice (and a stamped logbook).",
];

export default async function CarMakePage({ params }: Props) {
  const { slug } = await params;
  const make = carMakeBySlug(slug);
  if (!make) notFound();

  const url = `${SITE_URL}/cars/${make.slug}`;
  const h1 = `Mobile ${make.name} Mechanic in Melbourne's West`;
  const others = carMakes.filter((m) => m.slug !== make.slug);
  const repairs = (brandRepairs[make.slug] || [])
    .map((s) => ({ slug: s, ...servicePrices[s] }))
    .filter((r) => r.label);
  const modelLabel = (model: string) =>
    make.name === "GWM & Haval" ? model : `${make.name} ${model}`;

  const quickAnswer = `Mechanic Near You is a mobile mechanic based in Wyndham Vale that services and repairs ${make.name} cars at your home, work or the roadside across Melbourne's west and Geelong. A ${make.name} general service starts from $149 and a logbook service from $179 plus parts, done to the manufacturer's schedule so your warranty stays valid. We work 7 days, 7am to 9pm, and confirm the price before any work starts.`;

  const offerItems = [
    ...basePrices.slice(0, 2).map((p) => ({ label: p.label, price: p.price })),
    ...repairs.slice(0, 4).map((r) => ({ label: r.label, price: r.price })),
  ];

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: `${make.name} car service and repairs`,
    serviceType: `Mobile ${make.name} mechanic`,
    description: quickAnswer,
    url,
    provider: { "@id": `${SITE_URL}/#localbusiness` },
    areaServed: suburbs.map(([name]) => ({ "@type": "Place", name: `${name}, VIC` })),
    offers: offerItems.map((p) => {
      const amount = (p.price.match(/\$(\d+)/) || [])[1];
      return {
        "@type": "Offer",
        name: `${make.name} ${p.label.toLowerCase()}`,
        priceCurrency: "AUD",
        ...(amount
          ? {
              priceSpecification: {
                "@type": "PriceSpecification",
                minPrice: Number(amount),
                priceCurrency: "AUD",
              },
            }
          : {}),
      };
    }),
  };

  const heroPrices = [
    ...basePrices.slice(0, 2),
    ...repairs.slice(0, 3).map((r) => ({ label: r.label, price: r.price, href: `/services/${r.slug}` })),
  ];
  const tablePrices = [
    ...basePrices,
    ...repairs.map((r) => ({ label: r.label, price: r.price, href: `/services/${r.slug}` })),
  ];

  return (
    <>
      <WebPageSchema title={h1} description={quickAnswer} url={url} />
      <BreadcrumbSchema
        items={[
          { name: "Home", url: SITE_URL },
          { name: "Car brands", url: `${SITE_URL}/cars` },
          { name: make.name, url },
        ]}
      />
      <FAQSchema faqs={make.faqs} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      <Nav />

      <main className="min-h-screen bg-[#050505] text-white">
        {/* HERO */}
        <section className="relative overflow-hidden px-6 pb-14 pt-28 sm:pt-36 lg:px-8">
          <div aria-hidden="true" className="pointer-events-none absolute -left-24 top-10 h-96 w-96 rounded-full bg-blue-600/20 blur-[140px]" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-40 h-80 w-80 rounded-full bg-sky-500/10 blur-[120px]" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.6) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
              maskImage: "radial-gradient(ellipse at top, black 30%, transparent 75%)",
            }}
          />

          <div className="relative mx-auto max-w-6xl">
            <nav aria-label="Breadcrumb" className="mb-6 text-sm text-zinc-500">
              <Link href="/" className="inline-block py-2 hover:text-blue-400">Home</Link>
              <span className="mx-2">/</span>
              <Link href="/cars" className="inline-block py-2 hover:text-blue-400">Car brands</Link>
              <span className="mx-2">/</span>
              <span className="text-zinc-300">{make.name}</span>
            </nav>

            <div className="grid items-center gap-10 lg:grid-cols-[1.25fr_1fr]">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue-300">
                  <Wrench size={14} aria-hidden="true" />
                  {make.name} service &amp; repairs
                </span>
                <h1 className="mt-6 text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
                  Mobile{" "}
                  <span className="bg-gradient-to-r from-blue-400 to-sky-300 bg-clip-text text-transparent">
                    {make.name}
                  </span>{" "}
                  Mechanic in Melbourne&apos;s West
                </h1>
                <p className="mt-6 max-w-2xl text-base leading-8 text-zinc-300 sm:text-lg">
                  {make.intro}
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={PHONE_LINK}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-sky-500 px-7 py-4 font-semibold shadow-[0_0_35px_rgba(37,99,235,0.4)] transition hover:-translate-y-0.5"
                  >
                    <Phone size={18} aria-hidden="true" />
                    Call {PHONE}
                  </a>
                  <Link
                    href="/book-service"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-4 font-semibold transition hover:border-blue-400"
                  >
                    <CalendarCheck size={18} aria-hidden="true" />
                    Book online
                  </Link>
                </div>

                <div className="mt-6 flex items-center gap-2 text-sm text-zinc-400">
                  <span className="flex text-yellow-400" aria-hidden="true">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <Star key={i} size={15} fill="currentColor" strokeWidth={0} />
                    ))}
                  </span>
                  <span>
                    <strong className="text-white">{GOOGLE_RATING}</strong> on Google from{" "}
                    {GOOGLE_REVIEW_COUNT} reviews
                  </span>
                </div>
              </div>

              {/* Price card */}
              <div className="rounded-[28px] border border-white/10 bg-gradient-to-b from-white/[0.07] to-white/[0.02] p-6 shadow-2xl backdrop-blur sm:p-8">
                <p className="text-sm font-semibold uppercase tracking-wider text-blue-300">
                  {make.name} prices at your door
                </p>
                <dl className="mt-5 space-y-3">
                  {heroPrices.map((p) => (
                    <div key={p.label} className="flex items-center justify-between gap-4 border-b border-white/5 pb-3 last:border-0">
                      <dt>
                        <Link href={p.href} className="inline-block py-2 text-zinc-200 hover:text-blue-300">
                          {p.label}
                        </Link>
                      </dt>
                      <dd className="whitespace-nowrap font-semibold text-white">{p.price}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 text-xs text-zinc-500">
                  Same price at home, work or roadside. Final price confirmed for your exact model before we start.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* TRUST STRIP */}
        <section className="border-y border-white/10 bg-white/[0.02] px-6 py-6 lg:px-8">
          <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-4 text-sm sm:grid-cols-4">
            {[
              { icon: BadgeDollarSign, title: "Price agreed first", text: "No surprises on the invoice" },
              { icon: ShieldCheck, title: "Warranty safe", text: "Logbook stamped, specified parts" },
              { icon: Clock3, title: "7 days, 7am–9pm", text: "Including public holidays" },
              { icon: MapPin, title: "We come to you", text: "Home, work or roadside" },
            ].map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-300">
                  <Icon size={19} aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-semibold text-white">{title}</span>
                  <span className="block text-zinc-400">{text}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* QUICK ANSWER (AEO/GEO) */}
        <section className="px-6 pt-14 lg:px-8">
          <div className="mx-auto max-w-4xl rounded-3xl border border-blue-500/25 bg-blue-500/[0.06] p-6 sm:p-8">
            <h2 className="text-xl font-bold sm:text-2xl">
              Need a {make.name} mechanic in Melbourne&apos;s west?
            </h2>
            <p className="mt-3 leading-8 text-zinc-300">{quickAnswer}</p>
          </div>
        </section>

        {/* MODELS */}
        <section className="px-6 pt-14 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-2xl font-bold sm:text-3xl">{make.name} models we service</h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {make.models.map((model) => (
                <li key={model} className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-zinc-200">
                  {modelLabel(model)}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* COMMON PROBLEMS */}
        <section className="px-6 pt-14 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-2xl font-bold sm:text-3xl">Common {make.name} problems we fix</h2>
            <p className="mt-3 text-zinc-400">
              What our mechanic looks for on a {make.name}, based on the cars we work on every week.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {make.notes.map((note) => (
                <div key={note.title} className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-blue-500/40 hover:bg-white/[0.05]">
                  <h3 className="flex items-center gap-2 text-lg font-semibold">
                    <CheckCircle2 size={18} className="shrink-0 text-blue-400" aria-hidden="true" />
                    {note.title}
                  </h3>
                  <p className="mt-2 leading-7 text-zinc-400">{note.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* COSTS */}
        <section className="px-6 pt-14 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-2xl font-bold sm:text-3xl">
              {make.name} service and repair costs in Melbourne
            </h2>
            <p className="mt-3 text-zinc-400">
              Starting prices for the {make.name} jobs we do most, at your location. Parts are quoted for your model before we start.
            </p>
            <div className="mt-6 overflow-hidden rounded-3xl border border-white/10">
              <table className="w-full text-left">
                <thead className="bg-white/[0.05] text-sm text-zinc-400">
                  <tr>
                    <th scope="col" className="px-6 py-3 font-medium">{make.name} job</th>
                    <th scope="col" className="px-6 py-3 text-right font-medium">Starting price</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {tablePrices.map((p) => (
                    <tr key={p.label} className="transition hover:bg-white/[0.03]">
                      <td className="px-6 py-4">
                        <Link href={p.href} className="inline-block py-2 text-zinc-100 hover:text-blue-300">
                          {make.name} {p.label.toLowerCase()}
                        </Link>
                      </td>
                      <td className="px-6 py-4 text-right font-semibold text-blue-300">{p.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm text-zinc-500">
              See the full <Link href="/services" className="text-blue-400 hover:underline">price list</Link>.
            </p>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="px-6 pt-14 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-2xl font-bold sm:text-3xl">How a mobile {make.name} service works</h2>
            <ol className="mt-6 grid gap-4 sm:grid-cols-2">
              {steps.map((step, i) => (
                <li key={step} className="flex gap-4 rounded-3xl border border-white/10 bg-white/[0.03] p-5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-600 font-bold">
                    {i + 1}
                  </span>
                  <span className="leading-7 text-zinc-300">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* GUIDES */}
        {make.guides.length > 0 && (
          <section className="px-6 pt-14 lg:px-8">
            <div className="mx-auto max-w-4xl">
              <h2 className="text-2xl font-bold sm:text-3xl">{make.name} guides from our mechanic</h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {make.guides.map((g) => (
                  <li key={g.slug}>
                    <Link
                      href={`/blogs/${g.slug}`}
                      className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-zinc-200 transition hover:border-blue-400"
                    >
                      <BookOpen size={18} className="shrink-0 text-blue-400" aria-hidden="true" />
                      {g.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* FAQ */}
        <section className="px-6 pt-14 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-2xl font-bold sm:text-3xl">{make.name} service questions</h2>
            <div className="mt-6 space-y-3">
              {make.faqs.map((f, i) => (
                <details key={f.question} open={i === 0} className="group rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-4 open:border-blue-500/30">
                  <summary className="cursor-pointer list-none font-semibold">
                    <span className="flex items-center justify-between gap-4">
                      {f.question}
                      <span className="text-xl text-blue-400 transition group-open:rotate-45" aria-hidden="true">+</span>
                    </span>
                  </summary>
                  <p className="mt-3 leading-7 text-zinc-400">{f.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* AREAS */}
        <section className="px-6 pt-14 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-2xl font-bold sm:text-3xl">{make.name} mechanic near you</h2>
            <p className="mt-3 text-zinc-400">
              We come to {make.name} owners across Melbourne&apos;s west and Geelong, including:
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {suburbs.map(([name, s]) => (
                <li key={s}>
                  <Link href={`/locations/${s}`} className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-4 py-2 text-sm text-zinc-300 hover:border-blue-400">
                    <MapPin size={13} className="text-blue-400" aria-hidden="true" />
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* CTA */}
        <section className="px-6 py-16 lg:px-8">
          <div className="relative mx-auto max-w-4xl overflow-hidden rounded-[32px] border border-blue-500/30 bg-gradient-to-br from-blue-600/25 via-[#0B1220] to-black p-8 text-center sm:p-12">
            <div aria-hidden="true" className="pointer-events-none absolute -top-20 left-1/2 h-60 w-60 -translate-x-1/2 rounded-full bg-blue-500/30 blur-[100px]" />
            <h2 className="relative text-3xl font-bold">Book your {make.name} in today</h2>
            <p className="relative mt-3 text-zinc-300">
              Price agreed before work starts. Same-day visits are often available.
            </p>
            <div className="relative mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <a href={PHONE_LINK} className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-7 py-4 font-semibold hover:bg-blue-500">
                <Phone size={18} aria-hidden="true" />
                Call {PHONE}
              </a>
              <Link href="/book-service" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-7 py-4 font-semibold hover:border-blue-400">
                <CalendarCheck size={18} aria-hidden="true" />
                Book online
              </Link>
            </div>
          </div>

          <div className="mx-auto mt-14 max-w-4xl">
            <h2 className="text-lg font-semibold text-zinc-300">Other brands we service</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {others.map((m) => (
                <li key={m.slug}>
                  <Link href={`/cars/${m.slug}`} className="inline-block rounded-full border border-white/10 px-4 py-2 text-sm text-zinc-400 hover:border-blue-400 hover:text-white">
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
