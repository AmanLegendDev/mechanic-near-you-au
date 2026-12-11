import Link from "next/link";
import { Wrench, Home, ArrowLeft, CalendarCheck } from "lucide-react";

export const metadata = {
  title: { absolute: "Page not found | Mechanic Near You" },
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-5">
      <div className="max-w-3xl w-full text-center">

        <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full border border-blue-500/20 bg-blue-500/10">
          <Wrench size={50} className="text-blue-400" />
        </div>

        <p className="mt-10 text-blue-400 font-semibold tracking-widest uppercase">
          Error 404
        </p>

        <h1 className="mt-4 text-5xl md:text-6xl font-black leading-tight">
          Page Not Found
        </h1>

        <p className="mt-6 text-lg leading-8 text-zinc-400 max-w-2xl mx-auto">
          Sorry, the page you are looking for doesn't exist, may have been
          moved or the URL is incorrect. You can continue browsing our
          professional mobile mechanic services across Melbourne's west and Geelong.
        </p>

        <div className="mt-12 flex flex-wrap justify-center gap-4">

          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-2xl bg-blue-600 px-7 py-4 font-semibold text-white transition-all duration-300 hover:scale-105"
          >
            <Home size={20} />
            Back to Home
          </Link>

          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-7 py-4 font-semibold text-white transition-all duration-300 hover:border-blue-500/30 hover:bg-white/10"
          >
            <Wrench size={20} />
            View Services
          </Link>

          <Link
            href="/book-service"
            className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-7 py-4 font-semibold text-white transition-all duration-300 hover:border-blue-500/30 hover:bg-white/10"
          >
            <CalendarCheck size={20} />
            Book Service
          </Link>

        </div>

        <Link
          href="/"
          className="mt-12 inline-flex items-center gap-2 text-zinc-400 transition-colors hover:text-blue-400"
        >
          <ArrowLeft size={18} />
          Return to Homepage
        </Link>

      </div>
    </main>
  );
}