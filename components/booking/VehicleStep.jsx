
export default function VehicleStep({
  formData,
  setFormData,
  nextStep,
   errors,
   
}) {

  
const selectStyles = `
w-full
appearance-none
rounded-2xl
border border-white/10
bg-[#050816]
px-5 py-4
text-white
outline-none
transition-all
duration-300
cursor-pointer

hover:border-blue-500/40
hover:bg-[#070b1d]

focus:border-blue-500
focus:shadow-[0_0_25px_rgba(59,130,246,0.3)]

bg-[url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2394a3b8'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7' /%3E%3C/svg%3E")]
bg-[length:18px]
bg-[right_18px_center]
bg-no-repeat
pr-12
`;

console.log(formData.registrationNumber)
  const inputStyles =
    "w-full rounded-2xl border border-white/10 bg-[#111827] px-5 py-4 text-white placeholder:text-slate-500 outline-none transition-all duration-300 hover:border-blue-500/30 focus:border-blue-500 focus:shadow-[0_0_25px_rgba(59,130,246,0.25)]";

  return (
    
<>
<div className="mt-4">
      {/* Background Glow */}
      <div className=" absolute -left-24 -top-28 h-72 w-72 rounded-full bg-blue-500/10 blur-[120px]" />
      <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="relative space-y-8">

        {/* Header */}
        <div className="mt-4">
          <div className="mb-4 mt-4 inline-flex items-center rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">
            Vehicle Information
          </div>

          <h2 className="text-3xl font-bold text-white">
            Vehicle Details
          </h2>

          <p className="mt-3 max-w-xl text-slate-400">
            Enter your vehicle information so our technicians
            can prepare the correct service requirements before
            your appointment.
          </p>
        </div>

 

        {/* Divider */}
        <div className="relative py-2">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-white/10" />
          </div>

          <div className="relative flex justify-center">
            <span className="rounded-full border border-white/10 bg-[#0B1220] px-5 py-2 text-xs font-semibold tracking-[0.15em] text-slate-500">
              ENTER VEHICLE DETAILS
            </span>
          </div>
        </div>

        {/* Registration Number */}

<div className="rounded-[28px] border border-blue-500/20 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 p-8">

  <div className="mb-5">
    <h3 className="text-lg font-semibold text-white">
      Registration Number
    </h3>

    <p className="mt-2 text-sm text-slate-400">
      Optional - helps us identify your vehicle faster.
    </p>
  </div>

  <input
    type="text"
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

</div>

        {/* Vehicle Specs */}
       <div className="rounded-[28px] border border-white/10 bg-white/[0.02] p-8 md:p-10">
          <h3 className="mb-8 text-lg font-semibold text-white">
            Vehicle Specifications
          </h3>

            <div className="grid gap-2 md:grid-cols-2">

   
           <div>

             <input
  type="text"
  placeholder="Vehicle Make"
  value={formData.vehicleMake}
  onChange={(e) =>
    setFormData({
      ...formData,
      vehicleMake: e.target.value,
    })
  }
  className={`${inputStyles}
  ${
    errors.vehicleMake
      ? "border-red-500"
      : ""
  }`}
/>

{errors.vehicleMake && (
  <p className="mt-2 text-sm text-red-400">
    {errors.vehicleMake}
  </p>
)}
           </div>

           <div>
  <input
   type="text"
  value={formData.vehicleModel}
  onChange={(e) =>
    setFormData({
      ...formData,
      vehicleModel: e.target.value,
    })
  }
    placeholder="Vehicle Model"
    className={`${inputStyles} ${
      errors.vehicleModel
        ? "border-red-500 focus:border-red-500"
        : ""
    }`}
  />

  {errors.vehicleModel && (
    <p className="mt-2 text-sm font-medium text-red-400">
      {errors.vehicleModel}
    </p>
  )}
</div>
          </div>
        </div>

        {/* Engine Card */}
        <div className="rounded-[28px] border border-white/10 bg-white/[0.02] p-8 md:p-10">
  <h3 className="mb-8 text-xl font-semibold text-white">
    Engine & Transmission
  </h3>

  <div className="grid gap-2 md:grid-cols-3">

            <div>
  <input
   placeholder="Vehicle Year"
   value={formData.vehicleYear}

onChange={(e) =>
  setFormData({
    ...formData,
    vehicleYear: e.target.value,
  })
}
    className={`${inputStyles} ${
      errors.vehicleYear
        ? "border-red-500 focus:border-red-500"
        : ""
    }`}
  />

  {errors.vehicleYear && (
    <p className="mt-2 text-sm font-medium text-red-400">
      {errors.vehicleYear}
    </p>
  )}
</div>

            <select
              value={formData.fuelType}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  fuelType: e.target.value,
                })
              }
              className={`${selectStyles} ${
      errors.fuelType
        ? "border-red-500"
        : ""
    }`}
            >

              <option value="">
                Fuel Type
              </option>

              <option value="Petrol">
                Petrol
              </option>

              <option value="Diesel">
                Diesel
              </option>

              <option value="Hybrid">
                Hybrid
              </option>

              <option value="Electric">
                Electric
              </option>
            </select>
                          {errors.fuelType && (
  <p className="mt-2 text-sm font-medium text-red-400">
    {errors.fuelType}
  </p>
)}

            <select
              value={formData.transmission}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  transmission: e.target.value,
                })
              }
              className={`${selectStyles} ${
      errors.transmission
        ? "border-red-500"
        : ""
    }`}
            >
              <option value="">
                Transmission
              </option>

              <option value="Automatic">
                Automatic
              </option>

              <option value="Manual">
                Manual
              </option>
            </select>


                          {errors.fuelType && (
  <p className="mt-2 text-sm font-medium text-red-400">
    {errors.vehicleMake}
  </p>
)}

          </div>
        </div>
    

        {/* Footer */}
        <div className="flex justify-end pt-2">

          <button
            onClick={nextStep}
            className="
              group relative overflow-hidden
              rounded-2xl
              bg-gradient-to-r
              from-sky-500
              via-blue-600
              to-indigo-600
              px-10 py-4
              font-semibold
              text-white
              transition-all
              duration-300
              hover:-translate-y-1
              hover:shadow-[0_15px_40px_rgba(59,130,246,0.45)]
            "
          >
            <span className="relative z-10">
              Continue →
            </span>

            <div className="absolute inset-0 translate-x-[-100%] bg-white/20 transition-transform duration-700 group-hover:translate-x-[100%]" />
          </button>

        </div>

      </div>
      </div>
    </>
  );
}

