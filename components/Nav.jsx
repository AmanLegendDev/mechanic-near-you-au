"use client";

import { useState,useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, Phone, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  {
    name: "SERVICES",
    href: "/services",
  },
  {
    name: "WHY US",
    href: "#why-us",
  },
  {
    name: "HOW IT WORKS",
    href: "#how-it-works",
  },
  {
    name: "BLOGS",
    href: "/blogs",
  },
  {
    name: "FAQ",
    href: "#faq",
  },
  {
    name: "CONTACT",
    href: "#contact",
  },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
  if (isOpen) {
    document.body.style.overflow = "hidden";
  } else {
    document.body.style.overflow = "auto";
  }

  return () => {
    document.body.style.overflow = "auto";
  };
}, [isOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7 }}
        className="absolute top-0 left-0 z-50 w-full"
      >
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <nav className="flex h-24 items-center justify-between">
            {/* Logo */}
            <Link href="/">
              <Image
                src="/logo.png"
                alt="Mechanic Near You"
                width={240}
                height={240}
                priority
              className="
  h-24
  w-auto
  object-contain
  lg:h-28
  transition-transform
  duration-300
  hover:scale-105
"
              />
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-14">
              {navLinks.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="
                    text-sm
                    font-semibold
                    tracking-wide
                    text-white/80
                    transition-all
                    duration-300
                    hover:text-white
                  "
                >
                  {item.name}
                </Link>
              ))}
            </div>

            {/* Right Side */}
            <div className="flex items-center gap-2 lg:gap-4">

              
              {/* Desktop CTA */}
              <Link
                href="tel:+61406396397"
                className="
                  hidden
                  lg:flex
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
                "
              >
                <Phone size={18} />
                CALL NOW
              </Link>

              {/* Mobile CTA */}
             <Link
 href="tel:+61406396397"
  className="
    flex
    lg:hidden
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
  "
>
  <Phone size={16} />
</Link>

              {/* Hamburger */}
              <button
                onClick={() => setIsOpen(true)}
                className="
                  flex
                  h-12
                  w-12
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-white/10
                  bg-white/5
                  text-white
                  backdrop-blur-xl
                  transition-all
                  duration-300
                  hover:bg-white/10
                  lg:hidden
                "
              >
                <Menu size={24} />
              </button>
            </div>
          </nav>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-[90] bg-black/70 backdrop-blur-sm lg:hidden"
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{
                type: "spring",
                stiffness: 250,
                damping: 25,
              }}
     className="
fixed
top-0
right-0
z-[100]
h-full
overflow-y-auto
w-[85%]
max-w-sm
bg-zinc-950
border-l
border-white/10
lg:hidden
"
            >
              {/* Top */}
              <div
  className="
    flex
    items-center
    justify-between
    px-5
    py-6
    border-b
    border-white/10
  "
>
             <Image
  src="/logo.png"
  alt="Mechanic Near You"
  width={300}
  height={300}
  className="
    h-24
    w-auto
    object-contain
  "
/>
                

                <button
                  onClick={() => setIsOpen(false)}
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
                  <X size={22} />
                </button>
              </div>

              {/* Links */}
              <div className="flex flex-col px-6 py-8">
                {navLinks.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="
                      border-b
                      border-white/10
                      py-5
                      text-lg
                      font-semibold
                      text-white
                    "
                  >
                    {item.name}
                  </Link>
                ))}

                {/* CTA Buttons */}
<div className="px-6 mt-8 flex flex-col gap-4">
  <Link
    href="/book-service"
    onClick={() => setIsOpen(false)}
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
      transition-all
      duration-300
      hover:bg-blue-500
    "
  >
    BOOK SERVICE
  </Link>

  <Link
    href="tel:+61406396397"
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
      backdrop-blur-xl
      transition-all
      duration-300
      hover:bg-white/10
    "
  >
    <Phone size={18} />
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
  <p className="text-xs text-zinc-400">
    24/7 Emergency Support
  </p>

  <p className="mt-1 text-lg font-bold text-white">
    +61 406 396 397
  </p>
</div>

  
</div>
              </div>

            
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}