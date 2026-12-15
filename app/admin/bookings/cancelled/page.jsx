"use client";

import BookingVideo from "@/components/booking/BookingVideo";

import { useEffect, useState } from "react";
import {
  formatBookingDate,
} from "@/app/lib/formatBookingDate";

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

export default function CancelledBookingsPage() {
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
            "/api/bookings/cancelled"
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

  if (loading) {
    return (
      <div className="space-y-8">
        <h1 className="text-3xl font-bold text-white">
          Cancelled Bookings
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
        <h1
          className="
            text-3xl
            font-bold
            text-white
          "
        >
          Cancelled Bookings
        </h1>

        <p
          className="
            mt-2
            text-zinc-400
          "
        >
          View all cancelled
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
          <XCircle
            size={60}
            className="
              mx-auto
              text-red-400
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
            No Cancelled
            Bookings
          </h2>

          <p
            className="
              mt-2
              text-zinc-400
            "
          >
            Great! No cancelled
            bookings found.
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
                  hover:border-red-500/30
                  hover:-translate-y-1
                "
              >
                {/* Red Glow */}

                <div
                  className="
                    absolute
                    right-0
                    top-0
                    h-40
                    w-40
                    rounded-full
                    bg-red-500/10
                    blur-[80px]
                  "
                />

                <div className="relative">

                  {/* Top */}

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
                        border-red-500/20
                        bg-red-500/10
                        px-3
                        py-1
                        text-xs
                        text-red-300
                      "
                    >
                      Cancelled
                    </span>
                  </div>

                  {/* Details */}

                  <div
                    className="
                      mt-6
                      space-y-3
                    "
                  >
                    <div
                      className="
                        flex
                        items-center
                        gap-3
                      "
                    >
                      <Car
                        size={18}
                        className="
                          text-blue-400
                        "
                      />

                      <span className="text-zinc-300">
                        {
                          booking.vehicleMake
                        }{" "}
                        {
                          booking.vehicleModel
                        }
                      </span>
                    </div>

                    <div
                      className="
                        flex
                        items-center
                        gap-3
                      "
                    >
                      <FileText
                        size={18}
                        className="
                          text-purple-400
                        "
                      />

                      <span className="text-zinc-300">
                        {
                          booking.serviceName
                        }
                      </span>
                    </div>

                    <div
                      className="
                        flex
                        items-center
                        gap-3
                      "
                    >
                      <CalendarDays
                        size={18}
                        className="
                          text-green-400
                        "
                      />

                      <span className="text-zinc-300">
                       {formatBookingDate(
  booking.preferredDate
)}
                      </span>
                    </div>
                  </div>

                  {/* Button */}

                  <div className="mt-6">
                    <button
                      onClick={() =>
                        setSelectedBooking(
                          booking
                        )
                      }
                      className="
                        w-full
                        rounded-2xl
                        border
                        border-white/10
                        bg-white/5
                        py-3
                        font-medium
                        text-white
                        transition-all
                        hover:bg-white/10
                      "
                    >
                      View Details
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
            background: "rgba(0,0,0,.92)",
            overflowY: "auto",
          }}
        >
          <div
            style={{
              maxWidth: "1100px",
              margin: "40px auto",
            }}
          >

            {/* Hero */}

            <div
              className="
                relative
                overflow-hidden
                rounded-3xl
                border
                border-red-500/20
                bg-[#0b0b0b]
                p-8
              "
            >
              <div
                className="
                  absolute
                  right-0
                  top-0
                  h-64
                  w-64
                  rounded-full
                  bg-red-500/10
                  blur-[120px]
                "
              />

              <button
  onClick={() =>
    setSelectedBooking(null)
  }
  style={{
    position: "absolute",
    top: "24px",
    right: "24px",
    width: "52px",
    height: "52px",
    zIndex: 999999,
  }}
  className="
    flex
    items-center
    justify-center
    rounded-full
    border
    border-white/10
    bg-white/5
    backdrop-blur-xl
    text-white
    transition-all
    duration-300
    hover:bg-red-500
    hover:border-red-500
    hover:scale-110
  "
>
  <X
    size={24}
    strokeWidth={2.5}
  />
</button>

              <div className="relative">
                <span
                  className="
                    inline-flex
                    rounded-full
                    border
                    border-red-500/20
                    bg-red-500/10
                    px-4
                    py-2
                    text-sm
                    font-medium
                    text-red-300
                  "
                >
                  ✕ Cancelled Booking
                </span>

                <h2
                  className="
                    mt-6
                    text-4xl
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
                    mt-3
                    text-zinc-400
                  "
                >
                  Booking ID :
                  {" "}
                  {
                    selectedBooking.bookingId
                  }
                </p>
              </div>
            </div>

            {/* Contact */}

            <div className="mt-6 grid gap-6 md:grid-cols-2">

              <div
                className="
                  rounded-3xl
                  border
                  border-white/10
                  bg-[#0b0b0b]
                  p-6
                "
              >
                <div className="flex items-center gap-3">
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
                  bg-[#0b0b0b]
                  p-6
                "
              >
                <div className="flex items-center gap-3">
                  <Mail
                    size={20}
                    className="text-green-400"
                  />

                  <span className="text-white">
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
                mt-6
                rounded-3xl
                border
                border-white/10
                bg-[#0b0b0b]
                p-6
              "
            >
              <h3
                className="
                  text-2xl
                  font-bold
                  text-white
                "
              >
                Vehicle Details
              </h3>

              <div
                className="
                  mt-6
                  grid
                  gap-5
                  md:grid-cols-2
                "
              >
                <p className="text-zinc-300">
                  Make : {selectedBooking.vehicleMake || "N/A"}
                </p>

                <p className="text-zinc-300">
                  Model : {selectedBooking.vehicleModel || "N/A"}
                </p>

                <p className="text-zinc-300">
                  Year : {selectedBooking.vehicleYear || "N/A"}
                </p>

                <p className="text-zinc-300">
                  Registration : {selectedBooking.registrationNumber || "N/A"}
                </p>

                
              </div>
            </div>

            {/* Service */}

            <div
              className="
                mt-6
                rounded-3xl
                border
                border-white/10
                bg-[#0b0b0b]
                p-6
              "
            >
              <h3
                className="
                  text-2xl
                  font-bold
                  text-white
                "
              >
                Service Details
              </h3>

              <div
                className="
                  mt-6
                  grid
                  gap-5
                  md:grid-cols-3
                "
              >
                <p className="text-zinc-300">
                  {selectedBooking.serviceName}
                </p>

                <p className="text-zinc-300">
                  {formatBookingDate(
  selectedBooking.preferredDate
)}
                </p>

                <p className="text-zinc-300">
                  {selectedBooking.preferredTime}
                </p>
              </div>
            </div>

            {/* Issue */}

            <div
              className="
                mt-6
                rounded-3xl
                border
                border-white/10
                bg-[#0b0b0b]
                p-6
              "
            >
              <h3
                className="
                  text-2xl
                  font-bold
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
            {/* Vehicle Media */}

{(selectedBooking.images?.length > 0 ||
selectedBooking.video) && (

<div
className="
mt-6
rounded-3xl
border
border-white/10
bg-[#0b0b0b]
p-6
"
>

<h3
className="
text-2xl
font-bold
text-white
"
>

Vehicle Photos & Video

</h3>

{/* Images */}

{selectedBooking.images?.length > 0 && (

<div className="mt-6">

<h4 className="mb-4 text-white">

Images

</h4>

<div className="grid gap-4 grid-cols-2 md:grid-cols-3">

{selectedBooking.images.map((image,index)=>(

<a
key={index}
href={image}
target="_blank"
rel="noreferrer"
>

<img
src={image}
alt=""
loading="lazy"
className="
aspect-square
w-full
rounded-2xl
border
border-white/10
object-cover
transition
duration-300
hover:scale-105
cursor-pointer
"
/>

</a>

))}

</div>

</div>

)}

{/* Video */}

{selectedBooking.video && (

<div className="mt-8">

<h4 className="mb-4 text-white">

Video

</h4>

<BookingVideo src={selectedBooking.video} className="aspect-video w-full rounded-2xl border border-white/10" />

</div>

)}

</div>

)}

            {/* Location */}

                        <div
              className="
                mt-6
                rounded-3xl
                border
                border-white/10
                bg-[#0b0b0b]
                p-6
              "
            >
              <h3
                className="
                  text-2xl
                  font-bold
                  text-white
                "
              >
                Location Details
              </h3>

              {selectedBooking.locationOnCall ? (
                <div
                  className="
                    mt-6
                    flex
                    items-center
                    gap-3
                    rounded-2xl
                    border
                    border-yellow-500/20
                    bg-yellow-500/10
                    p-5
                    text-yellow-300
                  "
                >
                  <MapPin size={22} />

                  <span>
                    Customer selected
                    Discussion On Call
                  </span>
                </div>
              ) : (
                <div
                  className="
                    mt-6
                    grid
                    gap-5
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

            {/* Footer */}

            <div
              className="
                mt-8
                rounded-3xl
                border
                border-red-500/20
                bg-gradient-to-r
                from-red-500/10
                to-transparent
                p-6
              "
            >
              <div
                className="
                  flex
                  flex-col
                  gap-4
                  md:flex-row
                  md:items-center
                  md:justify-between
                "
              >
                <div>
                  <h3
                    className="
                      text-xl
                      font-bold
                      text-white
                    "
                  >
                    Cancelled Booking
                  </h3>

                  <p
                    className="
                      mt-2
                      text-zinc-400
                    "
                  >
                    This booking was
                    cancelled and is
                    stored for records.
                  </p>
                </div>

                <div
                  className="
                    rounded-2xl
                    border
                    border-red-500/20
                    bg-red-500/10
                    px-5
                    py-3
                    text-red-300
                    font-semibold
                  "
                >
                  Status :
                  {" "}
                  Cancelled
                </div>
              </div>
            </div>
            <div className="mb-10 mt-8">

  <button
    onClick={() =>
      setSelectedBooking(null)
    }
    className="
      w-full
      rounded-2xl
      bg-red-600
      py-4
      font-semibold
      text-white
      transition-all
      hover:bg-red-700
    "
  >
    Close Booking Details
  </button>

</div>

            <div className="h-10" />

          </div>
          
        </div>
        
        
        
      )}
      
    </div>
    
  );
}