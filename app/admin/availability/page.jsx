"use client";

import { useEffect, useState } from "react";

import {
  CalendarDays,
  CalendarX2,
  Trash2,
} from "lucide-react";

export default function AvailabilityPage() {

  const [blockedDates,
    setBlockedDates] =
    useState([]);

  const [selectedDate,
    setSelectedDate] =
    useState("");

  const [loading,
    setLoading] =
    useState(true);

  const [saving,
    setSaving] =
    useState(false);

  useEffect(() => {
    fetchBlockedDates();
  }, []);

  const fetchBlockedDates =
    async () => {

      try {

        const res =
          await fetch(
            "/api/availability"
          );

        const data =
          await res.json();

        setBlockedDates(
          data
        );

      } catch (error) {

        console.log(error);

      } finally {

        setLoading(false);

      }
    };

  const blockDate =
    async () => {

      if (!selectedDate) {

        alert(
          "Please select a date"
        );

        return;
      }

      try {

        setSaving(true);

        const res =
          await fetch(
            "/api/availability",
            {
              method: "POST",

              headers: {
                "Content-Type":
                  "application/json",
              },

              body:
                JSON.stringify({
                  date:
                    selectedDate,
                }),
            }
          );

        const data =
          await res.json();

        if (!res.ok) {

          alert(
            data.error
          );

          return;
        }

        setBlockedDates(
          (prev) => [
            ...prev,
            data.blockedDate,
          ]
        );

        setSelectedDate("");

        alert(
          "Date Blocked Successfully"
        );

      } catch (error) {

        console.log(error);

        alert(
          "Failed To Block Date"
        );

      } finally {

        setSaving(false);

      }
    };

  const removeDate =
    async (id) => {

      const confirmDelete =
        window.confirm(
          "Remove blocked date?"
        );

      if (!confirmDelete)
        return;

      try {

        await fetch(
          `/api/availability/${id}`,
          {
            method:
              "DELETE",
          }
        );

        setBlockedDates(
          (prev) =>
            prev.filter(
              (item) =>
                item._id !== id
            )
        );

      } catch (error) {

        console.log(error);

        alert(
          "Failed To Remove Date"
        );

      }
    };  return (
    <div className="space-y-8">

      {/* Header */}

      <div>

        <h1
          className="
            text-4xl
            font-bold
            text-white
          "
        >
          Manage Availability
        </h1>

        <p
          className="
            mt-2
            text-zinc-400
          "
        >
          Block dates and control
          booking availability
          for customers.
        </p>

      </div>

      {/* Stats */}

      <div
        className="
          grid
          gap-6
          md:grid-cols-2
          xl:grid-cols-3
        "
      >

        <div
          className="
            rounded-3xl
            border
            border-blue-500/20
            bg-[#0b0b0b]
            p-6
          "
        >

          <CalendarDays
            size={28}
            className="
              text-blue-400
            "
          />

          <p
            className="
              mt-4
              text-zinc-400
            "
          >
            Total Blocked Dates
          </p>

          <h2
            className="
              mt-2
              text-4xl
              font-bold
              text-white
            "
          >
            {blockedDates.length}
          </h2>

        </div>

        <div
          className="
            rounded-3xl
            border
            border-red-500/20
            bg-[#0b0b0b]
            p-6
          "
        >

          <CalendarX2
            size={28}
            className="
              text-red-400
            "
          />

          <p
            className="
              mt-4
              text-zinc-400
            "
          >
            Upcoming Blocks
          </p>

          <h2
            className="
              mt-2
              text-4xl
              font-bold
              text-white
            "
          >
            {
              blockedDates.filter(
                (item) =>
                  new Date(
                    item.date
                  ) >=
                  new Date()
              ).length
            }
          </h2>

        </div>

        <div
          className="
            rounded-3xl
            border
            border-green-500/20
            bg-[#0b0b0b]
            p-6
          "
        >

          <CalendarDays
            size={28}
            className="
              text-green-400
            "
          />

          <p
            className="
              mt-4
              text-zinc-400
            "
          >
            Available System
          </p>

          <h2
            className="
              mt-2
              text-2xl
              font-bold
              text-green-400
            "
          >
            Active
          </h2>

        </div>

      </div>

      {/* Block Date Card */}

      <div
        className="
          rounded-3xl
          border
          border-white/10
          bg-[#0b0b0b]
          p-8
        "
      >

        <h2
          className="
            text-2xl
            font-bold
            text-white
          "
        >
          Block New Date
        </h2>

        <p
          className="
            mt-2
            text-zinc-400
          "
        >
          Customers will not
          be able to select
          blocked dates.
        </p>

        <div
          className="
            mt-6
            flex
            flex-col
            gap-4
            md:flex-row
          "
        >

          <input
            type="date"
            value={selectedDate}
            min={
              new Date()
                .toISOString()
                .split("T")[0]
            }
            onChange={(e) =>
              setSelectedDate(
                e.target.value
              )
            }
            className="
              flex-1
              rounded-2xl
              border
              border-white/10
              bg-white/5
              px-5
              py-4
              text-white
              outline-none
            "
          />

          <button
            onClick={
              blockDate
            }
            disabled={
              saving
            }
            className="
              rounded-2xl
              bg-blue-600
              px-8
              py-4
              font-semibold
              text-white
              transition-all
              hover:bg-blue-500
              disabled:opacity-50
            "
          >
            {
              saving
                ? "Blocking..."
                : "Block Date"
            }
          </button>

        </div>

      </div>        {/* Blocked Dates List */}

      <div
        className="
          rounded-3xl
          border
          border-white/10
          bg-[#0b0b0b]
          p-8
        "
      >

        <div
          className="
            flex
            items-center
            justify-between
          "
        >

          <div>

            <h2
              className="
                text-2xl
                font-bold
                text-white
              "
            >
              Blocked Dates
            </h2>

            <p
              className="
                mt-2
                text-zinc-400
              "
            >
              Dates unavailable
              for customer bookings.
            </p>

          </div>

        </div>

        {loading ? (

          <div
            className="
              mt-8
              grid
              gap-4
              md:grid-cols-2
              xl:grid-cols-3
            "
          >

            {[1,2,3,4,5,6].map(
              (item) => (
                <div
                  key={item}
                  className="
                    h-28
                    animate-pulse
                    rounded-3xl
                    bg-white/5
                  "
                />
              )
            )}

          </div>

        ) : blockedDates.length === 0 ? (

          <div
            className="
              py-20
              text-center
            "
          >

            <CalendarDays
              size={60}
              className="
                mx-auto
                text-zinc-600
              "
            />

            <h3
              className="
                mt-6
                text-xl
                font-semibold
                text-white
              "
            >
              No Blocked Dates
            </h3>

            <p
              className="
                mt-2
                text-zinc-500
              "
            >
              All dates are currently
              available for bookings.
            </p>

          </div>

        ) : (

          <div
            className="
              mt-8
              grid
              gap-5
              md:grid-cols-2
              xl:grid-cols-3
            "
          >

            {blockedDates.map(
              (item) => (

                <div
                  key={item._id}
                  className="
                    rounded-3xl
                    border
                    border-red-500/20
                    bg-red-500/5
                    p-6
                  "
                >

                  <div
                    className="
                      flex
                      items-start
                      justify-between
                    "
                  >

                    <div>

                      <p
                        className="
                          text-sm
                          text-zinc-400
                        "
                      >
                        Blocked Date
                      </p>

                      <h3
                        className="
                          mt-2
                          text-xl
                          font-bold
                          text-white
                        "
                      >
                        {new Date(
                          item.date
                        ).toLocaleDateString()}
                      </h3>

                    </div>

                    <button
                      onClick={() =>
                        removeDate(
                          item._id
                        )
                      }
                      className="
                        rounded-xl
                        bg-red-600
                        p-3
                        text-white
                        transition-all
                        hover:bg-red-700
                      "
                    >
                      <Trash2
                        size={18}
                      />
                    </button>

                  </div>

                </div>

              )
            )}

          </div>

        )}          
        </div>  {/* Information Card */}

      <div
        className="
          rounded-3xl
          border
          border-blue-500/20
          bg-blue-500/5
          p-8
        "
      >

        <h2
          className="
            text-2xl
            font-bold
            text-white
          "
        >
          How Availability Works
        </h2>

        <div
          className="
            mt-6
            grid
            gap-4
            md:grid-cols-3
          "
        >

          <div
            className="
              rounded-2xl
              border
              border-white/10
              bg-black/20
              p-5
            "
          >

            <h3
              className="
                font-semibold
                text-white
              "
            >
              1. Block Date
            </h3>

            <p
              className="
                mt-2
                text-sm
                text-zinc-400
              "
            >
              Select any date you
              don't want customers
              to book.
            </p>

          </div>

          <div
            className="
              rounded-2xl
              border
              border-white/10
              bg-black/20
              p-5
            "
          >

            <h3
              className="
                font-semibold
                text-white
              "
            >
              2. Auto Disable
            </h3>

            <p
              className="
                mt-2
                text-sm
                text-zinc-400
              "
            >
              Blocked dates become
              unavailable inside
              the booking form.
            </p>

          </div>

          <div
            className="
              rounded-2xl
              border
              border-white/10
              bg-black/20
              p-5
            "
          >

            <h3
              className="
                font-semibold
                text-white
              "
            >
              3. Remove Anytime
            </h3>

            <p
              className="
                mt-2
                text-sm
                text-zinc-400
              "
            >
              Delete a blocked date
              whenever you want to
              reopen bookings.
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}