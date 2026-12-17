const mongoose = require("mongoose");

const deliverySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    
    phone: {
      type: String,
      required: true,
      unique: true,
    },

    vehicle: {
      type: {
        type: String,
        enum: ["bike", "scooter", "bicycle"],
      },
      registrationNumber: String,
    },

    documents: {
      drivingLicense: String,
      identityProof: String,
    },

    availability: {
      type: String,
      enum: ["available", "busy", "offline"],
      default: "offline",
    },

    approvalStatus: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
  },
  { timestamps: true },
);

module.exports =  mongoose.model("Delivery", deliverySchema);
