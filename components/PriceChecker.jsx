"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Phone, CalendarCheck, MessageCircle, Clock } from "lucide-react";

import { whatsappLink } from "@/data/contact";

function shortTitle(title) {
  return String(title || "")
    .replace(/\s+(in\s+)?Melbourne$/i, "")
    .trim();
}

function priceNumber(price) {
  const value = String(price || "").replace(/[^0-9.]/g, "");
  return value ? `$${value}` : null;
}

function track(eventName, params) {
  if (typeof window === "undefined") return;
  const gtag = window.gtag;
  if (typeof gtag !== "function") return;
  gtag("event", eventName, { ...params, page_path: window.location.pathname });
}

export default function PriceChecker({ services, makes }) {
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const [serviceId, setServiceId] = useState("");

  const sortedServices = useMemo(
    () =>
      [...services].sort((a, b) =>
        shortTitle(a.title).localeCompare(shortTitle(b.title))
      ),
    [services]
  );

  const selected = sortedServices.find((s) => s.id === serviceId) || null;
  const price = selected ? priceNumber(selected.startingPrice) : null;

  const carLabel = [make, model.trim()].filter(Boolean).join(" ");

  const onServiceChange = (value) => {
    setServiceId(value);
    const service = sortedServices.find((s) => s.id === value);
    if (service) {
      track("price_check", {
        service_name: shortTitle(service.title),
        car_make: make || "not set",
      });
    }
  };

  const whatsappText = selected
    ? `Hi Ankit, I'd like a price for ${shortTitle(selected.title).toLowerCase()}${
        carLabel ? ` on my ${carLabel}` : ""
      }. My suburb is: `
    : "Hi Ankit, I'd like a price for my car. My suburb is: ";

  return (
    <div className="mx-auto max-w-3xl rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm font-medium text-zinc-300">1. Your car</span>
          <select
            value={make}
            onChange={(e) => setMake(e.target.value)}
            className="mt-2 w-full rounded-xl border border-white/15 bg-[#0B1220] px-4 py-3 text-white focus:border-blue-500 focus:outline-none"
          >
            <option value="">Choose make (optional)</option>
            {makes.map((m) => (
              <option key={m.slug} value={m.name}>
                {m.name}
              </option>
            ))}
            <option value="Other">Other</option>
          </select>
        </label>

        <label className="block">
          <span className="text-sm font-medium text-zinc-300">Model (optional)</span>
          <input
            type="text"
            value={model}
            maxLength={40}
            onChange={(e) => setModel(e.target.value)}
            placeholder="e.g. Corolla, Ranger, CX-5"
            className="mt-2 w-full rounded-xl border border-white/15 bg-[#0B1220] px-4 py-3 text-white placeholder:text-zinc-500 focus:border-blue-500 focus:outline-none"
          />
        </label>
      </div>

      <label className="mt-5 block">
        <span className="text-sm font-medium text-zinc-300">2. What do you need?</span>
        <select
          value={serviceId}
          onChange={(e) => onServiceChange(e.target.value)}
          className="mt-2 w-full rounded-xl border border-white/15 bg-[#0B1220] px-4 py-3 text-white focus:border-blue-500 focus:outline-none"
        >
          <option value="">Choose a service or repair</option>
          {sortedServices.map((s) => (
            <option key={s.id} value={s.id}>
              {shortTitle(s.title)}
            </option>
          ))}
        </select>
      </label>

      <div aria-live="polite">
        {selected && (
          <div className="mt-8 rounded-2xl border border-blue-500/30 bg-blue-500/10 p-6">
            <p className="text-sm text-blue-200">
              {shortTitle(selected.title)}
              {carLabel ? ` for your ${carLabel}` : ""}
            </p>

            <p className="mt-2 text-4xl font-bold text-white">
              {price ? (
                <>
                  <span className="text-lg font-medium text-zinc-300">from </span>
                  {price}
                </>
              ) : (
                <span className="text-2xl">Price on request</span>
              )}
            </p>

            {selected.estimatedTime && (
              <p className="mt-3 flex items-center gap-2 text-sm text-zinc-300">
                <Clock size={16} aria-hidden="true" />
                Usually takes {selected.estimatedTime}
              </p>
            )}

            <p className="mt-4 text-sm leading-6 text-zinc-300">
              We come to your home or work. Parts depend on your exact car, so we
              confirm the full price with you before any work starts. No surprise
              extras.{" "}
              <Link
                href={`/services/${selected.slug}`}
                className="text-blue-300 underline underline-offset-4"
              >
                What&apos;s included
              </Link>
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <Link
                href={`/book-service?service=${encodeURIComponent(selected.id)}`}
                className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-500"
              >
                <CalendarCheck size={18} aria-hidden="true" />
                Book this
              </Link>

              <a
                href="tel:+61406396397"
                className="flex items-center justify-center gap-2 rounded-xl border border-white/15 px-4 py-3 text-sm font-semibold text-white hover:border-blue-500/50"
              >
                <Phone size={18} aria-hidden="true" />
                Call now
              </a>

              <a
                href={whatsappLink(whatsappText)}
                target="_blank"
                rel="noopener noreferrer"
                data-cta="price_checker_whatsapp"
                className="flex items-center justify-center gap-2 rounded-xl border border-green-500/40 px-4 py-3 text-sm font-semibold text-green-300 hover:border-green-400"
              >
                <MessageCircle size={18} aria-hidden="true" />
                WhatsApp us
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
