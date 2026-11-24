import WebPageSchema from "@/components/seo/WebPageSchema";

import BookingSuccessPage from "./BookingSuccessPage";

export const metadata = {
  title: "Booking Submitted | Mechanic Near You",

  description:
    "Your booking request has been successfully submitted.",

  alternates: {
    canonical:
      "https://www.mechanicnearyou.com.au/booking-success",
  },

  robots: {
    index: false,
    follow: false,
  },
};

export default function Page() {
  return (
    <>
      <WebPageSchema
        title="Booking Submitted | Mechanic Near You"
        description="Your booking request has been successfully submitted."
        url="https://www.mechanicnearyou.com.au/booking-success"
      />

      <BookingSuccessPage />
    </>
  );
}