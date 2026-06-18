"use client";

import { useState } from "react";

export default function LocationStep({
formData,
setFormData,
nextStep,
prevStep,
reviewBooking,
errors
}) {
const [discussOnCall, setDiscussOnCall] =
useState(false);

const availabilityOptions = [
"ASAP",
"Today",
"Tomorrow",
"This Week",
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
        className="bg-black w-full rounded-2xl border border-white/10 bg-[#111827] px-4 py-4 outline-none focus:border-blue-500"
      >
       <option value="">
  Select State / Territory
</option>

<option value="VIC">
  Victoria (VIC)
</option>

<option value="NSW">
  New South Wales (NSW)
</option>

<option value="QLD">
  Queensland (QLD)
</option>

<option value="SA">
  South Australia (SA)
</option>

<option value="WA">
  Western Australia (WA)
</option>

<option value="TAS">
  Tasmania (TAS)
</option>

<option value="NT">
  Northern Territory (NT)
</option>

<option value="ACT">
  Australian Capital Territory (ACT)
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
        min={
          new Date()
            .toISOString()
            .split("T")[0]
        }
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
          Select Time Window
        </option>

        <option value="8AM - 12PM">
          Morning (8AM - 12PM)
        </option>

        <option value="12PM - 5PM">
          Afternoon (12PM - 5PM)
        </option>

        <option value="5PM - 8PM">
          Evening (5PM - 8PM)
        </option>
      </select>
      {errors?.preferredTime && (
  <p className="mt-2 text-sm font-medium text-red-400">
    {errors.preferredTime}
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
  className="rounded-2xl bg-blue-600 px-8 py-3 font-semibold hover:bg-blue-500"
>
  Review Booking
</button>



  </div>

</div>


);
}
