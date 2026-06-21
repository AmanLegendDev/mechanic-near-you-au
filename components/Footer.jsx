"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Phone,
  Mail,
  ArrowUpRight,
} from "lucide-react";

export default function Footer() {
  return (
    <footer
      className="
        relative
        overflow-hidden
        border-t
        border-white/10
        bg-black
      "
    >

      {/* Glow */}

      <div
        className="
          absolute
          left-0
          top-0
          h-80
          w-80
          rounded-full
          bg-blue-600/10
          blur-[140px]
        "
      />

      <div
        className="
          absolute
          right-0
          bottom-0
          h-80
          w-80
          rounded-full
          bg-blue-600/10
          blur-[140px]
        "
      />

      <div
        className="
          relative
          z-10
          mx-auto
          max-w-7xl
          px-6
          py-20
          lg:px-8
        "
      >

        {/* Top */}

        <div
          className="
            grid
            gap-14
            lg:grid-cols-[1.3fr_1fr_1fr]
          "
        >

          {/* Logo */}

          <div>

            <Image
              src="/logo.png"
              alt="Mechanic Near You"
              width={140}
              height={50}
              className="h-auto w-auto"
            />

            <p
              className="
                mt-6
                max-w-md
                leading-relaxed
                text-zinc-400
              "
            >
              Professional mobile mechanic
              services delivered directly
              to your location. Fast,
              reliable and trusted vehicle
              repairs, diagnostics and
              maintenance.
            </p>

          </div>

          {/* Quick Links */}

          <div>

            <h3
              className="
                text-lg
                font-semibold
                text-white
              "
            >
              Quick Links
            </h3>

            <div
              className="
                mt-6
                flex
                flex-col
                gap-4
              "
            >

              <Link
                href="/"
                className="
                  text-zinc-400
                  transition
                  hover:text-blue-400
                "
              >
                Home
              </Link>

              <Link
                href="/services"
                className="
                  text-zinc-400
                  transition
                  hover:text-blue-400
                "
              >
                Services
              </Link>

              <Link
                href="/book-service"
                className="
                  text-zinc-400
                  transition
                  hover:text-blue-400
                "
              >
                Book Service
              </Link>

            </div>

          </div>

          {/* Contact */}

          <div>

            <h3
              className="
                text-lg
                font-semibold
                text-white
              "
            >
              Contact
            </h3>

            <div
              className="
                mt-6
                flex
                flex-col
                gap-4
              "
            >

              <a
                href="tel:+61406396397"
                className="
                  flex
                  items-center
                  gap-3
                  text-zinc-400
                  transition
                  hover:text-blue-400
                "
              >
                <Phone size={18} />
                +61 406 396 397
              </a>

              <a
                href="mailto:info@mechanicnearyou.com.au"
                className="
                  flex
                  items-center
                  gap-3
                  text-zinc-400
                  transition
                  hover:text-blue-400
                "
              >
                <Mail size={18} />
                Email Support
              </a>

            </div>

          </div>

        </div>

        {/* Divider */}

        <div
          className="
            my-10
            h-px
            w-full
            bg-gradient-to-r
            from-transparent
            via-white/10
            to-transparent
          "
        />

        {/* Bottom */}

        <div
          className="
            flex
            flex-col
            items-center
            justify-between
            gap-6
            text-center
            md:flex-row
          "
        >

          <p
            className="
              text-sm
              text-zinc-500
            "
          >
            © 2026 All Rights Reserved.
            <br />
            By Mechanic Near You
          </p>

          <a
            href="https://amandigitalsolution.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="
              group
              inline-flex
              items-center
              gap-2
              text-sm
              text-zinc-400
              transition
              hover:text-blue-400
            "
          >
            Developed By

            <span
              className="
                font-semibold
                text-white
              "
            >
              Aman Digital Solutions
            </span>

            <ArrowUpRight
              size={16}
              className="
                transition-transform
                duration-300
                group-hover:translate-x-1
                group-hover:-translate-y-1
              "
            />
          </a>

        </div>

      </div>

    </footer>
  );
}