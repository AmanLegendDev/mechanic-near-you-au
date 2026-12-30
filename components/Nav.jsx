"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  Phone,
  X,
  CalendarPlus,
  Star,
  Clock3,
  MapPin,
  ChevronDown,
} from "lucide-react";
import { GOOGLE_RATING, GOOGLE_REVIEW_COUNT } from "@/data/googleReviews";
import { serviceMenu, areaMenu, brandMenu } from "@/components/navMenus";

const navLinks = [
  { name: "SERVICES", href: "/services", menu: "services" },
  { name: "AREAS", href: "/locations", menu: "areas" },
  { name: "CAR BRANDS", href: "/cars", menu: "brands" },
  { name: "BLOGS", href: "/blogs" },
  { name: "PRICES", href: "/price-checker" },
  { name: "CONTACT", href: "/#contact" },
];

function DesktopPanel({ menu }) {
  if (menu === "services") {
    return (
      <div className="w-[560px] p-6">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-blue-300">Popular services · price from</p>
        <ul className="grid grid-cols-2 gap-1">
          {serviceMenu.map((s) => (
            <li key={s.href}>
              <Link href={s.href} className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm text-zinc-200 transition hover:bg-white/5 hover:text-white">
                <span>{s.label}</span>
                <span className="font-semibold text-blue-300">{s.price}</span>
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/services" className="mt-4 block rounded-xl bg-blue-600/15 px-4 py-3 text-center text-sm font-semibold text-blue-200 hover:bg-blue-600/25">
          See all services &amp; prices →
        </Link>
      </div>
    );
  }
  if (menu === "areas") {
    return (
      <div className="max-h-[calc(100dvh-10rem)] w-[720px] overflow-y-auto overscroll-contain p-6">
        <div className="grid grid-cols-4 gap-6">
          {areaMenu.map((g) => (
            <div key={g.group}>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-blue-300">{g.group}</p>
              <ul className="space-y-1">
                {g.areas.map(([name, slug]) => (
                  <li key={slug}>
                    <Link href={`/locations/${slug}`} className="block rounded-lg px-2 py-1.5 text-sm text-zinc-300 transition hover:bg-white/5 hover:text-white">
                      {name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <Link href="/locations" className="mt-5 block rounded-xl bg-blue-600/15 px-4 py-3 text-center text-sm font-semibold text-blue-200 hover:bg-blue-600/25">
          See all areas we cover →
        </Link>
      </div>
    );
  }
  return (
    <div className="w-[560px] p-6">
      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-blue-300">Brands we service</p>
      <ul className="grid grid-cols-3 gap-1">
        {brandMenu.map(([name, slug]) => (
          <li key={slug}>
            <Link href={`/cars/${slug}`} className="block rounded-lg px-3 py-2 text-sm text-zinc-300 transition hover:bg-white/5 hover:text-white">
              {name}
            </Link>
          </li>
        ))}
      </ul>
      <Link href="/cars" className="mt-4 block rounded-xl bg-blue-600/15 px-4 py-3 text-center text-sm font-semibold text-blue-200 hover:bg-blue-600/25">
        All car brands →
      </Link>
    </div>
  );
}

function mobileItems(menu) {
  if (menu === "services") return serviceMenu.map((s) => [`${s.label} · $${s.price.replace("$", "")}`, s.href]);
  if (menu === "areas") return areaMenu.flatMap((g) => g.areas.map(([n, slug]) => [n, `/locations/${slug}`]));
  if (menu === "brands") return brandMenu.map(([n, slug]) => [n, `/cars/${slug}`]);
  return [];
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openSection, setOpenSection] = useState(null);
  const pathname = usePathname() || "/";

  // Solid header once the page scrolls, so text never shows through it
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href) =>
    !href.includes("#") && (pathname === href || pathname.startsWith(href + "/"));

  // Prevent background scrolling while mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Close mobile menu with Escape key
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <>
      {/* Header */}
      <header
        className={`fixed left-0 top-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? "border-b border-white/10 bg-[#050505] shadow-[0_10px_30px_rgba(0,0,0,0.45)]"
            : "bg-gradient-to-b from-black/70 to-transparent"
        }`}
      >
        {/* Trust bar (desktop) - folds away on scroll */}
        <div
          className={`hidden overflow-hidden border-b border-white/10 bg-blue-600/10 transition-all duration-300 lg:block ${
            scrolled ? "max-h-0 border-transparent opacity-0" : "max-h-8 opacity-100"
          }`}
        >
          <div className="mx-auto flex h-7 max-w-7xl items-center justify-between px-8 text-xs text-zinc-300">
            <div className="flex items-center gap-6">
              <span className="flex items-center gap-1.5">
                <span className="flex text-yellow-400" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} size={12} fill="currentColor" strokeWidth={0} />
                  ))}
                </span>
                <span className="font-semibold text-white">{GOOGLE_RATING}</span>
                on Google ({GOOGLE_REVIEW_COUNT} reviews)
              </span>
              <span className="flex items-center gap-1.5">
                <Clock3 size={13} className="text-blue-400" aria-hidden="true" />
                Open 7 days, 7am–9pm incl. public holidays
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin size={13} className="text-blue-400" aria-hidden="true" />
                Melbourne&apos;s west &amp; Geelong
              </span>
            </div>
            <span className="font-medium text-blue-300">Price agreed before work starts</span>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <nav
            className={`flex items-center justify-between transition-all duration-300 ${
              scrolled ? "h-16" : "h-20 lg:h-[68px]"
            }`}
            aria-label="Main navigation"
          >
            {/* Logo */}
            <Link
              href="/"
              aria-label="Mechanic Near You home"
              className="shrink-0"
            >
              <Image
                src="/logo.png"
                alt="Mechanic Near You"
                width={551}
                height={453}
                priority
                sizes="(max-width: 1023px) 80px, 90px"
                className={`w-auto object-contain transition-all duration-300 hover:scale-105 ${
                  scrolled ? "h-14" : "h-[72px] lg:h-[64px]"
                }`}
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden items-center gap-7 xl:gap-9 lg:flex">
              {navLinks.map((item) => {
                const active = isActive(item.href);
                return (
                  <div key={item.name} className="group relative">
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      aria-haspopup={item.menu ? "true" : undefined}
                      className={`relative flex items-center gap-1 py-6 text-[13px] font-semibold tracking-wider transition-colors duration-300 hover:text-white ${
                        active ? "text-white" : "text-white/75"
                      }`}
                    >
                      {item.name}
                      {item.menu && (
                        <ChevronDown size={14} className="transition-transform duration-200 group-hover:rotate-180" aria-hidden="true" />
                      )}
                      <span
                        aria-hidden="true"
                        className={`absolute bottom-4 left-0 h-0.5 rounded-full bg-gradient-to-r from-blue-500 to-sky-400 transition-all duration-300 ${
                          active ? "w-full" : "w-0 group-hover:w-full"
                        }`}
                      />
                    </Link>
                    {item.menu && (
                      <div
                        className={`invisible absolute top-full z-50 translate-y-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 ${
                          item.menu === "areas" ? "left-1/2 -translate-x-1/2" : "left-0"
                        }`}
                      >
                        <div className="rounded-3xl border border-white/10 bg-[#0B1220]/[0.98] shadow-[0_25px_60px_rgba(0,0,0,0.6)] backdrop-blur-xl">
                          <DesktopPanel menu={item.menu} />
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-2 lg:gap-5">
              {/* Desktop phone */}
              <a
                href="tel:+61406396397"
                aria-label="Call Mechanic Near You on 0406 396 397"
                className="hidden items-center gap-3 xl:flex"
              >
                <span className="relative flex h-10 w-10 items-center justify-center rounded-full border border-blue-500/40 bg-blue-500/10 text-blue-300">
                  <span className="absolute inset-0 animate-ping rounded-full bg-blue-500/20" aria-hidden="true" />
                  <Phone size={17} aria-hidden="true" />
                </span>
                <span className="leading-tight">
                  <span className="block text-[11px] uppercase tracking-wider text-zinc-400">Call 7 days</span>
                  <span className="block font-bold text-white">0406 396 397</span>
                </span>
              </a>

              {/* Desktop CTA */}
              <Link
                href="/book-service"
                aria-label="Book mobile mechanic service"
                className="hidden items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-sky-500 px-6 py-3 font-semibold text-white shadow-[0_0_30px_rgba(37,99,235,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_40px_rgba(37,99,235,0.55)] lg:flex"
              >
                <CalendarPlus size={18} aria-hidden="true" />
                Book Now
              </Link>

              {/* Mobile Call */}
              <a
                href="tel:+61406396397"
                aria-label="Call Mechanic Near You"
                className="flex items-center justify-center gap-2 rounded-full bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-[0_0_20px_rgba(37,99,235,0.35)] lg:hidden"
              >
                <Phone size={16} aria-hidden="true" />
                Call
              </a>

              {/* Mobile Menu Button */}
              <button
                type="button"
                aria-label={isOpen ? "Close menu" : "Open menu"}
                aria-expanded={isOpen}
                aria-controls="mobile-navigation"
                onClick={() => setIsOpen((prev) => !prev)}
                className="relative z-[9999] flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-zinc-950/80 text-white lg:hidden"
              >
                {isOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile Menu */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <button
            type="button"
            aria-label="Close menu"
            onClick={closeMenu}
            className="
              fixed
              inset-0
              z-[90]
              cursor-default
              bg-black/70
              lg:hidden
            "
          />

          {/* Mobile Drawer */}
          <aside
            id="mobile-navigation"
            className="
              fixed
              right-0
              top-0
              z-[100]
              h-full
              w-[85%]
              max-w-sm
              overflow-y-auto
              border-l
              border-white/10
              bg-zinc-950
              lg:hidden
            "
            aria-label="Mobile navigation"
          >
            {/* Menu Header */}
            <div
              className="
                flex
                items-center
                justify-between
                border-b
                border-white/10
                px-5
                py-6
              "
            >
              <Image
                src="/logo.png"
                alt="Mechanic Near You"
                width={551}
                height={453}
                sizes="70px"
                className="
                  h-14
                  w-auto
                  object-contain
                "
              />

              <button
                type="button"
                aria-label="Close menu"
                onClick={closeMenu}
                className="
                  flex
                  h-10
                  w-10
                  items-center
                  justify-center
                  rounded-full
                  bg-white/5
                  text-white
                "
              >
                <X
                  size={22}
                  aria-hidden="true"
                />
              </button>
            </div>

            {/* Links */}
            <div className="flex flex-col px-6 py-8">
              {navLinks.map((item) =>
                item.menu ? (
                  <div key={item.name} className="border-b border-white/10">
                    <button
                      type="button"
                      aria-expanded={openSection === item.menu}
                      onClick={() => setOpenSection(openSection === item.menu ? null : item.menu)}
                      className="flex w-full items-center justify-between py-5 text-lg font-semibold text-white"
                    >
                      {item.name}
                      <ChevronDown size={20} className={`transition-transform ${openSection === item.menu ? "rotate-180 text-blue-400" : ""}`} aria-hidden="true" />
                    </button>
                    {openSection === item.menu && (
                      <div className="pb-4">
                        <ul className="grid grid-cols-2 gap-1">
                          {mobileItems(item.menu).map(([label, href]) => (
                            <li key={href}>
                              <Link href={href} onClick={closeMenu} className="block rounded-lg px-2 py-2 text-sm text-zinc-300 hover:bg-white/5 hover:text-white">
                                {label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                        <Link href={item.href} onClick={closeMenu} className="mt-2 block px-2 py-2 text-sm font-semibold text-blue-300">
                          See all →
                        </Link>
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={closeMenu}
                    className="border-b border-white/10 py-5 text-lg font-semibold text-white transition-colors duration-200 hover:text-blue-400"
                  >
                    {item.name}
                  </Link>
                )
              )}

              {/* CTA Buttons */}
              <div className="mt-8 flex flex-col gap-4">
                <Link
                  href="/book-service"
                  aria-label="Book mobile mechanic service"
                  onClick={closeMenu}
                  className="
                    flex
                    items-center
                    justify-center
                    rounded-full
                    bg-blue-600
                    py-4
                    font-semibold
                    text-white
                    shadow-[0_0_20px_rgba(37,99,235,0.35)]
                    transition-colors
                    duration-300
                    hover:bg-blue-500
                  "
                >
                  BOOK SERVICE
                </Link>

                <a
                  href="tel:+61406396397"
                  aria-label="Call Mechanic Near You"
                  className="
                    flex
                    items-center
                    justify-center
                    gap-2
                    rounded-full
                    border
                    border-white/10
                    bg-white/5
                    py-4
                    font-semibold
                    text-white
                    transition-colors
                    duration-300
                    hover:bg-white/10
                  "
                >
                  <Phone
                    size={18}
                    aria-hidden="true"
                  />

                  CALL NOW
                </a>

                <div className="mt-6 space-y-2 rounded-2xl border border-white/10 bg-white/5 p-4 text-center text-sm text-zinc-300">
                  <p className="flex items-center justify-center gap-1.5">
                    <Star size={14} className="text-yellow-400" fill="currentColor" strokeWidth={0} aria-hidden="true" />
                    <span className="font-semibold text-white">{GOOGLE_RATING}</span> on Google ({GOOGLE_REVIEW_COUNT} reviews)
                  </p>
                  <p>Open 7 days, 7am–9pm</p>
                  <p className="text-lg font-bold text-white">0406 396 397</p>
                </div>
              </div>
            </div>
          </aside>
        </>
      )}
    </>
  );
}