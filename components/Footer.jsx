
import Image from "next/image";
import Link from "next/link";
import { Phone, Mail } from "lucide-react";
import { FaInstagram, FaFacebookF } from "react-icons/fa6";

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Locations", href: "/locations" },
  { label: "Car Brands", href: "/cars" },
  { label: "Blogs", href: "/blogs" },
  { label: "About", href: "/about" },
  { label: "Book Service", href: "/book-service" },
];

const popularServices = [
  {
    label: "Battery Replacement",
    href: "/services/engine-battery-replacement-melbourne",
  },
  {
    label: "Brake Repairs",
    href: "/services/brake-rotor-replacement-melbourne",
  },
  {
    label: "Oil Change Service",
    href: "/services/oil-change-service-melbourne",
  },
  {
    label: "Fuel Pump Replacement",
    href: "/services/fuel-pump-replacement-melbourne",
  },
];

const trustBadges = [
  "Mobile Mechanics",
  "Same-Day Appointments Subject to Availability",
  "Qualified Mechanics",
  "Transparent Pricing",
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-black">
      {/* Background Glow */}
      <div
        aria-hidden="true"
        className="absolute left-0 top-0 h-80 w-80 rounded-full bg-blue-600/10 blur-[50px]"
      />

      <div
        aria-hidden="true"
        className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-blue-600/10 blur-[50px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        {/* Main Grid */}
        <div className="mt-20 grid gap-12 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link
              href="/"
              aria-label="Mechanic Near You homepage"
              className="inline-block"
            >
              <Image
                src="/logo.png"
                alt="Mechanic Near You"
                width={240}
                height={240}
                className="h-24 w-auto object-contain"
              />
            </Link>

            <p className="mt-6 leading-8 text-zinc-400">
              Mobile mechanic services across Melbourne&apos;s west, with
              upfront pricing and support at your home, workplace or roadside.
            </p>

            <div className="mt-6 rounded-3xl border border-blue-500/20 bg-blue-500/10 p-5">
              <p className="text-xs text-zinc-400">Call for Availability</p>

              <a
                href="tel:+61406396397"
                className="mt-2 inline-block text-2xl font-bold text-white transition-colors hover:text-blue-400"
                aria-label="Call Mechanic Near You on 0406 396 397"
              >
                +61 406 396 397
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold text-white">Quick Links</h3>

            <nav
              className="mt-6 flex flex-col gap-4"
              aria-label="Footer navigation"
            >
              {footerLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-zinc-400 transition-colors hover:text-blue-400"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Popular Services */}
          <div>
            <h3 className="text-xl font-bold text-white">
              Popular Services
            </h3>

            <nav
              className="mt-6 flex flex-col gap-4"
              aria-label="Popular services"
            >
              {popularServices.map((service) => (
                <Link
                  key={service.href}
                  href={service.href}
                  className="text-zinc-400 transition-colors hover:text-blue-400"
                >
                  {service.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-bold text-white">Contact Info</h3>

            <div className="mt-6 flex flex-col gap-5">
              <a
                href="tel:+61406396397"
                aria-label="Call Mechanic Near You"
                className="flex items-start gap-3 text-zinc-400 transition-colors hover:text-blue-400"
              >
                <Phone
                  size={18}
                  aria-hidden="true"
                  className="mt-1 shrink-0"
                />
                <span>+61 406 396 397</span>
              </a>

             <a
  href="mailto:hello@mechanicnearyou.com.au"
  aria-label="Email Mechanic Near You"
  className="flex items-start gap-3 break-all text-zinc-400 transition-colors hover:text-blue-400"
>
                <Mail
                  size={18}
                  aria-hidden="true"
                  className="mt-1 shrink-0"
                />
                <span>hello@mechanicnearyou.com.au</span>
              </a>

                 <a
  href="mailto:booking@mechanicnearyou.com.au"
  aria-label="Email Mechanic Near You"
  className="flex items-start gap-3 break-all text-zinc-400 transition-colors hover:text-blue-400"
>
                <Mail
                  size={18}
                  aria-hidden="true"
                  className="mt-1 shrink-0"
                />
                <span>booking@mechanicnearyou.com.au</span>
              </a>

                 <a
  href="mailto:support@mechanicnearyou.com.au"
  aria-label="Email Mechanic Near You"
  className="flex items-start gap-3 break-all text-zinc-400 transition-colors hover:text-blue-400"
>
                <Mail
                  size={18}
                  aria-hidden="true"
                  className="mt-1 shrink-0"
                />
                <span>support@mechanicnearyou.com.au</span>
              </a>

              {/* Social Media */}
              <div className="mt-8">
                <p className="mb-4 text-sm font-medium text-zinc-400">
                  Follow Us
                </p>

                <div className="flex items-center gap-3">
                  <a
                    href="https://www.instagram.com/mechanic_near_auto_servie?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Mechanic Near You on Instagram"
                    className="group flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-400 transition-all duration-300 hover:-translate-y-1 hover:border-pink-500/40 hover:bg-pink-500/10 hover:text-pink-400"
                  >
                    <FaInstagram
                      size={19}
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:scale-110"
                    />
                  </a>

                  <a
                    href="https://www.facebook.com/people/Mechanic-Near-You-Auto-Service/61569004341285/?mibextid=wwXIfr&rdid=U1qMb1LEpAjGDps1&share_url=https://www.facebook.com/share/19"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Mechanic Near You on Facebook"
                    className="group flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-400 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:bg-blue-500/10 hover:text-blue-400"
                  >
                    <FaFacebookF
                      size={17}
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:scale-110"
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Google Maps */}
        <div className="mt-16 overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-xl">
          <div className="aspect-[16/9] w-full">
            <iframe
              title="Mechanic Near You on Google Maps"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3149.390242336872!2d144.6175857!3d-37.8745555!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad6851da650ded3%3A0xd65462cb862a772b!2sMechanic%20near%20you%20auto%20services!5e0!3m2!1sen!2sin!4v1786613023067!5m2!1sen!2sin"
              className="h-full w-full border-0"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        {/* Trust Badges */}
        <div className="mt-16 flex flex-wrap justify-center gap-4">
          {trustBadges.map((item) => (
            <div
              key={item}
              className="rounded-full border border-blue-500/20 bg-blue-500/10 px-5 py-3 text-sm text-blue-300"
            >
              <span aria-hidden="true">✓ </span>
              {item}
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-14 border-t border-white/10 pt-8">
          <div className="flex flex-col gap-4 text-center md:flex-row md:items-center md:justify-between">
            <p className="text-zinc-400">
              © {new Date().getFullYear()} All Rights Reserved. By Mechanic
              Near You · ABN 54 702 592 836
            </p>

            <a
              href="https://amandigitalsolutions.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Aman Digital Solutions website"
              className="text-zinc-400 transition-colors hover:text-blue-400"
            >
              Developed By
              <span className="ml-2 font-semibold text-white">
                Aman Digital Solutions
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
