export default function VehicleStep({
  formData,
  setFormData,
  nextStep,
  prevStep,
  errors,
}) {
  const inputStyles =
    "w-full rounded-2xl border border-white/10 bg-[#111827] px-5 py-4 text-white placeholder:text-slate-400 outline-none transition-all duration-300 hover:border-blue-500/30 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30";

  const errorInputStyles =
    "border-red-500 focus:border-red-500 focus:ring-red-500/20";

  return (
    <div className="relative mt-4">
      {/* Background Effects */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-28 h-72 w-72 rounded-full bg-blue-500/10 blur-[50px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-cyan-500/10 blur-[50px]"
      />

      <div className="relative space-y-8">
        {/* Header */}
        <header>
          <div className="mb-4 inline-flex items-center rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">
            Vehicle Information
          </div>

          <h2 className="text-3xl font-bold text-white">
            Vehicle Details
          </h2>

          <p className="mt-3 max-w-xl text-slate-400">
            Enter your vehicle information so our technicians can
            prepare the correct service requirements before your
            appointment.
          </p>
        </header>

        {/* Section Divider */}
        <div
          aria-hidden="true"
          className="relative py-2"
        >
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-white/10" />
          </div>

          <div className="relative flex justify-center">
            <span className="rounded-full border border-white/10 bg-[#0B1220] px-5 py-2 text-xs font-semibold tracking-[0.15em] text-slate-400">
              ENTER VEHICLE DETAILS
            </span>
          </div>
        </div>

        {/* Registration Number */}
        <section className="rounded-[28px] border border-blue-500/20 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 p-8">
          <div className="mb-5">
            <h3 className="text-lg font-semibold text-white">
              Registration Number
            </h3>

            <p className="mt-2 text-sm text-slate-400">
              Optional - helps us identify your vehicle faster.
            </p>
          </div>

          <label htmlFor="registrationNumber" className="sr-only">
            Registration Number
          </label>

          <input
            id="registrationNumber"
            name="registrationNumber"
            type="text"
            autoComplete="off"
            placeholder="e.g. ABC123"
            value={formData.registrationNumber}
            onChange={(e) =>
              setFormData({
                ...formData,
                registrationNumber: e.target.value,
              })
            }
            className={inputStyles}
          />
        </section>

        {/* Vehicle Specifications */}
        <section className="rounded-[28px] border border-white/10 bg-white/[0.02] p-8 md:p-10">
          <h3 className="mb-8 text-lg font-semibold text-white">
            Vehicle Specifications
          </h3>

          <div className="grid gap-6 md:grid-cols-2">
            {/* Vehicle Make */}
            <div>
              <label htmlFor="vehicleMake" className="sr-only">
                Vehicle Make
              </label>

              <input
                id="vehicleMake"
                name="vehicleMake"
                type="text"
                autoComplete="off"
                placeholder="Vehicle Make"
                value={formData.vehicleMake}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    vehicleMake: e.target.value,
                  })
                }
                aria-invalid={Boolean(errors?.vehicleMake)}
                aria-describedby={
                  errors?.vehicleMake
                    ? "vehicleMake-error"
                    : undefined
                }
                className={`${inputStyles} ${
                  errors?.vehicleMake
                    ? errorInputStyles
                    : ""
                }`}
              />

              {errors?.vehicleMake && (
                <p
                  id="vehicleMake-error"
                  className="mt-2 text-sm font-medium text-red-400"
                >
                  {errors.vehicleMake}
                </p>
              )}
            </div>

            {/* Vehicle Model */}
            <div>
              <label htmlFor="vehicleModel" className="sr-only">
                Vehicle Model
              </label>

              <input
                id="vehicleModel"
                name="vehicleModel"
                type="text"
                autoComplete="off"
                placeholder="Vehicle Model"
                value={formData.vehicleModel}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    vehicleModel: e.target.value,
                  })
                }
                aria-invalid={Boolean(errors?.vehicleModel)}
                aria-describedby={
                  errors?.vehicleModel
                    ? "vehicleModel-error"
                    : undefined
                }
                className={`${inputStyles} ${
                  errors?.vehicleModel
                    ? errorInputStyles
                    : ""
                }`}
              />

              {errors?.vehicleModel && (
                <p
                  id="vehicleModel-error"
                  className="mt-2 text-sm font-medium text-red-400"
                >
                  {errors.vehicleModel}
                </p>
              )}
            </div>

            {/* Vehicle Year */}
            <div>
              <label htmlFor="vehicleYear" className="sr-only">
                Vehicle Year
              </label>

              <input
                id="vehicleYear"
                name="vehicleYear"
                type="text"
                inputMode="numeric"
                autoComplete="off"
                placeholder="Vehicle Year (optional)"
                value={formData.vehicleYear}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    vehicleYear: e.target.value,
                  })
                }
                aria-invalid={Boolean(errors?.vehicleYear)}
                aria-describedby={
                  errors?.vehicleYear
                    ? "vehicleYear-error"
                    : undefined
                }
                className={`${inputStyles} ${
                  errors?.vehicleYear
                    ? errorInputStyles
                    : ""
                }`}
              />

              {errors?.vehicleYear && (
                <p
                  id="vehicleYear-error"
                  className="mt-2 text-sm font-medium text-red-400"
                >
                  {errors.vehicleYear}
                </p>
              )}
            </div>
          </div>
        </section>

        {/* Continue */}
        <div className="flex items-center justify-between pt-2">
          {prevStep ? (
            <button
              type="button"
              onClick={prevStep}
              className="rounded-2xl border border-white/10 px-6 py-3 font-medium text-slate-300 transition-all duration-300 hover:border-white/20 hover:bg-white/[0.03]"
            >
              ← Back
            </button>
          ) : <span />}
          <button
            type="button"
            onClick={nextStep}
            className="group relative overflow-hidden rounded-2xl bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 px-10 py-4 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(59,130,246,0.2)] focus:outline-none focus:ring-2 focus:ring-blue-400/50 focus:ring-offset-2 focus:ring-offset-[#0B1220]"
          >
            <span className="relative z-10">
              Continue →
            </span>

            <span
              aria-hidden="true"
              className="absolute inset-0 translate-x-[-100%] bg-white/20 transition-transform duration-700 group-hover:translate-x-[100%]"
            />
          </button>
        </div>
      </div>
    </div>
  );
}