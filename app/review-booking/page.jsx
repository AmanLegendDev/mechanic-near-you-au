
"use client";
import { useRouter } from "next/navigation";
import Nav from "@/components/Nav";
import { useEffect, useState } from "react";
import ReviewStep from "@/components/booking/ReviewStep";

export default function ReviewBookingPage() {
  const [formData, setFormData] = useState(null);
const router = useRouter();
  useEffect(() => {
    const data =
      sessionStorage.getItem("bookingData");

    if (data) {
      setFormData(JSON.parse(data));
    }
  }, []);
  console.log(formData);

  const submitBooking = async () => {
  const response = await fetch(
    "/api/bookings/create",
    {
      method: "POST",
      headers: {
        "Content-Type":
          "application/json",
      },
      body: JSON.stringify(formData),
    }
  );

  const data = await response.json();
 

  if (data.success) {
    sessionStorage.removeItem(
    "bookingData"
  );

    router.push(
      `/booking-success?id=${data.booking.bookingId}`
    );
  }
};

  if (!formData) {
    return (
      <div className="min-h-screen bg-[#0B1220] text-white flex items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <>
    <Nav/>
    <div className="h-32 lg:h-28 "></div>
    <ReviewStep
      formData={formData}
      prevStep={() =>
        window.history.back()
      }
     submitBooking={submitBooking}
      loading={false}
    />
    </>
  );
}

