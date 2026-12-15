import BookingVideo from "./BookingVideo";
export default function ReviewStep({
  formData,
  prevStep,
  submitBooking,
  loading,
}) {

  return (

<>
<div className="relative overflow-hidden bg-black px-4 pt-24 pb-8 lg:px-0">

  {/* Background Glow */}

  <div className="pointer-events-none absolute left-[-150px] top-0 h-[350px] w-[350px] rounded-full bg-blue-500/5 blur-[180px]" />

  <div className="pointer-events-none absolute right-[-150px] bottom-0 h-[350px] w-[350px] rounded-full bg-cyan-500/5 blur-[180px]" />

  <div className="mx-auto max-w-7xl">

    {/* Header */}

    <div className="text-center">

      <div
        className="
          inline-flex
          items-center
          rounded-full
          border
          border-blue-500/20
          bg-blue-500/10
          px-5
          py-2
          text-sm
          font-medium
          text-blue-300
        "
      >
        Final Review
      </div>

      <h1
        className="
          mt-6
          text-4xl
          font-bold
          text-white
          md:text-6xl
        "
      >
        Review Your Booking
      </h1>

      <p
        className="
          mx-auto
          mt-6
          max-w-3xl
          text-lg
          leading-relaxed
          text-slate-400
        "
      >
        Please carefully review all details before
        submitting your booking request. Once
        submitted our team will begin processing
        your service request immediately.
      </p>

    </div>

    {/* Premium Progress */}

    <div
      className="
        mt-14
        rounded-[32px]
        border
        border-white/10
        bg-white/[0.03]
        p-6
        backdrop-blur-xl
      "
    >

      <div
        className="
          grid
          gap-6
          md:grid-cols-4
        "
      >

        {/* Vehicle */}

        <div className="text-center">

          <div
            className="
              mx-auto
              flex
              h-16
              w-16
              items-center
              justify-center
              rounded-2xl
              border
              border-blue-500/20
              bg-blue-500/10
            "
          >
            🚗
          </div>

          <h3
            className="
              mt-4
              font-semibold
              text-white
            "
          >
            Vehicle
          </h3>

          <p
            className="
              mt-1
              text-sm
              text-slate-500
            "
          >
            Information Added
          </p>

        </div>

        {/* Contact */}

        <div className="text-center">

          <div
            className="
              mx-auto
              flex
              h-16
              w-16
              items-center
              justify-center
              rounded-2xl
              border
              border-blue-500/20
              bg-blue-500/10
            "
          >
            👤
          </div>

          <h3
            className="
              mt-4
              font-semibold
              text-white
            "
          >
            Contact
          </h3>

          <p
            className="
              mt-1
              text-sm
              text-slate-500
            "
          >
            Details Verified
          </p>

        </div>

        {/* Service */}

        <div className="text-center">

          <div
            className="
              mx-auto
              flex
              h-16
              w-16
              items-center
              justify-center
              rounded-2xl
              border
              border-blue-500/20
              bg-blue-500/10
            "
          >
            🔧
          </div>

          <h3
            className="
              mt-4
              font-semibold
              text-white
            "
          >
            Service
          </h3>

          <p
            className="
              mt-1
              text-sm
              text-slate-500
            "
          >
            Service Selected
          </p>

        </div>

        

        {/* Schedule */}

        <div className="text-center">

          <div
            className="
              mx-auto
              flex
              h-16
              w-16
              items-center
              justify-center
              rounded-2xl
              border
              border-blue-500/20
              bg-blue-500/10
            "
          >
            📅
          </div>

          <h3
            className="
              mt-4
              font-semibold
              text-white
            "
          >
            Schedule
          </h3>

          <p
            className="
              mt-1
              text-sm
              text-slate-500
            "
          >
            Ready To Confirm
          </p>

        </div>

      </div>

    </div>
    {/* Booking Summary Cards */}

<div
  className="
    mt-10
    grid
    gap-6
    lg:grid-cols-2
  "
>

  {/* Vehicle Card */}

  <div
    className="
      rounded-[32px]
      border
      border-white/10
      bg-white/[0.03]
      p-7
      backdrop-blur-xl
    "
  >

    <div className="mb-6 flex items-center gap-3">

      <div
        className="
          flex
          h-12
          w-12
          items-center
          justify-center
          rounded-2xl
          bg-blue-500/10
        "
      >
        🚗
      </div>

      <div>

        <h3 className="font-semibold text-white">
          Vehicle Information
        </h3>

        <p className="text-sm text-slate-500">
          Vehicle details provided
        </p>

      </div>

    </div>

    <div className="space-y-5">

      <Info
        label="Make & Model"
        value={`${formData.vehicleMake || "-"} ${formData.vehicleModel || ""}`}
      />

      <Info
        label="Vehicle Year"
        value={formData.vehicleYear}
      />

      <Info
        label="Registration"
        value={
          formData.registrationNumber ||
          "Not Provided"
        }
      />

    </div>

  </div>

  {/* Contact Card */}

  <div
    className="
      rounded-[32px]
      border
      border-white/10
      bg-white/[0.03]
      p-7
      backdrop-blur-xl
    "
  >

    <div className="mb-6 flex items-center gap-3">

      <div
        className="
          flex
          h-12
          w-12
          items-center
          justify-center
          rounded-2xl
          bg-cyan-500/10
        "
      >
        👤
      </div>

      <div>

        <h3 className="font-semibold text-white">
          Contact Details
        </h3>

        <p className="text-sm text-slate-500">
          Customer information
        </p>

      </div>

    </div>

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
          formData.email ||
          "Not Provided"
        }
      />

    </div>

  </div>

  {/* Service Card */}

  <div
    className="
      rounded-[32px]
      border
      border-white/10
      bg-white/[0.03]
      p-7
      backdrop-blur-xl
    "
  >

    <div className="mb-6 flex items-center gap-3">

      <div
        className="
          flex
          h-12
          w-12
          items-center
          justify-center
          rounded-2xl
          bg-violet-500/10
        "
      >
        🔧
      </div>

      <div>

        <h3 className="font-semibold text-white">
          Service Details
        </h3>

        <p className="text-sm text-slate-500">
          Selected service information
        </p>

      </div>

    </div>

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
          "No description provided"
        }
      />

    </div>

    {/* Vehicle Media */}

