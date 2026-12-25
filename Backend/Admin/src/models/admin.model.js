
import mongoose from "mongoose";

const adminSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      trim: true,
    },

    email: {
      type: String,
      unique: true,
      lowercase: true,
      trim: true,
    },

    phone: {
      type: String,
      trim: true,
    },

    password: {
      type: String,
      required: true,
      select: false,
    },

    permissions: [
      {
        type: String,
        enum: [
          "manage_customers",
          "manage_products",
          "manage_categories",
          "manage_orders",
          "manage_delivery",
          "manage_inventory",
          "manage_purchase",
          "manage_picker",
          "manage_offers",
          "view_reports",
          "manage_admins",
          "manage_settings",
        ],
      },
    ],

    profileImage: {
      type: String,
      default: "",
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    isVerified: {
      type: Boolean,
      default: false,
    },

  },
  {
    timestamps: true,
  }
);

const Admin = mongoose.model("Admin", adminSchema);

export default Admin;
