  "use client";

import { useEffect, useState } from "react";
  
  import Link from "next/link";

  import {
    ClipboardList,
    CheckCircle2,
    Wrench,
    Settings,
    Clock3,
    XCircle,
    CalendarX2,
    BookOpen,
  PenSquare,
  BadgeCheck,
  } from "lucide-react";

  export default function DashboardPage() {
 const [stats, setStats] =
  useState({
    pendingBookings: 0,
    completedBookings: 0,
    cancelledBookings: 0,
    totalBookings: 0,
    totalServices: 0,
     totalBlogs: 0,
    blockedDates: 0,
    bookedBookings: 0,
  });

  useEffect(() => {
  fetchStats();
}, []);

const fetchStats =
  async () => {

    try {

      const res =
        await fetch(
          "/api/dashboard/stats"
        );

      const data =
        await res.json();

      setStats(data);

    } catch (error) {

      console.log(error);

    }
  };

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

        {/* Stats Cards */}
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

          {/* Pending */}
          <Link
            href="/admin/bookings/pending"
            className="
              relative overflow-hidden
              rounded-3xl
              border border-white/10
              bg-[#0b0b0b]
              p-6
              transition-all
              duration-300
              hover:border-yellow-500/30
              hover:-translate-y-1
            "
          >
            <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-yellow-500/10 blur-[80px]" />

            <div className="relative">
              <div className="flex items-center justify-between">
                <div className="rounded-2xl bg-yellow-500/10 p-3">
                  <Clock3
                    size={28}
                    className="text-yellow-400"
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
                {stats.pendingBookings}
              </p>

              <p className="mt-2 text-sm text-zinc-500">
                Awaiting completion
              </p>
            </div>
          </Link>



          <Link
  href="/admin/bookings/booked"
  className="
    relative overflow-hidden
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
  <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-blue-500/10 blur-[80px]" />

  <div className="relative">

    <div className="flex items-center justify-between">

      <div className="rounded-2xl bg-blue-500/10 p-3">
        <BadgeCheck
          size={28}
          className="text-blue-400"
        />
      </div>

      <span className="rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs text-blue-300">
        Booked
      </span>

    </div>

    <h2 className="mt-6 text-lg font-medium text-zinc-400">
      Booked Bookings
    </h2>

    <p className="mt-2 text-5xl font-bold text-white">
      {stats.bookedBookings}
    </p>

    <p className="mt-2 text-sm text-zinc-500">
      Confirmed customer bookings
    </p>

  </div>
</Link>

          {/* Completed */}
          <Link
            href="/admin/bookings/completed"
            className="
              relative overflow-hidden
              rounded-3xl
              border border-white/10
              bg-[#0b0b0b]
              p-6
              transition-all
              duration-300
              hover:border-green-500/30
              hover:-translate-y-1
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
               {stats.completedBookings}
              </p>

              <p className="mt-2 text-sm text-zinc-500">
                Successfully completed
              </p>
            </div>
          </Link>

          {/* Cancelled */}
          <Link
            href="/admin/bookings/cancelled"
            className="
              relative overflow-hidden
              rounded-3xl
              border border-white/10
              bg-[#0b0b0b]
              p-6
              transition-all
              duration-300
              hover:border-red-500/30
              hover:-translate-y-1
            "
          >
            <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-red-500/10 blur-[80px]" />

            <div className="relative">
              <div className="flex items-center justify-between">
                <div className="rounded-2xl bg-red-500/10 p-3">
                  <XCircle
                    size={28}
                    className="text-red-400"
                  />
                </div>

                <span className="rounded-full border border-red-500/20 bg-red-500/10 px-3 py-1 text-xs text-red-300">
                  Cancelled
                </span>
              </div>

              <h2 className="mt-6 text-lg font-medium text-zinc-400">
                Cancelled Bookings
              </h2>

              <p className="mt-2 text-5xl font-bold text-white">
                {stats.cancelledBookings}
              </p>

              <p className="mt-2 text-sm text-zinc-500">
                Cancelled requests
              </p>
            </div>
          </Link>

          {/* Total */}
          <Link
            href="/admin/bookings"
            className="
              relative overflow-hidden
              rounded-3xl
              border border-white/10
              bg-[#0b0b0b]
              p-6
              transition-all
              duration-300
              hover:border-cyan-500/30
              hover:-translate-y-1
            "
          >
            <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-cyan-500/10 blur-[80px]" />

            <div className="relative">
              <div className="flex items-center justify-between">
                <div className="rounded-2xl bg-cyan-500/10 p-3">
                  <ClipboardList
                    size={28}
                    className="text-cyan-400"
                  />
                </div>

                <span className="rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-xs text-cyan-300">
                  Total
                </span>
              </div>

              <h2 className="mt-6 text-lg font-medium text-zinc-400">
                Total Bookings
              </h2>

              <p className="mt-2 text-5xl font-bold text-white">
                {stats.totalBookings}
              </p>

              <p className="mt-2 text-sm text-zinc-500">
                All bookings combined
              </p>
            </div>
          </Link>

          <Link
  href="/admin/blogs/manage"
  className="
    relative
    overflow-hidden
    rounded-3xl
    border
    border-white/10
    bg-[#0b0b0b]
    p-6
    transition-all
    duration-300
    hover:border-orange-500/30
    hover:-translate-y-1
  "
>

  <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-orange-500/10 blur-[80px]" />

  <div className="relative">

    <div className="flex items-center justify-between">

      <div className="rounded-2xl bg-orange-500/10 p-3">

        <BookOpen
          size={28}
          className="text-orange-400"
        />

      </div>

      <span
        className="
          rounded-full
          border
          border-orange-500/20
          bg-orange-500/10
          px-3
          py-1
          text-xs
          text-orange-300
        "
      >
        Blogs
      </span>

    </div>

    <h2
      className="
        mt-6
        text-xl
        font-semibold
        text-white
      "
    >
      Manage Blogs
    </h2>

    <p
      className="
        mt-2
        text-5xl
        font-bold
        text-white
      "
    >
      {stats.totalBlogs}
    </p>

    <p
      className="
        mt-2
        text-zinc-400
      "
    >
      Total blog articles.
    </p>

  </div>

</Link>

          {/* Manage Services */}
          <Link
            href="/admin/services/manage"
            className="
              relative overflow-hidden
              rounded-3xl
              border border-white/10
              bg-[#0b0b0b]
              p-6
              transition-all
              duration-300
              hover:border-purple-500/30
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
            {stats.totalServices}
              </p>

              <p className="mt-2 text-zinc-400">
                Edit, update or remove services.
              </p>
            </div>
          </Link>

          <Link
  href="/admin/availability"
  className="
    relative overflow-hidden
    rounded-3xl
    border border-white/10
    bg-[#0b0b0b]
    p-6
    transition-all
    duration-300
    hover:border-red-500/30
    hover:-translate-y-1
  "
>

  <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-red-500/10 blur-[80px]" />

  <div className="relative">

    <div className="flex items-center justify-between">

      <div className="rounded-2xl bg-red-500/10 p-3">
        <CalendarX2
          size={28}
          className="text-red-400"
        />
      </div>

      <span
        className="
          rounded-full
          border
          border-red-500/20
          bg-red-500/10
          px-3
          py-1
          text-xs
          text-red-300
        "
      >
        Availability
      </span>

    </div>

    <h2
      className="
        mt-6
        text-xl
        font-semibold
        text-white
      "
    >
      Blocked Dates
    </h2>

    <p
      className="
        mt-2
        text-5xl
        font-bold
        text-white
      "
    >
      {stats.blockedDates}
    </p>

    <p
      className="
        mt-2
        text-zinc-400
      "
    >
      Dates unavailable for bookings.
    </p>

  </div>

</Link>

          {/* Add Service */}
          <Link
            href="/admin/services/add"
            className="
              relative overflow-hidden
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
                Create and publish a new mechanic service.
              </p>
            </div>
          </Link>

          <Link
  href="/admin/blogs/add"
  className="
    relative
    overflow-hidden
    rounded-3xl
    border
    border-white/10
    bg-[#0b0b0b]
    p-6
    transition-all
    duration-300
    hover:border-pink-500/30
    hover:-translate-y-1
  "
>

  <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-pink-500/10 blur-[80px]" />

  <div className="relative">

    <div className="flex items-center justify-between">

      <div className="rounded-2xl bg-pink-500/10 p-3">

        <PenSquare
          size={28}
          className="text-pink-400"
        />

      </div>

      <span
        className="
          rounded-full
          border
          border-pink-500/20
          bg-pink-500/10
          px-3
          py-1
          text-xs
          text-pink-300
        "
      >
        Action
      </span>

    </div>

    <h2
      className="
        mt-6
        text-xl
        font-semibold
        text-white
      "
    >
      Add Blog
    </h2>

    <p
      className="
        mt-2
        text-zinc-400
      "
    >
      Create and publish a new article.
    </p>

  </div>

</Link>

        </div>

        

        {/* Overview */}
        <div className="rounded-3xl border border-white/10 bg-[#0b0b0b] p-6">
          <h3 className="text-lg font-semibold text-white">
            Overview
          </h3>

          <p className="mt-3 text-zinc-400">
            Manage bookings, services and customer requests
            from a single dashboard.
          </p>
        </div>

      </div>
    );
  }