"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Menu,
  Phone,
  X,
  CalendarPlus,
} from "lucide-react";

const navLinks = [
  {
    name: "SERVICES",
    href: "/services",
  },
  {
    name: "WHY US",
    href: "/#why-us",
  },
  {
    name: "HOW IT WORKS",
    href: "/#how-it-works",
  },
  {
    name: "BLOGS",
    href: "/blogs",
  },
  {
    name: "LOCATIONS",
    href: "/locations",
  },
  {
    name: "FAQ",
    href: "/#faq",
  },
  {
    name: "CONTACT",
    href: "/#contact",
  },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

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
      {/* =========================
          HEADER
      ========================== */}

      <header className="fixed left-0 top-0 z-50 w-full">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <nav
            className="flex h-24 items-center justify-between"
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
                sizes="(max-width: 1023px) 90px, 140px"
                className="
                  h-24
                  w-auto
                  object-contain
                  transition-transform
                  duration-300
                  hover:scale-105
                  lg:h-28
                "
              />
            </Link>

            {/* =========================
                DESKTOP NAV
            ========================== */}

            <div className="hidden items-center gap-14 lg:flex">
              {navLinks.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="
                    text-sm
                    font-semibold
                    tracking-wide
                    text-white/80
                    transition-colors
                    duration-300
                    hover:text-blue-400
                  "
                >
                  {item.name}
                </Link>
              ))}
            </div>

            {/* =========================
                RIGHT ACTIONS
            ========================== */}

            <div className="flex items-center gap-2 lg:gap-4">
              {/* Desktop CTA */}

              <Link
                href="/book-service"
                aria-label="Book mobile mechanic service"
                className="
                  hidden
                  items-center
                  gap-2
                  rounded-full
                  bg-gradient-to-r
                  from-blue-600
                  to-blue-500
                  px-7
                  py-3.5
                  font-semibold
                  text-white
                  shadow-[0_0_30px_rgba(37,99,235,0.35)]
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:shadow-[0_0_40px_rgba(37,99,235,0.5)]
                  lg:flex
                "
              >
                <CalendarPlus
                  size={18}
                  aria-hidden="true"
                />

                Book Now
              </Link>

              {/* Mobile Call */}

              <Link
                href="tel:+61406396397"
                aria-label="Call Mechanic Near You"
                className="
                  flex
                  items-center
                  justify-center
                  rounded-full
                  bg-blue-600
                  px-4
                  py-2.5
                  text-sm
                  font-semibold
                  text-white
                  shadow-[0_0_20px_rgba(37,99,235,0.35)]
                  lg:hidden
                "
              >
                <Phone
                  size={16}
                  aria-hidden="true"
                />
              </Link>

              {/* Mobile Menu Button */}

              <button
                type="button"
                aria-label={isOpen ? "Close menu" : "Open menu"}
                aria-expanded={isOpen}
                aria-controls="mobile-navigation"
                onClick={() => setIsOpen((prev) => !prev)}
                className="
                  relative
                  z-[9999]
                  flex
                  h-12
                  w-12
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-white/10
                  bg-zinc-950
                  text-white
                  lg:hidden
                "
              >
                {isOpen ? (
                  <X
                    size={24}
                    aria-hidden="true"
                  />
                ) : (
                  <Menu
                    size={24}
                    aria-hidden="true"
                  />
                )}
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* =========================
          MOBILE MENU
      ========================== */}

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

          {/* Menu */}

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
              {navLinks.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={closeMenu}
                  className="
                    border-b
                    border-white/10
                    py-5
                    text-lg
                    font-semibold
                    text-white
                    transition-colors
                    duration-200
                    hover:text-blue-400
                  "
                >
                  {item.name}
                </Link>
              ))}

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

                <Link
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
                </Link>

                <div
                  className="
                    mt-6
                    rounded-2xl
                    border
                    border-white/10
                    bg-white/5
                    p-4
                    text-center
                  "
                >
                  <p className="text-lg font-bold text-white">
                    +61 406 396 397
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </>
      )}
    </>
  );
}