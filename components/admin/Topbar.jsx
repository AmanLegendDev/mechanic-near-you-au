"use client";

import Image from "next/image";
import { Menu, ShieldCheck } from "lucide-react";

export default function Topbar({
  setSidebarOpen,
}) {
  return (
    <header className="sticky top-0 z-40 flex h-20 items-center justify-between border-b border-white/10 bg-[#050505]/90 px-6 backdrop-blur-xl">

      {/* Left */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => setSidebarOpen(true)}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white transition hover:border-blue-500/40 hover:bg-blue-500/10 lg:hidden"
        >
          <Menu size={22} />
        </button>

        <div className="flex items-center gap-3">
          <div className="relative h-11 w-11 overflow-hidden rounded-xl border border-blue-500/20 bg-white/5">
            <Image
              src="/logo.png"
              alt="Logo"
              fill
              className="object-contain p-2"
            />
          </div>

          <div>
            <h1 className="text-lg font-bold text-white">
              Mechanic Near You
            </h1>

            <p className="text-xs text-zinc-500">
              Admin Control Panel
            </p>
          </div>
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-3">
        <div className="hidden md:flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2">
          <ShieldCheck
            size={16}
            className="text-blue-400"
          />

          <span className="text-sm font-medium text-blue-300">
            Administrator
          </span>
        </div>

        <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-gradient-to-br from-blue-600 to-blue-500 text-sm font-bold text-white shadow-[0_0_25px_rgba(37,99,235,0.35)]">
          A
        </div>
      </div>
    </header>
  );
}