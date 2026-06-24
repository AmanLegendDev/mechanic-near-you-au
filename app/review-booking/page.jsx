
"use client";
import { useRouter } from "next/navigation";
import Nav from "@/components/Nav";
import { useEffect, useState } from "react";
import ReviewStep from "@/components/booking/ReviewStep";
import Footer from "@/components/Footer";

export default function ReviewBookingPage() {
  const [formData, setFormData] = useState(null);
const router = useRouter();
const [loading, setLoading] = useState(false);


  useEffect(() => {
    const data =
      sessionStorage.getItem("bookingData");

    if (data) {
      setFormData(JSON.parse(data));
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

    if (data.success) {
      sessionStorage.removeItem("bookingData");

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
    <Nav/>
    
    <ReviewStep
      formData={formData}
      prevStep={() =>
        window.history.back()
      }
     submitBooking={submitBooking}
      loading={loading}
    />
    <Footer />
    </>
  );
}

