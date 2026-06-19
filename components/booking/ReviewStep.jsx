

export default function ReviewStep({
  formData = {},
  prevStep,
  submitBooking,
  loading,
}) {
  const cardStyles = `
    rounded-[32px]
    border
    border-white/10
    bg-gradient-to-b
    from-white/[0.05]
    to-white/[0.02]
    p-6
    md:p-7
    backdrop-blur-xl
    transition-all
    duration-300
  `;

  

  return (
    <div className="relative space-y-8 md:space-y-10 p-4 pt-28 lg:pt-36">

      {/* Glow */}
      <div className="pointer-events-none absolute -left-20 top-0 h-72 w-72 rounded-full bg-blue-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-cyan-500/10 blur-[120px]" />

      {/* Header */}

      <div className="relative">

        <div className="inline-flex rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">
          Final Review
        </div>

        <h2 className="mt-5 text-3xl font-bold text-white md:text-5xl">
          Review Your Booking
        </h2>

        <p className="mt-4 max-w-2xl leading-relaxed text-slate-400">
          Please review your booking details before submitting
          your service request.
        </p>

      </div>

      {/* Cards */}

      <div className="grid gap-6 lg:grid-cols-2">

        {/* Vehicle */}

        <div className={cardStyles}>
          <h3 className="mb-6 text-lg font-semibold text-blue-400">
            Vehicle Information
          </h3>

          <div className="space-y-5">

            <Info
              label="Make & Model"
              value={`${formData.vehicleMake || "-"} ${
                formData.vehicleModel || ""
              }`}
            />

            <Info
              label="Year"
              value={formData.vehicleYear}
            />

            <Info
  label="Registration Number"
  value={
    formData.registrationNumber ||
    "Not Provided"
  }
/>

            <Info
              label="Fuel Type"
              value={formData.fuelType}
            />

            <Info
              label="Transmission"
              value={formData.transmission}
            />

          </div>
        </div>

        {/* Contact */}

        <div className={cardStyles}>
          <h3 className="mb-6 text-lg font-semibold text-blue-400">
            Contact Details
          </h3>

          <div className="space-y-5">

            <Info
              label="Full Name"
              value={formData.customerName}
            />

            <Info
              label="Phone Number"
              value={formData.phone}
            />

            <Info
              label="Email Address"
              value={
                formData.email || "Not Provided"
              }
            />

          </div>
        </div>

        {/* Service */}

        <div className={cardStyles}>
          <h3 className="mb-6 text-lg font-semibold text-blue-400">
            Service Details
          </h3>

          <div className="space-y-5">

            <Info
              label="Selected Service"
              value={
                formData.serviceName ||
                "Not Selected"
              }
            />

            <Info
              label="Issue Description"
              value={
                formData.issueDescription ||
                "No details provided"
              }
            />

          </div>
        </div>

        {/* Schedule */}

        <div className={cardStyles}>
          <h3 className="mb-6 text-lg font-semibold text-blue-400">
            Appointment Preference
          </h3>

          <div className="space-y-5">

            <Info
              label="Preferred Date"
              value={
                formData.preferredDate || "-"
              }
            />

            <Info
              label="Preferred Time"
              value={
                formData.preferredTime || "-"
              }
            />

          </div>
        </div>

      </div>

      {/* Location */}

      <div className={cardStyles}>

        <h3 className="mb-6 text-lg font-semibold text-blue-400">
          Service Location
        </h3>

        {!formData.locationOnCall ? (
          <div className="grid gap-6 md:grid-cols-3">

            <Info
              label="Address"
              value={formData.address}
            />

            {formData.suburb && (
              <Info
                label="Suburb"
                value={formData.suburb}
              />
            )}

            {formData.state && (
              <Info
                label="State"
                value={formData.state}
              />
            )}

          </div>
        ) : (
          <div className="rounded-2xl border border-blue-500/20 bg-blue-500/10 p-5">
  <p className="font-medium text-white">
    Discuss Location On Call
  </p>

  <p className="mt-2 text-sm text-slate-400">
    Our team will contact you and confirm
    the exact service location.
  </p>
</div>
        )}

      </div>

      {/* Notice */}

      <div className="rounded-[32px] border border-blue-500/20 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 p-6 md:p-7">

        <p className="leading-relaxed text-slate-300">
          After submitting your request, our
          team will review the information and
          contact you to confirm your booking,
          schedule and service requirements.
        </p>

      </div>

      {/* Buttons */}

      <div className="flex flex-col-reverse gap-4 sm:flex-row sm:justify-between">

        <button
          onClick={prevStep}
          className="
            rounded-2xl
            border
            border-white/10
            px-7
            py-4
            text-slate-300
            transition-all
            hover:border-white/20
            hover:bg-white/5
          "
        >
          ← Back
        </button>

        <button
          onClick={submitBooking}
          disabled={loading}
          className="
            group
            relative
            overflow-hidden
            rounded-2xl
            bg-gradient-to-r
            from-sky-500
            via-blue-600
            to-indigo-600
            px-10
            py-4
            font-semibold
            text-white
            transition-all
            duration-300
            hover:-translate-y-1
            hover:shadow-[0_15px_40px_rgba(59,130,246,0.45)]
            disabled:opacity-50
          "
        >
          <span className="relative z-10">
            {loading
              ? "Submitting..."
              : "Submit Booking"}
          </span>

          <div className="absolute inset-0 translate-x-[-100%] bg-white/20 transition-transform duration-700 group-hover:translate-x-[100%]" />
        </button>

      </div>

    </div>
  );
}

function Info({
  label,
  value,
}) {
  return (
    <div>
      <span className="text-xs uppercase tracking-[0.15em] text-slate-500">
        {label}
      </span>

      <p className="mt-2 break-words text-white">
        {value || "-"}
      </p>
    </div>
  );
}