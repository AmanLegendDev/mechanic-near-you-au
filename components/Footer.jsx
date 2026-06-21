"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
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
        bg-[#050505]
      "
    >

      {/* Glow */}

      <div
        className="
          absolute
          left-0
          top-0
          h-96
          w-96
          bg-blue-500/10
          blur-[150px]
        "
      />

      <div
        className="
          absolute
          right-0
          bottom-0
          h-96
          w-96
          bg-blue-500/10
          blur-[150px]
        "
      />

      <div
        className="
          relative
          z-10
          container
          mx-auto
          max-w-7xl
          px-6
          py-20
        "
      >

        <div
          className="
            grid
            gap-12
            lg:grid-cols-4
          "
        >

          {/* Brand */}

          <div>

            <Image
              src="/logo.png"
              alt="Logo"
              width={170}
              height={70}
              className="h-auto w-auto"
            />

            <p
              className="
                mt-6
                max-w-sm
                leading-relaxed
                text-zinc-400
              "
            >
              Professional mobile mechanic
              services delivered directly
              to your location with honest
              pricing, quality workmanship
              and reliable support.
            </p>

          </div>

          {/* Quick Links */}

          <div>

            <h3
              className="
                text-lg
                font-bold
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

              <Link
                href="/contact"
                className="
                  text-zinc-400
                  transition
                  hover:text-blue-400
                "
              >
                Contact
              </Link>

            </div>

          </div>

          {/* Areas */}

          <div>

            <h3
              className="
                text-lg
                font-bold
                text-white
              "
            >
              Service Areas
            </h3>

            <div
              className="
                mt-6
                flex
                flex-col
                gap-4
                text-zinc-400
              "
            >

              <span>Wyndham Vale</span>
              <span>Werribee</span>
              <span>Hoppers Crossing</span>
              <span>Tarneit</span>
              <span>Point Cook</span>
              <span>Eynesbury</span>

            </div>

          </div>

          {/* Contact */}

          <div>

            <h3
              className="
                text-lg
                font-bold
                text-white
              "
            >
              Contact Info
            </h3>

            <div
              className="
                mt-6
                space-y-5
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
                href="mailto:info@mobilemechanic.com.au"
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
                info@mobilemechanic.com.au
              </a>

              <div
                className="
                  flex
                  items-start
                  gap-3
                  text-zinc-400
                "
              >
                <MapPin
                  size={18}
                  className="mt-1"
                />
                Mobile Service Coverage
              </div>

            </div>

          </div>

        </div>

        {/* Bottom Bar */}

        <div
          className="
          p-6
            mt-16
            flex
            flex-col
            items-center
            justify-between
            gap-6
            border-t
            border-white/10
            pt-8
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
            © {new Date().getFullYear()} All Rights Reserved. By Mechanic Near You
          </p>

          <a
            href="https://amandigitalsolution.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="
            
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
                text-blue-900
              "
            >
              Aman Digital Solutions
            </span>

          </a>

        </div>

      </div>

    </footer>
  );
}