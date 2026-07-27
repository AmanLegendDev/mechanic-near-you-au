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

import { useRouter } from "next/navigation";
export default function BookingForm() {
const [step, setStep] = useState(1);
const progressRef = useRef(null);
const router = useRouter();

const searchParams =
  useSearchParams();

const serviceFromUrl =
  searchParams.get("service");



const [services, setServices] = useState([]);
const [errors, setErrors] = useState({});


useEffect(() => {
  const savedData =
    sessionStorage.getItem("bookingData");

  const savedStep =
    sessionStorage.getItem("bookingStep");

  if (savedData) {
    setFormData(JSON.parse(savedData));
  }

  if (savedStep) {
    setStep(Number(savedStep));
  }
}, []);


const reviewBooking = () => {
  sessionStorage.setItem(
    "bookingData",
    JSON.stringify(formData)
  );

  sessionStorage.setItem(
    "bookingStep",
    "4"
  );

  router.push("/review-booking");
};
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

  images: [],

video: "",
  
});

const [blockedDates, setBlockedDates] =
  useState([]);

  const [bookedSlots, setBookedSlots] =
  useState([]);

  const [blockedTimeSlots, setBlockedTimeSlots] =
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
  let mounted = true;

  const fetchServices = async () => {
    try {
      const res = await fetch("/api/services");

      if (!res.ok) return;

      const data = await res.json();

      if (mounted) {
        setServices(data);
      }
    } catch (error) {
      console.error(error);
    }
  };

  fetchServices();

  return () => {
    mounted = false;
  };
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
  let mounted = true;

  const fetchBlockedDates = async () => {
    try {
      const res = await fetch("/api/availability");

      if (!res.ok) return;

      const data = await res.json();

 if (mounted) {
  setBlockedDates(data.blockedDates);
  setBlockedTimeSlots(data.blockedTimeSlots);
  setBookedSlots(data.bookedSlots);
}
    } catch (error) {
      console.error(error);
    }
  };

  fetchBlockedDates();

  return () => {
    mounted = false;
  };
}, []);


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

  const isBlockedSlot =
  blockedTimeSlots.some(
    (item) =>
      item.date === formData.preferredDate &&
      item.slot === formData.preferredTime
  );

if (isBlockedSlot) {
  newErrors.preferredTime =
    "This time slot has been blocked.";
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
  blockedTimeSlots={blockedTimeSlots}
  bookedSlots={bookedSlots}
  prevStep={() => setStep(3)}
  nextStep={handleLocationNext}
/>
)}


</div>


);
}
