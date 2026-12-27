export default function CustomerStep({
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
    <div className="space-y-8">
      {/* Header */}
      <header>
        <div className="mb-4 inline-flex items-center rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">
          Contact Information
        </div>

        <h2 className="text-3xl font-bold text-white">
          Contact Details
        </h2>

        <p className="mt-3 max-w-xl text-slate-400">
          Takes 1 minute. If anything is unclear, the mechanic calls you to confirm the price before coming out.
        </p>
      </header>

      {/* Contact Fields */}
      <section className="rounded-[28px] border border-white/10 bg-white/[0.02] p-6 md:p-8">
        <div className="space-y-6">
          {/* Full Name */}
          <div>
            <label
              htmlFor="customerName"
              className="mb-2 block text-sm font-medium text-slate-200"
            >
              Full Name
            </label>

            <input
              id="customerName"
              name="customerName"
              type="text"
              autoComplete="name"
              placeholder="John Smith"
              value={formData.customerName}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  customerName: e.target.value,
                })
              }
              aria-invalid={Boolean(errors?.customerName)}
              aria-describedby={
                errors?.customerName
                  ? "customerName-error"
                  : undefined
              }
              className={`${inputStyles} ${
                errors?.customerName
                  ? errorInputStyles
                  : ""
              }`}
            />

            {errors?.customerName && (
              <p
                id="customerName-error"
                className="mt-2 text-sm font-medium text-red-400"
              >
                {errors.customerName}
              </p>
            )}
          </div>

          {/* Mobile Number */}
          <div>
            <label
              htmlFor="customerPhone"
              className="mb-2 block text-sm font-medium text-slate-200"
            >
              Mobile Number
            </label>

            <input
              id="customerPhone"
              name="phone"
              type="tel"
              inputMode="numeric"
              autoComplete="tel"
              placeholder="04xxxxxxxx"
              value={formData.phone}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  phone: e.target.value,
                })
              }
              aria-invalid={Boolean(errors?.phone)}
              aria-describedby={
                errors?.phone
                  ? "customerPhone-error"
                  : undefined
              }
              className={`${inputStyles} ${
                errors?.phone
                  ? errorInputStyles
                  : ""
              }`}
            />

            {errors?.phone && (
              <p
                id="customerPhone-error"
                className="mt-2 text-sm font-medium text-red-400"
              >
                {errors.phone}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="customerEmail"
              className="mb-2 block text-sm font-medium text-slate-200"
            >
              Email Address
              <span className="ml-2 text-slate-400">
                (Optional)
              </span>
            </label>

            <input
              id="customerEmail"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="john@example.com"
              value={formData.email}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  email: e.target.value,
                })
              }
              aria-invalid={Boolean(errors?.email)}
              aria-describedby={
                errors?.email
                  ? "customerEmail-error"
                  : undefined
              }
              className={`${inputStyles} ${
                errors?.email
                  ? errorInputStyles
                  : ""
              }`}
            />

            {errors?.email && (
              <p
                id="customerEmail-error"
                className="mt-2 text-sm font-medium text-red-400"
              >
                {errors.email}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Actions */}
      <div className="flex items-center justify-between pt-2">
        {prevStep ? (
          <button
            type="button"
            onClick={prevStep}
            className="rounded-2xl border border-white/10 px-6 py-3 font-medium text-slate-300 transition-all duration-300 hover:border-white/20 hover:bg-white/[0.03] focus:outline-none focus:ring-2 focus:ring-white/20"
          >
            ← Back
          </button>
        ) : (
          <a href="tel:+61406396397" className="text-sm text-slate-400 hover:text-blue-300">
            Rather talk? Call 0406 396 397
          </a>
        )}

        <button
          type="button"
          onClick={nextStep}
          className="group relative overflow-hidden rounded-2xl bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 px-8 py-3 font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(59,130,246,0.2)] focus:outline-none focus:ring-2 focus:ring-blue-400/50"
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
  );
}