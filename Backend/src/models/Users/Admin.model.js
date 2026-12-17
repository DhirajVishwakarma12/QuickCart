
const mongoose = require("mongoose");

const adminSchema = new mongoose.Schema(
  {
     user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    adminType: {
      type: String,
      enum: ["super_admin", "store_admin", "product_admin", "inventory_admin", "order_admin"],
      default: "store_admin",
    },

    permissions: [{ type: String }],

    status: {
      type: String,
      enum: ["active", "inactive", "suspended"],
      default: "active",
    },
  },
  { timestamps: true }
);

module.exports =  mongoose.model("Admin", adminSchema);
