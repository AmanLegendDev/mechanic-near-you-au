import MediaUpload from "./MediaUpload";



export default function ServiceDetailsStep({
  formData,
  setFormData,
  services,
  nextStep,
  prevStep,
  errors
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
focus:ring-2 focus:ring-blue-500/30

bg-[url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2394a3b8'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7' /%3E%3C/svg%3E")]
bg-[length:18px]
bg-[right_18px_center]
bg-no-repeat
pr-12
`;

  const inputStyles =
    "w-full rounded-2xl border border-white/10 bg-[#111827] px-5 py-4 text-white placeholder:text-slate-500 outline-none transition-all duration-300 hover:border-blue-500/30 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30";

  return (
    <div className="space-y-10">

      {/* Header */}

      <div>
        <div className="mb-4 inline-flex items-center rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">
          Service Information
        </div>

        <h2 className="text-3xl font-bold text-white">
          Service Details
        </h2>

        <p className="mt-3 text-slate-400">
          Select the required service and describe the issue.
        </p>
      </div>

      {/* Service Card */}

      <div className="rounded-[28px] border border-white/10 bg-white/[0.02] p-8">
      

        <h3 className="mb-6 text-lg font-semibold text-white">
          Select Service
        </h3>

        <select
        
          value={formData.serviceId}
          onChange={(e) => {
            const selected = services.find(
              (service) =>
                service._id === e.target.value
            );

            setFormData({
              ...formData,
              serviceId: selected?._id || "",
              serviceName:
                selected?.title || "",
            });
          }}
          className={`${selectStyles} ${
    errors?.serviceId
      ? "border-red-500"
      : ""
  }`}
        >
          <option value="">
            Choose a Service
          </option>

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
  <p className="mt-2 text-sm font-medium text-red-400">
    {errors.serviceId}
  </p>
)}
{formData.serviceId && (

  

    <p
      className="
        text-sm
        text-blue-300
      "
    >
     Service Selected 
    </p>

    

  

)}
      </div>
      

      {/* Issue Description */}

      <div className="rounded-[28px] border border-white/10 bg-white/[0.02] p-8">

        <h3 className="mb-6 text-lg font-semibold text-white">
          Describe The Issue 
        </h3>

        <textarea
          rows={6}
          placeholder="Please describe the issue with your vehicle..."
          value={formData.issueDescription}
          onChange={(e) =>
            setFormData({
              ...formData,
              issueDescription:
                e.target.value,
            })
          }
          className={`${inputStyles} resize-none`}
        />

        <MediaUpload
  formData={formData}
  setFormData={setFormData}
/>

      </div>

      {/* Actions */}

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

