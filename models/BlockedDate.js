import mongoose from "mongoose";

const blockedDateSchema =
  new mongoose.Schema(
    {
      date: {
        type: String,
        required: true,
        unique: true,
      },
    },
    {
      timestamps: true,
    }
  );

export default
  mongoose.models.BlockedDate ||
  mongoose.model(
    "BlockedDate",
    blockedDateSchema
  );