{(formData.images?.length > 0 || formData.video) && (

<div
  className="
    mt-10
    rounded-[36px]
    border
    border-white/10
    bg-white/[0.03]
    p-7
    backdrop-blur-xl
  "
>

<div className="flex items-center gap-3">

<div
className="
flex
h-12
w-12
items-center
justify-center
rounded-2xl
bg-blue-500/10
"
>

📷

</div>

<div>

<h3 className="text-xl font-semibold text-white">

Vehicle Photos & Video

</h3>

<p className="text-sm text-slate-500">

Uploaded by customer

</p>

</div>

</div>

{/* Images */}

{formData.images?.length > 0 && (

<div className="mt-8">

<h4 className="mb-4 text-lg font-medium text-white">

Images

</h4>

<div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">

{formData.images.map((image,index)=>(

<img
key={index}
src={image}
alt={`Vehicle ${index+1}`}
loading="lazy"
className="
aspect-square
w-full
rounded-2xl
border
border-white/10
object-cover
transition
hover:scale-105
cursor-pointer
"
/>

))}

</div>

</div>

)}

{/* Video */}

{formData.video && (

<div className="mt-8">

<h4 className="mb-4 text-lg font-medium text-white">

Video

</h4>

<BookingVideo src={formData.video} className="aspect-video w-full overflow-hidden rounded-2xl border border-white/10" />

</div>

)}

</div>

)}

  </div>

  

  {/* Appointment Card */}

  <div
    className="
      rounded-[32px]
      border
      border-white/10
      bg-white/[0.03]
      p-7
      backdrop-blur-xl
    "
  >

    <div className="mb-6 flex items-center gap-3">

      <div
        className="
          flex
          h-12
          w-12
          items-center
          justify-center
          rounded-2xl
          bg-green-500/10
        "
      >
        📅
      </div>

      <div>

        <h3 className="font-semibold text-white">
          Appointment Preference
        </h3>

        <p className="text-sm text-slate-500">
          Preferred booking schedule
        </p>

      </div>

    </div>

    <div className="space-y-5">

      <Info
        label="Preferred Date"
        value={
          formData.preferredDate ||
          "-"
        }
      />

      <Info
        label="Preferred Time"
        value={
          formData.preferredTime ||
          "-"
        }
      />

    </div>

  </div>

