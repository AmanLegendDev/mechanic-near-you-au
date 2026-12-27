"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import ServiceDetailsStep from "./ServiceDetailsStep";
import ProgressBar from "./ProgressBar";
import VehicleStep from "./VehicleStep";
import CustomerStep from "./CustomerStep";
import LocationStep from "./LocationStep";

const INITIAL_FORM_DATA = {
  registrationNumber: "",
  vehicleMake: "",
  vehicleModel: "",
  vehicleYear: "",

  locationOnCall: false,

  preferredDate: "",
  preferredTime: "",

  fuelType: "",
  transmission: "",

  customerName: "",
  phone: "",
  email: "",

  serviceId: "",
  serviceName: "",

  address: "",
  suburb: "",
  postcode: "",
  state: "",

  issueDescription: "",

  images: [],

  video: "",
};

export default function BookingForm() {
  const [step, setStep] = useState(1);

  const progressRef = useRef(null);

  const router = useRouter();

  const searchParams = useSearchParams();

  const serviceFromUrl = searchParams.get("service");

  const [formData, setFormData] = useState(INITIAL_FORM_DATA);

  const [services, setServices] = useState([]);

  const [errors, setErrors] = useState({});

  const [blockedDates, setBlockedDates] = useState([]);

  const [bookedSlots, setBookedSlots] = useState([]);

  const [blockedTimeSlots, setBlockedTimeSlots] = useState([]);

  /*
   * Restore unfinished booking.
   *
   * IMPORTANT:
   * This effect intentionally runs after the first render because
   * sessionStorage is only available in the browser.
   *
   * The timeout prevents the state update from happening directly
   * during the effect execution while keeping the existing resume
   * booking functionality intact.
   */
  useEffect(() => {
    let mounted = true;

    const restoreBooking = () => {
      if (!mounted) return;

      try {
        const savedData = sessionStorage.getItem("bookingData");
        const savedStep = sessionStorage.getItem("bookingStep");

        if (savedData) {
          const parsedData = JSON.parse(savedData);

          if (parsedData && typeof parsedData === "object") {
            setFormData((prev) => ({
              ...prev,
              ...parsedData,
            }));
          }
        }

        if (savedStep) {
          const parsedStep = Number(savedStep);

          if (
            Number.isInteger(parsedStep) &&
            parsedStep >= 1 &&
            parsedStep <= 4
          ) {
            setStep(parsedStep);
          }
        }
      } catch (error) {
        console.error("Failed to restore booking:", error);
      }
    };

    const timer = window.setTimeout(restoreBooking, 0);

    return () => {
      mounted = false;
      window.clearTimeout(timer);
    };
  }, []);

  /*
   * Funnel tracking: which step people reach before leaving.
   */
  useEffect(() => {
    if (typeof window === "undefined" || typeof window.gtag !== "function") return;
    window.gtag("event", "booking_step", { step_number: step });
  }, [step]);

  /*
   * Save booking and move to review page.
   */
  const reviewBooking = () => {
    try {
      sessionStorage.setItem(
        "bookingData",
        JSON.stringify(formData)
      );

      sessionStorage.setItem("bookingStep", "4");
    } catch (error) {
      console.error("Failed to save booking:", error);
    }

    if (typeof window.gtag === "function") {
      window.gtag("event", "booking_step", { step_number: 5 });
    }

    router.push("/review-booking");
  };

  /*
   * Move to the next booking step.
   */
  const handleNextStep = () => {
    setStep((prev) => prev + 1);

    window.setTimeout(() => {
      const element = document.getElementById("booking-top");

      if (!element) return;

      const y =
        element.getBoundingClientRect().top +
        window.scrollY -
        120;

      window.scrollTo({
        top: y,
        behavior: "smooth",
      });
    }, 200);
  };

  /*
   * Fetch available services.
   */
  useEffect(() => {
    const controller = new AbortController();

    const fetchServices = async () => {
      try {
        const response = await fetch("/api/services", {
          signal: controller.signal,
        });

        if (!response.ok) {
          return;
        }

        const data = await response.json();

        if (Array.isArray(data)) {
          setServices(data);
        }
      } catch (error) {
        if (error?.name !== "AbortError") {
          console.error("Failed to fetch services:", error);
        }
      }
    };

    fetchServices();

    return () => {
      controller.abort();
    };
  }, []);

  /*
   * Automatically select service when URL contains:
   *
   * /book-service?service=SERVICE_ID
   */
  useEffect(() => {
    if (!serviceFromUrl || services.length === 0) {
      return;
    }

    const selectedService = services.find(
      (service) => service._id === serviceFromUrl
    );

    if (!selectedService) {
      return;
    }

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setFormData((prev) => {
      /*
       * Avoid unnecessary state update if the service is
       * already selected.
       */
      if (
        prev.serviceId === selectedService._id &&
        prev.serviceName === selectedService.title
      ) {
        return prev;
      }

      return {
        ...prev,
        serviceId: selectedService._id,
        serviceName: selectedService.title,
      };
    });
  }, [serviceFromUrl, services]);

  /*
   * Fetch booking availability.
   */
  useEffect(() => {
    const controller = new AbortController();

    const fetchAvailability = async () => {
      try {
        const response = await fetch("/api/availability", {
          signal: controller.signal,
        });

        if (!response.ok) {
          return;
        }

        const data = await response.json();

        setBlockedDates(
          Array.isArray(data?.blockedDates)
            ? data.blockedDates
            : []
        );

        setBlockedTimeSlots(
          Array.isArray(data?.blockedTimeSlots)
            ? data.blockedTimeSlots
            : []
        );

        setBookedSlots(
          Array.isArray(data?.bookedSlots)
            ? data.bookedSlots
            : []
        );
      } catch (error) {
        if (error?.name !== "AbortError") {
          console.error(
            "Failed to fetch availability:",
            error
          );
        }
      }
    };

    fetchAvailability();

    return () => {
      controller.abort();
    };
  }, []);

  /*
   * Vehicle validation.
   */
  const validateVehicleStep = () => {
    const newErrors = {};

    if (!formData.vehicleMake.trim()) {
      newErrors.vehicleMake =
        "Vehicle make is required";
    }

    if (!formData.vehicleModel.trim()) {
      newErrors.vehicleModel =
        "Vehicle model is required";
    }

    // Vehicle year is optional: the mechanic can confirm it on the call.

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  /*
   * Customer validation.
   */
  const validateCustomerStep = () => {
    const newErrors = {};

    if (!formData.customerName.trim()) {
      newErrors.customerName =
        "Full name is required";
    }

    if (!formData.phone.trim()) {
      newErrors.phone =
        "Phone number is required";
    }

    if (
      formData.email &&
      !/^\S+@\S+\.\S+$/.test(formData.email)
    ) {
      newErrors.email =
        "Invalid email address";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  /*
   * Service validation.
   */
  const validateServiceStep = () => {
    const newErrors = {};

    if (!formData.serviceId) {
      newErrors.serviceId =
        "Please select a service";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  /*
   * Location + appointment validation.
   */
  const validateLocationStep = () => {
    const newErrors = {};

    if (!formData.address.trim()) {
      newErrors.address =
        "Address is required";
    }

    if (!formData.suburb.trim()) {
      newErrors.suburb =
        "Suburb is required";
    }

    if (!formData.postcode.trim()) {
      newErrors.postcode =
        "Postcode is required";
    }

    if (!formData.state) {
      newErrors.state =
        "Please select a service area";
    }

    if (!formData.preferredDate) {
      newErrors.preferredDate =
        "Please select a date";
    }

    if (!formData.preferredTime) {
      newErrors.preferredTime =
        "Please select a time";
    }

    const isBlockedDate = blockedDates.some(
      (item) =>
        item.date?.split("T")[0] ===
        formData.preferredDate
    );

    if (isBlockedDate) {
      newErrors.preferredDate =
        "This date is unavailable";
    }

    const isBlockedSlot = blockedTimeSlots.some(
      (item) =>
        item.date === formData.preferredDate &&
        item.slot === formData.preferredTime
    );

    if (isBlockedSlot) {
      newErrors.preferredTime =
        "This time slot has been blocked.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  /*
   * Step navigation.
   */
  const handleVehicleNext = () => {
    if (validateVehicleStep()) {
      handleNextStep();
    }
  };

  const leadSentRef = useRef(false);

  const handleCustomerNext = () => {
    if (validateCustomerStep()) {
      // Save the contact as a lead straight away, so the owner can call
      // back if the visitor leaves before finishing the booking.
      if (!leadSentRef.current) {
        leadSentRef.current = true;
        fetch("/api/leads", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: formData.customerName,
            phone: formData.phone,
            suburb: formData.suburb || "",
            issue: "Started an online booking (contact step done). If no booking arrives, call them back.",
            page: "/book-service (booking started)",
          }),
          keepalive: true,
        }).catch(() => {});
      }
      handleNextStep();
    }
  };

  const handleServiceNext = () => {
    if (validateServiceStep()) {
      handleNextStep();
    }
  };

  const handleLocationNext = () => {
    if (validateLocationStep()) {
      reviewBooking();
    }
  };

  return (
    <div>
      {/* Progress */}

      <div
        id="booking-top"
        ref={progressRef}
      >
        <ProgressBar step={step} />
      </div>

      {/* Step 1: contact first, so we can call back if the form is not finished */}

      {step === 1 && (
        <CustomerStep
          formData={formData}
          setFormData={setFormData}
          errors={errors}
          nextStep={handleCustomerNext}
        />
      )}

      {/* Step 2 */}

      {step === 2 && (
        <VehicleStep
          formData={formData}
          setFormData={setFormData}
          errors={errors}
          prevStep={() => setStep(1)}
          nextStep={handleVehicleNext}
        />
      )}

      {/* Step 3 */}

      {step === 3 && (
        <ServiceDetailsStep
          formData={formData}
          setFormData={setFormData}
          services={services}
          errors={errors}
          prevStep={() => setStep(2)}
          nextStep={handleServiceNext}
        />
      )}

      {/* Step 4 */}

      {step === 4 && (
        <LocationStep
          formData={formData}
          setFormData={setFormData}
          errors={errors}
          blockedDates={blockedDates}
          blockedTimeSlots={blockedTimeSlots}
          bookedSlots={bookedSlots}
          prevStep={() => setStep(3)}
          nextStep={handleLocationNext}
        />
      )}
    </div>
  );
}