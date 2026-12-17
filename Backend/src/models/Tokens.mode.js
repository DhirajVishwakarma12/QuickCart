const mongoose = require("mongoose");

const tokenSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
      required: true,
    },
    refresh_token: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

const tokenModel = mongoose.model("token", tokenSchema);

module.exports = tokenModel;
