import Image from "next/image";
import { Phone, ShieldCheck, Wrench, BadgeCheck, Star } from "lucide-react";
import { GOOGLE_RATING, GOOGLE_REVIEW_COUNT } from "@/data/googleReviews";

const SITE_URL = "https://www.mechanicnearyou.com.au";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_URL}/#ankit-bedi`,
  name: "Ankit Bedi",
  jobTitle: "Mobile Mechanic",
  image: `${SITE_URL}/images/ankit-bedi-mobile-mechanic.jpg`,
  worksFor: { "@id": `${SITE_URL}/#organization` },
  workLocation: {
    "@type": "Place",
    name: "Wyndham Vale, VIC 3024",
  },
  knowsAbout: [
    "Car servicing",
    "Logbook servicing",
    "Brake repairs",
    "Battery replacement",
    "Car diagnostics",
    "Pre-purchase car inspections",
  ],
};

export default function MeetYourMechanic({ withSchema = true }) {
  return (
    <section
      id="meet-your-mechanic"
      className="relative overflow-hidden bg-[#050505] px-6 py-20 text-white lg:px-8"
    >
      {withSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 top-1/3 h-80 w-80 rounded-full bg-blue-600/15 blur-[130px]"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative mx-auto w-full max-w-md">
          <div className="overflow-hidden rounded-[32px] border border-white/10 shadow-[0_30px_80px_rgba(0,0,0,0.6)]">
            <Image
              src="/images/ankit-bedi-mobile-mechanic.webp"
              alt="Ankit Bedi, mobile mechanic at Mechanic Near You, working on a car engine"
              width={800}
              height={995}
              sizes="(max-width: 1024px) 90vw, 440px"
              className="h-auto w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-white/10 bg-[#0B1220] px-5 py-3 text-sm shadow-xl">
            <span className="flex text-yellow-400" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} size={14} fill="currentColor" strokeWidth={0} />
              ))}
            </span>
            <span>
              <strong>{GOOGLE_RATING}</strong> from {GOOGLE_REVIEW_COUNT} Google reviews
            </span>
          </div>
        </div>

        <div>
          <span className="inline-flex rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue-300">
            Meet your mechanic
          </span>
          <h2 className="mt-6 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            Hi, I&apos;m Ankit Bedi.
          </h2>
          <p className="mt-6 text-lg leading-8 text-zinc-300">
            I&apos;m the mechanic behind Mechanic Near You. When you book, you deal
            with me directly, not a call centre. I come to your home or work in
            Wyndham Vale, Werribee, Tarneit and across Melbourne&apos;s west and
            Geelong, explain what your car actually needs, and give you the
            price before I start.
          </p>
          <p className="mt-4 leading-8 text-zinc-400">
            I&apos;ve been working on cars for 5 years. My rule is simple: fix it
            properly, only replace what&apos;s worn, and leave your car the way I&apos;d
            want my own.
          </p>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {[
              { icon: Wrench, text: "5 years working on cars" },
              { icon: ShieldCheck, text: "Public liability insured" },
              { icon: BadgeCheck, text: "Registered business, ABN 54 702 592 836" },
              { icon: Phone, text: "Call or text me 7 days, 7am–9pm" },
            ].map(({ icon: Icon, text }) => (
              <li
                key={text}
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-zinc-200"
              >
                <Icon size={18} className="shrink-0 text-blue-400" aria-hidden="true" />
                {text}
              </li>
            ))}
          </ul>

          <a
            href="tel:+61406396397"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-sky-500 px-7 py-4 font-semibold shadow-[0_0_35px_rgba(37,99,235,0.4)] transition hover:-translate-y-0.5"
          >
            <Phone size={18} aria-hidden="true" />
            Call Ankit on 0406 396 397
          </a>
        </div>
      </div>
    </section>
  );
}