</div>
{/* Service Location */}

<div
  className="
    mt-10
    rounded-[36px]
    border
    border-white/10
    bg-white/[0.03]
    p-7
    backdrop-blur-xl
  "
>

  <div className="flex items-center gap-3">

    <div
      className="
        flex
        h-12
        w-12
        items-center
        justify-center
        rounded-2xl
        bg-blue-500/10
      "
    >
      📍
    </div>

    <div>

      <h3
        className="
          text-xl
          font-semibold
          text-white
        "
      >
        Service Location
      </h3>

      <p
        className="
          text-sm
          text-slate-500
        "
      >
        Location details for mechanic visit
      </p>

    </div>

  </div>

  {!formData.locationOnCall ? (

    <div
      className="
        mt-8
        grid
        gap-5
        md:grid-cols-4
      "
    >

      <Info
        label="Address"
        value={formData.address}
      />

      <Info
        label="Suburb"
        value={formData.suburb}
      />

      <Info
        label="Postcode"
        value={formData.postcode}
      />

      <Info
        label="State"
        value={formData.state}
      />

    </div>

  ) : (

    <div
      className="
        mt-8
        rounded-3xl
        border
        border-blue-500/20
        bg-blue-500/10
        p-6
      "
    >

      <p
        className="
          text-lg
          font-semibold
          text-white
        "
      >
        Discuss Location On Call
      </p>

      <p
        className="
          mt-2
          text-slate-400
        "
      >
        Our team will contact you and
        confirm the service location
        before the booking is scheduled.
      </p>

      

    </div>




  )}

</div>
 {/* Buttons */}

  <div
    className="
      mt-10
      flex
      flex-col-reverse
      gap-4
      sm:flex-row
      sm:justify-between
    "
  >

    <button
      onClick={prevStep}
      className="
        rounded-2xl
        border
        border-white/10
        px-8
        py-4
        font-medium
        text-slate-300
        transition-all
        hover:bg-white/5
      "
    >
      ← Back To Edit
    </button>

    <button
      onClick={submitBooking}
      disabled={loading}
      className="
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
        hover:shadow-[0_10px_30px_rgba(59,130,246,0.35)]
        disabled:opacity-50
      "
    >
      {loading
        ? "Submitting Booking..."
        : "Submit Booking"}
    </button>

  </div>


{/* Booking Ready Status */}

<div
  className="
    mt-10
    rounded-[36px]
    border
    border-white/10
    bg-gradient-to-r
    from-blue-500/5
    via-cyan-500/5
    to-blue-500/5
    p-7
  "
>

  <h3
    className="
      text-xl
      font-semibold
      text-white
    "
  >
    Booking Status
  </h3>

  <p
    className="
      mt-2
      text-slate-400
    "
  >
    Everything looks good and ready
    for submission.
  </p>

  <div
    className="
      mt-8
      flex
      flex-wrap
      gap-4
    "
  >

    <div
      className="
        rounded-full
        border
        border-green-500/20
        bg-green-500/10
        px-5
        py-3
        text-green-400
      "
    >
      ✓ Vehicle Details Complete
    </div>

    <div
      className="
        rounded-full
        border
        border-blue-500/20
        bg-blue-500/10
        px-5
        py-3
        text-blue-400
      "
    >
      ✓ Contact Information Complete
    </div>

    <div
      className="
        rounded-full
        border
        border-cyan-500/20
        bg-cyan-500/10
        px-5
        py-3
        text-cyan-400
      "
    >
      ✓ Service Selected
    </div>

    <div
      className="
        rounded-full
        border
        border-violet-500/20
        bg-violet-500/10
        px-5
        py-3
        text-violet-400
      "
    >
      ✓ Schedule Confirmed
    </div>

  </div>

