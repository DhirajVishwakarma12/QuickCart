
const mongoose = require("mongoose");

const pickerSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
      minlength: 8,
    },

    phone: {
      type: String,
      required: true,
      unique: true,
    },

    employeeId: {
      type: String,
      unique: true,
      sparse: true,
    },

    assignedStore: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Store",
      required: true,
    },

    jobRole: {
      type: String,
      enum: ["picker", "packer", "both"],
      default: "both",
    },

    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Picker", pickerSchema);
