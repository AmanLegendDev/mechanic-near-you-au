import Link from "next/link";
import { ArrowRight } from "lucide-react";

import type { ServiceArea } from "@/data/serviceAreas";

/*
 * Extra location content that was already written in data/serviceAreas.ts
 * but not shown on the page: quick answer, price table, breakdown guide,
 * logbook service, booking steps and related links.
 */

// Matches a price-table row to its service page when the row has no href
const SERVICE_LINKS: [RegExp, string][] = [
  [/brake inspection/i, "/services/brake-inspection-melbourne"],
  [/engine mount/i, "/services/engine-mount-replacement-melbourne"],
  [/control arm/i, "/services/control-arm-replacement-melbourne"],
  [/shock absorber/i, "/services/shock-absorber-replacement-melbourne"],
  [/rocker cover/i, "/services/rocker-cover-gasket-replacement-melbourne"],
  [/spark plug/i, "/services/spark-plug-replacement-melbourne"],
  [/ignition coil/i, "/services/ignition-coil-replacement-melbourne"],
  [/glow plug/i, "/services/glow-plug-replacement-melbourne"],
  [/thermostat/i, "/services/thermostat-replacement-melbourne"],
  [/logbook/i, "/services/mobile-logbook-service-melbourne"],
  [/jump/i, "/services/jump-start-car-battery-service-melbourne"],
  [/battery/i, "/services/engine-battery-replacement-melbourne"],
  [/caliper/i, "/services/brake-caliper-replacement-melbourne"],
  [/brake|rotor/i, "/services/brake-rotor-replacement-melbourne"],
  [/tyre|puncture/i, "/services/tyre-puncture-repair-melbourne"],
  [/alternator/i, "/services/alternator-replacement-melbourne"],
  [/starter/i, "/services/starter-motor-replacement-melbourne"],
  [/coolant/i, "/services/coolant-replacement-melbourne"],
  [/water pump/i, "/services/water-pump-replacement-melbourne"],
  [/oil change/i, "/services/oil-change-service-melbourne"],
  [/drive belt/i, "/services/drive-belt-replacement-melbourne"],
  [/pre-purchase|inspection/i, "/services/pre-purchase-car-inspection-melbourne"],
  [/filter/i, "/services/air-cabin-filter-replacement-melbourne"],
  [/globe|bulb/i, "/services/globe-bulb-replacement-melbourne"],
  [/wiper/i, "/services/wiper-blade-replacement-melbourne"],
  [/catalytic/i, "/services/catalytic-converter-replacement-melbourne"],
  [/exhaust/i, "/services/exhaust-repair-melbourne"],
  [/o2 sensor|oxygen/i, "/services/o2-sensor-replacement-melbourne"],
  [/fuel pump/i, "/services/fuel-pump-replacement-melbourne"],
  [/transmission/i, "/services/transmission-service-melbourne"],
  [/headlight/i, "/services/headlight-restoration-melbourne"],
  [/bumper/i, "/services/bumper-repair-melbourne"],
  [/mirror/i, "/services/mirror-replacement-melbourne"],
  [/service/i, "/services/general-service-melbourne"],
];

function serviceHref(name: string, href?: string) {
  if (href) return href;
  const match = SERVICE_LINKS.find(([pattern]) => pattern.test(name));
  return match ? match[1] : undefined;
}

const sectionClass = "border-t border-white/10 py-20";
const containerClass = "mx-auto max-w-7xl px-6 lg:px-8";
const labelClass =
  "inline-flex rounded-full border border-blue-500/20 bg-blue-500/10 px-5 py-2 text-sm font-medium text-blue-300";
const headingClass = "mt-6 text-3xl font-bold leading-tight md:text-5xl";
const tableWrapClass =
  "mt-10 overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.03]";
const thClass = "px-5 py-4 text-left text-sm font-semibold text-white";
const tdClass = "px-5 py-4 align-top text-sm text-zinc-300 md:text-base";

type RelatedBlog = { title: string; slug: string };

