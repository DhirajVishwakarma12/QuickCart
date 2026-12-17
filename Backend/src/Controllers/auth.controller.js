const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const index = require("../models/index");
const cookieParser = require("cookie-parser");
const { config } = require("../config/config");

const {
  userModel,
  adminModel,
  deliveryPartnerModel,
  pickerPackerModel,
  serviceProviderModel,
  purchasePartnerModel,
} = index;

const userModels = {
  customer: userModel,
  admin: adminModel,
  delivery: deliveryPartnerModel,
  picker: pickerPackerModel,
  service: serviceProviderModel,
  purchase: purchasePartnerModel,
};
/**
 * @name Register
 * @description Register a new user based on the role provided in the request body.
 * @route POST /auth/register
 */

const Register = async (req, res) => {
  try {
    const { username, email, password, role = "customer" } = req.body;

    // Check role
    const User = userModels[role];

    if (!User) {
      return res.status(400).json({
        success: false,
        message: "Invalid user role",
      });
    }

    // Check required fields
    if (!username?.firstName || !username?.lastName || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    // Check existing user
    const normalizedEmail = email.toLowerCase().trim();
    const normalizedUsername = {
      firstName: username.firstName.trim(),
      lastName: username.lastName.trim(),
    };
    const existingUser = await User.findOne({
      $or: [{ email: normalizedEmail }, { username: normalizedUsername }],
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "Email already registered",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create user
    const newUser = await User.create({
      username: normalizedUsername,
      email: normalizedEmail,
      password: hashedPassword,
    });

    return res.status(201).json({
      success: true,
      message: "Registration successful",
      user: {
        id: newUser._id,
        username: newUser.username,
        email: newUser.email,
        role,
      },
    });
  } catch (error) {
    console.error("Register Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};


/**
 * @name Login
 * @description Authenticate a user based on the role provided in the request body.
 * @route POST /auth/login
 */
const Login = async (req, res) => {
  try {
    const { email, password, role = "customer" } = req.body;

    
    // Check role
    const User = userModels[role];
    // Validate fields
    if (!email || !password || !role) {
      return res.status(400).json({
        success: false,
        message: "Email, password and role are required",
      });
    }

    // Find user
    const user = await User.findOne({
      email: email.toLowerCase().trim(),
      role: role,
    });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // Check account status
    if (
      user.status === "blocked" ||
      user.status === "inactive" ||
      user.isActive === false
    ) {
      return res.status(403).json({
        success: false,
        message: "Your account is inactive or blocked",
      });
    }

    // Compare password
    const isPasswordValid = await bcrypt.compare(
      password,
      user.password
    );

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // Generate JWT
    const token = jwt.sign(
      {
        id: user._id,
        email: user.email,
        role: user.role,
      },
      config.JWT_SECRET,
      {
        expiresIn: "7d",
      }
    );

    res.cookie("token", token);

    // Response
    return res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        phone: user.phone,
        role: user.role,
      },
    });

  } catch (error) {
    console.error("Login Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

/**
 * @name Profile
 * @description Get the profile of the authenticated user.
 * @route GET /auth/profile
 * @access Private  
 */

const Profile = async (req, res) => {
  try {
    console.log("Profile request user:", req.user);
    const { id, role="customer" } = req.user;
    console.log(id);
    const User = userModels[role];
    const user = await User.findById(id).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        phone: user.phone,
        role: user.role,
      },
    });

  }catch (error) {
    console.error("Profile Error:", error);
  }}


  
module.exports = {
  Register,
  Login,
  Profile,
};