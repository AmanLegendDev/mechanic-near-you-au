import mongoose from "mongoose";

const serviceSchema =
  new mongoose.Schema(
    {
      title: {
        type: String,
        required: true,
        trim: true,
      },

      slug: {
        type: String,
        required: true,
        unique: true,
        trim: true,
      },

      shortDescription: {
        type: String,
        required: true,
      },

      description: {
        type: String,
        required: true,
      },

      featuredImage: {
        type: String,
        required: true,
      },

      gallery: [
        {
          type: String,
        },
      ],

      serviceDetails: [
        {
          type: String,
        },
      ],

      estimatedTime: {
        type: String,
      },

      startingPrice: {
        type: String,
      },

      featured: {
        type: Boolean,
        default: false,
      },

      displayOrder: {
        type: Number,
        default: 0,
      },

      status: {
        type: String,
        enum: [
          "active",
          "inactive",
        ],
        default: "active",
      },
    },
    {
      timestamps: true,
    }
  );

export default
  mongoose.models.Service ||
  mongoose.model(
    "Service",
    serviceSchema
  );