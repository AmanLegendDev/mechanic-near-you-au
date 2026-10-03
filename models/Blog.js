
import mongoose from "mongoose";

const BlogSchema = new mongoose.Schema(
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
    },

    featuredImage: {
      type: String,
      required: true,
    },

    shortDescription: {
      type: String,
      required: true,
      maxlength: 250,
    },

    content: {
      type: String,
      required: true,
    },

    status: {
      type: String,
      enum: ["draft", "published"],
      default: "draft",
    },
  },
  {
    timestamps: true,
  }
);

// Performance index for published blog listing
BlogSchema.index({
  status: 1,
  createdAt: -1,
});

export default mongoose.models.Blog ||
  mongoose.model("Blog", BlogSchema);

