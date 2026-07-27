import mongoose from "mongoose";

const blockedTimeSlotSchema =
  new mongoose.Schema(
    {
      date: {
        type: String,
        required: true,
      },

      slot: {
        type: String,
        required: true,
      },
    },
    {
      timestamps: true,
    }
  );

blockedTimeSlotSchema.index(
  {
    date: 1,
    slot: 1,
  },
  {
    unique: true,
  }
);

export default
  mongoose.models.BlockedTimeSlot ||
  mongoose.model(
    "BlockedTimeSlot",
    blockedTimeSlotSchema
  );