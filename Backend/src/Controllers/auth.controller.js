// const bcrypt = require("bcrypt");
// const jwt = require("jsonwebtoken");
// const index = require("../models/index");
// const { sendEmail } = require("../utils/emailService");
// const { config } = require("../config/config");

// const {
//   // customerModel,
//   adminModel,
//   deliveryPartnerModel,
//   pickerPackerModel,
//   serviceProviderModel,
//   purchasePartnerModel,
//   otpModel,
// } = index;

// const otpmodel = { otpModel: otpModel }; // Ensure otpModel is correctly referenced

// // Role-based models
// const userModels = {
//   customer: customerModel,
//   admin: adminModel,
//   delivery: deliveryPartnerModel,
//   picker: pickerPackerModel,
//   service: serviceProviderModel,
//   purchase: purchasePartnerModel,
// };

// /**
//  * @name Register
//  * @description Register a new user based on role.
//  * @route POST /auth/register
//  */
// const RegisterandLogin = async (req, res) => {
//   try {
//     const { username, email, password, role = "customer" } = req.body;

//     // Select role model
//     const User = userModels[role];

//     if (!User) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid user role",
//       });
//     }

//     // Check if user already exists
//     const existingUser = await User.findOne({
//       $or: [
//         { email: email.toLowerCase().trim() },
//         { username: req.body.username.toLowerCase().trim() },
//       ],
//     });

//     if (existingUser) {
//       if (
//         existingUser.status === "blocked" ||
//         existingUser.status === "inactive" ||
//         existingUser.isActive === false
//       ) {
//         return res.status(403).json({
//           success: false,
//           message: "Your account is inactive or blocked",
//         });
//       }

//       // Compare password
//       const isPasswordValid = await bcrypt.compare(
//         password,
//         existingUser.password,
//       );

//       if (!isPasswordValid) {
//         return res.status(401).json({
//           success: false,
//           message: "Invalid email or password",
//         });
//       }

//       // Delete any existing OTPs for this email before generating a new one
//       await otpmodel.otpModel.deleteMany({ email });

//       // Generate a random 6-digit OTP.
//       const otp = Math.floor(100000 + Math.random() * 900000).toString();

//       // Send OTP to the user's email.
//       await sendEmail({ email, otp, type: "registration" });

//       // Store the OTP so it can be checked later.
//       await otpModel.create({ email, otp });

//       // Generate JWT
//       const token = jwt.sign(
//         {
//           id: existingUser._id,
//           email: existingUser.email,
//           role,
//         },
//         config.JWT_SECRET,
//         {
//           expiresIn: "7d",
//         },
//       );

//       // Set cookie
//       res.cookie("token", token, {
//         httpOnly: true,
//         secure: process.env.NODE_ENV === "production",
//         sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
//         maxAge: 7 * 24 * 60 * 60 * 1000,
//       });

//       res.status(200).json({
//         success: true,
//         message: "Login successful",
//         token,

//         user: {
//           id: existingUser._id,
//           username: existingUser.username,
//           email: existingUser.email,
//           phone: existingUser.phone,
//           role,
//         },
//       });
//     } else {
//       if (
//         existingUser.status === "blocked" ||
//         existingUser.status === "inactive" ||
//         existingUser.isActive === false
//       ) {
//         return res.status(403).json({
//           success: false,
//           message: "Your account is inactive or blocked",
//         });
//       }
//       // Hash password
//       const hashedPassword = await bcrypt.hash(password, 10);

//       if (!isPasswordValid) {
//         return res.status(401).json({
//           success: false,
//           message: "Invalid email or password",
//         });
//       }

//       // Generate JWT
//       const token = jwt.sign(
//         {
//           id: user._id,
//           email: user.email,
//           role,
//         },
//         config.JWT_SECRET,
//         {
//           expiresIn: "7d",
//         },
//       );

//       // Set cookie
//       res.cookie("token", token, {
//         httpOnly: true,
//         secure: process.env.NODE_ENV === "production",
//         sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
//         maxAge: 7 * 24 * 60 * 60 * 1000,
//       });

