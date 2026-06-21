"use client";
import { useRef, useState,useEffect } from "react";


import ServiceDetailsStep from "./ServiceDetailsStep";

import {
  
  useSearchParams,
} from "next/navigation";
import ProgressBar from "./ProgressBar";
import VehicleStep from "./VehicleStep";
import CustomerStep from "./CustomerStep";
import LocationStep from "./LocationStep";
import ReviewStep from "./ReviewStep";
import SuccessScreen from "./SuccessScreen";
import { useRouter } from "next/navigation";
export default function BookingForm() {
const [step, setStep] = useState(1);
const progressRef = useRef(null);
const router = useRouter();

const searchParams =
  useSearchParams();

const serviceFromUrl =
  searchParams.get("service");
const [loading, setLoading] =
useState(false);

const [success, setSuccess] =
useState(false);
const [errors, setErrors] = useState({});
const [bookingId, setBookingId] =
useState("");


const [services, setServices] = useState([]);


const reviewBooking = () => { sessionStorage.setItem( "bookingData", JSON.stringify(formData) ); router.push("/review-booking"); }; 
const [formData, setFormData] =
useState({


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
  
});

const [blockedDates, setBlockedDates] =
  useState([]);


const handleNextStep = () => {
  setStep((prev) => prev + 1);

  setTimeout(() => {
    const element =
      document.getElementById("booking-top");

    if (element) {
      const y =
        element.getBoundingClientRect().top +
        window.scrollY -
        120;

      window.scrollTo({
        top: y,
        behavior: "smooth",
      });
    }
  }, 200);
};


useEffect(() => {
  const fetchServices = async () => {
    const res = await fetch("/api/services");
    const data = await res.json();

    setServices(data);
  };

  fetchServices();
}, []);

useEffect(() => {

  if (
    serviceFromUrl &&
    services.length > 0
  ) {

    const selectedService =
      services.find(
        (service) =>
          service._id ===
          serviceFromUrl
      );

    if (selectedService) {

      setFormData((prev) => ({
        ...prev,

        serviceId:
          selectedService._id,

        serviceName:
          selectedService.title,
      }));

    }

  }

}, [
  serviceFromUrl,
  services,
]);


useEffect(() => {

  const fetchBlockedDates =
    async () => {

      try {

        const res =
          await fetch(
            "/api/availability"
          );

        const data =
          await res.json();

        setBlockedDates(data);

      } catch (error) {

        console.log(error);

      }

    };

  fetchBlockedDates();

}, []);



const submitBooking = async () => {
try {
setLoading(true);


  const response =
    await fetch(
      "/api/bookings/create",
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify(
          formData
        ),
      }
    );

  const data =
    await response.json();

  if (data.success) {
    setBookingId(
      data.booking.bookingId
    );

    setSuccess(true);
  }
} catch (error) {
  console.log(error);
} finally {
  setLoading(false);
}

};

if (success) {
return ( <SuccessScreen
     bookingId={bookingId}
   />
);
}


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

  if (!formData.vehicleYear.trim()) {
    newErrors.vehicleYear =
      "Vehicle year is required";
  }

  if (!formData.fuelType) {
    newErrors.fuelType =
      "Please select fuel type";
  }

  if (!formData.transmission) {
    newErrors.transmission =
      "Please select transmission";
  }

  setErrors(newErrors);

  return Object.keys(newErrors)
    .length === 0;
};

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
    !/^\S+@\S+\.\S+$/.test(
      formData.email
    )
  ) {
    newErrors.email =
      "Invalid email address";
  }

  setErrors(newErrors);

  return Object.keys(newErrors)
    .length === 0;
};

const validateServiceStep = () => {
  const newErrors = {};

  if (!formData.serviceId) {
    newErrors.serviceId =
      "Please select a service";
  }

  setErrors(newErrors);

  return Object.keys(newErrors)
    .length === 0;
};

const validateLocationStep = () => {

  const newErrors = {};

  if (!formData.preferredDate) {
    newErrors.preferredDate =
      "Please select a date";
  }

  if (!formData.preferredTime) {
    newErrors.preferredTime =
      "Please select a time";
  }

  const isBlockedDate =
    blockedDates.some(
      (item) =>
        item.date.split("T")[0] ===
        formData.preferredDate
    );

  if (isBlockedDate) {
    newErrors.preferredDate =
      "This date is unavailable";
  }

  setErrors(newErrors);

  return Object.keys(newErrors)
    .length === 0;
};
const handleVehicleNext = () => {
  if (validateVehicleStep()) {
    handleNextStep();
  }
};

const handleCustomerNext = () => {
  if (validateCustomerStep()) {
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

return ( <div>


  <div id="booking-top" ref={progressRef}>
  <ProgressBar step={step} />
</div>

  {step === 1 && (
<VehicleStep
  formData={formData}
  setFormData={setFormData}
  errors={errors}
  nextStep={handleVehicleNext}
/>
  )}

  {step === 2 && (
<CustomerStep
  formData={formData}
  setFormData={setFormData}
  errors={errors}
  prevStep={() => setStep(1)}
  nextStep={handleCustomerNext}
/>
  )}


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



{step === 4 && (
<LocationStep
  formData={formData}
  setFormData={setFormData}
  errors={errors}
  blockedDates={blockedDates}
  prevStep={() => setStep(3)}
  nextStep={handleLocationNext}
/>
)}


</div>


);
}
