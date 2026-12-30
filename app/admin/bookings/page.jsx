"use client";

import { useEffect, useMemo, useState } from "react";
import {
  formatBookingDate,
  formatBookingDateTime,
} from "@/app/lib/formatBookingDate";

import EditBookingModal from "@/app/admin/EditBookingModal";
import BookingVideo from "@/components/booking/BookingVideo";
import {
  ClipboardList,
  Clock3,
  CheckCircle2,
  XCircle,
  Search,
} from "lucide-react";
import {
  formatMelbourneDateTime,
} from "@/app/lib/timezone";
import { GOOGLE_REVIEW_LINK } from "@/data/contact";

// Review request: opens WhatsApp or SMS on the owner's phone with the message
// already written. Nothing is sent automatically, and no offer is attached.
function reviewMessage(name) {
  const first = String(name || "").trim().split(/\s+/)[0] || "there";
  return `Hi ${first}, thanks for choosing Mechanic Near You. If you were happy with the job, would you mind leaving a quick Google review? It really helps a small local business: ${GOOGLE_REVIEW_LINK} Thanks, Ankit`;
}

function toWhatsAppNumber(phone) {
  const digits = String(phone || "").replace(/\D/g, "");
  if (digits.startsWith("61")) return digits;
  if (digits.startsWith("0")) return `61${digits.slice(1)}`;
  return digits;
}

