"use client";
import { usePathname } from "next/navigation";
import { Phone } from "lucide-react"

export default function FloatingCallButton() {
  const pathname = usePathname();

  const hiddenRoutes = [
  "/admin",
  "/review-booking",
  "/booking-success",
];

if (
  hiddenRoutes.some((route) =>
    pathname.startsWith(route)
  )
) {
  return null;
}

    if (pathname.startsWith("/admin")) {
    return null;
  }
  return (
    <div className="fixed bottom-6 right-6 z-[9999] flex flex-col items-end">

      <div
        className="
          mb-3
          rounded-xl
          border
          border-blue-500/20
          bg-[#0B1220]/95
          px-4
          py-2
          text-right
          shadow-xl
          backdrop-blur
        "
      >
        <p className="text-xs font-semibold text-white">
          Call Us
        </p>

        <p className="text-[11px] text-zinc-400">
          7:00 AM – 9:00 PM
        </p>
      </div>

      <a
        href="tel:+61406396397"
        aria-label="Call Mechanic Near You"
        className="
          group
          relative
          flex
          h-16
          w-16
          items-center
          justify-center
          rounded-full
          bg-blue-600
          text-white
          shadow-[0_0_35px_rgba(37,99,235,.45)]
          transition-all
          duration-300
          hover:scale-110
          hover:bg-blue-500
        "
      >
        <span
          className="
            absolute
            inset-0
            animate-ping
            rounded-full
            bg-blue-500
            opacity-30
          "
        />

        <Phone
          className="relative z-10"
          size={28}
        />
      </a>
    </div>
  );
}