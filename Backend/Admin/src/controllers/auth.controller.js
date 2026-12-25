
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const config = require("../config/config");
const model = require("../models/admin.model");

const { adminModel } = model;

// ADMIN LOGIN
const adminLogin = async (req, res) => {
  try {
    const { identifier, password } = req.body;

    if (!identifier || !password) {
      return res.status(400).json({
        success: false,
        message: "Email/Phone and password are required"
      });
    }

    const loginId = identifier.trim();

    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(loginId);

    const normalizedPhone = loginId.replace(/[\s-]/g, "");
    const validPhone = /^(?:\+91)?[6-9]\d{9}$/.test(normalizedPhone);

    if (!isEmail && !validPhone) {
      return res.status(400).json({
        success: false,
        message: "Enter a valid email or phone number"
      });
    }

    const normalizedIdentifier = isEmail
      ? loginId.toLowerCase()
      : normalizedPhone.replace(/^\+91/, "");

    const searchQuery = isEmail
      ? { email: normalizedIdentifier }
      : { phone: normalizedIdentifier };

      // Find admin
    const admin = await adminModel
      .findOne(searchQuery)
      .select("+password");

    if (!admin) {
      return res.status(401).json({
        success: false,
        message: "Invalid email/phone or password"
      });
    }

    // Check admin password
    const passwordMatch = await bcrypt.compare(
      password,
      admin.password
    );

    if (!passwordMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email/phone or password"
      });
    }

    if (!admin.isActive) {
      return res.status(403).json({
        success: false,
        message: "Admin account is inactive"
      });
    }

    // Generate JWT
    const token = jwt.sign(
      {
        id: admin._id
      },
      config.JWT_SECRET,
      {
        expiresIn: "7d"
      }
    );

    // Set cookie
    res.cookie("token", token);

    return res.status(200).json({
      success: true,
      message: "Admin login successful"
    });

  } catch (error) {
    console.error("Admin Login Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

module.exports = { adminLogin };
