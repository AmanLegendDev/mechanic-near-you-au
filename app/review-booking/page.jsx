
"use client";
import { useRouter } from "next/navigation";

import { useEffect, useState } from "react";
import ReviewStep from "@/components/booking/ReviewStep";


export default function ReviewBookingPage() {
  const [formData, setFormData] = useState(null);
const router = useRouter();
const [loading, setLoading] = useState(false);


  useEffect(() => {
    try {
  const data =
    sessionStorage.getItem("bookingData");

  if (data) {
    setFormData(JSON.parse(data));
  }
} catch (error) {
  console.error(error);
}
  }, []);


  

 const submitBooking = async () => {
  if (loading) return;

  try {
    setLoading(true);

    const response = await fetch(
      "/api/bookings/create",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      }
    );

    const data = await response.json();
    console.log("Status:", response.status);
console.log("Response:", data);

    if (data.success) {
      sessionStorage.removeItem("bookingData");
      sessionStorage.removeItem("bookingStep");

      router.replace(
        `/booking-success?id=${data.booking.bookingId}`
      );
    }
    
  } catch (error) {
    console.log(error);
  } finally {
    setLoading(false);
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
   
    
    <ReviewStep
      formData={formData}
      prevStep={() => router.push("/book-service")}
     submitBooking={submitBooking}
      loading={loading}
    />
   
    </>
  );
}

