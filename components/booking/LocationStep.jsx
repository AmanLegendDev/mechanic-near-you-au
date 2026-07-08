"use client";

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
  bookedSlots,
}) {
const [discussOnCall, setDiscussOnCall] =
useState(
  formData.locationOnCall || false
);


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


  useEffect(() => {
  if (!formData.preferredDate || !formData.preferredTime) {
    return;
  }

  const slotBooked = bookedSlots.some(
    (booking) =>
      booking.preferredDate === formData.preferredDate &&
      booking.preferredTime === formData.preferredTime
  );

  if (slotBooked) {
    setFormData((prev) => ({
      ...prev,
      preferredTime: "",
    }));
  }
}, [
  formData.preferredDate,
  formData.preferredTime,
  bookedSlots,
]);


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

  <button
    type="button"
   onClick={() => {
  const newValue = !discussOnCall;

  setDiscussOnCall(newValue);

  setFormData({
    ...formData,
    locationOnCall: newValue,
  });
}}
    className={`w-full rounded-2xl border p-4 text-left transition
    ${
      discussOnCall
        ? "border-blue-500 bg-blue-500/10"
        : "border-white/10 bg-white/5"
    }`}
  >
    <div className="font-medium">
      Discuss Location On Call
    </div>

    <p className="mt-1 text-sm text-slate-400">
      Our team will contact you after
      booking confirmation.
    </p>
  </button>

  {!discussOnCall && (
    <>
      <input
        type="text"
        placeholder="Address (Optional)"
        value={formData.address}
        onChange={(e) =>
          setFormData({
            ...formData,
            locationOnCall: false,
            address:
              e.target.value,
          })
        }
        className="w-full rounded-2xl border border-white/10 bg-[#111827] px-4 py-4 outline-none focus:border-blue-500"
      />

      <div className="grid gap-4 md:grid-cols-2">
        <input
          type="text"
          placeholder="Suburb"
          value={formData.suburb}
          onChange={(e) =>
            setFormData({
              ...formData,
              suburb:
                e.target.value,
            })
          }
          className="rounded-2xl border border-white/10 bg-[#111827] px-4 py-4 outline-none focus:border-blue-500"
        />

        <input
          type="text"
          placeholder="Postcode"
          value={formData.postcode}
          onChange={(e) =>
            setFormData({
              ...formData,
              postcode:
                e.target.value,
            })
          }
          className="rounded-2xl border border-white/10 bg-[#111827] px-4 py-4 outline-none focus:border-blue-500"
        />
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
        className="bg-black w-full rounded-2xl border border-white/10 px-4 py-4 outline-none focus:border-blue-500"
      >
       <option value="">
  Select State / Territory
</option>

<option value="WYNDHAM_VALE">
  Wyndham Vale
</option>

<option value="WERRIBEE">
  Werribee
</option>

<option value="HOPPERS_CROSSING">
  Hoppers Crossing
</option>

<option value="TARNEIT">
  Tarneit
</option>

<option value="POINT_COOK">
  Point Cook
</option>

<option value="EYNESBURY">
  Eynesbury
</option>
      </select>
    </>
  )}


  {/* Availability */}

 <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">

  <h3 className="mb-5 text-lg font-semibold text-white">
    Preferred Appointment Time
  </h3>

  <div className="grid gap-5 md:grid-cols-2">

    {/* Date */}

    <div>
      <label className="mb-3 block text-sm font-medium text-slate-300">
        Preferred Date
      </label>

      <input
        type="date"
        value={formData.preferredDate}
      min={getMelbourneTomorrow()}
        onChange={(e) =>
          setFormData({
            ...formData,
            preferredDate:
              e.target.value,
          })
        }
         className={`w-full rounded-2xl border bg-[#111827] px-5 py-4 text-white outline-none
  ${
    errors?.preferredDate
      ? "border-red-500"
      : "border-white/10 focus:border-blue-500"
  }`}
      />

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




<option
  value="8:00 AM - 10:00 AM"
  disabled={bookedSlots.some(
    (booking) =>
      booking.preferredDate === formData.preferredDate &&
      booking.preferredTime ===
        "8:00 AM - 10:00 AM"
  )}
>
  8:00 AM - 10:00 AM
  {bookedSlots.some(
    (booking) =>
      booking.preferredDate === formData.preferredDate &&
      booking.preferredTime ===
        "8:00 AM - 10:00 AM"
  )
    ? " (Booked)"
    : ""}
</option>



<option
  value="10:00 AM - 12:00 PM"
  disabled={bookedSlots.some(
    (booking) =>
      booking.preferredDate === formData.preferredDate &&
      booking.preferredTime ===
        "10:00 AM - 12:00 PM"
  )}
>
  10:00 AM - 12:00 PM
  {bookedSlots.some(
    (booking) =>
      booking.preferredDate === formData.preferredDate &&
      booking.preferredTime ===
        "10:00 AM - 12:00 PM"
  )
    ? " (Booked)"
    : ""}
</option>



<option
  value="12:00 PM - 2:00 PM"
  disabled={bookedSlots.some(
    (booking) =>
      booking.preferredDate === formData.preferredDate &&
      booking.preferredTime ===
        "12:00 PM - 2:00 PM"
  )}
>
  12:00 PM - 2:00 PM
  {bookedSlots.some(
    (booking) =>
      booking.preferredDate === formData.preferredDate &&
      booking.preferredTime ===
        "12:00 PM - 2:00 PM"
  )
    ? " (Booked)"
    : ""}
</option>

<option
  value="2:00 PM - 4:00 PM"
  disabled={bookedSlots.some(
    (booking) =>
      booking.preferredDate === formData.preferredDate &&
      booking.preferredTime ===
        "2:00 PM - 4:00 PM"
  )}
>
  2:00 PM - 4:00 PM
  {bookedSlots.some(
    (booking) =>
      booking.preferredDate === formData.preferredDate &&
      booking.preferredTime ===
        "2:00 PM - 4:00 PM"
  )
    ? " (Booked)"
    : ""}
</option>

<option
  value="4:00 PM - 6:00 PM"
  disabled={bookedSlots.some(
    (booking) =>
      booking.preferredDate === formData.preferredDate &&
      booking.preferredTime ===
        "4:00 PM - 6:00 PM"
  )}
>
4:00 PM - 6:00 PM
  {bookedSlots.some(
    (booking) =>
      booking.preferredDate === formData.preferredDate &&
      booking.preferredTime ===
        "4:00 PM - 6:00 PM"
  )
    ? " (Booked)"
    : ""}
</option>
      </select>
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
  isBookedSlot
}
  className={`
    rounded-2xl
    px-8
    py-3
    font-semibold
    text-white
    transition-all

${
  isBlockedDate || isBookedSlot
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
  : isBookedSlot
  ? "Time Slot Unavailable"
  : "Review Booking"}
</button>



  </div>

</div>


);
}
