import MediaUpload from "./MediaUpload";

export default function ServiceDetailsStep({
  formData,
  setFormData,
  services,
  nextStep,
  prevStep,
  errors,
}) {
  const selectStyles =
    "w-full appearance-none rounded-2xl border border-white/10 bg-[#050816] bg-[url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2394a3b8'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7' /%3E%3C/svg%3E\")] bg-[length:18px] bg-[right_18px_center] bg-no-repeat px-5 py-4 pr-12 text-white outline-none transition-all duration-300 hover:border-blue-500/40 hover:bg-[#070b1d] focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30";

  const inputStyles =
    "w-full rounded-2xl border border-white/10 bg-[#111827] px-5 py-4 text-white placeholder:text-slate-400 outline-none transition-all duration-300 hover:border-blue-500/30 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30";

  const errorSelectStyles =
    "border-red-500 focus:border-red-500 focus:ring-red-500/20";

  const handleServiceChange = (e) => {
    const serviceId = e.target.value;

    const selectedService = services.find(
      (service) => service._id === serviceId
    );

    setFormData({
      ...formData,
      serviceId: selectedService?._id || "",
      serviceName: selectedService?.title || "",
    });
  };

  return (
    <div className="space-y-10">
      {/* Header */}
      <header>
        <div className="mb-4 inline-flex items-center rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">
          Service Information
        </div>

        <h2 className="text-3xl font-bold text-white">
          Service Details
        </h2>

        <p className="mt-3 max-w-xl text-slate-400">
          Select the required service and describe the issue.
        </p>
      </header>

      {/* Service Selection */}
      <section className="rounded-[28px] border border-white/10 bg-white/[0.02] p-6 md:p-8">
        <h3 className="mb-6 text-lg font-semibold text-white">
          Select Service
        </h3>

        <label htmlFor="serviceId" className="sr-only">
          Choose a Service
        </label>

        <select
          id="serviceId"
          name="serviceId"
          value={formData.serviceId}
          onChange={handleServiceChange}
          aria-invalid={Boolean(errors?.serviceId)}
          aria-describedby={
            errors?.serviceId
              ? "serviceId-error"
              : undefined
          }
          className={`${selectStyles} ${
            errors?.serviceId
              ? errorSelectStyles
              : ""
          }`}
        >
          <option value="">Choose a Service</option>

          {services.map((service) => (
            <option
              key={service._id}
              value={service._id}
            >
              {service.title}
            </option>
          ))}
        </select>

        {errors?.serviceId && (
          <p
            id="serviceId-error"
            className="mt-2 text-sm font-medium text-red-400"
          >
            {errors.serviceId}
          </p>
        )}

        {formData.serviceId && (
          <div className="mt-4 inline-flex items-center rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1.5 text-sm font-medium text-blue-300">
            ✓ Service Selected
          </div>
        )}
      </section>

      {/* Issue Description */}
      <section className="rounded-[28px] border border-white/10 bg-white/[0.02] p-6 md:p-8">
        <h3 className="mb-6 text-lg font-semibold text-white">
          Describe The Issue
        </h3>

        <label
          htmlFor="issueDescription"
          className="sr-only"
        >
          Describe the issue
        </label>

        <textarea
          id="issueDescription"
          name="issueDescription"
          rows={6}
          placeholder="Please describe the issue with your vehicle..."
          value={formData.issueDescription}
          onChange={(e) =>
            setFormData({
              ...formData,
              issueDescription: e.target.value,
            })
          }
          className={`${inputStyles} resize-none`}
        />

        {/* Media Upload */}
        <MediaUpload
          formData={formData}
          setFormData={setFormData}
        />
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