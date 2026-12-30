"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Phone, CalendarCheck, MessageCircle } from "lucide-react";

import {
  WHATSAPP_ENABLED,
  WHATSAPP_PHOTO_TEXT,
  whatsappLink,
} from "@/data/contact";

const HIDDEN_ROUTES = [
  "/admin",
  "/review-booking",
  "/booking-success",
];

export default function FloatingCallButton() {
  const pathname = usePathname();

  const shouldHide = HIDDEN_ROUTES.some((route) =>
    pathname.startsWith(route)
  );

  if (shouldHide) {
    return null;
  }

  const onBookingPage = pathname.startsWith("/book-service");

  return (
    <>
    {/* Mobile: sticky bottom bar with the two actions that matter */}
    <div className="h-16 sm:hidden" aria-hidden="true" />
    <div className="fixed inset-x-0 bottom-0 z-[9999] flex gap-2 border-t border-white/10 bg-[#0B1220]/95 p-2 backdrop-blur sm:hidden">
      <a
        href="tel:+61406396397"
        aria-label="Call Mechanic Near You on 0406 396 397"
        className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 text-sm font-semibold text-white"
      >
        <Phone size={18} aria-hidden="true" />
        Call 0406 396 397
      </a>
      {!onBookingPage && (
        <Link
          href="/book-service"
          data-cta="mobile_bar_book"
          className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/15 py-3 text-sm font-semibold text-white"
        >
          <CalendarCheck size={18} aria-hidden="true" />
          Book online
        </Link>
      )}
      {WHATSAPP_ENABLED && (
        <a
          href={whatsappLink(WHATSAPP_PHOTO_TEXT)}
          target="_blank"
          rel="noopener noreferrer"
          data-cta="mobile_bar_whatsapp"
          aria-label="Send a photo of the problem on WhatsApp"
          className="flex w-14 shrink-0 items-center justify-center rounded-xl bg-green-600 text-white"
        >
          <MessageCircle size={20} aria-hidden="true" />
        </a>
      )}
    </div>

    {/* Tablet and desktop: floating call button */}
    <div
      className="
        fixed
        bottom-6
        right-6
        z-[9999]
        hidden
        sm:flex
        flex-col
        items-end
      "
    >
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

      {WHATSAPP_ENABLED && (
        <a
          href={whatsappLink(WHATSAPP_PHOTO_TEXT)}
          target="_blank"
          rel="noopener noreferrer"
          data-cta="floating_whatsapp"
          aria-label="Send a photo of the problem on WhatsApp"
          title="Send a photo on WhatsApp"
          className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-green-600 text-white shadow-xl transition-transform duration-300 hover:scale-110 hover:bg-green-500"
        >
          <MessageCircle size={22} aria-hidden="true" />
        </a>
      )}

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
          transition-transform
          duration-300
          hover:scale-110
          hover:bg-blue-500
        "
      >
        <Phone
          className="relative z-10"
          size={28}
          aria-hidden="true"
        />
      </a>
    </div>
    </>
  );
}