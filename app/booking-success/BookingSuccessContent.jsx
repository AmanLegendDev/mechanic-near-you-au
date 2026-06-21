"use client";
export const dynamic = "force-dynamic";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer"

export default function BookingSuccessPage() {
  const searchParams = useSearchParams();

  const bookingId =
    searchParams.get("id");

  return (
    <>
      <Nav />

      <main className="relative min-h-screen overflow-hidden bg-[#0B1220] text-white">

        {/* Background Glow */}

        <div className="absolute left-[-150px] top-20 h-[350px] w-[350px] rounded-full bg-blue-500/10 blur-[140px]" />

        <div className="absolute right-[-150px] bottom-20 h-[350px] w-[350px] rounded-full bg-cyan-500/10 blur-[140px]" />

        <div className="mx-auto flex min-h-screen max-w-4xl items-center justify-center px-4 py-32">

          <div className="w-full rounded-[40px] border border-white/10 bg-white/[0.03] p-8 backdrop-blur-xl md:p-12">

            {/* Logo */}

            <div className="flex justify-center">

              <Image
                src="/logo.png"
                alt="Logo"
                width={90}
                height={90}
                className="h-auto w-auto"
              />

            </div>

            {/* Success Icon */}

          

            {/* Heading */}

            <div className="mt-4 text-center">

              <h1 className="text-4xl font-bold md:text-5xl mb-4">
                Booking Submitted
              </h1>

              <p className="mx-auto mt-4 max-w-xl text-slate-400">
                Thank you for choosing our mobile mechanic service.
                Your request has been received and is now under review.
              </p>

            </div>

            {/* Booking ID */}

            <div className="mt-10 rounded-3xl border border-blue-500/20 bg-blue-500/10 p-6 text-center">

              <p className="text-xs uppercase tracking-[0.25em] text-slate-400">
                Booking Reference
              </p>

              <p className="mt-3 text-2xl font-bold text-sky-400">
                {bookingId}
              </p>

            </div>

            

            {/* What Happens Next */}

            <div className="mt-10 rounded-3xl border border-white/10 bg-white/[0.03] p-6">

              <h2 className="mb-6 text-xl font-semibold">
                What Happens Next?
              </h2>

              <div className="space-y-5">

                <div className="flex gap-4">
                  <div className="mt-1 h-3 w-3 rounded-full bg-blue-500" />
                  <p className="text-slate-300">
                    Our team reviews your booking details.
                  </p>
                </div>

                <div className="flex gap-4">
                  <div className="mt-1 h-3 w-3 rounded-full bg-cyan-500" />
                  <p className="text-slate-300">
                    We contact you to confirm the service.
                  </p>
                </div>

                <div className="flex gap-4">
                  <div className="mt-1 h-3 w-3 rounded-full bg-green-500" />
                  <p className="text-slate-300">
                    A mechanic is assigned and scheduled.
                  </p>
                </div>

              </div>

            </div>

            {/* Contact */}

            <div className="mt-10 rounded-3xl border border-white/10 bg-white/[0.03] p-6 text-center">

              <p className="text-slate-400">
                Need immediate assistance?
              </p>

              <a
                href="tel:+61406396397"
                className="
                  mt-4
                  inline-flex
                  items-center
                  justify-center
                  rounded-2xl
                  border
                  border-green-500/20
                  bg-green-500/10
                  px-6
                  py-4
                  font-semibold
                  text-green-400
                  transition
                  hover:bg-green-500/20
                "
              >
                📞 +61 406 396 397
              </a>

            </div>

            {/* Buttons */}

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">

              <Link
                href="/"
                className="
                  flex-1
                  rounded-2xl
                  border
                  border-white/10
                  px-6
                  py-4
                  text-center
                  font-medium
                  transition
                  hover:bg-white/5
                "
              >
                Return Home
              </Link>

              <a
                href="tel:+61406396397"
                className="
                  flex-1
                  rounded-2xl
                  bg-gradient-to-r
                  from-sky-500
                  via-blue-600
                  to-indigo-600
                  px-6
                  py-4
                  text-center
                  font-semibold
                  transition
                  hover:-translate-y-1
                "
              >
                Call Now
              </a>

            </div>

          </div>

        </div>
<div className="p-4"><Footer/></div>
      </main>
    </>
  );
}