export default function LocationDetails({
  area,
  relatedBlogs,
}: {
  area: ServiceArea;
  relatedBlogs: RelatedBlog[];
}) {
  const prices = area.pricingTable?.items ?? [];
  const priceOf = (pattern: RegExp) =>
    prices.find((item) => pattern.test(item.service))?.priceFrom;

  const generalPrice = priceOf(/general|minor|car service/i) ?? "$149";
  const logbookPrice = priceOf(/logbook/i) ?? "$179";
  const batteryPrice = priceOf(/battery/i) ?? "$110";

  // Related links: the area's own list, then matching blogs, no duplicates
  const seen = new Set<string>();
  const relatedLinks = [
    ...(area.internalLinks ?? []).map((link) => ({ label: link.label, href: link.href })),
    ...relatedBlogs.map((blog) => ({ label: blog.title, href: `/blogs/${blog.slug}` })),
  ].filter((link) => {
    if (seen.has(link.href)) return false;
    seen.add(link.href);
    return true;
  });

  return (
    <>
      {/* Quick answer */}
      <section className="border-t border-white/10 py-14">
        <div className={containerClass}>
          <div className="rounded-3xl border border-blue-500/20 bg-blue-500/[0.06] p-6 md:p-8">
            <h2 className="text-xl font-bold md:text-2xl">
              Is there a mobile mechanic in {area.name}?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-300 md:text-lg">
              <strong className="text-white">Quick answer:</strong> Yes. Mechanic
              Near You comes to your home, work or roadside in {area.name}, 7 days a
              week from 7am to 9pm, including public holidays. A general service
              starts from {generalPrice}, a logbook service from {logbookPrice} and
              a battery replacement from {batteryPrice}. Call{" "}
              <a href="tel:0406396397" className="font-semibold text-blue-300 underline">
                0406 396 397
              </a>{" "}
              or{" "}
              <Link href="/book-service" className="font-semibold text-blue-300 underline">
                book online
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {/* Prices */}
      {area.pricingTable && prices.length > 0 && (
        <section className={sectionClass}>
          <div className={containerClass}>
            <span className={labelClass}>PRICES</span>
            <h2 className={headingClass}>{area.pricingTable.heading}</h2>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-zinc-400">
              {area.pricingTable.intro}
            </p>

            <div className={tableWrapClass}>
              <table className="w-full min-w-[520px] border-collapse">
                <thead className="border-b border-white/10 bg-white/[0.04]">
                  <tr>
                    <th className={thClass}>Service</th>
                    <th className={thClass}>Price from</th>
                    <th className={thClass}>Usual time</th>
                  </tr>
                </thead>
                <tbody>
                  {prices.map((item) => {
                    const href = serviceHref(item.service, item.href);

                    return (
                      <tr key={item.service} className="border-b border-white/5 last:border-0">
                        <td className={tdClass}>
                          {href ? (
                            <Link href={href} className="inline-block py-2 text-blue-300 hover:text-blue-200 hover:underline">
                              {item.service}
                            </Link>
                          ) : (
                            item.service
                          )}
                        </td>
                        <td className={`${tdClass} font-semibold text-white`}>{item.priceFrom}</td>
                        <td className={tdClass}>{item.usualTime}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <p className="mt-6 max-w-3xl text-zinc-400">
              {area.pricingTable.footer}{" "}
              <Link
                href={area.pricingTable.fullPriceListHref ?? "/services"}
                className="text-blue-300 underline hover:text-blue-200"
              >
                See all services and prices
              </Link>
              .
            </p>
          </div>
        </section>
      )}

      {/* Breakdown guide */}
      {area.breakdownGuide && area.breakdownGuide.items.length > 0 && (
        <section className={sectionClass}>
          <div className={containerClass}>
            <span className={labelClass}>BREAKDOWNS</span>
            <h2 className={headingClass}>{area.breakdownGuide.heading}</h2>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-zinc-400">
              {area.breakdownGuide.intro}
            </p>

            <div className={tableWrapClass}>
              <table className="w-full min-w-[640px] border-collapse">
                <thead className="border-b border-white/10 bg-white/[0.04]">
                  <tr>
                    <th className={thClass}>What happens</th>
                    <th className={thClass}>Likely cause</th>
                    <th className={thClass}>What we do</th>
                  </tr>
                </thead>
                <tbody>
                  {area.breakdownGuide.items.map((item) => (
                    <tr key={item.symptom} className="border-b border-white/5 last:border-0">
                      <td className={`${tdClass} text-white`}>{item.symptom}</td>
                      <td className={tdClass}>{item.likelyCause}</td>
                      <td className={tdClass}>{item.action}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-6 max-w-3xl text-zinc-400">
              {area.breakdownGuide.footer}
              {area.breakdownGuide.batteryGuideHref && (
                <>
                  {" "}
                  <Link
                    href={area.breakdownGuide.batteryGuideHref}
                    className="text-blue-300 underline hover:text-blue-200"
                  >
                    Read our battery guide
                  </Link>
                  .
                </>
              )}
            </p>
          </div>
        </section>
      )}

      {/* Logbook service */}
      {area.logbookService && (
        <section className={sectionClass}>
          <div className={`${containerClass} grid gap-10 lg:grid-cols-2`}>
            <div>
              <span className={labelClass}>LOGBOOK SERVICE</span>
              <h2 className={headingClass}>{area.logbookService.heading}</h2>
              <div className="mt-6 space-y-5">
                {area.logbookService.paragraphs.map((paragraph, index) => (
                  <p key={index} className="text-lg leading-relaxed text-zinc-400">
                    {paragraph}
                  </p>
                ))}
              </div>
              {area.logbookService.guideHref && (
                <Link
                  href={area.logbookService.guideHref}
                  className="mt-6 inline-flex items-center gap-2 font-semibold text-blue-300 hover:text-blue-200"
                >
                  Read the logbook service guide <ArrowRight size={16} aria-hidden="true" />
                </Link>
              )}
            </div>

            {area.logbookService.includes.length > 0 && (
              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8">
                <h3 className="text-lg font-semibold">What a logbook service includes</h3>
                <ul className="mt-5 space-y-3">
                  {area.logbookService.includes.map((item) => (
                    <li key={item} className="flex gap-3 text-zinc-300">
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}

      {/* How booking works */}
      {area.bookingSteps && area.bookingSteps.steps.length > 0 && (
        <section className={sectionClass}>
          <div className={containerClass}>
            <span className={labelClass}>HOW IT WORKS</span>
            <h2 className={headingClass}>{area.bookingSteps.heading}</h2>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-zinc-400">
              {area.bookingSteps.intro}
            </p>

            <ol className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {area.bookingSteps.steps.map((step, index) => (
                <li key={step.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                  <span className="text-sm font-semibold text-blue-300">Step {index + 1}</span>
                  <h3 className="mt-2 text-lg font-semibold">{step.title}</h3>
                  <p className="mt-3 text-zinc-400">{step.description}</p>
                </li>
              ))}
            </ol>

            <p className="mt-8 max-w-3xl text-zinc-400">
              {area.bookingSteps.comparison}
              {area.bookingSteps.comparisonGuideHref && (
                <>
                  {" "}
                  <Link
                    href={area.bookingSteps.comparisonGuideHref}
                    className="text-blue-300 underline hover:text-blue-200"
                  >
                    Mobile mechanic or workshop?
                  </Link>
                </>
              )}
            </p>
          </div>
        </section>
      )}

      {/* Related guides and services */}
      {relatedLinks.length > 0 && (
        <section className={sectionClass}>
          <div className={containerClass}>
            <span className={labelClass}>RELATED</span>
            <h2 className={headingClass}>Guides and services for {area.name} drivers</h2>

            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {relatedLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="flex h-full items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-white transition hover:border-blue-500/40 hover:bg-blue-500/[0.06]"
                  >
                    <span>{link.label}</span>
                    <ArrowRight size={16} aria-hidden="true" className="shrink-0 text-blue-300" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
