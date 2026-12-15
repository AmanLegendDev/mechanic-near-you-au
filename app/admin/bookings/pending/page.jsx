"use client";

import { useEffect, useState } from "react";
import BookingVideo from "@/components/booking/BookingVideo";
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

export default function PendingBookingsPage() {
  const [bookings, setBookings] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [selectedBooking,
    setSelectedBooking] =
    useState(null);
    const [actionModal,
  setActionModal] =
  useState(null);

  useEffect(() => {
    fetchBookings();
  }, []);


  useEffect(() => {

  if (selectedBooking) {

    document.body.style.overflow =
      "hidden";

  } else {

    document.body.style.overflow =
      "auto";

  }

  return () => {

    document.body.style.overflow =
      "auto";

  };

}, [selectedBooking]);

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
    <>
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
                        {formatBookingDate(
  booking.preferredDate
)}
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
  onClick={() =>
    setActionModal({
      bookingId: booking._id,
      status: "booked",
      title: "Accept Booking?",
      description:
        "This booking will be moved to booked bookings.",
    })
  }
  className="
    rounded-2xl
    bg-blue-600
    px-5
    text-white
    font-medium
    hover:bg-blue-700
    transition-all
  "
>
  Accept
</button>

<button
  onClick={() =>
    setActionModal({
      bookingId: booking._id,
      status: "cancelled",
      title: "Cancel Booking?",
      description:
        "This booking will be moved to cancelled bookings and the customer will be notified by email.",
    })
  }
  className="
    rounded-2xl
    bg-red-600
    px-5
    text-white
    font-medium
    hover:bg-red-700
    transition-all
  "
>
  Cancel
</button>







                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-2">
  <a
    href={`tel:${booking.phone}`}
    onClick={(e) => e.stopPropagation()}
    className="
      flex items-center justify-center
      rounded-2xl
      bg-green-600
      py-3
      font-medium
      text-white
      hover:bg-green-700
      transition-all
    "
  >
    📞 Call
  </a>

  <a
    href={`sms:${booking.phone}`}
    onClick={(e) => e.stopPropagation()}
    className="
      flex items-center justify-center
      rounded-2xl
      bg-blue-600
      py-3
      font-medium
      text-white
      hover:bg-blue-700
      transition-all
    "
  >
    💬 Message
  </a>
</div>
                  
                </div>
                
              </div>
              
            )
          )}
          
        </div>
      )}  
      
      
        {selectedBooking && (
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
    border-yellow-500/20
    bg-[#0b0b0b]
    p-8
  "
>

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
                    border-yellow-500/20
                    bg-yellow-500/10
                    px-4
                    py-2
                    text-sm
                    font-medium
                    text-yellow-300
                  "
                >
                  ⏳ Pending Booking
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
                  {
                    selectedBooking.serviceName
                  }
                </p>

                <p className="text-zinc-300">
       {formatBookingDate(
  selectedBooking.preferredDate
)}        
                  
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
                  mt-5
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
                mb-10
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
                Location
              </h3>

              {selectedBooking.locationOnCall ? (
                <div
                  className="
                    mt-5
                    flex
                    items-center
                    gap-3
                    text-yellow-300
                  "
                >
                  <MapPin size={20} />
                  Discussion On Call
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

          </div>
        </div>
      )}


    </div>
    {actionModal && (
  <div
    className="
      fixed
      inset-0
      z-[99999]
      flex
      items-center
      justify-center
      bg-black/80
      backdrop-blur-sm
      p-4
    "
    onClick={() =>
      setActionModal(null)
    }
  >
    <div
      onClick={(e) =>
        e.stopPropagation()
      }
      className="
        relative
        w-full
        max-w-md
        overflow-hidden
        rounded-3xl
        border
        border-white/10
        bg-[#0b0b0b]
        p-8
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
          bg-blue-600/10
          blur-[90px]
        "
      />

      <h3
        className="
          text-3xl
          font-bold
          text-white
        "
      >
        {actionModal.title}
      </h3>

      <p
        className="
          mt-4
          leading-7
          text-zinc-400
        "
      >
        {
          actionModal.description
        }
      </p>

      <div
        className="
          mt-8
          flex
          gap-4
        "
      >
        <button
          onClick={() =>
            setActionModal(
              null
            )
          }
          className="
            flex-1
            rounded-2xl
            border
            border-white/10
            py-3
            font-medium
            text-white
            transition-all
            hover:bg-white/5
          "
        >
          Keep Booking
        </button>

        <button
          onClick={() => {
            updateStatus(
              actionModal.bookingId,
              actionModal.status
            );

            setActionModal(
              null
            );
          }}
          className={`
            flex-1
            rounded-2xl
            py-3
            font-semibold
            text-white
            transition-all

            ${
             actionModal.status === "booked"
  ? "bg-blue-600 hover:bg-blue-700"
  : actionModal.status === "completed"
  ? "bg-green-600 hover:bg-green-700"
  : "bg-red-600 hover:bg-red-700"
            }
          `}
        >
          Confirm
        </button>
      </div>
    </div>
  </div>
)}
    </>
    
  );
}