</div>
{/* Final Confirmation Section */}

<div
  className="
    mt-10
    overflow-hidden
    rounded-[36px]
    border
    border-blue-500/20
    bg-gradient-to-br
    from-blue-600/10
    via-[#0F172A]
    to-cyan-600/5
    p-8
    md:p-10
  "
>

  <div
    className="
      inline-flex
      rounded-full
      border
      border-blue-500/20
      bg-blue-500/10
      px-4
      py-2
      text-sm
      font-medium
      text-blue-300
    "
  >
    Final Confirmation
  </div>

  <h3
    className="
      mt-5
      text-3xl
      font-bold
      text-white
    "
  >
    Ready To Submit Your Booking?
  </h3>

  <p
    className="
      mt-4
      max-w-3xl
      leading-relaxed
      text-slate-400
    "
  >
    Once submitted, our team will review your request,
    verify availability and contact you to confirm
    your booking details.
  </p>

  {/* What Happens Next */}

  <div
    className="
      mt-8
      grid
      gap-4
      md:grid-cols-3
    "
  >

    <div
      className="
        rounded-3xl
        border
        border-white/10
        bg-white/[0.03]
        p-5
      "
    >
      <div className="text-2xl">
        📋
      </div>

      <h4
        className="
          mt-3
          font-semibold
          text-white
        "
      >
        Booking Review
      </h4>

      <p
        className="
          mt-2
          text-sm
          text-slate-400
        "
      >
        Our team reviews your
        service request.
      </p>

    </div>

    <div
      className="
        rounded-3xl
        border
        border-white/10
        bg-white/[0.03]
        p-5
      "
    >
      <div className="text-2xl">
        📞
      </div>

      <h4
        className="
          mt-3
          font-semibold
          text-white
        "
      >
        Contact Confirmation
      </h4>

      <p
        className="
          mt-2
          text-sm
          text-slate-400
        "
      >
        We contact you to
        confirm details.
      </p>

    </div>

    <div
      className="
        rounded-3xl
        border
        border-white/10
        bg-white/[0.03]
        p-5
      "
    >
      <div className="text-2xl">
        🚗
      </div>

      <h4
        className="
          mt-3
          font-semibold
          text-white
        "
      >
        Mechanic Assigned
      </h4>

      <p
        className="
          mt-2
          text-sm
          text-slate-400
        "
      >
        A mechanic is assigned
        and scheduled.
      </p>

    </div>

  </div>

  {/* Notice */}

  <div
    className="
      mt-8
      rounded-3xl
      border
      border-yellow-500/20
      bg-yellow-500/5
      p-5
    "
  >

    <p
      className="
        text-sm
        leading-relaxed
        text-yellow-300
      "
    >
      Please ensure all information is correct before
      submitting your booking request. Incorrect
      contact or vehicle details may delay processing.
    </p>

  </div>

 
</div>

</div>
</div>
</>
  );
}
function Info({
  label,
  value,
}) {
  return (
    <div
      className="
        rounded-2xl
        border
        border-white/5
        bg-black/20
        p-4
      "
    >
      <p
        className="
          text-[11px]
          uppercase
          tracking-[0.2em]
          text-slate-500
        "
      >
        {label}
      </p>

      <p
        className="
          mt-3
          break-words
          text-white
          font-medium
        "
      >
        {value || "-"}
      </p>
    </div>
  );
}