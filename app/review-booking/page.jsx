import WebPageSchema from "@/components/seo/WebPageSchema";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";

import ReviewPage from "./ReviewPage";

export const metadata = {
  title: "Review Booking | Mechanic Near You",

  description:
    "Review your booking details before submitting your mobile mechanic booking request.",

  alternates: {
    canonical:
      "https://mechanicnearyou.com.au/review-booking",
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
        title="Review Booking | Mechanic Near You"
        description="Review your booking details before submitting your booking request."
        url="https://mechanicnearyou.com.au/review-booking"
      />

      <BreadcrumbSchema
        items={[
          {
            name: "Home",
            url: "https://mechanicnearyou.com.au",
          },
          {
            name: "Book Service",
            url: "https://mechanicnearyou.com.au/book-service",
          },
          {
            name: "Review Booking",
            url: "https://mechanicnearyou.com.au/review-booking",
          },
        ]}
      />

      <ReviewPage />
    </>
  );
}