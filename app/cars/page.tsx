import Link from "next/link";

import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WebPageSchema from "@/components/seo/WebPageSchema";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import { carMakes } from "@/data/carMakes";

const SITE_URL = "https://www.mechanicnearyou.com.au";
const URL = `${SITE_URL}/cars`;
const TITLE = "Car Brands We Service | Mobile Mechanic Melbourne West";

const GROUPS: [string, string[]][] = [
  ["Japanese", ["toyota", "mazda", "mitsubishi", "nissan", "isuzu", "subaru", "honda", "suzuki", "lexus"]],
  ["Korean", ["hyundai", "kia"]],
  ["Australian & American", ["ford", "holden", "jeep"]],
  ["European", ["volkswagen", "audi", "skoda", "bmw", "mercedes-benz"]],
  ["Chinese", ["mg", "gwm-haval", "byd", "ldv", "chery"]],
];
const DESCRIPTION =
  "Mobile mechanic for Toyota, Ford, Mazda, Hyundai, Kia, VW, Audi, BMW, Mercedes, BYD and 14 more brands. Service and repairs at your home or work in Melbourne's west.";

export const metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { type: "website", url: URL, title: TITLE, description: DESCRIPTION },
};

export default function CarsPage() {
  return (
    <>
      <WebPageSchema title={TITLE} description={DESCRIPTION} url={URL} />
      <BreadcrumbSchema
        items={[
          { name: "Home", url: SITE_URL },
          { name: "Car brands", url: URL },
        ]}
      />
      <Nav />
      <main className="min-h-screen bg-[#050505] px-6 pb-20 pt-24 text-white sm:pt-32 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Car brands we service at your door
          </h1>
          <p className="mt-6 leading-8 text-zinc-400">
            We service and repair all common makes and models across
            Melbourne&apos;s west and Geelong. Pick your brand to see the
            models we work on, what we check, prices and our model guides.
          </p>
          {GROUPS.map(([group, slugs]) => (
            <section key={group} className="mt-12">
              <h2 className="text-xl font-bold text-blue-300">{group} brands</h2>
              <ul className="mt-4 grid gap-4 sm:grid-cols-2">
                {carMakes
                  .filter((m) => slugs.includes(m.slug))
                  .map((m) => (
                    <li key={m.slug}>
                      <Link
                        href={`/cars/${m.slug}`}
                        className="block rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition hover:-translate-y-0.5 hover:border-blue-400 hover:bg-white/[0.05]"
                      >
                        <span className="text-lg font-semibold">{m.name} mechanic</span>
                        <span className="mt-2 block text-sm text-zinc-400">
                          {m.models.slice(0, 4).join(", ")}
                        </span>
                        <span className="mt-3 block text-sm font-semibold text-blue-300">
                          Service from $149 →
                        </span>
                      </Link>
                    </li>
                  ))}
              </ul>
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
