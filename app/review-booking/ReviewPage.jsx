"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import ReviewStep from "@/components/booking/ReviewStep";

export default function ReviewBookingPage() {
  const router = useRouter();

  const [formData, setFormData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      const savedData = sessionStorage.getItem("bookingData");

      if (!savedData) {
        router.replace("/book-service");
        return;
      }

      const parsedData = JSON.parse(savedData);

      if (!parsedData || typeof parsedData !== "object") {
        sessionStorage.removeItem("bookingData");
        sessionStorage.removeItem("bookingStep");

        router.replace("/book-service");
        return;
      }

      setFormData(parsedData);
    } catch (error) {
      console.error(
        "Failed to load booking data:",
        error
      );

      sessionStorage.removeItem("bookingData");
      sessionStorage.removeItem("bookingStep");

      router.replace("/book-service");
    }
  }, [router]);

  const submitBooking = async () => {
    if (loading || !formData) return;

    setError("");
    setLoading(true);

    try {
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

      let data;

      try {
        data = await response.json();
      } catch {
        data = null;
      }

      if (!response.ok || !data?.success) {
        throw new Error(
          data?.message ||
            data?.error ||
            "Unable to create your booking. Please try again."
        );
      }

      const bookingId = data?.booking?.bookingId;

      if (!bookingId) {
        throw new Error(
          "Booking was created but no booking ID was returned."
        );
      }

      if (typeof window !== "undefined" && typeof window.gtag === "function") {
        window.gtag("event", "booking_submitted", {
          service: String(formData?.serviceName || "").slice(0, 100),
          transport_type: "beacon",
        });
      }

      sessionStorage.removeItem("bookingData");
      sessionStorage.removeItem("bookingStep");

      router.replace(
        `/booking-success?id=${encodeURIComponent(
          bookingId
        )}`
      );
    } catch (error) {
      console.error(
        "Booking submission failed:",
        error
      );

      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const goBack = () => {
    if (loading) return;

    router.push("/book-service");
  };

  if (!formData) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#0B1220] px-4 text-white">
        <div className="text-center">
          <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-2 border-white/20 border-t-blue-500" />

          <p className="text-sm text-slate-400">
            Loading your booking...
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0B1220] text-white">
      {error && (
        <div className="mx-auto max-w-4xl px-4 pt-8">
          <div
            role="alert"
            className="rounded-2xl border border-red-500/20 bg-red-500/10 px-5 py-4 text-sm text-red-300"
          >
            {error}
          </div>
        </div>
      )}

      <ReviewStep
        formData={formData}
        prevStep={goBack}
        submitBooking={submitBooking}
        loading={loading}
      />
    </main>
  );
}