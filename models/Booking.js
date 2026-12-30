import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    bookingId: {
      type: String,
      required: true,
      unique: true,
    },

    serviceId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Service",
      required: true,
    },

    serviceName: {
      type: String,
      required: true,
    },

    customerName: {
      type: String,
      required: true,
      trim: true,
    },

    phone: {
      type: String,
      required: true,
    },

    email: String,

    vehicleMake: String,
    vehicleModel: String,
    vehicleYear: String,

    registrationNumber: {
  type: String,
  trim: true,
},

    fuelType: String,
    transmission: String,

    issueDescription: String,

    images: {
  type: [String],
  default: [],
},

video: {
  type: String,
  default: "",
},

    preferredDate: String,
    preferredTime: String,

    address: String,
    suburb: String,
    postcode: String,
    state: String,

 status: {
  type: String,
  enum: [
    "pending",
    "booked",
    "completed",
    "cancelled",
  ],
  default: "pending",
},

    locationOnCall: {
  type: Boolean,
  default: false,
},

    completedAt: Date,

    // Service reminder email (sent once, about 11 months after completion).
    reminderSentAt: Date,

    reminderOptOut: {
      type: Boolean,
      default: false,
    },
  },
  
  {
    timestamps: true,
  }
);

export default mongoose.models.Booking ||
  mongoose.model(
    "Booking",
    bookingSchema
  );