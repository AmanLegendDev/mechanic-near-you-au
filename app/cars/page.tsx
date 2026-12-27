import Link from "next/link";

import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WebPageSchema from "@/components/seo/WebPageSchema";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import { carMakes } from "@/data/carMakes";

const SITE_URL = "https://www.mechanicnearyou.com.au";
const URL = `${SITE_URL}/cars`;
const TITLE = "Car Brands We Service | Mobile Mechanic Melbourne West";
const DESCRIPTION =
  "Mobile servicing and repairs for Toyota, Ford, Mazda, Hyundai, Kia, Mitsubishi, Nissan, Isuzu and more at your home or work across Melbourne's west and Geelong.";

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
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {carMakes.map((m) => (
              <li key={m.slug}>
                <Link
                  href={`/cars/${m.slug}`}
                  className="block rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-blue-400"
                >
                  <span className="text-lg font-semibold">{m.name} service &amp; repairs</span>
                  <span className="mt-2 block text-sm text-zinc-400">
                    {m.models.slice(0, 4).join(", ")}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Footer />
    </>
  );
}