export default function AllBookingsPage() {

  const [editBooking, setEditBooking] = useState(null);


  const [bookings, setBookings] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [selectedBooking,
    setSelectedBooking] =
    useState(null);

  const [activeFilter,
    setActiveFilter] =
    useState("all");

  const [searchTerm,
    setSearchTerm] =
    useState("");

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
            "/api/bookings"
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

  const totalBookings =
    bookings.length;

  const pendingBookings =
    bookings.filter(
      (booking) =>
        booking.status ===
        "pending"
    ).length;

    const bookedBookings =
  bookings.filter(
    (booking) =>
      booking.status === "booked"
  ).length;

  const completedBookings =
    bookings.filter(
      (booking) =>
        booking.status ===
        "completed"
    ).length;

  const cancelledBookings =
    bookings.filter(
      (booking) =>
        booking.status ===
        "cancelled"
    ).length;

  const filteredBookings =
    useMemo(() => {
      let result = bookings;

      if (
        activeFilter !==
        "all"
      ) {
        result =
          result.filter(
            (booking) =>
              booking.status ===
              activeFilter
          );
      }

      if (searchTerm) {
        result =
          result.filter(
            (booking) =>
              booking.customerName
                ?.toLowerCase()
                .includes(
                  searchTerm.toLowerCase()
                ) ||
              booking.bookingId
                ?.toLowerCase()
                .includes(
                  searchTerm.toLowerCase()
                ) ||
              booking.phone
                ?.toLowerCase()
                .includes(
                  searchTerm.toLowerCase()
                )
          );
      }

      return result;
    }, [
      bookings,
      activeFilter,
      searchTerm,
    ]);

  if (loading) {
    return (
      <div className="space-y-8">

        <h1 className="text-3xl font-bold text-white">
          All Bookings
        </h1>

        <div
          className="
            grid
            gap-6
            md:grid-cols-2
            xl:grid-cols-4
          "
        >
          {[1, 2, 3, 4].map(
            (item) => (
              <div
                key={item}
                className="
                  h-36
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
            text-4xl
            font-bold
            text-white
          "
        >
          All Bookings
        </h1>

        <p
          className="
            mt-2
            text-zinc-400
          "
        >
          Complete overview of
          every booking in the
          system.
        </p>
      </div>

      {/* Stats Cards */}

      <div
        className="
          grid
          gap-6
          md:grid-cols-2
          xl:grid-cols-5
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
          <ClipboardList
            className="
              text-blue-400
            "
            size={30}
          />

          <p
            className="
              mt-4
              text-zinc-400
            "
          >
            Total Bookings
          </p>

          <h2
            className="
              mt-2
              text-4xl
              font-bold
              text-white
            "
          >
            {totalBookings}
          </h2>
        </div>

        <div
          className="
            rounded-3xl
            border
            border-yellow-500/20
            bg-[#0b0b0b]
            p-6
          "
        >
          <Clock3
            className="
              text-yellow-400
            "
            size={30}
          />

          <p
            className="
              mt-4
              text-zinc-400
            "
          >
            Pending
          </p>

          <h2
            className="
              mt-2
              text-4xl
              font-bold
              text-white
            "
          >
            {pendingBookings}
          </h2>
        </div>

        <div
  className="
    rounded-3xl
    border
    border-blue-500/20
    bg-[#0b0b0b]
    p-6
  "
>
  <ClipboardList
    className="text-blue-400"
    size={30}
  />

  <p className="mt-4 text-zinc-400">
    Booked
  </p>

  <h2 className="mt-2 text-4xl font-bold text-white">
    {bookedBookings}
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
          <CheckCircle2
            className="
              text-green-400
            "
            size={30}
          />

          <p
            className="
              mt-4
              text-zinc-400
            "
          >
            Completed
          </p>

          <h2
            className="
              mt-2
              text-4xl
              font-bold
              text-white
            "
          >
            {completedBookings}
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
          <XCircle
            className="
              text-red-400
            "
            size={30}
          />

          <p
            className="
              mt-4
              text-zinc-400
            "
          >
            Cancelled
          </p>

          <h2
            className="
              mt-2
              text-4xl
              font-bold
              text-white
            "
          >
            {cancelledBookings}
          </h2>
        </div>

      </div>

      {/* Filters */}

      <div
        className="
          rounded-3xl
          border
          border-white/10
          bg-[#0b0b0b]
          p-5
        "
      >
        <div
          className="
            flex
            flex-col
            gap-4
            lg:flex-row
            lg:items-center
            lg:justify-between
          "
        >

          <div
            className="
              flex
              flex-wrap
              gap-3
            "
          >
            {[
  "all",
  "pending",
  "booked",
  "completed",
  "cancelled",
].map(
              (filter) => (
                <button
                  key={filter}
                  onClick={() =>
                    setActiveFilter(
                      filter
                    )
                  }
                  className={`
                    rounded-2xl
                    px-5
                    py-3
                    text-sm
                    font-medium
                    transition-all
                    ${
                      activeFilter ===
                      filter
                        ? "bg-blue-600 text-white"
                        : "bg-white/5 text-zinc-400"
                    }
                  `}
                >
                  {filter}
                </button>
              )
            )}
          </div>

          <div
            className="
              relative
              w-full
              lg:w-80
            "
          >
            <Search
              size={18}
              className="
                absolute
                left-4
                top-1/2
                -translate-y-1/2
                text-zinc-500
              "
            />

            <input
              type="text"
              
              value={searchTerm}
              onChange={(e) =>
                setSearchTerm(
                  e.target.value
                )
              }
              className="
                w-full
                rounded-2xl
                border
                border-white/10
                bg-white/5
                py-3
                pl-11
                pr-4
                text-white
                outline-none
              "
            />
          </div>

        </div>
      </div>      {/* Booking Cards */}

      {filteredBookings.length === 0 ? (
        <div
          className="
            rounded-3xl
            border
            border-white/10
            bg-[#0b0b0b]
            p-16
            text-center
          "
        >
          <h2
            className="
              text-3xl
              font-bold
              text-white
            "
          >
            No Bookings Found
          </h2>

          <p
            className="
              mt-3
              text-zinc-400
            "
          >
            Try changing filters
            or search query.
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
          {filteredBookings.map(
            (booking) => (
              <div
                key={booking._id}
                className="
                  group
                  relative
                  overflow-hidden
                  rounded-3xl
                  border
                  border-white/10
                  bg-[#0b0b0b]
                  p-6
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:border-blue-500/30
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
                    bg-blue-500/10
                    blur-[90px]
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
                      className={`
                        rounded-full
                        px-3
                        py-1
                        text-xs
                        font-medium
                        ${
                         booking.status === "pending"
  ? "bg-yellow-500/10 text-yellow-300 border border-yellow-500/20"
  : booking.status === "booked"
  ? "bg-blue-500/10 text-blue-300 border border-blue-500/20"
  : booking.status === "completed"
  ? "bg-green-500/10 text-green-300 border border-green-500/20"
  : "bg-red-500/10 text-red-300 border border-red-500/20"
                        }
                      `}
                    >
                      {
                        booking.status
                      }
                    </span>
                  </div>

                  <div
                    className="
                      mt-6
                      space-y-4
                    "
                  >

                    <div>
                      <p
                        className="
                          text-xs
                          uppercase
                          tracking-wider
                          text-zinc-500
                        "
                      >
                        Service
                      </p>

                      <p
                        className="
                          mt-1
                          text-white
                        "
                      >
                        {
                          booking.serviceName
                        }
                      </p>
                    </div>

                    <div>
                      <p
                        className="
                          text-xs
                          uppercase
                          tracking-wider
                          text-zinc-500
                        "
                      >
                        Vehicle
                      </p>

                      <p
                        className="
                          mt-1
                          text-white
                        "
                      >
                        {
                          booking.vehicleMake
                        }
                        {" "}
                        {
                          booking.vehicleModel
                        }
                      </p>
                    </div>

                    <div>
                      <p
                        className="
                          text-xs
                          uppercase
                          tracking-wider
                          text-zinc-500
                        "
                      >
                        Preferred Date
                      </p>

                      <p
                        className="
                          mt-1
                          text-white
                        "
                      >
                       {formatBookingDate(
  booking.preferredDate
)}
                      </p>
                    </div>

                    <div>
                      <p
                        className="
                          text-xs
                          uppercase
                          tracking-wider
                          text-zinc-500
                        "
                      >
                        Booked On
                      </p>

                      <p
                        className="
                          mt-1
                          text-white
                        "
                      >
    {formatBookingDateTime(
  booking.createdAt
)}
                      </p>
                    </div>

                  </div>

                  <button
  onClick={() => setEditBooking(booking)}
  className="
    mt-3
    flex
    w-full
    items-center
    justify-center
    gap-2
    rounded-2xl
    border
    border-emerald-500/20
    bg-emerald-600
    py-3
    font-semibold
    text-white
    transition-all
    duration-300
    hover:bg-emerald-500
    hover:shadow-lg
    hover:shadow-emerald-500/20
    active:scale-[0.98]
  "
>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M16.862 3.487a2.25 2.25 0 113.182 3.182L8.25 18.463 3 20l1.537-5.25L16.862 3.487z"
    />
  </svg>

  Edit Booking
</button>

                  <button
                    onClick={() =>
                      setSelectedBooking(
                        booking
                      )
                    }
                    className="
                      mt-6
                      w-full
                      rounded-2xl
                      bg-blue-600
                      py-3
                      font-medium
                      text-white
                      transition-all
                      hover:bg-blue-500
                    "
                  >
                    View Details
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
                {(booking.status === "booked" ||
                  booking.status === "completed") && (
                  <div className="mt-2">
                    <p className="mb-1 text-center text-xs text-zinc-400">
                      ⭐ Ask for a Google review
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      <a
                        href={`https://wa.me/${toWhatsAppNumber(booking.phone)}?text=${encodeURIComponent(reviewMessage(booking.customerName))}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="flex items-center justify-center rounded-2xl border border-yellow-500/40 py-2.5 text-sm font-medium text-yellow-300 transition-all hover:bg-yellow-500/10"
                      >
                        WhatsApp review link
                      </a>
                      <a
                        href={`sms:${booking.phone}?&body=${encodeURIComponent(reviewMessage(booking.customerName))}`}
                        onClick={(e) => e.stopPropagation()}
                        className="flex items-center justify-center rounded-2xl border border-yellow-500/40 py-2.5 text-sm font-medium text-yellow-300 transition-all hover:bg-yellow-500/10"
                      >
                        SMS review link
                      </a>
                    </div>
                  </div>
                )}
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
                border-blue-500/20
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
                  width: "48px",
                  height: "48px",
                  borderRadius: "999px",
                  background: "#ef4444",
                  color: "#fff",
                  border: "none",
                  cursor: "pointer",
                  zIndex: 999999,
                }}
              >
                ✕
              </button>

              <span
                className={`
                  inline-flex
                  rounded-full
                  px-4
                  py-2
                  text-sm
                  font-medium
                  ${
                    selectedBooking.status === "pending"
  ? "bg-yellow-500/10 text-yellow-300 border border-yellow-500/20"
  : selectedBooking.status === "booked"
  ? "bg-blue-500/10 text-blue-300 border border-blue-500/20"
  : selectedBooking.status === "completed"
  ? "bg-green-500/10 text-green-300 border border-green-500/20"
  : "bg-red-500/10 text-red-300 border border-red-500/20"
                  }
                `}
              >
                {selectedBooking.status}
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
                <h3 className="text-white font-bold">
                  Phone
                </h3>

                <p className="mt-2 text-zinc-300">
                  {
                    selectedBooking.phone
                  }
                </p>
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
                <h3 className="text-white font-bold">
                  Email
                </h3>

                <p className="mt-2 text-zinc-300 break-all">
                  {
                    selectedBooking.email ||
                    "N/A"
                  }
                </p>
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
                  {selectedBooking.vehicleMake || "N/A"}
                </p>

                <p className="text-zinc-300">
                  Model :
                  {" "}
                  {selectedBooking.vehicleModel || "N/A"}
                </p>

                <p className="text-zinc-300">
                  Year :
                  {" "}
                  {selectedBooking.vehicleYear || "N/A"}
                </p>

                <p className="text-zinc-300">
                  Registration :
                  {" "}
                  {selectedBooking.registrationNumber || "N/A"}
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

            {/* Booking Info */}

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
                Booking Information
              </h3>

              <div className="mt-6 space-y-4">
                <p className="text-zinc-300">
                  Created :
                  {" "}
                  {formatMelbourneDateTime(
 selectedBooking.createdAt
)}
                </p>

                <p className="text-zinc-300">
                  Status :
                  {" "}
                  {selectedBooking.status}
                </p>
              </div>
            </div>

            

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
                    mt-5
                    rounded-2xl
                    border
                    border-yellow-500/20
                    bg-yellow-500/10
                    p-5
                    text-yellow-300
                  "
                >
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
                    {selectedBooking.address || "N/A"}
                  </p>

                  <p className="text-zinc-300">
                    Suburb :
                    {" "}
                    {selectedBooking.suburb || "N/A"}
                  </p>

                  <p className="text-zinc-300">
                    Postcode :
                    {" "}
                    {selectedBooking.postcode || "N/A"}
                  </p>

                  <p className="text-zinc-300">
                    State :
                    {" "}
                    {selectedBooking.state || "N/A"}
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

            <div className="h-10" />

          </div>
        </div>
            )}

      {editBooking && (
        <EditBookingModal
          booking={editBooking}
          onClose={() => setEditBooking(null)}
          onSuccess={() => {
            setEditBooking(null);
            fetchBookings();
          }}
        />
      )}

    </div>
  );
}