//       return res.status(200).json({
//         success: true,
//         message: "Login successful",
//         token,

//         user: {
//           id: user._id,
//           username: user.username,
//           email: user.email,
//           phone: user.phone,
//           role,
//         },
//       });
//     }
//   } catch (error) {
//     console.error("Registration Error:", error);
//   }
// }


// /**
//  * @name Profile
//  * @description Get authenticated user profile.
//  * @route GET /auth/profile
//  * @access Private
//  */
// const Profile = async (req, res) => {
//   try {
//     const { id, role } = req.user;

//     // Select model based on authenticated role
//     const User = userModels[role];

//     if (!User) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid user role",
//       });
//     }

//     // Find user
//     const user = await User.findById(id).select("-password");

//     if (!user) {
//       return res.status(404).json({
//         success: false,
//         message: "User not found",
//       });
//     }

//     return res.status(200).json({
//       success: true,
//       user: {
//         id: user._id,
//         username: user.username,
//         email: user.email,
//         phone: user.phone,
//         role,
//       },
//     });
//   } catch (error) {
//     console.error("Profile Error:", error);

//     return res.status(500).json({
//       success: false,
//       message: "Internal server error",
//     });
//   }
// };

// module.exports = {
//   RegisterandLogin,
//   Login,
//   Profile,
// };



const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");

const index = require("../models/index");
const sendEmail  = require("../utils/emailService");
const { config } = require("../config/config");

const {
  customerModel,
  otpModel,
} = index;

// Generate a 6-digit OTP
const generateOTP = () => {
  return crypto.randomInt(100000, 1000000).toString();
};

// Cookie settings
const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  maxAge: 7 * 24 * 60 * 60 * 1000,
};

