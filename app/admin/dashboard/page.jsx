import {
  ClipboardList,
  CheckCircle2,
  Wrench,
  Settings,
} from "lucide-react";


import Link from "next/link";

export default function DashboardPage() {
  const pendingBookings = 0;
  const completedBookings = 0;

  return (
    <div className="space-y-8">

      {/* Heading */}
      <div>
        <h1 className="text-3xl font-bold text-white">
          Dashboard
        </h1>

        <p className="mt-2 text-zinc-400">
          Welcome back, Administrator.
        </p>
      </div>

      {/* Cards */}
      <div className="grid gap-6 md:grid-cols-2">

        {/* Pending */}
        <div
          className="
            relative overflow-hidden
            rounded-3xl
            border border-white/10
            bg-[#0b0b0b]
            p-6
          "
        >
          <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-blue-600/10 blur-[80px]" />

          <div className="relative">
            <div className="flex items-center justify-between">
              <div className="rounded-2xl bg-blue-500/10 p-3">
                <ClipboardList
                  size={28}
                  className="text-blue-400"
                />
              </div>

              <span className="rounded-full border border-yellow-500/20 bg-yellow-500/10 px-3 py-1 text-xs text-yellow-300">
                Pending
              </span>
            </div>

            <h2 className="mt-6 text-lg font-medium text-zinc-400">
              Pending Bookings
            </h2>

            <p className="mt-2 text-5xl font-bold text-white">
              {pendingBookings}
            </p>

            <p className="mt-2 text-sm text-zinc-500">
              Awaiting completion
            </p>
          </div>
        </div>

        {/* Completed */}
        <div
          className="
            relative overflow-hidden
            rounded-3xl
            border border-white/10
            bg-[#0b0b0b]
            p-6
          "
        >
          <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-green-500/10 blur-[80px]" />

          <div className="relative">
            <div className="flex items-center justify-between">
              <div className="rounded-2xl bg-green-500/10 p-3">
                <CheckCircle2
                  size={28}
                  className="text-green-400"
                />
              </div>

              <span className="rounded-full border border-green-500/20 bg-green-500/10 px-3 py-1 text-xs text-green-300">
                Completed
              </span>
            </div>

            <h2 className="mt-6 text-lg font-medium text-zinc-400">
              Completed Bookings
            </h2>

            <p className="mt-2 text-5xl font-bold text-white">
              {completedBookings}
            </p>

            <p className="mt-2 text-sm text-zinc-500">
              Successfully completed
            </p>
          </div>
        </div>

      </div>

      {/* Service Cards */}
<div className="grid gap-6 md:grid-cols-2">

  {/* Add Service */}
  

  {/* Manage Services */}
  <Link
    href="/admin/services/manage"
    className="
      group relative overflow-hidden
      rounded-3xl
      border border-white/10
      bg-[#0b0b0b]
      p-6
      transition-all
      duration-300
      hover:border-blue-500/30
      hover:-translate-y-1
    "
  >
    <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-purple-600/10 blur-[80px]" />

    <div className="relative">
      <div className="flex items-center justify-between">
        <div className="rounded-2xl bg-purple-500/10 p-3">
          <Settings
            size={28}
            className="text-purple-400"
          />
        </div>

        <span className="rounded-full border border-purple-500/20 bg-purple-500/10 px-3 py-1 text-xs text-purple-300">
          Manage
        </span>

        
      </div>

      <h2 className="mt-6 text-xl font-semibold text-white">
        Manage Services
      </h2>


  <p className="mt-2 text-5xl font-bold text-white">
              6
            </p>

      <p className="mt-2 text-zinc-400">
        Edit, update or remove existing
        services.
      </p>
    </div>
  </Link>

  <Link
    href="/admin/services/add"
    className="
      group relative overflow-hidden
      rounded-3xl
      border border-white/10
      bg-[#0b0b0b]
      p-6
      transition-all
      duration-300
      hover:border-blue-500/30
      hover:-translate-y-1
    "
  >
    <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-blue-600/10 blur-[80px]" />

    <div className="relative">
      <div className="flex items-center justify-between">
        <div className="rounded-2xl bg-blue-500/10 p-3">
          <Wrench
            size={28}
            className="text-blue-400"
          />
        </div>

        <span className="rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs text-blue-300">
          Action
        </span>
      </div>

      <h2 className="mt-6 text-xl font-semibold text-white">
        Add Service
      </h2>

      <p className="mt-2 text-zinc-400">
        Create and publish a new mechanic
        service.
      </p>
    </div>
  </Link>

</div>

      {/* Quick Info */}
      <div className="rounded-3xl border border-white/10 bg-[#0b0b0b] p-6">
        <h3 className="text-lg font-semibold text-white">
          Overview
        </h3>

        <p className="mt-3 text-zinc-400">
          Manage bookings, services and customer
          requests from a single dashboard.
        </p>
      </div>

    </div>
  );
}