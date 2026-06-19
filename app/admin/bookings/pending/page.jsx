"use client";

import { useEffect, useState } from "react";

import {
  CalendarDays,
  Car,
  CheckCircle2,
  FileText,
  X,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

export default function PendingBookingsPage() {
  const [bookings, setBookings] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [selectedBooking,
    setSelectedBooking] =
    useState(null);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings =
    async () => {
      try {
        const res =
          await fetch(
            "/api/bookings/pending"
          );

        const data =
          await res.json();

        setBookings(data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

  const updateStatus =
    async (
      bookingId,
      status
    ) => {
      try {
        await fetch(
          `/api/bookings/${bookingId}`,
          {
            method: "PATCH",
            headers: {
              "Content-Type":
                "application/json",
            },
            body: JSON.stringify({
              status,
            }),
          }
        );

        setBookings((prev) =>
          prev.filter(
            (booking) =>
              booking._id !==
              bookingId
          )
        );

        setSelectedBooking(
          null
        );
      } catch (error) {
        console.log(error);
      }
    };

  if (loading) {
    return (
      <div className="space-y-8">
        <h1 className="text-3xl font-bold text-white">
          Pending Bookings
        </h1>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map(
            (item) => (
              <div
                key={item}
                className="
                  h-56
                  animate-pulse
                  rounded-3xl
                  border
                  border-white/10
                  bg-[#0b0b0b]
                "
              />
            )
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">

      {/* Header */}

      <div>
        <h1 className="text-3xl font-bold text-white">
          Pending Bookings
        </h1>

        <p className="mt-2 text-zinc-400">
          Manage all incoming
          customer requests.
        </p>
      </div>

      {/* Empty State */}

      {bookings.length === 0 ? (
        <div
          className="
            rounded-3xl
            border
            border-white/10
            bg-[#0b0b0b]
            p-12
            text-center
          "
        >
          <CheckCircle2
            size={60}
            className="
              mx-auto
              text-green-400
            "
          />

          <h2
            className="
              mt-4
              text-2xl
              font-bold
              text-white
            "
          >
            No Pending Bookings
          </h2>

          <p
            className="
              mt-2
              text-zinc-400
            "
          >
            Everything is under
            control.
          </p>
        </div>
      ) : (
        <div
          className="
            grid
            gap-6
            md:grid-cols-2
            xl:grid-cols-3
          "
        >
          {bookings.map(
            (booking) => (
              <div
                key={
                  booking._id
                }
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
                  hover:border-yellow-500/30
                  hover:-translate-y-1
                "
              >
                <div
                  className="
                    absolute
                    right-0
                    top-0
                    h-40
                    w-40
                    rounded-full
                    bg-yellow-500/10
                    blur-[80px]
                  "
                />

                <div className="relative">

                  <div
                    className="
                      flex
                      items-start
                      justify-between
                    "
                  >
                    <div>
                      <h2
                        className="
                          text-xl
                          font-bold
                          text-white
                        "
                      >
                        {
                          booking.customerName
                        }
                      </h2>

                      <p
                        className="
                          mt-1
                          text-sm
                          text-zinc-500
                        "
                      >
                        {
                          booking.bookingId
                        }
                      </p>
                    </div>

                    <span
                      className="
                        rounded-full
                        border
                        border-yellow-500/20
                        bg-yellow-500/10
                        px-3
                        py-1
                        text-xs
                        text-yellow-300
                      "
                    >
                      Pending
                    </span>
                  </div>

                  <div
                    className="
                      mt-6
                      space-y-3
                    "
                  >
                    <div className="flex items-center gap-3">
                      <Car
                        size={18}
                        className="text-blue-400"
                      />

                      <span className="text-zinc-300">
                        {booking.vehicleMake}
                        {" "}
                        {booking.vehicleModel}
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <FileText
                        size={18}
                        className="text-purple-400"
                      />

                      <span className="text-zinc-300">
                        {booking.serviceName}
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <CalendarDays
                        size={18}
                        className="text-green-400"
                      />

                      <span className="text-zinc-300">
                        {booking.preferredDate}
                      </span>
                    </div>
                  </div>

                  <div
                    className="
                      mt-6
                      flex
                      gap-2
                    "
                  >
                    <button
                   onClick={(e) => {
  e.stopPropagation();
  setSelectedBooking(
    booking
  );
}}
                      className="
                        flex-1
                        rounded-2xl
                        border
                        border-white/10
                        bg-white/5
                        py-3
                        text-white
                      "
                    >
                      View
                    </button>

                    <button
                      onClick={(e) =>
                        
                        updateStatus(
                          booking._id,
                          "completed"
                        )
                        
                      }
                      className="
                        rounded-2xl
                        bg-green-600
                        px-4
                        text-white
                      "
                    >
                      ✓
                    </button>

                    <button
                      onClick={(e) =>
                        
                        updateStatus(
                          booking._id,
                          "cancelled"
                        )
                      }
                      className="
                        rounded-2xl
                        bg-red-600
                        px-4
                        text-white
                      "
                    >
                      ✕
                    </button>
                  </div>
                </div>
              </div>
            )
          )}
        </div>
      )}      {selectedBooking && (
      <div
  style={{
    position: "fixed",
    inset: 0,
    zIndex: 99999,
    background: "rgba(0,0,0,.9)",
    overflowY: "auto",
  }}
>
         <div
  style={{
    maxWidth: "1000px",
    margin: "50px auto",
    background: "#0b0b0b",
    minHeight: "2000px",
  }}
>
            {/* Modal Header */}

            <div
              className="
                sticky
                top-0
                z-20
                flex
                items-center
                justify-between
                border-b
                border-white/10
                bg-[#0b0b0b]
                p-6
              "
            >
              <div>
                <h2
                  className="
                    text-3xl
                    font-bold
                    text-white
                  "
                >
                  {
                    selectedBooking.customerName
                  }
                </h2>

                <p
                  className="
                    mt-1
                    text-zinc-500
                  "
                >
                  Booking ID :
                  {" "}
                  {
                    selectedBooking.bookingId
                  }
                </p>
              </div>

              <button
                onClick={() =>
                  setSelectedBooking(
                    null
                  )
                }
                className="
                  flex
                  h-12
                  w-12
                  items-center
                  justify-center
                  rounded-full
                  bg-red-500
                  text-white
                  transition-all
                  hover:scale-105
                "
              >
                <X size={24} />
              </button>
            </div>

            {/* Modal Body */}

            <div className="space-y-6 p-6">

              {/* Contact */}

              <div
                className="
                  grid
                  gap-4
                  md:grid-cols-2
                "
              >
                <div
                  className="
                    rounded-3xl
                    border
                    border-white/10
                    bg-white/[0.02]
                    p-5
                  "
                >
                  <div
                    className="
                      flex
                      items-center
                      gap-3
                    "
                  >
                    <Phone
                      size={20}
                      className="text-blue-400"
                    />

                    <span className="text-white">
                      {
                        selectedBooking.phone
                      }
                    </span>
                  </div>
                </div>

                <div
                  className="
                    rounded-3xl
                    border
                    border-white/10
                    bg-white/[0.02]
                    p-5
                  "
                >
                  <div
                    className="
                      flex
                      items-center
                      gap-3
                    "
                  >
                    <Mail
                      size={20}
                      className="text-green-400"
                    />

                    <span className="text-white break-all">
                      {
                        selectedBooking.email ||
                        "N/A"
                      }
                    </span>
                  </div>
                </div>
              </div>

              {/* Vehicle */}

              <div
                className="
                  rounded-3xl
                  border
                  border-white/10
                  bg-white/[0.02]
                  p-6
                "
              >
                <h3
                  className="
                    text-xl
                    font-semibold
                    text-white
                  "
                >
                  Vehicle Details
                </h3>

                <div
                  className="
                    mt-6
                    grid
                    gap-4
                    md:grid-cols-2
                  "
                >
                  <p className="text-zinc-300">
                    Make :
                    {" "}
                    {
                      selectedBooking.vehicleMake ||
                      "N/A"
                    }
                  </p>

                  <p className="text-zinc-300">
                    Model :
                    {" "}
                    {
                      selectedBooking.vehicleModel ||
                      "N/A"
                    }
                  </p>

                  <p className="text-zinc-300">
                    Year :
                    {" "}
                    {
                      selectedBooking.vehicleYear ||
                      "N/A"
                    }
                  </p>

                  <p className="text-zinc-300">
                    Registration :
                    {" "}
                    {
                      selectedBooking.registrationNumber ||
                      "N/A"
                    }
                  </p>

                  <p className="text-zinc-300">
                    Fuel :
                    {" "}
                    {
                      selectedBooking.fuelType ||
                      "N/A"
                    }
                  </p>

                  <p className="text-zinc-300">
                    Transmission :
                    {" "}
                    {
                      selectedBooking.transmission ||
                      "N/A"
                    }
                  </p>
                </div>
              </div>

              {/* Service */}

              <div
                className="
                  rounded-3xl
                  border
                  border-white/10
                  bg-white/[0.02]
                  p-6
                "
              >
                <h3
                  className="
                    text-xl
                    font-semibold
                    text-white
                  "
                >
                  Service Details
                </h3>

                <div
                  className="
                    mt-6
                    grid
                    gap-4
                    md:grid-cols-3
                  "
                >
                  <p className="text-zinc-300">
                    {
                      selectedBooking.serviceName
                    }
                  </p>

                  <p className="text-zinc-300">
                    {
                      selectedBooking.preferredDate
                    }
                  </p>

                  <p className="text-zinc-300">
                    {
                      selectedBooking.preferredTime
                    }
                  </p>
                </div>
              </div>

              {/* Issue */}

              <div
                className="
                  rounded-3xl
                  border
                  border-white/10
                  bg-white/[0.02]
                  p-6
                "
              >
                <h3
                  className="
                    text-xl
                    font-semibold
                    text-white
                  "
                >
                  Issue Description
                </h3>

                <p
                  className="
                    mt-4
                    whitespace-pre-wrap
                    text-zinc-300
                  "
                >
                  {
                    selectedBooking.issueDescription ||
                    "No issue description provided."
                  }
                </p>
              </div>

              {/* Location */}

              <div
                className="
                  rounded-3xl
                  border
                  border-white/10
                  bg-white/[0.02]
                  p-6
                "
              >
                <h3
                  className="
                    text-xl
                    font-semibold
                    text-white
                  "
                >
                  Location
                </h3>

                {selectedBooking.locationOnCall ? (
                  <div
                    className="
                      mt-4
                      flex
                      items-center
                      gap-3
                      text-yellow-300
                    "
                  >
                    <MapPin size={18} />
                    Discussion On Call
                  </div>
                ) : (
                  <div
                    className="
                      mt-6
                      grid
                      gap-4
                      md:grid-cols-2
                    "
                  >
                    <p className="text-zinc-300">
                      Address :
                      {" "}
                      {
                        selectedBooking.address ||
                        "N/A"
                      }
                    </p>

                    <p className="text-zinc-300">
                      Suburb :
                      {" "}
                      {
                        selectedBooking.suburb ||
                        "N/A"
                      }
                    </p>

                    <p className="text-zinc-300">
                      Postcode :
                      {" "}
                      {
                        selectedBooking.postcode ||
                        "N/A"
                      }
                    </p>

                    <p className="text-zinc-300">
                      State :
                      {" "}
                      {
                        selectedBooking.state ||
                        "N/A"
                      }
                    </p>
                  </div>
                )}
              </div>

            </div>
          </div>
        </div>
      )}
<div className="h-[3000px] bg-red-500/10" />
    </div>
  );
}