"use client";

import { useEffect, useState } from "react";

import {
  CalendarDays,
  CalendarX2,
  Trash2,
   Clock3,
} from "lucide-react";
import {
  getMelbourneToday,
  formatMelbourneDate,
} from "@/app/lib/timezone";

export default function AvailabilityPage() {

  const [deleteId, setDeleteId] =
  useState(null);

  const [showDeleteModal,
  setShowDeleteModal] =
  useState(false);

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

    const [blockedTimeSlots, setBlockedTimeSlots] =
  useState([]);

const [selectedSlots, setSelectedSlots] =
  useState([]);

  const timeSlots = [
  "8:00 AM - 10:00 AM",
  "10:00 AM - 12:00 PM",
  "12:00 PM - 2:00 PM",
  "2:00 PM - 4:00 PM",
  "4:00 PM - 6:00 PM",
];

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
  data.blockedDates
);
setBlockedTimeSlots(
  data.blockedTimeSlots
);

      } catch (error) {

        console.log(error);

      } finally {

        setLoading(false);

      }
    };

    const toggleSlot = (slot) => {
  setSelectedSlots((prev) =>
    prev.includes(slot)
      ? prev.filter((s) => s !== slot)
      : [...prev, slot]
  );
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

             body: JSON.stringify({
  date: selectedDate,
  slots: selectedSlots,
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

       setSelectedDate("");
setSelectedSlots([]);

await fetchBlockedDates();

        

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
    try {

      await fetch(
        `/api/availability/${id}`,
        {
          method: "DELETE",
        }
      );

      setBlockedDates(
        (prev) =>
          prev.filter(
            (item) =>
              item._id !== id
          )
      );

      setShowDeleteModal(false);
      setDeleteId(null);

    } catch (error) {

      console.log(error);

      alert(
        "Failed To Remove Date"
      );

    }
  };

  const removeBlockedSlot =
  async (id) => {

    try {

      await fetch(
        `/api/blocked-time-slots/${id}`,
        {
          method: "DELETE",
        }
      );

      setBlockedTimeSlots(
        (prev) =>
          prev.filter(
            (item) =>
              item._id !== id
          )
      );

    } catch (error) {

      console.log(error);

      alert(
        "Failed To Remove Time Slot"
      );

    }

  };

  return (
    <>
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
    item &&
    item.date >= getMelbourneToday()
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
           min={getMelbourneToday()}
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

          <div className="mt-6">

  <h3 className="mb-4 font-semibold text-white">
    Block Time Slots
  </h3>

  <div className="grid gap-3">

    {timeSlots.map((slot) => (

      <label
        key={slot}
        className="
          flex
          items-center
          gap-3
          rounded-xl
          border
          border-white/10
          bg-black/30
          p-4
          cursor-pointer
        "
      >

        <input
          type="checkbox"
          checked={selectedSlots.includes(slot)}
          onChange={() => toggleSlot(slot)}
        />

        <span>{slot}</span>

      </label>

    ))}

  </div>

</div>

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

            {blockedDates
  .filter(Boolean)
  .map((item) => (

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
                        {formatMelbourneDate(
  item.date
)}
                      </h3>

                    </div>

                    <button
                     onClick={() => {
  setDeleteId(item._id);
  setShowDeleteModal(true);
}}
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


{/* Blocked Time Slots */}

<div
  className="
    mt-8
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
        Blocked Time Slots
      </h2>

      <p
        className="
          mt-2
          text-zinc-400
        "
      >
        Individual slots unavailable
        for customer bookings.
      </p>

    </div>

  </div>

  {blockedTimeSlots.length === 0 ? (

    <div className="py-20 text-center">

      <Clock3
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
        No Blocked Time Slots
      </h3>

      <p
        className="
          mt-2
          text-zinc-500
        "
      >
        All appointment slots are
        currently available.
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

      {blockedTimeSlots.map((item) => (

        <div
          key={item._id}
          className="
            rounded-3xl
            border
            border-yellow-500/20
            bg-yellow-500/5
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
                Blocked Slot
              </p>

              <h3
                className="
                  mt-2
                  text-xl
                  font-bold
                  text-white
                "
              >
                {formatMelbourneDate(item.date)}
              </h3>

              <p
                className="
                  mt-3
                  rounded-lg
                  bg-yellow-500/20
                  px-3
                  py-2
                  text-sm
                  font-medium
                  text-yellow-300
                "
              >
                {item.slot}
              </p>

            </div>

           <button
  onClick={() =>
    removeBlockedSlot(item._id)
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
  <Trash2 size={18} />
</button>

          </div>

        </div>

      ))}

    </div>

  )}

</div>
        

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
    {showDeleteModal && (
  <div
    className="
      fixed
      inset-0
      z-[9999]
      flex
      items-center
      justify-center
      bg-black/80
      backdrop-blur-sm
      p-4
    "
  >
    <div
      className="
        w-full
        max-w-md
        rounded-3xl
        border
        border-red-500/20
        bg-[#0b0b0b]
        p-8
      "
    >
      <h3
        className="
          text-2xl
          font-bold
          text-white
        "
      >
        Delete Blocked Date?
      </h3>

      <p
        className="
          mt-3
          text-zinc-400
        "
      >
        This date will become
        available for customer
        bookings again.
      </p>

      <div
        className="
          mt-8
          flex
          gap-4
        "
      >
        <button
          onClick={() => {
            setShowDeleteModal(
              false
            );
            setDeleteId(null);
          }}
          className="
            flex-1
            rounded-2xl
            border
            border-white/10
            py-3
            text-white
          "
        >
          Cancel
        </button>

        <button
          onClick={() =>
            removeDate(deleteId)
          }
          className="
            flex-1
            rounded-2xl
            bg-red-600
            py-3
            font-semibold
            text-white
            hover:bg-red-700
          "
        >
          Delete
        </button>
      </div>
    </div>
  </div>
)}</>
  );
}