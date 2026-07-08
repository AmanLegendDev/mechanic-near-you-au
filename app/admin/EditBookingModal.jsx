"use client";

import { useEffect, useState } from "react";
import { formatBookingDateTime } from "@/app/lib/formatBookingDate";
import { X, Save } from "lucide-react";

export default function EditBookingModal({
  booking,
  onClose,
  onSuccess,
}) {
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    customerName: booking.customerName || "",
    phone: booking.phone || "",
    email: booking.email || "",

    vehicleMake: booking.vehicleMake || "",
    vehicleModel: booking.vehicleModel || "",
    vehicleYear: booking.vehicleYear || "",

    registrationNumber:
      booking.registrationNumber || "",

    preferredDate:
      booking.preferredDate || "",

    preferredTime:
      booking.preferredTime || "",

    serviceName:
      booking.serviceName || "",

    address: booking.address || "",
    suburb: booking.suburb || "",
    postcode: booking.postcode || "",
    state: booking.state || "",

    issueDescription:
      booking.issueDescription || "",

    status: booking.status || "pending",
  });

  useEffect(() => {
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSave = async () => {
  if (!formData.customerName.trim()) {
    alert("Customer name is required.");
    return;
  }

  if (!formData.phone.trim()) {
    alert("Phone number is required.");
    return;
  }

  if (
    formData.email &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
      formData.email
    )
  ) {
    alert("Please enter a valid email.");
    return;
  }

  if (!formData.preferredDate) {
    alert("Preferred date is required.");
    return;
  }

  if (!formData.preferredTime) {
    alert("Preferred time is required.");
    return;
  }

  try {
    setSaving(true);

    const res = await fetch(
      `/api/bookings/${booking._id}`,
      {
        method: "PATCH",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify(formData),
      }
    );

    const data =
      await res.json();

    if (!res.ok) {
      throw new Error(
        data.error ||
          "Update failed."
      );
    }



    onSuccess?.();

    onClose();

  } catch (error) {
    console.error(error);

    alert(
      error.message ||
        "Something went wrong."
    );
  } finally {
    setSaving(false);
  }
};

  return (
    <div
      className="
      fixed
      inset-0
      z-[999999]
      overflow-y-auto
      bg-black/90
      backdrop-blur-sm
      p-6
    "
    >
      <div
        className="
        mx-auto
        max-w-5xl
        rounded-3xl
        border
        border-white/10
        bg-[#0b0b0b]
        shadow-2xl
      "
      >
        {/* Header */}

        <div
          className="
          flex
          items-center
          justify-between
          border-b
          border-white/10
          p-8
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
              Edit Booking
            </h2>

            <p
              className="
              mt-2
              text-zinc-400
            "
            >
              Update booking information.
            </p>
          </div>

          <button
            onClick={onClose}
            className="
            rounded-full
            border
            border-white/10
            p-3
            text-white
            transition
            hover:bg-red-600
          "
          >
            <X size={22} />
          </button>
        </div>

        {/* Body */}

        <div className="p-8">

            {/* Customer Information */}

<div className="rounded-3xl border border-white/10 bg-[#111111] p-6">

  <h3 className="text-2xl font-bold text-white">
    Customer Information
  </h3>

  <div className="mt-6 grid gap-5 md:grid-cols-2">

    <div>
      <label className="mb-2 block text-sm font-medium text-zinc-400">
        Customer Name
      </label>

      <input
        type="text"
        name="customerName"
        value={formData.customerName}
        onChange={handleChange}
        className="
          w-full
          rounded-2xl
          border
          border-white/10
          bg-black
          px-5
          py-4
          text-white
          outline-none
          focus:border-blue-500
        "
      />
    </div>

    <div>
      <label className="mb-2 block text-sm font-medium text-zinc-400">
        Phone Number
      </label>

      <input
        type="text"
        name="phone"
        value={formData.phone}
        onChange={handleChange}
        className="
          w-full
          rounded-2xl
          border
          border-white/10
          bg-black
          px-5
          py-4
          text-white
          outline-none
          focus:border-blue-500
        "
      />
    </div>

    <div className="md:col-span-2">
      <label className="mb-2 block text-sm font-medium text-zinc-400">
        Email Address
      </label>

      <input
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        className="
          w-full
          rounded-2xl
          border
          border-white/10
          bg-black
          px-5
          py-4
          text-white
          outline-none
          focus:border-blue-500
        "
      />
    </div>

  </div>

</div>

{/* Read Only Booking Information */}

<div className="mt-8 rounded-3xl border border-white/10 bg-[#111111] p-6">

  <h3 className="text-2xl font-bold text-white">
    Booking Information
  </h3>

  <div className="mt-6 grid gap-5 md:grid-cols-2">

    <div>
      <label className="mb-2 block text-sm font-medium text-zinc-400">
        Booking ID
      </label>

      <input
        value={booking.bookingId}
        readOnly
        className="
          w-full
          rounded-2xl
          border
          border-white/10
          bg-[#181818]
          px-5
          py-4
          text-zinc-400
          cursor-not-allowed
        "
      />
    </div>

    <div>
      <label className="mb-2 block text-sm font-medium text-zinc-400">
        Mongo ID
      </label>

      <input
        value={booking._id}
        readOnly
        className="
          w-full
          rounded-2xl
          border
          border-white/10
          bg-[#181818]
          px-5
          py-4
          text-zinc-400
          cursor-not-allowed
        "
      />
    </div>

    <div className="md:col-span-2">
      <label className="mb-2 block text-sm font-medium text-zinc-400">
        Created At
      </label>

      <input
        value={formatBookingDateTime(
          booking.createdAt
        )}
        readOnly
        className="
          w-full
          rounded-2xl
          border
          border-white/10
          bg-[#181818]
          px-5
          py-4
          text-zinc-400
          cursor-not-allowed
        "
      />
    </div>

  </div>

</div>
{/* Vehicle Information */}

<div className="mt-8 rounded-3xl border border-white/10 bg-[#111111] p-6">

  <h3 className="text-2xl font-bold text-white">
    Vehicle Information
  </h3>

  <div className="mt-6 grid gap-5 md:grid-cols-2">

    <div>
      <label className="mb-2 block text-sm font-medium text-zinc-400">
        Vehicle Make
      </label>

      <input
        type="text"
        name="vehicleMake"
        value={formData.vehicleMake}
        onChange={handleChange}
        className="w-full rounded-2xl border border-white/10 bg-black px-5 py-4 text-white outline-none focus:border-blue-500"
      />
    </div>

    <div>
      <label className="mb-2 block text-sm font-medium text-zinc-400">
        Vehicle Model
      </label>

      <input
        type="text"
        name="vehicleModel"
        value={formData.vehicleModel}
        onChange={handleChange}
        className="w-full rounded-2xl border border-white/10 bg-black px-5 py-4 text-white outline-none focus:border-blue-500"
      />
    </div>

    <div>
      <label className="mb-2 block text-sm font-medium text-zinc-400">
        Vehicle Year
      </label>

      <input
        type="text"
        name="vehicleYear"
        value={formData.vehicleYear}
        onChange={handleChange}
        className="w-full rounded-2xl border border-white/10 bg-black px-5 py-4 text-white outline-none focus:border-blue-500"
      />
    </div>

    <div>
      <label className="mb-2 block text-sm font-medium text-zinc-400">
        Registration
      </label>

      <input
        type="text"
        name="registrationNumber"
        value={formData.registrationNumber}
        onChange={handleChange}
        className="w-full rounded-2xl border border-white/10 bg-black px-5 py-4 text-white outline-none focus:border-blue-500"
      />
    </div>

  </div>

</div>

{/* Booking Details */}

<div className="mt-8 rounded-3xl border border-white/10 bg-[#111111] p-6">

  <h3 className="text-2xl font-bold text-white">
    Booking Details
  </h3>

  <div className="mt-6 grid gap-5 md:grid-cols-2">

    <div>
      <label className="mb-2 block text-sm font-medium text-zinc-400">
        Service
      </label>

      <input
        type="text"
        name="serviceName"
        value={formData.serviceName}
        onChange={handleChange}
        className="w-full rounded-2xl border border-white/10 bg-black px-5 py-4 text-white outline-none focus:border-blue-500"
      />
    </div>

    <div>
      <label className="mb-2 block text-sm font-medium text-zinc-400">
        Booking Status
      </label>

      <select
        name="status"
        value={formData.status}
        onChange={handleChange}
        className="w-full rounded-2xl border border-white/10 bg-black px-5 py-4 text-white outline-none focus:border-blue-500"
      >
        <option value="pending">
          Pending
        </option>

        <option value="completed">
          Completed
        </option>

        <option value="cancelled">
          Cancelled
        </option>
      </select>
    </div>

    <div>
      <label className="mb-2 block text-sm font-medium text-zinc-400">
        Preferred Date
      </label>

      <input
        type="date"
        name="preferredDate"
        value={formData.preferredDate}
        onChange={handleChange}
        className="w-full rounded-2xl border border-white/10 bg-black px-5 py-4 text-white outline-none focus:border-blue-500"
      />
    </div>

    <div>
      <label className="mb-2 block text-sm font-medium text-zinc-400">
        Preferred Time
      </label>

      <select
        name="preferredTime"
        value={formData.preferredTime}
        onChange={handleChange}
        className="w-full rounded-2xl border border-white/10 bg-black px-5 py-4 text-white outline-none focus:border-blue-500"
      >
       <option value="">
  Select Time Slot
</option>

<option value="8:00 AM - 10:00 AM">
  8:00 AM - 10:00 AM
</option>

<option value="10:00 AM - 12:00 PM">
  10:00 AM - 12:00 PM
</option>

<option value="12:00 PM - 2:00 PM">
  12:00 PM - 2:00 PM
</option>

<option value="2:00 PM - 4:00 PM">
  2:00 PM - 4:00 PM
</option>

<option value="4:00 PM - 6:00 PM">
  4:00 PM - 6:00 PM
</option>
      </select>
    </div>

  </div>

</div>
{/* Location Details */}

<div className="mt-8 rounded-3xl border border-white/10 bg-[#111111] p-6">

  <h3 className="text-2xl font-bold text-white">
    Location Details
  </h3>

  <div className="mt-6">

    <label className="flex cursor-pointer items-center gap-3 rounded-2xl border border-white/10 bg-black p-4">

      <input
        type="checkbox"
        checked={booking.locationOnCall}
        disabled
        className="h-5 w-5"
      />

      <span className="text-white">
        Customer requested discussion on call
      </span>

    </label>

  </div>

  <div className="mt-6 grid gap-5 md:grid-cols-2">

    <div>
      <label className="mb-2 block text-sm font-medium text-zinc-400">
        Address
      </label>

      <input
        name="address"
        value={formData.address}
        onChange={handleChange}
        className="w-full rounded-2xl border border-white/10 bg-black px-5 py-4 text-white outline-none focus:border-blue-500"
      />
    </div>

    <div>
      <label className="mb-2 block text-sm font-medium text-zinc-400">
        Suburb
      </label>

      <input
        name="suburb"
        value={formData.suburb}
        onChange={handleChange}
        className="w-full rounded-2xl border border-white/10 bg-black px-5 py-4 text-white outline-none focus:border-blue-500"
      />
    </div>

    <div>
      <label className="mb-2 block text-sm font-medium text-zinc-400">
        Postcode
      </label>

      <input
        name="postcode"
        value={formData.postcode}
        onChange={handleChange}
        className="w-full rounded-2xl border border-white/10 bg-black px-5 py-4 text-white outline-none focus:border-blue-500"
      />
    </div>

    <div>
      <label className="mb-2 block text-sm font-medium text-zinc-400">
        State
      </label>

      <select
        name="state"
        value={formData.state}
        onChange={handleChange}
        className="w-full rounded-2xl border border-white/10 bg-black px-5 py-4 text-white outline-none focus:border-blue-500"
      >
        <option value="">Select State</option>
        <option value="WYNDHAM_VALE">Wyndham Vale</option>
        <option value="WERRIBEE">Werribee</option>
        <option value="HOPPERS_CROSSING">Hoppers Crossing</option>
        <option value="TARNEIT">Tarneit</option>
        <option value="POINT_COOK">Point Cook</option>
        <option value="EYNESBURY">Eynesbury</option>
      </select>
    </div>

  </div>

</div>

{/* Issue Description */}

<div className="mt-8 rounded-3xl border border-white/10 bg-[#111111] p-6">

  <h3 className="text-2xl font-bold text-white">
    Issue Description
  </h3>

  <textarea
    rows={6}
    name="issueDescription"
    value={formData.issueDescription}
    onChange={handleChange}
    className="
      mt-6
      w-full
      rounded-2xl
      border
      border-white/10
      bg-black
      px-5
      py-4
      text-white
      outline-none
      resize-none
      focus:border-blue-500
    "
  />

</div>

{/* Footer */}

<div className="mt-10 flex flex-col-reverse gap-4 border-t border-white/10 pt-8 md:flex-row md:justify-end">

  <button
    type="button"
    onClick={onClose}
    className="
      rounded-2xl
      border
      border-white/10
      px-8
      py-4
      font-semibold
      text-white
      transition
      hover:bg-white/5
    "
  >
    Cancel
  </button>

  <button
  onClick={handleSave}
    type="button"
    disabled={saving}
    className="
      flex
      items-center
      justify-center
      gap-2
      rounded-2xl
      bg-blue-600
      px-8
      py-4
      font-semibold
      text-white
      transition
      hover:bg-blue-500
      disabled:cursor-not-allowed
      disabled:opacity-60
    "
  >
    <Save size={18} />

    {saving ? "Saving..." : "Save Changes"}
  </button>

</div>


        </div>
        </div>
      
    </div>
  );
}