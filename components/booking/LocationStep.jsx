"use client";
import { DayPicker } from "react-day-picker";
import { format } from "date-fns";
import { serviceAreas } from "@/data/serviceAreas";
import { useState,useEffect } from "react";
import {
  getMelbourneTomorrow
} from "@/app/lib/timezone";
export default function LocationStep({
   formData,
  setFormData,
  nextStep,
  prevStep,
  reviewBooking,
  errors,
  blockedDates,
  blockedTimeSlots,
  bookedSlots,
}) {
const [discussOnCall, setDiscussOnCall] =
useState(
  formData.locationOnCall || false
);


const tomorrow = new Date(getMelbourneTomorrow());

const blockedDays = blockedDates.map((item) => {
  const [year, month, day] = item.date
    .split("T")[0]
    .split("-");

  return new Date(
    Number(year),
    Number(month) - 1,
    Number(day)
  );
});

const isBlockedDate =
  blockedDates.some(
    (item) =>
      item.date.split("T")[0] ===
      formData.preferredDate
  );

  const isBookedSlot =
  bookedSlots.some(
    (booking) =>
      booking.preferredDate === formData.preferredDate &&
      booking.preferredTime === formData.preferredTime
  );

  const isAdminBlockedSlot =
  blockedTimeSlots.some(
    (item) =>
      item.date === formData.preferredDate &&
      item.slot === formData.preferredTime
  );


  useEffect(() => {
  if (!formData.preferredDate || !formData.preferredTime) {
    return;
  }
const slotUnavailable =
  bookedSlots.some(
    (booking) =>
      booking.preferredDate === formData.preferredDate &&
      booking.preferredTime === formData.preferredTime
  ) ||
  blockedTimeSlots.some(
    (item) =>
      item.date === formData.preferredDate &&
      item.slot === formData.preferredTime
  );

if (slotUnavailable) {
  setFormData((prev) => ({
    ...prev,
    preferredTime: "",
  }));
}
}, [
  formData.preferredDate,
  formData.preferredTime,
  bookedSlots,
  blockedTimeSlots,
]);



const timeSlots = [
  "8:00 AM - 10:00 AM",
  "10:00 AM - 12:00 PM",
  "12:00 PM - 2:00 PM",
  "2:00 PM - 4:00 PM",
  "4:00 PM - 6:00 PM",
  
];

return ( <div className="space-y-8">

  <div>
    <h2 className="text-2xl font-bold">
      Where Should We Come?
    </h2>

    <p className="mt-2 text-slate-400">
      Tell us where the vehicle is located.
    </p>
  </div>

  {/* Discuss On Call */}



  {!discussOnCall && (
    <>
      <input
        type="text"
        placeholder="Address"
        value={formData.address}
        onChange={(e) =>
          setFormData({
            ...formData,
            locationOnCall: false,
            address:
              e.target.value,
          })
        }
className={`w-full rounded-2xl border bg-[#111827] px-4 py-4 outline-none
${
  errors?.address
    ? "border-red-500"
    : "border-white/10 focus:border-blue-500"
}`}      />

      {errors?.address && (
  <p className="mt-2 text-sm font-medium text-red-400">
    {errors.address}
  </p>
)}

      <div className="grid gap-4 md:grid-cols-2">
  <div>
  <input
    type="text"
    placeholder="Suburb"
    value={formData.suburb}
    onChange={(e) =>
      setFormData({
        ...formData,
        suburb: e.target.value,
      })
    }
    className={`w-full rounded-2xl border bg-[#111827] px-4 py-4 outline-none
${
  errors?.suburb
    ? "border-red-500"
    : "border-white/10 focus:border-blue-500"
}`}
  />

  {errors?.suburb && (
    <p className="mt-2 text-sm font-medium text-red-400">
      {errors.suburb}
    </p>
  )}
</div>

<div>
  <input
    type="text"
    placeholder="Postcode"
    value={formData.postcode}
    onChange={(e) =>
      setFormData({
        ...formData,
        postcode: e.target.value,
      })
    }
    className={`w-full rounded-2xl border bg-[#111827] px-4 py-4 outline-none
${
  errors?.postcode
    ? "border-red-500"
    : "border-white/10 focus:border-blue-500"
}`}
  />

  {errors?.postcode && (
    <p className="mt-2 text-sm font-medium text-red-400">
      {errors.postcode}
    </p>
  )}
</div>
      </div>

      <select
        value={formData.state}
        onChange={(e) =>
          setFormData({
            ...formData,
            state:
              e.target.value,
          })
        }
className={`bg-black w-full rounded-2xl border px-4 py-4 outline-none
${
  errors?.state
    ? "border-red-500"
    : "border-white/10 focus:border-blue-500"
}`}      >
       <option value="">
  Select Service Area
</option>

{serviceAreas.map((area) => (
  <option
    key={area.slug}
    value={area.value}
  >
    {area.name}
  </option>
))} 


      </select>
      {errors?.state && (
  <p className="mt-2 text-sm font-medium text-red-400">
    {errors.state}
  </p>
)}
    </>
  )}


  {/* Availability */}

 <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">

  <h3 className="mb-5 text-lg font-semibold text-white">
    Preferred Appointment Time
  </h3>

<div className="grid grid-cols-1 gap-5 md:grid-cols-2 min-w-0">

    {/* Date */}

    <div className="min-w-0">
      <label className="mb-3 block text-sm font-medium text-slate-300">
        Preferred Date
      </label>
<div className="rounded-2xl border border-white/10 bg-[#111827] p-2">
  
  <DayPicker
      mode="single"
  className="booking-calendar"
  selected={
    formData.preferredDate
      ? new Date(`${formData.preferredDate}T00:00:00`)
      : undefined
  }
  onSelect={(date) => {
    if (!date) return;

    setFormData({
      ...formData,
      preferredDate: format(date, "yyyy-MM-dd"),
    });
  }}
  disabled={[
    {
      before: tomorrow,
    },
    ...blockedDays,
  ]}
  modifiers={{
    blocked: blockedDays,
  }}
  modifiersClassNames={{
    blocked: "blocked-day",
  }}
/>
</div>


      {
  isBlockedDate && (
    <p
      className="
        mt-2
        text-sm
        font-medium
        text-red-400
      "
    >
      This date is unavailable.
      Please select another date.
    </p>
  )
}
      {errors?.preferredDate && (
  <p className="mt-2 text-sm font-medium text-red-400">
    {errors.preferredDate}
  </p>
)}
    </div>

    {/* Time */}

    <div>
      <label className="mb-3 block text-sm font-medium text-slate-300">
        Preferred Time
      </label>

      <select
        value={formData.preferredTime}
        onChange={(e) =>
          setFormData({
            ...formData,
            preferredTime:
              e.target.value,
          })
        }
         className={`w-full appearance-none rounded-2xl border bg-black px-5 py-4 text-white outline-none
  ${
    errors?.preferredTime
      ? "border-red-500"
      : "border-white/10 focus:border-blue-500"
  }`}
      >
       <option value="">
  Select Time Slot
</option>

{timeSlots.map((slot) => (
  <option
    key={slot}
    value={slot}
   disabled={
  bookedSlots.some(
    (booking) =>
      booking.preferredDate === formData.preferredDate &&
      booking.preferredTime === slot
  ) ||
  blockedTimeSlots.some(
    (item) =>
      item.date === formData.preferredDate &&
      item.slot === slot
  )
}
  >
  {slot}
{
  blockedTimeSlots.some(
    (item) =>
      item.date === formData.preferredDate &&
      item.slot === slot
  )
    ? " (Blocked by Admin)"
    : bookedSlots.some(
        (booking) =>
          booking.preferredDate === formData.preferredDate &&
          booking.preferredTime === slot
      )
    ? " (Booked)"
    : ""
}
  </option>
))}
      </select>
      {formData.preferredDate &&
  blockedTimeSlots
    .filter(
      (item) => item.date === formData.preferredDate
    )
    .map((item) => (
      <p
        key={item._id}
        className="mt-2 text-sm text-yellow-400"
      >
        • {item.slot} — Blocked by Admin
      </p>
    ))}
      {errors?.preferredTime && (
  <p className="mt-2 text-sm font-medium text-red-400">
    {errors.preferredTime}
  </p>
)}

{isBookedSlot && (
  <p className="mt-2 text-sm font-medium text-red-400">
    This time slot is already booked. Please choose another available time.
  </p>
)}

{isAdminBlockedSlot && (
  <p className="mt-2 text-sm font-medium text-yellow-400">
    This time slot has been blocked by the administrator.
    Please choose another available time.
  </p>
)}
    </div>

  </div>

</div>

  {/* Buttons */}

  <div className="flex items-center justify-between">

    <button
      onClick={prevStep}
      className="rounded-2xl border border-white/10 px-6 py-3 text-slate-300"
    >
      Back
    </button>

  
<button
  onClick={nextStep}
 disabled={
  isBlockedDate ||
  isBookedSlot ||
  isAdminBlockedSlot
}
  className={`
    rounded-2xl
    px-8
    py-3
    font-semibold
    text-white
    transition-all

${
  isBlockedDate ||
isBookedSlot ||
isAdminBlockedSlot
    ? `
      cursor-not-allowed
      bg-zinc-700
      opacity-50
    `
    : `
      bg-blue-600
      hover:bg-blue-500
    `
}
  `}
>
  {isBlockedDate
  ? "Date Unavailable"
  : isAdminBlockedSlot
  ? "Blocked by Admin"
  : isBookedSlot
  ? "Time Slot Unavailable"
  : "Review Booking"}
</button>



  </div>

</div>


);
}
