import Link from "next/link";

import { serviceAreas } from "@/data/serviceAreas";

type PriceItem = {
  slug: string;
  title: string;
  startingPrice?: string;
};

function shortTitle(title: string) {
  return title.replace(/\s+(in\s+)?Melbourne$/i, "").trim();
}

function priceLabel(price?: string) {
  const value = (price || "").replace(/[^0-9.]/g, "");
  return value ? `from $${value}` : "price on request";
}

export default function HomePriceList({ services }: { services: PriceItem[] }) {
  const areas = serviceAreas.filter((area) => area.slug !== "melbourne");

  return (
    <section
      id="prices"
      aria-labelledby="prices-heading"
      className="relative border-t border-white/10 py-20 md:py-24"
    >
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex rounded-full border border-blue-500/20 bg-blue-500/10 px-5 py-2 text-sm font-medium text-blue-300">
            Prices
          </span>

          <h2
            id="prices-heading"
            className="mt-6 text-3xl font-bold leading-tight text-white md:text-5xl"
          >
            How much does a mobile mechanic cost near you?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-zinc-400">
            When your car lets you down, the first thing you want to know is how
            much it will cost. So here are our starting prices for every job we
            do. We come to your home or work in Melbourne&apos;s west and
            Geelong, tell you the full price before we start, and never add
            anything without asking you first.
          </p>
        </div>

        <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <li key={service.slug}>
              <Link
                href={`/services/${service.slug}`}
                className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-white transition hover:border-blue-500/40 hover:text-blue-300"
              >
                <span className="font-medium">{shortTitle(service.title)}</span>
                <span className="shrink-0 text-sm text-zinc-400">
                  {priceLabel(service.startingPrice)}
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <p className="mx-auto mt-6 max-w-3xl text-center text-sm leading-6 text-zinc-400">
          Some prices include standard parts, and some are labour with parts
          extra. Each service page tells you which. The final price depends on
          your car, and we always confirm it before any work starts.
        </p>

        <div className="mt-8 text-center">
          <Link
            href="/price-checker"
            className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-500"
          >
            Check your price in 30 seconds
          </Link>
        </div>

        <div className="mx-auto mt-16 max-w-4xl text-center">
          <h3 className="text-2xl font-bold text-white md:text-3xl">
            Suburbs we come to
          </h3>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-zinc-400">
            We&apos;re based in Wyndham Vale and drive to you, 7 days a week from
            7am to 9pm. Pick your suburb to see local prices and what we fix
            most there.
          </p>

          <ul className="mt-8 flex flex-wrap justify-center gap-3">
            {areas.map((area) => (
              <li key={area.slug}>
                <Link
                  href={`/locations/${area.slug}`}
                  className="inline-flex rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-zinc-200 transition hover:border-blue-500/40 hover:text-blue-300"
                >
                  Mobile mechanic {area.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
