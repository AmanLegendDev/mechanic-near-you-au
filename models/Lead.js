import mongoose from "mongoose";

/*
 * Quick call-back requests from the short form on the homepage,
 * service pages and location pages.
 */
const leadSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    phone: { type: String, required: true, trim: true, maxlength: 20 },
    suburb: { type: String, trim: true, maxlength: 60, default: "" },
    issue: { type: String, trim: true, maxlength: 600, default: "" },
    page: { type: String, trim: true, maxlength: 200, default: "" },
    status: { type: String, default: "new" },
  },
  { timestamps: true }
);

export default mongoose.models.Lead || mongoose.model("Lead", leadSchema);
