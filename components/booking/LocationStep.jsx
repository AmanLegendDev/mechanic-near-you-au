"use client";

import { useEffect, useMemo } from "react";
import { DayPicker } from "react-day-picker";
import { format } from "date-fns";
import { serviceAreas } from "@/data/serviceAreas";
import { getMelbourneTomorrow } from "@/app/lib/timezone";

export default function LocationStep({
  formData,
  setFormData,
  nextStep,
  prevStep,
  reviewBooking,
  errors,
  blockedDates = [],
  blockedTimeSlots = [],
  bookedSlots = [],
}) {
  /*
   * Kept for compatibility with the existing BookingForm.
   * Location booking currently requires an address.
   */
  const discussOnCall = formData.locationOnCall || false;

  /*
   * Melbourne tomorrow is the first selectable booking date.
   */
  const tomorrow = useMemo(
    () => new Date(getMelbourneTomorrow()),
    []
  );

  /*
   * Convert API blocked dates into Date objects
   * required by react-day-picker.
   */
  const blockedDays = useMemo(() => {
    return blockedDates
      .map((item) => {
        const dateOnly = item?.date?.split("T")[0];

        if (!dateOnly) return null;

        const [year, month, day] = dateOnly
          .split("-")
          .map(Number);

        if (!year || !month || !day) return null;

        return new Date(year, month - 1, day);
      })
      .filter(Boolean);
  }, [blockedDates]);

  /*
   * Current selected date is blocked.
   */
  const isBlockedDate = blockedDates.some(
    (item) =>
      item?.date?.split("T")[0] ===
      formData.preferredDate
  );

  /*
   * Current selected time is already booked.
   */
  const isBookedSlot = bookedSlots.some(
    (booking) =>
      booking.preferredDate ===
        formData.preferredDate &&
      booking.preferredTime ===
        formData.preferredTime
  );

  /*
   * Current selected time was blocked by admin.
   */
  const isAdminBlockedSlot = blockedTimeSlots.some(
    (item) =>
      item.date === formData.preferredDate &&
      item.slot === formData.preferredTime
  );

  /*
   * Available appointment slots.
   */
  const timeSlots = [
    "8:00 AM - 10:00 AM",
    "10:00 AM - 12:00 PM",
    "12:00 PM - 2:00 PM",
    "2:00 PM - 4:00 PM",
    "4:00 PM - 6:00 PM",
  ];

  /*
   * If a previously selected slot becomes unavailable,
   * clear it automatically.
   */
  useEffect(() => {
    if (
      !formData.preferredDate ||
      !formData.preferredTime
    ) {
      return;
    }

    const slotUnavailable =
      bookedSlots.some(
        (booking) =>
          booking.preferredDate ===
            formData.preferredDate &&
          booking.preferredTime ===
            formData.preferredTime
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
    setFormData,
  ]);

  /*
   * Change address.
   */
  const handleAddressChange = (e) => {
    setFormData({
      ...formData,
      locationOnCall: false,
      address: e.target.value,
    });
  };

  /*
   * Change suburb.
   */
  const handleSuburbChange = (e) => {
    setFormData({
      ...formData,
      suburb: e.target.value,
    });
  };

  /*
   * Change postcode.
   */
  const handlePostcodeChange = (e) => {
    setFormData({
      ...formData,
      postcode: e.target.value,
    });
  };

  /*
   * Change service area.
   */
  const handleStateChange = (e) => {
    setFormData({
      ...formData,
      state: e.target.value,
    });
  };

  /*
   * Change appointment date.
   *
   * Selecting a new date also clears the previously
   * selected time so an old slot cannot accidentally remain.
   */
  const handleDateChange = (date) => {
    if (!date) return;

    const selectedDate = format(
      date,
      "yyyy-MM-dd"
    );

    setFormData({
      ...formData,
      preferredDate: selectedDate,
      preferredTime: "",
    });
  };

  /*
   * Change appointment time.
   */
  const handleTimeChange = (e) => {
    setFormData({
      ...formData,
      preferredTime: e.target.value,
    });
  };

  /*
   * Determine whether a particular slot is booked.
   */
  const isSlotBooked = (slot) => {
    return bookedSlots.some(
      (booking) =>
        booking.preferredDate ===
          formData.preferredDate &&
        booking.preferredTime === slot
    );
  };

  /*
   * Determine whether a particular slot
   * has been blocked by admin.
   */
  const isSlotAdminBlocked = (slot) => {
    return blockedTimeSlots.some(
      (item) =>
        item.date === formData.preferredDate &&
        item.slot === slot
    );
  };

  /*
   * Disabled state for Review Booking button.
   *
   * We preserve the existing behavior:
   * button becomes unavailable when the currently
   * selected date/slot is blocked or booked.
   */
  const bookingUnavailable =
    isBlockedDate ||
    isBookedSlot ||
    isAdminBlockedSlot;

  return (
    <div className="space-y-8">
      {/* Header */}
      <header>
        <div className="mb-4 inline-flex items-center rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">
          Service Location
        </div>

        <h2 className="text-3xl font-bold text-white">
          Where Should We Come?
        </h2>

        <p className="mt-3 max-w-xl text-slate-400">
          Tell us where the vehicle is located and
          choose your preferred appointment time.
        </p>
      </header>

      {/* Location Details */}
      {!discussOnCall && (
        <section className="rounded-[28px] border border-white/10 bg-white/[0.02] p-6 md:p-8">
          <h3 className="mb-6 text-lg font-semibold text-white">
            Vehicle Location
          </h3>

          <div className="space-y-5">
            {/* Address */}
            <div>
              <label
                htmlFor="booking-address"
                className="mb-2 block text-sm font-medium text-slate-200"
              >
                Address
              </label>

              <input
                id="booking-address"
                type="text"
                autoComplete="street-address"
                placeholder="Enter vehicle address"
                value={formData.address}
                onChange={handleAddressChange}
                aria-invalid={Boolean(
                  errors?.address
                )}
                aria-describedby={
                  errors?.address
                    ? "booking-address-error"
                    : undefined
                }
                className={`w-full rounded-2xl border bg-[#111827] px-5 py-4 text-white placeholder:text-slate-500 outline-none transition-all duration-300 ${
                  errors?.address
                    ? "border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
                    : "border-white/10 hover:border-blue-500/30 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30"
                }`}
              />

              {errors?.address && (
                <p
                  id="booking-address-error"
                  className="mt-2 text-sm font-medium text-red-400"
                >
                  {errors.address}
                </p>
              )}
            </div>

            {/* Suburb + Postcode */}
            <div className="grid gap-5 md:grid-cols-2">
              {/* Suburb */}
              <div>
                <label
                  htmlFor="booking-suburb"
                  className="mb-2 block text-sm font-medium text-slate-200"
                >
                  Suburb
                </label>

                <input
                  id="booking-suburb"
                  type="text"
                  autoComplete="address-level2"
                  placeholder="e.g. Werribee"
                  value={formData.suburb}
                  onChange={handleSuburbChange}
                  aria-invalid={Boolean(
                    errors?.suburb
                  )}
                  aria-describedby={
                    errors?.suburb
                      ? "booking-suburb-error"
                      : undefined
                  }
                  className={`w-full rounded-2xl border bg-[#111827] px-5 py-4 text-white placeholder:text-slate-500 outline-none transition-all duration-300 ${
                    errors?.suburb
                      ? "border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
                      : "border-white/10 hover:border-blue-500/30 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30"
                  }`}
                />

                {errors?.suburb && (
                  <p
                    id="booking-suburb-error"
                    className="mt-2 text-sm font-medium text-red-400"
                  >
                    {errors.suburb}
                  </p>
                )}
              </div>

              {/* Postcode */}
              <div>
                <label
                  htmlFor="booking-postcode"
                  className="mb-2 block text-sm font-medium text-slate-200"
                >
                  Postcode
                </label>

                <input
                  id="booking-postcode"
                  type="text"
                  inputMode="numeric"
                  autoComplete="postal-code"
                  placeholder="e.g. 3030"
                  value={formData.postcode}
                  onChange={handlePostcodeChange}
                  aria-invalid={Boolean(
                    errors?.postcode
                  )}
                  aria-describedby={
                    errors?.postcode
                      ? "booking-postcode-error"
                      : undefined
                  }
                  className={`w-full rounded-2xl border bg-[#111827] px-5 py-4 text-white placeholder:text-slate-500 outline-none transition-all duration-300 ${
                    errors?.postcode
                      ? "border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
                      : "border-white/10 hover:border-blue-500/30 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30"
                  }`}
                />

                {errors?.postcode && (
                  <p
                    id="booking-postcode-error"
                    className="mt-2 text-sm font-medium text-red-400"
                  >
                    {errors.postcode}
                  </p>
                )}
              </div>
            </div>

            {/* Service Area */}
            <div>
              <label
                htmlFor="booking-service-area"
                className="mb-2 block text-sm font-medium text-slate-200"
              >
                Service Area
              </label>

              <select
                id="booking-service-area"
                value={formData.state}
                onChange={handleStateChange}
                aria-invalid={Boolean(
                  errors?.state
                )}
                aria-describedby={
                  errors?.state
                    ? "booking-service-area-error"
                    : undefined
                }
                className={`w-full appearance-none rounded-2xl border bg-[#050816] px-5 py-4 text-white outline-none transition-all duration-300 ${
                  errors?.state
                    ? "border-red-500 focus:border-red-500"
                    : "border-white/10 hover:border-blue-500/40 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30"
                }`}
              >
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
                <p
                  id="booking-service-area-error"
                  className="mt-2 text-sm font-medium text-red-400"
                >
                  {errors.state}
                </p>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Appointment Availability */}
      <section className="rounded-[28px] border border-white/10 bg-white/[0.03] p-6 md:p-8">
        <div className="mb-6">
          <div className="mb-2 inline-flex items-center rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-cyan-300">
            Availability
          </div>

          <h3 className="text-xl font-semibold text-white">
            Preferred Appointment Time
          </h3>

          <p className="mt-2 text-sm text-slate-400">
            Select a date and an available time slot.
          </p>
        </div>

        <div className="grid min-w-0 grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Calendar */}
          <div className="min-w-0">
            <label className="mb-3 block text-sm font-medium text-slate-300">
              Preferred Date
            </label>

            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#111827] p-2">
              <DayPicker
                mode="single"
                className="booking-calendar"
                selected={
                  formData.preferredDate
                    ? new Date(
                        `${formData.preferredDate}T00:00:00`
                      )
                    : undefined
                }
                onSelect={handleDateChange}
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

            {isBlockedDate && (
              <p className="mt-2 text-sm font-medium text-red-400">
                This date is unavailable. Please select
                another date.
              </p>
            )}

            {errors?.preferredDate && (
              <p className="mt-2 text-sm font-medium text-red-400">
                {errors.preferredDate}
              </p>
            )}
          </div>

          {/* Time Slots */}
          <div className="min-w-0">
            <label
              htmlFor="booking-time"
              className="mb-3 block text-sm font-medium text-slate-300"
            >
              Preferred Time
            </label>

            <select
              id="booking-time"
              value={formData.preferredTime}
              onChange={handleTimeChange}
              aria-invalid={Boolean(
                errors?.preferredTime
              )}
              aria-describedby={
                errors?.preferredTime
                  ? "booking-time-error"
                  : undefined
              }
              className={`w-full appearance-none rounded-2xl border bg-[#050816] px-5 py-4 text-white outline-none transition-all duration-300 ${
                errors?.preferredTime
                  ? "border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
                  : "border-white/10 hover:border-blue-500/40 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30"
              }`}
            >
              <option value="">
                Select Time Slot
              </option>

              {timeSlots.map((slot) => {
                const booked = isSlotBooked(slot);
                const adminBlocked =
                  isSlotAdminBlocked(slot);

                return (
                  <option
                    key={slot}
                    value={slot}
                    disabled={
                      booked || adminBlocked
                    }
                  >
                    {slot}
                    {adminBlocked
                      ? " (Blocked by Admin)"
                      : booked
                      ? " (Booked)"
                      : ""}
                  </option>
                );
              })}
            </select>

            {/* Admin blocked slots */}
            {formData.preferredDate &&
              blockedTimeSlots
                .filter(
                  (item) =>
                    item.date ===
                    formData.preferredDate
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
              <p
                id="booking-time-error"
                className="mt-2 text-sm font-medium text-red-400"
              >
                {errors.preferredTime}
              </p>
            )}

            {isBookedSlot && (
              <p className="mt-2 text-sm font-medium text-red-400">
                This time slot is already booked. Please
                choose another available time.
              </p>
            )}

            {isAdminBlockedSlot && (
              <p className="mt-2 text-sm font-medium text-yellow-400">
                This time slot has been blocked by the
                administrator. Please choose another
                available time.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Actions */}
      <div className="flex items-center justify-between pt-2">
        <button
          type="button"
          onClick={prevStep}
          className="rounded-2xl border border-white/10 px-6 py-3 font-medium text-slate-300 transition-all duration-300 hover:border-white/20 hover:bg-white/[0.03] focus:outline-none focus:ring-2 focus:ring-white/20"
        >
          ← Back
        </button>

        <button
          type="button"
          onClick={nextStep}
          disabled={bookingUnavailable}
          className={`rounded-2xl px-8 py-3 font-semibold text-white transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-400/50 ${
            bookingUnavailable
              ? "cursor-not-allowed bg-zinc-700 opacity-50"
              : "bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(59,130,246,0.2)]"
          }`}
        >
          {isBlockedDate
            ? "Date Unavailable"
            : isAdminBlockedSlot
            ? "Blocked by Admin"
            : isBookedSlot
            ? "Time Slot Unavailable"
            : "Review Booking →"}
        </button>
      </div>
    </div>
  );
}