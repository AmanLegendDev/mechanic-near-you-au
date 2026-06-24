

export default function CustomerStep({
formData,
setFormData,
nextStep,
prevStep,
errors
}) {

  
return ( <div className="space-y-8">


  <div>
    <h2 className="text-2xl font-bold">
      Contact Details
    </h2>

    <p className="mt-2 text-slate-400">
      So we can confirm your booking and contact you if needed.
    </p>
  </div>

  <div className="grid gap-5">

    <div>
      <label className="mb-2 block text-sm font-medium">
        Full Name
      </label>

      <input
        type="text"
        placeholder="John Smith"
        value={formData.customerName}
        onChange={(e) =>
          setFormData({
            ...formData,
            customerName:
              e.target.value,
          })
        }
         className={`w-full rounded-2xl border bg-[#111827] px-4 py-4 outline-none transition
    ${
      errors?.customerName
        ? "border-red-500"
        : "border-white/10 focus:border-blue-500"
    }`}
      />
       {errors?.customerName && (
    <p className="mt-2 text-sm font-medium text-red-400">
      {errors.customerName}
    </p>
  )}
    </div>

    <div>
      <label className="mb-2 block text-sm font-medium">
        Mobile Number
      </label>

      <input
        type="tel"
        inputMode="numeric"
        placeholder="04xxxxxxxx"
        value={formData.phone}
        onChange={(e) =>
          setFormData({
            ...formData,
            phone:
              e.target.value,
          })
        }
       className={`w-full rounded-2xl border bg-[#111827] px-4 py-4 outline-none transition
    ${
      errors?.phone
        ? "border-red-500"
        : "border-white/10 focus:border-blue-500"
    }`}
      />
      {errors?.phone && (
    <p className="mt-2 text-sm font-medium text-red-400">
      {errors.phone}
    </p>
  )}
    </div>

    <div>
     <label className="mb-2 block text-sm font-medium">
  Email Address
  <span className="ml-2 text-slate-500">
    (Optional)
  </span>
</label>
      <input
        type="email"
        placeholder="john@example.com"
        value={formData.email}
        onChange={(e) =>
          setFormData({
            ...formData,
            email:
              e.target.value,
          })
        }
           className={`w-full rounded-2xl border bg-[#111827] px-4 py-4 outline-none transition
    ${
      errors?.email
        ? "border-red-500"
        : "border-white/10 focus:border-blue-500"
    }`}
      />

  {errors?.email && (
    <p className="mt-2 text-sm font-medium text-red-400">
      {errors.email}
    </p>
  )}
    </div>

  </div>

  <div className="flex items-center justify-between">

    <button
      onClick={prevStep}
      className="rounded-2xl border border-white/10 px-6 py-3 text-slate-300 transition hover:border-white/20"
    >
      Back
    </button>

    <button
      onClick={nextStep}
      className="rounded-2xl bg-blue-600 px-8 py-3 font-semibold transition hover:bg-blue-500"
    >
      Continue
    </button>

  </div>

</div>

);
}
