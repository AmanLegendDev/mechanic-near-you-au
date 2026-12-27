import Link from "next/link";

// Server-rendered related links, so every page links to and from its topic neighbours.
export default function RelatedLinks({ heading, blogs = [], service = null }) {
  if (!blogs.length && !service) return null;

  return (
    <section className="border-t border-white/10 bg-[#050505] px-4 py-14 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        {service && (
          <Link
            href={`/services/${service.slug}`}
            className="mb-10 flex flex-col justify-between gap-3 rounded-3xl border border-blue-500/30 bg-blue-500/10 p-6 transition hover:border-blue-400 sm:flex-row sm:items-center"
          >
            <span>
              <span className="block text-xs font-semibold uppercase tracking-wider text-blue-300">Related service</span>
              <span className="mt-1 block text-lg font-semibold">
                {service.title.replace(/ Melbourne$/i, "")} at your home or work
              </span>
            </span>
            <span className="whitespace-nowrap font-semibold text-blue-300">
              {service.startingPrice ? `From $${service.startingPrice} →` : "See price →"}
            </span>
          </Link>
        )}

        {blogs.length > 0 && (
          <>
            <h2 className="text-2xl font-bold">{heading}</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {blogs.map((b) => (
                <li key={b.slug}>
                  <Link
                    href={`/blogs/${b.slug}`}
                    className="block h-full rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-zinc-200 transition hover:border-blue-400 hover:text-white"
                  >
                    {b.title}
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </section>
  );
}