// REGISTER / LOGIN
exports.RegisterandLogin = async (req, res) => {
  try {
    const { email, password, username } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must contain at least 6 characters",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    let user = await customerModel
      .findOne({ email: normalizedEmail })
      .select("+password");

    let otpType;

    // EXISTING CUSTOMER LOGIN
    if (user) {
      if (user.isActive === false || user.status === "blocked") {
        return res.status(403).json({
          success: false,
          message: "Your account is blocked or inactive",
        });
      }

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

      // An existing but unverified account must complete registration verification.
      otpType = user.isEmailVerified ? "login" : "registration";
    }

    // NEW CUSTOMER REGISTRATION
    else {
      if (
        !username ||
        !username.firstName ||
        !username.lastName
      ) {
        return res.status(400).json({
          success: false,
          message: "First name and last name are required",
        });
      }

      const hashedPassword = await bcrypt.hash(password, 12);

      user = await customerModel.create({
        username: {
          firstName: username.firstName.trim(),
          lastName: username.lastName.trim(),
        },
        email: normalizedEmail,
        password: hashedPassword,
        isEmailVerified: false,
      });

      otpType = "registration";
    }

    // Generate OTP
    const otp = generateOTP();

    // Hash OTP before storing it
    const hashedOTP = await bcrypt.hash(otp, 10);

    // Remove previous OTP records for this email
    await otpModel.deleteMany({
      email: normalizedEmail,
    });

    // Save new OTP
    await otpModel.create({
      email: normalizedEmail,
      otp: hashedOTP,
      type: otpType,
      expiresAt: new Date(Date.now() + 5 * 60 * 1000),
      attempts: 0,
    });

    // Send OTP email
    try {
      await sendEmail({
        email: normalizedEmail,
        otp,
        type: otpType,
      });
    } catch (emailError) {
      await otpModel.deleteMany({
        email: normalizedEmail,
      });

      // Remove newly created unverified account if email delivery fails
      if (otpType === "registration" && !user.isEmailVerified) {
        await customerModel.deleteOne({
          _id: user._id,
          isEmailVerified: false,
        });
      }

      throw emailError;
    }

    return res.status(200).json({
      success: true,
      message:
        otpType === "registration"
          ? "Registration OTP sent to your email"
          : "Login OTP sent to your email",
      email: normalizedEmail,
      type: otpType,
    });
  } catch (error) {
    console.error("Register/Login Error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};

// VERIFY OTP
exports.VerifyOTP = async (req, res) => {
  try {
    const { email, otp, type } = req.body;

    if (!email || !otp || !type) {
      return res.status(400).json({
        success: false,
        message: "Email, OTP and type are required",
      });
    }

    if (!["registration", "login"].includes(type)) {
      return res.status(400).json({
        success: false,
        message: "Invalid OTP type",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const otpRecord = await otpModel.findOne({
      email: normalizedEmail,
      type,
    });

    if (!otpRecord) {
      return res.status(400).json({
        success: false,
        message: "OTP not found. Please request a new OTP",
      });
    }

    // Check expiry
    if (otpRecord.expiresAt < new Date()) {
      await otpModel.deleteOne({ _id: otpRecord._id });

      return res.status(400).json({
        success: false,
        message: "OTP expired. Please request a new OTP",
      });
    }

    // Limit attempts
    if (otpRecord.attempts >= 5) {
      await otpModel.deleteOne({ _id: otpRecord._id });

      return res.status(429).json({
        success: false,
        message: "Too many incorrect attempts. Request a new OTP",
      });
    }

    const isOTPValid = await bcrypt.compare(
      String(otp),
      otpRecord.otp
    );

    if (!isOTPValid) {
      otpRecord.attempts += 1;
      await otpRecord.save();

      return res.status(400).json({
        success: false,
        message: "Invalid OTP",
        remainingAttempts: Math.max(0, 5 - otpRecord.attempts),
      });
    }

    // Find customer
    const user = await customerModel.findOne({
      email: normalizedEmail,
    });

    if (!user) {
      await otpModel.deleteOne({ _id: otpRecord._id });

      return res.status(404).json({
        success: false,
        message: "Customer account not found",
      });
    }

    if (user.isActive === false || user.status === "blocked") {
      return res.status(403).json({
        success: false,
        message: "Your account is blocked or inactive",
      });
    }

    // Registration verification
    if (type === "registration") {
      user.isEmailVerified = true;
      await user.save();
    }

    // Remove used OTP
    await otpModel.deleteOne({
      _id: otpRecord._id,
    });

    // Generate JWT only after OTP verification
    const token = jwt.sign(
      {
        id: user._id,
        email: user.email,
        role: "customer",
      },
      config.JWT_SECRET,
      {
        expiresIn: "7d",
      }
    );

    // Set HTTP-only cookie
    res.cookie("token", token, cookieOptions);

    return res.status(200).json({
      success: true,
      message:
        type === "registration"
          ? "Registration completed successfully"
          : "Login successful",
      redirect: "/home",
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: "customer",
      },
    });
  } catch (error) {
    console.error("Verify OTP Error:", error);

    return res.status(500).json({
      success: false,
      message: "OTP verification failed",
    });
  }
};

// RESEND OTP
exports.ResendOTP = async (req, res) => {
  try {
    const { email, type } = req.body;

    if (!email || !["registration", "login"].includes(type)) {
      return res.status(400).json({
        success: false,
        message: "Valid email and OTP type are required",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const user = await customerModel.findOne({
      email: normalizedEmail,
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Customer account not found",
      });
    }

    if (type === "registration" && user.isEmailVerified) {
      return res.status(400).json({
        success: false,
        message: "Email is already verified. Please login",
      });
    }

    if (type === "login" && !user.isEmailVerified) {
      return res.status(400).json({
        success: false,
        message: "Please complete registration verification first",
      });
    }

    const otp = generateOTP();
    const hashedOTP = await bcrypt.hash(otp, 10);

    await otpModel.deleteMany({
      email: normalizedEmail,
    });

    await otpModel.create({
      email: normalizedEmail,
      otp: hashedOTP,
      type,
      expiresAt: new Date(Date.now() + 5 * 60 * 1000),
      attempts: 0,
    });

    await sendEmail({
      email: normalizedEmail,
      otp,
      type,
    });

    return res.status(200).json({
      success: true,
      message: "New OTP sent successfully",
    });
  } catch (error) {
    console.error("Resend OTP Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to resend OTP",
    });
  }
};
